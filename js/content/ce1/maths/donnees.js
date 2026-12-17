import { activity, chapter, choice, num, quiz, range, svg, text } from './outils.js';

const TABLE = 'Tableaux simples';
const CROSS = 'Tableaux à double entrée';
const CHART = 'Diagrammes en barres';
const fruits = ['Pommes', 'Poires', 'Prunes'];
const activities = ['Balade', 'Jeu', 'Lecture'];

function table(caption, heading, rows) {
  const headers = heading.map(label => `<th scope="col">${label}</th>`).join('');
  const body = rows.map(([label, ...cells]) =>
    `<tr><th scope="row">${label}</th>${cells.map(value => `<td>${value}</td>`).join('')}</tr>`).join('');
  return `<table class="ptable"><caption>${caption}</caption><thead><tr>${headers}</tr></thead><tbody>${body}</tbody></table>`;
}

const tables = range(18).map(i => {
  const offset = Math.floor(i / 3) % fruits.length;
  const values = [3 + i, 4 + i * 2, 1 + i % 5];
  const fruitAt = rank => fruits[(offset + rank) % fruits.length];
  const visual = table('Les fruits du goûter', ['Fruit', 'Nombre'],
    fruits.map((fruit, j) => [fruit, values[(j - offset + fruits.length) % fruits.length]]));
  if (i % 3 === 0) {
    const fruit = fruitAt(0);
    return num(TABLE, `Combien de ${fruit.toLowerCase()} dans le tableau ?`, values[0],
      `Lis la ligne « ${fruit} » : ${values[0]}.`, visual);
  }
  if (i % 3 === 1) {
    const total = values.reduce((sum, value) => sum + value, 0);
    return num(TABLE, 'Combien de fruits en tout ?', total,
      `Ajoute les nombres des trois lignes : ${values.join(' + ')} = ${total}.`, visual, 'fruits');
  }
  return choice(TABLE, 'Quel fruit a-t-on préparé en plus grande quantité ?', fruitAt(1), [fruitAt(0), fruitAt(2)],
    `Compare les trois quantités. ${values[1]} est le plus grand nombre : il se trouve sur la ligne « ${fruitAt(1)} ».`, visual);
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
    `Dans la colonne « BD », on lit ${mondayComics} pour lundi et ${tuesdayComics} pour mardi : ${mondayComics} + ${tuesdayComics} = ${mondayComics + tuesdayComics}.`, visual, 'BD');
});

function diagram(labels, values, unit = 1) {
  const maximum = 10;
  const scale = 12;
  const bottom = 140;
  const grid = range(maximum + 1).map(i => {
    const y = bottom - i * scale;
    return `<path d="M37 ${y}h222" stroke="#a9bacb"/>${text(23, y + 4, i * unit, 10)}`;
  }).join('');
  const bars = labels.map((label, i) => {
    const x = 70 + i * 73;
    const height = values[i] * scale;
    return `<rect x="${x - 16}" y="${bottom - height}" width="32" height="${height}" fill="#9bd1e7" stroke="#245477" stroke-width="2"/>
      ${text(x, 158, label, 11)}`;
  }).join('');
  return svg(270, 167, `Nombre de votes : ${labels.map((label, i) => `${label}, ${values[i] * unit}`).join(' ; ')}.`, grid + bars);
}

const charts = range(24).map(i => {
  const unit = Math.floor(i / 3) % 2 + 1;
  const offset = Math.floor(i / 6) % activities.length;
  const labels = activities.map((_, j) => activities[(offset + j) % activities.length]);
  const values = [i % 6 + 2, Math.floor(i / 6) + 1, 8 + i % 3];
  const [a, b, c] = values.map(value => value * unit);
  const visual = diagram(labels, values, unit);
  if (i % 3 === 0) {
    return num(CHART, `Combien d’élèves ont voté pour « ${labels[0]} » ?`, a,
      `Pars du haut de la barre « ${labels[0]} » et lis la graduation à gauche : ${a}.`, visual, 'élèves');
  }
  if (i % 3 === 1) {
    return choice(CHART, 'Quelle activité a reçu le plus de votes ?', labels[2], labels.slice(0, 2),
      `La barre « ${labels[2]} » est la plus haute : ${c} votes.`, visual);
  }
  return num(CHART, `Combien de votes de plus pour « ${labels[2]} » que pour « ${labels[1]} » ?`, c - b,
    `Lis ${c} pour « ${labels[2]} » et ${b} pour « ${labels[1]} ». L’écart est ${c} − ${b} = ${c - b}.`, visual, 'votes');
});

const votes = range(18).map(i => {
  const smallest = 1 + Math.floor(i / 3);
  const first = i % 3;
  const direction = Math.floor(i / 3) % 2 ? 2 : 1;
  const ordered = range(3).map(rank => (first + rank * direction) % 3);
  const values = activities.map((_, j) => smallest + 2 * ordered.indexOf(j));
  return {
    title: 'Range les activités du moins au plus de votes.',
    visual: diagram(activities, values),
    steps: ordered.map(j => activities[j]),
    explain: `Lis la hauteur des barres : ${ordered.map(j => `${activities[j]} (${values[j]})`).join(', ')}.`,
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
