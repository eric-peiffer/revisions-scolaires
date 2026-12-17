import { mcq } from '../../../engines/util.js';

export function quiz(id, title, icon, topic, rows) {
  const questions = rows.map(([prompt, choices, explain, visual]) =>
    mcq(topic, prompt, choices[0], choices.slice(1), explain, visual ? { visual } : {}));
  return { id, title, icon, topic, engine: 'quiz', params: { questions, count: 5 } };
}

export function tri(id, title, icon, topic, prompt, labels, rows) {
  const bins = labels.map((label, index) => ({ id: `bac-${index}`, label }));
  const items = rows.map(([label, index, explain, review]) => ({
    label, bin: bins[index].id, explain, ...(review ? { review } : {}),
  }));
  return { id, title, icon, topic, engine: 'sort', params: { prompt, bins, items, perRound: 5 } };
}

export function chapitre(id, title, short, icon, lessons, workshops = []) {
  const parts = lessons.map(({ engine, topic, params }) => ({
    engine, params: { ...params, topic, count: 2, perRound: 2 },
  }));
  return {
    id, title, short, icon, subject: 'qlm',
    lessons: [...lessons, ...workshops, {
      id: `${id}-defi`, title: 'Défi du chapitre', icon: 'trophy', topic: title,
      engine: 'mix', boss: true, params: { parts },
    }],
  };
}

export function dessin(description, shapes) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="270" height="120" viewBox="0 0 270 120" role="img" aria-label="${description}">${shapes}</svg>`;
}
