export function question(prompt, correct, wrong, explain) {
  return { kind: 'mcq', prompt, choices: [correct, ...wrong], answer: 0, explain };
}

export function quiz(id, title, questions) {
  return lesson(id, title, 'target', 'quiz', { questions, count: Math.min(5, questions.length) });
}

export function document(id, title, docs) {
  return lesson(id, title, 'file', 'doc', { docs });
}

export function order(id, title, sequences) {
  return lesson(id, title, 'chapters', 'order', { sequences });
}

export function words(id, title, items) {
  return lesson(id, title, 'chat', 'builder', {
    items: items.map(([prompt, answer, explain]) => ({ prompt, answer, explain })),
    count: Math.min(4, items.length),
  });
}

export function lesson(id, title, icon, engine, params) {
  return { id: `3e-${id}`, title, icon, engine, params };
}

export function chapter(subject, id, title, short, detail, activities) {
  const exam = subject !== 'eps';
  const lessons = activities.map((activity) => ({ ...activity, exam, topic: `${title} — ${activity.title}` }));
  const parts = lessons.map(({ engine, params, topic }) => ({
    engine, params: { ...params, topic, count: engine === 'doc' ? 1 : 2 },
  }));
  return {
    id: `3e-${id}`, subject, title, short, detail,
    lessons: [
      ...lessons,
      { ...lesson(`${id}-defi`, 'Défi du chapitre', 'trophy', 'mix', { parts }), topic: title, boss: true },
    ],
  };
}
