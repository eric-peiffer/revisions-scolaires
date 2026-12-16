// Engine "trace": run a short program by hand and fill its trace table, cell by cell.
// params: { generate: () => Spec, count?: number, topic? }
// Spec: { prompt, lines: [string] (program, plain text), headers: [string] (one per value column),
//         rows: [{label, cells: [number|null]}] (the full run; null shows "—"),
//         blanks: [[row, col]] (cells the child types; their values are ≥ 0 for the keypad), explain }
//   Given cells are shown, blanks become numeric inputs (on-screen keypad, Enter moves to the next one).
//   After checking, wrong cells show the right value, so the corrected table is the complete run.
//   Review and mock-test question: one blank cell as "?", the other blanks as "…".
import { el, sfx, parseNum, fmt, TEST_MODE } from '../core.js';

const esc = (s) => String(s).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');

/** Render the program and its table. cell(row, column, value) describes each value cell. */
function traceHTML(spec, cell) {
  const head = `<th scope="col">Étape</th>${spec.headers.map((h) => `<th scope="col">${esc(h)}</th>`).join('')}`;
  const body = spec.rows.map((row, r) => `<tr><th scope="row">${esc(row.label)}</th>${row.cells.map((value, c) => `<td>${cell(r, c, value)}</td>`).join('')}</tr>`).join('');
  return `<div class="trace-wrap">
    <pre class="trace-code">${spec.lines.map(esc).join('\n')}</pre>
    <div class="trace-scroll"><table class="trace-table"><thead><tr>${head}</tr></thead><tbody>${body}</tbody></table></div>
  </div>`;
}

const shown = (v) => (v === null || v === undefined ? '—' : fmt(v));
const isBlank = (spec, r, c) => spec.blanks.some(([a, b]) => a === r && b === c);
const where = (spec, r, c) => `${spec.headers[c]}, ligne « ${spec.rows[r].label} »`;

function question(spec, [r, c], topic) {
  return {
    kind: 'num', topic,
    prompt: `${spec.prompt} Quelle valeur va dans la case « ? » (${esc(where(spec, r, c))}) ?`,
    visual: traceHTML(spec, (i, j, v) => (i === r && j === c ? '<b>?</b>' : isBlank(spec, i, j) ? '…' : shown(v))),
    answer: spec.rows[r].cells[c],
    explain: spec.explain,
  };
}

export default {
  defaultTotal: (p) => p.count || 3,
  async play(stage, api, params) {
    const topic = params.topic || api.lesson.topic;
    for (let k = 0; k < (params.count || 3); k++) {
      api.check();
      const spec = params.generate();
      const order = [...spec.blanks].sort((a, b) => a[0] - b[0] || a[1] - b[1]);
      stage.innerHTML = '';
      const worksheet = traceHTML(spec, (r, c, v) => (isBlank(spec, r, c)
        ? `<input class="num trace-in" data-r="${r}" data-c="${c}" inputmode="decimal" autocomplete="off" aria-label="${esc(where(spec, r, c))}">`
        : shown(v)));
      const box = el(`<div class="panel pop-in trace">
        <div class="question">${spec.prompt}</div>
        <p class="muted">Exécute le programme ligne par ligne et note chaque nouvelle valeur dans le tableau.</p>
        ${worksheet}
        <div class="row center" style="margin-top:.8rem"><button class="btn big trace-check" data-haptic-touch disabled>Vérifier</button></div>
      </div>`);
      if (TEST_MODE) box.dataset.testAnswers = JSON.stringify(order.map(([r, c]) => fmt(spec.rows[r].cells[c]))); // DOM test only
      stage.appendChild(box);
      const inputs = order.map(([r, c]) => box.querySelector(`.trace-in[data-r="${r}"][data-c="${c}"]`));
      const check = box.querySelector('.trace-check');
      const filled = () => inputs.every((i) => !Number.isNaN(parseNum(i.value)));
      await new Promise((resolve) => {
        check.onclick = resolve;
        inputs.forEach((inp, i) => {
          inp.addEventListener('input', () => { check.disabled = !filled(); });
          inp.addEventListener('keydown', (e) => {
            if (e.key !== 'Enter') return;
            e.preventDefault();
            check.disabled = !filled();
            const next = inputs.slice(i + 1).concat(inputs.slice(0, i)).find((x) => Number.isNaN(parseNum(x.value)));
            if (next) next.focus();
            else resolve();
          });
        });
      });
      api.check();
      check.disabled = true;
      sfx.click();
      let firstWrong = null;
      inputs.forEach((inp, i) => {
        const [r, c] = order[i];
        const expected = spec.rows[r].cells[c];
        const ok = Math.abs(parseNum(inp.value) - expected) < 1e-6;
        inp.disabled = true;
        inp.classList.add(ok ? 'right' : 'wrong');
        if (!ok) {
          firstWrong ??= order[i];
          inp.setAttribute('aria-label', `${where(spec, r, c)} : ${inp.value} est faux, la bonne valeur est ${fmt(expected)}`);
          inp.insertAdjacentHTML('afterend', `<span class="trace-fix">${fmt(expected)}</span>`);
        }
      });
      const ok = firstWrong === null;
      if (!ok) box.querySelector('.trace-table').classList.add('reveal');
      const reviewQ = firstWrong ? question(spec, firstWrong, topic) : null;
      await api.answer(ok, `${ok ? '' : 'Sous chaque case fausse, retrouve la bonne valeur. '}${spec.explain}`, reviewQ, { keep: !ok });
    }
  },
  sample(params) {
    const spec = params.generate();
    return question(spec, spec.blanks[Math.floor(Math.random() * spec.blanks.length)], params.topic);
  },
};
