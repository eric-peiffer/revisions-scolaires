// Engine "priorities": the child taps the operation to do first, types its result, and so on until one number is left.
// params: { generate: () => string (e.g. "3 + 4 × (5 − 2)"), count?: number, topic? }
import { icon } from '../icons.js';
import { el, sfx, fmt, parseNum, clean, pick } from '../core.js';

export function tokenize(expr) {
  return (expr.match(/\d+(?:,\d+)?|[+\-−×÷()]/g) || []).map((t) => {
    if (/\d/.test(t)) return { t: 'n', v: parseFloat(t.replace(',', '.')) };
    if (t === '(' || t === ')') return { t };
    return { t: 'op', v: t === '-' ? '−' : t };
  });
}

const isMul = (tok) => tok && tok.t === 'op' && (tok.v === '×' || tok.v === '÷');

/** Ranges [start, end] (inclusive token indexes) of groups that contain no parentheses. */
function innermostGroups(toks) {
  const groups = [];
  let hasParen = false;
  toks.forEach((tok, i) => {
    if (tok.t === '(') {
      hasParen = true;
      let j = i + 1;
      while (j < toks.length && toks[j].t !== '(' && toks[j].t !== ')') j++;
      if (toks[j] && toks[j].t === ')') groups.push([i + 1, j - 1]);
    }
  });
  if (!hasParen) groups.push([0, toks.length - 1]);
  return groups;
}

/** Indexes of operators that may be computed now according to the priority rules. */
export function validOps(toks) {
  const res = [];
  for (const [s, e] of innermostGroups(toks)) {
    const ops = [];
    for (let i = s; i <= e; i++) if (toks[i].t === 'op') ops.push(i);
    const mul = ops.filter((i) => isMul(toks[i]));
    if (mul.length) res.push(...mul.filter((i) => !(i - 2 >= s && isMul(toks[i - 2]))));
    else if (ops.length) res.push(ops[0]);
  }
  return res;
}

const compute = (a, op, b) => clean(op === '+' ? a + b : op === '−' ? a - b : op === '×' ? a * b : a / b);

export function applyOp(toks, i) {
  const r = compute(toks[i - 1].v, toks[i].v, toks[i + 1].v);
  const out = [...toks.slice(0, i - 1), { t: 'n', v: r }, ...toks.slice(i + 2)];
  // remove parentheses around a single number
  for (let k = 0; k + 2 < out.length; k++) {
    if (out[k].t === '(' && out[k + 1].t === 'n' && out[k + 2].t === ')') { out.splice(k, 3, out[k + 1]); k = -1; }
  }
  return { toks: out, r };
}

export function evaluate(expr) {
  let toks = tokenize(expr);
  const steps = [];
  while (toks.length > 1) {
    const i = validOps(toks)[0];
    const line = `${fmt(toks[i - 1].v)} ${toks[i].v} ${fmt(toks[i + 1].v)}`;
    const res = applyOp(toks, i);
    steps.push({ line, r: res.r, after: show(res.toks) });
    toks = res.toks;
  }
  return { value: toks[0].v, steps };
}

export const show = (toks) => toks.map((t) => (t.t === 'n' ? fmt(t.v) : t.t === 'op' ? t.v : t.t)).join(' ').replace(/\( /g, '(').replace(/ \)/g, ')');

const RULES = '<b>Règles :</b> ① d\'abord les calculs entre parenthèses ; ② puis les × et ÷ ; ③ puis les + et − ; à priorité égale, on calcule de gauche à droite.';

function explainAll(expr, rules) {
  const { value, steps } = evaluate(expr);
  return `${rules}<br>${expr}${steps.map((s) => `<br>= ${s.after} <span class="muted">(${s.line} = ${fmt(s.r)})</span>`).join('')}<br>Résultat : <b>${fmt(value)}</b>`;
}

function whyWrong(toks, i) {
  const groups = innermostGroups(toks);
  const inGroup = groups.some(([s, e]) => i >= s && i <= e);
  if (!inGroup) return 'Il y a des parenthèses : on commence <b>toujours</b> par le calcul entre parenthèses.';
  const [s, e] = groups.find(([gs, ge]) => i >= gs && i <= ge);
  const hasMul = toks.slice(s, e + 1).some(isMul);
  if (!isMul(toks[i]) && hasMul) return 'La multiplication et la division sont <b>prioritaires</b> sur l\'addition et la soustraction.';
  return 'Quand les opérations ont la même priorité, on calcule <b>de gauche à droite</b>.';
}

const question = (expr, topic, rules) => ({ kind: 'num', topic, prompt: `Calcule en respectant les priorités : <b>${expr}</b>`, answer: evaluate(expr).value, explain: explainAll(expr, rules) });

export default {
  defaultTotal: (p) => p.count || 5,
  async play(stage, api, params) {
    const rules = params.rules || RULES;
    for (let n = 0; n < (params.count || 5); n++) {
      api.check();
      const expr = params.generate();
      let toks = tokenize(expr);
      let errors = 0;
      stage.innerHTML = '';
      const box = el(`<div class="panel pop-in center">
        <div class="question">Touche l'opération à calculer <b>en premier</b>, puis donne son résultat.</div>
        <div class="history"></div>
        <div class="expr"></div>
        <div class="step-zone"></div>
        <details class="rules"><summary>${icon('file')} Rappel des règles</summary><div style="margin-top:.4rem">${rules}</div></details>
      </div>`);
      stage.appendChild(box);
      const exprEl = box.querySelector('.expr');
      const hist = box.querySelector('.history');
      const zone = box.querySelector('.step-zone');
      hist.innerHTML = `<div>${expr}</div>`;
      while (toks.length > 1) {
        api.check();
        exprEl.innerHTML = '';
        const valid = validOps(toks);
        const chosen = await new Promise((resolve) => {
          toks.forEach((tk, i) => {
            const span = el(tk.t === 'op' ? `<button class="tok op" data-haptic-touch>${tk.v}</button>` : `<span class="tok ${tk.t === 'n' ? 'num' : 'paren'}">${tk.t === 'n' ? fmt(tk.v) : tk.t}</span>`);
            if (tk.t === 'op') span.onclick = () => resolve(i);
            exprEl.appendChild(span);
          });
        });
        const ops = [...exprEl.children];
        if (!valid.includes(chosen)) {
          errors++;
          sfx.bad();
          ops[chosen].classList.add('bad-pick');
          const good = valid[0];
          zone.innerHTML = `<div class="step-box">${icon('close')} ${params.rules || whyWrong(toks, chosen)} Ici, on commence par <b>${fmt(toks[good - 1].v)} ${toks[good].v} ${fmt(toks[good + 1].v)}</b>.
            <div class="row center" style="margin-top:.4rem"><button class="btn">D'accord</button></div></div>`;
          await new Promise((r) => (zone.querySelector('button').onclick = r));
          zone.innerHTML = '';
          continue;
        }
        sfx.pop();
        [chosen - 1, chosen, chosen + 1].forEach((k) => ops[k].classList.add('sel'));
        const a = toks[chosen - 1].v, op = toks[chosen].v, b = toks[chosen + 1].v;
        const expected = compute(a, op, b);
        zone.innerHTML = `<div class="step-box row center"><b>${fmt(a)} ${op} ${fmt(b)} =</b>
          <input class="num" inputmode="decimal" autocomplete="off"><button class="btn ok" data-haptic-touch>OK</button></div>`;
        const inp = zone.querySelector('input');
        setTimeout(() => inp.focus({ preventScroll: true }), 30);
        await new Promise((resolve) => {
          const go = () => {
            const v = parseNum(inp.value);
            if (Number.isNaN(v)) { inp.classList.add('wrong'); setTimeout(() => inp.classList.remove('wrong'), 400); inp.focus({ preventScroll: true }); return; }
            zone.querySelector('button').disabled = true;
            inp.disabled = true;
            if (Math.abs(v - expected) < 1e-9) { sfx.good(); inp.classList.add('right'); setTimeout(resolve, 500); } else {
              errors++;
              sfx.bad();
              inp.classList.add('wrong');
              zone.insertAdjacentHTML('beforeend', `<div class="step-box">${icon('bulb')} ${fmt(a)} ${op} ${fmt(b)} = <b>${fmt(expected)}</b> <button class="btn">OK</button></div>`);
              zone.querySelector('.step-box:last-child button').onclick = resolve;
            }
          };
          zone.querySelector('.btn.ok').onclick = go;
          inp.addEventListener('keydown', (e) => { if (e.key === 'Enter') go(); });
        });
        toks = applyOp(toks, chosen).toks;
        hist.insertAdjacentHTML('beforeend', `<div>= ${show(toks)}</div>`);
        zone.innerHTML = '';
      }
      exprEl.innerHTML = `<span class="tok num final-num">${fmt(toks[0].v)}</span>`;
      const ok = errors === 0;
      await api.answer(ok, ok ? `${expr} = <b>${fmt(toks[0].v)}</b>` : explainAll(expr, rules), question(expr, api.lesson.topic, rules), { keep: !ok });
    }
  },
  sample: (params) => question(params.generate(), params.topic, params.rules || RULES),
};
