// Schematic maps for 3e geography (engines "map", "diagram" and quiz visuals).
// Every base map here is a SCHEMA drawn for the app: outlines are approximate, hand-placed
// longitude/latitude polygons, not an exact cartographic base. Markers are projected from the real
// coordinates of each place, so their relative positions are right; distances are not measurable.
// The France and world bases are reused from js/content/6e/hgemc/cartes.js (same convention).
// Programme: BO n° 31 du 30 juillet 2020, annexe 3 (cycle 4, géographie de 3e) — se repérer dans
// l'espace, changer d'échelle, pratiquer le langage cartographique.
import { FRANCE_SVG, FRANCE_VIEWBOX, franceXY, WORLD_SVG, worldXY } from '../6e/hgemc/cartes.js';

const LAND = 'fill="#f3e3b5" stroke="#a88f5a" stroke-width="1" stroke-linejoin="round"';
const WATER = '#8ec5f0';
const INK = '#2d3436';
const r1 = (v) => Math.round(v * 10) / 10;
const pathOf = (xy, pts, close = true) => 'M' + pts.map(([lo, la]) => { const p = xy(lo, la); return `${p.x} ${p.y}`; }).join(' L') + (close ? ' Z' : '');
const title = (t) => `<title>${t}</title>`;
const svgVisual = (viewBox, label, inner) => `<svg class="map" style="width:100%;height:auto" viewBox="${viewBox}" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${inner}</svg>`;

/** Caption shown under every schematic base: honest about what the drawing is. */
export const SCHEMA_CAPTION = 'Schéma simplifié dessiné pour l’application : contours approximatifs, pas de mesure de distance possible. Repères placés d’après les coordonnées géographiques réelles. Pour une carte exacte : IGN (Géoportail).';

// ---------------------------------------------------------------- France: métropoles
const at = (lon, lat) => franceXY(lon, lat);
const city = (name, lon, lat, explain, hint) => ({ name, ...at(lon, lat), explain, hint });

export const METROPOLES_MAP = {
  title: 'Les principales métropoles de France métropolitaine',
  svg: `${title('Schéma de la France métropolitaine avec reliefs et grands fleuves')}${FRANCE_SVG}`,
  viewBox: FRANCE_VIEWBOX,
  r: 11,
  caption: SCHEMA_CAPTION,
  places: [
    city('Paris', 2.35, 48.86, 'capitale et ville mondiale ; son aire d’attraction rassemble environ 13 millions d’habitants (Insee, zonage 2020).', 'Au nord du pays, sur la Seine, au centre du Bassin parisien.'),
    city('Lyon', 4.84, 45.76, 'deuxième aire d’attraction du pays, au confluent du Rhône et de la Saône, carrefour vers la Suisse et l’Italie.', 'Repère au centre-est, sur le Rhône, à l’est du Massif central.'),
    city('Marseille', 5.37, 43.3, 'grand port de la Méditerranée ; avec Fos-sur-Mer, elle forme une zone industrialo-portuaire.', 'Repère sur la côte méditerranéenne, à l’est de l’embouchure du Rhône.'),
    city('Lille', 3.06, 50.63, 'métropole transfrontalière proche de la Belgique, au carrefour de Paris, Londres et Bruxelles.', 'Repère tout au nord, près de la frontière belge.'),
    city('Toulouse', 1.44, 43.6, 'métropole de l’aéronautique et du spatial (Airbus, Centre national d’études spatiales).', 'Repère au sud-ouest, sur la Garonne, au nord des Pyrénées.'),
    city('Bordeaux', -0.58, 44.84, 'métropole atlantique sur la Garonne, rapprochée de Paris par la ligne à grande vitesse ouverte en 2017.', 'Repère à l’ouest, sur la Garonne, près de l’estuaire de la Gironde.'),
    city('Nantes', -1.55, 47.22, 'métropole de l’Ouest sur la Loire, liée au port de Saint-Nazaire dans l’estuaire.', 'Repère à l’ouest, sur la Loire, près de son estuaire.'),
    city('Strasbourg', 7.75, 48.58, 'métropole transfrontalière sur le Rhin, siège du Parlement européen.', 'Repère au nord-est, sur le Rhin, à la frontière allemande.'),
  ],
};

// ---------------------------------------------------------------- France: croquis with an organised legend
const hatch = (id, color) => `<pattern id="${id}" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="7" stroke="${color}" stroke-width="2.2"/></pattern>`;
const ell = ([lon, lat], rx, ry) => { const p = at(lon, lat); return `<ellipse cx="${p.x}" cy="${p.y}" rx="${rx}" ry="${ry}" fill="#e67e22" fill-opacity=".45"/>`; };
const circleAt = ([lon, lat], r) => { const p = at(lon, lat); return `<circle cx="${p.x}" cy="${p.y}" r="${r}" fill="#c0392b" stroke="#fff" stroke-width="1.5"/>`; };
const arrowFr = (from, to) => {
  const a = at(...from); const b = at(...to);
  const ang = Math.atan2(b.y - a.y, b.x - a.x);
  const h = (d, s) => `${r1(b.x - 10 * Math.cos(ang + s * d))} ${r1(b.y - 10 * Math.sin(ang + s * d))}`;
  return `<line x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}" stroke="#2d3436" stroke-width="3"/><path d="M${b.x} ${b.y} L${h(0.5, 1)} L${h(0.5, -1)} Z" fill="#2d3436"/>`;
};
const FAIBLE_DENSITE = [[5.6, 49.3], [4.4, 49.6], [3.2, 47.8], [1.6, 46.4], [0.3, 45], [-0.9, 44], [-0.2, 43.5], [1.6, 44.3], [3.3, 44.4], [4.2, 45.2], [4.6, 46.8], [5.8, 47.8], [6, 48.8]];
const croquis = (heading, map, legend) =>
  `<figure style="margin:0"><strong>${heading}</strong><div style="max-width:24rem;margin:.5rem auto">${map}</div>
    <figcaption style="text-align:left"><strong>Légende</strong>${legend}
      <p class="muted">Croquis schématique d’entraînement : contours approximatifs, sans échelle.</p>
    </figcaption></figure>`;
const legendPart = (heading, entries) => `<p><strong>${heading}</strong></p><ul>${entries.map((entry) => `<li>${entry}</li>`).join('')}</ul>`;

export const FRANCE_CROQUIS = croquis('Des dynamiques territoriales inégales en France métropolitaine',
  svgVisual(FRANCE_VIEWBOX, 'Carte schématique : des zones orange autour de grandes villes et sur certains littoraux ; une bande hachurée du nord-est vers le sud-ouest ; de petits cercles rouges sur les grandes villes et un grand au nord sur Paris ; un trait rouge de Lille à Marseille ; des flèches noires vers la Manche et la Méditerranée.',
    `<defs>${hatch('g3e-fd', '#636e72')}</defs>${FRANCE_SVG}
    ${[[[2.4, 48.8], 32, 22], [[3.1, 50.6], 16, 12], [[4.9, 45.6], 20, 26], [[5.5, 43.4], 46, 12], [[1.4, 43.6], 16, 13], [[-1.2, 46], 16, 42], [[7.6, 48.4], 9, 26]].map(([c, rx, ry]) => ell(c, rx, ry)).join('')}
    <path d="${pathOf(at, FAIBLE_DENSITE)}" fill="url(#g3e-fd)" stroke="#636e72" stroke-width="1"/>
    <path d="${pathOf(at, [[3.06, 50.63], [2.35, 48.86], [4.84, 45.76], [5.37, 43.3]], false)}" fill="none" stroke="#d63031" stroke-width="4" stroke-linecap="round"/>
    ${arrowFr([0.1, 49.5], [-1.6, 50.4])}${arrowFr([4.9, 43.35], [4.6, 42.2])}
    ${circleAt([2.35, 48.86], 12)}${[[4.84, 45.76], [5.37, 43.3], [3.06, 50.63], [1.44, 43.6], [-0.58, 44.84], [-1.55, 47.22], [7.75, 48.58], [7.26, 43.7]].map((c) => circleAt(c, 6)).join('')}`),
  [
    legendPart('I. Des espaces inégalement dynamiques', ['Aplat orange : quelques espaces dynamiques', 'Hachures grises : diagonale des faibles densités']),
    legendPart('II. Des métropoles hiérarchisées', ['Grand cercle rouge : Paris', 'Petits cercles rouges : autres grandes métropoles']),
    legendPart('III. Des territoires reliés', ['Trait rouge : exemple d’axe de transport majeur', 'Flèches noires : ouvertures maritimes']),
  ].join(''));

// ---------------------------------------------------------------- Aire d'attraction (theoretical schema)
export const AIRE_DIAGRAM = {
  title: 'Schéma théorique d’une aire d’attraction d’une ville',
  viewBox: '0 0 520 340',
  caption: 'Schéma théorique inspiré du zonage en aires d’attraction des villes de l’Insee (2020) : les contours réels des pôles et des couronnes sont irréguliers.',
  svg: `${title('Schéma en cercles concentriques d’une aire d’attraction')}<rect x="0" y="0" width="520" height="340" fill="#dff0d8"/>
    <circle cx="260" cy="170" r="140" fill="#f6e58d" stroke="#c9b458"/>
    <circle cx="260" cy="170" r="80" fill="#fab1a0" stroke="#d98b78"/>
    <circle cx="260" cy="170" r="35" fill="#e17055" stroke="#b3523b"/>
    <line x1="260" y1="170" x2="515" y2="58" stroke="#636e72" stroke-width="7" stroke-linecap="round"/>
    <rect x="330" y="215" width="42" height="26" fill="#a29bfe" stroke="#6c5ce7"/>
    ${[[170, 60], [380, 250], [150, 250], [200, 290], [355, 80], [140, 180]].map(([x, y]) => `<rect x="${x - 5}" y="${y - 5}" width="10" height="10" fill="#fff" stroke="#636e72"/>`).join('')}
    ${[[455, 285], [475, 300], [490, 280]].map(([x, y]) => `<rect x="${x - 5}" y="${y - 5}" width="10" height="10" fill="#fff" stroke="#636e72"/>`).join('')}`,
  spots: [
    { x: 260, y: 170, answer: 'Ville-centre', cue: 'Repère au centre du schéma, dans le plus petit cercle.',
      explain: 'Au cœur du pôle, la ville-centre concentre des emplois, des services et des équipements.' },
    { x: 260, y: 112, answer: 'Banlieue', cue: 'Repère dans l’anneau rose qui entoure le cercle central.',
      explain: 'L’anneau rose représente ici les espaces bâtis dans le prolongement de la ville-centre, avant l’habitat plus dispersé de la couronne.' },
    { x: 152, y: 112, answer: 'Couronne périurbaine', cue: 'Repère dans le grand anneau jaune, parmi des maisons dispersées.',
      explain: 'Les petites zones bâties représentent les communes de la couronne : au moins 15 % de leurs actifs occupés travaillent dans le pôle.' },
    { x: 470, y: 312, answer: 'Commune hors de l’aire d’attraction', cue: 'Repère en bas à droite, hors des cercles, sur le fond vert.',
      explain: 'Cette commune est hors du pôle et n’atteint pas le seuil de 15 % d’actifs occupés travaillant dans ce pôle.' },
    { x: 390, y: 113, answer: 'Axe routier des navettes domicile-travail', cue: 'Repère sur la large route grise qui part du centre vers le nord-est.',
      explain: 'La route grise relie le pôle à la couronne et sert aux trajets réguliers entre le logement et le lieu de travail.' },
    { x: 351, y: 228, answer: 'Zone d’activités en périphérie', cue: 'Repère sur le rectangle violet, au sud-est du centre.',
      explain: 'Le rectangle violet représente un regroupement d’entreprises ou de commerces en périphérie.' },
  ],
  extraLabels: ['Zone industrialo-portuaire', 'Mégalopole'],
  explain: 'Le pôle concentre emplois et services. Selon le zonage de l’Insee, chaque commune de la couronne envoie au moins 15 % de ses actifs occupés travailler dans le pôle. Les navettes quotidiennes empruntent notamment les grands axes.',
};

// ---------------------------------------------------------------- Europe (schematic)
// longitude −11…32 → x 0…516 ; latitude 61…34 → y 0…486 (12 px per degree of longitude, 18 of latitude ≈ cos 48°)
export const EUROPE_VIEWBOX = '0 0 516 486';
export const europeXY = (lon, lat) => ({ x: r1((lon + 11) * 12), y: r1((61 - lat) * 18) });
const ePath = (pts, close = true) => pathOf(europeXY, pts, close);
const E_LAND = [
  // Continental Europe, from Galicia, round the North Sea and the Baltic, back along the Mediterranean
  [[-9.3, 43.1], [-8, 43.7], [-6, 43.6], [-4, 43.4], [-1.8, 43.4], [-1.3, 44.6], [-1.2, 45.8], [-2.2, 47.1], [-4.4, 47.8], [-4.7, 48.5], [-3, 48.8], [-1.6, 48.6],
    [-1.9, 49.7], [-1.2, 49.4], [0.2, 49.7], [1.5, 50.2], [1.6, 50.9], [2.5, 51.1], [3.5, 51.4], [4.2, 52], [4.7, 52.9], [5.5, 53.4], [7, 53.6], [8.5, 53.6],
    [8.9, 54.2], [8.6, 55.3], [8.1, 56.6], [8.6, 57.1], [10.5, 57.6], [10.4, 56.6], [10.9, 56.4], [10.2, 55.9], [9.8, 55.2], [10, 54.6], [10.9, 54.2], [12.2, 54.2],
    [13.5, 54.5], [14.2, 53.9], [16, 54.3], [18.6, 54.7], [19.6, 54.4], [21.2, 55.2], [21, 56.5], [21.6, 57.5], [22.6, 57.7], [23.5, 57.1], [24.3, 57.3], [24.4, 58.3],
    [23.5, 58.8], [23.6, 59.3], [25, 59.5], [28, 59.5], [29.5, 60], [33, 60.5], [33, 46.6], [31.5, 46.6], [30.2, 46], [29.7, 45.3], [28.8, 44.6], [28.6, 43.6],
    [27.9, 42.8], [28, 41.9], [29, 41.2], [27.5, 41], [26.2, 40.1], [26, 40.8], [25, 40.95], [24, 40.8], [23, 40.3], [22.6, 40.5], [22.6, 39.9], [23.2, 39.2],
    [22.8, 38.9], [24, 38.2], [23.1, 37.9], [23.2, 37.4], [22.9, 36.4], [22.4, 36.5], [21.7, 36.8], [21.3, 37.6], [21.1, 38.4], [20.8, 39], [20.1, 39.6], [19.4, 40.4],
    [19.4, 41.8], [18.5, 42.5], [17.3, 43.1], [16, 43.5], [15, 44.2], [14.3, 45.2], [13.6, 45.6], [12.3, 45.4], [12.4, 44.4], [13.6, 43.5], [14.6, 42.1], [16.1, 41.4],
    [18.5, 40.2], [17.2, 40.5], [16.5, 39.7], [17.1, 39], [16.5, 38.5], [16, 38], [15.7, 38.3], [15.8, 39.6], [15, 40.2], [14.3, 40.8], [12.5, 41.6], [11.2, 42.4],
    [10.5, 43.2], [9.8, 44.1], [8.6, 44.3], [7.5, 43.8], [6.5, 43.1], [5.4, 43.2], [4.8, 43.35], [4, 43.5], [3.1, 43.1], [3.1, 42.4], [3.2, 41.9], [2, 41.2],
    [0.9, 41], [0, 39.9], [-0.3, 39.4], [0.2, 38.7], [-0.7, 37.6], [-2.1, 36.7], [-4.4, 36.7], [-5.6, 36], [-6.4, 36.8], [-7.4, 37.2], [-8.9, 37], [-8.8, 38.7],
    [-9.5, 38.8], [-8.9, 40.2], [-8.8, 42]],
  // Scandinavia (south), Finland and Russia beyond the frame
  [[5, 62.5], [5, 61], [5.2, 59.5], [5.6, 58.7], [7, 58], [8.5, 58.3], [10.2, 59], [11.1, 59], [11.8, 58.3], [12.6, 56.6], [12.9, 55.5], [14.2, 55.4], [14.4, 56.2],
    [16.4, 56.6], [16.6, 57.8], [18.2, 59.2], [18.6, 60.3], [17.3, 60.7], [17.3, 62.5]],
  [[21.4, 62.5], [21.4, 61], [22, 60.4], [23, 59.9], [25.5, 60.3], [27.8, 60.5], [29.5, 60.2], [33, 60.8], [33, 62.5]],
  // British Isles
  [[-5.7, 50], [1.4, 51.2], [1.7, 52.6], [0.2, 53.5], [-0.3, 54.5], [-1.6, 55.6], [-2, 57], [-1.8, 57.6], [-3.5, 58.6], [-5, 58.6], [-6, 57.5], [-5.6, 56],
    [-4.9, 55], [-3, 54.9], [-3.3, 54], [-3, 53.4], [-4.5, 53.3], [-4.2, 52.3], [-5.2, 51.8], [-3.2, 51.4]],
  [[-6, 52.2], [-6.2, 53.9], [-5.5, 54.5], [-6.4, 55.2], [-8.2, 55.2], [-10, 54.2], [-10.2, 51.6], [-8, 51.6]],
  // Mediterranean islands and Zealand
  [[9.4, 43], [9.6, 42.2], [9.2, 41.4], [8.6, 41.9], [8.7, 42.6]],
  [[8.4, 41], [9.3, 41.2], [9.8, 40.6], [9.6, 39.2], [9, 39], [8.4, 39], [8.5, 40.2]],
  [[12.4, 38.1], [15.6, 38.3], [15.1, 36.7], [12.4, 37.6]],
  [[23.5, 35.5], [26.3, 35.3], [26.3, 35], [23.5, 35.2]],
  [[2.4, 39.6], [3.4, 39.9], [3.3, 39.3], [2.6, 39.5]],
  [[11, 55.3], [12.6, 55.6], [12.5, 56.1], [11.2, 55.9]],
  // Asia Minor and North Africa (frame edges)
  [[26.2, 40.1], [26.9, 39.3], [26.4, 38.3], [27.3, 37.4], [28, 36.7], [30.5, 36.4], [33, 36.2], [33, 41.8], [31.2, 41.1], [29.2, 41.1], [29, 40.4], [27, 40.4]],
  [[-12, 31], [-9.6, 31], [-9.3, 32.6], [-6.8, 34], [-5.9, 35.8], [-5.3, 35.9], [-2, 35.1], [1, 36.5], [3, 36.8], [8, 36.9], [10.2, 37.3], [11, 36.9], [10.3, 35.7],
    [11.1, 35.2], [10.1, 34.2], [11.2, 33.2], [15, 32.3], [20, 31], [20.1, 32.4], [22.5, 32.8], [25, 31.8], [33, 31.3], [33, 30], [-12, 30]],
];
// Metropolitan France, same outline as the 6e France base, drawn on top so the country stands out.
const E_FRANCE = [[2.5, 51.1], [1.6, 50.9], [1.5, 50.2], [0.2, 49.7], [-1.2, 49.4], [-1.9, 49.7], [-1.5, 48.6], [-3, 48.8], [-4.7, 48.5], [-4.4, 48], [-2.5, 47.3],
  [-2.2, 47], [-1.2, 46.2], [-1.2, 45.6], [-1.2, 44.6], [-1.5, 43.4], [0, 42.8], [1.5, 42.5], [3.1, 42.4], [3, 43.2], [4, 43.45], [4.8, 43.35], [5.4, 43.15], [6.5, 43.05],
  [7.5, 43.8], [7, 44.5], [6.6, 45.1], [7, 45.9], [6, 46.2], [6.1, 46.6], [7.3, 47.5], [7.6, 48.3], [8.2, 49], [6.5, 49.5], [5.8, 49.5], [4.8, 50.1], [4.2, 49.95]];

export const EUROPE_SVG = `<rect x="0" y="0" width="516" height="486" fill="${WATER}"/>
  ${E_LAND.map((p) => `<path d="${ePath(p)}" ${LAND}/>`).join('')}
  <path d="${ePath(E_FRANCE)}" fill="#f0c987" stroke="#a88f5a" stroke-width="1.2"/>
  <path d="${ePath([[9.4, 43], [9.6, 42.2], [9.2, 41.4], [8.6, 41.9], [8.7, 42.6]])}" fill="#f0c987" stroke="#a88f5a" stroke-width="1"/>
  <path d="${ePath([[7.6, 47.6], [7.6, 48.3], [8.2, 49], [8.4, 49.8], [7.4, 50.6], [6.9, 51.4], [6.6, 51.9]], false)}" fill="none" stroke="#2e86de" stroke-width="2.2" stroke-linecap="round"/>`;

const eu = (name, lon, lat, explain, hint) => ({ name, ...europeXY(lon, lat), explain, hint });

export const EUROPE_MAP = {
  title: 'Villes et États de l’Europe',
  svg: `${title('Schéma de l’Europe de l’Ouest et du Centre ; la France est en orangé, le Rhin en bleu')}${EUROPE_SVG}`,
  viewBox: EUROPE_VIEWBOX,
  r: 11,
  caption: `${SCHEMA_CAPTION} La France est distinguée par sa couleur ; les frontières des autres États ne sont pas tracées.`,
  places: [
    eu('Paris', 2.35, 48.86, 'capitale de la France et ville mondiale, en bordure de la mégalopole européenne.', 'Repère au nord de la France, dans le Bassin parisien.'),
    eu('Londres', -0.13, 51.51, 'ville mondiale de la mégalopole, hors de l’UE depuis le Brexit (2020).', 'Repère dans le sud-est de la grande île au nord-ouest.'),
    eu('Amsterdam', 4.9, 52.37, 'capitale des Pays-Bas ; son port est relié à la mer du Nord par un canal.', 'Repère non loin du littoral de la mer du Nord, au nord de Bruxelles.'),
    eu('Berlin', 13.4, 52.52, 'capitale de l’Allemagne, État le plus peuplé de l’UE.', 'Repère au nord-est de l’Allemagne, loin de la mer du Nord.'),
    eu('Varsovie', 21.01, 52.23, 'capitale de la Pologne, entrée dans l’UE lors de l’élargissement de 2004.', 'Repère à l’est, dans la grande plaine au sud de la Baltique.'),
    eu('Milan', 9.19, 45.46, 'métropole du nord de l’Italie, extrémité sud de la mégalopole européenne.', 'Repère dans le nord de la péninsule italienne, au sud des Alpes.'),
    eu('Rome', 12.5, 41.9, 'capitale de l’Italie ; les traités de Rome y fondent la CEE en 1957.', 'Repère au centre de la péninsule italienne, côté ouest.'),
    eu('Madrid', -3.7, 40.42, 'capitale de l’Espagne, au centre de la péninsule Ibérique.', 'Repère au centre de la péninsule Ibérique.'),
    eu('Lisbonne', -9.14, 38.72, 'capitale du Portugal, sur la façade atlantique.', 'Repère sur la côte atlantique de la péninsule Ibérique.'),
    eu('Athènes', 23.73, 37.98, 'capitale de la Grèce, au sud-est de l’Union européenne.', 'Repère au sud-est, sur une péninsule de la mer Égée.'),
  ],
};

// Zoom around the four EU seats so the touch targets and their labels fit on a phone.
const institutionsPlace = (...args) => {
  const place = eu(...args);
  return { ...place, x: r1((place.x - 144) * 2), y: r1((place.y - 143) * 2) };
};
export const INSTITUTIONS_MAP = {
  title: 'Les villes sièges d’institutions de l’Union européenne',
  svg: `${title('Zoom sur le nord-est de la France et ses voisins')}<svg width="288" height="254" viewBox="144 143 144 127">${EUROPE_SVG}</svg>`,
  viewBox: '0 0 288 254',
  r: 12,
  caption: `${SCHEMA_CAPTION} Zoom sur le nord-est de la France (en orangé) et ses voisins. Le Rhin est en bleu. Les frontières des autres États ne sont pas tracées.`,
  places: [
    institutionsPlace('Bruxelles', 4.35, 50.85, 'siège de la Commission européenne et du Conseil de l’UE, en Belgique.', 'Le point le plus au nord-ouest, au-delà de la France.'),
    institutionsPlace('Strasbourg', 7.75, 48.58, 'siège du Parlement européen, où se tiennent ses sessions plénières.', 'Le point le plus au sud, au bord du Rhin, côté français.'),
    institutionsPlace('Luxembourg', 6.13, 49.61, 'siège de la Cour de justice de l’Union européenne.', 'Point à la frontière nord-est de la France, à l’ouest du Rhin.'),
    institutionsPlace('Francfort', 8.68, 50.11, 'siège de la Banque centrale européenne, en Allemagne.', 'Le point le plus à l’est, au-delà du Rhin.'),
  ],
};

export const AIRBUS_MAP = {
  title: 'Les sites européens d’un espace productif : l’aéronautique',
  svg: `${title('Schéma de l’Europe de l’Ouest ; la France est en orangé')}${EUROPE_SVG}`,
  viewBox: EUROPE_VIEWBOX,
  r: 16,
  caption: `${SCHEMA_CAPTION} Sites choisis d’après les présentations publiques d’Airbus.`,
  places: [
    eu('Toulouse', 1.44, 43.6, 'assemblage final d’avions et siège d’Airbus, au cœur d’un système productif régional.', 'Repère dans le sud-ouest de la France, au nord des Pyrénées.'),
    eu('Saint-Nazaire', -2.2, 47.27, 'fabrication de grands tronçons de fuselage, dans l’estuaire de la Loire.', 'Repère sur la façade atlantique française, à l’embouchure de la Loire.'),
    eu('Hambourg', 10, 53.55, 'deuxième grand site d’assemblage final en Europe, sur l’Elbe.', 'Repère dans le nord de l’Allemagne, près de la mer du Nord.'),
    eu('Broughton', -2.98, 53.17, 'fabrication des ailes, au pays de Galles (Royaume-Uni).', 'Repère sur la grande île, côté ouest, face à l’Irlande.'),
    eu('Getafe', -3.73, 40.3, 'fabrication de structures (empennages), près de Madrid en Espagne.', 'Repère au centre de la péninsule Ibérique.'),
  ],
};

// ---------------------------------------------------------------- Europe: croquis with an organised legend
const MEGALOPOLE = [[-2.5, 53.8], [0.5, 53.6], [4.8, 52.8], [8.5, 52.3], [9.6, 50], [9.8, 47.6], [11.5, 45.6], [10.8, 44.6], [8.6, 44.9], [7.2, 45.6], [6.6, 47.1],
  [5.4, 48.9], [3, 50.2], [0.5, 51], [-2.6, 51.4]];
const star = (lon, lat) => {
  const { x, y } = europeXY(lon, lat);
  const pts = Array.from({ length: 10 }, (_, i) => { const a = -Math.PI / 2 + (i * Math.PI) / 5; const r = i % 2 ? 3.4 : 8; return `${r1(x + r * Math.cos(a))} ${r1(y + r * Math.sin(a))}`; });
  return `<path d="M${pts.join(' L')} Z" fill="#0652dd" stroke="#fff" stroke-width="1"/>`;
};
const square = (lon, lat) => { const { x, y } = europeXY(lon, lat); return `<rect x="${x - 6}" y="${y - 6}" width="12" height="12" fill="#2d3436"/>`; };
const RHIN_SUP = europeXY(7.8, 48.2);

export const EUROPE_CROQUIS = croquis('Un cœur urbain et des lieux de coopération dans l’ouest de l’Europe',
  svgVisual(EUROPE_VIEWBOX, 'Croquis schématique de l’Europe de l’Ouest : une bande hachurée va du sud de l’Angleterre au nord de l’Italie ; des étoiles bleues se groupent entre la mer du Nord et le Rhin ; un carré noir marque Paris et un autre Londres ; un cercle vert en tirets entoure le Rhin près de Strasbourg. La France métropolitaine est en orangé.',
    `<defs>${hatch('g3e-mega', '#e67e22')}</defs>${EUROPE_SVG}
    <path d="${ePath(MEGALOPOLE)}" fill="url(#g3e-mega)" stroke="#e67e22" stroke-width="2"/>
    <circle cx="${RHIN_SUP.x}" cy="${RHIN_SUP.y}" r="26" fill="none" stroke="#27ae60" stroke-width="3" stroke-dasharray="6 4"/>
    ${square(2.35, 48.86)}${square(-0.13, 51.51)}${star(4.35, 50.85)}${star(7.75, 48.58)}${star(6.13, 49.61)}${star(8.68, 50.11)}`),
  [
    legendPart('I. Un cœur européen', ['Hachures orange : mégalopole européenne', 'Carrés noirs : métropoles mondiales (Paris, Londres)']),
    legendPart('II. Des lieux de coopération', ['Étoiles bleues : villes sièges d’institutions de l’UE', 'Cercle vert en tirets : région transfrontalière du Rhin supérieur']),
    '<p><strong>Repères :</strong> France métropolitaine en orangé, Rhin en bleu.</p>',
  ].join(''));

// ---------------------------------------------------------------- DROM: world locator + Antilles inset
// Crop of the 6e world base (lon −100…80, lat 55…−40) drawn at ×2: X = (wx − 142) × 2, Y = (wy − 60) × 2.
const dromXY = (lon, lat) => { const w = worldXY(lon, lat); return { x: r1((w.x - 142) * 2), y: r1((w.y - 60) * 2) }; };
// Antilles inset, about 50 px per degree, centred on lon −61.2, lat 15.45.
const antXY = (lon, lat) => ({ x: r1(235 + (lon + 61.2) * 50), y: r1(90 - (lat - 15.45) * 50) });
const antPath = (pts) => pathOf(antXY, pts);
const ANTILLES_REAL = dromXY(-61.3, 15.4);

const DROM_SVG = `<svg x="0" y="0" width="640" height="380" viewBox="142 60 320 190">${WORLD_SVG}</svg>
  <line x1="${ANTILLES_REAL.x}" y1="${ANTILLES_REAL.y}" x2="178" y2="152" stroke="#2d3436" stroke-width="1.5" stroke-dasharray="4 3"/>
  <circle cx="${ANTILLES_REAL.x}" cy="${ANTILLES_REAL.y}" r="4" fill="none" stroke="#2d3436" stroke-width="1.5"/>
  <rect x="175" y="22" width="122" height="132" fill="${WATER}" stroke="#2d3436" stroke-width="2"/>
  <text x="236" y="148" font-size="10" text-anchor="middle" fill="#2d3436">encart agrandi</text>
  <path d="${antPath([[-61.8, 16.3], [-61.55, 16.35], [-61.55, 16.0], [-61.7, 15.95], [-61.8, 16.1]])}" ${LAND}/>
  <path d="${antPath([[-61.55, 16.25], [-61.55, 16.5], [-61.45, 16.5], [-61.2, 16.3], [-61.35, 16.2]])}" ${LAND}/>
  <path d="${antPath([[-61.33, 16.0], [-61.2, 16.0], [-61.2, 15.88], [-61.33, 15.88]])}" ${LAND}/>
  <path d="${antPath([[-61.48, 15.6], [-61.25, 15.6], [-61.25, 15.2], [-61.4, 15.2]])}" fill="#dfe6e9" stroke="#b2bec3"/>
  <path d="${antPath([[-61.22, 14.88], [-60.95, 14.85], [-60.82, 14.6], [-60.85, 14.4], [-61.08, 14.45], [-61.08, 14.55], [-61.25, 14.75]])}" ${LAND}/>`;

const drom = (name, xy, explain, hint) => ({ name, ...xy, explain, hint });

export const DROM_MAP = {
  title: 'La France ultramarine : les cinq DROM et l’Hexagone',
  svg: `${title('Schéma du monde de l’Amérique à l’océan Indien, avec un encart agrandi sur les Antilles')}${DROM_SVG}`,
  viewBox: '0 0 640 380',
  r: 15,
  caption: 'Schéma de localisation sur un fond du monde simplifié (contours approximatifs). L’encart des Antilles est agrandi : il n’est pas à la même échelle que le reste de la carte. Repères placés d’après les coordonnées géographiques.',
  places: [
    drom('Guadeloupe', antXY(-61.55, 16.2), 'archipel des Antilles, en forme de papillon (Basse-Terre et Grande-Terre) ; DROM.', 'Dans l’encart agrandi, l’île la plus au nord, formée de deux ailes.'),
    drom('Martinique', antXY(-61.02, 14.65), 'île des Antilles au sud de la Dominique (État indépendant) ; DROM.', 'Dans l’encart agrandi, l’île la plus au sud.'),
    drom('Guyane', dromXY(-53.1, 4), 'seul DROM continental, en Amérique du Sud ; le Centre spatial guyanais est à Kourou.', 'Repère sur la côte nord-est de l’Amérique du Sud.'),
    drom('Mayotte', dromXY(45.1, -12.8), 'territoire de l’archipel des Comores, devenu département en 2011 puis Département-Région en 2026.', 'Repère dans l’océan Indien, au nord-ouest de Madagascar.'),
    drom('La Réunion', dromXY(55.5, -21.1), 'île volcanique de l’océan Indien, à l’est de Madagascar ; DROM.', 'Repère dans l’océan Indien, à l’est de Madagascar.'),
    drom('Hexagone (France continentale)', dromXY(2.5, 46.5), 'partie continentale de la France métropolitaine. La France métropolitaine comprend aussi la Corse et d’autres îles.', 'Repère sur le continent européen, à l’ouest, en haut de la carte.'),
  ],
};

// ---------------------------------------------------------------- Mayotte (schematic, local scale)
const mXY = (lon, lat) => ({ x: r1((lon - 44.93) * 760 + 40), y: r1((-12.6 - lat) * 760 + 12) });
const mPath = (pts, close = true) => pathOf(mXY, pts, close);
const MAMOUDZOU = mXY(45.227, -12.781);
const DZAOUDZI = mXY(45.277, -12.787);

export const MAYOTTE_DIAGRAM = {
  title: 'Schéma de Mayotte et de son lagon',
  viewBox: '0 0 520 360',
  caption: 'Schéma simplifié de Mayotte (contours approximatifs, sans mesure possible). Pour une carte exacte : IGN, Géoportail. Le nord est en haut.',
  svg: `${title('Schéma de Mayotte : deux îles dans un lagon bordé par une barrière de corail')}<rect x="0" y="0" width="520" height="360" fill="${WATER}"/>
    <path d="${mPath([[44.97, -12.62], [45.12, -12.63], [45.25, -12.7], [45.32, -12.76], [45.31, -12.86], [45.25, -12.97], [45.2, -13.04], [45.08, -13.03], [44.99, -12.95], [44.98, -12.82], [44.96, -12.7]])}" fill="#b8ecf2" stroke="#e17055" stroke-width="4" stroke-dasharray="9 4"/>
    <path d="${mPath([[45.04, -12.64], [45.1, -12.69], [45.14, -12.72], [45.19, -12.74], [45.22, -12.77], [45.23, -12.8], [45.21, -12.84], [45.22, -12.9], [45.2, -12.95], [45.18, -12.99], [45.13, -13], [45.1, -12.97], [45.07, -12.94], [45.09, -12.9], [45.06, -12.87], [45.1, -12.83], [45.08, -12.79], [45.05, -12.76], [45.06, -12.71], [45.03, -12.68]])}" ${LAND}/>
    <path d="${mPath([[45.26, -12.76], [45.29, -12.77], [45.3, -12.8], [45.28, -12.82], [45.26, -12.8]])}" ${LAND}/>
    <circle cx="${MAMOUDZOU.x}" cy="${MAMOUDZOU.y}" r="7" fill="#636e72"/>
    <line x1="${MAMOUDZOU.x}" y1="${MAMOUDZOU.y}" x2="${DZAOUDZI.x}" y2="${DZAOUDZI.y}" stroke="#2d3436" stroke-width="2" stroke-dasharray="3 3"/>
    <rect x="${mXY(45.27, -12.8).x}" y="${mXY(45.27, -12.8).y}" width="18" height="4" fill="#636e72"/>
    <path d="M60 40 L22 14" stroke="#2d3436" stroke-width="4"/><path d="M14 9 L30 12 L22 22 Z" fill="#2d3436"/>
    <g transform="translate(470 40)"><path d="M0 -22 L8 0 L0 -6 L-8 0 Z" fill="#2d3436"/><text x="0" y="16" font-size="14" font-weight="bold" text-anchor="middle" fill="#2d3436">N</text></g>`,
  spots: [
    { ...mXY(45.13, -12.86), answer: 'Grande-Terre', cue: 'Repère au milieu de la plus grande île.',
      explain: 'Grande-Terre est la plus vaste et la plus peuplée des îles de Mayotte. Mamoudzou est sur sa côte est.' },
    { ...mXY(45.285, -12.805), answer: 'Petite-Terre (aéroport de Pamandzi)', cue: 'Repère sur la petite île à l’est, où une piste est dessinée.',
      explain: 'La piste représente l’aéroport de Pamandzi, sur Petite-Terre. Une barge relie cette île à Grande-Terre.' },
    { ...MAMOUDZOU, answer: 'Mamoudzou, chef-lieu', cue: 'Repère sur la côte est de la grande île, au départ d’une liaison en pointillés.',
      explain: 'Le point marque Mamoudzou, le chef-lieu. Les pointillés indiquent la liaison maritime vers Petite-Terre.' },
    { x: 110, y: 250, answer: 'Lagon', cue: 'Repère dans l’eau claire entre la côte ouest et la ligne en tirets.',
      explain: 'Le lagon est l’étendue d’eau entre la côte et la barrière de corail, qui l’abrite de la houle du large.' },
    { ...mXY(45.25, -12.97), answer: 'Barrière de corail', cue: 'Repère sur la ligne en tirets orange, au sud-est.',
      explain: 'Les tirets orange figurent le récif qui sépare le lagon des eaux du large.' },
    { x: 40, y: 26, answer: 'Direction d’Anjouan (Union des Comores)', cue: 'Repère sur la flèche noire qui part vers le nord-ouest.',
      explain: 'La flèche indique la direction d’Anjouan, île de l’Union des Comores, au nord-ouest de Mayotte.' },
  ],
  extraLabels: ['Direction de Madagascar', 'Grand port de commerce mondial'],
  explain: 'Grande-Terre et Petite-Terre, les deux principales îles de Mayotte, sont reliées par une barge. Mamoudzou est le chef-lieu, l’aéroport est à Pamandzi. Le lagon est abrité par un récif. Au nord-ouest, l’île d’Anjouan appartient à l’État voisin, l’Union des Comores.',
};

// ---------------------------------------------------------------- Strasbourg–Kehl (schematic, local scale)
export const STRASBOURG_KEHL_DIAGRAM = {
  title: 'Schéma de l’agglomération transfrontalière Strasbourg–Kehl',
  viewBox: '0 0 520 340',
  caption: 'Schéma sans échelle : positions relatives simplifiées (le centre de Strasbourg est à environ 4 km du Rhin). Pour une carte exacte : IGN, Géoportail.',
  svg: `${title('Schéma de Strasbourg à l’ouest du Rhin et de Kehl à l’est')}<rect x="0" y="0" width="520" height="340" fill="#f3e3b5"/>
    <path d="M20 40 L290 30 L295 320 L30 320 Z" fill="#dfe6e9"/>
    <path d="M350 140 L480 130 L490 270 L352 280 Z" fill="#dfe6e9"/>
    <ellipse cx="150" cy="190" rx="48" ry="30" fill="#b2bec3" stroke="#636e72"/>
    <path d="M100 205 C120 235 180 235 200 205" fill="none" stroke="#2e86de" stroke-width="3"/>
    <rect x="248" y="70" width="44" height="80" fill="#95a5a6"/><rect x="258" y="80" width="10" height="60" fill="#8ec5f0"/><rect x="274" y="80" width="10" height="60" fill="#8ec5f0"/>
    <rect x="248" y="245" width="44" height="70" fill="#95a5a6"/><rect x="258" y="255" width="24" height="50" fill="#8ec5f0"/>
    <ellipse cx="190" cy="80" rx="22" ry="14" fill="#74b9ff" stroke="#0652dd" stroke-width="2"/>
    <path d="M335 0 C320 90 330 180 318 260 C312 300 314 320 312 340" fill="none" stroke="#2e86de" stroke-width="24"/>
    <path d="M335 0 C320 90 330 180 318 260 C312 300 314 320 312 340" fill="none" stroke="#c0392b" stroke-width="2" stroke-dasharray="8 5"/>
    <rect x="296" y="199" width="50" height="12" fill="#636e72"/>
    <polyline points="150,190 220,205 300,205 345,205 400,200 430,180" fill="none" stroke="#e84393" stroke-width="5" stroke-linejoin="round"/>
    ${[[150, 190], [220, 205], [300, 205], [400, 200], [430, 180]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4" fill="#fff" stroke="#e84393" stroke-width="2"/>`).join('')}
    <text x="110" y="334" font-size="13" font-weight="bold" fill="#2d3436">FRANCE</text>
    <text x="380" y="334" font-size="13" font-weight="bold" fill="#2d3436">ALLEMAGNE</text>
    <g transform="translate(480 40)"><path d="M0 -22 L8 0 L0 -6 L-8 0 Z" fill="#2d3436"/><text x="0" y="16" font-size="14" font-weight="bold" text-anchor="middle" fill="#2d3436">N</text></g>`,
  spots: [
    { x: 330, y: 40, answer: 'Le Rhin, frontière franco-allemande', cue: 'Repère sur le large ruban bleu, doublé de tirets rouges, en haut du schéma.',
      explain: 'Le ruban bleu représente le Rhin. Les tirets rouges indiquent qu’il marque ici la frontière entre la France et l’Allemagne.' },
    { x: 150, y: 190, answer: 'Centre de Strasbourg (Grande Île)', cue: 'Repère sur la tache grise entourée d’une rivière, à l’ouest.',
      explain: 'Le centre historique de Strasbourg se trouve sur la Grande Île, entourée par l’Ill et le canal du Faux-Rempart, à l’ouest du Rhin.' },
    { x: 420, y: 235, answer: 'Kehl (Allemagne)', cue: 'Repère dans l’espace bâti à l’est du ruban bleu.',
      explain: 'Kehl est la ville allemande sur la rive est du Rhin, en face de Strasbourg.' },
    { x: 240, y: 205, answer: 'Ligne D du tramway transfrontalier', cue: 'Repère sur la ligne rose ponctuée de stations, qui traverse le pont.',
      explain: 'La ligne rose relie les stations de Strasbourg à celles de Kehl : le tram franchit la frontière depuis 2017.' },
    { x: 190, y: 80, answer: 'Parlement européen', cue: 'Repère sur le bâtiment bleu, au nord du centre.',
      explain: 'Le bâtiment représente le Parlement européen : Strasbourg est le siège de cette institution et y accueille ses sessions plénières ordinaires.' },
    { x: 270, y: 110, answer: 'Port autonome de Strasbourg', cue: 'Repère sur les bassins le long de la rive ouest du ruban bleu, au nord.',
      explain: 'Les bassins aménagés près du Rhin appartiennent au port fluvial qui relie Strasbourg aux réseaux de transport de marchandises.' },
  ],
  extraLabels: ['Commission européenne', 'Aéroport international'],
  explain: 'Depuis 2017, la ligne D du tramway franchit le Rhin et relie le centre de Strasbourg à Kehl : un aménagement transfrontalier au quotidien. Le port fluvial et le Parlement européen montrent que le même lieu se lit aussi aux échelles des échanges et des institutions de l’UE.',
};

// ---------------------------------------------------------------- Figurés (cartographic language)
export const FIGURES_VISUAL = svgVisual('0 0 520 120', 'Quatre figurés : A un point rouge, B un aplat de couleur orange, C une flèche noire, D des hachures grises.',
  `<defs>${hatch('g3e-fig', '#636e72')}</defs>
  ${['A', 'B', 'C', 'D'].map((l, i) => `<rect x="${8 + i * 128}" y="8" width="120" height="104" rx="10" fill="#fff" stroke="#b2bec3"/><text x="${22 + i * 128}" y="30" font-size="16" font-weight="bold" fill="${INK}">${l}</text>`).join('')}
  <circle cx="68" cy="68" r="12" fill="#c0392b"/>
  <rect x="160" y="44" width="80" height="50" fill="#e67e22" fill-opacity=".6"/>
  <line x1="286" y1="70" x2="350" y2="70" stroke="#2d3436" stroke-width="5"/><path d="M366 70 L346 58 L346 82 Z" fill="#2d3436"/>
  <rect x="416" y="44" width="80" height="50" fill="url(#g3e-fig)" stroke="#636e72"/>`);
