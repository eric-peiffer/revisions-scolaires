// Mathématiques – Chapitre 8 : proportionnalité (reconnaître, linéarité, retour à l'unité,
// coefficient, échelles) et pourcentages. No « produit en croix » (not in the 6e programme).
import { rnd, pick, fmt, clean, shuffle, mcqOf, num, prenom } from './outils.js';

const T_REC = 'Reconnaître une situation de proportionnalité';
const T_TAB = 'Compléter un tableau de proportionnalité';
const T_PB = 'Problèmes de proportionnalité et échelles';
const T_PCT = 'Pourcentages';

const tableHTML = (r1, r2, h1, h2) => `<table class="ptable"><tr><th>${h1}</th>${r1.map((x) => `<td>${x}</td>`).join('')}</tr><tr><th>${h2}</th>${r2.map((x) => `<td>${x}</td>`).join('')}</tr></table>`;
const ITEMS = [['Nombre de stylos', 'Prix (€)'], ['Nombre d\'œufs', 'Masse de farine (g)'], ['Nombre de tickets', 'Prix (€)'], ['Durée (h)', 'Distance (km)']];

/* ---------- reconnaître ---------- */
export function genRecon() {
  if (Math.random() < 0.45) return pick(RECON_BANK);
  const k = pick([2, 3, 4, 5, 1.5, 2.5, 0.5]);
  const xs = shuffle([1, 2, 3, 4, 5, 6, 8, 10]).slice(0, 3).sort((a, b) => a - b);
  const ys = xs.map((x) => clean(k * x));
  const prop = Math.random() < 0.5;
  if (!prop) { const i = rnd(1, 2); ys[i] = clean(ys[i] + pick([1, -1, 2])); }
  const [h1, h2] = pick(ITEMS);
  const expected = xs.map((x) => clean(k * x));
  return mcqOf(T_REC, 'Ce tableau est-il un tableau de proportionnalité ?', prop ? 'Oui' : 'Non', [prop ? 'Non' : 'Oui'],
    `Dans la première colonne, ${fmt(ys[0])} ÷ ${xs[0]} = ${fmt(k)}. En multipliant tous les nombres du haut par ${fmt(k)}, on obtient ${expected.map(fmt).join(' ; ')}. ${prop ? "On retrouve bien toute la ligne du bas : <b>c'est proportionnel</b>." : "On ne retrouve pas toute la ligne du bas : <b>ce n'est pas proportionnel</b>."}`,
    { visual: tableHTML(xs, ys.map(fmt), h1, h2) });
}
const RECON_BANK = [
  ['Le prix payé et le nombre de baguettes achetées (même prix pour chaque baguette).', 'Proportionnel', 'Si on achète 2 fois plus de baguettes, on paie 2 fois plus : c\'est <b>proportionnel</b>.'],
  ['La taille d\'un enfant et son âge.', 'Pas proportionnel', 'À 10 ans on ne mesure pas 2 fois plus qu\'à 5 ans : la taille n\'est <b>pas proportionnelle</b> à l\'âge.'],
  ['Le périmètre d\'un carré et la longueur de son côté.', 'Proportionnel', 'Périmètre = 4 × côté : le périmètre est <b>proportionnel</b> au côté (coefficient 4).'],
  ['L\'aire d\'un carré et la longueur de son côté.', 'Pas proportionnel', 'Côté 1 cm → 1 cm², côté 2 cm → 4 cm² (et pas 2) : l\'aire n\'est <b>pas proportionnelle</b> au côté.'],
  ['La quantité d\'essence et le prix payé à la pompe.', 'Proportionnel', 'Chaque litre coûte le même prix : le prix est <b>proportionnel</b> au nombre de litres.'],
  ['La longueur d\'un cercle et son diamètre.', 'Proportionnel', 'Longueur = π × diamètre : <b>proportionnel</b> (coefficient π ≈ 3,14).'],
  ['La masse d\'une personne et son âge.', 'Pas proportionnel', 'La masse ne double pas quand l\'âge double : <b>pas proportionnel</b>.'],
  ['Le prix d\'un taxi qui compte 3 € de prise en charge plus 2 € par km, et la distance.', 'Pas proportionnel', '1 km → 5 €, 2 km → 7 € (et pas 10 €) : à cause de la prise en charge, ce n\'est <b>pas proportionnel</b>.'],
  ['La quantité de farine et le nombre de crêpes (même recette).', 'Proportionnel', 'Pour 2 fois plus de crêpes, il faut 2 fois plus de farine : <b>proportionnel</b>.'],
  ['Le nombre de buts marqués et la durée du match.', 'Pas proportionnel', 'Aucune règle fixe : un match deux fois plus long n\'a pas forcément deux fois plus de buts. <b>Pas proportionnel</b>.'],
].map(([prompt, r, e]) => ({ kind: 'mcq', topic: T_REC, prompt: `Proportionnel ou pas ? ${prompt}`, choices: [r, r === 'Proportionnel' ? 'Pas proportionnel' : 'Proportionnel'], answer: 0, explain: e }));

const PRICE_OFFERS = {
  prompt: 'Marché de la classe : range les tarifs. Pour être proportionnel, le prix par article doit rester le même, quelle que soit la quantité achetée.',
  bins: [
    { id: 'constant', label: 'Proportionnel : même prix par article' },
    { id: 'variable', label: 'Non proportionnel : le prix par article change' },
  ],
  items: [
    { label: 'Badges : 2 pour 3 €, 4 pour 6 €, 6 pour 9 €', bin: 'constant', explain: 'Le prix est toujours de 1,50 € par badge.' },
    { label: 'Cahiers : 2 pour 5 €, 3 pour 7,50 €, 5 pour 12,50 €', bin: 'constant', explain: 'Chaque prix est égal au nombre de cahiers multiplié par 2,50 €.' },
    { label: 'Cartes : 3 pour 2,40 €, 5 pour 4 €, 8 pour 6,40 €', bin: 'constant', explain: '8 = 3 + 5 et 6,40 € = 2,40 € + 4 €. On vérifie aussi le coefficient : chaque carte coûte 0,80 € dans les trois lots.' },
    { label: 'Affiches : 2 pour 5 €, 4 pour 10 €, 6 pour 14 €', bin: 'variable', explain: 'Les deux premiers lots suivent le même tarif, mais 6 affiches devraient alors coûter 3 × 5 € = 15 €.' },
    { label: 'Autocollants : 1 pour 2 €, 2 pour 3 €, 4 pour 5 €', bin: 'variable', explain: 'Doubler le nombre d’autocollants de 1 à 2 ne double pas le prix : 3 € au lieu de 4 €.' },
    { label: 'Porte-clés : 2 pour 8 €, 3 pour 11 €, 4 pour 14 €', bin: 'variable', explain: 'Le prix augmente toujours de 3 € quand on ajoute un porte-clé, mais il ne double pas quand on passe de 2 à 4 : 14 € au lieu de 16 €.' },
  ],
};

/* ---------- compléter un tableau ---------- */
export function genTableau() {
  const kind = pick(['coef', 'add', 'mult', 'unit']);
  const [h1, h2] = pick(ITEMS);
  const k = pick([2, 3, 4, 5, 6, 1.5, 2.5, 0.8, 1.2]);
  if (kind === 'coef') {
    const xs = shuffle([2, 3, 4, 5, 6, 7, 9, 10]).slice(0, 3).sort((a, b) => a - b);
    return num(T_TAB, 'Complète le tableau de proportionnalité : quel nombre remplace « ? »', k * xs[2],
      `Le coefficient de proportionnalité est ${fmt(clean(k * xs[0]))} ÷ ${xs[0]} = <b>${fmt(k)}</b> : on multiplie chaque nombre du haut par ${fmt(k)}. ${xs[2]} × ${fmt(k)} = <b>${fmt(clean(k * xs[2]))}</b>.`,
      { visual: tableHTML(xs, [fmt(clean(k * xs[0])), fmt(clean(k * xs[1])), '?'], h1, h2) });
  }
  if (kind === 'add') {
    const a = rnd(2, 6), b = rnd(2, 6);
    return num(T_TAB, 'Complète le tableau de proportionnalité : quel nombre remplace « ? »', k * (a + b),
      `Linéarité : ${a + b} = ${a} + ${b}, donc on additionne les nombres du bas : ${fmt(clean(k * a))} + ${fmt(clean(k * b))} = <b>${fmt(clean(k * (a + b)))}</b>.`,
      { visual: tableHTML([a, b, a + b], [fmt(clean(k * a)), fmt(clean(k * b)), '?'], h1, h2) });
  }
  if (kind === 'mult') {
    const a = rnd(2, 6), m = rnd(2, 5);
    return num(T_TAB, 'Complète le tableau de proportionnalité : quel nombre remplace « ? »', k * a * m,
      `Linéarité : ${a * m} = ${m} × ${a}, donc le nombre du bas est aussi multiplié par ${m} : ${m} × ${fmt(clean(k * a))} = <b>${fmt(clean(k * a * m))}</b>.`,
      { visual: tableHTML([a, a * m], [fmt(clean(k * a)), '?'], h1, h2) });
  }
  const n = rnd(3, 8), p = pick([0.5, 1.2, 1.5, 2, 2.5, 3, 4]);
  const m = pick([2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].filter((quantity) => quantity !== n));
  return num(T_TAB, `${n} cahiers identiques coûtent ${fmt(clean(n * p))} €. Combien coûtent ${m} de ces cahiers ?`, p * m,
    `<b>Retour à l'unité</b> : 1 cahier coûte ${fmt(clean(n * p))} ÷ ${n} = ${fmt(p)} €. Donc ${m} coûtent ${m} × ${fmt(p)} = <b>${fmt(clean(p * m))} €</b>.`, { unit: '€' });
}

/* ---------- problèmes, échelles ---------- */
export function genProbProp() {
  const kind = pick(['recette', 'vitesse', 'echelle', 'echelle', 'echelleInv', 'echelleGraphique']);
  if (kind === 'recette') {
    const base = pick([2, 4, 6]), mult = pick([2, 3, 0.5, 1.5]), f = rnd(1, 6) * 100;
    const pers = base * mult, ans = f * mult;
    return num(T_PB, `Pour ${base} personnes, une recette demande <b>${f} g</b> de farine. Combien en faut-il pour <b>${pers} personnes</b> ?`, ans,
      `${pers} personnes, c'est ${fmt(mult)} fois ${base} personnes : il faut ${mult === 0.5 ? 'la moitié de la farine' : `${fmt(mult)} fois plus de farine`} : ${fmt(mult)} × ${f} = <b>${fmt(clean(ans))} g</b>.`, { unit: 'g' });
  }
  if (kind === 'vitesse') {
    const v = pick([4, 12, 15, 20, 60, 80, 90]), h = pick([2, 3, 0.5, 1.5]);
    return num(T_PB, `${prenom()} roule à vitesse constante : <b>${v} km en 1 h</b>. Quelle distance parcourt-on en <b>${fmt(h)} h</b> ?`, v * h,
      `À vitesse constante, la distance est proportionnelle à la durée : ${fmt(h)} × ${v} = <b>${fmt(clean(v * h))} km</b>.${h === 0.5 ? ' (En une demi-heure, on fait la moitié du chemin d\'une heure.)' : ''}`, { unit: 'km' });
  }
  if (kind === 'echelle') {
    const e = pick([100, 1000, 10000, 100000]), c = rnd(2, 12);
    const real = c * e;
    const [val, u] = real >= 100000 ? [real / 100000, 'km'] : real >= 100 ? [real / 100, 'm'] : [real, 'cm'];
    return num(T_PB, `Sur un plan à l'échelle <b>1/${fmt(e)}</b>, deux points sont à <b>${c} cm</b>. Quelle est la distance réelle, en <b>${u}</b> ?`, val,
      `Échelle 1/${fmt(e)} : 1 cm sur le plan représente ${fmt(e)} cm en vrai. ${c} cm → ${c} × ${fmt(e)} = ${fmt(real)} cm = <b>${fmt(clean(val))} ${u}</b>.`, { unit: u });
  }
  if (kind === 'echelleGraphique') {
    const km = pick([1, 2, 5, 10]), steps = rnd(2, 5);
    const visual = `<svg class="fig" viewBox="0 0 280 100" role="img" aria-label="L’échelle indique ${km} km par segment. A et B sont séparés par ${steps} segments de même longueur.">
      <path d="M32 30 H72 M32 24 V36 M72 24 V36 M32 65 H${32 + steps * 40}" fill="none" stroke="#636e72" stroke-width="2"/>
      ${Array.from({ length: steps + 1 }, (_, i) => `<circle cx="${32 + i * 40}" cy="65" r="3" fill="#0984e3"/>`).join('')}
      <g fill="#2d3436" font-size="13"><text x="29" y="18">0</text><text x="69" y="18">${km} km</text><text x="28" y="86">A</text><text x="${28 + steps * 40}" y="86">B</text></g>
    </svg>`;
    return num(T_PB, "Sur ce plan, quelle distance réelle sépare A et B en kilomètres ? Utilise l'échelle dessinée.", km * steps,
      `Chaque intervalle représente ${km} km. De A à B, il y a ${steps} intervalles, donc ${steps} × ${km} = <b>${km * steps} km</b>.`, { unit: 'km', visual });
  }
  const e = pick([100, 1000]), realM = rnd(2, 30) * (e === 100 ? 1 : 10);
  const cm = clean((realM * 100) / e);
  return num(T_PB, `Sur un plan à l'échelle <b>1/${fmt(e)}</b>, quelle longueur (en cm) représente une distance réelle de <b>${realM} m</b> ?`, cm,
    `${realM} m = ${fmt(realM * 100)} cm. Sur le plan, tout est ${fmt(e)} fois plus petit : ${fmt(realM * 100)} ÷ ${fmt(e)} = <b>${fmt(cm)} cm</b>.`, { unit: 'cm' });
}

/* ---------- pourcentages ---------- */
export function genPct() {
  const kind = pick(['easy', 'easy', 'calc', 'calc', 'solde', 'part', 'meaning']);
  if (kind === 'easy') {
    const [p, f, e] = pick([[50, 2, 'la moitié'], [25, 4, 'le quart'], [10, 10, 'le dixième'], [75, 4 / 3, 'les trois quarts'], [100, 1, 'le tout']]);
    const Q = (p === 75 ? 4 : f) * rnd(2, 30);
    return num(T_PCT, `Calcule <b>${p} %</b> de <b>${Q}</b>.`, (Q * p) / 100,
      `${p} %, c'est ${e} : ${p} % de ${Q} = <b>${fmt(clean((Q * p) / 100))}</b>.`);
  }
  if (kind === 'calc') {
    const p = pick([5, 15, 20, 30, 40, 60]), Q = rnd(1, 30) * 20;
    return num(T_PCT, `Calcule <b>${p} %</b> de <b>${Q} €</b>.`, (Q * p) / 100,
      `${p} % de ${Q}, c'est ${p} pour 100 : ${fmt(clean(Q / 100))} × ${p} = <b>${fmt(clean((Q * p) / 100))} €</b>. Astuce : 10 % de ${Q} = ${fmt(clean(Q / 10))}${p % 10 === 0 ? `, donc ${p} % de ${Q} = ${p / 10} × ${fmt(clean(Q / 10))} = ${fmt(clean((Q * p) / 100))}` : ''}.`, { unit: '€' });
  }
  if (kind === 'solde') {
    const p = pick([10, 20, 25, 50]), Q = rnd(2, 20) * 20;
    const r = Q - (Q * p) / 100;
    return num(T_PCT, `Un jeu coûte <b>${Q} €</b>. Il est soldé à <b>−${p} %</b>. Quel est son nouveau prix ?`, r,
      `La réduction vaut ${p} % de ${Q} = ${fmt(clean((Q * p) / 100))} €. Nouveau prix : ${Q} − ${fmt(clean((Q * p) / 100))} = <b>${fmt(clean(r))} €</b>.`, { unit: '€' });
  }
  if (kind === 'part') {
    const total = pick([20, 25, 50]), part = rnd(1, total - 1);
    return num(T_PCT, `Dans une classe de <b>${total}</b> élèves, <b>${part}</b> font du sport en club. Quel pourcentage cela représente-t-il ?`, (part * 100) / total,
      `On cherche combien cela ferait sur 100 élèves : 100 = ${total} × ${100 / total}, donc ${part} × ${100 / total} = <b>${fmt(clean((part * 100) / total))} %</b>.`, { unit: '%' });
  }
  return pick([
    { kind: 'mcq', topic: T_PCT, prompt: '« 30 % des élèves » veut dire…', choices: ['30 élèves sur 100', '30 élèves en tout', '3 élèves sur 10 000', 'un tiers des élèves'], answer: 0, explain: 'Un pourcentage, c\'est une proportion <b>sur 100</b> : 30 % = 30 sur 100 = 30/100.' },
    { kind: 'mcq', topic: T_PCT, prompt: '100 % d\'une quantité, c\'est…', choices: ['la quantité entière', 'la moitié', 'rien du tout', 'le double'], answer: 0, explain: '100 % = 100/100 = 1 : c\'est <b>la totalité</b>.' },
    { kind: 'mcq', topic: T_PCT, prompt: '50 % est égal à…', choices: ['1/2', '1/5', '5/10 000', '1/50'], answer: 0, explain: '50 % = 50/100 = <b>1/2</b> : la moitié.' },
    { kind: 'mcq', topic: T_PCT, prompt: '25 % est égal à…', choices: ['1/4', '1/25', '2/5', '1/2'], answer: 0, explain: '25 % = 25/100 = <b>1/4</b> : le quart.' },
  ]);
}

export default {
  id: 'maths-ch8',
  subject: 'maths',
  title: 'Chapitre 8 – Proportionnalité et pourcentages',
  short: 'Ch. 8',
  lessons: [
    { id: 'm8-reconnaitre', title: 'Proportionnel ou pas ?', icon: 'question', engine: 'mix', topic: T_REC,
      params: { parts: [
        { engine: 'sort', params: PRICE_OFFERS },
        { engine: 'quiz', params: { generate: genRecon, count: 2 } },
      ] } },
    { id: 'm8-tableau', title: 'Compléter un tableau', icon: 'clipboard', engine: 'quiz', topic: T_TAB, params: { generate: genTableau, count: 8 } },
    { id: 'm8-problemes', title: 'Problèmes et échelles', icon: 'map', engine: 'quiz', topic: T_PB, params: { generate: genProbProp, count: 7 } },
    { id: 'm8-pourcentages', title: 'Pourcentages', icon: 'calculator', engine: 'quiz', topic: T_PCT, params: { generate: genPct, count: 8 } },
    { id: 'm8-boss', title: 'Défi du chapitre', icon: 'trophy', engine: 'mix', topic: 'Proportionnalité et pourcentages (révision du chapitre 8)', boss: true,
      params: { parts: [
        { engine: 'quiz', params: { generate: genRecon, count: 3 } },
        { engine: 'quiz', params: { generate: () => pick([genTableau, genProbProp, genPct])(), count: 6 } },
      ] } },
  ],
};
