// Content constructors for the 5e chapters. The games themselves live in js/engines.
export function question(prompt, correct, wrong, explain, visual) {
  return { kind: 'mcq', prompt, choices: [correct, ...wrong], answer: 0, explain, visual };
}

export function lesson(id, title, icon, engine, params) {
  return { id: `5e-${id}`, title, icon, engine, topic: title, params };
}

export function chapter(subject, id, title, short, lessons, detail, practice = []) {
  const withTopic = (activity) => ({ ...activity, topic: `${title} — ${activity.topic}` });
  const activities = lessons.map(withTopic);
  return {
    id: `5e-${id}`,
    subject,
    title,
    short,
    detail,
    lessons: [
      ...activities,
      ...practice.map((activity) => withTopic({ ...activity, exam: false })),
      {
        ...lesson(`${id}-defi`, 'Défi du chapitre', 'trophy', 'mix', {
          parts: activities.map(({ engine, topic, params }) => ({
            engine,
            params: { ...params, topic, count: engine === 'doc' ? 1 : 2, perRound: 2, perGame: 3 },
          })),
        }),
        topic: title,
        boss: true,
      },
    ],
  };
}
