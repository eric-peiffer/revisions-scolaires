import { fmt, rnd } from '../../core.js';
import { chapter, quiz, sort, withPractice } from './format.js';

const maths = (...args) => chapter('maths', ...args);
const samples = (makeRow) => Array.from({ length: 18 }, (_, i) => makeRow(i));
const numeric = (prompt, answer, explain, extra) =>
  [prompt, [], explain, { ...extra, kind: 'num', answer }];

const entiers = quiz('entiers', 'Construire les nombres jusqu’à 10 000', 'calculator', samples((i) => {
  const m = 1 + i % 9;
  const c = i % 3 ? (i + 2) % 10 : 0;
  const d = i % 4 ? (i + 3) % 10 : 0;
  const u = (i + 1) % 10;
  const value = m * 1000 + c * 100 + d * 10 + u;
  return numeric(`Écris le nombre : <b>${m}</b> milliers, <b>${c}</b> centaines, <b>${d}</b> dizaines et <b>${u}</b> unités.`,
    value, `${fmt(m * 1000)} + ${c * 100} + ${d * 10} + ${u} = <b>${fmt(value)}</b>. Garde un zéro à la place de chaque rang vide.`);
}).concat([
  ['Quel nombre vient juste après <b>9 999</b> ?', ['10 000', '9 900', '9 990'], 'Ajouter une unité à 9 999 donne 10 milliers, soit 10 000.'],
  ['Quel nombre est le plus grand ?', ['7 309', '7 290', '6 999'], 'Compare d’abord les milliers, puis les centaines : 7 309 a 3 centaines et 7 290 en a 2.'],
]));

const fractions = quiz('fractions', 'Lire une fraction sur une bande', 'ruler', samples((i) => {
  const parts = 3 + i % 9;
  const count = 1 + (i < 9 ? i % 2 : 2);
  const bars = Array.from({ length: parts }, (_, j) =>
    `<rect x="${10 + j * 24}" y="12" width="24" height="22" fill="${j < count ? '#146c94' : '#fff'}" stroke="#243344"/>`).join('');
  const visual = `<svg xmlns="http://www.w3.org/2000/svg" width="290" viewBox="0 0 290 44" role="img" aria-label="Bande unité partagée en ${parts} parts égales, ${count} coloriées" style="max-width:100%;height:auto">${bars}</svg>`;
  const other = count === parts ? count - 1 : count + 1;
  return ['La bande entière mesure 1 unité. Quelle fraction de l’unité mesure la partie colorée ?',
    [`${count}/${parts}`, `${other}/${parts}`, `${count}/${parts + 1}`],
    `L’unité est partagée en ${parts} parts égales. On en prend ${count} : la longueur est ${count}/${parts} d’unité.`, { visual }];
}).concat([
  ['Une bande d’une unité est partagée en quatre parts égales. Quelle est la longueur de deux parts ?', ['La moitié de l’unité', 'Le quart de l’unité', 'Toute l’unité'], 'Deux quarts ont la même longueur qu’un demi : 2/4 = 1/2.'],
  ['Quelle fraction représente une unité entière partagée en six parts égales ?', ['6/6', '1/6', '5/6'], 'Six sixièmes, c’est toute la bande : 6/6 = 1.'],
  ['Quelle longueur est la plus grande sur la même bande-unité ?', ['5/8', '3/8', '1/8'], 'Les huitièmes ont tous la même taille. Cinq huitièmes couvrent une plus grande longueur que trois ou qu’un seul.'],
]));

function fractionPoint() {
  const denominator = rnd(3, 12);
  const numerator = rnd(1, denominator);
  const answer = `${numerator}/${denominator}`;
  const adjacent = numerator < denominator ? numerator + 1 : numerator - 2;
  return {
    prompt: `Place <b>${answer}</b> sur la droite.`,
    ticks: denominator, labels: { 0: '0', [denominator]: '1' }, target: numerator,
    answerText: answer, wrongTexts: [numerator - 1, adjacent].map((n) => `${n}/${denominator}`),
    reviewPrompt: 'Quelle fraction de l’unité sépare 0 du point A ?',
    explain: `De 0 à 1, il y a ${denominator} parts égales. Avance de ${numerator} ${numerator === 1 ? 'part' : 'parts'} depuis 0.`,
  };
}

const fractionPractice = withPractice(fractions, 'numberline', { generate: fractionPoint, count: 3 });

const mental = quiz('mental', 'Calculer de tête', 'bolt', samples((i) => {
  const a = 3 + i % 7;
  const b = 4 + Math.floor(i / 3);
  if (i % 3 === 0) {
    const n = 140 + i * 13;
    return numeric(`Calcule de tête : ${n} + 99.`, n + 99, `Ajoute 100 pour obtenir ${n + 100}, puis retire 1 : ${n + 99}.`);
  }
  if (i % 3 === 1) return numeric(`Combien font ${a} × ${b} ?`, a * b,
    `${a} × ${b} = ${a} × ${b - 1} + ${a} = ${a * (b - 1)} + ${a} = ${a * b}.`);
  const n = 310 + i * 19;
  return numeric(`Calcule de tête : ${n} − 101.`, n - 101, `Retire 100 pour obtenir ${n - 100}, puis encore 1 : ${n - 101}.`);
}));

function multiplicationRound(a, b) {
  const ranks = ['Unités', 'Dizaines', 'Centaines'];
  const digits = String(a).split('').reverse().map(Number);
  let carry = 0;
  const steps = digits.map((digit, index) => {
    const total = digit * b + carry;
    const operation = `${digit} × ${b}${carry ? ` + ${carry}` : ''} = ${total}`;
    carry = Math.floor(total / 10);
    const last = index === digits.length - 1;
    const instruction = last ? `écris ${total}` :
      `écris ${total % 10}${carry ? ` et retiens ${carry}` : ''}`;
    return `${ranks[index]} : ${operation}, ${instruction}.`;
  });
  return { a, b, explain: `Calcule de droite à gauche :<br>${steps.join('<br>')}<br>Résultat : <b>${fmt(a * b)}</b>.` };
}

const posed = {
  id: 'operations', title: 'Poser une multiplication', icon: 'pen', topic: 'Multiplication posée', engine: 'posed-mult',
  params: {
    rounds: [
      () => multiplicationRound(rnd(12, 49), rnd(2, 5)),
      () => multiplicationRound(rnd(106, 259), rnd(3, 7)),
      () => multiplicationRound(rnd(121, 802), rnd(4, 9)),
    ],
  },
};

const problems = quiz('problemes', 'Résoudre des problèmes', 'target', samples((i) => {
  const group = 3 + i;
  const size = 4 + i % 6;
  const total = group * size;
  if (i % 3 === 0) return numeric(`${group} boîtes contiennent chacune ${size} crayons. Combien y a-t-il de crayons ?`,
    total, `Il y a ${group} groupes de ${size} : ${group} × ${size} = ${total} crayons.`);
  if (i % 3 === 1) return numeric(`On partage ${total} cartes entre ${group} enfants. Ils en reçoivent autant chacun. Combien par enfant ?`,
    size, `${total} ÷ ${group} = ${size}, car ${group} × ${size} = ${total}.`);
  const away = 5 + i;
  return numeric(`La classe a ${total} feuilles. On lui donne ${size} feuilles, puis elle en utilise ${away}. Combien en reste-t-il ?`,
    total + size - away, `Après le don : ${total} + ${size} = ${total + size}. On retire les feuilles utilisées : ${total + size} − ${away} = ${total + size - away}.`);
}));

const problemSequence = (situation, question, steps, answer, explain) => ({
  title: `${situation} Ordonne les étapes pour répondre : ${question}`,
  steps, explain, review: { kind: 'num', prompt: `${situation} ${question}`, answer, explain },
});

const problemPractice = withPractice(problems, 'order', {
  count: 3,
  sequences: [
    problemSequence('Il y a 3 boîtes de 6 œufs. On en mange 4.', 'Combien d’œufs reste-t-il ?',
      ['Calcule le nombre d’œufs dans les trois boîtes : 3 × 6.', 'Retire les 4 œufs mangés de ce total.', 'Vérifie : le reste et les œufs mangés doivent redonner le total.'],
      14, 'Il y a 18 œufs au départ. 18 − 4 = 14.'),
    problemSequence('Deux classes de 24 élèves vont en sortie. 3 élèves sont absents.', 'Combien d’élèves partent ?',
      ['Calcule le nombre d’élèves des deux classes : 2 × 24.', 'Retire les 3 absents de ce total.', 'Vérifie : les présents et les absents doivent redonner l’effectif des deux classes.'],
      45, '2 × 24 = 48. Puis 48 − 3 = 45.'),
    problemSequence('On partage 20 billes entre 4 enfants à parts égales. Puis Léa reçoit 2 autres billes.', 'Combien de billes a Léa ?',
      ['Calcule combien chacun reçoit au partage : 20 ÷ 4.', 'Ajoute 2 billes à la part de Léa.', 'Vérifie : compare le résultat à la part d’un autre enfant. Il doit y avoir 2 billes d’écart.'],
      7, 'Chaque part vaut 5 billes. Léa reçoit ensuite 2 autres billes : 5 + 2 = 7.'),
    problemSequence('Il y a 4 équipes de 8 personnes. 7 personnes les rejoignent.', 'Combien de personnes y a-t-il en tout ?',
      ['Calcule le nombre de personnes déjà là : 4 × 8.', 'Ajoute les 7 nouvelles personnes à ce total.', 'Vérifie : le résultat doit dépasser de 7 le premier total.'],
      39, '4 × 8 = 32, puis 32 + 7 = 39.'),
    problemSequence('La classe a 5 paquets de 12 feuilles. Il lui faut 70 feuilles.', 'Combien de feuilles manque-t-il ?',
      ['Calcule le nombre de feuilles disponibles : 5 × 12.', 'Calcule l’écart entre le nombre de feuilles disponibles et 70.', 'Vérifie : en ajoutant les feuilles manquantes aux feuilles disponibles, tu dois obtenir 70.'],
      10, 'La classe a 60 feuilles. 70 − 60 = 10.'),
  ],
});

const data = quiz('donnees', 'Lire un tableau ou un graphique', 'chart', samples((i) => {
  const a = 4 + i % 6;
  const b = a + 2 + i % 3;
  const c = 13 - i % 5;
  if (i % 2 === 0) {
    const visual = `<table><caption>Livres prêtés</caption><thead><tr><th>Lundi</th><th>Mardi</th><th>Jeudi</th></tr></thead><tbody><tr><td>${a}</td><td>${b}</td><td>${c}</td></tr></tbody></table>`;
    return numeric('Combien de livres ont été prêtés le lundi et le mardi, en tout ?', a + b,
      `Lis les colonnes lundi et mardi : ${a} + ${b} = ${a + b}.`, { visual });
  }
  const names = ['Chat', 'Chien', 'Lapin'];
  const bars = [a, b, c].map((n, j) => `<text x="0" y="${16 + j * 22}">${names[j]}</text><rect x="57" y="${4 + j * 22}" width="${n * 12}" height="15" fill="#146c94"/><text x="${62 + n * 12}" y="${16 + j * 22}">${n}</text>`).join('');
  const visual = `<svg xmlns="http://www.w3.org/2000/svg" width="260" viewBox="0 0 260 65" role="img" aria-label="Votes : chat ${a}, chien ${b}, lapin ${c}" style="max-width:100%;height:auto">${bars}</svg>`;
  return numeric('Combien de voix de plus le chien a-t-il obtenues que le chat ?', b - a,
    `Le chien a ${b} voix et le chat ${a} : ${b} − ${a} = ${b - a}.`, { visual });
}));

const conversions = [
  ['m', 'cm', 100], ['km', 'm', 1000], ['cm', 'mm', 10],
  ['kg', 'g', 1000], ['L', 'cL', 100], ['L', 'dL', 10],
];
const conversionExplain = (n, big, small, factor) =>
  `1 ${big} = ${fmt(factor)} ${small}, donc ${n} ${big} = ${fmt(n * factor)} ${small}.`;
const conversionQuestion = (n, big, small, factor) => ({
  kind: 'num', prompt: `Complète : ${n} ${big} = … ${small}.`,
  answer: n * factor, explain: conversionExplain(n, big, small, factor),
});

const mesures = quiz('unites', 'Relier les unités de mesure', 'ruler',
  [2, 3, 4].flatMap((n) => conversions.map(([big, small, factor]) => {
    const { prompt, answer, explain } = conversionQuestion(n, big, small, factor);
    return numeric(prompt, answer, explain);
  })));

const measurePractice = withPractice(mesures, 'memory', {
  prompt: 'Retourne les cartes. Associe deux mesures égales.',
  perGame: 3,
  // Use one submultiple per large unit so that a card has exactly one match.
  pairs: [2, 3, 4].flatMap((n) => conversions.filter(([, small]) => small !== 'dL').map(([big, small, factor]) => {
    const a = `${n} ${big}`;
    const b = `${fmt(n * factor)} ${small}`;
    const review = conversionQuestion(n, big, small, factor);
    return { a, b, aText: a, bText: b, explain: review.explain, review };
  })),
});

const monnaie = quiz('monnaie', 'Calculer un prix et sa monnaie', 'basket', samples((i) => {
  const euros = 2 + i % 8;
  const cents = 15 + i * 4;
  const price = `${euros},${cents} €`;
  const whole = (10 - euros - 1);
  const change = 100 - cents;
  return [`Un carnet coûte <b>${price}</b>. Tu donnes 10 €. Quelle monnaie doit-on te rendre ?`,
    [`${whole},${change} €`, `${whole + 1},${change} €`, `${whole},${cents} €`],
    `Ajoute ${change} centimes pour atteindre ${euros + 1} €, puis ${whole} € pour faire 10 €. On te rend ${whole},${change} €. `];
}));

const temps = quiz('durees', 'Calculer une durée', 'clock', samples((i) => {
  const hour = 8 + i % 9;
  const first = 36 + i % 4 * 5;
  const last = 5 + i % 6 * 5;
  return numeric(`De ${hour} h ${first} à ${hour + 1} h ${String(last).padStart(2, '0')}, combien de minutes s’écoulent ?`,
    60 - first + last, `Compte ${60 - first} min jusqu’à ${hour + 1} h, puis ${last} min : ${60 - first + last} min.`);
}));

const figures = sort('figures', 'Reconnaître des figures', 'shapes', 'Associe chaque description à sa figure.',
  ['Carré', 'Rectangle non carré', 'Triangle rectangle'], [
    ['4 côtés de 3 cm et 4 angles droits', 0, 'Un carré a quatre côtés égaux et quatre angles droits. C’est aussi un rectangle ; ici, « rectangle non carré » ne convient pas.'],
    ['3 côtés et 1 angle droit', 2, '« Triangle » donne le nombre de côtés et « rectangle » indique un angle droit.'],
    ...[2, 4, 5, 6, 8].flatMap((n) => [
      [`4 angles droits et 4 côtés de ${n} cm`, 0, 'Quatre côtés égaux et quatre angles droits : c’est un carré.'],
      [`4 angles droits, 2 côtés de ${n} cm et 2 de ${n + 1} cm`, 1, 'Les quatre angles sont droits, mais les côtés n’ont pas tous la même longueur.'],
      [`3 côtés : ${3 * n}, ${4 * n} et ${5 * n} cm ; 1 angle droit`, 2, 'Il y a trois côtés et un angle droit : c’est un triangle rectangle.'],
    ]),
  ], (label) => `Quelle figure peut-on tracer avec ces propriétés ?<br><b>${label}</b>`);

const perimeter = quiz('perimetres', 'Calculer le périmètre d’un rectangle', 'ruler', samples((i) => {
  const a = 3 + i % 6;
  const b = a + 2 + Math.floor(i / 6);
  return numeric(`Un rectangle mesure ${b} cm de long et ${a} cm de large. Quel est son périmètre, en cm ?`,
    2 * (a + b), `On additionne les quatre côtés : ${b} + ${a} + ${b} + ${a} = ${2 * (a + b)} cm.`);
}));

const solids = sort('solides', 'Décrire les solides', 'shapes', 'Quel solide correspond à la carte ?',
  ['Cube', 'Pavé droit non cubique', 'Cylindre', 'Boule'], [
    ['6 faces carrées de même taille', 0, 'Le cube a six faces carrées.'],
    ['Deux bases en forme de disque de même taille et un côté courbe', 2, 'Le cylindre a deux bases planes en forme de disque de même taille.'],
    ['Une surface toute courbe, sans face plane ni sommet', 3, 'La boule a une surface courbe et aucune face plane.'],
    ['Une boîte de céréales rectangulaire', 1, 'La boîte a six faces rectangulaires et ses dimensions diffèrent.'],
    ['Un dé à six faces carrées', 0, 'Un dé dont les six faces sont carrées donne l’idée d’un cube.'],
    ['Une bille', 3, 'Une bille donne l’idée d’une boule.'],
    ['Une boîte de conserve à bases rondes', 2, 'Les deux bases sont des disques et le côté est courbe.'],
    ['Un carton avec six faces rectangulaires dont deux mesurent 3 cm sur 4 cm', 1, 'Les faces sont rectangulaires et au moins deux ne sont pas carrées : ce pavé droit ne peut pas être un cube.'],
    ['Un ballon de basket bien gonflé', 3, 'Sa forme est celle d’une boule.'],
    ['Une pile ronde et plate', 2, 'Même très court, le cylindre a deux bases en forme de disque.'],
    ['Toutes les arêtes mesurent 2 cm et les 6 faces sont carrées', 0, 'Toutes les faces sont des carrés de même taille.'],
    ['6 faces rectangulaires ; 8 sommets ; trois dimensions différentes', 1, 'Un pavé droit peut avoir une longueur, une largeur et une hauteur différentes.'],
    ['Un rondin droit, bien rond en haut et en bas', 2, 'Les deux extrémités rondes et planes sont les bases du cylindre.'],
    ['Une perle ronde sans trou', 3, 'On peut modéliser cette perle par une boule.'],
    ['Une brique de jeu : 4 cm de long, 3 de large, 2 de haut, 6 faces rectangulaires', 1, 'Les six faces sont rectangulaires et les trois dimensions diffèrent.'],
  ], (label) => `Quel solide a ces propriétés ou ressemble à cet objet ?<br><b>${label}</b>`);

export default [
  maths('nombres', 'Nombres entiers et fractions', 'Nombres', 'calculator', [entiers, fractionPractice, mental]),
  maths('calcul', 'Opérations, problèmes et données', 'Calcul et données', 'chart', [posed, problemPractice, data]),
  maths('mesures', 'Mesures, monnaie et durées', 'Mesures', 'ruler', [measurePractice, monnaie, temps]),
  maths('geometrie', 'Figures, périmètres et solides', 'Géométrie', 'shapes', [figures, perimeter, solids]),
];
