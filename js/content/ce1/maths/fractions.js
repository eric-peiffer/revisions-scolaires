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

const read = divisors.flatMap(d => range(d, 1).map(n => {
  const partName = terms(n, d);
  const otherNames = divisors.filter(other => other !== d).slice(0, 3);
  const words = ['zéro', 'un', 'deux', 'trois', 'quatre', 'cinq', 'six', 'sept', 'huit', 'neuf', 'dix'];
  return choice(READ, `Lis la fraction affichée : <span data-no-read>${fraction(n, d)}</span>.`, `${words[n]} ${partName}`,
    otherNames.map(other => `${words[n]} ${terms(n, other)}`),
    `Le ${d} en bas dit qu’on partage en ${d} parts égales. Le ${n} en haut dit combien on en prend.`);
}));

const images = divisors.flatMap(d => range(d, 1).map(n => {
  const wrong = n === 1 ? [fraction(2, d), fraction(1, d + 1)]
    : [fraction(n - 1, d), fraction(n, d + 1)];
  return choice(IMAGE, 'Quelle fraction de la bande est coloriée ?', fraction(n, d), wrong,
    `Sur ${d} parts égales, ${n} ${n === 1 ? 'est coloriée' : 'sont coloriées'}. C’est ${fraction(n, d)}.`, bar(n, d));
})).concat([
  choice(IMAGE, 'Deux morceaux, un petit et un grand. Un morceau vaut-il la moitié ?',
    'Non, les parts ne sont pas égales', ['Oui, il y a deux parts'],
    'Pour faire deux moitiés, il faut deux morceaux de même taille.',
    svg(228, 42, 'Bande coupée en deux parts inégales, une petite et une grande.',
      '<rect x="6" y="6" width="216" height="30" fill="#fff" stroke="#244657"/><rect x="6" y="6" width="70" height="30" fill="#146c94" stroke="#244657"/>')),
  choice(IMAGE, 'La bande est toute coloriée. Quelle fraction représente la bande ?',
    '4/4', ['1/4', '3/4'], 'Les 4 parts sur 4 sont coloriées. La bande entière vaut 1.', bar(4, 4)),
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
      `Sur ${total} parts, on en retire ${b}. Il reste ${a} ${terms(a, d)}.`, bar(total, d)),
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

const halves = [4, 6, 8, 10].flatMap(d => range(d - 1, 1).map(n => ({
  label: bar(n, d),
  bin: n * 2 < d ? 'moins' : n * 2 > d ? 'plus' : 'moitie',
  explain: `La moitié de la bande, c’est ${d / 2} parts sur ${d}. Ici, ${n} ${n === 1 ? 'part est coloriée' : 'parts sont coloriées'}.`,
})));

export default chapter('fractions', 'Les fractions d’un tout', 'Fractions', 'calculator', [
  quiz('fractions-lire', 'Lis les fractions', 'book', READ, read),
  quiz('fractions-bandes', 'Compte les parts coloriées', 'calculator', IMAGE, images),
  quiz('fractions-comparer', 'Compare les fractions', 'ruler', COMPARE, compare),
  quiz('fractions-calculer', 'Ajoute et retire des parts', 'calculator', CALC, calculate),
  activity('fractions-demi', 'Trouve les moitiés', 'ruler', COMPARE, 'sort', {
    prompt: 'Range les bandes selon la partie coloriée.',
    bins: [{ id: 'moins', label: 'Moins que la moitié' }, { id: 'moitie', label: 'La moitié' },
      { id: 'plus', label: 'Plus que la moitié' }],
    items: halves, perRound: 5,
  }),
]);
