import { pick } from '../../../core.js';
import numberline from '../../../engines/numberline.js';
import { enLettres } from '../../6e/maths/outils.js';
import { chapter, choice, fmt, num, quiz, range, svg, text } from './outils.js';

const PLACE = 'Centaines, dizaines et unités';
const READ = 'Écrire les nombres';
const ORDER = 'Comparer et encadrer';
const LINE = 'Droite graduée';

function blocks(hundreds, tens, ones) {
  const groups = [
    [hundreds, 26, 24, '#b8dcee', 'centaines'],
    [tens, 116, 8, '#f9d995', 'dizaines'],
    [ones, 177, 8, '#bce2be', 'unités'],
  ];
  const content = groups.map(([count, left, width, color, label]) => {
    const pieces = range(count).map(i => {
      const x = left - 18 + i % 3 * (width + 2);
      const y = 30 + Math.floor(i / 3) * 25;
      const height = label === 'unités' ? 8 : 24;
      const body = `<rect x="${x}" y="${y}" width="${width}" height="${height}" fill="${color}" stroke="#354658"/>`;
      const marks = range(9, 1).map(j => {
        const horizontal = `M${x} ${y + j * 2.4}h${width}`;
        const vertical = label === 'centaines' ? `M${x + j * 2.4} ${y}v24` : '';
        return `${horizontal}${vertical}`;
      }).join('');
      return label === 'unités' ? body : `${body}<path d="${marks}" stroke="#354658" stroke-width=".35"/>`;
    }).join('');
    return text(left + 5, 15, label, 11) + pieces;
  }).join('');
  return svg(218, 104, `${hundreds} plaques de cent, ${tens} barres de dix, ${ones} petits cubes`, content);
}

const place = range(18).map(i => {
  const hundreds = 1 + i % 6;
  const tens = Math.floor(i / 6) * 2;
  const ones = (i * 3 + 1) % 10;
  const n = hundreds * 100 + tens * 10 + ones;
  return num(PLACE, 'Combien d’unités en tout ?', n,
    `${hundreds} × 100 + ${tens} × 10 + ${ones} = ${n}.`, blocks(hundreds, tens, ones));
}).concat(range(16).map(i => {
  const tens = 12 + i * 4;
  const ones = i % 4;
  const n = tens * 10 + ones;
  return num(PLACE, `Écris le nombre : ${tens} dizaines et ${ones} unités.`, n,
    `Chaque dizaine vaut 10 : ${tens} dizaines valent ${tens * 10}. Ajoute ${ones} : ${n}.`);
}), [
  num(PLACE, '10 centaines font combien d’unités ?', 1000, '10 × 100 = 1 000.'),
  num(PLACE, '1 000 unités font combien de dizaines ?', 100, '100 groupes de 10 font 1 000.'),
  num(PLACE, '10 dizaines font combien d’unités ?', 100, '10 × 10 = 100.'),
]);

const read = [71, 80, 91, 103, 172, 199, 200, 201, 269, 305, 380, 404, 459, 510, 609, 670, 777, 803, 850, 909, 980, 999, 1000]
  .map((n, i) => i % 2 === 0
    ? num(READ, `Écris en chiffres : ${enLettres(n)}.`, n, `${enLettres(n)} s’écrit ${fmt(n)}.`)
    : choice(READ, `Écris ${fmt(n)} en lettres.`, enLettres(n), [n - 1, n + 1, n <= 990 ? n + 10 : n - 10].map(enLettres),
      `${fmt(n)} se lit « ${enLettres(n)} ».`));

const order = range(18).map(i => {
  const n = 101 + i * 43;
  const m = n + [0, 6, -9][i % 3];
  const tens = Math.floor(m / 10);
  const otherOnes = m % 10;
  const sign = n === m ? '=' : n < m ? '&lt;' : '&gt;';
  return choice(ORDER, `Quel signe manque ? ${n} … ${tens} dizaines et ${otherOnes} unités`, sign,
    ['&lt;', '=', '&gt;'].filter(symbol => symbol !== sign),
    `${tens} dizaines valent ${tens * 10}. Avec ${otherOnes} unités, cela fait ${m} : ${n} ${sign} ${m}.`);
}).concat(range(16).map(i => {
  const first = 130 + i * 50;
  const n = first + i % 9 + 1;
  return choice(ORDER, `Entre quelles dizaines se trouve ${n} ?`, `Entre ${first} et ${first + 10}`,
    [`Entre ${first - 10} et ${first}`, `Entre ${first + 10} et ${first + 20}`],
    `${first} est la dizaine juste avant ${n} ; ${first + 10} est la suivante.`);
}), [803, 825, 870, 899, 901, 915, 950, 975, 990, 999].map(n => {
  const lower = Math.floor(n / 100) * 100;
  const bounds = start => `Entre ${fmt(start)} et ${fmt(start + 100)}`;
  return choice(ORDER, `Entre quelles centaines se trouve ${n} ?`, bounds(lower),
    [bounds(lower - 100), bounds(lower === 900 ? lower - 200 : lower + 100)],
    `${fmt(lower)} vient avant ${n}. La centaine suivante est ${fmt(lower + 100)}.`);
}), range(16).map(i => {
  const x = 120 + 43 * i;
  const values = [x, x + 5, x + 32];
  const [a, b, c] = values;
  const shown = [[c, a, b], [b, c, a], [b, a, c], [a, c, b]][i % 4];
  return choice(ORDER, `Range du plus petit au plus grand : ${shown.join(', ')}.`,
    values.join(' ; '), [[a, c, b].join(' ; '), [b, a, c].join(' ; ')],
    `${a} est plus petit que ${b}, et ${b} est plus petit que ${c}. Vérifie dans cet ordre : centaines, dizaines, unités.`);
}));

const lines = range(24).map(i => {
  const step = [1, 5, 10, 100][i % 4];
  const start = step === 100 ? 0 : 20 + i * 40;
  const ticks = step === 100 ? 10 : 8;
  const target = 1 + Math.floor(i / 4) % 3 + (Math.floor(i / 4) > 2 ? ticks / 2 : 0);
  const value = index => fmt(start + index * step);
  const answerText = value(target);
  return {
    prompt: `Place ${answerText} sur la droite.`,
    reviewPrompt: 'Quel nombre est à la place du point A ?',
    ticks, labels: { 0: value(0), [ticks / 2]: value(ticks / 2), [ticks]: value(ticks) },
    target, answerText,
    wrongTexts: [target - 1, target + 1, target > ticks / 2 ? target - 3 : target + 3].map(value),
    explain: `De ${value(0)} à ${value(ticks / 2)}, il y a ${ticks / 2} pas égaux. Un pas vaut donc ${step}. Après ${target} pas depuis ${value(0)}, tu arrives à ${answerText}.`,
  };
});

export default chapter('nombres', 'Les nombres jusqu’à 1 000', 'Nombres', 'calculator', [
  quiz('nombres-groupes', 'Groupe par 10 et par 100', 'calculator', PLACE, place),
  quiz('nombres-ecritures', 'Des chiffres et des lettres', 'book', READ, read),
  quiz('nombres-ordre', 'Compare, range, encadre', 'ruler', ORDER, order),
  { id: 'ce1-m-nombres-droite', title: 'Place sur la droite', icon: 'ruler', topic: LINE,
    engine: 'numberline', params: { generate: () => pick(lines), count: 5 } },
], lines.map(spec => numberline.question(spec, LINE)));
