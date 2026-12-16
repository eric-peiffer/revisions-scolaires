// Mathématiques – Chapitre 2 : les fractions (partages, fraction d'une quantité, droite graduée,
// fraction quotient, égalités, comparaisons, sommes et différences, produit par un entier). All generated.
import { rnd, pick, fmt, clean, shuffle, mcqOf, num, fr, frt, pgcd, prenom } from './outils.js';

const T_PART = 'Fractions et partages';
const T_LINE = 'Fractions sur une droite graduée';
const T_QUOT = 'Fraction quotient, égalités de fractions';
const T_CMP = 'Comparer des fractions';
const T_CALC = 'Calculer avec des fractions';

const DEN = { 2: 'demis', 3: 'tiers', 4: 'quarts', 5: 'cinquièmes', 6: 'sixièmes', 7: 'septièmes', 8: 'huitièmes', 9: 'neuvièmes', 10: 'dixièmes', 11: 'onzièmes', 12: 'douzièmes' };
const den = (b) => DEN[b] || `${b}<sup>es</sup>`;

/* ---------- pictures ---------- */
function diskSVG(a, b) {
  const cx = 70, cy = 70, R = 60;
  let s = `<svg class="fig" viewBox="0 0 140 140" style="max-width:160px" xmlns="http://www.w3.org/2000/svg">`;
  for (let i = 0; i < b; i++) {
    const a0 = (2 * Math.PI * i) / b - Math.PI / 2, a1 = (2 * Math.PI * (i + 1)) / b - Math.PI / 2;
    const p = (t) => `${(cx + R * Math.cos(t)).toFixed(2)} ${(cy + R * Math.sin(t)).toFixed(2)}`;
    s += b === 1 ? `<circle cx="${cx}" cy="${cy}" r="${R}" fill="${i < a ? '#fd79a8' : '#fff'}" stroke="#2d3436" stroke-width="2"/>`
      : `<path d="M${cx} ${cy} L${p(a0)} A${R} ${R} 0 ${1 / b > 0.5 ? 1 : 0} 1 ${p(a1)} Z" fill="${i < a ? '#fd79a8' : '#fff'}" stroke="#2d3436" stroke-width="2"/>`;
  }
  return s + '</svg>';
}
function barSVG(a, b) {
  const W = 300, w = W / b;
  let s = `<svg class="fig" viewBox="-4 -4 ${W + 8} 58" xmlns="http://www.w3.org/2000/svg">`;
  for (let i = 0; i < b; i++) s += `<rect x="${i * w}" y="0" width="${w}" height="50" fill="${i < a ? '#74b9ff' : '#fff'}" stroke="#2d3436" stroke-width="2"/>`;
  return s + '</svg>';
}

/* ---------- partages ---------- */
export function genParts() {
  const kind = pick(['read', 'read', 'qty', 'qty', 'words', 'unit']);
  if (kind === 'read') {
    const b = pick([2, 3, 4, 5, 6, 8, 10]), a = rnd(1, b - 1);
    const pic = Math.random() < 0.5 ? diskSVG(a, b) : barSVG(a, b);
    return mcqOf(T_PART, 'Quelle fraction de la figure est coloriée ?', fr(a, b), [fr(b, a), fr(a, b - a), fr(b - a, b), fr(a, b + 1)],
      `La figure est partagée en <b>${b}</b> parts égales (le dénominateur) et <b>${a}</b> sont coloriées (le numérateur) : ${fr(a, b)}.`, { visual: pic });
  }
  if (kind === 'qty') {
    const b = pick([2, 3, 4, 5, 10]), a = rnd(1, b - 1), unit = rnd(2, 12), Q = unit * b;
    const [what, u] = pick([['bonbons', ''], ['€', '€'], ['élèves', ''], ['km', 'km'], ['minutes', 'min']]);
    return num(T_PART, `Calcule les <b>${fr(a, b)}</b> de <b>${Q} ${what}</b>.`, a * unit,
      `${fr(a, b)} de ${Q}, c'est partager ${Q} en ${b} : ${Q} ÷ ${b} = ${unit}, puis en prendre ${a} : ${a} × ${unit} = <b>${a * unit}</b>.`, { unit: u });
  }
  if (kind === 'words') {
    const n = prenom(), b = pick([3, 4, 5, 6, 8]), a = rnd(1, b - 1), unit = rnd(2, 9), Q = unit * b;
    return num(T_PART, `${n} a ${Q} cartes et en donne les ${fr(a, b)} à son frère. Combien de cartes lui <b>reste-t-il</b> ?`, Q - a * unit,
      `${fr(a, b)} de ${Q} = ${Q} ÷ ${b} × ${a} = ${a * unit} cartes données. Il en reste ${Q} − ${a * unit} = <b>${Q - a * unit}</b> (c'est aussi les ${fr(b - a, b)} de ${Q}).`);
  }
  const b = pick([3, 4, 5, 6, 8, 10]);
  return mcqOf(T_PART, `Combien de ${den(b)} faut-il pour faire une unité ?`, String(b), [String(b - 1), String(b + 1), String(2 * b), '1'],
    `${fr(b, b)} = 1 : il faut <b>${b}</b> parts de ${fr(1, b)} pour reconstituer l'unité.`);
}

/* ---------- droite graduée ---------- */
export function genFracLine() {
  const b = pick([2, 3, 4, 5, 6]);
  const units = b <= 3 ? 3 : 2;
  const n = b * units;
  const labels = {};
  for (let k = 0; k <= units; k++) labels[k * b] = String(k);
  let t;
  do { t = rnd(1, n - 1); } while (labels[t] !== undefined);
  const g = pgcd(t, b);
  const alts = [[t, b + 1], [t + 1, b], [t - 1, b], [b, t], [t, 10], [t + 2, b]]
    .filter(([n, d], k, all) => n > 0 && n * b !== d * t && all.findIndex(([n2, d2]) => n2 * d === n * d2) === k).map(([n, d]) => frt(n, d));
  return {
    prompt: `Place la fraction <b>${fr(t, b)}</b> sur la droite graduée.`, ticks: n, labels, target: t,
    answerText: frt(t, b), wrongTexts: [...new Set(alts)].slice(0, 3),
    explain: `L'unité (de 0 à 1) est partagée en <b>${b}</b> parts égales : chaque graduation vaut ${fr(1, b)}. ${fr(t, b)}, c'est ${t} graduations à partir de 0${t > b ? ` (${fr(t, b)} est plus grand que 1 car ${t} > ${b})` : ''}${g > 1 && b / g > 1 ? `. Remarque : ${fr(t, b)} = ${fr(t / g, b / g)}` : g === b ? `. Remarque : ${fr(t, b)} = ${t / b}` : ''}.`,
  };
}

/* ---------- quotient, égalités ---------- */
const DEC_DEN = [2, 4, 5, 10, 20, 25, 50, 100];
export function genQuotient() {
  const kind = pick(['toDec', 'toDec', 'quotient', 'hole', 'equal', 'equal', 'mixed', 'bound']);
  if (kind === 'toDec') {
    const b = pick(DEC_DEN), a = rnd(1, 3 * b);
    if (a % b === 0) return genQuotient();
    return num(T_QUOT, `Écris ${fr(a, b)} sous forme décimale.`, a / b,
      `Une fraction est un <b>quotient</b> : ${fr(a, b)} = ${a} ÷ ${b} = <b>${fmt(clean(a / b))}</b>.${b === 4 || b === 2 ? ' (Par cœur : 1/2 = 0,5 ; 1/4 = 0,25 ; 3/4 = 0,75.)' : ''}`);
  }
  if (kind === 'quotient') {
    const a = rnd(1, 15), b = pick([3, 7, 9, 11]);
    if (a % b === 0) return genQuotient();
    return mcqOf(T_QUOT, `Quel nombre, multiplié par <b>${b}</b>, donne <b>${a}</b> ?`, fr(a, b), [fr(b, a), fmt(clean(Math.round((a / b) * 10) / 10)), String(a - b > 0 ? a - b : a + b), String(a * b)],
      `Le nombre qui multiplié par ${b} donne ${a}, c'est le quotient de ${a} par ${b} : <b>${fr(a, b)}</b> (${b} × ${fr(a, b)} = ${a}). Il n'est pas égal à ${fmt(clean(Math.round((a / b) * 10) / 10))}, qui n'est qu'une valeur approchée.`);
  }
  if (kind === 'hole') {
    const a = rnd(2, 20), b = pick([3, 4, 5, 6, 7, 8]);
    return mcqOf(T_QUOT, `Complète l'égalité à trous : <b>${b} × … = ${a}</b>`, fr(a, b), [fr(b, a), String(a + b), fr(a, b + 1), String(a * b)],
      `Le nombre manquant est le quotient de ${a} par ${b} : <b>${fr(a, b)}</b>, car ${b} × ${fr(a, b)} = ${a}.`);
  }
  if (kind === 'equal') {
    const b = rnd(2, 9), k = rnd(2, 6);
    let a;
    do { a = rnd(1, 2 * b); } while (a === b);
    if (Math.random() < 0.5) {
      return num(T_QUOT, `Complète : <b>${fr(a, b)} = ${fr('?', b * k)}</b>`, a * k,
        `On a multiplié le dénominateur par ${k} (${b} × ${k} = ${b * k}) : on multiplie aussi le numérateur par ${k} : ${a} × ${k} = <b>${a * k}</b>.`);
    }
    return mcqOf(T_QUOT, `Quelle fraction est égale à <b>${fr(a, b)}</b> ?`, fr(a * k, b * k), [[a + k, b + k], [a * k, b + k], [a + k, b * k], [b, a], [a * k + 1, b * k]].filter(([n, d], k, all) => n * b !== d * a && all.findIndex(([n2, d2]) => n2 * d === n * d2) === k).map(([n, d]) => fr(n, d)),
      `On obtient une fraction égale en <b>multipliant</b> (ou divisant) le numérateur ET le dénominateur par le même nombre non nul : ${fr(a, b)} = ${fr(`${a} × ${k}`, `${b} × ${k}`)} = ${fr(a * k, b * k)}. Ajouter le même nombre en haut et en bas ne donne pas, en général, une fraction égale !`);
  }
  const b = pick([2, 3, 4, 5]), e = rnd(1, 4), r = rnd(1, b - 1), a = e * b + r;
  if (kind === 'bound') {
    return mcqOf(T_QUOT, `Entre quels entiers consécutifs se trouve ${fr(a, b)} ?`, `Entre ${e} et ${e + 1}`,
      [`Entre ${e - 1} et ${e}`, `Entre ${e + 1} et ${e + 2}`, `Entre ${a} et ${a + 1}`],
      `${fr(a, b)} = ${e} + ${fr(r, b)}. La partie ${fr(r, b)} vaut moins de 1 et plus de 0 : on dépasse ${e} sans atteindre ${e + 1}.`);
  }
  return mcqOf(T_QUOT, `Décompose ${fr(a, b)} en un entier + une fraction plus petite que 1.`, `${e} + ${fr(r, b)}`, [`${e + 1} + ${fr(r, b)}`, `${r} + ${fr(e, b)}`, `${e} + ${fr(r + 1, b)}`, `${a} + ${fr(1, b)}`],
    `${a} = ${b} × ${e} + ${r}, donc ${fr(a, b)} = ${fr(b * e, b)} + ${fr(r, b)} = <b>${e} + ${fr(r, b)}</b>.`);
}

/* ---------- comparer ---------- */
export function genCompareFrac() {
  const kind = pick(['sameDen', 'toOne', 'multDen', 'sameNum']);
  let a, b, c, d, why;
  if (kind === 'sameDen') {
    b = d = rnd(3, 12); a = rnd(1, 2 * b); do { c = rnd(1, 2 * b); } while (c === a);
    why = `Même dénominateur ${b} : on compare les numérateurs (${a} et ${c}).`;
  } else if (kind === 'toOne') {
    b = rnd(3, 9); a = rnd(1, 2 * b); if (a === b) a++;
    c = d = 1;
    const s = a > b ? '>' : '<';
    return mcqOf(T_CMP, `Compare : <b>${fr(a, b)} … 1</b>`, s, ['<', '>', '='].filter((x) => x !== s),
      `1 = ${fr(b, b)}. Le numérateur ${a} est ${a > b ? 'plus grand' : 'plus petit'} que le dénominateur ${b}, donc ${fr(a, b)} <b>${s}</b> 1.`);
  } else if (kind === 'multDen') {
    b = rnd(2, 6); const k = rnd(2, 3); d = b * k; a = rnd(1, 2 * b); c = rnd(1, 2 * d);
    if (a * k === c) c++;
    why = `On met au même dénominateur : ${fr(a, b)} = ${fr(a * k, d)}. Puis on compare ${fr(a * k, d)} et ${fr(c, d)}.`;
  } else {
    a = c = rnd(1, 9); b = rnd(2, 9); do { d = rnd(2, 12); } while (d === b);
    why = `Même numérateur : plus on partage en <b>beaucoup</b> de parts, plus chaque part est <b>petite</b>. On compare donc les dénominateurs à l'envers.`;
  }
  const v1 = a / b, v2 = c / d;
  const s = Math.abs(v1 - v2) < 1e-12 ? '=' : v1 > v2 ? '>' : '<';
  return mcqOf(T_CMP, `Compare : <b>${fr(a, b)} … ${fr(c, d)}</b>`, s, ['<', '>', '='].filter((x) => x !== s), `${why} Donc ${fr(a, b)} <b>${s}</b> ${fr(c, d)}.`);
}

/* ---------- calculer ---------- */
export function genCalcFrac() {
  const kind = pick(['add', 'sub', 'addMult', 'subMult', 'addSimple', 'times', 'times']);
  if (kind === 'add' || kind === 'sub') {
    const b = rnd(3, 12);
    let a = rnd(1, 2 * b), c = rnd(1, 2 * b);
    if (kind === 'sub' && c > a) [a, c] = [c, a];
    if (kind === 'sub' && a === c) a++;
    const r = kind === 'add' ? a + c : a - c;
    const op = kind === 'add' ? '+' : '−';
    return mcqOf(T_CALC, `Calcule : <b>${fr(a, b)} ${op} ${fr(c, b)}</b>`, fr(r, b), [fr(r, 2 * b), fr(r, b + b), kind === 'add' ? fr(a + c, b * b) : fr(r, 0 + b * 2), fr(r + 1, b), fr(a * c, b)],
      `Même dénominateur : on ${kind === 'add' ? 'additionne' : 'soustrait'} les numérateurs et on <b>garde</b> le dénominateur : ${fr(`${a} ${op} ${c}`, b)} = <b>${fr(r, b)}</b>. On n'${kind === 'add' ? 'additionne' : 'enlève'} jamais les dénominateurs (des ${den(b)} restent des ${den(b)}) !`);
  }
  if (kind === 'addMult') {
    const b = rnd(2, 5), k = rnd(2, 3), d = b * k, a = rnd(1, b), c = rnd(1, d);
    const r = a * k + c;
    return mcqOf(T_CALC, `Calcule : <b>${fr(a, b)} + ${fr(c, d)}</b>`, fr(r, d), [fr(a + c, b + d), fr(a + c, d), fr(r, b), fr(r + 1, d)],
      `On écrit d'abord ${fr(a, b)} avec le dénominateur ${d} : ${fr(a, b)} = ${fr(a * k, d)}. Puis ${fr(a * k, d)} + ${fr(c, d)} = <b>${fr(r, d)}</b>.`);
  }
  if (kind === 'subMult') {
    const b = rnd(2, 5), k = rnd(2, 3), d = b * k, a = rnd(1, b);
    const c = rnd(1, a * k - 1), r = a * k - c;
    return mcqOf(T_CALC, `Calcule : <b>${fr(a, b)} − ${fr(c, d)}</b>`, fr(r, d), [fr(r + 1, d), fr(a * k + c, d), fr(a * k, d)],
      `On écrit ${fr(a, b)} = ${fr(a * k, d)}. Les deux fractions sont alors des ${den(d)} : on soustrait leurs numérateurs et on garde ${d}, soit <b>${fr(r, d)}</b>.`);
  }
  if (kind === 'addSimple') {
    return pick([
      mcqOf(T_CALC, `Calcule : <b>${fr(1, 2)} + ${fr(1, 3)}</b>`, fr(5, 6), [fr(2, 5), fr(2, 6), fr(3, 5)],
        `On cherche un partage commun : ${fr(1, 2)} = ${fr(3, 6)} et ${fr(1, 3)} = ${fr(2, 6)}. On additionne les sixièmes : <b>${fr(5, 6)}</b>.`),
      mcqOf(T_CALC, `Calcule : <b>${fr(1, 3)} + ${fr(1, 4)}</b>`, fr(7, 12), [fr(2, 7), fr(2, 12), fr(5, 12)],
        `Les deux fractions s'écrivent en douzièmes : ${fr(1, 3)} = ${fr(4, 12)} et ${fr(1, 4)} = ${fr(3, 12)}. La somme vaut <b>${fr(7, 12)}</b>.`),
    ]);
  }
  const b = rnd(2, 10), a = rnd(1, b + 3), n = rnd(2, 9);
  return mcqOf(T_CALC, `Calcule : <b>${n} × ${fr(a, b)}</b>`, fr(n * a, b), [fr(n * a, n * b), fr(a, n * b), fr(n + a, b), fr(n * a + 1, b)],
    `${n} × ${fr(a, b)}, c'est ${n} fois ${a} ${den(b)}, soit ${n * a} ${den(b)} : on multiplie seulement le <b>numérateur</b> : <b>${fr(n * a, b)}</b>.`);
}

export default {
  id: 'maths-ch2',
  subject: 'maths',
  title: 'Chapitre 2 – Les fractions',
  short: 'Ch. 2',
  lessons: [
    { id: 'm2-parts', title: 'Partages et fractions', icon: 'calculator', engine: 'quiz', topic: T_PART, params: { generate: genParts, count: 8 } },
    { id: 'm2-droite', title: 'Fractions sur la droite', icon: 'ruler', engine: 'numberline', topic: T_LINE, params: { generate: genFracLine, count: 6 } },
    { id: 'm2-quotient', title: 'Fraction quotient', icon: 'calculator', engine: 'quiz', topic: T_QUOT, params: { generate: genQuotient, count: 8 } },
    { id: 'm2-compare', title: 'Plus grand, plus petit ?', icon: 'calculator', engine: 'shooter', topic: T_CMP, params: { generate: genCompareFrac, count: 8, seconds: 15 } },
    { id: 'm2-calcul', title: 'Calculer avec des fractions', icon: 'calculator', engine: 'quiz', topic: T_CALC, params: { generate: genCalcFrac, count: 8 } },
    { id: 'm2-boss', title: 'Défi du chapitre', icon: 'trophy', engine: 'mix', topic: 'Les fractions (révision du chapitre 2)', boss: true,
      params: { parts: [
        { engine: 'numberline', params: { generate: genFracLine, count: 2 } },
        { engine: 'shooter', params: { generate: genCompareFrac, count: 3, seconds: 12 } },
        { engine: 'quiz', params: { generate: () => pick([genParts, genQuotient, genCalcFrac])(), count: 5 } },
      ] } },
  ],
};
