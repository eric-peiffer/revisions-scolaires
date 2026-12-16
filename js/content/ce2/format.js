import { mcq } from '../../engines/util.js';

export function quiz(id, title, icon, rows) {
  const questions = rows.map(([prompt, choices, explain, extra]) =>
    mcq(title, prompt, choices[0], choices.slice(1), explain, extra));
  return { id, title, icon, topic: title, engine: 'quiz', params: { count: 5, questions } };
}

export function sort(id, title, icon, prompt, labels, rows) {
  const bins = labels.map((label, index) => ({ id: `bin-${index}`, label }));
  const items = rows.map(([label, index, explain]) => ({ label, bin: bins[index].id, explain }));
  return { id, title, icon, topic: title, engine: 'sort', params: { prompt, bins, items, perRound: 5 } };
}

export function chapter(subject, id, title, short, icon, lessons) {
  const prefix = `ce2-${subject}-${id}`;
  const parts = lessons.map(({ engine, params, topic }) => ({
    engine, params: { ...params, topic, count: 2, perRound: 2 },
  }));
  return {
    id: prefix, subject, title, short, icon,
    lessons: [
      ...lessons.map((lesson) => ({ ...lesson, id: `${prefix}-${lesson.id}` })),
      { id: `${prefix}-defi`, title: 'Défi du chapitre', icon: 'trophy', topic: title, engine: 'mix', boss: true, params: { parts } },
    ],
  };
}
