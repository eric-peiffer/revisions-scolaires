// Engine "tagger": tap the word(s) of a sentence asked for (verbe conjugué, sujet, COD, adjectif…).
// params: { items: [{ sentence: 'Le petit [chat] dort.', ask: 'Touche le nom noyau du sujet.', explain, wrong?: [string] }],
//           count?, topic?, joinElisions? }
//   Words between [ ] are the expected answer (one or several words, possibly several groups).
//   wrong: optional distractors for the replay question (default: other words of the sentence).
import { el, sfx, sample, shuffle } from '../core.js';
import { mcq } from './util.js';

/** Split a sentence into tokens: { t: text, target: bool, word: bool, glue: bool (no space before) }. */
export function tokenize(sentence, joinElisions = false) {
  const out = [];
  let inside = false;
  // An explicit bracket boundary can still separate an elided pronoun from the following word.
  const re = joinElisions
    ? /\[|\]|[\p{L}\d-]+(?:['’][\p{L}\d-]+)*['’]?|['’]|[.,!?;:«»…()—"]/gu
    : /\[|\]|[A-Za-zÀ-ÖØ-öø-ÿœŒæÆ0-9-]+['’]?|['’]|[.,!?;:«»…()—"]/g;
  let m;
  while ((m = re.exec(sentence))) {
    const s = m[0];
    if (s === '[') { inside = true; continue; }
    if (s === ']') { inside = false; continue; }
    const word = /[A-Za-zÀ-ÿœŒæÆ0-9]/.test(s);
    const prev = out[out.length - 1];
    // no space before . , … ) nor after an apostrophe or ( ; French spacing kept around ! ? ; : « »
    const glue = (!word && /^[.,…)]$/.test(s)) || Boolean(prev && /['’(]$/.test(prev.t));
    out.push({ t: s, target: inside && word, word, glue });
  }
  return out;
}

const plain = (toks) => toks.map((k, i) => (i && !k.glue ? ' ' : '') + k.t).join('');
const targetText = (toks) => {
  // contiguous target groups joined by « … »
  const groups = [];
  toks.forEach((k, i) => { if (k.target) { if (i && toks[i - 1].target) groups[groups.length - 1].push(k); else groups.push([k]); } });
  return groups.map((g) => plain(g)).join(' … ');
};

function question(it, topic, toks) {
  const right = targetText(toks);
  let wrong = it.wrong ? it.wrong.slice() : [];
  if (!wrong.length) {
    const L = toks.filter((k) => k.target).length;
    const words = toks.map((k, i) => ({ ...k, i })).filter((k) => k.word);
    for (let s = 0; s + L <= words.length; s++) {
      const w = words.slice(s, s + L);
      if (w.every((k) => k.target)) continue;
      wrong.push(plain(w));
    }
  }
  wrong = [...new Set(wrong.filter((w) => w.toLowerCase() !== right.toLowerCase()))];
  return mcq(topic, `« ${plain(toks)} »<br>${it.ask.replace(/^Touche/, 'Choisis')}`, right, shuffle(wrong).slice(0, 3), it.explain);
}

export default {
  defaultTotal: (p) => Math.min(p.count || 6, p.items.length),
  async play(stage, api, params) {
    const topic = params.topic || api.lesson.topic;
    for (const it of sample(params.items, Math.min(params.count || 6, params.items.length))) {
      api.check();
      const toks = tokenize(it.sentence, params.joinElisions);
      stage.innerHTML = '';
      const box = el(`<div class="panel pop-in">
        <div class="question">${it.ask}</div>
        <p class="muted" style="margin-top:-.4rem">${api.profile?.largeText ? 'Puis touche Vérifier.' : "Touche le ou les mots, puis vérifie (touche encore un mot pour l'enlever)."}</p>
        <div class="tg-sentence" data-read-with-question>${toks.map((k, i) => `${i && !k.glue ? ' ' : ''}${k.word ? `<button type="button" class="tg-word" data-i="${i}">${k.t}</button>` : `<span class="tg-punct">${k.t}</span>`}`).join('')}</div>
        <div class="row center" style="margin-top:1rem"><button class="btn big tg-check" data-haptic-touch disabled>Vérifier</button></div>
      </div>`);
      stage.appendChild(box);
      const btn = box.querySelector('.tg-check');
      const sel = new Set();
      box.querySelectorAll('.tg-word').forEach((b) => b.addEventListener('click', () => {
        if (b.disabled) return;
        sfx.click();
        const i = Number(b.dataset.i);
        if (sel.has(i)) sel.delete(i); else sel.add(i);
        b.classList.toggle('on', sel.has(i));
        btn.disabled = !sel.size;
      }));
      await new Promise((r) => (btn.onclick = r));
      btn.disabled = true;
      let ok = true;
      box.querySelectorAll('.tg-word').forEach((b) => {
        const k = toks[Number(b.dataset.i)];
        const on = sel.has(Number(b.dataset.i));
        b.disabled = true;
        if (k.target) b.classList.add(on ? 'right' : 'missed');
        else if (on) { b.classList.add('wrong'); ok = false; }
        if (k.target && !on) ok = false;
      });
      box.querySelector('.tg-sentence').classList.add('reveal');
      await api.answer(ok, `${ok ? '' : `La réponse : <b>${targetText(toks)}</b>. `}${it.explain}`, question(it, topic, toks), { keep: !ok });
    }
  },
  sample(params) {
    const it = params.items[Math.floor(Math.random() * params.items.length)];
    return question(it, params.topic, tokenize(it.sentence, params.joinElisions));
  },
};
