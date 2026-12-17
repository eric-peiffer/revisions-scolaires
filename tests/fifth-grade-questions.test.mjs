import assert from 'node:assert/strict';
import { test } from 'node:test';
import { allLessons } from '../js/content/registry.js';
import { ENGINES } from '../js/engines/index.js';

const lessons = allLessons('5e').filter((lesson) => !lesson.boss);

test('fifth-grade sort cards keep the disciplinary instruction and the correct bin in recall', () => {
  for (const { id, params, topic } of lessons.filter(({ engine }) => engine === 'sort')) {
    assert.ok(params.recallPrompt, id);
    for (const item of params.items) {
      const question = ENGINES.sort.sample({ ...params, items: [item], topic });
      assert.equal(question.prompt, `${params.recallPrompt}<br>${item.label}`, id);
      assert.equal(question.choices[question.answer], params.bins.find(({ id }) => id === item.bin).label, id);
      assert.equal(question.explain, item.explain, id);
    }
  }
});

test('fifth-grade ordering and construction activities replay their authored recall items', () => {
  for (const { id, engine, params, topic } of lessons.filter(({ engine }) => ['order', 'builder'].includes(engine))) {
    const bank = engine === 'order' ? 'sequences' : 'items';
    for (const item of params[bank]) {
      assert.ok(item.recall, id);
      const question = ENGINES[engine].sample({ ...params, [bank]: [item], topic });
      assert.deepEqual(question, { ...item.recall, topic }, id);
      if (engine === 'builder') assert.equal(question.choices[question.answer], item.answer, id);
    }
  }
});
