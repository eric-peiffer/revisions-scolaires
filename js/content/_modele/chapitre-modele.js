// TEMPLATE – copy this file to js/content/<level>/<subject>/<chapter>.js, fill it in, then register it
// in js/content/<level>/index.js. See docs/AJOUTER-UN-CHAPITRE.md. This template itself is NOT registered.
// Lesson ids must be unique across ALL levels (progress is stored per lesson id): prefix them, e.g. '5e-m1-quiz'.

// 1. A question bank. `answer` is the index of the right choice (choices are shuffled on screen).
//    Always write an `explain`: the mascot shows it after a mistake.
const QUESTIONS = [
  {
    kind: 'mcq',
    prompt: 'Question à choix multiple ?',
    choices: ['Bonne réponse', 'Mauvaise réponse 1', 'Mauvaise réponse 2', 'Mauvaise réponse 3'],
    answer: 0,
    explain: 'Pourquoi c\'est la bonne réponse, en une ou deux phrases.',
  },
  {
    kind: 'num', // numeric answer typed with the on-screen keypad (decimal comma accepted)
    prompt: 'Combien font 2,5 × 4 ?',
    answer: 10,
    unit: '', // optional, e.g. 'g', 'cm'
    explain: '2,5 × 4 = 10.',
  },
];

// 2. Optional: a generator for endless random questions (same shape as above).
function generate() {
  const a = 2 + Math.floor(Math.random() * 8);
  return { kind: 'num', prompt: `Combien font ${a} × 10 ?`, answer: a * 10, explain: `${a} × 10 = ${a * 10}.` };
}

export default {
  id: 'matiere-chX',            // unique id
  subject: 'maths',             // id of the subject in js/content/<level>/index.js (informative)
  title: 'Chapitre X – Titre du chapitre',
  short: 'Ch. X',
  icon: 'chapters',             // optional chapter icon from js/icons.js
  lessons: [
    // One card on the path per lesson. `engine` picks a mini-game, `params` its data.
    { id: 'chX-quiz', title: 'Quiz', icon: 'question', engine: 'quiz', topic: 'Notion travaillée',
      params: { questions: QUESTIONS, generate, generateRatio: 0.3, count: 6 } },
    { id: 'chX-tri', title: 'Le grand tri', icon: 'chapters', engine: 'sort', topic: 'Notion travaillée',
      params: {
        bins: [{ id: 'a', label: 'Catégorie A', icon: '🅰️' }, { id: 'b', label: 'Catégorie B', icon: '🅱️' }],
        items: [
          { label: 'Élément 1', bin: 'a', explain: 'Il va dans A parce que…' },
          { label: 'Élément 2', bin: 'b', explain: 'Il va dans B parce que…' },
        ],
        perRound: 2,
      } },
    { id: 'chX-boss', title: 'Défi du chapitre', icon: 'trophy', engine: 'mix', topic: 'Révision du chapitre', boss: true,
      params: { parts: [{ engine: 'quiz', params: { questions: QUESTIONS, count: 3 } }] } },
  ],
};
