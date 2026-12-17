import { strict as assert } from 'node:assert';
import { test } from 'node:test';
import { allChapters, allLessons } from '../js/content/registry.js';
import { ENGINES } from '../js/engines/index.js';
import { genTrace } from '../js/content/3e/maths-interactif.js';
import { tokenize } from '../js/engines/tagger.js';

const chapters = allChapters('3e');
const geography = chapters.filter(({ id }) => id.startsWith('3e-geo-'));
const thirdGrade = allLessons('3e');

test('geography themes include interactive cartography and visual mock-test items', () => {
  assert.equal(geography.length, 3);
  for (const chapter of geography) {
    const cartography = chapter.lessons.filter(({ engine }) => ['map', 'diagram'].includes(engine));
    assert.ok(cartography.length > 0, chapter.id);
    for (const lesson of cartography) {
      assert.equal(lesson.exam, true, lesson.id);
      assert.ok(lesson.params.caption, lesson.id);
      const question = ENGINES[lesson.engine].sample({ topic: lesson.topic, ...lesson.params });
      assert.match(question.visual, /<svg [^>]+viewBox=/, lesson.id);
      assert.equal(question.topic, lesson.topic);
      assert.ok(question.visual.includes(lesson.params.caption), lesson.id);
      const marks = lesson.engine === 'map' ? lesson.params.places : lesson.params.spots;
      assert.ok(marks.every((mark) => mark.hint || mark.cue), lesson.id);
    }
  }
});

test('map and diagram markers stay inside the viewBox and are individually reachable', () => {
  const drawings = thirdGrade.filter(({ engine }) => ['map', 'diagram'].includes(engine));
  assert.ok(drawings.length >= 6);
  for (const { id, engine, params } of drawings) {
    const [left, top, width, height] = params.viewBox.split(/\s+/).map(Number);
    const marks = engine === 'map' ? params.places : params.spots;
    const hitRadius = engine === 'map' ? 2 * (params.r || 13) : 17;
    for (const [i, mark] of marks.entries()) {
      assert.ok(mark.x >= left + hitRadius && mark.x <= left + width - hitRadius, `${id}, repère ${i + 1} : x`);
      assert.ok(mark.y >= top + hitRadius && mark.y <= top + height - hitRadius, `${id}, repère ${i + 1} : y`);
      for (const other of marks.slice(i + 1)) {
        assert.ok(Math.hypot(mark.x - other.x, mark.y - other.y) > hitRadius, `${id} : repères superposés`);
      }
    }
  }
});

test('third-grade diagram questions explain the highlighted spot', () => {
  for (const { id, params, topic } of thirdGrade.filter(({ engine }) => engine === 'diagram')) {
    for (const [i, spot] of params.spots.entries()) {
      const question = ENGINES.diagram.questionFor(params, i, topic);
      assert.ok(spot.explain && spot.explain !== params.explain, `${id}, repère ${i + 1}`);
      assert.equal(question.explain, spot.explain);
      assert.equal(question.choices[question.answer], spot.answer);
      assert.match(question.visual, new RegExp(`class="spot active" data-i="${i}"`));
    }
  }
});

test('non-language third-grade builders use authored review questions and reachable variants', () => {
  const builders = thirdGrade.filter(({ id, engine }) => engine === 'builder' && !/^3e-(en|es)-/.test(id));
  for (const { id, params, topic } of builders) {
    for (const item of params.items) {
      const review = ENGINES.builder.sample({ items: [item], topic });
      assert.deepEqual(review, { ...item.review, topic }, id);
      assert.ok(review.explain && review.choices.length >= 3, item.prompt);
      assert.equal(new Set(review.choices).size, review.choices.length, item.prompt);
      for (const alt of item.alts ?? []) {
        const tiles = [...item.answer.split(/\s+/), ...(item.extra ?? [])];
        for (const token of alt.split(/\s+/)) {
          const index = tiles.indexOf(token);
          assert.notEqual(index, -1, alt);
          tiles.splice(index, 1);
        }
      }
    }
  }
});

test('tagger joins both apostrophes within a target but respects an explicit boundary', () => {
  for (const apostrophe of ["'", '’']) {
    const tokens = tokenize(`[Quand les lumières s${apostrophe}éteignent], la salle se tait.`, true);
    assert.deepEqual(tokens.filter((token) => token.target).map((token) => token.t),
      ['Quand', 'les', 'lumières', `s${apostrophe}éteignent`]);
    const partial = tokenize(`L${apostrophe}[enfant] court.`, true);
    assert.deepEqual(partial.filter((token) => token.target).map((token) => token.t), ['enfant']);
    assert.equal(partial[1].glue, true);
  }
});

test('tariff markers lie on the two lines and their crossing', () => {
  const { params } = thirdGrade.find(({ id }) => id === '3e-maths-fonctions-reperage');
  const point = ({ x, y }) => [(x - 50) / 48, (280 - y) / 6];
  const [hours, price] = point(params.places[0]);
  assert.equal(hours, 4);
  assert.equal(price, 7 * hours);
  assert.equal(price, 12 + 4 * hours);
  for (const mark of params.places.slice(1)) {
    const [h, p] = point(mark);
    assert.equal(p, mark.name.includes('tarif A') ? 7 * h : 12 + 4 * h, mark.name);
  }
});

test('triangle markers align with the sides they correct', () => {
  const { params } = thirdGrade.find(({ id }) => id === '3e-maths-geometrie-triangle');
  const [hypotenuse, opposite, adjacent] = params.places;
  assert.equal(hypotenuse.y, 50 + (hypotenuse.x - 60) * (200 - 50) / (290 - 60));
  assert.equal(opposite.x, 60);
  assert.equal(adjacent.y, 200);
});

test('algorithm traces follow both assignment orders, loops and branches', () => {
  const random = Math.random;
  function draw(first, rest = .5) {
    Math.random = () => first.shift() ?? rest;
    try { return genTrace(); } finally { Math.random = random; }
  }
  const example = [
    [draw([.1]), [[4, 3], [7, 5], [12, 7], [19, 9]]],
    [draw([.1, .5, .5, .5, .25]), [[4, 3], [9, 5], [16, 7], [25, 9]]],
    [draw([.3]), [[6, 0], [15, 1], [24, 2], [33, 3], [42, 4], [51, 5]]],
    [draw([.5]), [[18], [9], [28], [14], [7]]],
    [draw([.7]), [[null, 0], [1, 0], [2, 0], [3, 3], [4, 3], [5, 3], [6, 9]]],
    [draw([.9]), [[6, 22], [12, 8], [17, 13]]],
  ];
  for (const [spec, expected] of example) {
    assert.deepEqual(spec.rows.map(({ cells }) => cells), expected, spec.lines.join('\n'));
    assert.match(spec.explain, /Erreurs? fréquentes? :/, spec.lines.join('\n'));
    const question = ENGINES.trace.sample({ generate: () => spec, topic: 'Trace' });
    const blankValues = spec.blanks.map(([row, column]) => expected[row][column]);
    assert.ok(blankValues.includes(question.answer));
    assert.match(question.visual, /class="trace-code"/);
    assert.match(question.visual, /class="trace-table"/);
    assert.doesNotMatch(question.visual, /<input/);
  }
});
