import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { statSync } from 'node:fs';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import emmaClips from '../js/audio/emma/clips.js';

const listeners = {};
globalThis.document = {
  addEventListener(type, handler) { listeners[type] = handler; },
  createElement() { return { setAttribute() {} }; },
};

const { hasVoice, speak, speechStatus, stopSpeech, voiceFor, voiceHint, voiceStatus, waitForVoices } = await import('../js/speech.js');
const { default: listen } = await import('../js/engines/listen.js');
const french = { lang: 'fr-FR', name: 'French' };
const american = { lang: 'en-US', name: 'American' };
const british = { lang: 'en_GB', name: 'British' };

test('Emma covers every scripted English phrase across all playable grades', () => {
  const collector = fileURLToPath(new URL('../scripts/english-audio-texts.mjs', import.meta.url));
  assert.deepEqual([...emmaClips.keys()], JSON.parse(execFileSync(process.execPath, [collector], { encoding: 'utf8' })));
  for (const file of emmaClips.values()) {
    assert.match(file, /^[a-f0-9]{24}\.mp3$/);
    assert.ok(statSync(new URL(`../js/audio/emma/${file}`, import.meta.url)).size > 0);
  }
});

test('The fifth-grade listening activity uses the four bundled Emma recordings', async () => {
  globalThis.window = { Audio: class {} };
  let chapters;
  try {
    ({ default: chapters } = await import('../js/content/5e/anglais/index.js'));
  } finally {
    delete globalThis.window;
  }
  const routine = chapters.flatMap((chapter) => chapter.lessons).find((lesson) => lesson.id === '5e-en-quotidien-reperes');
  assert.equal(routine.engine, 'listen');
  assert.equal(routine.params.lang, 'en-GB');
  assert.equal(routine.params.items.length, 4);
  for (const { say, written } of routine.params.items) {
    assert.ok(emmaClips.has(say), say);
    assert.ok(written.prompt.includes(say), say);
  }
});

test('Third-grade listening reuses Emma and gives the written prompt to the mock exam', async () => {
  const { default: writtenChapters } = await import('../js/content/3e/anglais.js?no-audio');
  globalThis.window = { Audio: class {} };
  let recordedChapters;
  try {
    ({ default: recordedChapters } = await import('../js/content/3e/anglais.js'));
  } finally {
    delete globalThis.window;
  }
  const directions = (chapters) => chapters.flatMap((c) => c.lessons).find((l) => l.id === '3e-en-voyages-orientation');
  const { engine, params } = directions(recordedChapters);
  assert.equal(engine, 'listen');
  assert.equal(params.lang, 'en-GB');
  assert.equal(params.items.length, 5);
  const fallback = directions(writtenChapters);
  assert.equal(fallback.engine, 'quiz');
  for (const [i, { say, written }] of params.items.entries()) {
    assert.ok(emmaClips.has(say), say);
    assert.ok(written.prompt.includes(say), say);
    assert.ok(!written.prompt.includes('data-say'));
    assert.equal(fallback.params.questions[i].prompt, written.prompt);
  }
});

test('a known British English phrase plays Emma without an installed voice', async () => {
  const clips = [];
  let failed = false;
  globalThis.window = {
    Audio: class {
      play() { clips.push(this); return Promise.reject(new Error('Missing recording')); }
      pause() { this.paused = true; }
    },
  };
  assert.equal(speechStatus('Good morning!', 'en-GB'), 'available');
  assert.equal(speechStatus('Good morning!', 'en-US'), 'unsupported');
  assert.equal(speak('Good morning!', { lang: 'en-GB', onError: () => { failed = true; } }), true);
  assert.equal(clips[0].src, `js/audio/emma/${emmaClips.get('Good morning!')}`);
  assert.equal(clips[0].crossOrigin, 'anonymous');
  await Promise.resolve();
  assert.equal(failed, true);
  assert.equal(speak('Good morning!'), true);
  stopSpeech();
  assert.equal(clips[1].paused, true);
});

function installSynth(voices) {
  const calls = [];
  globalThis.window = {
    SpeechSynthesisUtterance: class { constructor(text) { this.text = text; } },
    speechSynthesis: Object.assign(new EventTarget(), {
      getVoices: () => voices,
      cancel: () => calls.push('cancel'),
      speak: (utterance) => calls.push(utterance),
    }),
  };
  return calls;
}

test('with only French voices, English neither cancels nor speaks', () => {
  const calls = installSynth([french]);
  assert.equal(voiceStatus(), 'missing');
  assert.equal(hasVoice(), false);
  assert.equal(speak('Hello'), false);
  assert.deepEqual(calls, []);
  assert.equal(hasVoice('fr-FR'), true);
  assert.equal(speak('Bonjour', 'fr-FR'), true);
  assert.strictEqual(calls[1].voice, french);
  assert.equal(calls[1].lang, 'fr-FR');
  assert.equal(speak('Bonjour', { lang: 'fr-FR' }), true);
  assert.strictEqual(calls[3].voice, french);
});

test('with only English voices, British English can use another English accent', () => {
  const calls = installSynth([american]);
  assert.equal(hasVoice(), true);
  assert.equal(hasVoice('fr-FR'), false);
  assert.equal(speak('Bonjour', 'fr-FR'), false);
  assert.deepEqual(calls, []);
  assert.equal(speak('Hello', 'en-GB', 0.9), true);
  assert.strictEqual(calls[1].voice, american);
  assert.equal(calls[1].lang, 'en-US');
  assert.equal(calls[1].rate, 0.9);
});

test('with French and English voices, prefer the requested accent over other accents', () => {
  const calls = installSynth([french, american, british]);
  assert.strictEqual(voiceFor('EN-gb'), british);
  assert.strictEqual(voiceFor('en_US'), american);
  assert.strictEqual(voiceFor('fr-CA'), french);
  assert.equal(speak('Hello'), true);
  assert.strictEqual(calls[1].voice, british);
  assert.equal(calls[1].lang, 'en-GB');
  assert.equal(calls[1].rate, 0.9);
});

test('choose UK, then US before other English accents, with better local voices first in each region', () => {
  const canadian = { lang: 'en-CA', name: 'Enhanced', localService: true };
  const regionalBritish = { lang: 'en-GB-x-test', name: 'Kate', localService: true };
  const premiumBritish = { lang: 'en-GB', name: 'Daniel (Premium)', localService: true };
  assert.strictEqual(voiceFor('en-GB', [canadian, american]), american);
  assert.strictEqual(voiceFor('en-GB', [canadian, american, british, regionalBritish]), regionalBritish);
  assert.strictEqual(voiceFor('en', [canadian, american, regionalBritish, premiumBritish]), premiumBritish);
});

test('a late voice can play on the next tap, never when voiceschanged fires', async () => {
  const voices = [];
  const calls = installSynth(voices);
  const button = {
    dataset: { say: 'Hello', lang: 'en-GB' },
    isConnected: true,
    nextElementSibling: null,
    after(message) {
      this.nextElementSibling = message;
      message.classList = { contains: (name) => message.className.split(' ').includes(name) };
      message.remove = () => { this.nextElementSibling = null; };
    },
  };
  const click = () => listeners.click({
    preventDefault() {},
    target: { closest: (selector) => selector === '[data-say]' ? button : null },
  });
  assert.equal(voiceStatus(), 'pending');
  const loading = waitForVoices();
  click();
  assert.match(button.nextElementSibling.textContent, /Réessaie/);
  voices.push(british);
  window.speechSynthesis.dispatchEvent(new Event('voiceschanged'));
  assert.deepEqual(await loading, [british]);
  assert.deepEqual(calls, []);
  click();
  assert.equal(calls[1].text, 'Hello');
  assert.equal(button.nextElementSibling, null);
});

test('voice discovery times out without playing and still accepts a later voice', async () => {
  const voices = [];
  const calls = installSynth(voices);
  assert.deepEqual(await waitForVoices(5), []);
  assert.equal(voiceStatus(), 'missing');
  assert.equal(speak('Hello'), false);
  voices.push(british);
  assert.equal(voiceStatus(), 'available');
  assert.deepEqual(calls, []);
});

test('listening presents a control for a pending voice and never queues playback', async () => {
  const voices = [];
  const calls = installSynth(voices);
  const params = {
    items: [{ say: 'Hello', choices: ['Bonjour', 'Salut'], answer: 0, explain: 'Une salutation.' }],
    prompt: 'Écoute le mot.',
  };
  const api = { lesson: { topic: 'Greetings' }, ask: async ({ prompt }) => {
    assert.match(prompt, /data-say="Hello"/);
    assert.match(prompt, /Voir le texte/);
  } };
  await listen.play(null, api, params);
  voices.push(american);
  const mockSetTimeout = test.mock.method(globalThis, 'setTimeout');
  try {
    // A standard lesson may supply its own written fallback and still reveal a transcript.
    const withFallback = { ...params, items: [{ ...params.items[0], written: { prompt: 'Lis « Hello ».' } }] };
    await listen.play(null, api, withFallback);
    assert.equal(mockSetTimeout.mock.callCount(), 0);
    assert.deepEqual(calls, []);
  } finally {
    mockSetTimeout.mock.restore();
  }
  voices.splice(0, 1, french);
  await listen.play(null, { ...api, ask: async ({ prompt }) => {
    assert.match(prompt, /Lis et choisis/);
    assert.match(prompt, /Anglais/);
    assert.match(prompt, /lang="en-GB" class="said">Hello</);
    assert.match(prompt, /Réessayer la lecture/);
    assert.doesNotMatch(prompt, /Écoute le mot/);
  } }, params);
});

test('voice hints distinguish missing speech support and use the requested language', () => {
  installSynth([american]);
  assert.match(voiceHint('fr-FR'), /Français/);
  assert.doesNotMatch(voiceHint('fr-FR'), /Anglais/);
  delete window.SpeechSynthesisUtterance;
  assert.equal(voiceStatus('fr-FR'), 'unsupported');
  assert.match(voiceHint('fr-FR'), /pas disponible dans ce navigateur/);
});
