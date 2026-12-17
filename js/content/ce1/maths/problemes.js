import { activity, chapter, dots, num, quiz, range, svg, text } from './outils.js';

const ADD = 'Problèmes additifs';
const SUB = 'Problèmes soustractifs';
const MULT = 'Problèmes de groupements';
const SHARE = 'Partages et groupements';
const STEPS = 'Problèmes en deux étapes';

function bars(left, right, total) {
  const top = '<rect x="10" y="5" width="220" height="27" rx="3" fill="#e1edfa" stroke="#32658a"/>';
  const bottom = `<rect x="10" y="36" width="110" height="27" fill="#e3f2d5" stroke="#326542"/>
    <rect x="120" y="36" width="110" height="27" fill="#ffefc6" stroke="#6b552d"/>`;
  const note = 'La taille des cases ne donne pas les nombres.';
  return svg(240, 84, `Total : ${total}. Première partie : ${left}. Deuxième partie : ${right}. ${note}`,
    top + bottom + text(120, 23, total) + text(65, 54, left) + text(175, 54, right) + text(120, 78, note, 10));
}

const additions = range(18).map(i => {
  const a = 24 + i * 7;
  const b = 13 + i * 3;
  if (i % 3 === 0) {
    return num(ADD, `Lina a ${a} cartes. Elle en gagne ${b}. Combien en a-t-elle maintenant ?`, a + b,
      `Elle en a maintenant ${a} + ${b} = ${a + b}.`, bars(a, b, '?'), 'cartes');
  }
  if (i % 3 === 1) {
    return num(ADD, `Un panier contient ${a} pommes rouges et ${b} pommes vertes. Combien de pommes dans le panier ?`,
      a + b, `On réunit les deux groupes : ${a} + ${b} = ${a + b}.`, undefined, 'pommes');
  }
  return num(ADD, `Noé a ${a} billes. Mia en a ${b} de plus. Combien de billes a Mia ?`,
    a + b, `Mia a autant que Noé, puis encore ${b} : ${a} + ${b} = ${a + b}.`, undefined, 'billes');
});

const subtractions = range(24).map(i => {
  const a = 31 + i * 8;
  const b = 12 + i * 3;
  const rest = a - b;
  if (i % 4 === 0) {
    return num(SUB, `Il y a ${a} crayons. On en prête ${b}. Combien de crayons restent ?`, rest,
      `On enlève les crayons prêtés : ${a} − ${b} = ${rest}.`, bars(b, '?', a), 'crayons');
  }
  if (i % 4 === 1) {
    return num(SUB, `Ilyes a lu ${a} pages. Rose en a lu ${b}. Combien de pages Ilyes a-t-il lues de plus ?`,
      rest, `On cherche l’écart : ${b} + ${rest} = ${a}.`, undefined, 'pages');
  }
  if (i % 4 === 2) {
    return num(SUB, `Zoé a ${a} cartes après en avoir gagné ${b}. Combien en avait-elle avant ?`,
      rest, `On enlève ce qu’elle a gagné : ${a} − ${b} = ${rest}.`, undefined, 'cartes');
  }
  return num(SUB, `Malo veut ${a} images. Il en a déjà ${b}. Combien lui en manque-t-il ?`,
    rest, `On cherche ce qui complète ${b} : ${b} + ${rest} = ${a}.`, undefined, 'images');
});

const multiplication = range(24).map(i => {
  const groups = 2 + i % 6;
  const amount = [2, 3, 4, 5][Math.floor(i / 6)];
  const total = groups * amount;
  if (i % 2 === 0) {
    return num(MULT, `Il y a ${groups} assiettes de ${amount} biscuits. Combien de biscuits en tout ?`, total,
      `${groups} groupes de ${amount} : ${groups} × ${amount} = ${total}.`,
      dots(groups, amount, `${groups} rangées de ${amount} biscuits`), 'biscuits');
  }
  return num(MULT, `Eli a ${amount} images. Aya en a ${groups} fois autant qu’Eli. Combien d’images a Aya ?`,
    total, `Aya a l’équivalent de ${groups} collections comme celle d’Eli : ${groups} × ${amount} = ${total}.`, undefined, 'images');
});

const share = range(24).map(i => {
  const groups = 2 + i % 6;
  const amount = 2 + Math.floor(i / 6);
  const left = i % 3 === 2 ? 1 : 0;
  const total = groups * amount + left;
  if (i % 2 === 0 && !left) {
    return num(SHARE, `On partage ${total} perles entre ${groups} enfants. Chacun en reçoit autant. Combien par enfant ?`,
      amount, `${groups} parts de ${amount} font ${total} : chaque enfant reçoit ${amount} perles.`, undefined, 'perles');
  }
  return num(SHARE, `On met ${total} œufs dans des boîtes de ${amount}. Combien de boîtes peut-on remplir entièrement ?`,
    groups, `${groups} boîtes de ${amount} utilisent ${groups * amount} œufs. ${left ? 'Il reste 1 œuf, trop peu pour remplir une autre boîte.'
      : 'Tous les œufs sont rangés.'}`, undefined, 'boîtes');
});

const twoSteps = range(18).map(i => {
  const a = 18 + i * 4;
  const b = 8 + i;
  const c = 4 + i % 7;
  if (i % 2 === 0) {
    return num(STEPS, `Lina a ${a} perles. Elle en reçoit ${b}, puis en donne ${c}. Combien lui en reste-t-il ?`,
      a + b - c, `D’abord ${a} + ${b} = ${a + b}. Puis ${a + b} − ${c} = ${a + b - c}.`, undefined, 'perles');
  }
  return num(STEPS, `Il y a ${c} sacs de 5 billes et ${a} billes sur la table. Combien de billes en tout ?`,
    c * 5 + a, `Dans les sacs : ${c} × 5 = ${c * 5}. Avec la table : ${c * 5} + ${a} = ${c * 5 + a}.`, undefined, 'billes');
});

const sharingRounds = [2, 3, 4].flatMap(groups => range(5, 2).map(perGroup => {
  const total = groups * perGroup;
  return {
    prompt: `Partage ${total} billes à parts égales dans ${groups} boîtes.`,
    total, equal: true, unit: 'billes', singular: 'bille',
    rows: range(groups, 1).map(i => ({ label: `Boîte ${i}` })),
    review: {
      prompt: `${total} billes dans ${groups} boîtes. Combien par boîte pour un partage égal ?`,
      answer: perGroup, unit: 'billes',
      explain: `Distribue une bille par boîte à chaque tour. Après ${perGroup} tours, les ${groups} boîtes ont chacune ${perGroup} billes : ${groups} × ${perGroup} = ${total}.`,
    },
  };
}));

export default chapter('problemes', 'Résoudre des problèmes', 'Problèmes', 'book', [
  quiz('problemes-reunir', 'Réunis ou ajoute', 'calculator', ADD, additions),
  quiz('problemes-ecart', 'Cherche le reste ou l’écart', 'calculator', SUB, subtractions),
  quiz('problemes-groupes', 'Compte des groupes égaux', 'calculator', MULT, multiplication),
  quiz('problemes-partager', 'Partage ou remplis les boîtes', 'calculator', SHARE, share),
  quiz('problemes-etapes', 'Résous en deux étapes', 'calculator', STEPS, twoSteps),
  activity('problemes-distribue', 'Distribue les billes', 'calculator', SHARE, 'build-amount', {
    rounds: sharingRounds, count: 3,
  }),
]);
