import { activity, chapter, choice, quiz, range, svg, text } from './outils.js';

const READ = 'Lire une fraction';
const IMAGE = 'Représenter une fraction';
const COMPARE = 'Comparer des fractions';
const CALC = 'Calculer avec des fractions';
const DENOMINATORS = { 2: 'demi', 3: 'tiers', 4: 'quart', 5: 'cinquième',
  6: 'sixième', 8: 'huitième', 10: 'dixième' };
const divisors = [2, 3, 4, 5, 6, 8, 10];
const fraction = (n, d) => `${n}/${d}`;
const terms = (n, d) => `${DENOMINATORS[d]}${n > 1 && d !== 3 ? 's' : ''}`;
const words = ['zéro', 'un', 'deux', 'trois', 'quatre', 'cinq', 'six', 'sept', 'huit', 'neuf', 'dix'];
const named = (n, d) => `${words[n]} ${terms(n, d)}`;

function strip(filled, total, y = 6) {
  const width = 216 / total;
  return range(total).map(i => {
    const fill = i < filled ? '#146c94' : '#fff';
    const mark = i < filled ? `<path d="M${11 + i * width} ${y + 22} l7 -13" stroke="#fff" stroke-width="2"/>` : '';
    return `<rect x="${6 + i * width}" y="${y}" width="${width}" height="30" fill="${fill}" stroke="#244657"/>${mark}`;
  }).join('');
}

function bar(n, d) {
  return svg(228, 42, `${d} parts égales, ${n} coloriées`, strip(n, d));
}

function addends(a, b, d) {
  const drawing = strip(a, d, 5) + text(114, 55, '+', 18) + strip(b, d, 62);
  return svg(228, 97, `Deux bandes de ${d} parts égales. La première a ${a} parts coloriées et la deuxième en a ${b}.`, drawing);
}

const read = divisors.flatMap((d, i) => range(d, 1).map(n => {
  const neighbor = divisors[i + (i === divisors.length - 1 ? -1 : 1)];
  const otherNumerator = n === 1 ? 2 : n - 1;
  return choice(READ, `Lis la fraction affichée : <span data-no-read>${fraction(n, d)}</span>.`, named(n, d),
    [named(otherNumerator, d), named(n, neighbor), named(otherNumerator, neighbor)],
    `Le ${d} en bas donne le nom des parts : ${terms(1, d)}. Le ${n} en haut dit combien on en prend : ${named(n, d)}.`);
}));

const images = divisors.flatMap(d => range(d, 1).map(n => {
  const wrong = n === 1 ? [fraction(2, d), fraction(1, d + 1)]
    : [fraction(n - 1, d), fraction(n, d + 1)];
  return choice(IMAGE, 'Quelle fraction de la bande est coloriée ?', fraction(n, d), wrong,
    `Sur ${d} parts égales, ${n} ${n === 1 ? 'est coloriée' : 'sont coloriées'}. C’est ${fraction(n, d)}.`, bar(n, d));
})).concat([
  choice(IMAGE, 'Peut-on dire que la partie bleue représente 1/2 de la bande ?',
    'Non, les parts ne sont pas égales', ['Oui, une part bleue sur deux'],
    'Le 2 de 1/2 indique deux parts de même taille. Ici la partie bleue est plus petite que la partie blanche.',
    svg(228, 42, 'Bande coupée en deux parts inégales, une petite et une grande.',
      '<rect x="6" y="6" width="216" height="30" fill="#fff" stroke="#244657"/><rect x="6" y="6" width="70" height="30" fill="#146c94" stroke="#244657"/>')),
  choice(IMAGE, 'Cette bande représente 1 unité. Quelle fraction faut-il encore colorier pour obtenir 1 unité entière ?',
    '3/4', ['1/4', '4/4'], 'Une part sur quatre est déjà coloriée. Il reste trois parts sur quatre à colorier.', bar(1, 4)),
]);

const compare = divisors.flatMap(d => range(d - 1, 1).map(n => {
  const smallerFirst = n % 2 === 0;
  const a = smallerFirst ? n : n + 1;
  const b = smallerFirst ? n + 1 : n;
  const sign = smallerFirst ? '&lt;' : '&gt;';
  return choice(COMPARE, `Quel signe manque ? ${fraction(a, d)} … ${fraction(b, d)}`, sign,
    [smallerFirst ? '&gt;' : '&lt;', '='],
    `Les parts ont la même taille. ${Math.max(a, b)} parts, c’est plus que ${Math.min(a, b)}.`);
})).concat(divisors.flatMap((d, i) => divisors.slice(i + 1).map(e => {
  const visual = svg(228, 113, `Deux bandes : une part coloriée sur ${d}, puis une part sur ${e}`,
    text(114, 13, `1/${d}`) + strip(1, d, 19) + text(114, 69, `1/${e}`) + strip(1, e, 75));
  return choice(COMPARE, `Quelle fraction est la plus grande : 1/${d} ou 1/${e} ?`, `1/${d}`,
    [`1/${e}`, 'Elles sont égales'],
    `Avec ${d} parts, chaque part est plus grande qu’avec ${e} parts : 1/${d} est plus grand.`, visual);
})));

const calculate = divisors.flatMap(d => range(d - 1, 1).flatMap(a => {
  const b = d - a;
  const total = a + b;
  return [
    choice(CALC, `Calcule : ${fraction(a, d)} + ${fraction(b, d)}.`, fraction(total, d),
      [fraction(total - 1, d), fraction(total, d + 1)],
      `On réunit ${a} et ${b} parts : ${a} + ${b} = ${total}. Cela fait ${total} parts sur ${d}, soit un tout.`, addends(a, b, d)),
    choice(CALC, `Calcule : ${fraction(total, d)} − ${fraction(b, d)}.`, fraction(a, d),
      [fraction(a + 1, d), fraction(a, d + 1)],
      `Les parts gardent la même taille : des ${terms(2, d)}. On retire ${b} des ${total} parts. Il reste ${a} ${terms(a, d)}.`, bar(total, d)),
  ];
})).concat(range(16).map(i => {
  const d = [5, 6, 8, 10][i % 4];
  const a = 1 + i % 3;
  const b = d - a - 1 - Math.floor(i / 12);
  const total = a + b;
  return choice(CALC, `Calcule : ${fraction(a, d)} + ${fraction(b, d)}.`, fraction(total, d),
    [fraction(total + 1, d), fraction(total, d + 1)],
    `On réunit ${a} et ${b} parts : ${a} + ${b} = ${total}. Cela fait ${total} parts sur ${d}.`, addends(a, b, d));
}));

const halfBins = [{ id: 'moins', label: 'Moins que la moitié' }, { id: 'moitie', label: 'La moitié' },
  { id: 'plus', label: 'Plus que la moitié' }];
const halves = [4, 6, 8, 10].flatMap(d => range(d - 1, 1).map(n => {
  const bin = halfBins[Math.sign(n * 2 - d) + 1];
  const visual = bar(n, d);
  const explain = `La moitié de la bande, c’est ${d / 2} parts sur ${d}. Compare avec ${n}, le nombre de parts coloriées.`;
  return {
    label: visual, bin: bin.id, explain,
    review: choice(COMPARE, 'La partie coloriée vaut-elle moins, autant ou plus qu’une moitié ?', bin.label,
      halfBins.filter(other => other !== bin).map(other => other.label), explain, visual),
  };
}));

export default chapter('fractions', 'Les fractions d’un tout', 'Fractions', 'calculator', [
  quiz('fractions-lire', 'Lis les fractions', 'book', READ, read),
  quiz('fractions-bandes', 'Compte les parts coloriées', 'calculator', IMAGE, images),
  quiz('fractions-comparer', 'Compare les fractions', 'ruler', COMPARE, compare),
  quiz('fractions-calculer', 'Ajoute et retire des parts', 'calculator', CALC, calculate),
  activity('fractions-demi', 'Trouve les moitiés', 'ruler', COMPARE, 'sort', {
    prompt: 'Range les bandes selon la partie coloriée.',
    bins: halfBins,
    items: halves, perRound: 5,
  }),
]);
