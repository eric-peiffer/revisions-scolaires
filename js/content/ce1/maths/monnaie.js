import { activity, chapter, choice, num, quiz, range, svg, text } from './outils.js';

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

function spokenAmount(totalCents) {
  const euros = Math.floor(totalCents / 100);
  const cents = totalCents % 100;
  const centimes = `${cents} ${cents === 1 ? 'centime' : 'centimes'}`;
  if (!euros) return centimes;
  const whole = `${euros} ${euros === 1 ? 'euro' : 'euros'}`;
  return cents ? `${whole} et ${centimes}` : whole;
}

const euroSets = [[1], [2], [2, 1], [2, 2], [5], [5, 1], [5, 2], [5, 2, 1], [5, 2, 2], [10]];
const centSets = [[5], [10, 2], [20, 1], [20, 5], [50, 2], [50, 10], [50, 20], [50, 50, 5]];
const sum = values => values.reduce((total, value) => total + value, 0);

const count = range(24).map(i => {
  const euros = euroSets[i % euroSets.length];
  const cents = centSets[Math.floor(i / euroSets.length) * 2 + i % 2 + 1];
  const whole = sum(euros) + Math.floor(sum(cents) / 100);
  const rest = sum(cents) % 100;
  const show = (a, b) => `${a} € et ${b} c`;
  return choice(COUNT, 'Combien y a-t-il dans le porte-monnaie ?', show(whole, rest),
    [show(euros.length === whole ? whole + 1 : euros.length, rest), show(whole, cents.length)],
    `Additionne la valeur des pièces et des billets, pas leur nombre : ${euros.join(' + ')} en euros et ${cents.join(' + ')} en centimes. Tu trouves ${show(whole, rest)}.`,
    wallet(euros, cents));
}).concat(range(16).map(i => {
  const euros = euroSets[i % euroSets.length];
  const cents = [[50, 50], [50, 50, 5], [50, 20, 20, 10, 2], [50, 20, 20, 20, 5]][i % 4];
  const total = sum(euros) + 1;
  const remainder = sum(cents) - 100;
  return choice(COUNT, 'Échange les centimes par lots de 100. Quelle somme obtiens-tu ?',
    `${total} € et ${remainder} c`, [`${total - 1} € et ${remainder} c`, `${total + 1} € et ${remainder} c`],
    `${cents.join(' + ')} = ${sum(cents)} centimes. Échange 100 c contre 1 €. Il reste ${remainder} c ; cela fait ${total} € et ${remainder} c.`,
    wallet(euros, cents));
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
  return choice(WRITE, `Lis le prix affiché. Combien d’euros et de centimes ? <span data-no-read>${price(euros, cents)}</span>`,
    `${euros} € et ${cents} c`,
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
  const cost = costs * 100 + 10 + i % 5 * 5;
  const paid = costs * 100 + [50, 100, 105][i % 3];
  const changeCents = paid - cost;
  const toNextEuro = 100 - cost % 100;
  const afterEuro = paid % 100;
  const method = paid < costs * 100 + 100 ? `Les euros sont les mêmes : ${paid % 100} − ${cost % 100} = ${changeCents}.`
    : `Il faut ${toNextEuro} c pour arriver à ${costs + 1} €. Puis ajoute ${afterEuro} c : ${toNextEuro} + ${afterEuro} = ${changeCents}.`;
  return num(SHOP, `Une carte coûte ${spokenAmount(cost)}. Tu donnes ${spokenAmount(paid)}. Combien de centimes te rend-on ?`,
    changeCents, `Pour passer de ${spokenAmount(cost)} à ${spokenAmount(paid)}, ajoute ${changeCents} centimes. ${method}`,
    undefined, 'c');
});

const checkout = range(15, 4).map(total => {
  const bills = Math.floor((total - 2) / 5);
  const paid = bills * 5 + 2;
  const remaining = total - paid;
  const toStart = bills === 0 ? 'une pièce de 2 €'
    : `${bills === 1 ? 'un billet' : `${bills} billets`} de 5 € et une pièce de 2 €`;
  return {
    prompt: `Paie ${total} euros pile.`,
    total, unit: 'euros', singular: 'euro',
    rows: [{ label: 'Pièces de 1 €', value: 1 }, { label: 'Pièces de 2 €', value: 2, token: '◉' },
      { label: 'Billets de 5 €', value: 5, token: '▰' }],
    review: {
      prompt: `Tu dois payer ${total} €. Tu poses ${toStart}. Combien de pièces de 1 € faut-il ajouter ?`,
      answer: remaining,
      explain: `Un paiement possible commence avec ${toStart} : ${paid} €. Il faut encore ${total} − ${paid} = ${remaining} €${remaining === 0
        ? ' : rien à ajouter.' : `, soit ${remaining} ${remaining === 1 ? 'pièce' : 'pièces'} de 1 €.`}`,
    },
  };
});

export default chapter('monnaie', 'Les euros et les centimes', 'Monnaie', 'calculator', [
  quiz('monnaie-compter', 'Compte pièces et billets', 'calculator', COUNT, count),
  quiz('monnaie-lire', 'Lis et écris les prix', 'book', WRITE, write),
  quiz('monnaie-rendu', 'Paie et calcule le rendu', 'calculator', SHOP, shop),
  activity('monnaie-caisse', 'Joue à la caisse', 'calculator', SHOP, 'build-amount', {
    rounds: checkout, count: 4,
  }),
]);
