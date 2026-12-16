// Engine "listen": listening comprehension. Loupio reads a word or a sentence aloud (speechSynthesis,
// British voice if possible, else any English voice); the child picks the matching answer.
// Fallback: without an English voice the text is written on screen (reading comprehension instead).
// params: { items: [{ say: 'a red apple', choices: ['🍎 une pomme rouge', …], answer: 0, explain }], count?, lang?: 'en-GB', prompt?, topic? }
import { icon } from '../icons.js';
import { sample } from '../core.js';
import { hasVoice, speak, sayButton } from '../speech.js';

const esc = (t) => String(t).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

/** Replay question: the text is written, so it works without sound (review, mock test). */
const written = (it, topic) => ({ kind: 'mcq', topic, prompt: `🇬🇧 « <b>${it.say}</b> » : qu'est-ce que ça veut dire ?`, choices: it.choices, answer: it.answer, explain: it.explain });

export default {
  defaultTotal: (p) => Math.min(p.count || 6, p.items.length),
  async play(stage, api, params) {
    const topic = params.topic || api.lesson.topic;
    const lang = params.lang || 'en-GB';
    for (const it of sample(params.items, Math.min(params.count || 6, params.items.length))) {
      const voice = hasVoice(lang);
      const prompt = voice
        ? `${params.prompt || 'Écoute Loupio et choisis la bonne réponse.'}<div class="listen-box">${sayButton(it.say, lang, 'Écouter')}
            <button type="button" class="btn secondary small show-text" data-text="${esc(it.say)}">${icon('eye')} Voir le texte</button></div>`
        : `${params.prompt || 'Lis et choisis la bonne réponse.'}<div class="listen-box"><span class="said">${it.say}</span><div class="muted no-voice">${icon('mute')} Pas de voix anglaise sur cet appareil : lis le texte.</div></div>`;
      const q = { kind: 'mcq', topic, prompt, choices: it.choices, answer: it.answer, explain: `« ${it.say} » — ${it.explain}` };
      const p = api.ask(q); // renders synchronously, then waits for the answer
      if (voice) setTimeout(() => { if (!api.stopped) speak(it.say, lang); }, 350);
      await p;
    }
  },
  sample(params) {
    return written(params.items[Math.floor(Math.random() * params.items.length)], params.topic);
  },
};
