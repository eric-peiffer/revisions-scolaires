// Mathématiques – Chapitre 9 : organisation et gestion de données (tableaux, diagrammes en barres,
// graphiques), probabilités (équiprobabilité, nombre entre 0 et 1), initiation à la pensée
// informatique (programme par blocs : séquences, répétitions). All generated.
import { rnd, pick, shuffle, mcqOf, num, frt, pgcd } from './outils.js';

const T_DON = 'Lire des tableaux et des graphiques';
const T_PRO = 'Probabilités';
const T_ALG = 'Programmer un robot';
const T_ENQUETE = 'Mener une enquête : collecter, trier et filtrer';

function genEnquete() {
  const rows = shuffle([
    ['Lun.', 'à pied', rnd(1, 9)], ['Lun.', 'à vélo', rnd(1, 9)],
    ['Mar.', 'à pied', rnd(1, 9)], ['Mar.', 'à vélo', rnd(1, 9)],
  ]);
  const table = `<table class="ptable"><tr><th>Jour</th><th>Trajet</th><th>Effectif</th></tr>${rows.map((row) =>
    `<tr>${row.map((cell) => `<td>${cell}</td>`).join('')}</tr>`).join('')}</table>`;
  const mode = pick(['à pied', 'à vélo']);
  const day = pick(['Lun.', 'Mar.']);
  const kind = pick(['collecte', 'filtre', 'total', 'tri']);
  if (kind === 'collecte') {
    return mcqOf(T_ENQUETE, `On enquête sur les trajets vers le collège. Quelle question permet de remplir ce tableau ?${table}`,
      'Comment es-tu venu au collège ce matin ?', ['Viens-tu habituellement à vélo ?', 'Quel moyen de transport préfères-tu ?', 'Combien de temps a duré ton trajet ce matin ?'],
      'On pose la même question chaque jour, puis on regroupe les réponses par jour et par mode de déplacement. Ici le tableau ne montre que la marche et le vélo.');
  }
  if (kind === 'filtre') {
    const target = rows.find(([d, m]) => day === d && mode === m);
    return num(T_ENQUETE, `Filtre le tableau : combien d’élèves sont venus <b>${mode}</b> le <b>${day}</b> ?${table}`,
      target[2], `On garde seulement la ligne qui vérifie les deux critères : ${day} et ${mode}.`);
  }
  if (kind === 'total') {
    const counts = rows.filter(([, m]) => m === mode).map(([, , n]) => n);
    return num(T_ENQUETE, `Combien de trajets <b>${mode}</b> ont été comptés en tout sur les deux jours ?${table}`,
      counts[0] + counts[1], `On ne garde que les lignes « ${mode} », puis on additionne leurs effectifs : ${counts.join(' + ')}.`);
  }
  const minimum = Math.min(...rows.map(([, , n]) => n));
  const modes = new Set(rows.filter(([, , n]) => n === minimum).map(([, m]) => m));
  const choices = ['à vélo uniquement', 'à pied uniquement', 'les deux modes à égalité'];
  const answer = modes.size === 2 ? choices[2] : modes.has('à vélo') ? choices[0] : choices[1];
  return mcqOf(T_ENQUETE, `On trie les lignes par effectif croissant. Quel mode apparaît en tête (ou quels modes si les premières lignes sont à égalité) ?${table}`,
    answer, choices.filter((choice) => choice !== answer),
    `Le plus petit effectif d’une ligne est ${minimum}. On relève le mode de chaque ligne qui a cet effectif : ${[...modes].join(' et ')}.`);
}

/* ---------- données ---------- */
const THEMES = [
  ['Sport préféré des élèves', ['Foot', 'Danse', 'Basket', 'Judo', 'Natation'], 'élèves'],
  ['Fruits vendus au marché (kg)', ['Pommes', 'Poires', 'Fraises', 'Kiwis', 'Cerises'], 'kg'],
  ['Livres empruntés au CDI', ['Lundi', 'Mardi', 'Jeudi', 'Vendredi'], 'livres'],
];
function barsSVG(labels, vals, step) {
  const max = Math.ceil(Math.max(...vals) / step) * step;
  const W = 300, H = 160, x0 = 40, y0 = 175, bw = W / labels.length;
  let s = `<svg class="fig" viewBox="0 0 350 210" xmlns="http://www.w3.org/2000/svg" font-family="Trebuchet MS, sans-serif"><rect width="350" height="210" fill="#fff"/>`;
  for (let v = 0; v <= max; v += step) {
    const y = y0 - (v / max) * H;
    s += `<line x1="${x0}" y1="${y}" x2="${x0 + W}" y2="${y}" stroke="#dfe6e9"/><text x="${x0 - 5}" y="${y + 4}" text-anchor="end" font-size="11">${v}</text>`;
  }
  labels.forEach((l, i) => {
    const h = (vals[i] / max) * H;
    s += `<rect x="${x0 + i * bw + bw * 0.18}" y="${y0 - h}" width="${bw * 0.64}" height="${h}" fill="#74b9ff" stroke="#0984e3"/>
      <text x="${x0 + i * bw + bw / 2}" y="${y0 + 16}" text-anchor="middle" font-size="12">${l}</text>`;
  });
  return s + `<line x1="${x0}" y1="${y0}" x2="${x0 + W}" y2="${y0}" stroke="#2d3436" stroke-width="2"/><line x1="${x0}" y1="${y0}" x2="${x0}" y2="${y0 - H - 8}" stroke="#2d3436" stroke-width="2"/></svg>`;
}
const tableHTML = (labels, vals, title) => `<table class="ptable"><tr><th>${title}</th>${labels.map((x) => `<td>${x}</td>`).join('')}</tr><tr><th>Effectif</th>${vals.map((x) => `<td>${x}</td>`).join('')}</tr></table>`;
export function genDonnees() {
  const [title, all, unit] = pick(THEMES);
  const labels = all.slice(0, rnd(4, all.length));
  const step = pick([2, 5, 10]);
  let vals;
  do { vals = labels.map(() => step * rnd(1, 8)); } while (new Set(vals).size !== vals.length);
  const graph = Math.random() < 0.65;
  const visual = graph ? barsSVG(labels, vals, step) : tableHTML(labels, vals, title.split(' ')[0]);
  const where = graph ? `Sur le diagramme, la graduation de l'axe vertical avance de ${step} en ${step}.` : 'On lit dans le tableau.';
  const kind = pick(['read', 'max', 'total', 'diff']);
  if (kind === 'read') {
    const i = rnd(0, labels.length - 1);
    return num(T_DON, `${title} : quelle est la valeur pour <b>${labels[i]}</b> ?`, vals[i], `${where} Pour ${labels[i]}, on lit <b>${vals[i]}</b> ${unit}.`, { visual });
  }
  if (kind === 'max') {
    const m = vals.indexOf(Math.max(...vals));
    return mcqOf(T_DON, `${title} : quelle catégorie a la plus grande valeur ?`, labels[m], labels.filter((_, i) => i !== m),
      `${where} La plus grande valeur est ${vals[m]}, pour <b>${labels[m]}</b>${graph ? ' : c\'est la barre la plus haute' : ''}.`, { visual });
  }
  if (kind === 'total') {
    const t = vals.reduce((a, b) => a + b, 0);
    return num(T_DON, `${title} : quel est le <b>total</b> ?`, t, `${where} On additionne : ${vals.join(' + ')} = <b>${t}</b> ${unit}.`, { visual });
  }
  const [i, j] = shuffle(labels.map((_, k) => k)).slice(0, 2);
  const [a, b] = vals[i] > vals[j] ? [i, j] : [j, i];
  return num(T_DON, `${title} : combien de plus pour <b>${labels[a]}</b> que pour <b>${labels[b]}</b> ?`, vals[a] - vals[b],
    `${where} ${labels[a]} : ${vals[a]} ; ${labels[b]} : ${vals[b]}. Différence : ${vals[a]} − ${vals[b]} = <b>${vals[a] - vals[b]}</b> ${unit}.`, { visual });
}

/* ---------- probabilités ---------- */
const COULEURS = [['rouges', 'rouge'], ['bleues', 'bleue'], ['vertes', 'verte'], ['jaunes', 'jaune']];
const PROBABILITY_SCALE = ['Impossible', 'Moins d’une chance sur deux sans être impossible', 'Une chance sur deux', 'Plus d’une chance sur deux sans être certain', 'Certain'];
export function genProba() {
  const kind = pick(['urne', 'urne', 'de', 'echelle', 'echelle', 'bank']);
  if (kind === 'urne') {
    const cols = shuffle(COULEURS).slice(0, 3), ns = cols.map(() => rnd(1, 7));
    const tot = ns.reduce((a, b) => a + b, 0), i = rnd(0, 2);
    const g = pgcd(ns[i], tot);
    return mcqOf(T_PRO, `Un sac contient ${cols.map((c, k) => `${ns[k]} boule${ns[k] > 1 ? 's' : ''} ${ns[k] > 1 ? c[0] : c[1]}`).join(', ')}. On tire une boule au hasard. Quelle est la probabilité qu'elle soit <b>${cols[i][1]}</b> ?`,
      frt(ns[i], tot), [[ns[i], tot - ns[i]], [tot - ns[i], tot], [1, 3], [ns[i], 10], [1, ns[i]], [ns[i] + 1, tot]].filter(([n, d], k, all) => n * tot !== d * ns[i] && all.findIndex(([n2, d2]) => n2 * d === n * d2) === k).map(([n, d]) => frt(n, d)),
      `Toutes les boules ont la même chance d'être tirées. Il y a ${tot} boules en tout, dont ${ns[i]} ${cols[i][0]} : la probabilité est <b>${ns[i]}/${tot}</b>${g > 1 ? ` (= ${ns[i] / g}/${tot / g})` : ''}. Nombre de cas favorables sur nombre de cas possibles.`);
  }
  if (kind === 'de') {
    const [desc, n] = pick([['un nombre pair', 3], ['un 6', 1], ['un nombre plus grand que 4', 2], ['un nombre inférieur ou égal à 4', 4], ['un multiple de 3', 2], ['un 7', 0], ['un nombre de 1 à 6 inclus', 6]]);
    return mcqOf(T_PRO, `On lance un dé équilibré numéroté de 1 à 6. Quelle est la probabilité d'obtenir <b>${desc}</b> ?`, n === 0 ? '0' : n === 6 ? '1' : frt(n, 6),
      [[1, 6], [n + 1, 6], [6 - n, 6], [1, 1], [0, 1], [n, 3]].filter(([a, d], k, all) => a * 6 !== d * n && a <= d && all.findIndex(([a2, d2]) => a2 * d === a * d2) === k).map(([a, d]) => (d === 1 ? String(a) : frt(a, d))),
      `Les 6 faces ont la même chance. ${n === 0 ? 'Aucune face ne convient : l\'événement est <b>impossible</b>, sa probabilité est 0.' : n === 6 ? 'Toutes les faces conviennent : l\'événement est <b>certain</b>, sa probabilité est 1.' : `${n} face${n > 1 ? 's' : ''} sur 6 convien${n > 1 ? 'nent' : 't'} : la probabilité est <b>${n}/6</b>.`}`);
  }
  if (kind === 'echelle') {
    const [event, answer, explain] = pick([
      ['Obtenir « pile » en lançant une pièce équilibrée.', 2, 'Pile est un résultat sur deux de même probabilité.'],
      ['Obtenir 8 avec un dé numéroté de 1 à 6.', 0, 'Aucune face ne porte le 8.'],
      ['Tirer une boule rouge dans un sac qui ne contient que des boules rouges.', 4, 'Toutes les boules du sac sont rouges.'],
      ['Ne pas obtenir 6 en lançant un dé équilibré numéroté de 1 à 6.', 3, 'Cinq faces sur six conviennent. C’est plus de la moitié, mais pas toutes les faces.'],
      ['Tirer au hasard un cœur dans un jeu de 32 cartes (8 cœurs).', 1, 'Huit cartes sur 32 sont des cœurs : c’est un quart du paquet, donc moins de la moitié.'],
      ['Obtenir un nombre pair avec un dé équilibré numéroté de 1 à 6.', 2, 'Trois faces sur six conviennent : 2, 4 et 6. C’est la moitié.'],
    ]);
    return { kind: 'mcq', topic: T_PRO, prompt: `Où placer cet événement sur l’échelle des probabilités ? <i>${event}</i>`,
      choices: PROBABILITY_SCALE, answer, keepOrder: true, explain };
  }
  return pick([
    { kind: 'mcq', topic: T_PRO, prompt: 'Une probabilité est toujours…', choices: ['un nombre entre 0 et 1', 'un nombre entier', 'plus grande que 1', 'un pourcentage plus grand que 100 %'], answer: 0, explain: 'Une probabilité est un nombre <b>compris entre 0 et 1</b> : 0 pour un événement impossible, 1 pour un événement certain.' },
    { kind: 'mcq', topic: T_PRO, prompt: 'Un événement impossible a pour probabilité…', choices: ['0', '1', '1/2', '100'], answer: 0, explain: 'Impossible = probabilité <b>0</b>.' },
    { kind: 'mcq', topic: T_PRO, prompt: 'On lance une pièce équilibrée 5 fois : elle tombe 5 fois sur « pile ». Au 6<sup>e</sup> lancer, la probabilité d\'obtenir « face » est…', choices: ['1/2', 'plus grande que 1/2', 'plus petite que 1/2', '1'], answer: 0, explain: 'La pièce n\'a <b>pas de mémoire</b> : à chaque lancer, pile et face ont toujours la même chance, 1/2.' },
    { kind: 'mcq', topic: T_PRO, prompt: 'Que veut dire « équiprobable » ?', choices: ['toutes les issues ont la même chance', 'une issue est certaine', 'aucune issue n\'est possible', 'les issues sont rangées dans l\'ordre'], answer: 0, explain: '« Équi » = égal : chaque issue a <b>la même probabilité</b>, comme les faces d\'un dé équilibré.' },
    { kind: 'mcq', topic: T_PRO, prompt: 'Une pièce équilibrée a donné 508 fois « pile » en 1 000 lancers. Que montre ce résultat ?', choices: ['La fréquence observée est proche de 1/2', 'La probabilité de « pile » devient 508/1 000', 'La pièce donnera toujours 508 « pile » sur 1 000 lancers', 'La fréquence observée est exactement 1/2'], answer: 0, explain: '508/1 000 = 0,508, proche de 0,5. Sur beaucoup de lancers, la fréquence est souvent proche de la probabilité, <b>sans être forcément égale</b>.' },
  ]);
}

/* ---------- programmation : un robot sur un quadrillage ---------- */
const DIRS = [[0, -1], [1, 0], [0, 1], [-1, 0]]; // nord, est, sud, ouest (y vers le bas)
const DIR_NAMES = ['le haut', 'la droite', 'le bas', 'la gauche'];
function run(prog, start, d0) {
  let [x, y] = start, d = d0;
  const path = [[x, y]];
  for (const ins of prog) {
    if (ins[0] === 'repeat') { for (let k = 0; k < ins[1]; k++) { const r = run(ins[2], [x, y], d); [x, y] = r.pos; d = r.dir; path.push(...r.path.slice(1)); } continue; }
    if (ins[0] === 'fwd') for (let k = 0; k < ins[1]; k++) { x += DIRS[d][0]; y += DIRS[d][1]; path.push([x, y]); }
    if (ins[0] === 'right') d = (d + 1) % 4;
    if (ins[0] === 'left') d = (d + 3) % 4;
  }
  return { pos: [x, y], dir: d, path };
}
const blockHTML = (prog) => `<div class="blocks">${prog.map((ins) => ins[0] === 'repeat'
  ? `<div class="blk rep">répéter ${ins[1]} fois<div class="blk-in">${blockHTML(ins[2])}</div></div>`
  : `<div class="blk ${ins[0]}">${ins[0] === 'fwd' ? `avancer de ${ins[1]}` : ins[0] === 'right' ? 'tourner à droite ↻' : 'tourner à gauche ↺'}</div>`).join('')}</div>`;
const N = 7, S = 34;
function boardSVG(start, d0, marks) {
  let s = `<svg class="fig" viewBox="-2 -2 ${N * S + 4} ${N * S + 4}" style="max-width:260px" xmlns="http://www.w3.org/2000/svg" font-family="Trebuchet MS, sans-serif"><rect width="${N * S}" height="${N * S}" fill="#fff"/>`;
  for (let i = 0; i <= N; i++) s += `<line x1="${i * S}" y1="0" x2="${i * S}" y2="${N * S}" stroke="#b2bec3"/><line x1="0" y1="${i * S}" x2="${N * S}" y2="${i * S}" stroke="#b2bec3"/>`;
  for (const [l, [x, y]] of Object.entries(marks)) s += `<circle cx="${x * S + S / 2}" cy="${y * S + S / 2}" r="12" fill="#ffeaa7" stroke="#e17055" stroke-width="2"/><text x="${x * S + S / 2}" y="${y * S + S / 2 + 5}" text-anchor="middle" font-size="14" font-weight="bold">${l}</text>`;
  const cx = start[0] * S + S / 2, cy = start[1] * S + S / 2;
  s += `<g transform="translate(${cx} ${cy}) rotate(${d0 * 90})"><circle r="13" fill="#0984e3"/><path d="M0 -11 l7 11 h-14 z" fill="#fff"/></g>`;
  return s + '</svg>';
}
function randProg() {
  const len = rnd(2, 4), prog = [];
  for (let i = 0; i < len; i++) {
    if (i % 2 === 0) prog.push(['fwd', rnd(1, 3)]); else prog.push([pick(['right', 'left'])]);
  }
  if (Math.random() < 0.35) return [['repeat', rnd(2, 3), [['fwd', rnd(1, 2)], [pick(['right', 'left'])]]]];
  return prog;
}
export function genRobot() {
  for (let guard = 0; guard < 300; guard++) {
    const prog = randProg(), start = [rnd(1, 5), rnd(1, 5)], d0 = rnd(0, 3);
    const r = run(prog, start, d0);
    if (r.path.some(([x, y]) => x < 0 || y < 0 || x >= N || y >= N)) continue;
    const [ex, ey] = r.pos;
    if (ex === start[0] && ey === start[1]) continue;
    // three decoys: neighbours of the end cell, not on the start cell
    const cand = shuffle([[ex + 1, ey], [ex - 1, ey], [ex, ey + 1], [ex, ey - 1], [ex + 2, ey], [ex, ey - 2]])
      .filter(([x, y]) => x >= 0 && y >= 0 && x < N && y < N && !(x === start[0] && y === start[1])).slice(0, 3);
    if (cand.length < 3) continue;
    const letters = shuffle(['A', 'B', 'C', 'D']);
    const marks = { [letters[0]]: r.pos };
    cand.forEach((c, k) => (marks[letters[k + 1]] = c));
    const turns = JSON.stringify(prog).includes('right') || JSON.stringify(prog).includes('left');
    return mcqOf(T_ALG, `Le robot bleu (la pointe montre où il regarde) exécute ce programme. Sur quelle case arrive-t-il ?${blockHTML(prog)}`, letters[0], letters.slice(1),
      `On exécute les blocs <b>un par un, dans l'ordre</b>. Au départ, le robot regarde vers ${DIR_NAMES[d0]}. ${turns ? 'Attention : « tourner » change seulement la direction, le robot ne bouge pas de case ; la droite et la gauche sont celles <b>du robot</b>. ' : ''}${prog[0][0] === 'repeat' ? `Le bloc « répéter » refait ${prog[0][1]} fois les blocs qu'il contient. ` : ''}Il arrive sur la case <b>${letters[0]}</b>.`,
      { visual: boardSVG(start, d0, marks) });
  }
  return pick(ALGO_BANK);
}
const ALGO_BANK = [
  ['Le robot regarde vers le haut. Éva veut d’abord tourner à droite puis avancer d’une case. Elle a écrit « avancer d’une case ; tourner à droite ». Que fait son robot ?', 'Il avance vers le haut, puis s’oriente à droite sur sa nouvelle case', ['Il tourne d’abord à droite et avance vers la droite', 'Il avance vers le haut puis vers la droite', 'Il tourne sur place sans avancer'], 'Le robot suit l’ordre écrit : « avancer » utilise l’orientation actuelle. La rotation suivante change sa direction, pas sa case.'],
  ['Le bloc « répéter 4 fois [avancer de 2, tourner à droite] » fait tracer au robot…', 'un carré de côté 2', ['un rectangle de 4 sur 2', 'une ligne droite de 8', 'un triangle'], '4 côtés de même longueur, et un quart de tour à chaque fois : le robot trace un <b>carré</b> et revient au départ.'],
  ['Le programme contient « répéter 3 fois [avancer d’une case ; tourner à droite] », puis « émettre un son ». Combien de fois le robot avance-t-il et combien de fois émet-il un son ?', 'Trois déplacements et un son', ['Trois déplacements et trois sons', 'Un déplacement et trois sons', 'Deux déplacements et un son'], 'À chaque tour, le robot avance et tourne. Après trois tours, il sort de la boucle et exécute une seule fois le bloc « émettre un son ».'],
  ['Le robot regarde vers le haut. Il « tourne à droite » 2 fois. Où regarde-t-il ?', 'vers le bas', ['vers le haut', 'vers la droite', 'vers la gauche'], 'Deux quarts de tour = un demi-tour : il regarde maintenant <b>vers le bas</b>.'],
  ['Le robot regarde vers la droite. Il « tourne à gauche ». Où regarde-t-il ?', 'vers le haut', ['vers le bas', 'vers la gauche', 'vers la droite'], 'Si on regarde vers la droite de l\'écran et qu\'on tourne d\'un quart de tour à gauche, on regarde <b>vers le haut</b>.'],
  ['Combien de fois faut-il répéter [avancer de 3, tourner à gauche] pour revenir au départ ?', '4', ['3', '2', '6'], 'Chaque fois, le robot tourne d\'un quart de tour : après <b>4</b> quarts de tour, il a fait un tour complet et trace un carré.'],
].map(([prompt, r, w, e]) => ({ kind: 'mcq', topic: T_ALG, prompt, choices: [r, ...w], answer: 0, explain: e }));
const genRobotMix = () => (Math.random() < 0.7 ? genRobot() : pick(ALGO_BANK));

/* ---------- programmes à remettre dans l'ordre (order engine) ---------- */
const ORDER_PROGS = [
  { title: 'Remets les blocs dans l\'ordre pour que le chat dessine un <b>carré de côté 50</b> (à chaque tour, il avance d\'abord, puis il tourne).', steps: ['quand le drapeau est cliqué', 'stylo en position d\'écriture', 'début de la boucle : répéter 4 fois', 'dans la boucle : avancer de 50 pas', 'dans la boucle : tourner de 90 degrés'], explain: 'Premier tour : le lutin trace 50 pas, puis tourne d’un quart de tour. Les trois tours suivants refont ces deux gestes et ferment le carré.' },
  { title: 'Remets dans l\'ordre le programme : le lutin <b>se place à l’origine</b>, dit bonjour, puis avance.', steps: ['quand le drapeau est cliqué', 'aller à x : 0 y : 0', 'dire « Bonjour ! » pendant 2 secondes', 'avancer de 100 pas'], explain: 'Un programme commence par un <b>événement</b> (drapeau), puis on place le lutin à son point de départ, et les actions s\'enchaînent dans l\'ordre voulu.' },
  { title: 'Remets dans l\'ordre le programme qui dessine un <b>triangle équilatéral</b> (à chaque tour, il avance d\'abord, puis il tourne).', steps: ['quand le drapeau est cliqué', 'stylo en position d\'écriture', 'début de la boucle : répéter 3 fois', 'dans la boucle : avancer de 80 pas', 'dans la boucle : tourner de 120 degrés'], explain: 'Premier tour : le lutin trace un côté de 80 pas et tourne de 120°. Il refait ces deux gestes deux fois. Il tourne de l’angle <b>extérieur</b> : 180 − 60 = 120°.' },
];

export default {
  id: 'maths-ch9',
  subject: 'maths',
  title: 'Chapitre 9 – Données, probabilités et programmation',
  detail: 'Enquête : demande le mode de trajet de chaque volontaire deux matins, note le jour et le mode, trie les effectifs et compare les trajets à vélo. Programmation sans modèle : sur un quadrillage, programme un robot pour tracer un rectangle de 3 × 2 cases et revenir au départ. Utilise « avancer », « tourner » et une répétition. Fais exécuter ton programme sans donner le dessin et corrige-le si nécessaire.',
  short: 'Ch. 9',
  lessons: [
    { id: 'm9-donnees', title: 'Tableaux et graphiques', icon: 'chart', engine: 'quiz', topic: T_DON, params: { generate: genDonnees, count: 8 } },
    { id: 'm9-enquete', title: 'Enquête, tri et filtres', icon: 'chart', engine: 'quiz', topic: T_ENQUETE, params: { generate: genEnquete, count: 6 } },
    { id: 'm9-proba', title: 'Probabilités', icon: 'shapes', engine: 'quiz', topic: T_PRO, params: { generate: genProba, count: 8 } },
    { id: 'm9-robot', title: 'Programmer le robot', icon: 'bolt', engine: 'quiz', topic: T_ALG, params: { generate: genRobotMix, count: 7 } },
    { id: 'm9-blocs', title: 'Blocs dans l\'ordre', icon: 'grid', engine: 'order', topic: T_ALG, params: { sequences: ORDER_PROGS, count: 3 } },
    { id: 'm9-boss', title: 'Défi du chapitre', icon: 'trophy', engine: 'mix', topic: 'Données, probabilités et programmation (révision du chapitre 9)', boss: true,
      params: { parts: [
        { engine: 'quiz', params: { generate: genProba, count: 3 } },
        { engine: 'order', params: { sequences: ORDER_PROGS, count: 1 } },
        { engine: 'quiz', params: { generate: () => pick([genDonnees, genEnquete, genRobot])(), count: 5 } },
      ] } },
  ],
};
