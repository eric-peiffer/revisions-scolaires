// Content sanity tests (no browser needed): node tests/content.test.mjs
// Checks every lesson's sample questions and the math generators for correctness.
import { ENGINES } from '../js/engines/index.js';
import { allLessons, allChapters, validateContent } from '../js/content/registry.js';
import { longDivision, digitsOf } from '../js/engines/posed.js';
import { evaluate } from '../js/engines/priorities.js';
import { genPriorities, genShift, genOrdre, genProblem } from '../js/content/6e/maths/ch6.js';
import { enLettres } from '../js/content/6e/maths/outils.js';
import { genCompare, genLine } from '../js/content/6e/maths/ch1.js';
import { genCalcFrac, genFracLine, genCompareFrac } from '../js/content/6e/maths/ch2.js';
import { genCalc, genBuild } from '../js/content/6e/maths/ch4.js';
import { genSym } from '../js/content/6e/maths/ch5.js';
import { genConv, genPerim, genVol } from '../js/content/6e/maths/ch7.js';
import { genTableau } from '../js/content/6e/maths/ch8.js';
import { imageOf } from '../js/engines/grid.js';
import { tokenize } from '../js/engines/tagger.js';
import { conjugate, genTable, genConjQuestion, VERBS, TENSES } from '../js/content/6e/francais/conjugaison.js';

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
      if (!Number.isInteger(q.answer) || !(q.answer >= 0 && q.answer < q.choices.length)) fail(`${l.id}: bad answer index`);
      const texts = q.choices.map((c) => strip(c) || c);
      if (new Set(texts).size !== texts.length) { fail(`${l.id}: duplicate choices in "${strip(q.prompt)}": ${texts.join(' | ')}`); break; }
      if (q.choices.length < 2) { fail(`${l.id}: fewer than 2 choices in "${strip(q.prompt)}"`); break; }
      // fractions written differently but equal (2/6 and 1/3) would be two right answers
      const fv = texts.map((t) => { const m = t.match(/^(\d+)\s*\/\s*(\d+)$/) || t.match(/^(\d+)$/); return m ? Number(m[1]) / Number(m[2] || 1) : null; });
      if (fv.every((v) => v !== null) && new Set(fv).size !== fv.length) { fail(`${l.id}: equal fractions among choices in "${strip(q.prompt)}": ${texts.join(' | ')}`); break; }
    } else if (q.kind === 'num') {
      if (!Number.isFinite(q.answer) || q.answer < 0) { fail(`${l.id}: bad numeric answer ${q.answer} for "${strip(q.prompt)}"`); break; }
    } else fail(`${l.id}: unknown kind ${q.kind}`);
  }
}

// CE1 hands-on cards and pairs can use a separate, standalone exercise in the mock test.
for (const lesson of allLessons('ce1')) {
  const { engine, params } = lesson;
  const entries = engine === 'sort' ? params.items : engine === 'memory' ? params.pairs : [];
  entries.forEach((entry, index) => {
    if (!entry.review) return;
    const random = Math.random;
    try {
      Math.random = () => (index + 0.5) / entries.length;
      const question = ENGINES[engine].sample({ topic: lesson.topic, ...params });
      if (question.kind !== entry.review.kind || question.prompt !== entry.review.prompt
        || question.answer !== entry.review.answer || question.choices !== entry.review.choices
        || question.unit !== entry.review.unit || question.visual !== entry.review.visual
        || question.explain !== entry.review.explain) {
        fail(`${lesson.id}: card ${index + 1} did not use its standalone question`);
      }
    } finally { Math.random = random; }
  });
}

{
  const originalRandom = Math.random;
  try {
    let rolls = [0.8, 0.1, 0.4, 0.5, 0, 0.75, 0.75];
    Math.random = () => rolls.shift() ?? 0;
    const equal = genCompare();
    const terms = strip(equal.prompt).match(/([\d,]+) … ([\d,]+)/);
    if (equal.choices[equal.answer] !== '=' || !terms || terms[1] === terms[2]
      || Number(terms[1].replace(',', '.')) !== Number(terms[2].replace(',', '.'))) {
      fail('Comparaison de décimaux : l’égalité doit cacher deux écritures différentes du même nombre');
    }

    for (const [label, draws] of [
      ['5/5 et 1', [0.3, 0.3, 0.42]],
      ['3/4 et 6/8', [0.6, 0.5, 0.1, 0.3, 0.34]],
    ]) {
      Math.random = () => draws.shift() ?? 0;
      const fractions = genCompareFrac();
      if (fractions.choices[fractions.answer] !== '=') fail(`Comparaison de fractions : ${label} doivent être égaux`);
    }

    const diagonal = { cols: 8, rows: 8, axis: { type: 'd' }, given: [[0, 5], [0, 6], [0, 7], [1, 7]] };
    Math.random = () => 0.1;
    const falseImage = ENGINES.grid.question(diagonal, 'Symétrie axiale');
    Math.random = () => 0.9;
    const trueImage = ENGINES.grid.question(diagonal, 'Symétrie axiale');
    if (!falseImage.choices[falseImage.answer].startsWith('Non') || !trueImage.choices[trueImage.answer].startsWith('Oui')
      || falseImage.visual === trueImage.visual) fail('Symétrie diagonale : le contrôle doit pouvoir montrer un vrai et un faux symétriques');
  } finally {
    Math.random = originalRandom;
  }
}

{
  const challenge = allLessons('6e').find(({ id }) => id === 'm7-boss');
  const [recall, length, duration] = challenge.params.parts;
  const conversion = length.params.generate();
  const elapsed = duration.params.generate();
  if (!recall.params.questions.length || recall.params.count !== 1 || conversion.kind !== 'num'
    || elapsed.kind !== 'num' || !elapsed.prompt.includes('Un film commence')) {
    fail('Défi grandeurs : un calcul de conversion et un calcul de durée doivent compléter le rappel');
  }
  const littoral = allLessons('6e').find(({ id }) => id === '6e-g3-tourisme');
  const sort = littoral.params.parts.find(({ engine }) => engine === 'sort');
  const coastalQuestion = ENGINES.sort.sample({ ...sort.params, items: sort.params.items.filter(({ label }) => label === 'Pétrolier') });
  if (!coastalQuestion.prompt.includes('Pétrolier') || !coastalQuestion.prompt.includes('indice')
    || coastalQuestion.choices[coastalQuestion.answer] !== 'Commerce maritime et industrie') {
    fail('Littoral : un navire doit être évalué comme un indice, pas comme un aménagement');
  }
}

// CE1 change questions are also drawn into the mock exam.
const ce1Change = allLessons('ce1').find(({ id }) => id === 'ce1-m-monnaie-rendu').params.questions;
for (const [cost, paid, answer] of [
  ['10 euros et 20 centimes', '11 euros', 80],
  ['2 euros et 10 centimes', '3 euros et 5 centimes', 95],
]) {
  const prompt = `Une carte coûte ${cost}. Tu donnes ${paid}. Combien de centimes te rend-on ?`;
  const question = ce1Change.find((q) => q.prompt === prompt);
  if (question?.kind !== 'num' || question.answer !== answer || question.unit !== 'c'
    || !question.explain.includes(`de ${cost} à ${paid}, ajoute ${answer} centimes`)) {
    fail(`CE1 change: "${prompt}" should give ${answer} centimes`);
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
  if (op === '÷' && p < 1) fail(`shift divides by a non-integer: ${x} ${op} ${p}`);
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
//    in chapters with hand-written banks; new challenges reuse those banks.
const LEGACY = new Set(['pc-ch2', 'pc-ch3']);
const SORTLIKE = new Set(['sort', 'catch', 'nest', 'shooter', 'quiz', undefined]);
function checkBank(id, p, engine) {
  let n = 0;
  const prompts = new Set();
  for (const q of p.questions || []) { const k = strip(q.prompt) + (q.visual || ""); if (prompts.has(k)) fail(`${id}: question asked twice: "${strip(q.prompt)}"`); prompts.add(k); }
  for (const q of p.questions || []) {
    n++;
    if (!q.prompt || !q.explain) fail(`${id}: question without prompt/explain`);
    if (q.kind === 'mcq') {
      const texts = q.choices.map((c) => strip(c) || c);
      if (!Number.isInteger(q.answer) || !(q.answer >= 0 && q.answer < q.choices.length)) fail(`${id}: bad answer index in "${strip(q.prompt)}"`);
      if (new Set(texts).size !== texts.length) fail(`${id}: duplicate choices in "${strip(q.prompt)}"`);
      if (q.choices.length < 2) fail(`${id}: fewer than 2 choices in "${strip(q.prompt)}"`);
    } else if (q.kind === 'num') {
      if (!Number.isFinite(q.answer)) fail(`${id}: bad numeric answer in "${strip(q.prompt)}"`);
    } else fail(`${id}: unknown kind ${q.kind}`);
  }
  if (!SORTLIKE.has(engine)) n += checkTextItems(id, p, engine);
  else for (const it of p.items || []) {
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
  for (const ev of p.events || []) {
    n++;
    if (!ev.label || !ev.explain || !Number.isFinite(ev.year)) fail(`${id}: frise event incomplete (${ev.label})`);
    else if (ev.year < p.from || ev.year > p.to) fail(`${id}: frise event outside the frise (${ev.label}, ${ev.year})`);
    if (ev.year === 0) fail(`${id}: there is no year 0 (${ev.label})`);
  }
  if (p.events && new Set(p.events.map((e) => e.date || e.year)).size < 4) fail(`${id}: frise needs ≥ 4 different dates`);
  if (p.places) {
    const [, , W, H] = p.viewBox.split(/\s+/).map(Number);
    for (const pl of p.places) {
      n++;
      if (!pl.name || !pl.explain) fail(`${id}: map place incomplete (${pl.name})`);
      if (!(pl.x >= 0 && pl.x <= W && pl.y >= 0 && pl.y <= H)) fail(`${id}: map place outside the map (${pl.name})`);
    }
    if (new Set(p.places.map((x) => x.name)).size !== p.places.length) fail(`${id}: duplicate map places`);
    if (p.places.length < 4) fail(`${id}: map needs ≥ 4 places`);
  }
  for (const d of p.docs || []) {
    if (!d.title || !d.text || !d.questions?.length) fail(`${id}: document incomplete (${d.title})`);
    n += checkBank(id, { questions: d.questions }, 'quiz');
  }
  for (const part of p.parts || []) n += checkBank(id, part.params, part.engine);
  return n;
}
/** Typed / tapped answers (tagger, dictee, builder, listen). */
function checkTextItems(id, p, engine) {
  let n = 0;
  const seen = new Set();
  for (const it of p.items || []) {
    n++;
    if (!it.explain) fail(`${id}: item without explanation (${JSON.stringify(it).slice(0, 60)})`);
    const key = it.sentence || it.text || it.answer || it.say;
    if (seen.has(key + (it.ask || '') + (it.prompt || ''))) fail(`${id}: item twice: ${key}`);
    seen.add(key + (it.ask || '') + (it.prompt || ''));
    if (engine === 'tagger') {
      if (!it.ask || !/\[[^\]]+\]/.test(it.sentence) || (it.sentence.match(/\[/g) || []).length !== (it.sentence.match(/\]/g) || []).length) fail(`${id}: tagger item malformed: ${it.sentence}`);
      const toks = tokenize(it.sentence);
      if (!toks.some((k) => k.target)) fail(`${id}: tagger item without target word: ${it.sentence}`);
      if (toks.filter((k) => k.word).every((k) => k.target)) fail(`${id}: every word is a target: ${it.sentence}`);
    } else if (engine === 'dictee') {
      const m = (it.text || '').match(/\[(.+?)\]/g) || [];
      if (m.length !== 1) fail(`${id}: dictee needs exactly one [gap]: ${it.text}`);
      const ans = m[0]?.slice(1, -1);
      if (!it.wrong?.length) fail(`${id}: dictee without wrong forms: ${it.text}`);
      if ((it.wrong || []).some((w) => w.trim().toLowerCase() === (ans || '').toLowerCase())) fail(`${id}: dictee wrong form equals the answer: ${it.text}`);
    } else if (engine === 'builder') {
      if (!it.prompt || !it.answer || it.answer.split(/\s+/).length < 2) fail(`${id}: builder item incomplete: ${it.answer}`);
      if ((it.extra || []).some((w) => it.answer.split(/\s+/).includes(w))) fail(`${id}: builder decoy already in the answer: ${it.answer}`);
      const tiles = [...it.answer.split(/\s+/), ...(it.extra || [])].map((w) => w.replace(/’/g, "'"));
      for (const alt of it.alts || []) {
        const remaining = tiles.slice();
        const reachable = alt.trim().replace(/’/g, "'").split(/\s+/).every((word) => {
          const index = remaining.indexOf(word);
          if (index === -1) return false;
          remaining.splice(index, 1);
          return true;
        });
        if (!reachable) fail(`${id}: builder alternative cannot be assembled: ${alt}`);
      }
    } else if (engine === 'listen') {
      if (!it.say || !Array.isArray(it.choices) || !Number.isInteger(it.answer) || !(it.answer >= 0 && it.answer < it.choices.length)) fail(`${id}: listen item incomplete: ${it.say}`);
      else if (new Set(it.choices.map(strip)).size !== it.choices.length) fail(`${id}: listen duplicate choices: ${it.say}`);
    }
  }
  return n;
}
const ADDED_SUBJECTS = ['education-musicale', 'arts-plastiques'];
const HAND_WRITTEN_SUBJECTS = ['pc', 'svt', 'hgemc', 'francais', 'anglais', ...ADDED_SUBJECTS];
const subjectIds = new Set(allChapters('6e').map((c) => c.subjectInfo.id));
for (const id of ADDED_SUBJECTS) {
  if (!subjectIds.has(id)) fail(`6e: missing subject ${id}`);
}
if (subjectIds.has('technologie')) fail('6e: retired subject technologie still registered');
for (const level of ['ce1', 'ce2']) {
  const subjects = new Set(allChapters(level).map((c) => c.subjectInfo.id));
  for (const id of ['francais', 'maths', 'qlm', 'emc', 'anglais']) {
    if (!subjects.has(id)) fail(`${level}: missing subject ${id}`);
  }
}
for (const level of ['5e', '3e']) {
  const subjects = new Set(allChapters(level).map((c) => c.subjectInfo.id));
  for (const id of ['francais', 'maths', 'histoire-geographie', 'emc', 'anglais', 'espagnol', 'pc', 'svt',
    'technologie', 'arts-plastiques', 'education-musicale', 'eps']) {
    if (!subjects.has(id)) fail(`${level}: missing subject ${id}`);
  }
}
for (const l of allLessons()) {
  const n = checkBank(l.id, l.params || {}, l.engine);
  const level = l.chapter.levelInfo.id;
  const elementary = ['ce1', 'ce2'].includes(level);
  const laterMiddleSchool = ['5e', '3e'].includes(level);
  const handWritten = !laterMiddleSchool && HAND_WRITTEN_SUBJECTS.includes(l.chapter.subjectInfo.id) && !LEGACY.has(l.chapter.id) && !l.params?.generate;
  const checkMinimum = handWritten && (!l.boss || ADDED_SUBJECTS.includes(l.chapter.subjectInfo.id));
  if (elementary && n < 15 && ENGINES[l.engine].sample) {
    const prompts = new Set();
    for (let i = 0; i < 400 && prompts.size < 15; i++) {
      const q = ENGINES[l.engine].sample({ topic: l.topic, ...l.params });
      prompts.add(`${strip(q.prompt)}|${q.visual || ''}`);
    }
    if (prompts.size < 15) fail(`${l.id}: only ${prompts.size} distinct items drawn (≥ 15 expected)`);
  } else if ((checkMinimum || elementary) && n < 15) {
    fail(`${l.id}: only ${n} hand-written items (≥ 15 expected)`);
  }
  if ((elementary || laterMiddleSchool) && !l.id.startsWith(`${level}-`)) fail(`${l.id}: ${level} prefix missing`);
  if (!l.topic) fail(`${l.id}: lesson without topic`);
}
// every chapter ends with a boss "Défi du chapitre"
for (const c of allChapters()) {
  const last = c.lessons.at(-1);
  if (!last?.boss) fail(`${c.id}: last lesson is not a « Défi du chapitre »`);
  const level = c.levelInfo.id;
  if (['5e', '3e'].includes(level)) {
    const regular = c.lessons.slice(0, -1);
    if (!c.id.startsWith(`${level}-`) || regular.some((l) => l.boss) || new Set(regular.map((l) => l.engine)).size < 2) {
      fail(`${c.id}: expected a ${level} chapter with varied lessons before its challenge`);
    }
    const exam = regular.some((l) => l.exam !== false && ENGINES[l.engine].sample);
    if (level === '3e' && c.subjectInfo.id === 'eps') {
      if (exam) fail(`${c.id}: EPS is an ungraded study aid in 3e`);
    } else if (!exam) fail(`${c.id}: no mock exam questions`);
  } else if (['ce1', 'ce2'].includes(c.levelInfo.id) || ADDED_SUBJECTS.includes(c.subjectInfo.id)) {
    const regular = c.lessons.filter((l) => !l.boss).length;
    if (regular < 3 || regular > 6 || regular !== c.lessons.length - 1) {
      fail(`${c.id}: expected 3–6 regular lessons and one challenge`);
    }
  }
}

// 9. new maths generators: answers recomputed independently from the prompt
{
  const parse = (t) => Number(String(t).replace(/\s/g, '').replace(',', '.'));
  const known = { 80: 'quatre-vingts', 81: 'quatre-vingt-un', 71: 'soixante-et-onze', 200: 'deux-cents', 201: 'deux-cent-un', 1000: 'mille', 2000000: 'deux-millions', 3040200: 'trois-millions-quarante-mille-deux-cents' };
  for (const [n, w] of Object.entries(known)) if (enLettres(Number(n)) !== w) fail(`enLettres(${n}) = ${enLettres(Number(n))}`);
  const UL = ['km', 'hm', 'dam', 'm', 'dm', 'cm', 'mm'];
  const random = Math.random;
  try {
    // First draw a flat 2.1 / 5.2 / 7.3 triangle, then a valid one.
    const draws = [0.5, 0, ...[21, 52, 73, 21, 52, 72].map((x) => (x - 14.5) / 66)];
    Math.random = () => draws.shift();
    const q = genPerim();
    if (q.answer !== 14.5) fail(`genPerim accepted flat triangle: ${q.prompt}`);

    Math.random = () => 0.99;
    const stack = genVol();
    const [, width, height] = stack.visual.match(/viewBox="0 0 (\d+) (\d+)"/).map(Number);
    for (const [, points] of stack.visual.matchAll(/points="([^"]+)"/g)) {
      if (points.split(' ').some((point) => {
        const [x, y] = point.split(',').map(Number);
        return x <= 0 || y <= 0 || x >= width || y >= height;
      })) {
        fail('genVol clips the largest stack');
        break;
      }
    }
  } finally {
    Math.random = random;
  }
  for (let i = 0; i < 500; i++) {
    const q = genConv();
    const m = strip(q.prompt).match(/Convertis : ([\d\s,]+) (\w+) = … (\w+)/);
    const exp = parse(m[1]) * 10 ** (UL.indexOf(m[3]) - UL.indexOf(m[2]));
    if (Math.abs(exp - q.answer) > 1e-6 * Math.max(1, exp)) fail(`genConv ${strip(q.prompt)} → ${q.answer}`);
  }
  for (let i = 0; i < 500; i++) {
    const q = genTableau();
    let expected;
    if (q.visual) {
      const [xs, ys] = [...q.visual.matchAll(/<tr>(.*?)<\/tr>/g)]
        .map((row) => [...row[1].matchAll(/<td>(.*?)<\/td>/g)].map((cell) => parse(cell[1])));
      expected = ys[0] * xs.at(-1) / xs[0];
    } else {
      const [, n, total, m] = q.prompt.match(/^(\d+) cahiers identiques coûtent ([\d,]+) €. Combien coûtent (\d+)/);
      expected = parse(total) * Number(m) / Number(n);
    }
    if (Math.abs(q.answer - expected) > 1e-9) fail(`genTableau ${q.answer}, expected ${expected}: ${q.visual || q.prompt}`);
  }
  for (let i = 0; i < 500; i++) {
    const q = genCompareFrac();
    const nums = [...q.prompt.matchAll(/<span class="frac"><span>(\d+)<\/span><i>\/<\/i><span>(\d+)<\/span><\/span>/g)].map((x) => Number(x[1]) / Number(x[2]));
    const v2 = nums.length === 2 ? nums[1] : 1;
    const sgn = Math.abs(nums[0] - v2) < 1e-12 ? '=' : nums[0] > v2 ? '>' : '<';
    if (q.choices[q.answer] !== sgn) fail(`genCompareFrac ${strip(q.prompt)} → ${q.choices[q.answer]}`);
  }
  for (let i = 0; i < 500; i++) {
    const q = genCalcFrac();
    const expression = strip(q.prompt).replace('Calcule : ', '');
    const [left, op, right] = expression.split(' ');
    const fraction = (s) => {
      const [numerator, denominator = 1] = s.split('/').map(Number);
      return numerator / denominator;
    };
    const a = fraction(left), b = fraction(right);
    const expected = op === '+' ? a + b : op === '−' ? a - b : a * b;
    const choices = q.choices.map((choice) => fraction(strip(choice)));
    const correct = (value) => Math.abs(value - expected) < 1e-12;
    if (!correct(choices[q.answer]) || choices.filter(correct).length !== 1) fail(`genCalcFrac ${expression}: ${choices}`);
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
// 11. French conjugation: reference forms, and every generated table / question is consistent
{
  const REF = [
    ['chanter', 'present', 2, 'chante'], ['manger', 'present', 3, 'mangeons'], ['commencer', 'present', 3, 'commençons'], ['appeler', 'present', 0, 'appelle'],
    ['appeler', 'present', 3, 'appelons'], ['acheter', 'present', 5, 'achètent'], ['finir', 'present', 5, 'finissent'], ['être', 'present', 4, 'êtes'],
    ['avoir', 'present', 5, 'ont'], ['aller', 'present', 0, 'vais'], ['faire', 'present', 4, 'faites'], ['dire', 'present', 4, 'dites'], ['venir', 'present', 5, 'viennent'],
    ['pouvoir', 'present', 0, 'peux'], ['voir', 'present', 3, 'voyons'], ['vouloir', 'present', 5, 'veulent'], ['prendre', 'present', 5, 'prennent'],
    ['manger', 'imparfait', 0, 'mangeais'], ['manger', 'imparfait', 3, 'mangions'], ['commencer', 'imparfait', 2, 'commençait'], ['finir', 'imparfait', 2, 'finissait'],
    ['être', 'imparfait', 3, 'étions'], ['faire', 'imparfait', 0, 'faisais'], ['voir', 'imparfait', 4, 'voyiez'], ['prendre', 'imparfait', 5, 'prenaient'],
    ['chanter', 'futur', 0, 'chanterai'], ['appeler', 'futur', 2, 'appellera'], ['acheter', 'futur', 3, 'achèterons'], ['finir', 'futur', 5, 'finiront'], ['être', 'futur', 2, 'sera'],
    ['avoir', 'futur', 0, 'aurai'], ['aller', 'futur', 3, 'irons'], ['faire', 'futur', 1, 'feras'], ['venir', 'futur', 2, 'viendra'], ['pouvoir', 'futur', 2, 'pourra'],
    ['voir', 'futur', 0, 'verrai'], ['vouloir', 'futur', 5, 'voudront'], ['prendre', 'futur', 4, 'prendrez'], ['dire', 'futur', 3, 'dirons'],
    ['chanter', 'passe-simple', 2, 'chanta'], ['chanter', 'passe-simple', 5, 'chantèrent'], ['manger', 'passe-simple', 2, 'mangea'], ['commencer', 'passe-simple', 2, 'commença'],
    ['finir', 'passe-simple', 2, 'finit'], ['finir', 'passe-simple', 5, 'finirent'], ['être', 'passe-simple', 2, 'fut'], ['avoir', 'passe-simple', 5, 'eurent'], ['aller', 'passe-simple', 2, 'alla'],
    ['faire', 'passe-simple', 5, 'firent'], ['dire', 'passe-simple', 2, 'dit'], ['venir', 'passe-simple', 2, 'vint'], ['venir', 'passe-simple', 5, 'vinrent'], ['pouvoir', 'passe-simple', 2, 'put'],
    ['voir', 'passe-simple', 5, 'virent'], ['vouloir', 'passe-simple', 2, 'voulut'], ['prendre', 'passe-simple', 2, 'prit'],
    ['chanter', 'passe-compose', 0, 'ai chanté'], ['aller', 'passe-compose', 2, 'est allé'], ['aller', 'passe-compose', 5, 'sont allés'], ['venir', 'passe-compose', 3, 'sommes venus'],
    ['tomber', 'passe-compose', 1, 'es tombé'], ['finir', 'passe-compose', 4, 'avez fini'], ['prendre', 'passe-compose', 2, 'a pris'], ['être', 'passe-compose', 0, 'ai été'], ['avoir', 'passe-compose', 5, 'ont eu'],
    ['faire', 'plus-que-parfait', 0, 'avais fait'], ['arriver', 'plus-que-parfait', 5, 'étaient arrivés'], ['voir', 'plus-que-parfait', 3, 'avions vu'],
    ['chanter', 'imperatif', 1, 'chante'], ['finir', 'imperatif', 3, 'finissons'], ['être', 'imperatif', 1, 'sois'], ['avoir', 'imperatif', 4, 'ayez'], ['aller', 'imperatif', 1, 'va'],
    ['faire', 'imperatif', 4, 'faites'], ['dire', 'imperatif', 4, 'dites'], ['venir', 'imperatif', 1, 'viens'], ['prendre', 'imperatif', 3, 'prenons'], ['manger', 'imperatif', 3, 'mangeons'],
    ['chanter', 'conditionnel', 0, 'chanterais'], ['être', 'conditionnel', 2, 'serait'], ['avoir', 'conditionnel', 3, 'aurions'], ['aller', 'conditionnel', 5, 'iraient'], ['faire', 'conditionnel', 4, 'feriez'],
    ['venir', 'conditionnel', 0, 'viendrais'], ['pouvoir', 'conditionnel', 2, 'pourrait'], ['vouloir', 'conditionnel', 0, 'voudrais'], ['voir', 'conditionnel', 5, 'verraient'], ['finir', 'conditionnel', 1, 'finirais'],
  ];
  for (const [v, t, p, f] of REF) if (conjugate(v, t, p) !== f) fail(`conjugate(${v}, ${t}, ${p}) = ${conjugate(v, t, p)}, expected ${f}`);
  if (conjugate('pouvoir', 'imperatif', 1) !== null || conjugate('chanter', 'imperatif', 0) !== null) fail('impératif: only tu/nous/vous, none for pouvoir');
  for (let i = 0; i < 3000; i++) {
    const tenses = [Object.keys(TENSES)[i % 8]];
    const t = genTable({ tenses });
    if (!t.rows.length || t.rows.some((r) => !r.answer || r.wrong.includes(r.answer) || (r.alts || []).includes(r.answer) || r.wrong.length < 2)) fail(`genTable ${t.title}: ${JSON.stringify(t.rows)}`);
    const q = genConjQuestion({ tenses });
    if (new Set(q.choices).size !== q.choices.length || q.choices.length < 3) fail(`genConjQuestion choices ${q.prompt}: ${q.choices}`);
  }
  for (let i = 0; i < 500; i++) {
    const t = genTable({ tenses: ['passe-simple'], persons: [2, 5] });
    if (t.rows.some((r) => !['il', 'ils'].includes(r.label))) fail(`genTable persons option: ${t.rows.map((r) => r.label)}`);
  }
  if (VERBS.all.length < 30) fail('conjugation: verb list too short');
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
