import { strict as assert } from 'node:assert';
import { test } from 'node:test';
import { allLessons } from '../js/content/registry.js';
import { normalizeState } from '../js/core.js';
import { ENGINES } from '../js/engines/index.js';

const lessons = allLessons('ce2');
const part = (suffix, engine) => {
  const lesson = lessons.find(({ id }) => id.endsWith(suffix));
  const activity = (lesson.params.parts || [lesson]).find((candidate) => candidate.engine === engine);
  return { topic: lesson.topic, ...activity.params };
};

function sampleAt(engine, params, fractions) {
  const original = Math.random;
  const draws = fractions.values();
  try {
    Math.random = () => draws.next().value ?? 0;
    return ENGINES[engine].sample(params);
  } finally {
    Math.random = original;
  }
}

test('all CE2 sort adaptations name the skill and keep the correct bin', () => {
  const banks = lessons.filter(({ engine }) => engine === 'sort');
  assert.equal(banks.length, 6);
  for (const { id, params, topic } of banks) {
    for (const [index, item] of params.items.entries()) {
      const question = sampleAt('sort', { ...params, topic }, [(index + 0.5) / params.items.length]);
      assert.equal(question.prompt, item.reviewPrompt, id);
      assert.doesNotMatch(question.prompt, /dans quelle catégorie/);
      assert.equal(question.choices[question.answer], params.bins.find(({ id }) => id === item.bin).label);
      assert.ok(question.explain);
    }
  }
});

test('problem sequences and memory replay the skill without giving away the answer', () => {
  const { sequences, topic } = part('-problemes', 'order');
  for (const [index, answer] of [14, 45, 7, 39, 10].entries()) {
    const sequence = sequences[index];
    const question = ENGINES.order.questionFor(sequence, topic);
    assert.equal(question.kind, 'num');
    assert.equal(question.answer, answer);
    assert.doesNotMatch(question.prompt, /Ordonne|<br>/);
    assert.ok(!sequence.steps.join(' ').match(new RegExp(`\\b${answer}\\b`)));
  }
  const memory = part('-unites', 'memory');
  const quiz = part('-unites', 'quiz');
  for (const [index, { review }] of memory.pairs.entries()) {
    const question = sampleAt('memory', memory, [(index + 0.5) / memory.pairs.length]);
    assert.equal(question.kind, 'num');
    assert.equal(question.prompt, review.prompt);
    assert.equal(question.answer, quiz.questions.find(({ prompt }) => prompt === review.prompt).answer);
  }
});

test('fraction endpoints and multiplication carrying are correct in mock-test questions', () => {
  const fractions = part('-fractions', 'numberline');
  for (const denominatorDraw of [0, 0.999]) {
    for (const numeratorDraw of [0, 0.999]) {
      const q = sampleAt('numberline', fractions, [denominatorDraw, numeratorDraw]);
      const denominator = denominatorDraw ? 12 : 3;
      assert.equal(q.choices[q.answer], `${numeratorDraw ? denominator : 1}/${denominator}`);
      assert.equal(new Set(q.choices).size, q.choices.length);
      assert.ok(q.choices.every((choice) => {
        const [n, d] = choice.split('/').map(Number);
        return d === denominator && n >= 0 && n <= d;
      }));
      assert.match(q.visual, /class="nl-mark"/);
    }
  }
  const operations = part('-operations', 'posed-mult');
  for (const [index, [min, max]] of [[[12, 2], [49, 5]], [[106, 3], [259, 7]], [[121, 4], [802, 9]]].entries()) {
    for (const [draw, [a, b]] of [[0, min], [0.999, max]]) {
      const q = sampleAt('posed-mult', operations, [(index + 0.5) / operations.rounds.length, draw, draw]);
      assert.equal(q.answer, a * b);
      assert.match(q.explain, /Unités.+Dizaines/);
      if (a >= 100) assert.match(q.explain, /Centaines/);
    }
  }
  const q = sampleAt('posed-mult', operations, [0.99, 0.999, 0.999]);
  assert.match(q.explain, /2 × 9 = 18, écris 8 et retiens 1/);
  assert.match(q.explain, /0 × 9 \+ 1 = 1, écris 1/);
});

test('English construction adapts to a signposted situation and preserves the exact recording key', () => {
  const builders = part('-classe', 'builder');
  const { items } = part('-classe', 'listen');
  for (const [index, builder] of builders.items.entries()) {
    const q = sampleAt('builder', builders, [(index + 0.5) / builders.items.length]);
    assert.doesNotMatch(q.prompt, /Construis|correcte/);
    assert.equal(q.choices[q.answer], builder.answer);
    assert.ok(items.some(({ say }) => say === builder.answer));
    assert.equal(new Set(q.choices).size, 3);
  }
});

test('neighbourhood maps use all rows, columns and places, with realistic coordinate errors', () => {
  const { questions } = part('-espace', 'quiz');
  const mapQuestions = questions.filter(({ visual }) => visual?.includes('Plan du quartier'));
  assert.equal(mapQuestions.length, 10);
  const places = new Set();
  const coordinates = new Set();
  for (const { prompt, choices, answer, visual } of mapQuestions) {
    const place = prompt.match(/<b>(.*?)<\/b>/)[1];
    const cells = [...visual.matchAll(/<td>(.*?)<\/td>/g)].map((match) => match[1]);
    const [column, row] = choices[answer];
    const mark = 'ABC'.indexOf(column) + 3 * (Number(row) - 1);
    assert.equal(cells[mark], place);
    assert.equal(new Set(choices).size, 3);
    const wrong = choices.filter((_, i) => i !== answer);
    assert.equal(wrong.filter((c) => c[0] === column).length, 1);
    assert.equal(wrong.filter((c) => c[1] === row).length, 1);
    places.add(place);
    coordinates.add(choices[answer]);
  }
  assert.equal(places.size, 6);
  assert.equal(coordinates.size, 6);
});

test('old CE2 profiles keep progress and valid snapshots, without replaying retired adapters', () => {
  const snapshot = (lessonId, prompt, answer = 0) => ({ kind: 'mcq', lessonId, prompt, answer, choices: ['A', 'B'] });
  const sort = ' <b>Une bille</b> : dans quelle catégorie ?';
  const memory = 'Quelle carte va avec : 2 m ?';
  const order = '3 boîtes de 6 œufs. On en mange 4. Calcule le reste.<br>Quelle étape vient juste <b>après</b> : « Retire les 4 œufs mangés. » ?';
  const builderInstruction = 'Construis en anglais : <b>Ouvrez vos livres !</b>';
  const builder = `${builderInstruction}<br><span class="muted">Quelle phrase est correcte ?</span>`;
  const obsolete = [
    snapshot('ce2-maths-geometrie-defi', sort),
    snapshot('ce2-maths-mesures-unites', memory),
    snapshot('ce2-maths-calcul-defi', order),
    snapshot('ce2-anglais-comprendre-classe', builder),
  ];
  const valid = [
    snapshot('ce2-francais-textes-ecrire', 'Une recette.<br>Quelle étape vient juste <b>après</b> : « Rince les pommes. » ?', 1),
    snapshot('ce2-qlm-observer-vivant', 'Une graine.<br>Quelle étape vient juste <b>après</b> : « La graine germe. » ?'),
    snapshot('3e-maths-geometrie', sort),
    snapshot('ce2-maths-geometrie-perimetres', sort),
    snapshot('ce2-maths-mesures-durees', memory),
    snapshot('ce2-maths-calcul-donnees', order),
    snapshot('ce2-anglais-comprendre-histoires', builder),
    snapshot('ce2-anglais-comprendre-classe', builderInstruction),
    { ...obsolete[0], level: 'ce1' },
    { ...obsolete[1], kind: 'num', answer: 200 },
    sampleAt('sort', part('-solides', 'sort'), [0]),
  ];
  const profile = normalizeState({ level: 'ce2', xp: 205, stars: { 'ce2-maths-calcul-problemes': 2 },
    review: [...obsolete, ...valid], resume: { ce2: 'ce2-maths-calcul-problemes' } });
  assert.deepEqual(profile.review, valid);
  assert.equal(profile.xp, 205);
  assert.equal(profile.stars['ce2-maths-calcul-problemes'], 2);
  assert.equal(profile.resume.ce2, 'ce2-maths-calcul-problemes');
});
