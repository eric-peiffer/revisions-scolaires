// Engine "dictee": a sentence with a missing word to type (dictée à trous). Loupio can read the whole
// sentence aloud (speechSynthesis) when the device has a voice; otherwise the hint is enough.
// params: { items: [{ text: 'Les enfants [jouaient] dans la cour.', hint?: 'jouer, imparfait', alts?: [], wrong: [forms], explain }],
//           count?, lang?: 'fr-FR' | 'en-GB', accents?: true, prompt?, topic? }
//   wrong: wrong spellings used for the replay question (MCQ), at least one.
import { el, sfx, sample } from '../core.js';
import { mcq } from './util.js';
import { accentBar, sameAnswer, txtInput } from '../textinput.js';
import { sayButton, speechStatus } from '../speech.js';

const parse = (text) => {
  const m = text.match(/^(.*?)\[(.+?)\](.*)$/);
  return { before: m[1], answer: m[2], after: m[3], full: m[1] + m[2] + m[3] };
};

function question(it, p, topic) {
  const { before, answer, after } = parse(it.text);
  return mcq(topic, `${p.prompt || 'Complète la phrase'} :<br>« ${before}<b>……</b>${after} »${it.hint ? ` <span class="muted">(${it.hint})</span>` : ''}`,
    answer, [...new Set(it.wrong.filter((w) => !sameAnswer(w, answer, it.alts)))].slice(0, 3), it.explain);
}

export default {
  defaultTotal: (p) => Math.min(p.count || 6, p.items.length),
  async play(stage, api, params) {
    const topic = params.topic || api.lesson.topic;
    const lang = params.lang || 'fr-FR';
    for (const it of sample(params.items, Math.min(params.count || 6, params.items.length))) {
      api.check();
      const { before, answer, after, full } = parse(it.text);
      const status = speechStatus(full, lang);
      const voice = status === 'available';
      const young = Boolean(api.profile?.readAloud);
      stage.innerHTML = '';
      const box = el(`<div class="panel pop-in">
        <div class="question">${young && !voice ? 'Complète avec l’indice.' : params.prompt || 'Écris le mot qui manque'}</div>
        ${status === 'available' || status === 'pending' ? `<div class="row center" style="margin-bottom:.6rem">${sayButton(full, lang, 'Écouter la phrase')}</div>` : ''}
        <div class="dictee-line">${before}${txtInput('class="gap"')}${after}</div>
        ${it.hint && young && voice ? `<details><summary>Indice</summary><p>${it.hint}</p></details>` : ''}
        ${it.hint && (!young || !voice) ? `<p class="muted center">Indice : ${it.hint}</p>` : ''}
        <div class="row center" style="margin-top:.6rem"><button class="btn big txt-check" data-haptic-touch>Valider</button></div>
      </div>`);
      stage.appendChild(box);
      const inp = box.querySelector('input.txt');
      inp.className = 'txt gap';
      if (params.accents !== false) box.querySelector('.dictee-line').after(accentBar(box));
      const btn = box.querySelector('.txt-check');
      inp.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); btn.click(); } });
      setTimeout(() => inp.focus({ preventScroll: true }), 50);
      await new Promise((r) => (btn.onclick = () => { if (!inp.value.trim()) { inp.classList.add('wrong'); setTimeout(() => inp.classList.remove('wrong'), 400); return; } sfx.click(); r(); }));
      btn.disabled = true;
      const ok = sameAnswer(inp.value, answer, it.alts);
      inp.disabled = true;
      inp.classList.add(ok ? 'right' : 'wrong');
      box.querySelector('.dictee-line').classList.add('reveal');
      await api.answer(ok, `${ok ? '' : `Il fallait écrire <b>${answer}</b> : « ${before}<b>${answer}</b>${after} ».<br>`}${it.explain}`, question(it, params, topic), { keep: !ok });
    }
  },
  sample(params) {
    return question(params.items[Math.floor(Math.random() * params.items.length)], params, params.topic);
  },
};
