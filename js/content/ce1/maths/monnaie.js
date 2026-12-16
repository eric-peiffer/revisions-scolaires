import { chapter, choice, num, quiz, range, svg, text } from './outils.js';

const COUNT = 'Compter des euros et des centimes';
const WRITE = 'Écrire un prix';
const SHOP = 'Payer et rendre la monnaie';

function wallet(euros, cents) {
  const values = [...euros.map(value => [value, '€']), ...cents.map(value => [value, 'c'])];
  const drawings = values.map(([value, unit], i) => {
    const x = 28 + i * 53;
    const isNote = unit === '€' && value >= 5;
    const color = unit === 'c' ? '#ffd59a' : '#f6e8aa';
    const shape = isNote
      ? `<rect x="${x - 24}" y="14" width="48" height="28" rx="3" fill="#b9e2c9" stroke="#406e55"/>`
      : `<circle cx="${x}" cy="28" r="20" fill="${color}" stroke="#85603c" stroke-width="2"/>`;
    return shape + text(x, 33, `${value} ${unit}`, 13);
  }).join('');
  const label = values.map(([value, unit]) => `${value} ${unit === '€' ? 'euros' : 'centimes'}`).join(', ');
  return svg(56 + (values.length - 1) * 53, 56, label, drawings);
}

const price = (euros, cents) => `${euros},${String(cents).padStart(2, '0')} €`;
const euroSets = [[1], [2], [2, 1], [2, 2], [5], [5, 1], [5, 2], [5, 2, 1], [5, 2, 2], [10]];
const centSets = [[5], [10, 2], [20, 1], [20, 5], [50, 2], [50, 10], [50, 20], [50, 50, 5]];
const sum = values => values.reduce((total, value) => total + value, 0);

const count = range(24).map(i => {
  const euros = euroSets[i % euroSets.length];
  const cents = centSets[Math.floor(i / euroSets.length) * 2 + i % 2 + 1];
  const whole = sum(euros) + Math.floor(sum(cents) / 100);
  const rest = sum(cents) % 100;
  const show = (a, b) => `${a} € et ${b} c`;
  const explain = sum(cents) >= 100 ? 'Échange 100 c contre 1 €.' : 'Compte les euros, puis les centimes.';
  return choice(COUNT, 'Combien y a-t-il dans le porte-monnaie ?', show(whole, rest),
    [show(whole + 1, rest), show(whole, rest + 1)],
    `${explain} Tu trouves ${show(whole, rest)}.`, wallet(euros, cents));
}).concat(range(16).map(i => {
  const euros = euroSets[i % euroSets.length];
  const cents = centSets[7].concat(i < 10 ? [] : [10]);
  const total = sum(euros) + 1;
  const remainder = sum(cents) - 100;
  return choice(COUNT, 'Échange les centimes par lots de 100. Quelle somme obtiens-tu ?',
    `${total} € et ${remainder} c`, [`${total - 1} € et ${remainder} c`, `${total} € et ${remainder + 5} c`],
    `50 c + 50 c = 1 €. Il reste ${remainder} c ; cela fait ${total} € et ${remainder} c.`, wallet(euros, cents));
}));

const write = range(24).map(i => {
  const euros = 2 + i;
  const cents = [5, 9, 0, 20, 45, 70][i % 6];
  if (i % 2 === 0) {
    const otherCents = cents === 0 ? 10 : 50;
    return choice(WRITE, `Écris ${euros} € et ${cents} c avec une virgule.`, price(euros, cents),
      [price(euros, otherCents), price(euros + 1, cents)],
      `Les euros vont avant la virgule. Après, écris les centimes avec deux chiffres : ${price(euros, cents)}.`);
  }
  return choice(WRITE, `Lis le prix : ${price(euros, cents)}.`, `${euros} € et ${cents} c`,
    [`${euros + 1} € et ${cents} c`, `${euros} € et ${cents - 2} c`],
    `Avant la virgule : ${euros} €. Après : ${cents} c.`);
});

const shop = range(24).map(i => {
  const gives = 10 + Math.floor(i / 6) * 10;
  const costs = [3, 5, 6, 8, 9, 2][i % 6] + Math.floor(i / 6) * 5;
  const change = gives - costs;
  if (i % 2 === 0) {
    return num(SHOP, `Tu paies un livre à ${costs} € avec ${gives} €. Combien te rend-on ?`,
      change, `De ${costs} € à ${gives} €, il manque ${change} €.`, undefined, '€');
  }
  const paidCents = [50, 100, 100][i % 3];
  const dueCents = 10 + i % 5 * 5;
  return num(SHOP, `Une carte coûte ${costs} € et ${dueCents} c. Tu donnes ${costs} € et ${paidCents} c. Quel est le rendu en centimes ?`,
    paidCents - dueCents, `Les euros sont déjà payés. On rend ${paidCents} − ${dueCents} = ${paidCents - dueCents} c.`,
    undefined, 'c');
});

export default chapter('monnaie', 'Les euros et les centimes', 'Monnaie', 'calculator', [
  quiz('monnaie-compter', 'Compte pièces et billets', 'calculator', COUNT, count),
  quiz('monnaie-lire', 'Lis et écris les prix', 'book', WRITE, write),
  quiz('monnaie-rendu', 'Paie et calcule le rendu', 'calculator', SHOP, shop),
]);
