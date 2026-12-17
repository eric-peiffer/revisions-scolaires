import { activity, chapter, choice, fmt, num, quiz, range, svg, text } from './outils.js';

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
  ['Un immeuble avec plusieurs étages mesure 12 … de haut.', 'm', '12 cm ne dépassent pas la hauteur d’une petite règle.'],
  ['Une clé mesure 5 … de long.', 'cm', '5 m, c’est plutôt la longueur d’une voiture.'],
  ['Deux villes sont distantes de 35 …', 'km', '35 m ne suffisent même pas pour traverser certains terrains de sport.'],
  ['Une grande feuille mesure 30 … de long.', 'cm', '30 cm, c’est la longueur d’une grande règle d’école.'],
  ['Une voiture mesure 4 … de long.', 'm', '4 cm mesureraient un petit jouet, bien plus court qu’une vraie voiture.'],
  ['Un crayon mesure 15 … de long.', 'cm', '15 m ne tiendraient pas sur une table de classe.'],
  ['Une salle de classe mesure 7 … de large.', 'm', '7 cm ne suffiraient pas pour la largeur d’une trousse.'],
  ['Un train parcourt environ 200 … entre Marseille et Nice.', 'km', '200 m seraient trop courts pour un trajet entre deux grandes villes.'],
  ['Une gomme mesure 3 … de large.', 'cm', '3 cm, c’est à peu près la largeur de deux doigts.'],
  ['Un arbre adulte mesure 8 … de haut.', 'm', '8 cm conviendraient à une petite pousse.'],
  ['Une cuillère mesure 16 … de long.', 'cm', '16 cm tiennent dans un tiroir, contrairement à 16 m.'],
  ['Un train parcourt environ 400 … entre Paris et Lyon.', 'km', '400 m, c’est seulement le tour d’une piste d’athlétisme.'],
  ['Un grand terrain de football mesure 100 … de long.', 'm', '100 cm, c’est 1 m : pas assez de place pour jouer au football.'],
  ['Un doigt mesure environ 6 … de long.', 'cm', '6 m, c’est plusieurs fois la taille d’une personne.'],
  ['Un tableau de classe mesure environ 2 … de large.', 'm', '2 cm, c’est plutôt la largeur d’un doigt.'],
];
const units = unitExamples.map(([estimate, unit, explain]) => choice(UNITS, `Quelle unité manque ? ${estimate}`,
  unit, ['cm', 'm', 'km'].filter(other => other !== unit), explain))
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
  const a = [750, 900, 1000, 1100, 1250, 1500, 800, 950, 1050, 1200, 1350, 1600][i];
  const choices = ['La farine', 'Ils pèsent pareil', 'Les pommes'];
  const answer = choices[Math.sign(1000 - a) + 1];
  const comparison = a === 1000 ? 'autant que' : a < 1000 ? 'moins que' : 'plus que';
  return choice(MASS, `Qu’est-ce qui pèse le plus : ${fmt(a)} g de farine ou 1 kg de pommes ?`, answer,
    choices.filter(other => other !== answer), `1 kg = 1 000 g. ${fmt(a)} g, c’est ${comparison} 1 000 g.`);
}), [
  choice(MASS, 'Une pastèque pèse 3 … Quelle unité manque ?', 'kg', ['g'],
    '3 g, c’est la masse de quelques petits trombones. Une pastèque pèse plutôt 3 kg.'),
  choice(MASS, 'Une gomme pèse 15 … Quelle unité manque ?', 'g', ['kg'],
    '15 kg, c’est la masse de 15 bouteilles d’eau d’un litre environ. Une gomme pèse plutôt 15 g.'),
  num(MASS, 'Combien de grammes font 1 kg ?', 1000, '1 kilogramme vaut 1 000 grammes.', undefined, 'g'),
]);

function placeEnd() {
  const start = Math.floor(Math.random() * 5);
  const length = 2 + Math.floor(Math.random() * 5);
  const target = start + length;
  return {
    prompt: `Départ à ${start} cm. Place le bout du ruban de ${length} cm.`,
    ticks: 10, labels: Object.fromEntries(range(11).map(i => [i, i])),
    target, answerText: `${target} cm`, wrongTexts: [`${target - 1} cm`, `${target === 10 ? target - 2 : target + 1} cm`],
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
