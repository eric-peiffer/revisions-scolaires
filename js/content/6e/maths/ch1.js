// Mathématiques – Chapitre 1 : nombres entiers (jusqu'au milliard) et nombres décimaux
// (fractions décimales, droite graduée, comparer, ranger, encadrer, arrondir). All generated.
import { rnd, pick, fmt, clean, shuffle, mcqOf, num, fr, enLettres } from './outils.js';

const RANKS = ['unités', 'dizaines', 'centaines', 'unités de mille', 'dizaines de mille', 'centaines de mille', 'unités de millions', 'dizaines de millions', 'centaines de millions', 'unités de milliards'];
const DEC_RANKS = ['dixièmes', 'centièmes', 'millièmes'];
const T_ENT = 'Les grands nombres';
const T_DEC = 'Fractions décimales et écriture décimale';
const T_LINE = 'Droite graduée';
const T_CMP = 'Comparer, ranger, encadrer, arrondir';

/** Random integer with `len` digits, with some zeros inside (the classic traps). */
function bigInt(len) {
  let s = String(rnd(1, 9));
  for (let i = 1; i < len; i++) s += Math.random() < 0.3 ? '0' : rnd(0, 9);
  return Number(s);
}

/* ---------- grands nombres ---------- */
export function genGrands() {
  const kind = pick(['digit', 'digit', 'howMany', 'words', 'words', 'decomp', 'toWords']);
  if (kind === 'digit') {
    const n = bigInt(rnd(7, 10)), r = rnd(3, String(n).length - 1);
    const d = Math.floor(n / 10 ** r) % 10;
    return num(T_ENT, `Dans <b>${fmt(n)}</b>, quel est le chiffre des <b>${RANKS[r]}</b> ?`, d,
      `On lit les classes de droite à gauche : unités, mille, millions, milliards. Dans chaque classe : unités, dizaines, centaines. Le chiffre des ${RANKS[r]} de ${fmt(n)} est <b>${d}</b>.`);
  }
  if (kind === 'howMany') {
    const [v, name] = pick([[1e3, 'milliers'], [1e6, 'millions'], [100, 'centaines'], [10, 'dizaines']]);
    const n = bigInt(v === 1e6 ? rnd(8, 10) : rnd(5, 7));
    const ans = Math.floor(n / v);
    return num(T_ENT, `Combien de groupes complets de ${fmt(v)} peut-on former avec <b>${fmt(n)}</b> unités ?`, ans,
      `Attention : le <b>nombre</b> de ${name}, ce n'est pas le <b>chiffre</b> des ${name} ! On garde tout ce qui est à gauche du chiffre des ${name}, lui compris : <b>${fmt(ans)}</b>.`);
  }
  if (kind === 'words' || kind === 'toWords') {
    const n = bigInt(rnd(6, 10));
    const s = String(n);
    const variants = [];
    for (let k = 0; k < 12; k++) { // move a digit or drop/add a zero
      const a = s.split('');
      const i = rnd(1, a.length - 1);
      if (Math.random() < 0.5) a.splice(i, 0, '0'); else if (a.length > 6) a.splice(i, 1); else a[i] = String((Number(a[i]) + 1) % 10);
      const v = Number(a.join(''));
      if (v !== n && v > 0) variants.push(v);
    }
    if (kind === 'words') {
      return mcqOf(T_ENT, `Écris en chiffres : « ${enLettres(n)} »`, fmt(n), variants.map(fmt),
        `On écrit chaque classe sur 3 chiffres, en complétant par des <b>0</b> : ${fmt(n)}. Les espaces séparent les classes (milliards, millions, mille, unités).`);
    }
    return mcqOf(T_ENT, `Comment s'écrit <b>${fmt(n)}</b> en lettres ?`, enLettres(n), variants.map(enLettres),
      `On lit classe par classe : <b>${enLettres(n)}</b>. (Orthographe rectifiée : des traits d'union entre tous les mots du nombre.)`);
  }
  const parts = shuffle([[rnd(1, 9), 1e6], [rnd(1, 9), 1e3], [rnd(1, 9), 10], [rnd(1, 9), pick([1e8, 1e5, 100])]]).slice(0, 3)
    .sort((a, b) => b[1] - a[1]);
  const n = parts.reduce((t, [c, v]) => t + c * v, 0);
  return num(T_ENT, `Quel nombre est égal à <b>${parts.map(([c, v]) => `${c} × ${fmt(v)}`).join(' + ')}</b> ?`, n,
    `${parts.map(([c, v]) => `${c} × ${fmt(v)} = ${fmt(c * v)}`).join(' ; ')}. Au total : <b>${fmt(n)}</b>.`);
}

/* ---------- fractions décimales ---------- */
export function genFracDec() {
  const kind = pick(['toDec', 'toDec', 'toFrac', 'sum', 'digit', 'mcq', 'auto']);
  if (kind === 'toDec') {
    const d = pick([10, 100, 1000]), a = rnd(1, d * 20 - 1);
    if (a % 10 === 0) return genFracDec();
    return num(T_DEC, `Écris sous forme décimale : <b>${fr(a, d)}</b>`, a / d,
      `${fr(a, d)} = ${a} ${d === 10 ? 'dixièmes' : d === 100 ? 'centièmes' : 'millièmes'}. Le dernier chiffre de ${a} doit être au rang des ${d === 10 ? 'dixièmes' : d === 100 ? 'centièmes' : 'millièmes'} : <b>${fmt(clean(a / d))}</b>.`);
  }
  if (kind === 'toFrac') {
    const d = pick([10, 100, 1000]), a = rnd(11, d * 10 - 1);
    if (a % 10 === 0) return genFracDec();
    const x = clean(a / d);
    return num(T_DEC, `Complète : <b>${fmt(x)} = ${fr('?', d)}</b>`, a,
      `${fmt(x)} = ${fmt(a)} ${d === 10 ? 'dixièmes' : d === 100 ? 'centièmes' : 'millièmes'}, donc ${fmt(x)} = ${fr(a, d)}. Le numérateur est <b>${a}</b>.`);
  }
  if (kind === 'sum') {
    const u = rnd(0, 20), t = rnd(0, 9), c = rnd(0, 9), m = rnd(1, 9);
    const useC = Math.random() < 0.5;
    const x = clean(u + t / 10 + (useC ? c / 100 : 0) + m / 1000);
    const txt = [u ? `${u} unité${u > 1 ? 's' : ''}` : '', t ? `${t} dixième${t > 1 ? 's' : ''}` : '', useC && c ? `${c} centième${c > 1 ? 's' : ''}` : '', `${m} millième${m > 1 ? 's' : ''}`].filter(Boolean).join(' et ');
    return num(T_DEC, `Écris le nombre : <b>${txt}</b>`, x,
      `On place chaque chiffre à son rang, et un <b>0</b> dans les rangs vides : <b>${fmt(x)}</b>.`);
  }
  if (kind === 'digit') {
    const thousandths = rnd(1000, 999999);
    const x = thousandths / 1000;
    const r = rnd(0, 2);
    const d = Math.floor(thousandths / 10 ** (2 - r)) % 10;
    return num(T_DEC, `Dans <b>${fmt(x)}</b>, quel est le chiffre des <b>${DEC_RANKS[r]}</b> ?`, d,
      `Après la virgule : dixièmes, centièmes, millièmes. Le chiffre des ${DEC_RANKS[r]} de ${fmt(x)} est <b>${d}</b>.`);
  }
  if (kind === 'auto') {
    const [f, v, e] = pick([[fr(1, 10), '0,1', 'un dixième'], [fr(1, 100), '0,01', 'un centième'], [fr(1, 1000), '0,001', 'un millième'],
      [fr(1, 2), '0,5', 'la moitié de 1'], [fr(1, 4), '0,25', 'le quart de 1'], [fr(3, 4), '0,75', 'trois quarts'], [fr(3, 2), '1,5', 'un et demi']]);
    const pool = ['0,1', '0,01', '0,001', '0,5', '0,25', '0,75', '1,5', '1,2', '0,4', '0,3'];
    return mcqOf(T_DEC, `À connaître par cœur : ${f} = ?`, v, shuffle(pool), `${f} = <b>${v}</b> (${e}).`);
  }
  const u = rnd(1, 9), c = rnd(1, 9);
  const x = clean(u + c / 100);
  return mcqOf(T_DEC, `Quelle écriture est égale à <b>${fmt(x)}</b> ?`, fr(u * 100 + c, 100),
    [fr(u * 10 + c, 100), fr(u * 100 + c, 10), `${u} + ${fr(c, 10)}`, fr(u * 10 + c, 10)],
    `${fmt(x)} = ${u} unités et ${c} centièmes = ${u * 100 + c} centièmes = <b>${fr(u * 100 + c, 100)}</b>. Le 0 entre la virgule et le ${c} compte : c'est 0 dixième !`);
}

/* ---------- droite graduée ---------- */
export function genLine() {
  const kind = pick(['tenths', 'tenths', 'hundredths', 'ints', 'halfUnit']);
  let start, step, n, sub, labels;
  if (kind === 'tenths') { start = rnd(0, 15); step = 0.1; n = 10; labels = { 0: fmt(start), 10: fmt(start + 1) }; }
  else if (kind === 'hundredths') { start = clean(rnd(0, 99) / 10); step = 0.01; n = 10; labels = { 0: fmt(start), 10: fmt(clean(start + 0.1)) }; }
  else if (kind === 'ints') { sub = pick([10, 100, 1000]); start = rnd(0, 9) * sub * 10; step = sub; n = 10; labels = { 0: fmt(start), 10: fmt(start + 10 * sub) }; }
  else { start = rnd(0, 6); step = 0.1; n = 20; labels = { 0: fmt(start), 10: fmt(start + 1), 20: fmt(start + 2) }; }
  let t;
  do { t = rnd(1, n - 1); } while (labels[t]);
  const v = clean(start + t * step);
  const near = [clean(v + step), clean(v - step), clean(start + (n - t) * step), clean(start + t * step * 10), clean(v + 2 * step)]
    .filter((x) => x >= 0 && x !== v).map(fmt);
  if (kind === 'halfUnit' && t > 10) near.unshift(`${fmt(start)},${t}`); // classic error: 2,12 instead of 3,2
  const wrong = [...new Set(near)].filter((x) => x !== fmt(v)).slice(0, 3);
  return {
    prompt: `Place le nombre <b>${fmt(v)}</b> sur la droite graduée.`,
    ticks: n, labels, target: t, answerText: fmt(v), wrongTexts: wrong,
    explain: `Entre ${labels[0]} et ${labels[n === 20 ? 10 : 10]}, il y a 10 intervalles : une graduation vaut <b>${fmt(step)}</b>. On part de ${labels[0]} et on avance de ${t} graduations : ${labels[0]} + ${t} × ${fmt(step)} = <b>${fmt(v)}</b>.`,
  };
}

/* ---------- comparer, encadrer, arrondir ---------- */
function decTrap() {
  const u = rnd(0, 30);
  const a = clean(u + rnd(1, 9) / 10);
  const set = new Set([a, clean(u + rnd(10, 99) / 100), clean(u + rnd(100, 999) / 1000), clean(u + rnd(1, 9) / 100), clean(u + 1 + rnd(1, 9) / 100)]);
  return [...set];
}
export function genCompare() {
  const kind = pick(['max', 'min', 'sign', 'sign']);
  if (kind === 'sign') {
    const u = rnd(0, 20);
    let a = clean(u + rnd(1, 9) / 10), b = clean(u + rnd(10, 99) / 100);
    if (Math.random() < 0.15) b = clean(a);
    if (Math.random() < 0.5) [a, b] = [b, a];
    const s = a > b ? '>' : a < b ? '<' : '=';
    const [left, right] = a === b && Math.random() < 0.5
      ? [a.toFixed(2).replace('.', ','), fmt(b)]
      : [fmt(a), b.toFixed(2).replace('.', ',')];
    return mcqOf(T_CMP, `Compare : <b>${left} … ${right}</b>`, s, ['<', '>', '='].filter((x) => x !== s),
      `On compare d'abord les parties entières (ici égales), puis les dixièmes, puis les centièmes… Astuce : écrire les deux nombres avec autant de décimales : ${a.toFixed(2).replace('.', ',')} et ${b.toFixed(2).replace('.', ',')}. Donc ${fmt(a)} <b>${s}</b> ${fmt(b)}. Un nombre plus « long » n'est pas forcément plus grand !`);
  }
  const vals = shuffle(decTrap()).slice(0, 4);
  const best = kind === 'max' ? Math.max(...vals) : Math.min(...vals);
  return mcqOf(T_CMP, `Quel est le plus ${kind === 'max' ? 'grand' : 'petit'} nombre ?`, fmt(best), vals.filter((v) => v !== best).map(fmt),
    `On compare chiffre par chiffre, rang par rang, en partant de la gauche (parties entières, puis dixièmes, puis centièmes…). Le plus ${kind === 'max' ? 'grand' : 'petit'} est <b>${fmt(best)}</b>. Le nombre de chiffres après la virgule ne dit rien de la taille !`);
}

export function genArrondi() {
  const kind = pick(['round', 'round', 'frame', 'between']);
  if (kind === 'round') {
    const [p, name] = pick([[1, 'à l\'unité'], [0.1, 'au dixième'], [0.01, 'au centième']]);
    // Work in whole thousandths to avoid binary rounding at the midpoint.
    const step = Math.round(p * 1000);
    let N;
    do { N = rnd(1, 999) * 1000 + rnd(1, 999); } while (N % step === 0);
    const x = N / 1000;
    const loN = Math.floor(N / step) * step;
    const lo = loN / 1000, hi = (loN + step) / 1000;
    const r = N - loN >= step / 2 ? hi : lo;
    return mcqOf(T_CMP, `Arrondi ${name} de <b>${fmt(x)}</b> ?`, fmt(r), [fmt(r === lo ? hi : lo), fmt(clean(Math.floor(x))), fmt(clean(Math.floor(x * 100) / 100)), fmt(clean(Math.round(x * 1000) / 1000)), fmt(clean(r + 10 * p))],
      `${fmt(x)} est entre ${fmt(lo)} et ${fmt(hi)}. On regarde le chiffre juste après : s'il vaut 5 ou plus, on prend ${fmt(hi)}, sinon ${fmt(lo)}. L'arrondi ${name} est <b>${fmt(r)}</b>.`);
  }
  if (kind === 'frame') {
    const x = clean(rnd(1, 999) + rnd(1, 999) / 1000);
    const lo = Math.floor(x);
    return mcqOf(T_CMP, `Entre quels entiers consécutifs se trouve <b>${fmt(x)}</b> ?`, `${fmt(lo)} et ${fmt(lo + 1)}`,
      [`${fmt(lo - 1)} et ${fmt(lo)}`, `${fmt(lo + 1)} et ${fmt(lo + 2)}`, `${fmt(lo)} et ${fmt(clean(lo + 0.1))}`],
      `La partie entière de ${fmt(x)} est ${fmt(lo)}, donc <b>${fmt(lo)} < ${fmt(x)} < ${fmt(lo + 1)}</b>.`);
  }
  const a = clean(rnd(10, 99) / 10);
  const b = clean(a + 0.1);
  const inside = clean(a + rnd(1, 9) / 100);
  return mcqOf(T_CMP, `Quel nombre est compris entre <b>${fmt(a)}</b> et <b>${fmt(b)}</b> ?`, fmt(inside),
    [fmt(clean(a - 0.05)), fmt(clean(b + 0.03)), fmt(clean(a * 10 + 0.1)), fmt(clean(b + 1))],
    `Entre ${fmt(a)} et ${fmt(b)}, on écrit avec deux décimales : ${a.toFixed(2).replace('.', ',')} et ${b.toFixed(2).replace('.', ',')}. Les nombres ${a.toFixed(2).replace('.', ',').slice(0, -1)}1 … ${a.toFixed(2).replace('.', ',').slice(0, -1)}9 sont entre les deux, par exemple <b>${fmt(inside)}</b>.`);
}

/* ---------- ranger (order engine): sets generated at load ---------- */
function orderSet() {
  for (;;) {
    const vals = shuffle(decTrap()).slice(0, 4);
    if (vals.length < 4) continue;
    const sorted = [...vals].sort((a, b) => a - b);
    return { title: 'Range ces nombres dans l\'ordre <b>croissant</b> (du plus petit au plus grand)', steps: sorted.map(fmt),
      explain: `${sorted.map(fmt).join(' < ')}. On compare les parties entières, puis les dixièmes, puis les centièmes…` };
  }
}
const ORDER_SETS = Array.from({ length: 30 }, orderSet);

export default {
  id: 'maths-ch1',
  subject: 'maths',
  title: 'Chapitre 1 – Nombres entiers et décimaux',
  short: 'Ch. 1',
  lessons: [
    { id: 'm1-grands', title: 'Les grands nombres', icon: 'calculator', engine: 'quiz', topic: T_ENT, params: { generate: genGrands, count: 8 } },
    { id: 'm1-fracdec', title: 'Fractions décimales', icon: 'calculator', engine: 'quiz', topic: T_DEC, params: { generate: genFracDec, count: 8 } },
    { id: 'm1-droite', title: 'La droite graduée', icon: 'ruler', engine: 'numberline', topic: T_LINE, params: { generate: genLine, count: 6 } },
    { id: 'm1-compare', title: 'Le plus grand en chrono', icon: 'calculator', engine: 'shooter', topic: T_CMP, params: { generate: genCompare, count: 8, seconds: 14 } },
    { id: 'm1-ranger', title: 'Ranger et arrondir', icon: 'chapters', engine: 'mix', topic: T_CMP,
      params: { parts: [{ engine: 'order', params: { sequences: ORDER_SETS, count: 2 } }, { engine: 'quiz', params: { generate: genArrondi, count: 5 } }] } },
    { id: 'm1-boss', title: 'Défi du chapitre', icon: 'trophy', engine: 'mix', topic: 'Nombres entiers et décimaux (révision du chapitre 1)', boss: true,
      params: { parts: [
        { engine: 'shooter', params: { generate: genCompare, count: 3, seconds: 10 } },
        { engine: 'numberline', params: { generate: genLine, count: 2 } },
        { engine: 'quiz', params: { generate: () => pick([genGrands, genFracDec, genArrondi])(), count: 5 } },
      ] } },
  ],
};
