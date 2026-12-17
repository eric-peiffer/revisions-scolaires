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

export function sort(id, title, prompt, bins, cards) {
  return lesson(id, title, 'shapes', 'sort', {
    prompt,
    recallPrompt: prompt,
    bins: bins.map(([id, label]) => ({ id, label })),
    items: cards.map(([label, bin, explain]) => ({ label, bin, explain })),
  });
}

export function pairs(id, title, prompt, cards) {
  return lesson(id, title, 'spark', 'memory', {
    prompt,
    pairs: cards.map(([aText, bText, explain, image]) => ({
      a: image || aText, b: bText, aText, bText, explain,
    })),
  });
}

export function tag(id, title, excerpts) {
  return lesson(id, title, 'pen', 'tagger', {
    joinElisions: true,
    items: excerpts.map(([sentence, ask, explain, wrong]) => ({ sentence, ask, explain, wrong })),
  });
}

export function words(id, title, items) {
  return lesson(id, title, 'chat', 'builder', {
    items: items.map(([prompt, answer, explain, { alts, extra, review } = {}]) => ({
      prompt, answer, explain, alts, extra,
      review: review && { ...review, explain: review.explain ?? explain },
    })),
    count: Math.min(4, items.length),
  });
}

export function lesson(id, title, icon, engine, params) {
  return { id: `3e-${id}`, title, icon, engine, params };
}

export function chapter(subject, id, title, short, detail, activities, practice = []) {
  const exam = subject !== 'eps';
  const withTopic = (activity) => ({ ...activity, exam, topic: `${title} — ${activity.title}` });
  const coreLessons = activities.map(withTopic);
  // Extra practice joins the chapter without increasing the existing challenge's length.
  const parts = coreLessons.map(({ engine, params, topic }) => ({
    engine, params: { ...params, topic, count: engine === 'doc' ? 1 : 2, ...(engine === 'memory' ? { perGame: 2 } : {}) },
  }));
  return {
    id: `3e-${id}`, subject, title, short, detail,
    lessons: [
      ...coreLessons,
      ...practice.map(withTopic),
      { ...lesson(`${id}-defi`, 'Défi du chapitre', 'trophy', 'mix', { parts }), topic: title, boss: true },
    ],
  };
}
