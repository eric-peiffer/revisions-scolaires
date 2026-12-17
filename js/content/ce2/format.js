import { mcq } from '../../engines/util.js';

export function quiz(id, title, icon, rows) {
  const questions = rows.map(([prompt, choices, explain, extra]) =>
    mcq(title, prompt, choices[0], choices.slice(1), explain, extra));
  return { id, title, icon, topic: title, engine: 'quiz', params: { count: 5, questions } };
}

export function sort(id, title, icon, prompt, labels, rows, reviewPrompt) {
  const bins = labels.map((label, index) => ({ id: `bin-${index}`, label }));
  const items = rows.map(([label, index, explain]) => ({
    label, bin: bins[index].id, explain, reviewPrompt: reviewPrompt(label),
  }));
  return { id, title, icon, topic: title, engine: 'sort', params: { prompt, bins, items, perRound: 5 } };
}

// Start with a short manipulation, then draw from the original question bank.
export function withPractice(lesson, engine, params) {
  const topic = lesson.topic;
  return {
    ...lesson, engine: 'mix', params: {
      parts: [
        { engine, params: { ...params, topic } },
        { engine: lesson.engine, params: { ...lesson.params, topic, count: 2 } },
      ],
    },
  };
}

export function chapter(subject, id, title, short, icon, lessons) {
  const prefix = `ce2-${subject}-${id}`;
  const parts = lessons.flatMap(({ engine, params, topic }) => {
    if (engine === 'mix') {
      return params.parts.map((part) => ({ ...part, params: { ...part.params, count: 1, perGame: 2 } }));
    }
    return [{ engine, params: { ...params, topic, count: 2, perRound: 2 } }];
  });
  return {
    id: prefix, subject, title, short, icon,
    lessons: [
      ...lessons.map((lesson) => ({ ...lesson, id: `${prefix}-${lesson.id}` })),
      { id: `${prefix}-defi`, title: 'Défi du chapitre', icon: 'trophy', topic: title, engine: 'mix', boss: true, params: { parts } },
    ],
  };
}
