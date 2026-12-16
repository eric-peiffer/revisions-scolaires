export function question(prompt, correct, wrong, explain, visual) {
  return { kind: 'mcq', prompt, choices: [correct, ...wrong], answer: 0, explain, visual };
}

export function quiz(id, title, icon, questions) {
  return { id, title, icon, engine: 'quiz', topic: title, params: { questions, count: 5 } };
}

export function challenge(id, topic, lessons) {
  return {
    id, title: 'Défi du chapitre', icon: 'trophy', engine: 'mix', topic, boss: true,
    params: {
      parts: lessons.map(({ engine, params, topic }) => ({
        engine, params: { ...params, topic, count: 2, perRound: 2 },
      })),
    },
  };
}
