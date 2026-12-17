// Mathématiques – Chapitre 3 : droites, segments, demi-droites, parallèles et perpendiculaires,
// cercle, milieu et médiatrice. Figures drawn in SVG by the generators.
import { rnd, pick, fmt, clean, mcqOf, num } from './outils.js';

const T_NOT = 'Points, droites, segments : notations';
const T_PP = 'Droites parallèles et perpendiculaires';
const T_CER = 'Le cercle';
const T_MED = 'Milieu et médiatrice';

const svg = (inner, vb = '0 0 320 200') => `<svg class="fig" viewBox="${vb}" xmlns="http://www.w3.org/2000/svg" font-family="Trebuchet MS, sans-serif">${inner}</svg>`;
const ptMark = (x, y, name, dx = 8, dy = -8) => `<path d="M${x - 5} ${y - 5} l10 10 M${x - 5} ${y + 5} l10 -10" stroke="#2d3436" stroke-width="2"/><text x="${x + dx}" y="${y + dy}" font-size="17" font-weight="bold">${name}</text>`;

/* ---------- notations ---------- */
export function genNotation() {
  const kind = pick(['segment', 'demi', 'demi', 'droite']);
  const ang = rnd(-25, 25) * (Math.PI / 180);
  const ax = 110, ay = 100 + 30 * Math.sin(ang), bx = 210, by = 100 - 30 * Math.sin(ang);
  const ux = (bx - ax) / 100, uy = (by - ay) / 100;
  const swap = Math.random() < 0.5; // A on the left or the right
  const [P, Q] = swap ? ['B', 'A'] : ['A', 'B'];
  let x1 = ax, y1 = ay, x2 = bx, y2 = by;
  let origin = P;
  if (kind === 'droite') { x1 = ax - 100 * ux; y1 = ay - 100 * uy; x2 = bx + 100 * ux; y2 = by + 100 * uy; }
  if (kind === 'demi') {
    if (Math.random() < 0.5) { x2 = bx + 100 * ux; y2 = by + 100 * uy; origin = P; } else { x1 = ax - 100 * ux; y1 = ay - 100 * uy; origin = Q; }
  }
  const pic = svg(`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#d63031" stroke-width="3.5"/>${ptMark(ax, ay, P)}${ptMark(bx, by, Q)}`);
  const other = origin === 'A' ? 'B' : 'A';
  const right = kind === 'segment' ? '[AB]' : kind === 'droite' ? '(AB)' : `[${origin}${other})`;
  const all = ['[AB]', '(AB)', '[AB)', '[BA)', 'AB', ']AB['];
  const explain = kind === 'segment' ? 'Le trait rouge s\'arrête en A et en B : c\'est le <b>segment [AB]</b> (crochets fermés des deux côtés). AB sans rien, c\'est sa <b>longueur</b>.'
    : kind === 'droite' ? 'Le trait rouge continue des deux côtés, sans fin : c\'est la <b>droite (AB)</b>, avec des parenthèses.'
      : `Le trait rouge commence en ${origin} et continue sans fin de l'autre côté, en passant par ${other} : c'est la <b>demi-droite [${origin}${other})</b>. Le crochet est du côté de l'origine ${origin}.`;
  return mcqOf(T_NOT, 'Comment note-t-on la figure rouge ?', right, all.filter((x) => x !== right), explain, { visual: pic });
}

const NOT_BANK = [
  ['Que désigne « AB » (sans crochets ni parenthèses) ?', 'La longueur du segment [AB]', ['La droite passant par A et B', 'Le segment d\'extrémités A et B', 'La demi-droite d\'origine A'], '« AB » est un <b>nombre</b> : la longueur du segment [AB], par exemple AB = 5 cm.'],
  ['Par deux points distincts, combien de droites peut-on tracer ?', 'Une seule', ['Deux', 'Une infinité', 'Aucune'], 'Par deux points distincts passe <b>une seule droite</b>.'],
  ['Par un point, combien de droites peut-on tracer ?', 'Une infinité', ['Une seule', 'Deux', 'Aucune'], 'Par un seul point passent <b>une infinité</b> de droites (elles tournent autour du point).'],
  ['« Le point C appartient à la droite (AB) » s\'écrit…', 'C ∈ (AB)', ['C ∉ (AB)', '(AB) ∈ C', 'C = (AB)'], 'Le symbole <b>∈</b> se lit « appartient à ». ∉ veut dire « n\'appartient pas à ».'],
  ['Trois points sont alignés quand…', 'ils sont sur une même droite', ['ils sont à la même distance', 'ils forment un triangle', 'ils ont le même nom'], 'Des points <b>alignés</b> appartiennent à une même droite.'],
  ['Le segment [AB] et le segment [BA] sont…', 'le même segment', ['deux segments différents', 'deux demi-droites', 'deux droites parallèles'], 'Un segment n\'a pas de sens : <b>[AB] et [BA] désignent le même segment</b>. Pour les demi-droites, en revanche, [AB) et [BA) sont différentes !'],
  ['Les demi-droites [AB) et [BA) sont…', 'différentes : elles n\'ont pas la même origine', ['identiques', 'toujours parallèles', 'des segments'], '[AB) a pour origine A, [BA) a pour origine B : elles partent dans des sens opposés.'],
  ['Le milieu d\'un segment [AB] est le point…', 'du segment situé à égale distance de A et de B', ['le plus proche de A', 'situé n\'importe où sur la droite (AB)', 'situé hors du segment'], 'Le milieu I de [AB] est sur le segment et IA = IB.'],
  ['Une droite a une longueur…', 'aucune : elle est illimitée, on ne peut pas la mesurer', ['de 10 cm', 'égale à celle du segment', 'qui dépend de la règle'], 'Une droite est <b>illimitée</b> des deux côtés : elle n\'a pas de longueur. Seul un segment se mesure.'],
  ['Deux droites sécantes se coupent en…', 'un seul point', ['deux points', 'aucun point', 'une infinité de points'], 'Deux droites <b>sécantes</b> ont exactement un point commun : leur point d\'intersection.'],
];
const notBank = NOT_BANK.map(([prompt, r, w, e]) => ({ kind: 'mcq', topic: T_NOT, prompt, choices: [r, ...w], answer: 0, explain: e }));
const genNotationMix = () => (Math.random() < 0.55 ? genNotation() : pick(notBank));

/* ---------- parallèles / perpendiculaires ---------- */
export function genPP() {
  const kind = pick(['par', 'perp', 'sec']);
  const a = rnd(0, 179), t = (a * Math.PI) / 180;
  const line = (cx, cy, th, col, name) => {
    const dx = Math.cos(th) * 140, dy = -Math.sin(th) * 140;
    return `<line x1="${(cx - dx).toFixed(1)}" y1="${(cy - dy).toFixed(1)}" x2="${(cx + dx).toFixed(1)}" y2="${(cy + dy).toFixed(1)}" stroke="${col}" stroke-width="3"/><text x="${(cx + dx * 0.8 + 6).toFixed(1)}" y="${(cy + dy * 0.8 - 6).toFixed(1)}" font-size="15" font-weight="bold" fill="${col}">${name}</text>`;
  };
  let inner;
  if (kind === 'par') {
    const off = 45, nx = Math.sin(t) * off, ny = Math.cos(t) * off;
    inner = line(160 - nx / 1, 100 - ny, t, '#0984e3', '(d₁)') + line(160 + nx, 100 + ny, t, '#e17055', '(d₂)');
  } else {
    const t2 = kind === 'perp' ? t + Math.PI / 2 : t + ((pick([40, 60, 120, 135]) * Math.PI) / 180);
    inner = line(160, 100, t, '#0984e3', '(d₁)') + line(160, 100, t2, '#e17055', '(d₂)');
    if (kind === 'perp') {
      const s = 14, u = [Math.cos(t), -Math.sin(t)], v = [Math.cos(t2), -Math.sin(t2)];
      inner += `<path d="M${160 + s * u[0]} ${100 + s * u[1]} L${160 + s * (u[0] + v[0])} ${100 + s * (u[1] + v[1])} L${160 + s * v[0]} ${100 + s * v[1]}" fill="none" stroke="#2d3436" stroke-width="2"/>`;
    }
  }
  const pic = svg(`<rect width="320" height="200" fill="#fff"/>${inner}`);
  const R = { par: 'Parallèles', perp: 'Perpendiculaires', sec: 'Sécantes, non perpendiculaires' };
  const E = {
    par: 'Les droites ne se coupent jamais, l\'écart entre elles reste le même : elles sont <b>parallèles</b>. On note (d₁) // (d₂).',
    perp: 'Les droites se coupent en formant un <b>angle droit</b> (le petit carré le code) : elles sont <b>perpendiculaires</b>. On note (d₁) ⊥ (d₂).',
    sec: 'Les droites se coupent, mais sans angle droit : elles sont <b>sécantes</b>, sans être perpendiculaires. On vérifie un angle droit avec l\'équerre.',
  };
  return mcqOf(T_PP, 'Comment sont les droites (d₁) et (d₂) ?', R[kind], Object.values(R).filter((x) => x !== R[kind]), E[kind], { visual: pic });
}
const PP_BANK = [
  ['Si (d₁) ⊥ (d) et (d₂) ⊥ (d), alors…', '(d₁) // (d₂)', ['(d₁) ⊥ (d₂)', '(d₁) et (d₂) sont sécantes', 'on ne peut rien dire'], 'Si deux droites sont <b>perpendiculaires à une même droite</b>, alors elles sont <b>parallèles</b> entre elles.'],
  ['Si (d₁) // (d₂) et (d) ⊥ (d₁), alors…', '(d) ⊥ (d₂)', ['(d) // (d₂)', '(d) // (d₁)', 'on ne peut rien dire'], 'Si deux droites sont parallèles, toute droite <b>perpendiculaire à l\'une</b> est <b>perpendiculaire à l\'autre</b>.'],
  ['Si (d₁) // (d) et (d₂) // (d), alors…', '(d₁) // (d₂)', ['(d₁) ⊥ (d₂)', '(d₁) et (d₂) se coupent', 'on ne peut rien dire'], 'Si deux droites sont <b>parallèles à une même droite</b>, alors elles sont <b>parallèles</b> entre elles.'],
  ['Le symbole ⊥ signifie…', 'est perpendiculaire à', ['est parallèle à', 'appartient à', 'est égal à'], '<b>⊥</b> : « est perpendiculaire à ». Le symbole // : « est parallèle à ».'],
  ['Quel instrument permet de vérifier que deux droites sont perpendiculaires ?', 'L\'équerre', ['Le compas', 'Le rapporteur seulement', 'La calculatrice'], 'L\'<b>équerre</b> sert à vérifier et à tracer un angle droit.'],
  ['Deux droites perpendiculaires se coupent en formant…', 'quatre angles droits', ['deux angles droits', 'un angle plat', 'aucun angle'], 'Quand deux droites sont perpendiculaires, les <b>4 angles</b> formés sont <b>droits</b>.'],
  ['Par un point A, combien de droites parallèles à une droite (d) peut-on tracer ?', 'Une seule', ['Deux', 'Une infinité', 'Aucune'], 'Par un point, il passe <b>une seule</b> parallèle à une droite donnée.'],
  ['Deux droites parallèles…', 'n\'ont aucun point commun ou sont confondues', ['se coupent toujours', 'forment un angle droit', 'ont exactement un point commun'], 'Deux droites parallèles ne se coupent pas (ou bien elles sont <b>confondues</b> : c\'est la même droite).'],
];
const ppBank = PP_BANK.map(([prompt, r, w, e]) => ({ kind: 'mcq', topic: T_PP, prompt, choices: [r, ...w], answer: 0, explain: e }));
const genPPMix = () => (Math.random() < 0.6 ? genPP() : pick(ppBank));

/* ---------- cercle ---------- */
const CIRCLE_DRAWING = `<rect width="320" height="220" fill="#fff"/>
  <circle cx="160" cy="110" r="90" fill="none" stroke="#2d3436" stroke-width="2.5"/>
  <line x1="88" y1="56" x2="232" y2="164" stroke="#0984e3" stroke-width="3"/>
  <line x1="160" y1="110" x2="160" y2="20" stroke="#e17055" stroke-width="3"/>
  <line x1="106" y1="182" x2="214" y2="182" stroke="#008264" stroke-width="3"/>
  ${ptMark(160, 110, 'O', -20, 16)}${ptMark(88, 56, 'B', -22, -6)}${ptMark(232, 164, 'C', 8, 12)}${ptMark(160, 20, 'A', 8, -2)}${ptMark(106, 182, 'D', -22, 10)}${ptMark(214, 182, 'E', 8, 16)}
  <circle cx="275" cy="40" r="4" fill="#2d3436"/><text x="283" y="45" font-size="15" font-weight="bold">F</text>`;
const CIRCLE_VIEW = '0 0 320 220';
const CIRCLE = svg(CIRCLE_DRAWING, CIRCLE_VIEW);
// Place the numbers beside the geometry so the markers do not hide the lines.
const CIRCLE_LABELS = {
  title: 'Légende le cercle : 1 près de O, 2 près de [OA], 3 près de [BC], 4 sous [DE].',
  svg: CIRCLE_DRAWING,
  viewBox: CIRCLE_VIEW,
  spots: [
    { x: 190, y: 98, answer: 'Centre' },
    { x: 132, y: 65, answer: 'Rayon' },
    { x: 183, y: 160, answer: 'Diamètre' },
    { x: 160, y: 204, answer: 'Corde hors du centre' },
  ],
  explain: 'O est le centre. [OA] va du centre au cercle. [BC] joint deux points du cercle en passant par O : c’est un diamètre. [DE] joint aussi deux points du cercle, mais sans passer par O.',
};
const CIRCLE_BANK = [
  ['Sur la figure, comment appelle-t-on le point O ?', 'Le centre du cercle', ['Un rayon', 'Une corde', 'Le diamètre']],
  ['Sur la figure, que représente le segment [OA] ?', 'Un rayon', ['Un diamètre', 'Une corde', 'Le centre']],
  ['Sur la figure, que représente le segment [BC] ?', 'Un diamètre', ['Un rayon', 'Le centre', 'Une demi-droite']],
  ['Sur la figure, que représente le segment [DE] ?', 'Une corde (qui ne passe pas par le centre)', ['Un diamètre', 'Un rayon', 'Le centre']],
  ['Le point F est-il sur le cercle ?', 'Non : OF est plus grand que le rayon', ['Oui', 'Oui, car il est près du cercle', 'On ne peut pas savoir']],
  ['A, B et C sont sur le cercle de centre O. F est à l’extérieur. Quelles longueurs sont forcément égales ?', 'OA = OB = OC', ['OA = BC', 'OA = OF', 'OB = BC']],
].map(([prompt, r, w]) => ({ kind: 'mcq', topic: T_CER, prompt, visual: CIRCLE, choices: [r, ...w], answer: 0,
  explain: 'Le <b>centre</b> O est à la même distance de tous les points du cercle : cette distance est le <b>rayon</b> (OA = OB = OC). Un <b>diamètre</b> est une corde qui passe par le centre ([BC]) : il mesure 2 rayons. Une <b>corde</b> relie deux points du cercle ([DE]).' }));
export function genCercle() {
  const kind = pick(['r2d', 'd2r', 'bank', 'bank', 'dist']);
  if (kind === 'r2d') { const r = clean(rnd(5, 90) / 10); return num(T_CER, `Un cercle a pour rayon <b>${fmt(r)} cm</b>. Quel est son diamètre ?`, 2 * r, `Le diamètre mesure <b>deux rayons</b> : 2 × ${fmt(r)} = <b>${fmt(clean(2 * r))} cm</b>.`, { unit: 'cm' }); }
  if (kind === 'd2r') { const d = clean(rnd(3, 40) / 2); return num(T_CER, `Un cercle a pour diamètre <b>${fmt(d)} cm</b>. Quel est son rayon ?`, d / 2, `Le rayon est la <b>moitié</b> du diamètre : ${fmt(d)} ÷ 2 = <b>${fmt(clean(d / 2))} cm</b>.`, { unit: 'cm' }); }
  if (kind === 'dist') {
    const r = rnd(3, 6), x = clean(rnd(10, 90) / 10), s = x < r ? 'à l\'intérieur du disque' : x > r ? 'à l\'extérieur du cercle' : 'sur le cercle';
    return mcqOf(T_CER, `Un cercle a pour centre O et pour rayon ${r} cm. Le point M est tel que OM = ${fmt(x)} cm. Où est M ?`, s,
      ['sur le cercle', 'à l\'intérieur du disque', 'à l\'extérieur du cercle'],
      `On compare OM au rayon : ${fmt(x)} cm ${x < r ? '<' : x > r ? '>' : '='} ${r} cm. Le cercle, ce sont tous les points à <b>exactement</b> ${r} cm de O ; le disque, ce sont ceux à ${r} cm <b>au plus</b>.`);
  }
  return pick(CIRCLE_BANK);
}

/* ---------- milieu, médiatrice ---------- */
const MED_PIC = svg(`<rect width="320" height="200" fill="#fff"/>
  <line x1="60" y1="120" x2="260" y2="120" stroke="#2d3436" stroke-width="3"/>
  <line x1="160" y1="10" x2="160" y2="195" stroke="#d63031" stroke-width="3"/><text x="168" y="24" font-size="15" fill="#d63031" font-weight="bold">(d)</text>
  <path d="M160 108 h12 v12" fill="none" stroke="#2d3436" stroke-width="2"/>
  <path d="M105 114 l4 12 M111 114 l4 12 M205 114 l4 12 M211 114 l4 12" stroke="#2d3436" stroke-width="2"/>
  <line x1="160" y1="45" x2="60" y2="120" stroke="#0984e3" stroke-width="2" stroke-dasharray="6 4"/><line x1="160" y1="45" x2="260" y2="120" stroke="#0984e3" stroke-width="2" stroke-dasharray="6 4"/>
  ${ptMark(60, 120, 'A', -20, 20)}${ptMark(260, 120, 'B', 8, 20)}${ptMark(160, 120, 'I', 8, 22)}${ptMark(160, 45, 'M', 10, -4)}`);
const MED_BANK = [
  ['La médiatrice d\'un segment est la droite…', 'perpendiculaire au segment en son milieu', ['parallèle au segment', 'qui passe par une extrémité du segment', 'qui coupe le segment n\'importe où'], 'La <b>médiatrice</b> de [AB] est la droite <b>perpendiculaire</b> à [AB] qui passe par son <b>milieu</b>.'],
  ['Sur la figure, la droite (d) est la médiatrice de [AB]. Que peut-on dire de MA et MB ?', 'MA = MB', ['MA < MB', 'MA > MB', 'On ne peut rien dire'], 'Tout point de la médiatrice de [AB] est <b>à égale distance</b> de A et de B : MA = MB.'],
  ['Que signifient les petits traits identiques sur [AI] et [IB] ?', 'AI = IB : I est le milieu de [AB]', ['AI est perpendiculaire à IB', 'A et B sont sur un cercle', 'Les segments sont parallèles'], 'Des <b>codages identiques</b> indiquent des longueurs égales : IA = IB, donc I est le <b>milieu</b> de [AB].'],
  ['Que signifie le petit carré au point I ?', 'Un angle droit : (d) ⊥ (AB)', ['I est le milieu', 'Une longueur de 1 cm', 'Le centre d\'un cercle'], 'Le petit carré code un <b>angle droit</b> : (d) est perpendiculaire à (AB).'],
  ['Un point P vérifie PA = PB. Où se trouve P ?', 'Sur la médiatrice de [AB]', ['Sur le segment [AB] forcément', 'Sur le cercle de diamètre [AB]', 'Sur la droite (AB) forcément'], 'Un point à <b>égale distance</b> de A et de B est sur la <b>médiatrice</b> de [AB] (c\'est la propriété caractéristique).'],
  ['Pour tracer la médiatrice de [AB] au compas, on trace deux arcs de même rayon centrés en…', 'A et en B', ['le milieu seulement', 'A seulement', 'un point au hasard'], 'On pique le compas en <b>A</b> puis en <b>B</b> avec le même écartement (plus grand que la moitié de AB) : les deux points d\'intersection des arcs sont sur la médiatrice.'],
  ['Quel point est le centre du cercle qui passe par les trois sommets du triangle ABC ?', 'Le point de rencontre des médiatrices', ['Le milieu du plus grand côté dans tous les cas', 'Le sommet A', 'Un point quelconque du triangle'], 'Les médiatrices se coupent en un point à égale distance de A, B et C. C\'est le centre du <b>cercle circonscrit</b> au triangle.'],
].map(([prompt, r, w, e], i) => ({ kind: 'mcq', topic: T_MED, prompt, ...(i > 0 && i < 4 ? { visual: MED_PIC } : {}), choices: [r, ...w], answer: 0, explain: e }));
export function genMed() {
  const kind = pick(['mid', 'full', 'eq', 'bank', 'bank']);
  if (kind === 'mid') { const L = clean(rnd(4, 30) / 2); return num(T_MED, `I est le milieu de [AB] et AB = ${fmt(L)} cm. Combien mesure AI ?`, L / 2, `Le milieu partage le segment en deux longueurs égales : AI = ${fmt(L)} ÷ 2 = <b>${fmt(clean(L / 2))} cm</b>.`, { unit: 'cm' }); }
  if (kind === 'full') { const h = clean(rnd(15, 60) / 10); return num(T_MED, `I est le milieu de [AB] et IB = ${fmt(h)} cm. Combien mesure AB ?`, 2 * h, `AB = AI + IB = 2 × ${fmt(h)} = <b>${fmt(clean(2 * h))} cm</b>.`, { unit: 'cm' }); }
  if (kind === 'eq') { const m = clean(rnd(20, 80) / 10); return num(T_MED, `M est un point de la médiatrice de [AB] et MA = ${fmt(m)} cm. Combien mesure MB ?`, m, `Tout point de la médiatrice de [AB] est à égale distance de A et de B : MB = MA = <b>${fmt(m)} cm</b>.`, { unit: 'cm' }); }
  return pick(MED_BANK);
}

export default {
  id: 'maths-ch3',
  subject: 'maths',
  title: 'Chapitre 3 – Droites, cercles et médiatrice',
  short: 'Ch. 3',
  lessons: [
    { id: 'm3-notations', title: 'Droite, segment, demi-droite', icon: 'pen', engine: 'quiz', topic: T_NOT, params: { generate: genNotationMix, count: 8 } },
    { id: 'm3-paraperp', title: 'Parallèles ou perpendiculaires ?', icon: 'ruler', engine: 'quiz', topic: T_PP, params: { generate: genPPMix, count: 8 } },
    { id: 'm3-cercle', title: 'Le cercle', icon: 'shapes', engine: 'mix', topic: T_CER,
      params: { parts: [
        { engine: 'diagram', params: CIRCLE_LABELS },
        { engine: 'quiz', params: { generate: genCercle, count: 4 } },
      ] } },
    { id: 'm3-mediatrice', title: 'Milieu et médiatrice', icon: 'ruler', engine: 'quiz', topic: T_MED, params: { generate: genMed, count: 8 } },
    { id: 'm3-boss', title: 'Défi du chapitre', icon: 'trophy', engine: 'mix', topic: 'Droites, cercles et médiatrice (révision du chapitre 3)', boss: true,
      params: { parts: [
        { engine: 'quiz', params: { generate: genPPMix, count: 3 } },
        { engine: 'quiz', params: { generate: () => pick([genNotationMix, genCercle, genMed])(), count: 6 } },
      ] } },
  ],
};
