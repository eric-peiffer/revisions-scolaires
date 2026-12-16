// Engine "listen": listening comprehension. Loupio reads a word or a sentence aloud (speechSynthesis,
// British voice if possible, else any English voice); the child picks the matching answer.
// Fallback: without an English voice the text is written on screen (reading comprehension instead).
// params: { items: [{ say: 'a red apple', choices: ['🍎 une pomme rouge', …], answer: 0, explain }], count?, lang?: 'en-GB', prompt?, topic? }
import { icon } from '../icons.js';
import { sample } from '../core.js';
import { revealSpeechText, sayButton, voiceHint, voiceStatus, waitForVoices } from '../speech.js';

const esc = (t) => String(t).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

/** Replay question: the text is written, so it works without sound (review, mock test). */
const written = (it, topic) => ({ kind: 'mcq', topic, prompt: `🇬🇧 « <b>${it.say}</b> » : qu'est-ce que ça veut dire ?`, choices: it.choices, answer: it.answer, explain: it.explain });

export default {
  defaultTotal: (p) => Math.min(p.count || 6, p.items.length),
  async play(stage, api, params) {
    const topic = params.topic || api.lesson.topic;
    const lang = params.lang || 'en-GB';
    for (const it of sample(params.items, Math.min(params.count || 6, params.items.length))) {
      const status = voiceStatus(lang);
      const prompt = status === 'available' || status === 'pending'
        ? `${params.prompt || 'Écoute Loupio et choisis la bonne réponse.'}<div class="listen-box">${sayButton(it.say, lang, 'Écouter')}
            <button type="button" class="btn secondary small show-text" data-text="${esc(it.say)}">${icon('eye')} Voir le texte</button>
            ${status === 'pending' ? '<div class="muted no-voice" data-voice-wait role="status">Recherche d’une voix anglaise… Tu peux aussi afficher le texte.</div>' : ''}</div>`
        : `Lis et choisis la bonne réponse.<div class="listen-box"><span class="said">${esc(it.say)}</span>
            ${status === 'missing' ? sayButton(it.say, lang, 'Réessayer la lecture') : ''}
            <div class="muted no-voice">${icon('mute')} ${esc(voiceHint(lang, status))}</div></div>`;
      const q = { kind: 'mcq', topic, prompt, choices: it.choices, answer: it.answer, explain: `« ${it.say} » — ${it.explain}` };
      const answer = api.ask(q);
      const waiting = stage?.querySelector('[data-voice-wait]');
      if (waiting) waitForVoices().then(() => {
        if (!waiting.isConnected) return;
        const status = voiceStatus(lang);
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
    return written(params.items[Math.floor(Math.random() * params.items.length)], params.topic);
  },
};
