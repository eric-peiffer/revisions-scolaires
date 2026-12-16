import { activity, chapter, choice, num, quiz, range, svg, text } from './outils.js';

const LENGTH = 'Mesurer une longueur';
const UNITS = 'Unités de longueur';
const MASS = 'Grammes et kilogrammes';

function ruler(start, end) {
  const marks = range(16).map(i => {
    const x = 14 + i * 19;
    return `<path d="M${x} 39v9" stroke="#243344"/>${text(x, 65, i, 12)}`;
  }).join('');
  const x = 14 + start * 19;
  const right = 14 + end * 19;
  const segment = `<path d="M${x} 22H${right}" stroke="#146c94" stroke-width="4"/>
    <path d="M${x} 16v23M${right} 16v23" stroke="#146c94" stroke-width="2" stroke-dasharray="4 2"/>
    <circle cx="${x}" cy="22" r="4" fill="#146c94"/><circle cx="${right}" cy="22" r="4" fill="#146c94"/>`;
  return svg(314, 75, `Le segment va de ${start} à ${end} sur la règle en centimètres.`,
    '<rect x="3" y="39" width="303" height="32" fill="#ffefc6" stroke="#645631"/>' + marks + segment);
}

const lengths = range(24).map(i => {
  const start = i % 4;
  const measure = 2 + Math.floor(i / 4) + i % 4;
  const end = start + measure;
  return num(LENGTH, 'Quelle est la longueur du segment bleu ?', measure,
    start === 0 ? `Il part de 0 et arrive à ${end} : il mesure ${measure} cm.`
      : `Il va de ${start} à ${end} : compte ${end} − ${start} = ${measure} cm.`,
    ruler(start, end), 'cm');
});

const unitExamples = [
  ['la hauteur d’un immeuble', 'm'], ['la longueur d’une clé', 'cm'], ['la distance entre deux villes', 'km'],
  ['la largeur d’une feuille', 'cm'], ['la longueur de la voiture', 'm'], ['la longueur d’un crayon', 'cm'],
  ['la largeur d’une classe', 'm'], ['la distance Marseille–Nice', 'km'], ['la largeur d’une gomme', 'cm'],
  ['la hauteur d’un arbre', 'm'], ['la longueur d’une cuillère', 'cm'], ['la distance Paris–Lyon', 'km'],
  ['la longueur du terrain de foot', 'm'], ['la longueur d’un doigt', 'cm'], ['la hauteur du tableau sur son pied', 'm'],
];
const SIZE = { cm: 'Le centimètre convient aux petits objets.', m: 'Le mètre convient à cette longueur.',
  km: 'Le kilomètre convient aux grandes distances.' };
const units = unitExamples.map(([object, unit]) => choice(UNITS, `Quelle unité est la plus pratique pour ${object} ?`,
  unit, ['cm', 'm', 'km'].filter(other => other !== unit), SIZE[unit]))
  .concat(range(12, 1).map(i => {
    const extra = i * 3;
    return num(UNITS, `Un ruban mesure 1 m et ${extra} cm. Combien de centimètres en tout ?`, 100 + extra,
      `1 m = 100 cm. Ajoute ${extra} cm : ${100 + extra} cm.`, undefined, 'cm');
  }), [
    num(UNITS, 'Combien de mètres font 1 km ?', 1000, '1 km vaut 1 000 m exactement.', undefined, 'm'),
    choice(UNITS, 'Quel chemin est le plus long : 750 m ou 1 km ?', '1 km', ['750 m', 'Ils ont la même longueur'],
      '1 km = 1 000 m. C’est plus que 750 m.'),
  ]);

function scale(weights) {
  const pieces = weights.map((weight, i) => {
    const x = 145 + i * 32;
    return `<rect x="${x - 14}" y="22" width="28" height="27" rx="3" fill="#c1d9ee" stroke="#32658a"/>
      ${text(x, 39, weight, 9.5)}`;
  }).join('');
  return svg(222, 94, `Balance en équilibre, sac à gauche et masses ${weights.join(', ')} à droite.`,
    `<path d="M12 52h198M111 53l-18 29h36z" fill="#f3ce6f" stroke="#55463d" stroke-width="2"/>
      <path d="M22 18h16l-3 6c9 7 11 15 11 22H14c0-7 2-15 11-22z" fill="#cf865d" stroke="#55463d"/>${pieces}`);
}

const masses = range(18).map(i => {
  const a = 100 + Math.floor(i / 6) * 200;
  const b = 20 + i % 6 * 10;
  return num(MASS, 'Quelle est la masse du sac ?', a + b,
    `La balance est en équilibre. Le sac a la même masse que ${a} g + ${b} g : ${a + b} g.`,
    scale([`${a} g`, `${b} g`]), 'g');
}).concat(range(12).map(i => {
  const a = 100 + i * 50;
  return choice(MASS, `Qu’est-ce qui est le plus lourd : ${a} g de farine ou 1 kg de pommes ?`, 'Les pommes',
    ['La farine', 'Ils pèsent pareil'], `1 kg = 1 000 g. C’est plus lourd que ${a} g.`);
}), [
  choice(MASS, 'Pour peser une pastèque, quelle unité choisis-tu ?', 'kg', ['g', 'm'], 'Une pastèque pèse quelques kilogrammes.'),
  choice(MASS, 'Pour peser une gomme, quelle unité choisis-tu ?', 'g', ['kg', 'cm'], 'Une gomme pèse quelques grammes.'),
  num(MASS, 'Combien de grammes font 1 kg ?', 1000, '1 kilogramme vaut 1 000 grammes.', undefined, 'g'),
]);

function placeEnd() {
  const start = Math.floor(Math.random() * 5);
  const length = 2 + Math.floor(Math.random() * 5);
  const target = start + length;
  return {
    prompt: `Départ à ${start} cm. Place le bout du ruban de ${length} cm.`,
    ticks: 10, labels: Object.fromEntries(range(11).map(i => [i, i])),
    target, answerText: `${target} cm`, wrongTexts: [`${target - 1} cm`, `${target + 1} cm`],
    reviewPrompt: `Un ruban de ${length} cm part de la graduation ${start}. Où arrive-t-il ?`,
    explain: `Avance de ${length} graduations à partir de ${start} : le bout est à ${target} cm.`,
  };
}

export default chapter('mesures', 'Longueurs et masses', 'Mesures', 'ruler', [
  quiz('mesures-regle', 'Lis une règle', 'ruler', LENGTH, lengths),
  quiz('mesures-longueurs', 'Choisis cm, m ou km', 'ruler', UNITS, units),
  quiz('mesures-masses', 'Pèse et compare', 'calculator', MASS, masses),
  activity('mesures-ruban', 'Place le bout du ruban', 'ruler', LENGTH, 'numberline', {
    generate: placeEnd, count: 4,
  }),
]);
