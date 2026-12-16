// Mathématiques – Chapitre 6 : calculs (opérations posées, priorités, ordre de grandeur, ×/÷ par 10…, problèmes).
// All exercises are randomly generated so they never run out.
import { rnd, pick, fmt, clean } from '../../../core.js';
import { evaluate } from '../../../engines/priorities.js';

/* ---------- helpers ---------- */
const digits = (len, noZero = false) => { let s = ''; for (let k = 0; k < len; k++) s += rnd(k === 0 || noZero ? 1 : 0, 9); return s; };
const dec = (intDigits, decimals) => { let s = digits(intDigits + decimals); if (decimals) s = s.slice(0, -1) + rnd(1, 9); return parseInt(s, 10) / 10 ** decimals; };

/* ---------- posed operations ---------- */
const mult = {
  int1: () => ({ a: dec(3, 0), b: rnd(3, 9) }),
  int2: () => ({ a: dec(3, 0), b: parseInt(digits(2, true), 10) }),
  decInt: () => ({ a: dec(pick([1, 2]), pick([1, 2])), b: pick([rnd(3, 9), parseInt(digits(2, true), 10)]) }),
  decDec: () => pick([
    () => ({ a: dec(pick([1, 2]), 1), b: dec(1, 1) }),
    () => ({ a: dec(2, 1), b: rnd(2, 9) / 10 }),
  ])(),
};

function divEuclid1() { return { a: rnd(100, 9999), d: rnd(3, 9), mode: 'euclid' }; }
function divEuclid2() { return { a: rnd(200, 999), d: pick([11, 12, 13, 14, 15, 16, 18, 21, 22, 24, 25, 32]), mode: 'euclid' }; }
function divDecimal() {
  for (;;) {
    const d = pick([2, 3, 4, 5, 6, 7, 8]);
    const q = rnd(11, 999) / pick([10, 100]);
    const a = clean(q * d);
    const decs = (String(a).split('.')[1] || '').length;
    if (decs <= 2 && a >= 5 && a < 1000) return { a, d, mode: 'dec' };
  }
}

/* ---------- priorities ---------- */
const TEMPLATES = [
  'a + b × c', 'a × b + c', 'A − b × c', 'a × b − c × d', 'a + b × c − d', '(a + b) × c', 'a × (b + c)',
  'a × (A − b)', '(A − b) × (c + d)', 'A + b ÷ c', 'A ÷ b + c × d', 'A − b + c', 'A ÷ b × c', 'a × b ÷ c',
  '(a + b) ÷ c', 'A − (b + c)', 'a + (A − b) × c', '(a + b × c) − d', 'a × (b + c × d)', 'A − b − c', '(a × b − c) ÷ d', 'A − (b − c) × d',
];
export function genPriorities() {
  for (let guard = 0; guard < 2000; guard++) {
    const t = pick(TEMPLATES);
    const expr = t.replace(/[abcdA]/g, (m) => (m === 'A' ? rnd(12, 60) : rnd(2, 12)));
    const { value, steps } = evaluate(expr);
    if (steps.every((s) => Number.isInteger(s.r) && s.r >= 0) && value <= 300) return expr;
  }
  return '3 + 4 × 5';
}

/* ---------- order of magnitude ---------- */
const r1 = (x) => { const p = 10 ** Math.floor(Math.log10(x)); return Math.round(x / p) * p; };
function withSig(sig) { // a number with `sig` significant digits in a random decade
  const e = rnd(-1, 3);
  return clean(rnd(10 ** (sig - 1) + 1, 10 ** sig - 1) * 10 ** (e - sig + 1));
}
export function genOrdre() {
  const kind = pick(['mul', 'mul', 'add', 'div', 'plausible']);
  if (kind === 'mul' || kind === 'plausible') {
    let x, y;
    do { x = withSig(3); y = withSig(pick([2, 3])); } while (x * y < 1 || x * y > 1e6 || r1(x) === x || r1(y) === y);
    const est = clean(r1(x) * r1(y));
    if (kind === 'mul') {
      return {
        kind: 'mcq', topic: 'Ordre de grandeur', prompt: `Un ordre de grandeur de <b>${fmt(x)} × ${fmt(y)}</b> ?`,
        choices: [fmt(est), fmt(clean(est / 10)), fmt(clean(est * 10)), fmt(clean(est * 100))], answer: 0,
        explain: `On arrondit chaque nombre à un nombre simple : ${fmt(x)} ≈ ${fmt(r1(x))} et ${fmt(y)} ≈ ${fmt(r1(y))}. Puis ${fmt(r1(x))} × ${fmt(r1(y))} = <b>${fmt(est)}</b>. (Le calcul exact donne ${fmt(clean(x * y))}, c'est bien proche !)`,
      };
    }
    const exact = clean(x * y);
    return {
      kind: 'mcq', topic: 'Ordre de grandeur', prompt: `Sans poser l'opération : quel est le bon résultat de <b>${fmt(x)} × ${fmt(y)}</b> ?`,
      choices: [fmt(exact), fmt(clean(exact / 10)), fmt(clean(exact * 10)), fmt(clean(exact / 100))], answer: 0,
      explain: `Ordre de grandeur : ${fmt(r1(x))} × ${fmt(r1(y))} = ${fmt(est)}. Le seul résultat proche de ${fmt(est)} est <b>${fmt(exact)}</b>. Les autres sont 10 ou 100 fois trop grands ou trop petits : une virgule mal placée !`,
    };
  }
  if (kind === 'add') {
    const x = rnd(110, 990) * pick([1, 10]), y = rnd(110, 990) * pick([1, 10]);
    const rx = Math.round(x / 100) * 100, ry = Math.round(y / 100) * 100;
    const est = rx + ry;
    return {
      kind: 'mcq', topic: 'Ordre de grandeur', prompt: `Un ordre de grandeur de <b>${fmt(x)} + ${fmt(y)}</b> ?`,
      choices: [fmt(est), fmt(est * 10), fmt(Math.round(est / 10)), fmt(rx * ry)], answer: 0,
      explain: `On arrondit à la centaine : ${fmt(x)} ≈ ${fmt(rx)} et ${fmt(y)} ≈ ${fmt(ry)}, donc ${fmt(rx)} + ${fmt(ry)} = <b>${fmt(est)}</b>.`,
    };
  }
  const d0 = pick([20, 30, 40, 50, 60, 70, 80]);
  const q0 = pick([2, 3, 4, 5, 6, 7, 8, 9]) * pick([10, 100]);
  const d = d0 + rnd(-2, 2) || d0 + 1;
  const a = d0 * q0 + rnd(-(d0 * q0) / 50, (d0 * q0) / 50) | 0;
  return {
    kind: 'mcq', topic: 'Ordre de grandeur', prompt: `Un ordre de grandeur de <b>${fmt(a)} ÷ ${d}</b> ?`,
    choices: [fmt(q0), fmt(q0 / 10), fmt(q0 * 10), fmt(q0 * 100)], answer: 0,
    explain: `On choisit des nombres simples qui « vont bien ensemble » : ${fmt(a)} ≈ ${fmt(d0 * q0)} et ${d} ≈ ${d0}. Or ${fmt(d0 * q0)} ÷ ${d0} = <b>${fmt(q0)}</b>.`,
  };
}

/* ---------- × and ÷ by 10, 100, 1000, 0,1 ... ---------- */
export function genShift() {
  for (;;) {
    const x = clean(rnd(1, 9999) / 10 ** rnd(0, 3));
    const p = pick([10, 100, 1000, 0.1, 0.01, 0.001]);
    const op = p < 1 ? '×' : pick(['×', '÷']);
    const res = clean(op === '×' ? x * p : x / p);
    const fits = (v) => v < 1e5 && v >= 1e-4 && Math.abs(Math.round(v * 1e4) - v * 1e4) < 1e-6;
    if (fits(x) && fits(res) && res !== x) return { x, op, p };
  }
}

/* ---------- story problems ---------- */
const prenom = () => pick(['Léa', 'Tom', 'Inès', 'Noah', 'Jade', 'Lucas', 'Chloé', 'Adam', 'Zoé', 'Malo', 'Lina', 'Hugo']);
const PROBLEMS = [
  () => {
    const n = rnd(3, 6), p = pick([1.25, 2.4, 1.8, 3.5, 2.15, 2.6, 1.95]);
    const cost = clean(n * p), B = cost < 20 ? 20 : 50, rendu = clean(B - cost);
    return { kind: 'num', unit: '€', prompt: `${prenom()} achète ${n} cahiers à ${fmt(p)} € l'un. Le paiement se fait avec un billet de ${B} €. Quelle monnaie doit-on rendre ?`, answer: rendu,
      explain: `① Prix des cahiers : ${n} × ${fmt(p)} = ${fmt(cost)} €. ② Monnaie rendue : ${B} − ${fmt(cost)} = <b>${fmt(rendu)} €</b>.` };
  },
  () => {
    const k = rnd(3, 6), share = rnd(150, 1200) / 100, s = clean(share * k);
    return { kind: 'num', unit: '€', prompt: `${k} amis partagent équitablement une cagnotte de ${fmt(s)} €. Combien chacun reçoit-il ?`, answer: share,
      explain: `Partager équitablement, c'est diviser : ${fmt(s)} ÷ ${k} = <b>${fmt(share)} €</b>. Vérification : ${k} × ${fmt(share)} = ${fmt(s)}.` };
  },
  () => {
    const size = pick([6, 12]), N = rnd(40, 150);
    const q = Math.floor(N / size), r = N % size;
    if (r === 0) return PROBLEMS[2]();
    return { kind: 'num', unit: 'boîtes', prompt: `Une ferme a ramassé ${N} œufs. On les range dans des boîtes de ${size}. Combien de boîtes faut-il au minimum pour ranger <b>tous</b> les œufs ?`, answer: q + 1,
      explain: `Division euclidienne : ${N} = ${size} × ${q} + ${r}. ${q} boîtes sont pleines, mais il reste ${r} œufs : il faut une boîte de plus. Réponse : <b>${q + 1} boîtes</b>.` };
  },
  () => {
    const m = pick([1.5, 2.5, 3, 1.2, 0.8, 2.4]), p = pick([3.2, 2.5, 4, 1.8, 2.9]);
    const t = clean(m * p);
    return { kind: 'num', unit: '€', prompt: `Les pommes coûtent ${fmt(p)} € le kilogramme. Combien paie-t-on pour ${fmt(m)} kg de pommes ?`, answer: t,
      explain: `Prix = masse × prix d'un kilo : ${fmt(m)} × ${fmt(p)} = <b>${fmt(t)} €</b>. (Ordre de grandeur pour vérifier : ${fmt(Math.round(m))} × ${fmt(Math.round(p))} = ${fmt(Math.round(m) * Math.round(p))}.)` };
  },
  () => {
    const cars = rnd(2, 4), places = pick([48, 52, 55, 60]), N = rnd(cars * places - 40, cars * places - 3);
    const libres = cars * places - N;
    return { kind: 'num', unit: 'places', prompt: `Pour une sortie, le collège réserve ${cars} cars de ${places} places. ${N} élèves et professeurs montent. Combien reste-t-il de places libres ?`, answer: libres,
      explain: `① Nombre total de places : ${cars} × ${places} = ${cars * places}. ② Places libres : ${cars * places} − ${N} = <b>${libres}</b>.` };
  },
  () => {
    const n = rnd(3, 9), extra = pick([150, 250, 300, 50]);
    const d = n * 400 + extra;
    return { kind: 'num', unit: 'm', prompt: `${prenom()} fait ${n} tours d'une piste de 400 m, puis encore ${extra} m. Quelle distance totale cela fait-il, en mètres ?`, answer: d,
      explain: `${n} × 400 = ${n * 400} m, puis ${n * 400} + ${extra} = <b>${fmt(d)} m</b> (soit ${fmt(d / 1000)} km).` };
  },
  () => {
    const base = 4, per = pick([75, 50, 60, 45, 80]), qty = per * base, want = pick([6, 8, 10, 2, 12]);
    const ans = per * want;
    return { kind: 'num', unit: 'g', prompt: `Une recette pour ${base} personnes demande ${qty} g de farine. Quelle masse de farine faut-il pour ${want} personnes ?`, answer: ans,
      explain: `① Pour 1 personne : ${qty} ÷ ${base} = ${per} g. ② Pour ${want} personnes : ${want} × ${per} = <b>${fmt(ans)} g</b>.` };
  },
  () => {
    const pa = pick([9.5, 8.2, 10.4, 7.9]), pe = pick([5.5, 4.8, 6.2, 5]), na = rnd(1, 3), ne = rnd(2, 4);
    const t = clean(na * pa + ne * pe);
    return { kind: 'num', unit: '€', prompt: `Au cinéma, une place adulte coûte ${fmt(pa)} € et une place enfant ${fmt(pe)} €. Combien paie une famille de ${na} adulte${na > 1 ? 's' : ''} et ${ne} enfants ?`, answer: t,
      explain: `${na} × ${fmt(pa)} + ${ne} × ${fmt(pe)} = ${fmt(clean(na * pa))} + ${fmt(clean(ne * pe))} = <b>${fmt(t)} €</b>. (Les multiplications d'abord !)` };
  },
  () => {
    const k = pick([4, 5, 6, 8]), piece = rnd(12, 45) / 10, L = clean(piece * k);
    return { kind: 'num', unit: 'm', prompt: `On coupe un ruban de ${fmt(L)} m en ${k} morceaux de même longueur. Quelle est la longueur d'un morceau ?`, answer: piece,
      explain: `${fmt(L)} ÷ ${k} = <b>${fmt(piece)} m</b>. Vérification : ${k} × ${fmt(piece)} = ${fmt(L)}.` };
  },
  () => {
    const start = rnd(10, 60), w = pick([2.5, 3.5, 4.5, 1.75, 5.25]), n = rnd(4, 10);
    const t = clean(start + w * n);
    return { kind: 'num', unit: '€', prompt: `${prenom()} a ${start} € dans sa tirelire. Chaque semaine, ${fmt(w)} € sont ajoutés, pendant ${n} semaines. Quelle somme contiendra la tirelire à la fin ?`, answer: t,
      explain: `① Économies : ${n} × ${fmt(w)} = ${fmt(clean(n * w))} €. ② Total : ${start} + ${fmt(clean(n * w))} = <b>${fmt(t)} €</b>.` };
  },
  () => {
    const n = pick([2, 3, 4, 5]), per = 6, vol = pick([1.5, 0.5, 0.33, 1.25]);
    const t = clean(n * per * vol);
    return { kind: 'num', unit: 'L', prompt: `Un pack contient ${per} bouteilles de ${fmt(vol)} L. Combien de litres y a-t-il dans ${n} packs ?`, answer: t,
      explain: `${n} packs = ${n} × ${per} = ${n * per} bouteilles, et ${n * per} × ${fmt(vol)} = <b>${fmt(t)} L</b>.` };
  },
  () => {
    const n = pick([4, 5, 8]), unit = pick([1.2, 0.85, 1.5, 2.25]), total = clean(n * unit), m = pick([3, 6, 7, 10]);
    const ans = clean(unit * m);
    return { kind: 'num', unit: '€', prompt: `${n} stylos coûtent ${fmt(total)} €. Combien coûtent ${m} stylos ?`, answer: ans,
      explain: `① Prix d'un stylo : ${fmt(total)} ÷ ${n} = ${fmt(unit)} €. ② ${m} stylos : ${m} × ${fmt(unit)} = <b>${fmt(ans)} €</b>.` };
  },
  () => {
    const pages = pick([180, 240, 300, 256, 210]), per = pick([12, 15, 20, 16]);
    const q = Math.ceil(pages / per);
    return { kind: 'num', unit: 'jours', prompt: `Un livre a ${pages} pages. ${prenom()} lit ${per} pages par jour. Combien de jours lui faut-il pour finir le livre (le dernier jour peut être incomplet) ?`, answer: q,
      explain: pages % per === 0 ? `${pages} ÷ ${per} = <b>${q} jours</b>.` : `${pages} = ${per} × ${Math.floor(pages / per)} + ${pages % per} : après ${Math.floor(pages / per)} jours il reste ${pages % per} pages, donc il faut <b>${q} jours</b>.` };
  },
  () => {
    const n = pick([8, 5, 4]), unit = pick([0.85, 0.95, 1.2, 1.5]), total = clean(n * unit), m = pick([3, 6, 7]);
    return { kind: 'mcq', prompt: `${n} croissants coûtent ${fmt(total)} €. Pour calculer le prix de ${m} croissants, tu cherches d'abord le <b>prix d'un seul croissant</b>. Quelle opération donne ce prix ?`,
      choices: [`${fmt(total)} ÷ ${n}`, `${fmt(total)} × ${n}`, `${fmt(total)} × ${m}`, `${fmt(total)} − ${n}`], answer: 0,
      explain: `On cherche d'abord le prix d'<b>un</b> croissant : on partage, donc ${fmt(total)} ÷ ${n} = ${fmt(clean(total / n))} €. Ensuite seulement on multiplie par ${m}.` };
  },
  () => {
    const a = rnd(25, 60), b = rnd(3, 9);
    return { kind: 'mcq', prompt: `Un fleuriste a ${a} roses. Il fait des bouquets de ${b} roses. Pour savoir combien de bouquets il peut faire, quelle opération utilise-t-il ?`,
      choices: ['Une division euclidienne', 'Une multiplication', 'Une addition', 'Une soustraction'], answer: 0,
      explain: `On cherche « combien de fois ${b} dans ${a} » : c'est une <b>division euclidienne</b>. ${a} = ${b} × ${Math.floor(a / b)} + ${a % b} → ${Math.floor(a / b)} bouquets (et ${a % b} roses restantes).` };
  },
  () => {
    const mass = rnd(2, 9), extra = rnd(1, 4);
    return { kind: 'num', unit: 'kg', prompt: `Une balance est en équilibre. À gauche, trois sacs identiques et une masse de ${extra} kg ; à droite, ${3 * mass + extra} kg. Quelle est la masse d'un sac ?`, answer: mass,
      explain: `Si on enlève ${extra} kg de chaque côté, la balance reste équilibrée. Les trois sacs font donc ${3 * mass} kg en tout : un sac fait ${3 * mass} ÷ 3 = <b>${mass} kg</b>.` };
  },
  () => {
    const start = rnd(2, 6), step = rnd(2, 4);
    return { kind: 'num', prompt: `Une frise a ${start} carreaux à l'étape 1, ${start + step} à l'étape 2 et ${start + 2 * step} à l'étape 3. À chaque étape on ajoute toujours le même nombre de carreaux. Combien y en aura-t-il à l'étape 8 ?`, answer: start + 7 * step,
      explain: `On ajoute <b>${step} carreaux</b> à chaque étape. De l'étape 1 à l'étape 8, il y a 7 ajouts : ${start} + 7 × ${step} = <b>${start + 7 * step}</b>.` };
  },
];
export const genProblem = () => ({ topic: 'Résolution de problèmes', ...pick(PROBLEMS)() });

/* ---------- chapter definition ---------- */
export default {
  id: 'maths-ch6',
  subject: 'maths',
  title: 'Chapitre 6 – Calculer avec les nombres décimaux',
  short: 'Ch. 6',
  lessons: [
    {
      id: 'm6-mult', title: 'Multiplications posées', icon: 'calculator', engine: 'posed-mult', topic: 'Multiplication posée',
      params: { rounds: [mult.int1, mult.int2, mult.decInt, mult.decInt, mult.decDec] },
    },
    {
      id: 'm6-div', title: 'Divisions posées', icon: 'calculator', engine: 'posed-div', topic: 'Division posée',
      params: { rounds: [divEuclid1, divEuclid1, divEuclid2, divDecimal, divDecimal] },
    },
    {
      id: 'm6-prio', title: 'Priorités opératoires', icon: 'target', engine: 'priorities', topic: 'Priorités opératoires',
      params: { generate: genPriorities, count: 5 },
    },
    {
      id: 'm6-ordre', title: 'Ordre de grandeur', icon: 'target', engine: 'shooter', topic: 'Ordre de grandeur',
      params: { generate: genOrdre, count: 10, seconds: 12 },
    },
    {
      id: 'm6-shift', title: 'Le glisse-nombre', icon: 'chapters', engine: 'shifter', topic: 'Glisse-nombre : 10, 100, 1 000 et fractions décimales',
      params: { generate: genShift, count: 9, typedEvery: 3 },
    },
    {
      id: 'm6-prob', title: 'Problèmes', icon: 'grid', engine: 'quiz', topic: 'Résolution de problèmes',
      params: { generate: genProblem, count: 6 },
    },
    {
      id: 'm6-boss', title: 'Défi du chapitre', icon: 'trophy', engine: 'mix', topic: 'Calculs (révision du chapitre 6)', boss: true,
      params: {
        parts: [
          { engine: 'shooter', params: { generate: genOrdre, count: 3, seconds: 9 } },
          { engine: 'quiz', params: { count: 4, generate: () => pick([genProblem, () => ({ ...pick([genShiftQ, genPrioQ])() })])() } },
          { engine: 'posed-mult', params: { rounds: [mult.decInt] } },
          { engine: 'posed-div', params: { rounds: [divDecimal] } },
        ],
      },
    },
  ],
};

function genShiftQ() {
  const { x, op, p } = genShift();
  const s = Math.round(Math.log10(op === '×' ? p : 1 / p));
  return { kind: 'num', topic: 'Glisse-nombre : 10, 100, 1 000 et fractions décimales', prompt: `Calcule de tête : <b>${fmt(x)} ${op} ${fmt(p)}</b>`, answer: clean(x * 10 ** s),
    explain: `${op} ${fmt(p)} fait glisser chaque chiffre de ${Math.abs(s)} rang${Math.abs(s) > 1 ? 's' : ''} vers la ${s > 0 ? 'gauche' : 'droite'}${p < 1 ? ` (multiplier par ${fmt(p)} revient à diviser par ${fmt(Math.round(1 / p))})` : ''} : <b>${fmt(clean(x * 10 ** s))}</b>.` };
}
function genPrioQ() {
  const expr = genPriorities();
  const { value, steps } = evaluate(expr);
  return { kind: 'num', topic: 'Priorités opératoires', prompt: `Calcule : <b>${expr}</b>`, answer: value,
    explain: `${expr}${steps.map((s) => ` = ${s.after}`).join('')}. Parenthèses d'abord, puis × et ÷, puis + et −.` };
}
