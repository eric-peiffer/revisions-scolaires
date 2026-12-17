// Mathématiques – Chapitre 7 : longueurs (conversions), périmètres (dont le cercle), aires
// (carré, rectangle), volumes par dénombrement de cubes, durées. All generated.
import { rnd, pick, fmt, clean, mcqOf, num, prenom } from './outils.js';

const T_CONV = 'Unités de longueur et conversions';
const T_PER = 'Périmètres';
const T_AIR = 'Aires';
const T_VOL = 'Volumes et solides';
const T_DUR = 'Durées';

/* ---------- conversions ---------- */
const UL = ['km', 'hm', 'dam', 'm', 'dm', 'cm', 'mm'];
export function genConv() {
  let i, j;
  do { i = rnd(0, 6); j = rnd(0, 6); } while (i === j || Math.abs(i - j) > 3);
  const x = pick([rnd(1, 99), clean(rnd(1, 999) / 10), clean(rnd(1, 9999) / 100)]);
  const r = clean(x * 10 ** (j - i));
  const big = j > i;
  return num(T_CONV, `Convertis : <b>${fmt(x)} ${UL[i]} = … ${UL[j]}</b>`, r,
    `Dans le tableau km | hm | dam | m | dm | cm | mm, chaque unité vaut 10 fois la suivante. De ${UL[i]} à ${UL[j]}, on se déplace de ${Math.abs(j - i)} colonne${Math.abs(j - i) > 1 ? 's' : ''} vers la ${big ? 'droite' : 'gauche'} : on ${big ? 'multiplie' : 'divise'} par ${fmt(10 ** Math.abs(j - i))}. ${fmt(x)} ${UL[i]} = <b>${fmt(r)} ${UL[j]}</b>.${big ? ' L\'unité est plus petite, donc il en faut plus !' : ''}`, { unit: UL[j] });
}
const CONV_BANK = [
  ['Que veut dire le préfixe « kilo » ?', '1 000 fois', ['100 fois', '10 fois', 'un millième'], '« Kilo » = <b>mille</b> : 1 km = 1 000 m, 1 kg = 1 000 g.'],
  ['Que veut dire le préfixe « milli » ?', 'un millième', ['mille fois', 'un centième', 'un dixième'], '« Milli » = <b>un millième</b> : 1 mm = 0,001 m (il faut 1 000 mm pour faire 1 m).'],
  ['Que veut dire le préfixe « centi » ?', 'un centième', ['cent fois', 'un dixième', 'un millième'], '« Centi » = <b>un centième</b> : 1 cm = 0,01 m (100 cm = 1 m).'],
  ['Quelle unité choisir pour la longueur d\'une fourmi ?', 'le millimètre', ['le kilomètre', 'le mètre', 'le décamètre'], 'Une fourmi mesure quelques <b>millimètres</b>.'],
  ['Quelle unité choisir pour la distance Paris–Marseille ?', 'le kilomètre', ['le centimètre', 'le millimètre', 'le décimètre'], 'Une grande distance se mesure en <b>kilomètres</b> (environ 775 km par la route).'],
  ['Quelle est la taille la plus probable d\'un élève de 6e ?', '1,45 m', ['14,5 m', '1,45 cm', '145 km'], 'Un élève de 6e mesure environ <b>1,45 m</b>, soit 145 cm.'],
].map(([prompt, r, w, e]) => ({ kind: 'mcq', topic: T_CONV, prompt, choices: [r, ...w], answer: 0, explain: e }));
const genConvMix = () => (Math.random() < 0.75 ? genConv() : pick(CONV_BANK));

/* ---------- figures ---------- */
function rectSVG(L, l, txtL, txtl, color = '#74b9ff') {
  const k = Math.min(205 / L, 120 / l);
  const w = L * k, h = l * k, x = (320 - w) / 2, y = (170 - h) / 2 + 5;
  return `<svg class="fig" viewBox="0 0 320 180" xmlns="http://www.w3.org/2000/svg" font-family="Trebuchet MS, sans-serif"><rect width="320" height="180" fill="#fff"/>
    <rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${color}" fill-opacity=".5" stroke="#2d3436" stroke-width="2.5"/>
    <text x="160" y="${y - 6}" text-anchor="middle" font-size="15" font-weight="bold">${txtL}</text>
    <text x="${x + w + 6}" y="${y + h / 2 + 5}" font-size="15" font-weight="bold">${txtl}</text></svg>`;
}
function gridAreaSVG(cells, cols, rows) {
  const S = 26;
  let s = `<svg class="fig" viewBox="-2 -2 ${cols * S + 4} ${rows * S + 4}" style="max-width:300px" xmlns="http://www.w3.org/2000/svg"><rect width="${cols * S}" height="${rows * S}" fill="#fff"/>`;
  for (const [c, r] of cells) s += `<rect x="${c * S}" y="${r * S}" width="${S}" height="${S}" fill="#fdcb6e"/>`;
  for (let c = 0; c <= cols; c++) s += `<line x1="${c * S}" y1="0" x2="${c * S}" y2="${rows * S}" stroke="#b2bec3"/>`;
  for (let r = 0; r <= rows; r++) s += `<line x1="0" y1="${r * S}" x2="${cols * S}" y2="${r * S}" stroke="#b2bec3"/>`;
  return s + '</svg>';
}

/* ---------- périmètres ---------- */
export function genPerim() {
  const kind = pick(['rect', 'rect', 'carre', 'poly', 'cercle', 'cercleR', 'cote']);
  if (kind === 'rect') {
    const L = clean(rnd(30, 120) / 10), l = clean(rnd(10, Math.round(L * 10) - 1) / 10);
    return num(T_PER, 'Calcule le périmètre de ce rectangle.', 2 * (L + l),
      `Le périmètre, c'est la longueur du <b>tour</b> : 2 longueurs + 2 largeurs = 2 × (${fmt(L)} + ${fmt(l)}) = <b>${fmt(clean(2 * (L + l)))} cm</b>.`, { unit: 'cm', visual: rectSVG(L, l, `${fmt(L)} cm`, `${fmt(l)} cm`) });
  }
  if (kind === 'carre') {
    const c = clean(rnd(15, 95) / 10);
    return num(T_PER, `Quel est le périmètre d'un carré de côté <b>${fmt(c)} cm</b> ?`, 4 * c, `Les 4 côtés d'un carré sont égaux : 4 × ${fmt(c)} = <b>${fmt(clean(4 * c))} cm</b>.`, { unit: 'cm' });
  }
  if (kind === 'cote') {
    const c = rnd(2, 25);
    return num(T_PER, `Un carré a un périmètre de <b>${4 * c} cm</b>. Combien mesure son côté ?`, c, `Le périmètre vaut 4 côtés : côté = ${4 * c} ÷ 4 = <b>${c} cm</b>.`, { unit: 'cm' });
  }
  if (kind === 'poly') {
    const n = rnd(3, 5);
    let lengths, sum;
    do {
      // Check the polygon inequality using integer tenths of a centimetre.
      lengths = Array.from({ length: n }, () => rnd(15, 80));
      sum = lengths.reduce((a, b) => a + b, 0);
    } while (2 * Math.max(...lengths) >= sum);
    const s = lengths.map((x) => x / 10);
    const tot = sum / 10;
    return num(T_PER, `Une figure à ${n} côtés a des côtés de ${s.map((x) => `${fmt(x)} cm`).join(', ')}. Quel est son périmètre ?`, tot,
      `On additionne les longueurs de <b>tous</b> les côtés : ${s.map(fmt).join(' + ')} = <b>${fmt(tot)} cm</b>.`, { unit: 'cm' });
  }
  if (kind === 'cercle') {
    const d = rnd(2, 20);
    return mcqOf(T_PER, `Quelle est la longueur d'un cercle de diamètre <b>${d} cm</b> (on prend π ≈ 3,14) ?`, `${fmt(clean(3.14 * d))} cm`,
      [`${fmt(clean(3.14 * d * 2))} cm`, `${fmt(clean(d * d * 3.14))} cm`, `${fmt(d + 3.14)} cm`, `${fmt(clean(3.14 * d / 2))} cm`],
      `La longueur d'un cercle est <b>proportionnelle à son diamètre</b> : longueur = π × diamètre ≈ 3,14 × ${d} = <b>${fmt(clean(3.14 * d))} cm</b> (un peu plus de 3 fois le diamètre).`);
  }
  const r = rnd(2, 10);
  return mcqOf(T_PER, `Quelle est la longueur d'un cercle de rayon <b>${r} cm</b> (π ≈ 3,14) ?`, `${fmt(clean(6.28 * r))} cm`,
    [`${fmt(clean(3.14 * r))} cm`, `${fmt(clean(3.14 * r * r))} cm`, `${fmt(clean(12.56 * r))} cm`, `${fmt(2 * r + 3.14)} cm`],
    `Le diamètre vaut 2 × ${r} = ${2 * r} cm. Longueur = π × diamètre ≈ 3,14 × ${2 * r} = <b>${fmt(clean(6.28 * r))} cm</b>.`);
}

/* ---------- aires ---------- */
export function genAire() {
  const kind = pick(['count', 'count', 'rect', 'carre', 'conv', 'cmp']);
  if (kind === 'count') {
    const cols = 10, rows = 6, cells = [];
    const c0 = rnd(0, 3), r0 = rnd(0, 2), w = rnd(2, 6), h = rnd(2, 4);
    for (let c = c0; c < c0 + w; c++) for (let r = r0; r < r0 + h; r++) cells.push([c, r]);
    // bite a corner out sometimes, to force counting
    if (Math.random() < 0.5) cells.splice(cells.length - 1, 1);
    return num(T_AIR, 'Un carreau représente 1 cm². Quelle est l\'aire de la figure jaune ?', cells.length,
      `On compte les carreaux : il y en a <b>${cells.length}</b>, donc l'aire vaut ${cells.length} cm².`, { unit: 'cm²', visual: gridAreaSVG(cells, cols, rows) });
  }
  if (kind === 'rect') {
    const L = rnd(3, 15), l = rnd(2, L - 1);
    return num(T_AIR, 'Quelle est l\'aire de ce rectangle ?', L * l,
      `Aire du rectangle = longueur × largeur = ${L} × ${l} = <b>${L * l} cm²</b>. (On peut y ranger ${l} rangées de ${L} carreaux de 1 cm².) Attention : ce n'est pas le périmètre (${2 * (L + l)} cm) !`, { unit: 'cm²', visual: rectSVG(L, l, `${L} cm`, `${l} cm`, '#55efc4') });
  }
  if (kind === 'carre') {
    const c = rnd(2, 12);
    return num(T_AIR, `Quelle est l'aire d'un carré de côté <b>${c} m</b> ?`, c * c, `Aire du carré = côté × côté = ${c} × ${c} = <b>${c * c} m²</b>.`, { unit: 'm²' });
  }
  if (kind === 'conv') {
    const [q, a, b, f] = pick([[rnd(1, 9), 'dm²', 'cm²', 100], [rnd(1, 9), 'm²', 'dm²', 100], [rnd(2, 9) * 100, 'cm²', 'dm²', 0.01]]);
    return num(T_AIR, `Convertis : <b>${q} ${a} = … ${b}</b>`, clean(q * f),
      `1 dm² est un carré de 10 cm sur 10 cm : il contient 10 × 10 = <b>100 cm²</b>. De même, 1 m² = 100 dm². Donc ${q} ${a} = <b>${fmt(clean(q * f))} ${b}</b>.`, { unit: b });
  }
  const L = rnd(4, 9), l = rnd(2, L - 1), c = rnd(3, 8);
  const a1 = L * l, a2 = c * c;
  const s = a1 > a2 ? 'le rectangle' : a1 < a2 ? 'le carré' : 'aucun, elles sont égales';
  return mcqOf(T_AIR, `Quelle figure a la plus grande aire : un rectangle de ${L} cm sur ${l} cm ou un carré de côté ${c} cm ?`, s, ['le rectangle', 'le carré', 'aucun, elles sont égales'],
    `Rectangle : ${L} × ${l} = ${a1} cm². Carré : ${c} × ${c} = ${a2} cm². La plus grande aire : <b>${s}</b>.`);
}

/* ---------- volumes, solides ---------- */
function cubesSVG(L, l, h) {
  // isometric stack of unit cubes, L × l at the base, h high
  const s = 16, ox = 150, oy = 150;
  const P = (x, y, z) => [ox + (x - y) * s * 0.87, oy + (x + y) * s * 0.5 - z * s];
  let out = `<svg class="fig" viewBox="0 0 320 212" style="max-width:300px" xmlns="http://www.w3.org/2000/svg"><rect width="320" height="212" fill="#fff"/>`;
  const poly = (pts, f) => `<polygon points="${pts.map((p) => p.map((v) => v.toFixed(1)).join(',')).join(' ')}" fill="${f}" stroke="#2d3436" stroke-width="1"/>`;
  const cubes = [];
  for (let z = 0; z < h; z++) for (let x = 0; x < L; x++) for (let y = 0; y < l; y++) cubes.push([x, y, z]);
  cubes.sort((a, b) => a[2] - b[2] || (a[0] + a[1]) - (b[0] + b[1]));
  for (const [x, y, z] of cubes) {
    out += poly([P(x, y, z + 1), P(x + 1, y, z + 1), P(x + 1, y + 1, z + 1), P(x, y + 1, z + 1)], '#ffeaa7');
    out += poly([P(x + 1, y, z), P(x + 1, y + 1, z), P(x + 1, y + 1, z + 1), P(x + 1, y, z + 1)], '#fdcb6e');
    out += poly([P(x, y + 1, z), P(x + 1, y + 1, z), P(x + 1, y + 1, z + 1), P(x, y + 1, z + 1)], '#e1b12c');
  }
  return out + '</svg>';
}
const SOLIDS = [
  ['Combien de faces a un cube ?', '6', ['4', '8', '12'], 'Un cube a <b>6 faces</b> carrées, 12 arêtes et 8 sommets.'],
  ['Combien d\'arêtes a un cube ?', '12', ['6', '8', '24'], 'Un cube a <b>12 arêtes</b> (4 en haut, 4 en bas, 4 verticales).'],
  ['Combien de sommets a un pavé droit ?', '8', ['6', '12', '4'], 'Un pavé droit a <b>8 sommets</b>, 6 faces rectangulaires et 12 arêtes.'],
  ['Les faces d\'un pavé droit sont des…', 'rectangles', ['triangles', 'cercles', 'losanges'], 'Toutes les faces d\'un pavé droit sont des <b>rectangles</b> (parfois des carrés).'],
  ['Quel solide a une base en forme de disque et un sommet ?', 'le cône', ['le cylindre', 'la pyramide', 'le cube'], 'Le <b>cône</b> a une base en disque et un sommet. Le cylindre a deux bases en disque.'],
  ['Quel solide a deux bases en forme de disque ?', 'le cylindre', ['le cône', 'la sphère', 'la pyramide'], 'Une boîte de conserve est un <b>cylindre</b> : deux disques reliés par une surface courbe.'],
  ['Si on modélise un ballon rond, comment nomme-t-on sa surface, puis tout l’espace qu’elle délimite ?', 'Une sphère, puis une boule', ['Une boule, puis une sphère', 'Un cercle, puis un disque'], 'La <b>sphère</b> est la surface seule ; la <b>boule</b> comprend la surface et l’intérieur. Le cercle et le disque sont des figures planes.'],
  ['Une pyramide à base carrée a combien de faces ?', '5', ['4', '6', '8'], 'La base carrée + 4 faces triangulaires = <b>5 faces</b>.'],
  ['Un cube d\'1 cm d\'arête a un volume de…', '1 cm³', ['1 cm²', '6 cm²', '1 cm'], 'Le <b>cm³</b> est le volume d\'un cube de 1 cm d\'arête : c\'est l\'unité de volume.'],
].map(([prompt, r, w, e]) => ({ kind: 'mcq', topic: T_VOL, prompt, choices: [r, ...w], answer: 0, explain: e }));
const CUBE_NET = [
  ['A', 1, 0], ['B', 0, 1], ['C', 1, 1], ['D', 2, 1], ['E', 1, 2], ['F', 1, 3],
];
const CUBE_NET_SVG = `<svg class="fig" viewBox="0 0 126 168" style="max-width:180px" role="img" aria-label="Patron : B, C et D forment une rangée. A est au-dessus de C, E et F en dessous de C.">
  ${CUBE_NET.map(([label, col, row]) => `<rect x="${3 + col * 40}" y="${3 + row * 40}" width="40" height="40" fill="#ffeaa7" stroke="#636e72"/>
    <text x="${23 + col * 40}" y="${28 + row * 40}" text-anchor="middle" fill="#2d3436">${label}</text>`).join('')}
</svg>`;
export function genVol() {
  if (Math.random() < 0.12) return mcqOf(T_VOL, 'Une fois le cube replié, quelle face est opposée à C ?', 'F', ['A', 'B', 'E'],
    'C est entourée de quatre faces (A, B, D et E) qui se replient autour d\'elle. La face <b>F</b> ferme le cube en face de C.', { visual: CUBE_NET_SVG });
  if (Math.random() < 0.4) return pick(SOLIDS);
  const L = rnd(2, 4), l = rnd(1, 3), h = rnd(1, 3);
  const n = L * l * h;
  return num(T_VOL, 'Chaque petit cube a un volume de 1 cm³. Quel est le volume de ce solide plein ?', n,
    `On compte les cubes étage par étage : ${L} × ${l} = ${L * l} cubes par étage${h > 1 ? `, et ${h} étages : ${L * l} × ${h} = ${n}` : ''}. Volume = <b>${n} cm³</b>. N'oublie pas les cubes cachés derrière !`, { unit: 'cm³', visual: cubesSVG(L, l, h) });
}

/* ---------- durées ---------- */
const hm = (m) => `${Math.floor(m / 60)} h ${String(m % 60).padStart(2, '0')}`;
function genTimeLine() {
  const hour = rnd(8, 15) * 60;
  const start = rnd(5, 7);
  const duration = rnd(4, 7);
  const target = start + duration;
  const timeAt = (tick) => hm(hour + tick * 5);
  return {
    prompt: `Le trajet commence à <b>${timeAt(start)}</b> et dure <b>${duration * 5} min</b>. Place l’arrivée sur la frise. Une graduation vaut 5 min.`,
    ticks: 16,
    labels: { 0: timeAt(0), 4: timeAt(4), 8: timeAt(8), 12: timeAt(12), 16: timeAt(16) },
    target,
    answerText: timeAt(target),
    wrongTexts: [target - 2, target - 1, target + 1].map(timeAt),
    reviewPrompt: 'La frise avance de 5 min par graduation. Quelle heure indique le repère A ?',
    explain: `Depuis ${timeAt(start)}, avance de ${duration} graduations de 5 min (${duration * 5} min). L’arrivée est à <b>${timeAt(target)}</b>.`,
  };
}

export function genDuree(kind = pick(['end', 'len', 'len', 'convH', 'convMin', 'bis', 'bank'])) {
  if (kind === 'end') {
    const s = rnd(7 * 60, 15 * 60), d = rnd(20, 200);
    return mcqOf(T_DUR, `${prenom()} part à <b>${hm(s)}</b> pour un trajet de <b>${d} min</b>. À quelle heure arrive-t-on ?`, hm(s + d),
      [hm(s + d + 40), hm(s + d - 40), hm(s + d + 60), `${Math.floor(s / 60)} h ${s % 60 + d}`],
      `${d} min = ${Math.floor(d / 60)} h ${d % 60} min. ${hm(s)} + ${Math.floor(d / 60)} h ${d % 60} min = <b>${hm(s + d)}</b>. Attention : 60 min font 1 h, pas 100 !`);
  }
  if (kind === 'len') {
    const s = rnd(8 * 60, 14 * 60), d = rnd(25, 230);
    return num(T_DUR, `Un film commence à <b>${hm(s)}</b> et finit à <b>${hm(s + d)}</b>. Combien de <b>minutes</b> dure-t-il ?`, d,
      `On compte par étapes, en passant si besoin par les heures pile. De ${hm(s)} à ${hm(s + d)}, il s'écoule ${Math.floor(d / 60)} h ${d % 60} min, soit ${Math.floor(d / 60)} h ${d % 60} min = ${Math.floor(d / 60)} × 60 + ${d % 60} = <b>${d} min</b>.`, { unit: 'min' });
  }
  if (kind === 'convH') { const h = rnd(1, 5), m = rnd(1, 59); return num(T_DUR, `Convertis : <b>${h} h ${m} min = … min</b>`, h * 60 + m, `1 h = 60 min, donc ${h} h = ${h * 60} min, et ${h * 60} + ${m} = <b>${h * 60 + m} min</b>.`, { unit: 'min' }); }
  if (kind === 'convMin') { const m = rnd(2, 12), s = rnd(0, 59); return num(T_DUR, `Convertis : <b>${m} min ${s} s = … s</b>`, m * 60 + s, `1 min = 60 s, donc ${m} min = ${m * 60} s, et ${m * 60} + ${s} = <b>${m * 60 + s} s</b>.`, { unit: 's' }); }
  if (kind === 'bis') {
    const y = pick([2024, 2025, 2026, 2027, 2028, 2030, 2032, 2100, 2000, 1900]);
    const b = (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0;
    return mcqOf(T_DUR, `L'année <b>${y}</b> est-elle bissextile ?`, b ? 'Oui (366 jours)' : 'Non (365 jours)', [b ? 'Non (365 jours)' : 'Oui (366 jours)'],
      `Une année est bissextile si elle est divisible par 4, sauf les années « en 00 » qui doivent être divisibles par 400. ${y} ${b ? 'est' : 'n\'est pas'} bissextile${b ? ' : février a 29 jours' : ''}.`);
  }
  return pick([
    { kind: 'mcq', topic: T_DUR, prompt: 'Combien de jours y a-t-il dans une année bissextile ?', choices: ['366', '365', '364', '360'], answer: 0, explain: 'Une année bissextile a <b>366 jours</b> : le mois de février compte 29 jours au lieu de 28.' },
    { kind: 'mcq', topic: T_DUR, prompt: 'Combien de minutes dans une demi-heure ?', choices: ['30', '50', '15', '45'], answer: 0, explain: '1 h = 60 min, donc une demi-heure = <b>30 min</b> (et un quart d\'heure = 15 min).' },
    { kind: 'mcq', topic: T_DUR, prompt: '1,5 h, c\'est…', choices: ['1 h 30 min', '1 h 50 min', '1 h 05 min', '1 h 15 min'], answer: 0, explain: '0,5 h, c\'est la moitié d\'une heure : 30 min. Donc 1,5 h = <b>1 h 30 min</b>, pas 1 h 50 !' },
    { kind: 'mcq', topic: T_DUR, prompt: 'Combien de secondes dans une heure ?', choices: ['3 600', '360', '600', '6 000'], answer: 0, explain: '1 h = 60 min et 1 min = 60 s : 60 × 60 = <b>3 600 s</b>.' },
  ]);
}

export default {
  id: 'maths-ch7',
  subject: 'maths',
  title: 'Chapitre 7 – Longueurs, périmètres, aires, volumes, durées',
  short: 'Ch. 7',
  lessons: [
    { id: 'm7-conversions', title: 'Convertir des longueurs', icon: 'ruler', engine: 'quiz', topic: T_CONV, params: { generate: genConvMix, count: 8 } },
    { id: 'm7-perimetres', title: 'Périmètres', icon: 'grid', engine: 'quiz', topic: T_PER, params: { generate: genPerim, count: 8 } },
    { id: 'm7-aires', title: 'Aires', icon: 'shapes', engine: 'quiz', topic: T_AIR, params: { generate: genAire, count: 8 } },
    { id: 'm7-volumes', title: 'Volumes et solides', icon: 'shapes', engine: 'quiz', topic: T_VOL, params: { generate: genVol, count: 7 } },
    { id: 'm7-durees', title: 'Durées', icon: 'clock', engine: 'mix', topic: T_DUR,
      params: { parts: [
        { engine: 'numberline', params: { generate: genTimeLine, count: 3 } },
        { engine: 'quiz', params: { generate: genDuree, count: 5 } },
      ] } },
    { id: 'm7-boss', title: 'Défi du chapitre', icon: 'trophy', engine: 'mix', topic: 'Grandeurs et mesures (révision du chapitre 7)', boss: true,
      params: { parts: [
        { engine: 'quiz', params: { questions: CONV_BANK, count: 1 } },
        { engine: 'quiz', params: { generate: genConv, count: 1 } },
        { engine: 'quiz', params: { generate: () => genDuree('len'), count: 1 } },
        { engine: 'quiz', params: { generate: () => pick([genPerim, genAire, genVol, genDuree])(), count: 6 } },
      ] } },
  ],
};
