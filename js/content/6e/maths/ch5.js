// Mathématiques – Chapitre 5 : triangles et quadrilatères particuliers, symétrie axiale
// (quadrillage, axes de symétrie, propriétés).
import { rnd, pick, fmt } from './outils.js';

const T_TRI = 'Triangles particuliers';
const T_QUA = 'Quadrilatères particuliers';
const T_SYM = 'Symétrie axiale';
const T_AXE = 'Axes de symétrie et propriétés';

/* ---------- triangles (sort, items generated at load) ---------- */
const BINS = [
  { id: 'equi', label: 'Équilatéral', icon: '🔺', desc: '3 côtés égaux' },
  { id: 'iso', label: 'Isocèle seulement', icon: '⛺', desc: 'exactement 2 côtés égaux, pas d’angle droit' },
  { id: 'rect', label: 'Rectangle seulement', icon: '📐', desc: 'un angle droit, trois côtés différents' },
  { id: 'both', label: 'Rectangle et isocèle', desc: 'un angle droit et 2 côtés égaux' },
  { id: 'quel', label: 'Trois côtés différents, pas d’angle droit', icon: '〰️' },
];
function triItem() {
  const kind = pick(['equiS', 'equiA', 'isoS', 'isoA', 'rectA', 'rectA2', 'quelA']);
  const L = () => fmt(rnd(25, 90) / 10);
  if (kind === 'equiS') { const a = L(); return { label: `AB = AC = BC = ${a} cm`, bin: 'equi', explain: 'Les trois côtés ont la même longueur : le triangle est <b>équilatéral</b>.' }; }
  if (kind === 'equiA') return { label: 'Â = 60° et B̂ = 60°', bin: 'equi', explain: 'Ĉ = 180 − 60 − 60 = 60° : trois angles de 60°, le triangle est <b>équilatéral</b>.' };
  if (kind === 'isoS') { let a, b; do { a = L(); b = L(); } while (a === b || Number(b.replace(',', '.')) >= 2 * Number(a.replace(',', '.'))); return { label: `AB = AC = ${a} cm et BC = ${b} cm`, bin: 'iso', explain: `Deux côtés égaux (AB = AC), le troisième est différent : triangle <b>isocèle en A</b>.` }; }
  if (kind === 'isoA') { let x; do { x = rnd(20, 80); } while (x === 60 || x === 45); return { label: `B̂ = ${x}° et Ĉ = ${x}°`, bin: 'iso', explain: `Deux angles égaux (Â = ${180 - 2 * x}°) : le triangle est <b>isocèle en A</b>.` }; }
  if (kind === 'rectA') { let x; do { x = rnd(20, 70); } while (x === 45); return { label: `Â = 90° et B̂ = ${x}°`, bin: 'rect', explain: `Il a un angle droit en A (et Ĉ = ${90 - x}°, différent de B̂) : triangle <b>rectangle en A</b>.` }; }
  if (kind === 'rectA2') { let x; do { x = rnd(20, 70); } while (x === 45); return { label: `B̂ = ${x}° et Ĉ = ${90 - x}°`, bin: 'rect', explain: `Â = 180 − ${x} − ${90 - x} = 90° : le triangle est <b>rectangle en A</b>.` }; }
  let x, y; do { x = rnd(25, 80); y = rnd(25, 80); } while (x === y || x + y === 90 || x + y >= 150 || 180 - x - y === x || 180 - x - y === y || x === 60 || y === 60);
  return { label: `Â = ${x}° et B̂ = ${y}°`, bin: 'quel', explain: `Ĉ = 180 − ${x} − ${y} = ${180 - x - y}° : trois angles différents, aucun droit. Triangle <b>quelconque</b>.` };
}
const rightIsosceles = {
  label: 'B̂ = 45° et Ĉ = 45°', bin: 'both',
  explain: 'Les angles B̂ et Ĉ sont égaux, donc AB = AC. Â = 180° − 45° − 45° = 90° : le triangle est à la fois rectangle et isocèle en A.',
};
const TRI_ITEMS = (() => {
  const seen = new Set([rightIsosceles.label]);
  const out = [rightIsosceles];
  while (out.length < 24) {
    const item = triItem();
    if (!seen.has(item.label)) {
      seen.add(item.label);
      out.push(item);
    }
  }
  return out;
})();
const triangleQuestion = 'À partir de ces données sur le triangle ABC, quelles propriétés peut-on déduire ?';

/* ---------- quadrilatères ---------- */
const QUA = [
  ['Un rectangle est un quadrilatère qui a…', 'quatre angles droits', ['quatre côtés de même longueur', 'seulement deux angles droits', 'des diagonales perpendiculaires toujours'], 'Un <b>rectangle</b> a <b>4 angles droits</b>. Ses côtés opposés ont la même longueur.'],
  ['Un losange est un quadrilatère qui a…', 'quatre côtés de même longueur', ['quatre angles droits', 'deux côtés seulement de même longueur', 'des diagonales de même longueur toujours'], 'Un <b>losange</b> a ses <b>4 côtés de même longueur</b>.'],
  ['Un carré est…', 'à la fois un rectangle et un losange', ['un rectangle mais pas un losange', 'un losange mais pas un rectangle', 'ni un rectangle ni un losange'], 'Un <b>carré</b> a 4 angles droits (rectangle) et 4 côtés égaux (losange) : c\'est les deux à la fois !'],
  ['Les diagonales d\'un rectangle…', 'ont la même longueur et le même milieu', ['sont toujours perpendiculaires', 'n\'ont pas le même milieu', 'sont parallèles'], 'Les diagonales d\'un rectangle ont la <b>même longueur</b> et se coupent en leur <b>milieu</b>.'],
  ['Les diagonales d\'un losange…', 'sont perpendiculaires et ont le même milieu', ['ont toujours la même longueur', 'sont parallèles', 'ne se coupent pas'], 'Les diagonales d\'un losange se coupent en leur milieu et sont <b>perpendiculaires</b>.'],
  ['Les diagonales d\'un carré…', 'ont même longueur, même milieu et sont perpendiculaires', ['sont parallèles', 'ont des longueurs différentes', 'ne se coupent pas en leur milieu'], 'Le carré cumule les propriétés du rectangle (même longueur, même milieu) et du losange (perpendiculaires).'],
  ['Un quadrilatère a 4 côtés de 5 cm et un angle droit. C\'est…', 'un carré', ['un rectangle non carré', 'un triangle', 'un losange sans angle droit'], '4 côtés égaux : c\'est un losange. Un losange avec un angle droit a <b>4 angles droits</b> : c\'est un <b>carré</b>.'],
  ['Un quadrilatère a 4 angles droits, une longueur de 6 cm et une largeur de 4 cm. C\'est…', 'un rectangle', ['un carré', 'un losange', 'un triangle rectangle'], '4 angles droits : <b>rectangle</b>. Ses côtés ne sont pas tous égaux, ce n\'est pas un carré.'],
  ['Combien un quadrilatère a-t-il de sommets ?', '4', ['3', '5', '8'], '« Quadri » veut dire quatre : <b>4 côtés, 4 sommets, 4 angles</b>, et 2 diagonales.'],
  ['Combien un quadrilatère a-t-il de diagonales ?', '2', ['4', '1', '3'], 'Une diagonale relie deux sommets <b>non consécutifs</b> : dans ABCD, [AC] et [BD]. Il y en a <b>2</b>.'],
  ['Dans le quadrilatère ABCD, quels sommets sont opposés à A ?', 'C', ['B', 'D', 'A lui-même'], 'On nomme les sommets dans l\'ordre du tour : A, B, C, D. Le sommet <b>opposé</b> à A est <b>C</b> ([AC] est une diagonale).'],
  ['Un losange qui a 4 angles droits est…', 'un carré', ['un rectangle non carré', 'un triangle', 'impossible'], 'Losange (4 côtés égaux) + 4 angles droits = <b>carré</b>.'],
  ['Deux côtés consécutifs d’un rectangle mesurent chacun 5 cm. Que faut-il en déduire ?', 'C’est un carré de côté 5 cm', ['Seuls ces deux côtés mesurent 5 cm', 'Ses diagonales mesurent chacune 5 cm'], 'Les côtés opposés d’un rectangle ont la même longueur. Chacun des deux autres côtés mesure donc aussi 5 cm : le rectangle est un carré.'],
  ['Le périmètre d\'un losange de côté 7 cm est…', '28 cm', ['14 cm', '49 cm', '21 cm'], 'Ses 4 côtés sont égaux : 4 × 7 = <b>28 cm</b>.'],
].map(([prompt, r, w, e]) => ({ kind: 'mcq', topic: T_QUA, prompt, choices: [r, ...w], answer: 0, explain: e }));

/* ---------- symétrie sur quadrillage ---------- */
function polyomino(n, ok) {
  for (let guard = 0; guard < 500; guard++) {
    const cells = [];
    const all = [];
    for (let c = 0; c < 10; c++) for (let r = 0; r < 10; r++) if (ok(c, r)) all.push([c, r]);
    cells.push(pick(all));
    while (cells.length < n) {
      const [c, r] = pick(cells);
      const [dc, dr] = pick([[1, 0], [-1, 0], [0, 1], [0, -1]]);
      const nc = [c + dc, r + dr];
      if (ok(...nc) && !cells.some((x) => x[0] === nc[0] && x[1] === nc[1])) cells.push(nc);
    }
    return cells;
  }
  return [[0, 0]];
}
export function genSym() {
  const type = pick(['v', 'v', 'h', 'd']);
  const n = rnd(4, 7);
  if (type === 'v') { const left = Math.random() < 0.5; return { cols: 10, rows: 7, axis: { type, at: 5 }, given: polyomino(n, (c, r) => r >= 0 && r < 7 && (left ? c >= 0 && c < 5 : c >= 5 && c < 10)) }; }
  if (type === 'h') { const top = Math.random() < 0.5; return { cols: 8, rows: 8, axis: { type, at: 4 }, given: polyomino(n, (c, r) => c >= 0 && c < 8 && (top ? r >= 0 && r < 4 : r >= 4 && r < 8)) }; }
  return { cols: 8, rows: 8, axis: { type }, given: polyomino(n, (c, r) => c >= 0 && r >= 0 && c < 8 && r < 8 && c < r) };
}

/* ---------- axes, propriétés ---------- */
const AXES = [
  ['Combien d\'axes de symétrie a un carré ?', '4', ['2', '1', '0'], 'Le carré a <b>4 axes</b> : les 2 diagonales et les 2 droites qui passent par les milieux des côtés opposés.'],
  ['Combien d\'axes de symétrie a un rectangle (non carré) ?', '2', ['4', '1', '0'], 'Le rectangle a <b>2 axes</b> : les droites passant par les milieux des côtés opposés. Ses diagonales ne sont <b>pas</b> des axes !'],
  ['Combien d\'axes de symétrie a un losange (non carré) ?', '2', ['4', '1', '0'], 'Le losange a <b>2 axes</b> : ses deux diagonales.'],
  ['Combien d\'axes de symétrie a un triangle équilatéral ?', '3', ['1', '2', '0'], 'Le triangle équilatéral a <b>3 axes</b> : les médiatrices de ses côtés (chacune passe par un sommet).'],
  ['Combien d\'axes de symétrie a un triangle isocèle (non équilatéral) ?', '1', ['2', '3', '0'], 'Un seul axe : la <b>médiatrice de la base</b>, qui passe par le sommet principal.'],
  ['Combien d\'axes de symétrie a un cercle ?', 'Une infinité', ['1', '2', '4'], 'Toute droite qui passe par le centre est un axe : il y en a une <b>infinité</b>.'],
  ['Combien d\'axes de symétrie a un segment seul ?', '2', ['1', '0', '4'], 'La droite qui porte le segment et sa médiatrice sont ses <b>deux axes</b>.'],
  ['Combien d\'axes de symétrie a un demi-disque ?', '1', ['2', '0', '3'], 'Le seul axe est la droite qui coupe le diamètre perpendiculairement en son milieu.'],
  ['Combien d\'axes de symétrie a une demi-droite seule ?', '1', ['0', '2', '4'], 'La droite qui porte la demi-droite est son seul axe. Un pli perpendiculaire échangerait les deux sens.'],
  ['Un triangle a des côtés de 3, 4 et 5 cm. Un axe pourrait-il échanger deux sommets ?', 'Non : les deux côtés issus du sommet fixe devraient être égaux', ['Oui : chaque droite qui passe par un sommet est un axe', 'Oui : la médiatrice du côté le plus long est toujours un axe'], 'Si un axe échange deux sommets, le troisième reste sur l’axe et les deux côtés issus de ce sommet doivent avoir la même longueur. Ici aucun couple de côtés n’a la même longueur.'],
  ['Le symétrique d\'un segment de 5 cm par une symétrie axiale mesure…', '5 cm', ['10 cm', '2,5 cm', 'cela dépend de l\'axe'], 'La symétrie axiale <b>conserve les longueurs</b> : l\'image mesure aussi 5 cm.'],
  ['Le symétrique d\'un angle de 40° mesure…', '40°', ['140°', '80°', '20°'], 'La symétrie axiale <b>conserve les angles</b>.'],
  ['M n\'est pas sur (d) et M\' est son symétrique par rapport à (d). Alors (d) est…', 'la médiatrice de [MM\']', ['parallèle à (MM\')', 'le milieu de M et M\'', 'un rayon'], '(d) est perpendiculaire à [MM\'] en son milieu : c\'est la <b>médiatrice</b> de [MM\'].'],
  ['Le symétrique d\'un point situé sur l\'axe est…', 'le point lui-même', ['un point très loin', 'n\'existe pas', 'toujours le milieu de l\'axe'], 'Un point de l\'axe ne bouge pas quand on plie : il est <b>son propre symétrique</b>.'],
  ['Le symétrique d\'une droite est…', 'une droite', ['un segment', 'un cercle', 'un point'], 'La symétrie conserve l\'alignement : l\'image d\'une droite est une <b>droite</b>.'],
  ['Le symétrique d\'un cercle de rayon 3 cm est…', 'un cercle de rayon 3 cm', ['un cercle de rayon 6 cm', 'un carré', 'un demi-cercle'], 'Les longueurs sont conservées : l\'image est un <b>cercle de même rayon</b>, centré au symétrique du centre.'],
].map(([prompt, r, w, e]) => ({ kind: 'mcq', topic: T_AXE, prompt, choices: [r, ...w], answer: 0, explain: e }));

export default {
  id: 'maths-ch5',
  detail: 'Sur papier uni : trace AB = 6 cm, puis construis un triangle avec AC = 4 cm et BC = 5 cm à l’aide du compas. Trace deux médiatrices, puis le cercle passant par A, B et C. Pour vérifier, mesure les trois rayons. Trace ensuite un axe extérieur au triangle et construis son symétrique à l’équerre et au compas : chaque paire de points doit être à la même distance de l’axe, sur une même perpendiculaire.',
  subject: 'maths',
  title: 'Chapitre 5 – Triangles, quadrilatères et symétrie axiale',
  short: 'Ch. 5',
  lessons: [
    { id: 'm5-triangles', title: 'Le tri des triangles', icon: 'shapes', engine: 'sort', topic: T_TRI, params: { bins: BINS, items: TRI_ITEMS, perRound: 6, prompt: triangleQuestion, questionPrompt: triangleQuestion } },
    { id: 'm5-quadri', title: 'Quadrilatères particuliers', icon: 'shapes', engine: 'quiz', topic: T_QUA, params: { questions: QUA, count: 7 } },
    { id: 'm5-sym', title: 'Symétrie sur quadrillage', icon: 'shapes', engine: 'grid', topic: T_SYM, params: { generate: genSym, count: 4 } },
    { id: 'm5-axes', title: 'Axes de symétrie', icon: 'shapes', engine: 'quiz', topic: T_AXE, params: { questions: AXES, count: 7 } },
    { id: 'm5-boss', title: 'Défi du chapitre', icon: 'trophy', engine: 'mix', topic: 'Triangles, quadrilatères et symétrie (révision du chapitre 5)', boss: true,
      params: { parts: [
        { engine: 'sort', params: { bins: BINS, items: TRI_ITEMS, perRound: 4, topic: T_TRI, prompt: triangleQuestion, questionPrompt: triangleQuestion } },
        { engine: 'grid', params: { generate: genSym, count: 2, topic: T_SYM } },
        { engine: 'quiz', params: { questions: [...QUA, ...AXES], count: 4 } },
      ] } },
  ],
};
