import { activity, chapter, choice, dots, num, quiz, range, svg, text } from './outils.js';

const FACTS = 'Sommes, différences et compléments';
const STRATEGIES = 'Calcul mental';
const TABLES = 'Tables de multiplication';
const ADD = 'Addition posée';
const SUB = 'Soustraction posée';

const facts = range(10, 1).flatMap(a => range(11 - a, a).flatMap(b => {
  const total = a + b;
  return [
    num(FACTS, `Calcule : ${a} + ${b}.`, total, `${a} + ${b} = ${total}.`),
    num(FACTS, `Calcule : ${total} − ${a}.`, b, `Je cherche ce qui complète ${a} : ${a} + ${b} = ${total}.`),
  ];
})).concat([10, 20].flatMap(target => range(11, target - 10).map(n =>
  num(FACTS, `Quel nombre faut-il ajouter à ${n} pour faire ${target} ?`, target - n,
    `${n} + ${target - n} = ${target}.`))), range(9, 1).map(n =>
  num(FACTS, `Quel nombre faut-il ajouter à ${n * 10} pour faire 100 ?`, 100 - n * 10,
    `${n} dizaines et ${10 - n} dizaines font 10 dizaines, donc 100.`)));

const mental = range(18).flatMap(i => {
  const a = 34 + i * 19;
  const b = 11 + i;
  return [
    num(STRATEGIES, `Calcule : ${b} + 9.`, b + 9, `Ajoute 10, puis retire 1 : ${b + 10} − 1 = ${b + 9}.`),
    num(STRATEGIES, `Calcule : ${a} − 19.`, a - 19, `Retire 20, puis rends 1 : ${a - 20} + 1 = ${a - 19}.`),
    num(STRATEGIES, `Quel est le double de ${b} ?`, b * 2, `Le double, c’est ${b} + ${b} = ${b * 2}.`),
    num(STRATEGIES, `Quelle est la moitié de ${b * 2} ?`, b, `Partage en deux parts égales : ${b} + ${b} = ${b * 2}.`),
    num(STRATEGIES, `Calcule : ${a} + 100.`, a + 100, `Ajoute une centaine à ${a} : ${a + 100}.`),
    num(STRATEGIES, `Calcule : ${a} + 21.`, a + 21, `Ajoute 20, puis 1 : ${a} → ${a + 20} → ${a + 21}.`),
    num(STRATEGIES, `Calcule : ${a} − 7.`, a - 7,
      `On peut enlever 5, puis 2 : ${a} → ${a - 5} → ${a - 7}.`),
  ];
});

const tables = [2, 3, 4, 5, 10].flatMap(a => range(11).map(b => {
  const result = a * b;
  const backedByDrawing = b >= 2 && b <= 6;
  const prompt = backedByDrawing ? `Compte ${b} rangées de ${a} jetons : ${b} × ${a}.` : `Calcule : ${b} × ${a}.`;
  const explain = b === 0 ? 'Zéro groupe, cela donne zéro jeton.' :
    `${b} ${b === 1 ? 'groupe' : 'groupes'} de ${a} donnent ${result}.`;
  return num(TABLES, prompt, result, explain, backedByDrawing ? dots(b, a, `${b} rangées de ${a} jetons`) : undefined);
}));

function columns(a, b, operator) {
  const cells = [text(20, 72, operator, 22), '<path d="M14 79h130" stroke="#243344" stroke-width="2"/>'];
  const digitsA = String(a).padStart(3, ' ');
  const digitsB = String(b).padStart(3, ' ');
  for (const i of range(3)) {
    const x = 56 + 34 * i;
    cells.push(text(x, 15, ['C', 'D', 'U'][i]), text(x, 44, digitsA[i], 20),
      text(x, 72, digitsB[i], 20), text(x, 103, '?', 20));
  }
  return svg(156, 110, `${a} ${operator} ${b} : centaines, dizaines et unités alignées`, cells.join(''));
}

const additions = range(24).map(i => {
  const a = 139 + i * 17;
  const b = 8 + i * 6;
  const units = a % 10 + b % 10;
  const tens = Math.floor(a / 10) % 10 + Math.floor(b / 10) % 10 + Math.floor(units / 10);
  const exchange = units >= 10 ? ' Échange 10 unités contre 1 dizaine.' : '';
  const nextExchange = tens >= 10 ? ' Échange aussi 10 dizaines contre 1 centaine.' : '';
  return num(ADD, `Entraîne-toi à poser ${a} + ${b} sur ton cahier. Tape seulement le résultat.`, a + b,
    `Aligne les chiffres. Commence par les unités : ${a % 10} + ${b % 10} = ${units}.${exchange}${nextExchange} Résultat : ${a + b}.`,
    columns(a, b, '+'));
});

const subtractions = range(24).map(i => {
  const a = 210 + i * 23;
  const b = 7 + i * 7;
  const unitsA = a % 10;
  const unitsB = b % 10;
  const tensA = Math.floor(a / 10) % 10;
  const tensB = Math.floor(b / 10) % 10;
  const borrowUnit = unitsA < unitsB;
  const availableTens = tensA - Number(borrowUnit);
  const exchanges = [];
  if (availableTens < tensB) exchanges.push('Échange 1 centaine contre 10 dizaines.');
  if (borrowUnit) exchanges.push('Échange 1 dizaine contre 10 unités.');
  const unitsStep = `Dans la colonne des unités : ${unitsA + (borrowUnit ? 10 : 0)} − ${unitsB} = ${(a - b) % 10}.`;
  return num(SUB, `Entraîne-toi à poser ${a} − ${b} sur ton cahier. Tape seulement le résultat.`, a - b,
    [...exchanges, unitsStep, `Tu peux vérifier : ${a - b} + ${b} = ${a}.`].join(' '),
    columns(a, b, '−'));
});

const inverse = range(16).map(i => {
  const a = 24 + i * 6;
  const b = 12 + i;
  return choice(STRATEGIES, `On sait que ${a} + ${b} = ${a + b}. Quel calcul donne ${a} ?`, `${a + b} − ${b}`,
    [`${a + b} − ${a}`, `${a + b} + ${b}`],
    `On retire la partie ${b} du total ${a + b}. Il reste l’autre partie : ${a}.`);
});

const totals = [10, 20, 30];
const sums = totals.flatMap((total, binIndex) => [2, 4, 5, 7, 9].map((a, i) => {
  const b = total - a;
  const isAddition = (binIndex + i) % 2 === 0;
  const operation = isAddition ? `${a} + ${b}` : `${total + a} − ${a}`;
  const explain = isAddition ? `${a} + ${b} = ${total}.`
    : `En retirant les ${a} unités de ${total + a}, il reste ${total}.`;
  return {
    label: operation, bin: `total-${total}`, explain,
    review: num(FACTS, `Quel est le résultat de ${operation} ?`, total, explain),
  };
}));

export default chapter('calcul', 'Les calculs et les opérations', 'Calcul', 'calculator', [
  quiz('calcul-faits', 'Retrouve les petits résultats', 'calculator', FACTS, facts),
  quiz('calcul-mental', 'Calcule de tête', 'calculator', STRATEGIES, mental.concat(inverse)),
  quiz('calcul-tables', 'Entraîne-toi aux tables', 'calculator', TABLES, tables),
  quiz('calcul-addition', 'Pose une addition sur ton cahier', 'calculator', ADD, additions),
  quiz('calcul-soustraction', 'Pose une soustraction sur ton cahier', 'calculator', SUB, subtractions),
  activity('calcul-boites', 'Range les calculs', 'calculator', FACTS, 'sort', {
    prompt: 'Range chaque calcul sous son résultat.',
    bins: totals.map(total => ({ id: `total-${total}`, label: String(total) })),
    items: sums, perRound: 5,
  }),
]);
