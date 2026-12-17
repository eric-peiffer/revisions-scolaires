// Engine "builder": build a sentence by tapping word tiles in order (English sentences, word order).
// params: { items: [{ prompt: 'Traduis : Je m\'appelle Tom.', answer: 'My name is Tom.', alts?: [], extra?: ['are'], explain }],
//           count?, lang?: 'en-GB' (offer to read the right sentence aloud after the answer), topic? }
//   Tiles = the words of `answer` (punctuation stays on its word) + the `extra` decoy words.
import { el, sfx, sample, shuffle } from '../core.js';
import { mcq } from './util.js';
import { sayButton, speechStatus } from '../speech.js';

const norm = (s) => s.trim().replace(/\s+/g, ' ').replace(/[’]/g, "'");
const same = (s, it) => [it.answer, ...(it.alts || [])].some((a) => norm(a) === norm(s));

function question(it, topic) {
  const review = it.review ?? it.recall;
  if (review) return { ...review, topic };
  const words = it.answer.split(/\s+/);
  const wrong = new Set();
  for (let k = 0; k < 60 && wrong.size < 3; k++) {
    const w = shuffle(words);
    if (Math.random() < 0.4 && it.extra?.length) w[Math.floor(Math.random() * w.length)] = it.extra[Math.floor(Math.random() * it.extra.length)];
    const s = w.join(' ');
    if (!same(s, it)) wrong.add(s);
  }
  return mcq(topic, `${it.prompt}<br><span class="muted">Quelle phrase est correcte ?</span>`, it.answer, [...wrong], it.explain);
}

export default {
  defaultTotal: (p) => Math.min(p.count || 6, p.items.length),
  async play(stage, api, params) {
    const topic = params.topic || api.lesson.topic;
    for (const it of sample(params.items, Math.min(params.count || 6, params.items.length))) {
      api.check();
      const tiles = shuffle([...it.answer.split(/\s+/), ...(it.extra || [])]);
      stage.innerHTML = '';
      const box = el(`<div class="panel pop-in">
        <div class="question">${it.prompt}</div>
        <p class="muted" style="margin-top:-.4rem">Touche les mots dans l'ordre (touche un mot de ta phrase pour le retirer).</p>
        <div class="bd-line" aria-label="Ta phrase"></div>
        <div class="bd-pool">${tiles.map((t, i) => `<button type="button" class="bd-tok" data-i="${i}">${t}</button>`).join('')}</div>
        <div class="row center" style="margin-top:.8rem"><button class="btn big bd-check" data-haptic-touch disabled>Vérifier</button></div>
      </div>`);
      stage.appendChild(box);
      const line = box.querySelector('.bd-line');
      const pool = box.querySelector('.bd-pool');
      const btn = box.querySelector('.bd-check');
      box.addEventListener('click', (e) => {
        const b = e.target.closest('.bd-tok');
        if (!b || b.disabled) return;
        sfx.click();
        (b.parentElement === pool ? line : pool).appendChild(b);
        btn.disabled = !line.children.length;
      });
      await new Promise((r) => (btn.onclick = r));
      btn.disabled = true;
      const built = [...line.children].map((b) => b.textContent).join(' ');
      const ok = same(built, it);
      box.querySelectorAll('.bd-tok').forEach((b) => (b.disabled = true));
      line.classList.add(ok ? 'right' : 'wrong', 'reveal');
      const status = params.lang && speechStatus(it.answer, params.lang);
      const audio = status === 'available' || status === 'pending'
        ? `<div class="row">${sayButton(it.answer, params.lang, 'Écouter la phrase')}</div>` : '';
      await api.answer(ok, `${ok ? '' : `La bonne phrase : <b>${it.answer}</b><br>`}${it.explain}${audio}`, question(it, topic), { keep: !ok });
    }
  },
  sample(params) {
    return question(params.items[Math.floor(Math.random() * params.items.length)], params.topic);
  },
};
