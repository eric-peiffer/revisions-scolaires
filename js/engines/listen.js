// Engine "listen": listening comprehension. Play a recording or read in the requested language.
// Fallback: without a matching voice the text is on screen (reading comprehension instead).
// params: { items: [{ say: 'a red apple', choices: ['🍎 une pomme rouge', …], answer: 0, explain, ask?, group? }], count?, lang?: 'en-GB', prompt?, topic?, audioFirst?, writtenAlternative? }
import { icon } from '../icons.js';
import { mascotName, shuffle } from '../core.js';
import { canSpeak, hasRecording, revealSpeechText, sayButton, speechStatus, voiceHint, waitForVoices } from '../speech.js';

const esc = (t) => String(t).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

/** Before using more variants, take one example of each notion in random order. */
function drawItems(items, count) {
  const seen = new Set();
  const first = [];
  const rest = [];
  for (const it of shuffle(items)) {
    const key = it.group || it;
    if (seen.has(key)) rest.push(it);
    else first.push(it);
    seen.add(key);
  }
  return first.concat(rest).slice(0, count);
}

/** Replay question: the text is written, so it works without sound (review, mock test). */
const written = (it, topic, lang) => {
  if (it.written) return { ...it.written, topic };
  const phrase = `<span lang="${lang}" data-no-read>« <b>${esc(it.say)}</b> »</span>`;
  const prompt = `Lis le texte.<br>${it.ask || 'Que veut dire cette phrase ?'}<br>${phrase}`;
  return { kind: 'mcq', topic,
    prompt: `${prompt}${hasRecording(it.say, lang) || canSpeak() ? `<div class="listen-box">${sayButton(it.say, lang, 'Écouter la phrase')}</div>` : ''}`,
    choices: it.choices, answer: it.answer, explain: it.explain };
};

function replay(it, topic, lang, params) {
  if (!params.audioFirst || it.written || !hasRecording(it.say, lang)) return written(it, topic, lang);
  return {
    kind: 'mcq', topic, choices: it.choices, answer: it.answer, explain: `« ${it.say} » — ${it.explain}`,
    prompt: `${it.ask || params.prompt || 'Écoute la phrase et réponds.'}<div class="listen-box">
      ${sayButton(it.say, lang, 'Écouter')}
      <button type="button" class="btn secondary small show-text" data-text="${esc(it.say)}" data-text-lang="${lang}">${icon('eye')} Voir le texte</button>
    </div>`,
  };
}

export default {
  defaultTotal: (p) => Math.min(p.count || 6, p.items.length),
  async play(stage, api, params) {
    const topic = params.topic || api.lesson.topic;
    const lang = params.lang || 'en-GB';
    for (const it of drawItems(params.items, params.count || 6)) {
      const status = speechStatus(it.say, lang);
      if (it.written && (status === 'unsupported' || status === 'missing')) {
        await api.ask(written(it, topic, lang));
        continue;
      }
      if (params.writtenAlternative && it.written) {
        const fallback = written(it, topic, lang);
        const prompt = `${it.ask || params.prompt || 'Écoute et choisis le mot que tu entends.'}<div class="listen-box">
          ${sayButton(it.say, lang, 'Écouter')}
          <button type="button" class="btn secondary small" data-listen-alternative>Faire l’exercice écrit</button>
        </div>`;
        const answered = api.renderQuestion({ ...it, kind: 'mcq', prompt });
        const alternative = stage.querySelector('[data-listen-alternative]');
        const useWritten = new Promise((resolve) => alternative.addEventListener('click', () => resolve(null), { once: true }));
        const result = await Promise.race([answered, useWritten]);
        if (result) {
          alternative.disabled = true;
          await api.answer(result.ok, it.explain, fallback, { keep: !result.ok });
        } else {
          await api.ask(fallback);
        }
        continue;
      }
      const prompt = status === 'available' || status === 'pending'
        ? `${it.ask || params.prompt || `Écoute ${mascotName()} et choisis la bonne réponse.`}<div class="listen-box">${sayButton(it.say, lang, 'Écouter')}
            <button type="button" class="btn secondary small show-text" data-text="${esc(it.say)}" data-text-lang="${lang}">${icon('eye')} Voir le texte</button>
            ${status === 'pending' ? '<div class="muted no-voice" data-voice-wait role="status">Recherche d’une voix… Tu peux aussi afficher le texte.</div>' : ''}</div>`
        : `${it.ask || 'Lis et choisis la bonne réponse.'}<div class="listen-box"><span lang="${lang}" class="said">${esc(it.say)}</span>
            ${status === 'missing' ? sayButton(it.say, lang, 'Réessayer la lecture') : ''}
            <div class="muted no-voice">${icon('mute')} ${esc(voiceHint(lang, status))}</div></div>`;
      const q = { kind: 'mcq', topic, prompt, choices: it.choices, answer: it.answer, explain: `« ${it.say} » — ${it.explain}` };
      const answer = api.ask(q, replay(it, topic, lang, params));
      const waiting = stage?.querySelector('[data-voice-wait]');
      if (waiting) waitForVoices().then(() => {
        if (!waiting.isConnected) return;
        const status = speechStatus(it.say, lang);
        const box = waiting.parentElement;
        if (status === 'available' || box.querySelector('.speech-status')) waiting.remove();
        else {
          revealSpeechText(box.querySelector('.show-text[data-text]'));
          waiting.textContent = voiceHint(lang, status);
        }
      });
      await answer;
    }
  },
  sample(params) {
    return replay(params.items[Math.floor(Math.random() * params.items.length)], params.topic, params.lang || 'en-GB', params);
  },
};
