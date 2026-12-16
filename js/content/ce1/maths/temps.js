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
  const otherHour = twentyFour === 23 ? 22 : twentyFour + 1;
  const details = minute === 0 ? 'La grande aiguille sur le 12 indique une heure pile.'
    : `La petite aiguille a passé le ${hour}. La grande indique ${minute} minutes.`;
  let context = 'C’est le matin.';
  if (hour === 12) context = minute === 0 ? 'C’est midi.' : 'Midi vient de passer.';
  else if (afternoon) context = twentyFour < 19 ? 'C’est l’après-midi.' : 'C’est le soir.';
  return choice(CLOCK, `${context} Quelle heure indique l’horloge ?`,
    time(twentyFour, minute), [time(otherHour, minute), time(twentyFour, (minute + 15) % 60)],
    `${details}${afternoon ? ` Après midi, ${hour} h se lit ${twentyFour} h.` : ''}`, clock(hour, minute));
});

const DAYS = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche'];
const MONTHS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
const dates = DAYS.flatMap((day, i) => {
  const tomorrow = DAYS[(i + 1) % 7];
  const yesterday = DAYS[(i + 6) % 7];
  const other = DAYS[(i + 3) % 7];
  return [
    choice(DAY, `Aujourd’hui, nous sommes ${day}. Quel jour sera-t-on demain ?`, tomorrow, [yesterday, other],
      `Juste après ${day}, c’est ${tomorrow}.`),
    choice(DAY, `Aujourd’hui, nous sommes ${day}. Quel jour était-on hier ?`, yesterday, [tomorrow, other],
      `Juste avant ${day}, c’est ${yesterday}.`),
  ];
}).concat(MONTHS.map((month, i) => {
  const after = MONTHS[(i + 1) % 12];
  return choice(DAY, `Quel mois vient juste après ${month} ?`, after, [MONTHS[(i + 11) % 12], MONTHS[(i + 2) % 12]],
    `Après ${month}, c’est ${after}.`);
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
      70 - minute, `Il faut ${60 - minute} min pour arriver à ${hour + 1} h, puis 10 min.`,
      timeDiagram(shown, end, '? min'), 'min');
  }
  const start = minute - 15;
  return choice(DURATION, `Une séance finit à ${shown}. Elle dure 15 min. À quelle heure a-t-elle commencé ?`,
    time(hour, start), [time(hour, start - 5), time(hour, start + 5)],
    `Un quart d’heure, c’est 15 min. Recule de 15 min : ${time(hour, start)}.`, timeDiagram('?', shown, '15 min'));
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

const calendarOrder = MONTHS.map((month, i) => ({
  title: `Départ en ${month} : range les mois.`,
  steps: range(4, i).map(j => MONTHS[j % 12]),
  explain: 'Après décembre, le calendrier recommence en janvier.',
}));
const dayOrder = DAYS.map((day, i) => ({
  title: `Départ ${day} : range les jours.`,
  steps: range(4, i).map(j => DAYS[j % 7]),
  explain: 'Le lendemain de dimanche, c’est lundi.',
}));

export default chapter('temps', 'Heures, dates et durées', 'Temps', 'clock', [
  quiz('temps-horloge', 'Lis les aiguilles', 'clock', CLOCK, clocks),
  quiz('temps-calendrier', 'Jours, mois et repères', 'clock', DAY, dates),
  quiz('temps-durees', 'Calcule une durée', 'clock', DURATION, durations),
  activity('temps-calendrier-cartes', 'Remets le calendrier en ordre', 'calendar', DAY, 'order', {
    sequences: [...dayOrder, ...calendarOrder], count: 4,
  }),
]);
