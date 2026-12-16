// Each question has a set of contrasting answers. The first utterance is the
// group key shared by all variants of an answer within the lesson.
export function oralItems(...questions) {
  return questions.flatMap(([ask, ...answers]) => answers.flatMap(([label, sayings, explain], index) => {
    const choices = [
      label,
      answers[(index + 1) % answers.length][0],
      answers[(index + 2) % answers.length][0],
    ];
    return sayings.map((say) => ({ say, ask, choices, answer: 0, explain, group: sayings[0] }));
  }));
}

export function listenLesson(id, title, icon, items) {
  return { id: `ce1-a-${id}`, title, icon, topic: title, engine: 'listen',
    params: { items, lang: 'en-GB', count: 5 } };
}

export function chapter(id, title, short, icon, lessons) {
  const challenge = {
    id: `ce1-a-${id}-defi`, title: 'Défi du chapitre', icon: 'trophy',
    engine: 'mix', boss: true, topic: short,
    params: {
      parts: lessons.map(({ engine, params }) => ({ engine, params: { ...params, count: 2 } })),
    },
  };
  return { id: `ce1-a-${id}`, subject: 'anglais', title, short, icon,
    lessons: [...lessons, challenge] };
}
