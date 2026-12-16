export function question(prompt, right, wrong, explain) {
  return { kind: 'mcq', prompt, choices: [right, ...wrong], answer: 0, explain };
}

export function silent(text) {
  return `<span data-no-read>${text}</span>`;
}

export function lesson(id, title, icon, engine, params) {
  return { id: `ce1-f-${id}`, title, topic: title, icon, engine, params };
}

export function chapter(id, number, title, icon, lessons, workshops = []) {
  const challenge = lesson(`${id}-defi`, 'Défi du chapitre', 'trophy', 'mix', {
    parts: lessons.map(({ engine, params, topic }) => ({
      engine,
      params: { ...params, topic, count: engine === 'doc' ? 1 : 2, perRound: 3, perGame: 3 },
    })),
  });
  return { id: `ce1-f-${id}`, subject: 'francais', title, short: `Chapitre ${number}`, icon,
    lessons: [...lessons, ...workshops, { ...challenge, boss: true }] };
}
