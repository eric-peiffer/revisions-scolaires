import { activity, chapter, choice, num, quiz, range, svg, text } from './outils.js';

const SOLIDS = 'Reconnaître les solides';
const SHAPES = 'Reconnaître les figures planes';
const ANGLES = 'Angles droits et tracés';
const MOVE = 'Se repérer et se déplacer';

const SOLID_ART = {
  cube: '<path d="M37 33h43v43H37zM37 33l20-15h43L80 33zM100 18v43L80 76V33z" fill="#c5e0f6" stroke="#264257" stroke-width="2.5"/>',
  'pavé droit': '<path d="M22 37h67v38H22zM22 37l24-17h67L89 37zM113 20v38L89 75V37z" fill="#c5e0f6" stroke="#264257" stroke-width="2.5"/>',
  boule: '<circle cx="66" cy="48" r="32" fill="#c5e0f6" stroke="#264257" stroke-width="2.5"/><path d="M35 48c12 15 50 15 62 0" fill="none" stroke="#264257" stroke-width="2" stroke-dasharray="4 4"/>',
  cône: '<path d="M29 70l36-54 36 54q-36 23-72 0Z" fill="#c5e0f6" stroke="#264257" stroke-width="2.5"/><path d="M29 70q36-22 72 0" fill="none" stroke="#264257" stroke-dasharray="4 4"/>',
  cylindre: '<path d="M28 27v45c0 20 74 20 74 0V27" fill="#c5e0f6" stroke="#264257" stroke-width="2.5"/><ellipse cx="65" cy="27" rx="37" ry="12" fill="#e1edfa" stroke="#264257" stroke-width="2.5"/>',
  pyramide: '<path d="M18 61l43-47 50 59-57 14zM61 14l-7 73" fill="#c5e0f6" stroke="#264257" stroke-width="2.5"/><path d="M18 61l61-13 32 25m-32-25L61 14" stroke="#264257" stroke-dasharray="4 4" fill="none"/>',
};
const SOLID_CLUES = {
  cube: 'Ses six faces sont des carrés de même taille.',
  'pavé droit': 'Il ressemble à une boîte allongée. Toutes ses faces sont des rectangles.',
  boule: 'Elle est ronde de tous les côtés, sans face plate.',
  cône: 'Il a une base ronde et une pointe.',
  cylindre: 'Il a deux bases rondes, plates et de même taille.',
  pyramide: 'Sur ce dessin, sa base est un quadrilatère. Ses faces latérales triangulaires se rejoignent en une pointe.',
};
const solidNames = Object.keys(SOLID_ART);
const solidClue = solid => SOLID_CLUES[solid];
const solidWrong = solid => solidNames.filter(other => other !== solid).slice(0, 3);
const solidAlt = {
  cube: 'Six faces carrées identiques.',
  'pavé droit': 'Six faces rectangulaires ; certaines sont allongées.',
  boule: 'Forme toute ronde, sans face plate.',
  cône: 'Un disque en bas, une pointe en haut.',
  cylindre: 'Deux disques plats de même taille reliés par une surface courbe.',
  pyramide: 'Une base à quatre côtés et quatre triangles jusqu’à la pointe.',
};

const solids = solidNames.map(solid => choice(SOLIDS, 'Quel est ce solide ?', solid, solidWrong(solid),
  solidClue(solid), svg(130, 97, solidAlt[solid], SOLID_ART[solid]))).concat([
  ['dé de jeu', 'cube'], ['carton à chaussures', 'pavé droit'], ['ballon de basket', 'boule'],
  ['cornet de glace vide', 'cône'], ['boîte de conserve', 'cylindre'], ['bloc cubique d’un jeu de construction', 'cube'],
  ['brique de lait en forme de boîte allongée', 'pavé droit'],
  ['balle de tennis', 'boule'], ['chapeau de fête pointu à base ronde', 'cône'],
  ['rouleau de papier essuie-tout plein', 'cylindre'],
].map(([object, solid]) => choice(SOLIDS, `À quel solide ressemble cet objet : ${object} ?`, solid, solidWrong(solid), solidClue(solid))), [
  num(SOLIDS, 'Combien de faces a un cube ?', 6, 'Deux faces opposées, puis quatre faces autour : 6 faces.'),
  num(SOLIDS, 'Combien de sommets a un pavé droit ?', 8, 'Il y a 4 sommets en haut et 4 en bas : 8 sommets.'),
  num(SOLIDS, 'Combien d’arêtes a un cube ?', 12, 'Compte 4 arêtes en haut, 4 en bas et 4 qui les relient : 12.'),
]);

const FIGURES = [
  ['carré', '32,21 90,21 90,79 32,79', 'Quatre côtés égaux et quatre angles droits.'],
  ['rectangle', '14,28 110,28 110,72 14,72', 'Quatre angles droits. Les grands et les petits côtés n’ont pas la même longueur.'],
  ['triangle', '17,76 56,19 104,76', 'Trois côtés et trois sommets.'],
  ['losange', '14,50 61,24 108,50 61,76', 'Quatre côtés égaux, mais aucun angle droit.'],
];

const drawnFigures = FIGURES.flatMap(([name, points, clue], index) => range(4).map(i => {
  const drawing = `<polygon points="${points}" transform="rotate(${i * 13} 61 50)" fill="#bce2be" stroke="#275551" stroke-width="2"/>`;
  return { name, clue, index, visual: svg(124, 101, clue, drawing) };
}));

const figures = drawnFigures.map(({ clue, index, visual }) => {
  const names = ['carré', 'rectangle allongé', 'triangle', 'losange sans angle droit'];
  return choice(SHAPES, 'Quel nom décrit précisément cette figure ?', names[index], names.filter(other => other !== names[index]),
    clue, visual);
}).concat([
  choice(SHAPES, 'Quelle ligne faut-il tracer pour faire un cercle ?', 'Une ligne ronde fermée',
    ['Trois segments', 'Quatre segments'], 'Le cercle n’a pas de côtés droits.'),
  choice(SHAPES, 'Ce triangle a un angle droit. Quel est son nom ?', 'Un triangle rectangle',
    ['Un rectangle', 'Un carré'], 'Il a trois côtés et un angle droit : c’est un triangle rectangle.',
    svg(124, 101, 'Triangle dont le coin du bas à gauche est un angle droit.',
      '<path d="M25 19V79H105Z" fill="#bce2be" stroke="#275551" stroke-width="2"/><path d="M25 66h13v13" fill="none" stroke="#275551" stroke-width="2"/>')),
  choice(SHAPES, 'Quel point est au centre du cercle ?', 'A', ['B', 'C'],
    'Le point A est au milieu du cercle, à la même distance de tous les points du bord.',
    svg(124, 101, 'Cercle avec A au milieu, B sur le cercle et C à l’extérieur.',
      '<circle cx="54" cy="50" r="31" fill="#eef8fd" stroke="#275551" stroke-width="2"/>'
        + '<path d="M54 50h0M85 50h0M107 74h0" stroke="#146c94" stroke-width="5" stroke-linecap="round"/>'
        + text(54, 43, 'A', 12) + text(94, 44, 'B', 12) + text(108, 66, 'C', 12))),
  num(SHAPES, 'Combien de sommets a un triangle ?', 3, 'Un sommet est un coin. Un triangle a trois coins.'),
  num(SHAPES, 'Combien de côtés a un carré ?', 4, 'Un carré a quatre côtés de même longueur.'),
]);

function grid() {
  const marks = range(7).map(i => {
    const position = 12 + i * 25;
    return `<path d="M${position} 12v150M12 ${position}h150" stroke="#9bb3c8"/>`;
  }).join('');
  return '<rect width="175" height="175" fill="#f3f8fc"/>' + marks;
}

const angles = range(18).map(i => {
  const direction = i % 4;
  const right = i % 3 !== 0;
  const offset = right ? 0 : (i % 2 === 0 ? 15 : -15);
  const rotation = direction * 90 + Math.floor(i / 4) * 8;
  const drawing = `<g transform="rotate(${rotation} 70 70)">
    <path d="M119 70H70L${70 + offset} 21" fill="none" stroke="#174975" stroke-width="4" stroke-linecap="round"/>
    <path d="M70 47V70H93Z" fill="#fbdb91" fill-opacity=".72" stroke="#964315" stroke-width="1.5" stroke-dasharray="3 2"/>
    </g>`;
  const visual = svg(140, 140, `Le coin de l’équerre ${right ? 'suit les deux côtés' : 'ne suit qu’un seul côté'}.`, drawing);
  const answer = right ? 'Oui' : 'Non';
  return choice(ANGLES, 'L’angle bleu est-il droit ?', answer, [right ? 'Non' : 'Oui'],
    right ? 'Les deux côtés de l’équerre suivent les deux traits bleus : l’angle est droit.'
      : 'Un côté du coin de l’équerre ne suit pas le trait bleu. L’angle n’est pas droit.', visual);
}).concat(range(16).map(i => {
  const side = i % 4 + 1;
  const centerX = 12 + (i % 3) * 25;
  const reverseY = i === 15;
  const centerY = 12 + (reverseY ? 6 : Math.floor(i / 4)) * 25;
  const end = centerX + side * 25;
  const endY = centerY + (reverseY ? -side : side) * 25;
  const drawing = `<path d="M${end} ${centerY}H${centerX}V${endY}" fill="none" stroke="#174975" stroke-width="4"/>`;
  return num(ANGLES, 'Compte les carreaux sur un côté. Tu peux finir le carré sur ton cahier. Tape seulement la longueur d’un côté.',
    side, `Chaque côté du carré a la même longueur : ${side} ${side === 1 ? 'carreau' : 'carreaux'}.`,
    svg(175, 175, `Quadrillage ; deux côtés voisins du carré suivent des lignes du quadrillage. Chacun s’étend sur ${side} carreaux.`, grid() + drawing),
    'carreaux');
}));

const letters = ['A', 'B', 'C', 'D', 'E', 'F'];
function location(x, y) {
  return `${letters[x]}${y + 1}`;
}

function plan(x, y, targetX, targetY) {
  const xStart = 25 + x * 25;
  const yStart = 25 + y * 25;
  const xEnd = 25 + targetX * 25;
  const yEnd = 25 + targetY * 25;
  const labels = letters.map((letter, i) => text(25 + i * 25, 173, letter, 12) + text(7, 29 + i * 25, i + 1, 10)).join('');
  const pieces = `<circle cx="${xStart}" cy="${yStart}" r="8" fill="#146c94"/>`
    + `<path d="M${xEnd - 7} ${yEnd}l7-7 7 7-7 7z" fill="#a34421"/>`;
  return svg(175, 178, `Quadrillage : départ en ${location(x, y)}, arrivée en ${location(targetX, targetY)}.`, grid() + labels + pieces);
}

const moves = range(24).map(i => {
  const x = 2 + i % 2;
  const y = 2 + Math.floor(i / 2) % 2;
  const horizontal = [1, 2, 1, 2, -1, -2][Math.floor(i / 4)];
  const vertical = [1, -1, 2][i % 3];
  const steps = (dx, dy) => `${(dx > 0 ? '→' : '←').repeat(Math.abs(dx))} ${(dy > 0 ? '↓' : '↑').repeat(Math.abs(dy))}`;
  const right = steps(horizontal, vertical);
  const visual = plan(x, y, x + horizontal, y + vertical);
  const explain = `Fais ${Math.abs(horizontal)} pas à ${horizontal > 0 ? 'droite' : 'gauche'}, puis ${Math.abs(vertical)} ${vertical > 0 ? 'vers le bas' : 'vers le haut'}.`;
  return choice(MOVE, 'Du rond au losange, quel trajet avance d’abord sur la ligne ?', right,
    [steps(-horizontal, vertical), steps(horizontal, -vertical)], explain, visual);
}).concat(range(16).map(i => {
  const x = 1 + i % 4;
  const y = 1 + Math.floor(i / 4);
  const [targetX, targetY] = [x - 1, y + 1];
  return choice(MOVE, 'Quelle est la case du losange ?', location(targetX, targetY),
    [location(x, y), location(targetX, y), location(x, targetY)],
    `Lis la colonne ${letters[targetX]}, puis la ligne ${targetY + 1}.`, plan(x, y, targetX, targetY));
}));

export default chapter('geometrie', 'Solides, figures et déplacements', 'Géométrie', 'ruler', [
  quiz('geometrie-solides', 'Reconnais les solides', 'chapters', SOLIDS, solids),
  quiz('geometrie-figures', 'Observe côtés et sommets', 'ruler', SHAPES, figures),
  quiz('geometrie-angles', 'Utilise le coin de l’équerre', 'ruler', ANGLES, angles),
  quiz('geometrie-deplacements', 'Décode un trajet', 'arrow', MOVE, moves),
  activity('geometrie-tri-figures', 'Range les figures', 'shapes', SHAPES, 'sort', {
    prompt: 'Range les figures en regardant leurs côtés.',
    bins: [{ id: 'trois', label: '3 côtés' }, { id: 'egaux', label: '4 côtés de même longueur' },
      { id: 'differents', label: '4 côtés, des longs et des courts' }],
    items: drawnFigures.map(({ name, index, visual, clue }) => ({
      label: visual, bin: ['egaux', 'differents', 'trois', 'egaux'][index],
      explain: `C’est un ${name}. ${clue}`,
    })),
    perRound: 5,
  }),
]);
