// Engine "conjug": fill a conjugation table by typing (on-screen bar of accented letters).
// params: { generate: () => Table, count?: number of tables, topic? }
//   Table = { title: 'chanter — présent', rows: [{ label: 'je', answer: 'chante', alts?: [], wrong: [forms] }], explain }
//   wrong: plausible wrong forms (other persons, other tenses) used for the replay question (MCQ).
import { icon } from '../icons.js';
import { el, sfx } from '../core.js';
import { mcq } from './util.js';
import { accentBar, sameAnswer, txtInput } from '../textinput.js';

export function rowQuestion(table, row, topic) {
  const wrong = [...new Set((row.wrong || []).filter((w) => !sameAnswer(w, row.answer, row.alts)))].slice(0, 3);
  return mcq(topic, `Conjugue : <b>${table.title}</b><br><span class="conj-label">${row.label}</span> …`, row.answer, wrong, table.explain);
}

export default {
  defaultTotal: (p) => (p.count || 3) * 3,
  async play(stage, api, params) {
    const topic = params.topic || api.lesson.topic;
    for (let n = 0; n < (params.count || 3); n++) {
      api.check();
      const table = params.generate();
      stage.innerHTML = '';
      const box = el(`<div class="panel pop-in">
        <div class="question">${icon('pen')} Conjugue : ${table.title}</div>
        <div class="conj-table">${table.rows.map((r, i) => `<label class="conj-row"><span class="conj-label">${r.label}</span>${txtInput(`data-i="${i}"`)}<span class="conj-fix"></span></label>`).join('')}</div>
        <div class="row center" style="margin-top:.8rem"><button class="btn big txt-check" data-haptic-touch>Vérifier</button></div>
      </div>`);
      stage.appendChild(box);
      box.querySelector('.conj-table').after(accentBar(box));
      const inputs = [...box.querySelectorAll('input.txt')];
      const btn = box.querySelector('.txt-check');
      inputs.forEach((inp, i) => inp.addEventListener('keydown', (e) => {
        if (e.key !== 'Enter') return;
        e.preventDefault();
        if (inputs[i + 1]) inputs[i + 1].focus(); else btn.click();
      }));
      setTimeout(() => inputs[0]?.focus({ preventScroll: true }), 50);
      await new Promise((r) => (btn.onclick = () => { sfx.click(); r(); }));
      btn.disabled = true;
      const fixes = [];
      table.rows.forEach((row, i) => {
        const inp = inputs[i];
        const ok = sameAnswer(inp.value, row.answer, row.alts);
        inp.disabled = true;
        inp.classList.add(ok ? 'right' : 'wrong');
        if (!ok) { inp.parentElement.querySelector('.conj-fix').textContent = `→ ${row.answer}`; fixes.push(`${row.label} <b>${row.answer}</b>`); }
        api.record(ok, ok ? null : rowQuestion(table, row, topic), { silent: true, noHeart: true });
      });
      box.querySelector('.conj-table').classList.add('reveal');
      const ok = !fixes.length;
      if (ok) sfx.good(); else sfx.bad();
      await api.feedback(ok, `${ok ? '' : `À corriger : ${fixes.join(' ; ')}.<br>`}${table.explain}`, {});
      api.check();
    }
  },
  sample(params) {
    const t = params.generate();
    return rowQuestion(t, t.rows[Math.floor(Math.random() * t.rows.length)], params.topic);
  },
};
