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

const eventually = async (selector, attempts = 75) => {
  for (let attempt = 0; attempt < attempts; attempt++) {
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

  await openLesson('6e-en5-rules', '.cards .dcard');
  const rules = allLessons('6e').find((l) => l.id === '6e-en5-rules');
  const card = $('.cards .dcard');
  const rule = rules.params.parts[0].params.items.find((item) => item.label === card.textContent);
  tap(card);
  tap($(`.bin[data-drop="${rule.bin === 'yes' ? 'no' : 'yes'}"]`));
  assert.match((await eventually('.feedback.bad .explain')).textContent, /règlement|salles/);
  const replay = state.review.find((q) => q.lessonId === rules.id);
  assert.match(replay.prompt, /ne touche pas les œuvres/);
  assert.equal(replay.choices[replay.answer], rule.bin === 'yes' ? 'Respecte le règlement' : 'Ne respecte pas le règlement');
  state.review = [replay];
  w.location.hash = '#/review';
  (await eventually('.review-start')).click();
  assert.match((await eventually('.stage .question')).textContent, /ne touche pas les œuvres/);
  const answer = $$('.stage .choice').find((button) => button.textContent.trim() === replay.choices[replay.answer]);
  answer.click();
  await eventually('.feedback.ok');
  $('.feedback .fb-continue').click();
  assert.equal((await eventually('.panel h1')).textContent, 'Révision terminée');
  assert.equal(state.review.length, 0);

  const english = subjectFilter.find((subject) => subject.id === 'anglais');
  const greeting = allLessons('6e').find((l) => l.params?.parts?.some((part) => part.params?.audioFirst));
  const listeningPart = greeting.params.parts.find((part) => part.params?.audioFirst);
  const [audio] = buildExam([{ ...greeting.chapter, lessons: [{ ...greeting, ...listeningPart }], subjectInfo: english }], 1);
  assert.ok(audio?.prompt.includes('data-say') && !audio.prompt.includes('class="said"'));

  w.location.hash = '#/exam';
  (await eventually('.toggle-picks')).click();
  $(`.chapter-pick[value="${rules.chapter.id}"]`).click();
  const timeout = w.setTimeout.bind(w);
  const random = w.Math.random;
  let ruleMissed = false;
  try {
    w.setTimeout = (callback, delay, ...args) => timeout(callback, Math.min(delay ?? 0, 15), ...args);
    // Draw the first part of the rules lesson (the sort, rather than the invitation quiz).
    w.Math.random = () => 0;
    $('.exam-panel .start').click();
    w.Math.random = random;
    for (let i = 0; i < 20; i++) {
      const firstChoice = await eventually('.stage .choice:not([disabled]), .score20');
      if (firstChoice.matches('.score20')) break;
      const question = $('.stage .question');
      if (question.textContent.includes('ne touche pas les œuvres')) {
        const current = rules.params.parts[0].params.items.find((item) => item.label === question.querySelector('b').textContent);
        const wrong = current.bin === 'yes' ? 'Ne respecte pas le règlement' : 'Respecte le règlement';
        $$('.stage .choice').find((button) => button.textContent.trim() === wrong).click();
        ruleMissed = true;
      } else {
        firstChoice.click();
      }
      assert.equal($('.stage .choice.right, .stage .choice.wrong, .feedback'), null);
    }
    await eventually('.score20');
  } finally {
    w.setTimeout = timeout;
    w.Math.random = random;
  }
  assert.ok(ruleMissed);
  assert.ok($$('.corr.bad').some((result) => result.textContent.includes('ne touche pas les œuvres') && result.textContent.includes('Bonne réponse')));
  assert.ok(state.review.some((q) => q.lessonId === rules.id && q.prompt.includes('ne touche pas les œuvres')));

  const lab = allLessons('6e').find((l) => l.id === 'pc2-lab');
  await openLesson(lab.id, '.lab-bench');
  const experiment = lab.params.experiments.find((exp) => $('.stage .question').textContent.endsWith(exp.title));
  try {
    w.Math.random = () => 0;
    $('.stage button.go').click();
    await eventually('.q-zone .choice', 200);
  } finally {
    w.Math.random = random;
  }
  const choices = $$('.q-zone .choice');
  assert.notEqual(choices[0].innerHTML, experiment.choices[experiment.answer]);
  choices[0].click();
  await eventually('.feedback.bad .explain');
  const labReplay = state.review.find((q) => q.lessonId === lab.id);
  assert.ok(labReplay.prompt.includes(experiment.into) && labReplay.prompt.includes(experiment.observe));
  assert.equal(labReplay.choices[labReplay.answer], experiment.choices[experiment.answer]);

  w.Audio = class {
    play() { return Promise.reject(new Error('Audio unavailable')); }
    pause() {}
  };
  const thirdGradeListening = allLessons('3e').find(({ engine }) => engine === 'listen');
  for (const id of [thirdGradeListening.id, '5e-en-quotidien-reperes', greeting.id]) {
    const navigated = new Promise((resolve) => w.addEventListener('hashchange', resolve, { once: true }));
    w.location.hash = `#/lesson/${id}`;
    await navigated;
    const audioButton = await eventually('.stage .listen-box .say-btn');
    const transcript = $('.stage .listen-box .show-text');
    const choicesBefore = $$('.stage .choice').map(({ textContent }) => textContent);
    assert.ok(transcript, id);
    assert.equal($('.stage [data-listen-alternative]'), null, id);
    audioButton.click();
    assert.equal((await eventually('.stage .listen-box .said')).textContent, audioButton.dataset.say, id);
    assert.deepEqual($$('.stage .choice').map(({ textContent }) => textContent), choicesBefore, id);
  }
  console.log('Audio : la panne MP3 conserve la transcription et les choix ordinaires de 3e, 5e et 6e.');

  const openedPairs = new Promise((resolve) => w.addEventListener('hashchange', resolve, { once: true }));
  w.location.hash = '#/lesson/6e-en1-sons';
  await openedPairs;
  const sound = await eventually('.stage .say-btn');
  const soundedWord = sound.dataset.say;
  assert.equal($('.stage .show-text'), null);
  assert.ok($$('.stage .choice').some((choice) => choice.textContent.trim() === soundedWord));
  sound.click();
  await eventually('.stage .question b[lang="en-GB"]');
  assert.match($('.stage .question').textContent, /Sans audio/);
  assert.ok(!$$('.stage .choice').some((choice) => choice.textContent.trim() === soundedWord));
  $('.stage .choice[data-i="0"]').click();
  await eventually('.feedback.ok');
  $('.feedback .fb-continue').click();
  (await eventually('[data-listen-alternative]')).click();
  assert.match((await eventually('.stage .question b[lang="en-GB"]')).closest('.question').textContent, /Sans audio/);

  assert.equal(w.localStorage.getItem(realKey), sentinel);
  assert.deepEqual(errors, []);
  console.log('Contrôle et révision : règlement conservé, audio disponible avant la transcription et progression intacte.');
} finally {
  dom.window.close();
}
