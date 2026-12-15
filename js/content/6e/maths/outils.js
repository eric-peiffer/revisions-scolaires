// Shared helpers for the maths generators (not a chapter: not registered in index.js).
import { rnd, pick, fmt, clean, shuffle } from '../../../core.js';

export { rnd, pick, fmt, clean, shuffle };

/** MCQ with the right answer first and distinct distractors (strings compared without HTML). */
export function mcqOf(topic, prompt, right, candidates, explain, extra = {}) {
  const txt = (s) => String(s).replace(/<[^>]+>/g, '').trim();
  const seen = new Set([txt(right)]);
  const wrong = [];
  for (const c of candidates) {
    if (wrong.length >= 3) break;
    const t = txt(c);
    if (c === undefined || c === null || t === '' || t.includes('NaN') || seen.has(t)) continue;
    seen.add(t);
    wrong.push(String(c));
  }
  return { kind: 'mcq', topic, prompt, choices: [String(right), ...wrong], answer: 0, explain, ...extra };
}

export const num = (topic, prompt, answer, explain, extra = {}) => ({ kind: 'num', topic, prompt, answer: clean(answer), explain, ...extra });

export const pgcd = (a, b) => (b ? pgcd(b, a % b) : Math.abs(a));
/** Fraction as inline HTML (stacked). */
export const fr = (a, b) => `<span class="frac"><span>${a}</span><i>/</i><span>${b}</span></span>`;
/** Plain-text fraction for choices that must compare as text. */
export const frt = (a, b) => `${a}/${b}`;

/** Reference grid/decimal helpers */
export const prenom = () => pick(['Léa', 'Tom', 'Inès', 'Noah', 'Jade', 'Lucas', 'Chloé', 'Adam', 'Zoé', 'Malo', 'Lina', 'Hugo', 'Sacha', 'Nina', 'Yanis', 'Rose']);

/* ---------- numbers in words (orthographe rectifiée de 1990 : traits d'union partout) ---------- */
const U = ['zéro', 'un', 'deux', 'trois', 'quatre', 'cinq', 'six', 'sept', 'huit', 'neuf', 'dix', 'onze', 'douze', 'treize', 'quatorze', 'quinze', 'seize', 'dix-sept', 'dix-huit', 'dix-neuf'];
const T = ['', '', 'vingt', 'trente', 'quarante', 'cinquante', 'soixante', 'soixante', 'quatre-vingt', 'quatre-vingt'];
function below100(n, final) {
  if (n < 20) return U[n];
  const t = Math.floor(n / 10), u = n % 10;
  if (t === 7 || t === 9) return `${T[t]}-${u === 1 && t === 7 ? 'et-' : ''}${U[10 + u]}`;
  if (u === 0) return t === 8 ? (final ? 'quatre-vingts' : 'quatre-vingt') : T[t];
  if (u === 1 && t !== 8) return `${T[t]}-et-un`;
  return `${T[t]}-${U[u]}`;
}
/** 0 < n < 1000; final = nothing (or a noun such as millions) follows, for the plural of cent / quatre-vingt. */
function below1000(n, final) {
  const h = Math.floor(n / 100), r = n % 100;
  const parts = [];
  if (h) parts.push(h === 1 ? 'cent' : `${U[h]}-cent${!r && final ? 's' : ''}`);
  if (r) parts.push(below100(r, final));
  return parts.join('-');
}
export function enLettres(n) {
  if (n === 0) return 'zéro';
  const groups = [[1e9, 'milliard'], [1e6, 'million'], [1e3, 'mille']];
  const out = [];
  let rest = n;
  for (const [v, name] of groups) {
    const g = Math.floor(rest / v);
    rest %= v;
    if (!g) continue;
    if (name === 'mille') out.push(g === 1 ? 'mille' : `${below1000(g, false)}-mille`);
    else out.push(`${below1000(g, true)}-${name}${g > 1 ? 's' : ''}`);
  }
  if (rest) out.push(below1000(rest, true));
  return out.join('-');
}
