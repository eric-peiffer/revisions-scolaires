// Focused checks against the same bundle and jsdom as tests/run-dom.sh.
// Run with JSDOM_DIR and BUNDLE pointing at those existing outputs.
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { readFileSync } from 'node:fs';
import { setTimeout as sleep } from 'node:timers/promises';
import { join } from 'node:path';

const require = createRequire(join(process.env.JSDOM_DIR, 'index.js'));
const { JSDOM, VirtualConsole } = require('jsdom');
const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const bundle = readFileSync(process.env.BUNDLE, 'utf8');
const errors = [];
const consoleLog = new VirtualConsole();
consoleLog.on('jsdomError', (error) => errors.push(error));
consoleLog.on('error', (error) => errors.push(error));
const dom = new JSDOM(html, { url: 'http://rev6.local/?test=1', runScripts: 'outside-only',
  pretendToBeVisual: true, virtualConsole: consoleLog });
const { window: w } = dom;
const d = w.document;
const $ = (selector) => d.querySelector(selector);
const $$ = (selector) => [...d.querySelectorAll(selector)];
const realKey = 'revisions-scolaires.v1';
const testKey = 'revisions-scolaires.test.v1';
const sentinel = JSON.stringify({ level: '6e', stars: { 'm3-cercle': 3 } });
w.localStorage.setItem(realKey, sentinel);
w.localStorage.setItem(testKey, JSON.stringify({ level: '6e', muted: true, stars: { 'm3-cercle': 2 } }));
w.scrollTo = () => {};
w.Element.prototype.scrollIntoView = () => {};
w.HTMLCanvasElement.prototype.getContext = () => new Proxy({}, { get: () => () => {} });
w.matchMedia = () => ({ matches: false, addEventListener() {}, removeEventListener() {} });
w.structuredClone ??= structuredClone;
w.eval(bundle);
const { state, LEVELS, allLessons, buildExam } = w.__rev6;

const eventually = async (selector) => {
  for (let attempt = 0; attempt < 75; attempt++) {
    const node = $(selector);
    if (node) return node;
    await sleep(20);
  }
  assert.fail(`Missing ${selector} at ${w.location.hash}`);
};
async function openLesson(id, control) {
  w.location.hash = `#/lesson/${id}`;
  await eventually(control);
  assert.equal($('.timer, .catch-area, .stage .choice, .stage input'), null);
}
function tap(node) {
  for (const type of ['pointerdown', 'pointerup', 'click']) {
    node.dispatchEvent(new w.MouseEvent(type, { bubbles: true, cancelable: true, button: 0 }));
  }
}
async function correction(id, expected) {
  assert.match((await eventually('.feedback.bad .explain')).textContent, expected);
  assert.ok(state.review.some((q) => q.lessonId === id && q.level === '6e' && q.kind === 'mcq'));
  $('.feedback .fb-continue').click();
  await sleep(0);
}

try {
  await openLesson('m3-cercle', '.label-row select');
  const legends = ['Centre', 'Rayon', 'Diamètre', 'Corde hors du centre'];
  const selects = $$('.label-row select');
  assert.equal(selects.length, legends.length);
  selects.forEach((select, i) => {
    select.value = legends[i === 0 ? 1 : i];
    select.dispatchEvent(new w.Event('change', { bubbles: true }));
  });
  $('.stage .check').click();
  await correction('m3-cercle', /CentreRayonDiamètreCorde hors du centre/);
  await eventually('.stage .choice, .stage input');
  console.log('Cercle : une mauvaise légende corrigée, trois correctes, puis calcul.');

  await openLesson('m7-durees', '.nl-hit');
  tap($('.nl-hit[data-i="0"]'));
  $('.nl-check').click();
  await correction('m7-durees', /L’arrivée est à/);
  await eventually('.nl-move:not([disabled])');
  const prompt = $('.stage .question').textContent;
  const [, minutes, duration] = prompt.match(/commence à \d+ h (\d+) et dure (\d+) min/);
  const position = (Number(minutes) + Number(duration)) / 5;
  assert.ok(position > 8 && position < 16);
  tap($('.nl-hit[data-i="0"]'));
  for (let tick = 0; tick < position; tick++) $('.nl-move[data-d="1"]').click();
  $('.nl-check').click();
  await eventually('.feedback.ok');
  console.log('Durée : placement faux au toucher, correction, puis placement juste avec les boutons d’ajustement.');

  await openLesson('m8-reconnaitre', '.cards .dcard');
  const offer = $$('.cards .dcard').find((card) => card.textContent.includes('Affiches'));
  assert.ok(offer);
  tap(offer);
  tap($('.bin[data-drop="constant"]'));
  await correction('m8-reconnaitre', /15 €/);
  assert.ok($('.bin[data-drop="variable"] .dcard.placed-bad'));
  const badges = $$('.cards .dcard').find((card) => card.textContent.includes('Badges'));
  tap(badges);
  tap($('.bin[data-drop="constant"]'));
  await eventually('.feedback.ok');
  console.log('Tarifs : deux cartes triées, une corrigée dans le bon bac.');

  await openLesson('6e-fr7-contexte', '.tg-word');
  const item = allLessons('6e').find((l) => l.id === '6e-fr7-contexte')
    .params.parts[0].params.items.find((candidate) => candidate.ask === $('.stage .question').textContent);
  const targetWords = item.sentence.match(/\[([^\]]+)\]/)[1].split(' ');
  const words = $$('.tg-word');
  words.filter((word) => targetWords.includes(word.textContent)).slice(1).forEach((word) => word.click());
  $('.tg-check').click();
  await correction('6e-fr7-contexte', /La réponse/);
  assert.ok(await eventually('.tg-word:not([disabled])'));
  console.log('Vocabulaire : indice incomplet sélectionné, corrigé puis rejoué sur une autre phrase.');

  const subjectFilter = LEVELS.find((level) => level.id === '6e').subjects;
  const alteredIds = new Set(['m3-cercle', 'm7-durees', 'm8-reconnaitre', '6e-fr7-contexte']);
  const chapters = subjectFilter.flatMap((subject) => subject.chapters.map((chapter) => ({
    ...chapter, subjectInfo: subject, lessons: chapter.lessons.filter((lesson) => alteredIds.has(lesson.id)),
  })).filter((chapter) => chapter.lessons.length));
  const exam = buildExam(chapters);
  assert.equal(exam.length, 20);
  assert.deepEqual(new Set(exam.map((q) => q.lessonId)), alteredIds);
  assert.ok(exam.every((q) => q.kind === 'mcq' || q.kind === 'num'));
  assert.equal(state.stars['m3-cercle'], 2);
  assert.equal(w.localStorage.getItem(realKey), sentinel);
  assert.deepEqual(errors, []);
  console.log('Contrôle : 20 questions réutilisables ; progression historique et réelle intacte.');
} finally {
  dom.window.close();
}
