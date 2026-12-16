import { activity, chapter, choice, num, quiz, range, svg, text } from './outils.js';

const TABLE = 'Tableaux simples';
const CROSS = 'Tableaux à double entrée';
const CHART = 'Diagrammes en barres';

function table(caption, heading, rows) {
  const headers = heading.map(label => `<th scope="col">${label}</th>`).join('');
  const body = rows.map(([label, ...cells]) =>
    `<tr><th scope="row">${label}</th>${cells.map(value => `<td>${value}</td>`).join('')}</tr>`).join('');
  return `<table class="ptable"><caption>${caption}</caption><thead><tr>${headers}</tr></thead><tbody>${body}</tbody></table>`;
}

const tables = range(18).map(i => {
  const apples = 3 + i;
  const pears = 2 + i * 2;
  const plums = 1 + i % 5;
  const visual = table('Les fruits du goûter', ['Fruit', 'Nombre'],
    [['Pommes', apples], ['Poires', pears], ['Prunes', plums]]);
  if (i % 3 === 0) {
    return num(TABLE, 'Combien de pommes dans le tableau ?', apples,
      `Lis la ligne « Pommes » : ${apples}.`, visual, 'pommes');
  }
  if (i % 3 === 1) {
    return num(TABLE, 'Combien de fruits en tout ?', apples + pears + plums,
      `Ajoute les trois lignes : ${apples} + ${pears} + ${plums} = ${apples + pears + plums}.`, visual, 'fruits');
  }
  return choice(TABLE, 'Quel fruit est le plus nombreux ?', 'Les poires', ['Les pommes', 'Les prunes'],
    `Les poires sont ${pears}. C’est le plus grand nombre du tableau.`, visual);
});

const cross = range(24).map(i => {
  const mondayBooks = 8 + i;
  const mondayComics = 3 + i % 4;
  const tuesdayBooks = 10 + Math.floor(i / 2);
  const tuesdayComics = 3 + i % 6;
  const missing = i % 3 === 2;
  const total = tuesdayBooks + tuesdayComics;
  const visual = table('Prêts à la bibliothèque', ['Jour', 'Romans', 'BD', 'Total'],
    [['Lundi', mondayBooks, mondayComics, mondayBooks + mondayComics], ['Mardi', tuesdayBooks, missing ? '?' : tuesdayComics, total]]);
  if (missing) {
    return num(CROSS, 'Complète la case « ? » : combien de BD mardi ?', tuesdayComics,
      `Mardi, ${total} prêts dont ${tuesdayBooks} romans. Il reste ${total} − ${tuesdayBooks} = ${tuesdayComics} BD.`, visual, 'BD');
  }
  if (i % 3 === 0) {
    return num(CROSS, 'Combien de romans ont été prêtés lundi ?', mondayBooks,
      `Suis la ligne « Lundi » et la colonne « Romans ». Elles se croisent sur ${mondayBooks}.`, visual, 'romans');
  }
  return num(CROSS, 'Combien de BD ont été prêtées les deux jours ?', mondayComics + tuesdayComics,
    `Dans la colonne « BD », on lit ${mondayComics} puis ${tuesdayComics}. On additionne.`, visual, 'BD');
});

function diagram(labels, values) {
  const maximum = 10;
  const scale = 12;
  const bottom = 140;
  const grid = range(maximum + 1).map(i => {
    const y = bottom - i * scale;
    return `<path d="M37 ${y}h222" stroke="#a9bacb"/>${text(23, y + 4, i, 10)}`;
  }).join('');
  const bars = labels.map((label, i) => {
    const x = 70 + i * 73;
    const height = values[i] * scale;
    return `<rect x="${x - 16}" y="${bottom - height}" width="32" height="${height}" fill="#9bd1e7" stroke="#245477" stroke-width="2"/>
      ${text(x, 158, label, 11)}`;
  }).join('');
  return svg(270, 167, `Nombre de votes : ${labels.map((label, i) => `${label}, ${values[i]}`).join(' ; ')}.`, grid + bars);
}

const charts = range(24).map(i => {
  const a = i % 6 + 2;
  const b = Math.floor(i / 6) + 1;
  const c = 8 + i % 3;
  const visual = diagram(['Balade', 'Jeu', 'Lecture'], [a, b, c]);
  if (i % 3 === 0) {
    return num(CHART, 'Combien d’élèves ont voté pour la balade ?', a,
      `La barre « Balade » monte jusqu’à ${a}.`, visual, 'élèves');
  }
  if (i % 3 === 1) {
    return choice(CHART, 'Quelle activité a reçu le plus de votes ?', 'Lecture', ['Balade', 'Jeu'],
      `La barre « Lecture » est la plus haute : ${c} votes.`, visual);
  }
  return num(CHART, 'Combien de votes de plus pour la lecture que pour le jeu ?', c - b,
    `Lis ${c} pour « Lecture » et ${b} pour « Jeu ». L’écart est ${c} − ${b} = ${c - b}.`, visual, 'votes');
});

const votes = range(18).map(i => {
  const labels = ['Balade', 'Jeu', 'Lecture'];
  const smallest = 1 + Math.floor(i / 3);
  const ordered = range(3).map(rank => (i + rank) % 3);
  const values = labels.map((_, j) => smallest + 2 * ordered.indexOf(j));
  return {
    title: `Range du moins au plus de votes.<br>${diagram(labels, values)}`,
    steps: ordered.map(j => labels[j]),
    explain: `Lis la hauteur des barres : ${ordered.map(j => `${labels[j]} (${values[j]})`).join(', ')}.`,
  };
});

export default chapter('donnees', 'Tableaux et diagrammes', 'Données', 'chart', [
  quiz('donnees-tableau', 'Lis un tableau', 'chart', TABLE, tables),
  quiz('donnees-double', 'Croise ligne et colonne', 'chart', CROSS, cross),
  quiz('donnees-barres', 'Lis les barres', 'chart', CHART, charts),
  activity('donnees-classement', 'Classe les activités', 'chart', CHART, 'order', {
    sequences: votes, count: 4,
  }),
]);
