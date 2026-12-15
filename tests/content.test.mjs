// Content sanity tests (no browser needed): node tests/content.test.mjs
// Checks every lesson's sample questions and the math generators for correctness.
import { ENGINES } from '../js/engines/index.js';
import { allLessons, allChapters, validateContent } from '../js/content/registry.js';
import { longDivision, digitsOf } from '../js/engines/posed.js';
import { evaluate } from '../js/engines/priorities.js';
import { genPriorities, genShift, genOrdre, genProblem } from '../js/content/6e/maths/ch6.js';
import { enLettres } from '../js/content/6e/maths/outils.js';
import { genLine } from '../js/content/6e/maths/ch1.js';
import { genFracLine, genCompareFrac } from '../js/content/6e/maths/ch2.js';
import { genCalc, genBuild } from '../js/content/6e/maths/ch4.js';
import { genSym } from '../js/content/6e/maths/ch5.js';
import { genConv } from '../js/content/6e/maths/ch7.js';
import { imageOf } from '../js/engines/grid.js';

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
      // fractions written differently but equal (2/6 and 1/3) would be two right answers
      const fv = texts.map((t) => { const m = t.match(/^(\d+)\s*\/\s*(\d+)$/) || t.match(/^(\d+)$/); return m ? Number(m[1]) / Number(m[2] || 1) : null; });
      if (fv.every((v) => v !== null) && new Set(fv).size !== fv.length) { fail(`${l.id}: equal fractions among choices in "${strip(q.prompt)}": ${texts.join(' | ')}`); break; }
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

// 8. hand-written banks: every item explained, MCQ valid without duplicates; ≥ 15 items per lesson
//    in the new physique-chimie / SVT chapters (the boss "Défi" mixes are exempt).
const LEGACY = new Set(['pc-ch2', 'pc-ch3']);
function checkBank(id, p) {
  let n = 0;
  for (const q of p.questions || []) {
    n++;
    if (!q.prompt || !q.explain) fail(`${id}: question without prompt/explain`);
    if (q.kind === 'mcq') {
      const texts = q.choices.map((c) => strip(c) || c);
      if (!(q.answer >= 0 && q.answer < q.choices.length)) fail(`${id}: bad answer index in "${strip(q.prompt)}"`);
      if (new Set(texts).size !== texts.length) fail(`${id}: duplicate choices in "${strip(q.prompt)}"`);
      if (q.choices.length < 2) fail(`${id}: fewer than 2 choices in "${strip(q.prompt)}"`);
    } else if (q.kind === 'num') {
      if (!Number.isFinite(q.answer)) fail(`${id}: bad numeric answer in "${strip(q.prompt)}"`);
    } else fail(`${id}: unknown kind ${q.kind}`);
  }
  for (const it of p.items || []) {
    n++;
    if (!it.label || !it.explain) fail(`${id}: item without label/explain (${it.label})`);
    if (p.bins && !p.bins.some((b) => b.id === it.bin)) fail(`${id}: unknown bin ${it.bin} for ${it.label}`);
    if (p.root) {
      const ids = []; const walk = (g) => { ids.push(g.id); (g.children || []).forEach(walk); }; walk(p.root);
      if (!ids.includes(it.group)) fail(`${id}: unknown group ${it.group} for ${it.label}`);
    }
    if ('good' in it && typeof it.good !== 'boolean') fail(`${id}: catch item without good flag (${it.label})`);
  }
  for (const pr of p.pairs || []) { n++; if (!pr.a || !pr.b || !pr.explain) fail(`${id}: memory pair incomplete`); }
  for (const sq of p.sequences || []) { n++; if (!sq.title || !sq.explain || !(sq.steps?.length >= 3)) fail(`${id}: sequence incomplete (${sq.title})`); if (new Set(sq.steps).size !== sq.steps.length) fail(`${id}: duplicate steps in ${sq.title}`); }
  for (const e of p.experiments || []) {
    n++;
    if (!e.explain || !(e.answer >= 0 && e.answer < e.choices.length)) fail(`${id}: experiment incomplete (${e.title})`);
    if (new Set(e.choices).size !== e.choices.length) fail(`${id}: duplicate choices in experiment ${e.title}`);
  }
  for (const sc of p.scenes || []) for (const o of sc.objects) { n++; if (!o.explain) fail(`${id}: hunt object without explain`); }
  if (p.spots) { n += p.spots.length; if (new Set(p.spots.map((x) => x.answer)).size !== p.spots.length) fail(`${id}: duplicate diagram labels`); }
  for (const part of p.parts || []) n += checkBank(id, part.params);
  return n;
}
for (const l of allLessons()) {
  const n = checkBank(l.id, l.params || {});
  const newSci = ['pc', 'svt'].includes(l.chapter.subjectInfo.id) && !LEGACY.has(l.chapter.id);
  if (newSci && !l.boss && n < 15) fail(`${l.id}: only ${n} hand-written items (≥ 15 expected)`);
  if (!l.topic) fail(`${l.id}: lesson without topic`);
}
// every chapter ends with a boss "Défi du chapitre"
for (const c of allChapters()) {
  const last = c.lessons.at(-1);
  if (!last?.boss) fail(`${c.id}: last lesson is not a « Défi du chapitre »`);
}

// 9. new maths generators: answers recomputed independently from the prompt
{
  const parse = (t) => Number(String(t).replace(/\s/g, '').replace(',', '.'));
  const known = { 80: 'quatre-vingts', 81: 'quatre-vingt-un', 71: 'soixante-et-onze', 200: 'deux-cents', 201: 'deux-cent-un', 1000: 'mille', 2000000: 'deux-millions', 3040200: 'trois-millions-quarante-mille-deux-cents' };
  for (const [n, w] of Object.entries(known)) if (enLettres(Number(n)) !== w) fail(`enLettres(${n}) = ${enLettres(Number(n))}`);
  const UL = ['km', 'hm', 'dam', 'm', 'dm', 'cm', 'mm'];
  for (let i = 0; i < 500; i++) {
    const q = genConv();
    const m = strip(q.prompt).match(/Convertis : ([\d\s,]+) (\w+) = … (\w+)/);
    const exp = parse(m[1]) * 10 ** (UL.indexOf(m[3]) - UL.indexOf(m[2]));
    if (Math.abs(exp - q.answer) > 1e-6 * Math.max(1, exp)) fail(`genConv ${strip(q.prompt)} → ${q.answer}`);
  }
  for (let i = 0; i < 500; i++) {
    const q = genCompareFrac();
    const nums = [...q.prompt.matchAll(/<span class="frac"><span>(\d+)<\/span><i>\/<\/i><span>(\d+)<\/span><\/span>/g)].map((x) => Number(x[1]) / Number(x[2]));
    const v2 = nums.length === 2 ? nums[1] : 1;
    const sgn = Math.abs(nums[0] - v2) < 1e-12 ? '=' : nums[0] > v2 ? '>' : '<';
    if (q.choices[q.answer] !== sgn) fail(`genCompareFrac ${strip(q.prompt)} → ${q.choices[q.answer]}`);
  }
  for (let i = 0; i < 500; i++) {
    for (const g of [genLine, genFracLine]) {
      const l = g();
      if (l.wrongTexts.length !== 3 || l.wrongTexts.includes(l.answerText) || new Set(l.wrongTexts).size !== 3) fail(`numberline distractors ${l.answerText}: ${l.wrongTexts}`);
      if (l.target <= 0 || l.target >= l.ticks || l.labels[l.target] !== undefined) fail(`numberline target ${l.target}`);
    }
    const l = genLine();
    const a = parse(l.labels[0]), b = parse(l.labels[10]);
    if (Math.abs(a + ((b - a) * l.target) / 10 - parse(l.answerText)) > 1e-9) fail(`genLine ${JSON.stringify(l)}`);
    const f = genFracLine();
    const den = Number(Object.keys(f.labels).map(Number).sort((x, y) => x - y)[1]);
    if (f.answerText !== `${f.target}/${den}`) fail(`genFracLine ${f.answerText} at ${f.target}/${den}`);
  }
  for (let i = 0; i < 500; i++) {
    const q = genCalc();
    const t = strip(q.prompt);
    const m = t.match(/Â = (\d+)° et B̂ = (\d+)°/);
    if (m && q.answer !== 180 - Number(m[1]) - Number(m[2])) fail(`genCalc ${t} → ${q.answer}`);
    if (q.kind === 'num' && !(q.answer > 0 && q.answer < 180)) fail(`genCalc angle out of range ${t}`);
  }
  for (let i = 0; i < 300; i++) {
    const spec = genSym();
    const img = imageOf(spec.given, spec.axis);
    const key = (p) => p.join(',');
    if (img.some(([c, r]) => c < 0 || r < 0 || c >= spec.cols || r >= spec.rows)) fail('genSym image outside the grid');
    if (img.some((p) => spec.given.some((g) => key(g) === key(p)))) fail('genSym image overlaps the figure');
    if (imageOf(img, spec.axis).some((p, k) => key(p) !== key(spec.given[k]))) fail('reflect is not an involution');
  }
  for (let i = 0; i < 300; i++) {
    const { angle } = genBuild();
    if (!(angle > 0 && angle < 180)) fail(`genBuild ${angle}`);
  }
}
// 10. timed engines (shooter, catch) only take MCQ questions
{
  const timed = [];
  for (const l of allLessons()) {
    if (l.engine === 'shooter') timed.push([l.id, { topic: l.topic, ...l.params }]);
    for (const part of l.params?.parts || []) if (part.engine === 'shooter') timed.push([l.id, part.params]);
  }
  for (const [id, p] of timed) for (let i = 0; i < 200; i++) { const q = ENGINES.shooter.sample(p); if (q.kind !== 'mcq') { fail(`${id}: shooter got a ${q.kind} question`); break; } }
}

const count = allLessons().length;
console.log(failures ? `\n${failures} échec(s)` : `✅ Contenu OK : ${count} leçons vérifiées, générateurs testés.`);
process.exit(failures ? 1 : 0);
