// Content sanity tests (no browser needed): node tests/content.test.mjs
// Checks every lesson's sample questions and the math generators for correctness.
import { ENGINES } from '../js/engines/index.js';
import { allLessons, validateContent } from '../js/content/registry.js';
import { longDivision, digitsOf } from '../js/engines/posed.js';
import { evaluate } from '../js/engines/priorities.js';
import { genPriorities, genShift, genOrdre, genProblem } from '../js/content/6e/maths/ch6.js';

let failures = 0;
const fail = (msg) => { failures++; console.error('❌', msg); };
const strip = (h) => String(h).replace(/<[^>]+>/g, '').trim();

const problems = validateContent(ENGINES);
problems.forEach(fail);

// 1. every lesson can produce valid sample questions (used by the mock test and the review queue)
for (const l of allLessons()) {
  const eng = ENGINES[l.engine];
  if (!eng.sample) continue;
  for (let i = 0; i < 200; i++) {
    const q = eng.sample({ topic: l.topic, ...l.params });
    if (!q || !q.prompt || !q.explain) { fail(`${l.id}: question without prompt/explain`); break; }
    if (q.kind === 'mcq') {
      if (!(q.answer >= 0 && q.answer < q.choices.length)) fail(`${l.id}: bad answer index`);
      const texts = q.choices.map((c) => strip(c) || c);
      if (new Set(texts).size !== texts.length) { fail(`${l.id}: duplicate choices in "${strip(q.prompt)}": ${texts.join(' | ')}`); break; }
    } else if (q.kind === 'num') {
      if (!Number.isFinite(q.answer) || q.answer < 0) { fail(`${l.id}: bad numeric answer ${q.answer} for "${strip(q.prompt)}"`); break; }
    } else fail(`${l.id}: unknown kind ${q.kind}`);
  }
}

// 2. long division reproduces the real quotient
for (let i = 0; i < 2000; i++) {
  const d = 2 + Math.floor(Math.random() * 30);
  const a = 100 + Math.floor(Math.random() * 9900);
  const ld = longDivision(a, d, 'euclid');
  const q = Number(ld.steps.map((s) => s.q).join(''));
  if (q !== Math.floor(a / d) || ld.steps.at(-1).rem !== a % d) fail(`euclid ${a} ÷ ${d}`);
  if (ld.steps.some((s) => s.rem >= d || s.q > 9)) fail(`step invariant ${a} ÷ ${d}`);
}
for (const l of allLessons().filter((x) => x.engine === 'posed-div')) {
  for (const gen of l.params.rounds) {
    for (let i = 0; i < 300; i++) {
      const { a, d, mode } = gen();
      const ld = longDivision(a, d, mode);
      const intDigits = ld.commaPos;
      let qs = '';
      ld.steps.forEach((s) => { qs += s.q; if (s.commaAfter) qs += '.'; });
      const q = parseFloat(qs);
      const expected = mode === 'euclid' ? Math.floor(a / d) : Math.round((a / d) * 1e6) / 1e6;
      if (Math.abs(q - expected) > 1e-9) fail(`division ${a} ÷ ${d} (${mode}) gave ${qs}, expected ${expected}`);
      if (mode === 'dec' && ld.steps.at(-1).rem !== 0) fail(`decimal division does not terminate ${a} ÷ ${d}`);
      if (intDigits < 1) fail(`no integer digit ${a}`);
    }
  }
}

// 3. priorities: generated expressions only use natural integers at every step
for (let i = 0; i < 2000; i++) {
  const e = genPriorities();
  const { steps, value } = evaluate(e);
  if (!steps.every((s) => Number.isInteger(s.r) && s.r >= 0)) fail(`priorities ${e}`);
  if (!(value >= 0)) fail(`priorities negative ${e}`);
}
// rule checks
const check = (e, v) => { const r = evaluate(e).value; if (r !== v) fail(`evaluate ${e} = ${r}, expected ${v}`); };
check('3 + 4 × 5', 23); check('(3 + 4) × 5', 35); check('20 − 8 + 2', 14); check('24 ÷ 4 × 3', 18); check('48 ÷ (2 + 6) × 3', 18); check('50 − (12 − 2) × 3', 20);

// 4. ×/÷ by powers of ten
for (let i = 0; i < 2000; i++) {
  const { x, op, p } = genShift();
  const r = op === '×' ? x * p : x / p;
  if (!(r > 0)) fail(`shift ${x} ${op} ${p}`);
}

// 5. order of magnitude: the expected choice is the closest (log scale) to the exact value
for (let i = 0; i < 2000; i++) {
  const q = genOrdre();
  const m = strip(q.prompt).match(/([\d\s ,]+)\s*([×÷+])\s*([\d\s ,]+)/);
  if (!m) continue;
  const n = (s) => parseFloat(s.replace(/[\s ]/g, '').replace(',', '.'));
  const a = n(m[1]), b = n(m[3]);
  const exact = m[2] === '×' ? a * b : m[2] === '÷' ? a / b : a + b;
  const vals = q.choices.map((c) => n(strip(c)));
  const dist = vals.map((v) => Math.abs(Math.log10(v / exact)));
  const best = dist.indexOf(Math.min(...dist));
  if (best !== q.answer) fail(`ordre de grandeur: "${strip(q.prompt)}" choices ${q.choices.join(' | ')}`);
}

// 6. problems give positive answers
for (let i = 0; i < 2000; i++) {
  const q = genProblem();
  if (q.kind === 'num' && !(q.answer > 0)) fail(`problem answer ${q.answer}: ${strip(q.prompt)}`);
}

// 7. digitsOf
[[12.5, '125', 1], [0.8, '08', 1], [304, '304', 0], [3.07, '307', 2]].forEach(([x, s, d]) => {
  const r = digitsOf(x);
  if (r.str !== s || r.dec !== d) fail(`digitsOf ${x}`);
});

const count = allLessons().length;
console.log(failures ? `\n${failures} échec(s)` : `✅ Contenu OK : ${count} leçons vérifiées, générateurs testés.`);
process.exit(failures ? 1 : 0);
