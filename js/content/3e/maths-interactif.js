// Interactive and generated 3e maths activities: graph and figure spotting, choosing a method from
// the hypotheses, renewed values for practice and algorithm traces.
import { lesson, order, question } from './outils.js';

const ri = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const pick = (list) => list[Math.floor(Math.random() * list.length)];

/** French number: comma, true minus sign. */
export const fmt = (n) => {
  const v = Math.round(n * 1e6) / 1e6;
  return `${v < 0 ? '−' : ''}${String(Math.abs(v)).replace('.', ',')}`;
};
const par = (n) => (n < 0 ? `(${fmt(n)})` : fmt(n));
export function affine(a, b) {
  const ax = a === 1 ? 'x' : a === -1 ? '−x' : `${fmt(a)}x`;
  if (b === 0) return ax;
  return `${ax} ${b < 0 ? '−' : '+'} ${fmt(Math.abs(b))}`;
}

/** MCQ with the correct value first and three distinct numeric distractors. */
function numMcq(prompt, value, candidates, explain, visual) {
  const right = fmt(value);
  const wrong = [];
  const pool = [...candidates, value + 1, value - 1, value + 2, value - 2, value + 10];
  for (const c of pool) {
    const t = fmt(c);
    if (Number.isFinite(c) && t !== right && !wrong.includes(t) && wrong.length < 3) wrong.push(t);
  }
  return { ...question(prompt, right, wrong, explain), ...(visual ? { visual } : {}) };
}
const num = (prompt, answer, explain, visual) => ({ kind: 'num', prompt, answer, explain, ...(visual ? { visual } : {}) });
const round = (x, d = 1) => Math.round(x * 10 ** d) / 10 ** d;
const rad = (deg) => (deg * Math.PI) / 180;
const deg = (r) => (r * 180) / Math.PI;

// ---------------------------------------------------------------------------------------------
// Graphs of affine functions
const U = 20;
const O = 120;
const gx = (x) => O + x * U;
const gy = (y) => O - y * U;

function graphReadingChoices(value, candidates) {
  const nearby = [value - 1, value + 1, value - 2, value + 2, value - 3, value + 3];
  return [...candidates, ...nearby].filter((n) => Math.abs(n) <= 5 && Number.isInteger(n));
}

/** Integer points (x, y) of x ↦ ax + b inside the −5…5 window. */
export function integerPoints(a, b) {
  const pts = [];
  for (let x = -5; x <= 5; x++) {
    const y = a * x + b;
    if (Number.isInteger(y) && Math.abs(y) <= 5) pts.push([x, y]);
  }
  return pts;
}

export function lineGraph(a, b, name = 'f') {
  let grid = '';
  for (let i = -5; i <= 5; i++) grid += `M${gx(i)} ${gy(-5)}V${gy(5)}M${gx(-5)} ${gy(i)}H${gx(5)}`;
  let labels = '';
  for (let i = -5; i <= 5; i++) {
    if (!i) continue;
    labels += `<text x="${gx(i)}" y="${O + 13}" text-anchor="middle">${fmt(i)}</text>`;
    labels += `<text x="${O - 4}" y="${gy(i) + 3}" text-anchor="end">${fmt(i)}</text>`;
  }
  const ends = [(-5 - b) / a, (5 - b) / a].sort((p, q) => p - q);
  const x1 = Math.max(-5, ends[0]);
  const x2 = Math.min(5, ends[1]);
  const pts = integerPoints(a, b);
  const [p, q] = [pts[0], pts.at(-1)];
  const tx = Math.min(gx(x2) + 4, 226);
  const ty = Math.min(Math.max(gy(a * x2 + b) + (a > 0 ? 14 : -6), 14), 232);
  return `<svg viewBox="0 0 240 240" width="240" height="240" style="max-width:100%;height:auto" role="img"
    aria-label="Droite représentant ${name}, passant par les points (${fmt(p[0])} ; ${fmt(p[1])}) et (${fmt(q[0])} ; ${fmt(q[1])}).">
    <path d="${grid}" stroke="currentColor" opacity=".2" fill="none"/>
    <path d="M${gx(-5) - 8} ${O}H232l-6-4m6 4-6 4M${O} ${gy(-5) + 8}V8l-4 6m4-6 4 6" stroke="currentColor" fill="none"/>
    <path d="M${gx(x1)} ${gy(a * x1 + b)}L${gx(x2)} ${gy(a * x2 + b)}" stroke="#0984e3" stroke-width="3" fill="none"/>
    <g fill="currentColor" font-size="9" font-family="sans-serif" aria-hidden="true">${labels}
      <text x="${O - 5}" y="${O + 13}" text-anchor="end">0</text><text x="234" y="${O - 6}" font-size="12" text-anchor="end">x</text>
      <text x="${O + 6}" y="14" font-size="12">y</text>
      <text x="${tx}" y="${ty}" font-size="14" font-weight="bold" fill="#0984e3" text-anchor="end">${name}</text></g>
  </svg>`;
}

function graphQuestion() {
  let a; let b; let pts;
  do {
    a = pick([-3, -2, -1, -0.5, 0.5, 1, 2, 3]);
    b = ri(-3, 3);
    pts = integerPoints(a, b);
  } while (pts.length < 3);
  const visual = lineGraph(a, b);
  const type = pick(['image', 'image', 'antecedent', 'antecedent', 'origine', 'coefficient']);
  if (type === 'image') {
    const [k, y] = pick(pts.filter(([x]) => x !== 0));
    return numMcq(`Lis sur le graphique l’image de ${fmt(k)} par f.`, y, graphReadingChoices(y, [k, -y, b, y + a, y - a]),
      `Pars de ${fmt(k)} sur l’axe des abscisses, rejoins la droite verticalement, puis lis l’ordonnée : f(${fmt(k)}) = ${fmt(y)}. Ici f(x) = ${affine(a, b)}.`, visual);
  }
  if (type === 'antecedent') {
    const distinct = pts.filter(([x, y]) => x !== y);
    const [x0, y0] = pick(distinct.length ? distinct : pts);
    return numMcq(`Lis sur le graphique l’antécédent de ${fmt(y0)} par f.`, x0, graphReadingChoices(x0, [y0, -x0, a * y0 + b]),
      `Pars de ${fmt(y0)} sur l’axe des ordonnées, rejoins la droite horizontalement, puis lis l’abscisse : f(${fmt(x0)}) = ${fmt(y0)}. L’antécédent se lit sur l’axe horizontal.`, visual);
  }
  if (type === 'origine') {
    return numMcq('f est affine, de la forme f(x) = ax + b. Lis la valeur de b sur le graphique.', b, graphReadingChoices(b, [-b, a, -b / a]),
      `b = f(0) : c’est l’ordonnée du point où la droite coupe l’axe des ordonnées, ici (0 ; ${fmt(b)}). On l’appelle l’ordonnée à l’origine.`, visual);
  }
  const step = Number.isInteger(a) ? 1 : 2;
  return numMcq('f est affine, de la forme f(x) = ax + b. Lis le coefficient directeur a.', a, [-a, b, 2 * a, 1 / a],
    `Quand x augmente de ${step}, y ${a > 0 ? 'augmente' : 'diminue'} de ${fmt(Math.abs(a * step))}. Donc a = ${fmt(a * step)} ÷ ${step} = ${fmt(a)} et f(x) = ${affine(a, b)}.`, visual);
}

function percentQuestion() {
  const t = pick([5, 10, 15, 20, 25, 30, 40, 60]);
  const up = Math.random() < 0.5;
  const price = pick([20, 40, 60, 80, 120, 150, 200, 240]);
  const percent = up ? 100 + t : 100 - t;
  const k = percent / 100;
  if (Math.random() < 0.5) {
    return numMcq(`${up ? 'Augmenter' : 'Diminuer'} un prix de ${t} %, c’est le multiplier par quel nombre ?`, k,
      [up ? 1 - t / 100 : 1 + t / 100, t / 100, 1 + t / 10, t],
      `Le nouveau prix représente 100 % ${up ? '+' : '−'} ${t} % = ${percent} % du prix initial. Le coefficient multiplicateur est donc ${percent}/100 = ${fmt(k)}. La fonction x ↦ ${fmt(k)}x est linéaire.`);
  }
  return num(`Un article coûte ${price} €. Son prix ${up ? 'augmente' : 'baisse'} de ${t} %. Quel est le nouveau prix, en euros ?`, round(price * k, 2),
    `Le coefficient multiplicateur vaut ${fmt(k)} : ${price} × ${fmt(k)} = ${fmt(round(price * k, 2))} €.`);
}

function formulaQuestion() {
  const a = pick([-5, -4, -3, -2, 2, 3, 4, 5]);
  const b = ri(-9, 9);
  if (Math.random() < 0.5) {
    const x = ri(-6, 6);
    const y = a * x + b;
    return numMcq(`Soit f(x) = ${affine(a, b)}. Calcule l’image de ${fmt(x)}.`, y, [a * x - b, -y, a + x + b, a * -x + b],
      `On remplace x par ${fmt(x)} : f(${fmt(x)}) = ${fmt(a)} × ${par(x)} ${b < 0 ? '−' : '+'} ${fmt(Math.abs(b))} = ${fmt(a * x)} ${b < 0 ? '−' : '+'} ${fmt(Math.abs(b))} = ${fmt(y)}.`);
  }
  const x0 = ri(-6, 6);
  const y0 = a * x0 + b;
  return numMcq(`Soit f(x) = ${affine(a, b)}. Quel nombre a pour image ${fmt(y0)} ?`, x0, [-x0, a * y0 + b, y0 + b, (y0 + b) / a, x0 + 1],
    `On résout ${affine(a, b)} = ${fmt(y0)} : ${fmt(a)}x = ${fmt(y0)} ${b < 0 ? '+' : '−'} ${fmt(Math.abs(b))} = ${fmt(y0 - b)}, donc x = ${fmt(y0 - b)} ÷ ${par(a)} = ${fmt(x0)}.`);
}

/** Renewed practice on functions: formulas, percentages and graph reading. */
export function genFonction() {
  return pick([graphQuestion, graphQuestion, formulaQuestion, formulaQuestion, percentQuestion])();
}

// ---------------------------------------------------------------------------------------------
// Figures: right triangle and Thales configuration (fixed shapes, renewed values)
const LABEL = 'fill="currentColor" font-family="sans-serif" font-size="14"';

/** Right triangle ABC, right angle at A. sides = {AB, AC, BC} texts, angle = text of angle B. */
export function rightTriangle({ AB = '', AC = '', BC = '', angle = '' } = {}) {
  return `<svg viewBox="0 0 260 200" width="260" height="200" style="max-width:100%;height:auto" role="img"
    aria-label="Triangle ABC rectangle en A.${AB ? ` AB : ${AB}.` : ''}${AC ? ` AC : ${AC}.` : ''}${BC ? ` BC : ${BC}.` : ''}${angle ? ` Angle B : ${angle}.` : ''} Schéma non à l’échelle.">
    <path d="M65 150L220 150L65 30Z" stroke="currentColor" stroke-width="2.5" fill="none" stroke-linejoin="round"/>
    <path d="M65 138H77V150" stroke="currentColor" fill="none"/>
    ${angle ? '<path d="M192 150A28 28 0 0 1 197.9 132.9" stroke="#d35400" stroke-width="2.5" fill="none"/>' : ''}
    <g ${LABEL} aria-hidden="true">
      <text x="54" y="166">A</text><text x="226" y="166">B</text><text x="53" y="28">C</text>
      <text x="142" y="172" text-anchor="middle" font-weight="bold">${AB}</text>
      <text x="57" y="94" text-anchor="end" font-weight="bold">${AC}</text>
      <text x="149" y="82" font-weight="bold">${BC}</text>
      ${angle ? `<text x="186" y="142" text-anchor="end" fill="#d35400" font-weight="bold">${angle}</text>` : ''}
      <text x="130" y="191" text-anchor="middle" font-size="10">Schéma non à l’échelle</text>
    </g></svg>`;
}

/** Triangle ABC with M on [AB], N on [AC] and (MN) drawn parallel to (BC). */
export function thalesTriangle(parallelKnown = true) {
  const note = parallelKnown ? 'Schéma non à l’échelle' : 'Schéma : l’apparence ne prouve pas le parallélisme';
  return `<svg viewBox="0 0 260 212" width="260" height="212" style="max-width:100%;height:auto" role="img"
    aria-label="Triangle ABC. M est sur le segment [AB], N sur le segment [AC]${parallelKnown ? ' et les droites (MN) et (BC) sont parallèles' : ''}. ${note}.">
    <path d="M130 20L30 170H230Z" stroke="currentColor" stroke-width="2.5" fill="none" stroke-linejoin="round"/>
    <path d="M85 87.5H175" stroke="#0984e3" stroke-width="2.5"/>
    <g ${LABEL} aria-hidden="true">
      <text x="124" y="14">A</text><text x="14" y="182">B</text><text x="234" y="182">C</text>
      <text x="66" y="90">M</text><text x="182" y="90">N</text>
      <text x="130" y="204" text-anchor="middle" font-size="10">${note}</text>
    </g></svg>`;
}

const TRIPLES = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [6, 8, 10], [9, 12, 15]];
const RATIOS = [[1, 2], [1, 3], [2, 3], [3, 4], [2, 5], [3, 5], [4, 5]];

function pythagoreQuestion() {
  const [p, qq, h] = pick(TRIPLES);
  const k = pick([1, 1, 2, 0.5]);
  const [AB, AC, BC] = [p * k, qq * k, h * k];
  if (Math.random() < 0.5) {
    return num(`ABC est rectangle en A, AB = ${fmt(AB)} cm et AC = ${fmt(AC)} cm. Calcule BC en cm.`, BC,
      `[BC] est l’hypoténuse, face à l’angle droit. BC² = AB² + AC² = ${fmt(AB * AB)} + ${fmt(AC * AC)} = ${fmt(BC * BC)}, donc BC = ${fmt(BC)} cm.`,
      rightTriangle({ AB: `${fmt(AB)} cm`, AC: `${fmt(AC)} cm`, BC: '?' }));
  }
  return num(`ABC est rectangle en A, BC = ${fmt(BC)} cm et AB = ${fmt(AB)} cm. Calcule AC en cm.`, AC,
    `[BC] est l’hypoténuse : AC² = BC² − AB² = ${fmt(BC * BC)} − ${fmt(AB * AB)} = ${fmt(AC * AC)}, donc AC = ${fmt(AC)} cm.`,
    rightTriangle({ AB: `${fmt(AB)} cm`, AC: '?', BC: `${fmt(BC)} cm` }));
}

function thalesQuestion() {
  const [n, d] = pick(RATIOS);
  const t = ri(1, 3);
  const AM = n * t;
  const AB = d * t;
  const u = ri(1, 4) * pick([1, 1, 0.5]);
  const AC = d * u;
  const BC = d * ri(2, 5);
  const visual = thalesTriangle();
  const intro = `M ∈ [AB], N ∈ [AC] et (MN) // (BC). AM = ${fmt(AM)} cm, AB = ${fmt(AB)} cm`;
  if (Math.random() < 0.5) {
    const AN = n * u;
    return num(`${intro}, AC = ${fmt(AC)} cm. Calcule AN en cm.`, AN,
      `A, M, B et A, N, C sont alignés et (MN) // (BC). Par le théorème de Thalès, AM/AB = AN/AC, soit ${fmt(AM)}/${fmt(AB)} = AN/${fmt(AC)}. Donc AN = ${fmt(AM)} × ${fmt(AC)} ÷ ${fmt(AB)} = ${fmt(AN)} cm.`, visual);
  }
  const MN = (n * BC) / d;
  return num(`${intro}, BC = ${fmt(BC)} cm. Calcule MN en cm.`, MN,
    `Par le théorème de Thalès, AM/AB = MN/BC, soit ${fmt(AM)}/${fmt(AB)} = MN/${fmt(BC)}. Donc MN = ${fmt(AM)} × ${fmt(BC)} ÷ ${fmt(AB)} = ${fmt(MN)} cm.`, visual);
}

function reciprocalQuestion() {
  const [n, d] = pick(RATIOS);
  const t = ri(1, 3);
  const AM = n * t;
  const AB = d * t;
  const u = ri(2, 4);
  const parallel = Math.random() < 0.5;
  const AC = d * u;
  const AN = parallel ? n * u : n * u + pick([-1, 1]);
  const yes = 'Oui, par la réciproque du théorème de Thalès';
  const no = 'Non, par la contraposée du théorème de Thalès';
  const ratio = `AM/AB = ${fmt(AM)}/${fmt(AB)} et AN/AC = ${fmt(AN)}/${fmt(AC)}. Produits en croix : ${fmt(AM)} × ${fmt(AC)} = ${fmt(AM * AC)} et ${fmt(AN)} × ${fmt(AB)} = ${fmt(AN * AB)}.`;
  return {
    ...question(`M ∈ [AB] et N ∈ [AC], dans le même ordre. AM = ${fmt(AM)} cm, AB = ${fmt(AB)} cm, AN = ${fmt(AN)} cm, AC = ${fmt(AC)} cm. Les droites (MN) et (BC) sont-elles parallèles ?`,
      parallel ? yes : no, [parallel ? no : yes, 'On ne peut pas conclure sans mesurer un angle', 'Oui, par le théorème de Pythagore'],
      `${ratio} ${parallel ? 'Les rapports sont égaux et les points sont alignés dans le même ordre : les droites sont parallèles.' : 'Les rapports sont différents : si les droites étaient parallèles, Thalès imposerait l’égalité. Elles ne le sont donc pas.'}`),
    visual: thalesTriangle(false),
  };
}

function trigoQuestion() {
  const B = ri(20, 70);
  const kind = pick(['sin', 'cos', 'tan', 'hyp', 'angle']);
  if (kind === 'angle') {
    const AB = ri(3, 12);
    const AC = ri(3, 12);
    const angle = Math.round(deg(Math.atan(AC / AB)));
    return num(`ABC est rectangle en A, AB = ${AB} cm et AC = ${AC} cm. Calcule la mesure de l’angle B, arrondie au degré.`, angle,
      `Par rapport à B, AC est le côté opposé et AB le côté adjacent : tan(B) = AC/AB = ${AC}/${AB}. En mode degrés, utilise arctan (ou tan⁻¹) : B ≈ ${angle}°.`,
      rightTriangle({ AB: `${AB} cm`, AC: `${AC} cm`, angle: '?' }));
  }
  const L = ri(4, 15);
  const s = Math.sin(rad(B));
  const c = Math.cos(rad(B));
  const ang = `${B}°`;
  if (kind === 'sin') {
    const AC = round(L * s);
    return num(`ABC est rectangle en A, BC = ${L} cm et l’angle B mesure ${B}°. Calcule AC, arrondi au dixième de cm.`, AC,
      `Par rapport à B, AC est le côté opposé et BC l’hypoténuse : sin(B) = AC/BC, donc AC = ${L} × sin(${B}°) ≈ ${fmt(AC)} cm.`,
      rightTriangle({ BC: `${L} cm`, AC: '?', angle: ang }));
  }
  if (kind === 'cos') {
    const AB = round(L * c);
    return num(`ABC est rectangle en A, BC = ${L} cm et l’angle B mesure ${B}°. Calcule AB, arrondi au dixième de cm.`, AB,
      `Par rapport à B, AB est le côté adjacent et BC l’hypoténuse : cos(B) = AB/BC, donc AB = ${L} × cos(${B}°) ≈ ${fmt(AB)} cm.`,
      rightTriangle({ BC: `${L} cm`, AB: '?', angle: ang }));
  }
  if (kind === 'tan') {
    const AC = round(L * Math.tan(rad(B)));
    return num(`ABC est rectangle en A, AB = ${L} cm et l’angle B mesure ${B}°. Calcule AC, arrondi au dixième de cm.`, AC,
      `Par rapport à B, AC est le côté opposé et AB le côté adjacent : tan(B) = AC/AB, donc AC = ${L} × tan(${B}°) ≈ ${fmt(AC)} cm.`,
      rightTriangle({ AB: `${L} cm`, AC: '?', angle: ang }));
  }
  const BC = round(L / c);
  return num(`ABC est rectangle en A, AB = ${L} cm et l’angle B mesure ${B}°. Calcule l’hypoténuse BC, arrondie au dixième de cm.`, BC,
    `cos(B) = AB/BC, donc BC = AB ÷ cos(B) = ${L} ÷ cos(${B}°) ≈ ${fmt(BC)} cm. Attention : l’inconnue est au dénominateur, on divise.`,
    rightTriangle({ AB: `${L} cm`, BC: '?', angle: ang }));
}

/** Renewed practice on figures: Pythagoras, Thales (and its reciprocal), trigonometry. */
export function genGeo() {
  return pick([pythagoreQuestion, thalesQuestion, thalesQuestion, reciprocalQuestion, trigoQuestion, trigoQuestion, trigoQuestion])();
}

// Algorithm traces for the "trace" engine: the child runs the program and fills the table.
const row = (label, ...cells) => ({ label, cells });
const blanksOf = (rows, cols, from = 1) => rows.flatMap((_, r) => (r < from ? [] : cols.map((c) => [r, c])));

function traceTwoVariables() {
  const x0 = ri(1, 6);
  const y0 = ri(1, 5);
  const d = ri(1, 3);
  const yFirst = Math.random() < 0.5;
  const rows = [row('départ', x0, y0)];
  for (let i = 1; i <= 3; i++) {
    const [x, y] = rows[i - 1].cells;
    rows.push(yFirst ? row(`tour ${i}`, x + y + d, y + d) : row(`tour ${i}`, x + y, y + d));
  }
  const body = yFirst ? [`    y ← y + ${d}`, '    x ← x + y'] : ['    x ← x + y', `    y ← y + ${d}`];
  // The usual slip: computing x with the other value of y (old instead of new, or the reverse).
  const slip = yFirst ? x0 + y0 : x0 + y0 + d;
  return {
    prompt: 'Complète le tableau de suivi des variables x et y.',
    lines: [`x ← ${x0}`, `y ← ${y0}`, 'Répéter 3 fois :', ...body, 'Afficher x'],
    headers: ['x', 'y'],
    rows,
    blanks: blanksOf(rows, [0, 1]),
    explain: `À chaque tour, y augmente de ${d}. ${yFirst ? 'Il est modifié en premier : x utilise donc la nouvelle valeur de y.' : 'x est modifié en premier, avec l’ancienne valeur de y.'} Valeurs de y : ${rows.map((r) => r.cells[1]).join(' → ')}. Valeurs de x : ${rows.map((r) => r.cells[0]).join(' → ')}. Le programme affiche ${rows.at(-1).cells[0]}. Erreur fréquente : au tour 1, trouver x = ${slip} en prenant ${yFirst ? 'l’ancienne' : 'la nouvelle'} valeur de y ; on lit les lignes dans l’ordre écrit.`,
  };
}

function traceWhile() {
  let n0; let k; let S; let mult; let seq;
  do {
    n0 = ri(2, 9);
    mult = Math.random() < 0.5;
    k = mult ? pick([2, 3]) : ri(5, 12);
    S = mult ? ri(30, 150) : ri(25, 60);
    seq = [n0];
    while (seq.at(-1) < S) seq.push(mult ? seq.at(-1) * k : seq.at(-1) + k);
  } while (seq.length < 4 || seq.length > 7);
  const rows = seq.map((n, i) => row(i ? `tour ${i}` : 'départ', n, i));
  return {
    prompt: 'Exécute la boucle « tant que » : complète les valeurs de n jusqu’à la sortie.',
    lines: [`n ← ${n0}`, 'c ← 0', `Tant que n < ${S} :`, `    n ← n ${mult ? '×' : '+'} ${k}`, '    c ← c + 1', 'Afficher c'],
    headers: ['n', 'c'],
    rows,
    blanks: blanksOf(rows, [0]),
    explain: `On teste « n < ${S} » avant chaque tour : ${seq.join(' → ')}. ${seq.at(-2)} < ${S} est vrai, donc on fait encore un tour ; à ${seq.at(-1)}, le test est faux et la boucle s’arrête. Le programme affiche ${seq.length - 1}. Erreurs fréquentes : s’arrêter à ${seq.at(-2)} alors que le test est encore vrai, ou faire un tour de plus après le test faux.`,
  };
}

function traceCondition() {
  const n0 = ri(5, 30);
  const seq = [n0];
  for (let i = 0; i < 4; i++) { const n = seq.at(-1); seq.push(n % 2 ? 3 * n + 1 : n / 2); }
  const rows = seq.map((n, i) => row(i ? `tour ${i}` : 'départ', n));
  return {
    prompt: 'Chaque tour teste la parité de n. Complète le tableau.',
    lines: [`n ← ${n0}`, 'Répéter 4 fois :', '    Si n est pair :', '        n ← n ÷ 2', '    Sinon :', '        n ← 3 × n + 1', 'Afficher n'],
    headers: ['n'],
    rows,
    blanks: blanksOf(rows, [0]),
    explain: `La condition porte sur la valeur courante de n : ${seq.join(' → ')}. Erreur fréquente : tester la parité de la valeur de départ ${n0} à chaque tour, au lieu de celle que le tour précédent vient de calculer.`,
  };
}

function traceFor() {
  const N = ri(5, 7);
  const m = pick([2, 3]);
  const rows = [row('début', null, 0)];
  for (let i = 1; i <= N; i++) rows.push(row(`tour ${i}`, i, rows[i - 1].cells[1] + (i % m ? 0 : i)));
  const kept = rows.slice(1).map((r) => r.cells[0]).filter((i) => i % m === 0);
  return {
    prompt: 'Complète les valeurs de s à la fin de chaque tour.',
    lines: ['s ← 0', `Pour i allant de 1 à ${N} :`, `    Si i est un multiple de ${m} :`, '        s ← s + i', 'Afficher s'],
    headers: ['i', 's'],
    rows,
    blanks: blanksOf(rows, [1]),
    explain: `s change seulement quand i est un multiple de ${m} : ${kept.join(' + ')} = ${rows.at(-1).cells[1]}. Sinon, s garde sa valeur. Erreur fréquente : ajouter i à chaque tour sans tester la condition, ce qui donnerait ${N * (N + 1) / 2}.`,
  };
}

function traceThreshold() {
  const S = ri(8, 15);
  const a = ri(2, 4);
  const b = ri(1, 6);
  const c = ri(2, 6);
  const xs = [...new Set([ri(1, S - 1), S, ri(S + 1, S + 8), ri(1, S - 1)])];
  const f = (x) => (x < S ? a * x + b : x - c);
  const rows = xs.map((x, i) => row(`essai ${i + 1}`, x, f(x)));
  return {
    prompt: `Exécute le programme pour chaque valeur saisie. Attention au cas x = ${S}.`,
    lines: ['Saisir x', `Si x < ${S} :`, `    y ← ${a} × x + ${b}`, 'Sinon :', `    y ← x − ${c}`, 'Afficher y'],
    headers: ['x', 'y'],
    rows,
    blanks: blanksOf(rows, [1], 0),
    explain: `Pour x < ${S}, on calcule ${a}x + ${b} ; sinon, y = x − ${c}. « Strictement inférieur » exclut ${S} : pour x = ${S}, on obtient ${S} − ${c} = ${S - c}. Erreur fréquente : lire « ≤ » et calculer ${a} × ${S} + ${b} = ${a * S + b}.`,
  };
}

/** Renewed algorithm traces (one spec of the "trace" engine). */
export function genTrace() {
  return pick([traceTwoVariables, traceWhile, traceCondition, traceFor, traceThreshold])();
}

// ---------------------------------------------------------------------------------------------
// Map-engine figures (keyboard captions and neutral hints for each spot)
const X = (h) => 50 + 48 * h;
const Y = (p) => 280 - 6 * p;
function tariffSvg() {
  let minor = '';
  for (let h = 0; h <= 6; h++) minor += `M${X(h)} ${Y(0)}V${Y(44)}`;
  for (let p = 2; p <= 44; p += 2) minor += `M${X(0)} ${Y(p)}H${X(6)}`;
  let labels = '';
  for (let h = 0; h <= 6; h++) labels += `<text x="${X(h)}" y="298" text-anchor="middle">${h}</text>`;
  for (let p = 6; p <= 42; p += 6) labels += `<text x="44" y="${Y(p) + 4}" text-anchor="end">${p}</text>`;
  return `<rect width="360" height="320" rx="14" fill="#fdfcf7"/>
    <path d="${minor}" stroke="#2d3436" opacity=".15" fill="none"/>
    <path d="M50 280H352l-6-4m6 4-6 4M50 280V6l-4 6m4-6 4 6" stroke="#2d3436" stroke-width="1.5" fill="none"/>
    <path d="M${X(0)} ${Y(0)}L${X(6)} ${Y(42)}" stroke="#0761a8" stroke-width="3"/>
    <path d="M${X(0)} ${Y(12)}L${X(6)} ${Y(36)}" stroke="#b0306f" stroke-width="3" stroke-dasharray="9 5"/>
    <rect x="62" y="16" width="150" height="48" rx="6" fill="#fdfcf7" stroke="#2d3436" stroke-opacity=".3"/>
    <path d="M70 32H100" stroke="#0761a8" stroke-width="3"/><path d="M70 52H100" stroke="#b0306f" stroke-width="3" stroke-dasharray="9 5"/>
    <g fill="#2d3436" font-family="sans-serif" font-size="12">${labels}
      <text x="106" y="36" fill="#0761a8" font-weight="bold">Tarif A : 7h</text>
      <text x="106" y="56" fill="#b0306f" font-weight="bold">Tarif B : 12 + 4h</text>
      <text x="352" y="314" text-anchor="end">durée h (heures)</text><text x="56" y="10" font-size="11">prix (€)</text>
    </g>`;
}

const tariffPlace = (name, h, p, hint, explain) => ({ name, x: X(h), y: Y(p), hint, explain });
const TARIFF_MAP = {
  title: 'Location de vélos : comparer deux tarifs',
  caption: 'Graphique des prix de deux tarifs selon la durée de location. Droite pleine : tarif A, 7 € par heure. Droite en pointillés : tarif B, 12 € de frais fixes puis 4 € par heure. Durées de 0 à 6 heures en abscisse, prix de 0 à 44 € en ordonnée.',
  viewBox: '0 0 360 320',
  svg: tariffSvg(),
  r: 9,
  count: 5,
  places: [
    tariffPlace('Même prix pour les deux tarifs', 4, 28, 'Repère commun aux deux droites', 'Les droites se coupent en (4 ; 28) : pour 4 h, A et B coûtent tous les deux 28 €. Avant, A est moins cher ; après, B l’est.'),
    tariffPlace('Frais fixes du tarif B', 0, 12, 'Repère sur l’axe vertical, au départ de la droite en pointillés', 'Pour 0 h, le tarif B coûte déjà 12 € : c’est l’ordonnée à l’origine de h ↦ 12 + 4h.'),
    tariffPlace('Le tarif A coûte 7 €', 1, 7, 'Premier repère de la droite pleine en partant de la gauche', 'Sur la droite pleine, 7 € correspond à 1 h : 7 × 1 = 7.'),
    tariffPlace('Le tarif A coûte 14 €', 2, 14, 'Deuxième repère de la droite pleine en partant de la gauche', 'Sur la droite pleine, 14 € correspond à 2 h : 7 × 2 = 14.'),
    tariffPlace('Le tarif A coûte 42 €', 6, 42, 'Dernier repère de la droite pleine, à droite', 'Sur la droite pleine, 42 € correspond à 6 h : 7 × 6 = 42.'),
    tariffPlace('Le tarif B coûte 16 €', 1, 16, 'Premier repère de la droite en pointillés après l’axe vertical', 'Sur la droite en pointillés, 16 € correspond à 1 h : 12 + 4 × 1 = 16.'),
    tariffPlace('Le tarif B coûte 20 €', 2, 20, 'Deuxième repère de la droite en pointillés après l’axe vertical', 'Sur la droite en pointillés, 20 € correspond à 2 h : 12 + 4 × 2 = 20.'),
    tariffPlace('Le tarif B coûte 36 €', 6, 36, 'Dernier repère de la droite en pointillés, à droite', 'Sur la droite en pointillés, 36 € correspond à 6 h : 12 + 4 × 6 = 36.'),
  ],
};

const TRIANGLE_MAP = {
  title: 'Les côtés et les angles du triangle ABC rectangle en A',
  caption: 'Triangle ABC rectangle en A. A est en bas à gauche, B en bas à droite, C en haut à gauche. Un arc marque l’angle B.',
  viewBox: '0 0 340 250',
  r: 9,
  count: 5,
  svg: `<rect width="340" height="250" rx="14" fill="#fdfcf7"/>
    <path d="M60 200L290 200L60 50Z" stroke="#2d3436" stroke-width="3" fill="none" stroke-linejoin="round"/>
    <path d="M60 186H74V200" stroke="#2d3436" stroke-width="1.5" fill="none"/>
    <path d="M254 200A36 36 0 0 1 259.8 180.3" stroke="#d35400" stroke-width="3" fill="none"/>
    <g fill="#2d3436" font-family="sans-serif" font-size="17" font-weight="bold">
      <text x="40" y="222">A</text><text x="296" y="222">B</text><text x="42" y="46">C</text>
    </g>`,
  places: [
    { name: 'Hypoténuse', x: 175, y: 125, hint: 'Repère au milieu du côté [BC]', explain: 'L’hypoténuse est le côté opposé à l’angle droit : c’est [BC], le plus long côté.' },
    { name: 'Côté opposé à B', x: 60, y: 125, hint: 'Repère au milieu du côté [AC]', explain: '[AC] ne touche pas le sommet B : c’est le côté opposé à l’angle B. sin(B) = AC/BC et tan(B) = AC/AB.' },
    { name: 'Côté adjacent à B', x: 175, y: 200, hint: 'Repère au milieu du côté [AB]', explain: '[AB] touche B sans être l’hypoténuse : c’est le côté adjacent à B. cos(B) = AB/BC.' },
    { name: 'Angle droit', x: 84, y: 178, hint: 'Repère dans le coin en A', explain: 'Le petit carré en A marque l’angle droit : c’est l’hypothèse qui autorise Pythagore et la trigonométrie.' },
    { name: 'Angle opposé à [AB]', x: 74, y: 82, hint: 'Repère dans le coin en C', explain: '[AB] fait face au sommet C : c’est le côté opposé à l’angle C, et le côté adjacent à l’angle B.' },
  ],
};

// ---------------------------------------------------------------------------------------------
// Lessons added to the 3e maths chapters
const sortItem = (label, bin, explain) => ({ label, bin, explain });
const HYPOTHESES = {
  prompt: 'Range chaque situation selon l’outil qui permet de répondre directement d’après les hypothèses.',
  recallPrompt: 'Quel outil permet de répondre d’après ces données ?',
  perRound: 6,
  bins: [
    { id: 'pythagore', label: 'Pythagore ou sa réciproque', desc: 'calculer un côté ou vérifier un angle droit' },
    { id: 'trigo', label: 'Trigonométrie', desc: 'relier angle aigu et longueurs dans un triangle rectangle' },
    { id: 'thales', label: 'Thalès', desc: 'parallèles connues → longueur' },
    { id: 'reciproque', label: 'Réciproque ou contraposée de Thalès', desc: 'longueurs connues → parallèles ?' },
    { id: 'manque', label: 'Hypothèse manquante', desc: 'aucun de ces outils ne s’applique' },
  ],
  items: [
    sortItem('Triangle rectangle : deux côtés connus, on cherche le troisième', 'pythagore', 'Un triangle rectangle et deux longueurs connues : Pythagore donne la troisième.'),
    sortItem('Échelle de 5 m contre un mur vertical, son pied à 1,4 m du mur sur un sol horizontal : quelle hauteur atteint-elle ?', 'pythagore', 'Mur vertical et sol horizontal forment un angle droit ; l’échelle est l’hypoténuse.'),
    sortItem('Triangle de côtés 6, 8 et 10 cm : est-il rectangle ?', 'pythagore', 'On compare 10² à 6² + 8² : c’est la réciproque de Pythagore.'),
    sortItem('Rampe de 6 m inclinée de 8° sur un sol horizontal : quelle hauteur atteint-elle ?', 'trigo', 'Un angle et l’hypoténuse dans un triangle rectangle : on utilise le sinus.'),
    sortItem('Triangle rectangle : deux côtés connus, on cherche un angle aigu', 'trigo', 'Pour un angle, on écrit un rapport trigonométrique puis on utilise arccos, arcsin ou arctan.'),
    sortItem('Triangle rectangle : un angle aigu et un côté connus, on cherche un autre côté', 'trigo', 'Pythagore demande deux côtés ; avec un angle, il faut un rapport trigonométrique.'),
    sortItem('M ∈ [AB], N ∈ [AC], (MN) // (BC) ; AM, AB et BC sont connus : calculer MN', 'thales', 'Points alignés et parallélisme donné : le théorème de Thalès donne des rapports égaux.'),
    sortItem('Sur un même terrain plat, on mesure en même temps les ombres d’un piquet vertical de 1 m et d’un arbre vertical : comment trouver la hauteur de l’arbre ?', 'thales', 'Les rayons du soleil sont parallèles : le rapport de la hauteur à la longueur de l’ombre est le même pour le piquet et l’arbre.'),
    sortItem('Droites sécantes en O coupées par deux parallèles : calculer une longueur', 'thales', 'Configuration « papillon » avec parallélisme connu : Thalès s’applique.'),
    sortItem('Dans le triangle ABC, M ∈ [AB], N ∈ [AC] et AM/AB = AN/AC : les droites (MN) et (BC) sont-elles parallèles ?', 'reciproque', 'Les points sont alignés dans le même ordre et les rapports des longueurs correspondantes sont égaux : la réciproque de Thalès donne (MN) // (BC).'),
    sortItem('M ∈ [AB], N ∈ [AC] et AM/AB ≠ AN/AC : montrer que (MN) et (BC) ne sont pas parallèles', 'reciproque', 'Avec ces alignements, si (MN) et (BC) étaient parallèles, les rapports seraient égaux. C’est la contraposée de Thalès.'),
    sortItem('Dans un triangle ABC, seules les longueurs AB = 5 cm et AC = 7 cm sont données : calculer exactement BC.', 'manque', 'Ces deux longueurs ne fixent pas BC : l’angle en A peut varier. Si l’angle en A était droit, Pythagore donnerait BC.'),
    sortItem('Dans le triangle ABC, M ∈ [AB] et N ∈ [AC] ; AM, AB et BC sont connus : calculer MN.', 'manque', 'Les alignements sont donnés, mais on ne sait pas si (MN) et (BC) sont parallèles. On ne peut pas appliquer Thalès avec ces seules données.'),
    sortItem('Triangle dont on ignore s’il est rectangle : calculer son « hypoténuse » par Pythagore', 'manque', 'Sans angle droit, il n’y a pas d’hypoténuse et l’égalité de Pythagore peut être fausse.'),
  ],
};

export const fonctionsLessons = [
  lesson('maths-fonctions-reperage', 'Repérer sur le graphique des tarifs', 'pin', 'map', TARIFF_MAP),
  lesson('maths-fonctions-entrainement', 'Entraînement à valeurs renouvelées', 'review', 'quiz', { generate: genFonction, count: 6 }),
  order('maths-fonctions-demarches', 'Ordonner une démarche', [{
    title: 'Quand les tarifs A (7h) et B (12 + 4h) sont-ils égaux ? Vérifie dans les deux expressions avant de conclure.',
    steps: ['Nommer la variable : h est la durée en heures', 'Écrire l’équation 7h = 12 + 4h', 'Résoudre : 3h = 12, donc h = 4', 'Vérifier : 7 × 4 = 28 et 12 + 4 × 4 = 28', 'Conclure : à 4 h, les deux tarifs coûtent 28 €'],
    explain: 'On modélise, on résout, puis on vérifie dans la situation avant de conclure par une phrase.',
  }, {
    title: 'Lire graphiquement les antécédents de 3 par une fonction f',
    steps: ['Repérer 3 sur l’axe des ordonnées', 'Tracer la droite horizontale d’équation y = 3', 'Marquer ses points d’intersection avec la courbe', 'Lire l’abscisse de chaque point marqué'],
    explain: 'Un antécédent se lit sur l’axe des abscisses ; il peut y en avoir plusieurs, ou aucun.',
  }, {
    title: 'Trouver l’expression de la fonction affine dont la droite passe par (1 ; 5) et (3 ; 9)',
    steps: ['Calculer l’écart des images : 9 − 5 = 4', 'Diviser par l’écart des abscisses : a = 4 ÷ 2 = 2', 'Écrire f(1) = 2 × 1 + b = 5', 'En déduire b = 3 et f(x) = 2x + 3'],
    explain: 'Le coefficient a est l’accroissement des images divisé par celui des abscisses ; un point connu donne ensuite b.',
  }]),
];

export const geometrieLessons = [
  lesson('maths-geometrie-triangle', 'Repérer les côtés d’un triangle rectangle', 'pin', 'map', TRIANGLE_MAP),
  lesson('maths-geometrie-hypotheses', 'Choisir l’outil d’après les hypothèses', 'shapes', 'sort', HYPOTHESES),
  order('maths-geometrie-redaction', 'Ordonner une démonstration', [{
    title: 'ABC est rectangle en A, BC = 8 cm et l’angle B mesure 35°. Pour calculer AC, commence par rappeler l’hypothèse qui autorise la trigonométrie.',
    visual: rightTriangle({ BC: '8 cm', AC: '?', angle: '35°' }),
    steps: ['Le triangle ABC est rectangle en A', 'Par rapport à l’angle B, AC est le côté opposé et BC l’hypoténuse', 'Donc sin(B) = AC/BC', 'AC = 8 × sin(35°)', 'AC ≈ 4,6 cm, arrondi au dixième'],
    explain: 'L’angle droit est l’hypothèse qui autorise la trigonométrie ; nommer les côtés par rapport à l’angle permet de choisir le sinus.',
  }, {
    title: 'M ∈ [AB], N ∈ [AC], (MN) // (BC), AM = 3 cm, AB = 5 cm, AC = 8 cm. Calculer AN.',
    visual: thalesTriangle(),
    steps: ['A, M, B et A, N, C sont alignés et (MN) // (BC)', 'D’après le théorème de Thalès, AM/AB = AN/AC', 'On remplace : 3/5 = AN/8', 'AN = 3 × 8 ÷ 5 = 4,8 cm'],
    explain: 'On cite d’abord les hypothèses (alignements, parallélisme), puis le théorème, puis le calcul.',
  }, {
    title: 'ABC est rectangle en A, AB = 7 cm et AC = 5 cm. Calculer l’angle B, arrondi au degré. Commence par identifier l’hypoténuse.',
    visual: rightTriangle({ AB: '7 cm', AC: '5 cm', angle: '?' }),
    steps: ['Repérer l’angle droit et l’hypoténuse [BC]', 'Par rapport à B, AC est opposé et AB adjacent', 'Choisir la tangente, qui relie ces deux côtés', 'Écrire tan(B) = 5/7', 'Utiliser arctan : B ≈ 36°'],
    explain: 'Les deux côtés connus ne sont pas l’hypoténuse : seule la tangente les relie.',
  }]),
  lesson('maths-geometrie-entrainement', 'Calculs sur figures renouvelées', 'ruler', 'quiz', { generate: genGeo, count: 6 }),
];

export const algorithmesLessons = [
  lesson('maths-algorithmes-trace', 'Exécuter un programme pas à pas', 'play', 'trace', { generate: genTrace, count: 3 }),
];
