// Mathématiques – Chapitre 4 : les angles (nature, mesure et construction au rapporteur, angles
// adjacents, supplémentaires, opposés par le sommet, bissectrice, somme des angles d'un triangle).
import { rnd, pick, mcqOf, num } from './outils.js';
import protractor, { protractorSVG } from '../../../engines/protractor.js';

const T_NAT = 'Nature d\'un angle';
const T_MES = 'Mesurer un angle';
const T_CON = 'Construire un angle';
const T_CAL = 'Angles particuliers et somme des angles du triangle';

/* ---------- nature ---------- */
function angleSVG(deg) {
  const rot = rnd(0, 359), t0 = (rot * Math.PI) / 180, t1 = ((rot + deg) * Math.PI) / 180;
  const cx = 160, cy = 100, L = deg === 180 ? 120 : 95;
  const p = (t, r) => `${(cx + r * Math.cos(t)).toFixed(1)} ${(cy - r * Math.sin(t)).toFixed(1)}`;
  const arcR = 26;
  return `<svg class="fig" viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg"><rect width="320" height="200" fill="#fff"/>
    <path d="M${p(t0, arcR)} A${arcR} ${arcR} 0 ${deg > 180 ? 1 : 0} 0 ${p(t1, arcR)}" fill="none" stroke="#e17055" stroke-width="3"/>
    <path d="M${p(t0, L)} L${cx} ${cy} L${p(t1, L)}" fill="none" stroke="#2d3436" stroke-width="3.5" stroke-linejoin="round"/>
    <circle cx="${cx}" cy="${cy}" r="3.5" fill="#2d3436"/></svg>`;
}
export function genNature() {
  const kind = pick(['aigu', 'aigu', 'obtus', 'obtus', 'droit', 'plat', 'num']);
  if (kind === 'num') {
    const a = pick([rnd(5, 85), rnd(95, 175), 90, 180]);
    const n = a < 90 ? 'aigu' : a === 90 ? 'droit' : a < 180 ? 'obtus' : 'plat';
    return mcqOf(T_NAT, `Un angle de <b>${a}°</b> est…`, n, ['aigu', 'droit', 'obtus', 'plat'],
      'Aigu : entre 0° et 90°. Droit : 90°. Obtus : entre 90° et 180°. Plat : 180°.' + ` Donc ${a}° est un angle <b>${n}</b>.`);
  }
  const deg = kind === 'aigu' ? rnd(20, 75) : kind === 'obtus' ? rnd(105, 165) : kind === 'droit' ? 90 : 180;
  return mcqOf(T_NAT, 'Quelle est la nature de cet angle ?', kind, ['aigu', 'droit', 'obtus', 'plat'],
    { aigu: 'Il est plus petit qu\'un angle droit (moins « ouvert » que le coin d\'une feuille) : il est <b>aigu</b>.',
      obtus: 'Il est plus grand qu\'un angle droit, mais plus petit qu\'un angle plat : il est <b>obtus</b>.',
      droit: 'Il a l\'ouverture du coin d\'une feuille (90°), on le vérifie avec l\'équerre : il est <b>droit</b>.',
      plat: 'Ses deux côtés sont dans le prolongement l\'un de l\'autre (180°) : il est <b>plat</b>.' }[kind], { visual: angleSVG(deg) });
}

/* ---------- mesurer / construire ---------- */
export const genRead = () => {
  let a;
  do { a = rnd(2, 34) * 5; } while (a === 90);
  return protractor.question(a, pick(['right', 'left']), T_MES);
};
export const genBuild = () => ({ angle: rnd(12, 168), base: pick(['right', 'left']) });

/* ---------- calculs d'angles ---------- */
const CAL_BANK = [
  ['Deux angles adjacents…', 'ont le même sommet, un côté commun et sont de part et d\'autre de ce côté', ['ont la même mesure', 'sont toujours droits', 'forment toujours un angle plat'], 'Deux angles <b>adjacents</b> ont le <b>même sommet</b>, un <b>côté commun</b>, et ne se chevauchent pas.'],
  ['Deux angles supplémentaires…', 'ont des mesures dont la somme vaut 180°', ['ont la même mesure', 'ont une somme de 90°', 'sont forcément adjacents'], 'Deux angles <b>supplémentaires</b> ont une somme de <b>180°</b> (un angle plat).'],
  ['Deux angles opposés par le sommet…', 'ont la même mesure', ['ont une somme de 180°', 'sont adjacents', 'sont toujours aigus'], 'Quand deux droites se coupent, les angles <b>opposés par le sommet</b> ont la <b>même mesure</b>.'],
  ['La bissectrice d\'un angle…', 'le partage en deux angles de même mesure', ['est perpendiculaire à un côté', 'passe par le milieu d\'un côté', 'mesure 90°'], 'La <b>bissectrice</b> d\'un angle est la demi-droite qui le partage en <b>deux angles égaux</b>.'],
  ['Dans tout triangle, la somme des mesures des trois angles vaut…', '180°', ['90°', '360°', 'cela dépend du triangle'], 'Dans <b>tout</b> triangle, la somme des trois angles vaut <b>180°</b>.'],
  ['Chaque angle d\'un triangle équilatéral mesure…', '60°', ['90°', '45°', '180°'], 'Les 3 angles d\'un triangle équilatéral sont égaux et leur somme vaut 180° : 180 ÷ 3 = <b>60°</b>.'],
  ['Un triangle peut-il avoir deux angles droits ?', 'Non, la somme dépasserait déjà 180° avec le 3e angle', ['Oui, toujours', 'Oui, s\'il est isocèle', 'Oui, s\'il est grand'], '90° + 90° = 180° : il ne resterait <b>rien</b> pour le troisième angle. Impossible !'],
].map(([prompt, r, w, e]) => ({ kind: 'mcq', topic: T_CAL, prompt, choices: [r, ...w], answer: 0, explain: e }));
export function genCalc() {
  const kind = pick(['supp', 'opp', 'tri', 'tri', 'iso', 'bis', 'rect', 'bank', 'bank']);
  if (kind === 'supp') { const a = rnd(15, 165); return num(T_CAL, `Les angles AÔB et BÔC sont adjacents et forment un angle plat AÔC. AÔB = ${a}°. Combien mesure BÔC ?`, 180 - a, `Un angle plat mesure 180°, donc les deux angles sont <b>supplémentaires</b> : BÔC = 180 − ${a} = <b>${180 - a}°</b>.`, { unit: '°' }); }
  if (kind === 'opp') { const a = rnd(20, 160); return num(T_CAL, `Deux droites se coupent en O. Un des angles formés mesure ${a}°. Combien mesure l'angle <b>opposé par le sommet</b> ?`, a, `Deux angles opposés par le sommet ont la <b>même mesure</b> : <b>${a}°</b>.`, { unit: '°' }); }
  if (kind === 'tri') { const a = rnd(20, 100), b = rnd(20, 150 - a); return num(T_CAL, `Dans le triangle ABC, Â = ${a}° et B̂ = ${b}°. Combien mesure Ĉ ?`, 180 - a - b, `La somme des angles d'un triangle vaut 180° : Ĉ = 180 − ${a} − ${b} = <b>${180 - a - b}°</b>.`, { unit: '°' }); }
  if (kind === 'iso') { const top = 2 * rnd(10, 75); return num(T_CAL, `ABC est isocèle en A et Â = ${top}°. Combien mesure B̂ ?`, (180 - top) / 2, `Dans un triangle isocèle en A, les angles B̂ et Ĉ sont <b>égaux</b>. B̂ + Ĉ = 180 − ${top} = ${180 - top}°, donc B̂ = ${180 - top} ÷ 2 = <b>${(180 - top) / 2}°</b>.`, { unit: '°' }); }
  if (kind === 'rect') { const a = rnd(15, 75); return num(T_CAL, `ABC est rectangle en A et B̂ = ${a}°. Combien mesure Ĉ ?`, 90 - a, `Â = 90°, donc Ĉ = 180 − 90 − ${a} = <b>${90 - a}°</b>.`, { unit: '°' }); }
  if (kind === 'bis') { const a = 2 * rnd(15, 85); return num(T_CAL, `[Oz) est la bissectrice de l'angle xÔy, qui mesure ${a}°. Combien mesure xÔz ?`, a / 2, `La bissectrice partage l'angle en deux angles égaux : ${a} ÷ 2 = <b>${a / 2}°</b>.`, { unit: '°' }); }
  return pick(CAL_BANK);
}

export default {
  id: 'maths-ch4',
  subject: 'maths',
  title: 'Chapitre 4 – Les angles',
  short: 'Ch. 4',
  lessons: [
    { id: 'm4-nature', title: 'Aigu, droit, obtus ou plat ?', icon: 'ruler', engine: 'shooter', topic: T_NAT, params: { generate: genNature, count: 8, seconds: 12 } },
    { id: 'm4-lire', title: 'Lire le rapporteur', icon: 'eye', engine: 'quiz', topic: T_MES, params: { generate: genRead, count: 6 } },
    { id: 'm4-construire', title: 'Construire un angle', icon: 'settings', engine: 'protractor', topic: T_CON, params: { generate: genBuild, count: 4 } },
    { id: 'm4-calcul', title: 'Calculer des angles', icon: 'shapes', engine: 'quiz', topic: T_CAL, params: { generate: genCalc, count: 8 } },
    { id: 'm4-boss', title: 'Défi du chapitre', icon: 'trophy', engine: 'mix', topic: 'Les angles (révision du chapitre 4)', boss: true,
      params: { parts: [
        { engine: 'shooter', params: { generate: genNature, count: 3, seconds: 10 } },
        { engine: 'protractor', params: { generate: genBuild, count: 2 } },
        { engine: 'quiz', params: { generate: () => pick([genRead, genCalc, genCalc])(), count: 5 } },
      ] } },
  ],
};

export { protractorSVG };
