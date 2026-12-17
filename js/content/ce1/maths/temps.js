import { activity, chapter, choice, num, quiz, range, svg, text } from './outils.js';

const CLOCK = 'Lire l’heure';
const DAY = 'Repères de temps';
const DURATION = 'Calculer une durée';

function point(angle, length) {
  const radians = (angle - 90) * Math.PI / 180;
  return [80 + Math.cos(radians) * length, 80 + Math.sin(radians) * length];
}

function hand(angle, length, color, width) {
  const [x, y] = point(angle, length);
  return `<path d="M80 80L${x} ${y}" stroke="${color}" stroke-width="${width}" stroke-linecap="round"/>`;
}

function clock(hour, minute) {
  const frame = '<circle cx="80" cy="80" r="75" fill="#fffdf2" stroke="#264257" stroke-width="2"/>';
  const figures = range(12, 1).map(n => {
    const [x, y] = point(n * 30, 60);
    return text(x, y + 4, n, 13);
  }).join('');
  const marks = range(60).map(i => {
    const from = point(i * 6, i % 5 === 0 ? 70 : 72);
    const to = point(i * 6, 74);
    return `<path d="M${from.join(' ')}L${to.join(' ')}" stroke="#264257"/>`;
  }).join('');
  const short = hand((hour % 12) * 30 + minute * 0.5, 37, '#174975', 5);
  const long = hand(minute * 6, 53, '#894021', 3);
  const next = hour % 12 + 1;
  const mark = minute % 5 === 0 ? `sur le ${minute === 0 ? 12 : minute / 5}`
    : `au ${minute}e petit trait après le 12`;
  const hourPosition = minute === 0 ? `sur le ${hour}` : `entre le ${hour} et le ${next}`;
  return svg(160, 160, `Horloge. Petite aiguille ${hourPosition}. Grande aiguille ${mark}.`,
    frame + figures + marks + short + long + '<circle cx="80" cy="80" r="4" fill="#264257"/>');
}

const time = (hour, minute) => minute === 0 ? `${hour} h` : `${hour} h ${String(minute).padStart(2, '0')}`;
const clocks = range(36).map(i => {
  const hour = 1 + i % 12;
  const minute = [0, 15, 30, 45, 5, 20, 25, 35, 40, 50, 55][(i + Math.floor(i / 12) * 4) % 11];
  const afternoon = i >= 24 && hour !== 12;
  const twentyFour = afternoon ? hour + 12 : hour;
  const otherHour = afternoon ? hour : hour === 12 ? 0 : hour + 1;
  const minuteMark = minute === 0 ? 12 : minute / 5;
  const details = minute === 0 ? 'La grande aiguille sur le 12 indique une heure pile.'
    : `La petite aiguille a passé le ${hour}. La grande est sur le ${minuteMark} : ${minuteMark} pas de 5 minutes, c’est ${minute} minutes.`;
  let context = 'C’est le matin.';
  if (hour === 12) context = minute === 0 ? 'C’est midi.' : 'Midi vient de passer.';
  else if (afternoon) context = twentyFour < 19 ? 'C’est l’après-midi.' : 'C’est le soir.';
  return choice(CLOCK, `${context} Quelle heure indique l’horloge ?`,
    time(twentyFour, minute), [time(otherHour, minute), time(twentyFour, minuteMark)],
    `${details}${afternoon ? ` Après midi, ${hour} h se lit ${twentyFour} h.` : ''}`, clock(hour, minute));
});

const DAYS = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche'];
const MONTHS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
const dates = DAYS.flatMap((day, i) => {
  const tomorrow = DAYS[(i + 1) % 7];
  const yesterday = DAYS[(i + 6) % 7];
  const afterTomorrow = DAYS[(i + 2) % 7];
  const beforeYesterday = DAYS[(i + 5) % 7];
  return [
    choice(DAY, `Nous sommes ${day}. La sortie aura lieu dans deux jours. Quel jour sera-ce ?`,
      afterTomorrow, [tomorrow, yesterday],
      `Ne compte pas aujourd’hui : un jour après ${day}, c’est ${tomorrow} ; deux jours après, c’est ${afterTomorrow}.`),
    choice(DAY, `Nous sommes ${day}. Le livre a été emprunté il y a deux jours. Quel jour était-ce ?`,
      beforeYesterday, [yesterday, afterTomorrow],
      `Un jour avant ${day}, c’était ${yesterday} ; un jour plus tôt, c’était ${beforeYesterday}.`),
  ];
}).concat(MONTHS.map((month, i) => {
  const after = MONTHS[(i + 1) % 12];
  const last = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][i];
  return choice(DAY, `Le calendrier indique ${last} ${month}, dernier jour du mois. Quelle date lira-t-on demain ?`,
    `1er ${after}`, [`1er ${month}`, `2 ${after}`],
    `Après le dernier jour de ${month}, on passe au premier jour du mois suivant : le 1er ${after}.`);
}), [
  num(DAY, 'Combien de jours dans une semaine ?', 7, 'Du lundi au dimanche, la semaine compte 7 jours.', undefined, 'jours'),
  num(DAY, 'Combien d’heures dans une journée entière ?', 24, 'De minuit à minuit, il se passe 24 heures.', undefined, 'h'),
  num(DAY, 'Combien de minutes dans une heure ?', 60, 'La grande aiguille fait un tour en 60 minutes.', undefined, 'min'),
]);

function timeDiagram(start, end, duration) {
  const arrow = '<path d="M37 39H229m-8-6 8 6-8 6" fill="none" stroke="#146c94" stroke-width="2"/>';
  return svg(266, 76, `Début : ${start}. Fin : ${end}. Durée : ${duration}.`,
    text(37, 22, 'Début') + text(229, 22, 'Fin') + text(133, 34, duration, 13)
      + arrow + text(37, 61, start) + text(229, 61, end));
}

const durations = range(24).map(i => {
  const hour = 8 + Math.floor(i / 3);
  const minute = [45, 50, 55][i % 3];
  const shown = time(hour, minute);
  if (i % 2 === 0) {
    const end = time(hour + 1, 10);
    return num(DURATION, `Un jeu commence à ${shown} et finit à ${end}. Combien de minutes dure-t-il ?`,
      70 - minute, `Il faut ${60 - minute} min pour arriver à ${hour + 1} h, puis 10 min. En tout : ${60 - minute} + 10 = ${70 - minute} min.`,
      timeDiagram(shown, end, '? min'), 'min');
  }
  const endMinute = [10, 25, 30][i % 3];
  const end = time(hour, endMinute);
  const start = endMinute < 15 ? time(hour - 1, 60 + endMinute - 15) : time(hour, endMinute - 15);
  const wrongStart = endMinute < 15 ? time(hour, 60 + endMinute - 15) : time(hour - 1, endMinute - 15);
  const how = endMinute < 15 ? `Recule de ${endMinute} min jusqu’à ${hour} h, puis encore de ${15 - endMinute} min.`
    : 'Recule de 15 minutes en gardant la même heure.';
  return choice(DURATION, `Une séance finit à ${end}. Elle dure 15 min. À quelle heure a-t-elle commencé ?`,
    start, [wrongStart, time(hour, endMinute + 15)],
    `${how} La séance a commencé à ${start}.`, timeDiagram('?', end, '15 min'));
}).concat(range(18).map(i => {
  const hour = 8 + Math.floor(i / 3);
  const minute = [15, 45, 50][i % 3];
  const elapsed = [25, 35, 20][i % 3];
  const total = minute + elapsed;
  const endHour = hour + Math.floor(total / 60);
  const endMinute = total % 60;
  const start = time(hour, minute);
  const end = time(endHour, endMinute);
  const explain = total < 60 ? `Avance de ${elapsed} min : ${minute} + ${elapsed} = ${endMinute} min.`
    : `Avance de ${60 - minute} min jusqu’à ${hour + 1} h, puis de ${endMinute} min.`;
  return choice(DURATION, `Un atelier commence à ${start}. Il dure ${elapsed} min. À quelle heure se termine-t-il ?`,
    end, [time(endHour, endMinute + 5), time(total < 60 ? hour + 1 : hour, endMinute)],
    `${explain} Il se termine à ${end}.`, timeDiagram(start, '?', `${elapsed} min`));
}));

function calendarSequences(labels, unit, wrap) {
  return labels.map((label, i) => {
    const steps = range(4, i).map(j => labels[j % labels.length]);
    return {
      title: `Range ces ${unit} dans l’ordre en commençant par ${label}.`,
      steps,
      explain: i + steps.length > labels.length ? wrap : `À partir de ${label} : ${steps.join(', ')}.`,
    };
  });
}
const calendarOrder = calendarSequences(MONTHS, 'mois', 'Après décembre, le calendrier recommence en janvier.');
const dayOrder = calendarSequences(DAYS, 'jours', 'Le lendemain de dimanche, c’est lundi.');

export default chapter('temps', 'Heures, dates et durées', 'Temps', 'clock', [
  quiz('temps-horloge', 'Lis les aiguilles', 'clock', CLOCK, clocks),
  quiz('temps-calendrier', 'Jours, mois et repères', 'clock', DAY, dates),
  quiz('temps-durees', 'Calcule une durée', 'clock', DURATION, durations),
  activity('temps-calendrier-cartes', 'Remets le calendrier en ordre', 'calendar', DAY, 'order', {
    sequences: [...dayOrder, ...calendarOrder], count: 4,
  }),
]);
