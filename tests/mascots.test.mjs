// Run: node tests/mascots.test.mjs
import { strict as assert } from 'node:assert';
import { KEYS } from '../js/storage.js';

process.env.TZ = 'Pacific/Honolulu';
const real = JSON.stringify({ level: '6e', xp: 999 });
const legacy = JSON.stringify({ xp: 6600, muted: true, stars: { 'm1-grands': 2 },
  streak: { count: 8, last: '2027-01-01' }, mascotLevel: 12 });
const store = new Map([[KEYS.real, real], ['revisions6e.test.v1', legacy]]);
let reloaded = false;
globalThis.location = { search: '?test=1', reload() { reloaded = true; } };
globalThis.localStorage = {
  getItem: (key) => store.get(key),
  setItem: (key, value) => store.set(key, value),
  removeItem: (key) => store.delete(key),
};
const notices = [];
globalThis.document = {
  getElementById: () => ({ appendChild: (node) => notices.push(node.innerHTML) }),
  createElement: () => ({ set innerHTML(html) { this.content = { firstElementChild: { innerHTML: html } }; } }),
};

const { chooseMascot, chooseOutfit, mascotName, mascotSVG, normalizeState, resetProgress, state } = await import('../js/core.js');
const { recordRevisionDay } = await import('../js/progress.js');
const testSave = () => JSON.parse(store.get(KEYS.test));
assert.equal(state.xp, 6600);
assert.equal(mascotName(), 'Loupio');
assert.equal(notices.length, 0);
assert.equal(chooseMascot('pistache'), false);
assert.equal(chooseOutfit('loupio-japon'), false);

const timer = globalThis.setTimeout;
globalThis.setTimeout = (...args) => timer(...args).unref();
try {
  // Both UTC dates are the same local day; the device misses the intervening days.
  recordRevisionDay(new Date('2027-01-02T18:00:00Z'));
  recordRevisionDay(new Date('2027-01-03T08:30:00Z'));
  assert.deepEqual(testSave().revisionDays, ['2027-01-02']);
  assert.equal(notices.length, 0);

  recordRevisionDay(new Date('2027-01-06T10:00:00Z'));
  assert.deepEqual(testSave().revisionDays, ['2027-01-02', '2027-01-06']);
  assert.equal(notices.length, 1);
  assert.match(notices[0], /Pistache/);
  assert.equal(mascotName(), 'Loupio');
  assert.equal(chooseMascot('pistache'), true);

  for (const day of ['08', '10']) recordRevisionDay(new Date(`2027-01-${day}T18:00:00Z`));
  assert.equal(notices.length, 1);
  recordRevisionDay(new Date('2027-01-12T18:00:00Z'));
  recordRevisionDay(new Date('2027-01-13T04:30:00Z'));
  assert.equal(notices.length, 2);
  assert.match(notices[1], /Pistache, le lapin, tenue Vagues du Japon/);
  assert.equal(mascotName(), 'Pistache');
  assert.equal(chooseMascot('loupio-japon'), false);
  assert.equal(chooseOutfit('pistache'), false);
  assert.equal(chooseOutfit('loupio-japon'), true);
  assert.equal(mascotName(), 'Pistache');
  assert.match(mascotSVG(), /Vagues du Japon/);

  for (const day of ['16', '18', '20']) recordRevisionDay(new Date(`2027-01-${day}T18:00:00Z`));
  assert.equal(notices.length, 2);
  recordRevisionDay(new Date('2027-01-23T18:00:00Z'));
  assert.match(notices[2], /Balade en France/);
  assert.equal(chooseOutfit('loupio-france'), true);
  recordRevisionDay(new Date('2027-01-27T18:00:00Z'));
  assert.equal(notices.length, 3);

  const saved = normalizeState(testSave());
  assert.equal(saved.mascotId, 'pistache');
  assert.equal(saved.outfitId, 'loupio-france');
  assert.equal(saved.revisionDays.length, 10);
  assert.equal(saved.xp, 6600);
  assert.equal(saved.stars['m1-grands'], 2);
  assert.equal(store.get(KEYS.real), real);
  assert.equal(store.get('revisions6e.test.v1'), legacy);

  // Keep the first three rewards and continue past both 9 and 28.
  const future = new Date('2027-02-01T18:00:00Z');
  for (let count = 11; count <= 49; count++) {
    future.setDate(future.getDate() + 2);
    recordRevisionDay(future);
    if (count === 13) assert.equal(chooseMascot('miette'), false);
    if (count === 14) {
      assert.equal(chooseMascot('miette'), true);
      assert.match(mascotSVG(), /Miette, la renarde, tenue Balade en France/);
    }
    if (count === 28) assert.equal(chooseMascot('plico'), true);
    if (count === 35) assert.equal(chooseMascot('spirouette'), true);
  }
  assert.equal(notices.length, 9);
  assert.match(notices[4], /21 jours.*Bulle/s);
  assert.match(notices[6], /35 jours.*Spirouette/s);
  assert.match(notices[7], /42 jours.*Plumette/s);
  assert.match(notices[8], /49 jours.*Nœud/s);
  assert.equal(chooseOutfit('loupio-tenue-49'), true);
  assert.equal(chooseOutfit('loupio-tenue-50'), false);
  assert.equal(chooseOutfit('loupio-tenue-56'), false);
  const firstVariant = mascotSVG();
  for (let count = 50; count <= 63; count++) {
    future.setDate(future.getDate() + 2);
    recordRevisionDay(future);
  }
  assert.equal(chooseOutfit('loupio-tenue-56'), true);
  assert.match(mascotSVG(), /Cape n° 2/);
  assert.equal(chooseOutfit('loupio-tenue-63'), true);
  assert.match(mascotSVG(), /Toque n° 3/);
  assert.equal(chooseOutfit('loupio-tenue-49'), true);
  assert.equal(mascotSVG(), firstVariant);
  assert.equal(chooseMascot('pistache'), true);
  assert.equal(chooseOutfit('loupio-japon'), true);
  assert.equal(chooseOutfit('loupio-france'), true);
  resetProgress();
  assert.equal(reloaded, true);
  assert.equal(normalizeState(testSave()).mascotId, 'pistache');
  assert.equal(normalizeState(testSave()).outfitId, 'loupio-france');
  assert.equal(testSave().revisionDays.length, 63);
  assert.equal(normalizeState(testSave()).xp, 0);
} finally {
  globalThis.setTimeout = timer;
}
console.log('✅ Mascottes : date locale, jours distincts, paliers 2/5/9 à 63, variantes stables, sélection et stockage isolé');
