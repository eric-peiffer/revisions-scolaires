import { soundExample } from '../../../sound-example.js';

const topic = 'Hauteurs et rythmes à l’oreille';
const grave = 262;
const medium = 392;
const aigu = 523;
const bref = 0.18;
const long = 0.48;

const levels = { [grave]: 1, [medium]: 2, [aigu]: 3 };
const durationText = (seconds) => `${String(seconds).replace('.', ',')} s`;

function score(notes) {
  let x = 4;
  const bars = notes.map(([frequency, duration]) => {
    const width = Math.round(duration * 90);
    const y = 44 - (levels[frequency] || 0) * 12;
    const bar = frequency ? `<rect x="${x}" y="${y}" width="${width}" height="7" rx="3"/>` : '';
    x += width + 7;
    return bar;
  });
  const description = notes.map(([frequency, duration]) =>
    frequency ? `Niveau ${levels[frequency]}, ${durationText(duration)}` : `Pause, ${durationText(duration)}`).join(' ; ');
  return `Lis de gauche à droite : plus une barre est haute sur le dessin, plus le son est aigu.
    Sa longueur représente sa durée.
    <svg role="img" aria-label="${description}" viewBox="0 0 ${x} 39"
      style="display:block;width:min(100%, ${x * 1.6}px);margin:.4em auto" fill="currentColor">
      ${bars.join('')}
    </svg>`;
}

function question(ask, notes, choices, explain) {
  return {
    kind: 'mcq', topic, choices, answer: 0, explain,
    prompt: `${ask}${soundExample(notes, score(notes))}`,
  };
}

const questions = [
  question('La deuxième note est-elle plus aiguë ou plus grave que la première ?',
    [[grave, bref], [aigu, bref]],
    ['Plus aiguë', 'Plus grave', 'De même hauteur'],
    'La deuxième note sonne plus haut : elle est plus aiguë.'),
  question('Dans quel sens vont les trois notes ?',
    [[aigu, bref], [medium, bref], [grave, bref]],
    ['Elles descendent', 'Elles montent', 'Elles restent à la même hauteur'],
    'On passe de l’aigu vers le grave, par étapes : les notes descendent.'),
  question('Quelle note est la plus aiguë ?',
    [[grave, bref], [aigu, bref], [medium, bref]],
    ['La deuxième', 'La première', 'La troisième'],
    'La deuxième note est celle qui sonne le plus haut ; c’est la plus aiguë.'),
  question('Quelle note est la plus grave ?',
    [[medium, bref], [aigu, bref], [grave, bref]],
    ['La troisième', 'La deuxième', 'La première'],
    'La dernière note sonne le plus bas. En musique, on dit qu’elle est la plus grave.'),
  question('Quelles notes ont exactement la même hauteur ?',
    [[medium, bref], [grave, bref], [medium, bref]],
    ['La première et la troisième', 'La première et la deuxième', 'La deuxième et la troisième'],
    'Le son du début revient à la fin : les notes 1 et 3 ont la même hauteur.'),
  question('Que change-t-on entre ces deux sons ?',
    [[medium, bref], [medium, long]],
    ['La durée seulement', 'La hauteur seulement', 'La hauteur et la durée'],
    'Le deuxième son dure plus longtemps, mais il garde la même hauteur.'),
  question('Quel son dure le plus longtemps ?',
    [[medium, bref], [medium, long], [medium, bref]],
    ['Celui du milieu', 'Celui du début', 'Celui de la fin'],
    'La note du milieu dure plus longtemps que les deux autres, même si les trois ont la même hauteur.'),
  question('Combien de sons brefs entends-tu avant le son long ?',
    [[medium, bref], [medium, bref], [medium, long]],
    ['Deux', 'Un', 'Trois'],
    'Tu entends deux sons courts puis un son long : ta-ta-taaa.'),
  question('Quelle suite de durées correspond à cet extrait ?',
    [[medium, long], [medium, bref], [medium, bref], [medium, long]],
    ['Long, bref, bref, long', 'Bref, long, long, bref', 'Long, long, bref, bref'],
    'L’extrait commence et finit par un son long. Entre les deux, tu entends deux sons brefs.'),
  question('Où se trouve la seule note brève de cet extrait ?',
    [[medium, long], [medium, long], [medium, bref]],
    ['À la fin', 'Au milieu', 'Au début'],
    'Les deux premières notes durent davantage. La toute dernière s’arrête vite.'),
  question('Entre quels sons entends-tu la grande pause ?',
    [[medium, bref], [medium, bref], [0, long], [medium, bref]],
    ['Entre le deuxième et le troisième', 'Entre le premier et le deuxième', 'Il n’y a pas de grande pause'],
    'Un silence sépare la paire de petits sons et le dernier son. Un silence compte aussi dans un rythme.'),
  question('Quel groupe de sons est répété à l’identique ?',
    [[medium, bref], [medium, long], [0, long], [medium, bref], [medium, long]],
    ['Bref, puis long', 'Long, puis bref', 'Bref, puis bref'],
    'De chaque côté de la pause, on retrouve la même suite de durées : bref puis long.'),
  question('La note la plus aiguë est-elle brève ou longue ?',
    [[aigu, bref], [grave, long]],
    ['Brève', 'Longue', 'Les deux notes durent autant'],
    'Le son le plus haut dure moins longtemps que le son grave. La hauteur et la durée sont deux choses différentes.'),
  question('Quelles notes durent aussi longtemps l’une que l’autre ?',
    [[aigu, long], [grave, long], [medium, bref]],
    ['Les notes 1 et 2', 'Les notes 1 et 3', 'Les notes 2 et 3'],
    'Tu entends deux notes longues au début. Elles sonnent à des hauteurs différentes mais durent autant.'),
  question('Quel trajet suit la mélodie quand elle se répète après la pause ?',
    [[grave, bref], [medium, bref], [aigu, bref], [0, long], [grave, bref], [medium, bref], [aigu, bref]],
    ['Du grave vers l’aigu', 'De l’aigu vers le grave', 'Trois notes de même hauteur'],
    'Les trois notes montent. Le même petit groupe de notes est répété après le silence.'),
];

export default {
  id: '6e-musique-ecoute', title: 'Hauteurs et rythmes à l’oreille', icon: 'sound', engine: 'quiz', topic,
  params: { count: 6, questions },
};
