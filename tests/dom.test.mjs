// DOM smoke test without a real browser (fallback when headless browsers cannot start):
// bundles the app with esbuild, loads it in jsdom and plays every lesson, the review queue
// and a mock test through simulated pointer/tap events and the on-screen keypad.
// Fails on any uncaught error or console.error.
// Run: ./tests/run-dom.sh
import { createRequire } from 'node:module';
import { readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const require = createRequire(join(process.env.JSDOM_DIR, 'index.js'));
const { JSDOM, VirtualConsole } = require('jsdom');
const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const bundle = readFileSync(process.env.BUNDLE, 'utf8');
const html = readFileSync(join(ROOT, 'index.html'), 'utf8').replace(/<script type="module"[^>]*><\/script>/, '');
const ONLY = process.env.ONLY ? process.env.ONLY.split(',') : null;

const errors = [];
const vc = new VirtualConsole();
vc.on('jsdomError', (e) => errors.push(`jsdomError: ${e.message}`));
vc.on('error', (...a) => errors.push(`console.error: ${a.join(' ')}`));

const dom = new JSDOM(html, { url: 'http://rev6.local/?test=1', runScripts: 'outside-only', pretendToBeVisual: true, virtualConsole: vc });
const w = dom.window;
const d = w.document;

// --- environment shims for what jsdom does not implement (layout, canvas, audio) ---
const realSetTimeout = w.setTimeout.bind(w);
w.setTimeout = (fn, ms = 0, ...a) => realSetTimeout(fn, Math.min(ms, 15), ...a); // fast-forward animations
w.scrollTo = () => {};
w.Element.prototype.scrollIntoView = function () {};
w.HTMLCanvasElement.prototype.getContext = () => new Proxy({}, { get: () => () => {} });
w.matchMedia = (query) => ({ matches: Boolean(process.env.HAPTICS_IOS && query === '(pointer: coarse)'), addEventListener() {}, removeEventListener() {} });
let dropTarget = null;
d.elementFromPoint = () => dropTarget;
w.confirm = () => true;
w.structuredClone ??= structuredClone;
if (!w.PointerEvent) w.PointerEvent = w.MouseEvent;
if (process.env.HAPTICS_IOS) {
  Object.defineProperty(w.HTMLInputElement.prototype, 'switch', { get() { return this.hasAttribute('switch'); } });
  Object.defineProperty(w.navigator, 'maxTouchPoints', { value: 5 });
}
const playback = [];
const recordedPlayback = [];
w.Audio = class {
  play() { recordedPlayback.push(this.src); return Promise.resolve(); }
  pause() {}
};
const speech = new w.EventTarget();
let voices = [];
speech.getVoices = () => voices;
speech.speak = (utterance) => playback.push(utterance);
speech.cancel = () => {};
Object.defineProperty(w, 'speechSynthesis', { value: speech });
w.SpeechSynthesisUtterance = class { constructor(text) { this.text = text; } };
// the child's real progress (sentinel) must survive a full test run untouched
// (both the current real key and the former app's key)
const REAL_KEYS = ['revisions-scolaires.v1', 'revisions6e.v1'];
const SENTINEL = JSON.stringify({ xp: 4242, stars: { sentinel: 3 } });
REAL_KEYS.forEach((k) => w.localStorage.setItem(k, SENTINEL));
w.eval(bundle);

const sleep = (ms) => new Promise((r) => realSetTimeout(r, ms));
const $$ = (sel) => [...d.querySelectorAll(sel)].filter((e) => e.isConnected && !e.closest('[hidden]') && !e.closest('[style*="display: none"]') && !e.closest('[style*="display:none"]'));
const $ = (sel) => $$(sel)[0];
const rand = (n) => Math.floor(Math.random() * n);
const pe = (type, el, x = 10, y = 10) => el.dispatchEvent(new w.PointerEvent(type, { bubbles: true, cancelable: true, clientX: x, clientY: y, button: 0, pointerType: 'touch' }));
const press = (el, key) => {
  el.focus();
  el.dispatchEvent(new w.KeyboardEvent('keydown', { key, bubbles: true, cancelable: true }));
};

/** A finger tap: pointerdown → pointerup → click, as a touch screen sends them. */
function tap(el) {
  if (!el.matches(':disabled')) el = el.querySelector(':scope > .haptic-label') || el;
  pe('pointerdown', el); pe('pointerup', el);
  el.dispatchEvent(new w.MouseEvent('click', { bubbles: true, cancelable: true }));
}
/** A finger drag: press, move more than the 8 px threshold over `to`, release. */
function drag(el, to) {
  dropTarget = to;
  pe('pointerdown', el, 10, 10); pe('pointermove', el, 40, 60); pe('pointermove', el, 80, 120); pe('pointerup', el, 80, 120);
  dropTarget = null;
}
function keypadType(input, text) {
  input.focus();
  pe('pointerdown', input);
  if (!d.querySelector('#keypad.open')) throw new Error('keypad did not open');
  input.value = '';
  for (const ch of text) tap(d.querySelector(`#keypad button[data-k="${ch}"]`));
}

const used = {};
const use = (k) => { used[k] = (used[k] || 0) + 1; };
async function act() {
  let x;
  if ((x = $('.feedback .fb-continue'))) { tap(x); return use('continuer'); }
  if ((x = $('.go:not([disabled])'))) { tap(x); return use('lab'); }
  // mastery loop (missed questions again at the end): the random player answers right half the time,
  // reading the answer the test profile exposes, so every lesson can finish
  const m = $('.mastery[data-test-answer]');
  if (m && Math.random() < 0.5) {
    const ans = m.dataset.testAnswer;
    const c = m.querySelector(`.choice[data-i="${ans}"]:not([disabled])`);
    const inp = m.querySelector('input.num:not([disabled])');
    if (c) { tap(c); return use('mastery'); }
    if (inp) { keypadType(inp, ans.replace(/[\s\u202f\u00a0]/g, '').replace('−', '')); tap(d.querySelector('#keypad .kp-ok')); return use('mastery'); }
  }
  if (Math.random() < 0.15 && (x = $('.show-text, .listen-box .say-btn'))) { tap(x); use('listen-tools'); }
  if ((x = $$('.choice:not([disabled])')).length) { tap(x[rand(x.length)]); return use('choice'); }
  if ((x = $$('.target:not([disabled])')).length) { tap(x[rand(x.length)]); return use('shooter'); }
  // new engines (Histoire-Géo-EMC, Français, Anglais)
  if ((x = $$('.fr-mark')).length && !$('.feedback')) { tap(x[rand(x.length)]); return use('frise'); }
  if ((x = $$('.map-spot')).length && !$('.feedback')) { tap(x[rand(x.length)]); return use('map'); }
  if ((x = $$('.tg-word:not([disabled])')).length) {
    for (let i = 0; i < 1 + rand(2); i++) tap(x[rand(x.length)]);
    const c = $('.tg-check:not([disabled])');
    if (c) tap(c);
    return use('tagger');
  }
  if ((x = $$('input.txt:not([disabled])')).length) {
    const words = ['chante', 'finissons', 'été', 'allés', 'mangeait', 'are', 'is', 'et', 'a'];
    for (const i of x) {
      i.focus();
      i.value = words[rand(words.length)];
      if (Math.random() < 0.4 && (x = $$('.accent-bar .acc')).length) tap(x[rand(x.length)]);
      i.dispatchEvent(new w.Event('input', { bubbles: true }));
    }
    if (Math.random() < 0.3 && $('.say-btn')) tap($('.say-btn'));
    tap($('.txt-check:not([disabled])'));
    return use('typed');
  }
  if ((x = $$('.bd-pool .bd-tok:not([disabled])')).length) {
    for (let i = 0; i < 1 + rand(3) && x.length; i++) tap(x.splice(rand(x.length), 1)[0]);
    if (Math.random() < 0.2 && $('.bd-line .bd-tok')) tap($('.bd-line .bd-tok'));
    const c = $('.bd-check:not([disabled])');
    if (c && Math.random() < 0.5) tap(c);
    return use('builder');
  }
  if ((x = $('.bd-check:not([disabled])'))) { tap(x); return use('builder'); }
  if ((x = $('.amount-check:not([disabled])'))) {
    const add = $$('.amount-change[data-delta="1"]');
    tap(add[rand(add.length)]);
    tap(x);
    return use('build-amount');
  }
  if ((x = $$('.posed input.d:not(.carry):not([disabled])')).length) {
    for (const i of x.slice(-3)) keypadType(i, String(rand(10)));
    const fin = $('input.final:not([disabled])');
    if (fin) keypadType(fin, '12,5');
    if ($('.check')) tap($('.check'));
    return use('posed');
  }
  if ((x = $$('.trace-in:not([disabled])')).length) {
    const answers = JSON.parse($('.trace').dataset.testAnswers);
    x.forEach((input, i) => keypadType(input, answers[i].replace(/\s/g, '')));
    tap($('.trace-check'));
    return use('trace');
  }
  if ((x = $$('input.num:not([disabled])')).length) {
    for (const i of x) keypadType(i, String(rand(30)) + (Math.random() < 0.3 ? ',5' : ''));
    tap(d.querySelector('#keypad .kp-ok'));
    const ok = $('.step-box .btn.ok:not([disabled])');
    if (ok) tap(ok);
    return use('keypad');
  }
  if ((x = $$('.step-box button:not([disabled])').at(-1))) { tap(x); return use('step-ok'); }
  if ((x = $$('.tok.op')).length) { tap(x[rand(x.length)]); return use('priorities'); }
  const bins = $$('.bin');
  const card = $('.cards .dcard:not(.placed-ok):not(.placed-bad)');
  if (bins.length && card) {
    if (Math.random() < 0.6) { drag(card, bins[rand(bins.length)]); use('sort-drag'); } else { tap(card); tap(bins[rand(bins.length)]); use('sort-tap'); }
    return;
  }
  const nestBoxes = $$('.nest-box');
  const ncard = $('.cards .dcard:not(.placed-ok):not(.placed-bad)');
  if (nestBoxes.length && ncard) {
    const target = nestBoxes[rand(nestBoxes.length)];
    if (Math.random() < 0.5) { drag(ncard, target); use('nest-drag'); } else { tap(ncard); tap(target); use('nest-tap'); }
    return;
  }
  if ((x = $$('.nl-hit')).length && $('.nl-check')) { tap(x[rand(x.length)]); tap($('.nl-check')); return use('numberline'); }
  if ((x = $$('.pr-btn:not([disabled])')).length) { for (let i = 0; i < 1 + rand(5); i++) tap(x[rand(x.length)]); tap($('.pr-check')); return use('protractor'); }
  if ((x = $$('.grid-cell')).length && $('.grid-check:not([disabled])')) { for (let i = 0; i < 1 + rand(4); i++) tap(x[rand(x.length)]); tap($('.grid-check')); return use('grid'); }
  if ($('.order-slot')) {
    const pool = $('.cards .dcard');
    if (pool) {
      const empty = $$('.order-slot').find((s) => !s.children.length);
      if (empty && Math.random() < 0.5) { drag(pool, empty); return use('order-drag'); }
      tap(pool); return use('order-tap');
    }
    if ((x = $('.check:not([disabled])'))) { tap(x); return use('check'); }
  }
  if ((x = $$('.liquids .dcard').find((c) => c.style.display !== 'none'))) {
    const empty = $('.layer.empty');
    if (empty && Math.random() < 0.5) { drag(x, empty); use('tube-drag'); } else { tap(x); if (empty) tap(empty); use('tube-tap'); }
    return;
  }
  if ($('.tube') && (x = $('.check:not([disabled])'))) { tap(x); return use('check'); }
  if ((x = $$('.label-row select:not([disabled])')).length) {
    for (const s of x) { s.selectedIndex = 1 + rand(s.options.length - 1); s.dispatchEvent(new w.Event('change', { bubbles: true })); }
    use('diagram');
  }
  if ((x = $$('.mcard:not(.flipped):not(.done)')).length) { tap(x[rand(x.length)]); return use('memory'); }
  if ((x = $$('.hot:not([disabled])')).length) { tap(x[rand(x.length)]); return use('hunt'); }
  if ((x = $$('.big-arrows .btn:not([disabled])')).length) { for (let i = 0; i < rand(4); i++) tap(x[rand(x.length)]); tap($('.check')); return use('shifter'); }
  if ((x = $('.check:not([disabled])'))) { tap(x); return use('check'); }
  if ((x = $('.catch-area'))) { pe('pointerdown', x, rand(300), 300); use('catch'); }
}

async function until(pred, max) {
  for (let i = 0; i < max; i++) {
    if (pred()) return i;
    await act().catch((e) => errors.push(`harness: ${e.message}`));
    await sleep(25);
  }
  return -1;
}

const go = async (hash) => { w.location.hash = hash; await sleep(30); };
const results = [];
let failed = 0;
await sleep(50);
{
  await go('#/haptique');
  const buttons = $$('.haptic-test-buttons [data-haptic-pattern]');
  const compare = $$('.haptic-test-compare [data-haptic-pattern]');
  const expected = 'tap,good,bad,win';
  let ok = buttons.map((b) => b.dataset.hapticPattern).join() === expected && w.__rev6.state.level === null
    && d.querySelector('link[rel="manifest"]').getAttribute('href') === 'manifest.test.webmanifest';
  if (process.env.HAPTICS_IOS) {
    const sw = $('.haptic-switch');
    let actions = 0;
    const nativeButtons = [...buttons.slice(1), ...compare];
    ok = ok && compare.map((b) => b.dataset.hapticPattern).join() === 'good,bad';
    const beforeTap = sw?.checked;
    tap(buttons[0]);
    ok = ok && !buttons[0].querySelector('.haptic-label') && sw?.checked === beforeTap;
    nativeButtons.forEach((b) => b.addEventListener('click', () => actions++));
    for (const [i, button] of nativeButtons.entries()) {
      const label = button.querySelector('.haptic-label');
      ok = ok && label?.control === sw;
      const before = sw?.checked;
      tap(button);
      ok = ok && sw?.checked !== before && actions === i + 1;
    }
    const before = sw?.checked;
    buttons[1]?.click(); // keyboard / programmatic button path: no switch
    ok = ok && sw?.checked === before && actions === nativeButtons.length + 1;
    if (buttons[1]) {
      buttons[1].disabled = true;
      buttons[1].querySelector('.haptic-label')?.click();
      ok = ok && sw?.checked === before && actions === nativeButtons.length + 1;
    }
  } else {
    ok = ok && !compare.length && !$('.haptic-switch');
  }
  results.push(`${ok ? '✅' : '❌'} banc haptique : quatre boutons accessibles sans choisir de classe${process.env.HAPTICS_IOS ? ', toucher silencieux et deux touchers pour comparer, aucune duplication' : ''}`);
  if (!ok) failed++;
  if (process.env.HAPTICS_IOS) {
    const experiments = $('.haptic-experiments');
    let attempts = 0;
    const countSwitchClicks = ({ target }) => {
      if (target.matches?.('input[switch]') && (experiments.contains(target) || d.head.contains(target))) attempts++;
    };
    d.addEventListener('click', countSwitchClicks);
    const discrepancies = [];
    for (const [id, expected] of [['a-confirm', 2], ['a-error', 3], ['b', 2], ['c', 2], ['d', 2], ['e', 2]]) {
      attempts = 0;
      const control = experiments.querySelector(`[data-experiment="${id}"]`);
      // jsdom's MouseEvent fallback has no PointerEvent.isPrimary property.
      if (id === 'c') {
        const down = new w.MouseEvent('pointerdown', { bubbles: true, button: 0 });
        Object.defineProperty(down, 'isPrimary', { value: true });
        control.dispatchEvent(down);
        control.click();
      } else {
        tap(control);
      }
      await sleep(30);
      if (attempts !== expected) discrepancies.push(`${id} : ${attempts}/${expected}`);
    }
    d.removeEventListener('click', countSwitchClicks);
    results.push(discrepancies.length ? `❌ expériences haptiques A–E : ${discrepancies.join(', ')}`
      : '✅ expériences haptiques A–E : nombre de déclenchements DOM attendu (pas de mesure physique)');
    if (discrepancies.length) failed++;
  }
  await go('#/');
}
{
  const routed = new Promise((resolve) => w.addEventListener('hashchange', resolve, { once: true }));
  w.location.hash = '#/voix';
  await routed;
  const english = $('.voice-test button[data-lang="en-GB"]');
  const french = $('.voice-test button[data-lang="fr-FR"]');
  const emma = $('.voice-test button[data-say="Good morning!"]');
  const emmaCe1 = $('.voice-test button[data-say="Hello, Sam!"]');
  const fr = { name: 'Thomas', lang: 'fr-FR', localService: true };
  const en = { name: 'Daniel (Premium)', lang: 'en-GB', localService: true };
  if (english) tap(english);
  const silent = playback.length === 0;
  if (emma) tap(emma);
  if (emmaCe1) tap(emmaCe1);
  const recorded = playback.length === 0 && recordedPlayback.length === 2
    && new Set(recordedPlayback).size === 2
    && recordedPlayback.every((url) => /^js\/audio\/emma\/[a-f0-9]+\.mp3$/.test(url));
  voices.push(fr, en);
  w.speechSynthesis.dispatchEvent(new w.Event('voiceschanged'));
  await sleep(30);
  const loaded = playback.length === 0 && $$('.voice-list li').length === 2;
  if (english) tap(english);
  if (french) tap(french);
  const ok = silent && recorded && loaded && playback.length === 2
    && playback[0].voice === en && playback[0].lang === 'en-GB' && playback[1].voice === fr;
  results.push(`${ok ? '✅' : '❌'} banc des voix : Emma sans voix système, anglais et français au toucher`);
  if (!ok) failed++;
  voices = [];
  playback.length = 0;
  await go('#/');
}
// first launch (empty test profile): the level picker comes first
{
  const tiles = $$('.level-picker .level-tile');
  const active = tiles.filter((t) => !t.disabled);
  const soon = tiles.filter((t) => t.disabled && /bientôt/.test(t.textContent));
  const ok = tiles.length === 12 && active.length === w.__rev6.LEVELS.filter((l) => l.subjects.some((s) => s.chapters.length)).length && soon.length === 12 - active.length;
  results.push(`${ok ? '✅' : '❌'} premier lancement : choix de la classe (${tiles.length} classes, ${active.length} active(s) : ${active.map((t) => t.dataset.level).join(', ')}, ${soon.length} « bientôt »)`);
  if (!ok) failed++;
  tap(d.querySelector('.level-tile[data-level="cp"]')); // disabled: nothing happens
  await sleep(30);
  const stillPicker = !!$('.level-picker') && w.__rev6.state.level === null;
  tap(d.querySelector('.level-tile[data-level="6e"]'));
  await sleep(50);
  const ok2 = stillPicker && w.__rev6.state.level === '6e' && $$('.subject-card').length === 8
    && !$('.subject-card[href="#/matiere/technologie"]') && /6e/.test($('.level-chip')?.textContent || '');
  results.push(`${ok2 ? '✅' : '❌'} classe « bientôt » inactive ; 6e choisie → huit cartes de matière`);
  if (!ok2) failed++;
  tap($('#tabbar a[href="#/profil"]'));
  await sleep(50);
  tap($('a[href="#/reglages"]'));
  await sleep(50);
  const theme = $('input[name="theme"][value="dark"]');
  const wasAuto = $('input[name="theme"][value="auto"]').checked && !d.documentElement.dataset.theme;
  tap(theme);
  await go('#/badges');
  const badgesPage = !!$('.badge-group') && $('#tabbar [aria-current="page"]').hash === '#/profil';
  await go('#/reglages');
  const darkSaved = $('input[name="theme"][value="dark"]').checked && d.documentElement.dataset.theme === 'dark'
    && JSON.parse(w.localStorage.getItem('revisions-scolaires.test.v1')).theme === 'dark';
  tap($('input[name="theme"][value="light"]'));
  const lightApplied = d.documentElement.dataset.theme === 'light';
  tap($('input[name="theme"][value="auto"]'));
  const backToAuto = !d.documentElement.dataset.theme;
  const settingsOk = wasAuto && badgesPage && darkSaved && lightApplied && backToAuto;
  results.push(`${settingsOk ? '✅' : '❌'} profil → badges et réglages ; thème Auto/Clair/Sombre choisi et enregistré`);
  if (!settingsOk) failed++;
  tap($('a[href="#/niveau"]'));
  await sleep(50);
  const ok3 = !!$('.level-picker') && d.querySelector('.level-tile[data-level="6e"]').getAttribute('aria-pressed') === 'true';
  tap(d.querySelector('.level-tile[data-level="6e"]'));
  await sleep(50);
  results.push(`${ok3 && $('.subject-card') ? '✅' : '❌'} « Changer de classe » rouvre le choix (6e cochée) puis revient aux matières`);
  if (!(ok3 && $('.subject-card'))) failed++;
}
if (!$('.subject-card')) { console.error('❌ la page d’accueil ne s’affiche pas'); process.exit(1); }
{
  const state = w.__rev6.state;
  const savedState = structuredClone(state);
  const testKey = 'revisions-scolaires.test.v1';
  const NativeDate = w.Date;
  const previousHearts = w.__REV6_TEST_HEARTS;
  let timeOffset = 0;
  w.Date = class extends NativeDate {
    constructor(...args) { super(...(args.length ? args : [NativeDate.now() + timeOffset])); }
    static now() { return NativeDate.now() + timeOffset; }
  };
  const localDay = (day) => { timeOffset = new NativeDate(2027, 0, day, 12).getTime() - NativeDate.now(); };
  const savedDays = () => JSON.parse(w.localStorage.getItem(testKey)).revisionDays;
  const characters = () => $$('.mascot-characters input[type="radio"]');
  const outfits = () => $$('.mascot-outfits input[type="radio"]');
  const preview = () => $('.mascot-preview svg');
  const choose = (input) => tap(input.closest('label'));
  const review = { kind: 'mcq', topic: 'Mascottes', prompt: 'Choisis Oui.', keepOrder: true, choices: ['Oui', 'Non'], answer: 0, explain: 'Réponds Oui.', level: '6e' };

  await go('#/profil');
  const initial = characters().length === 1 && characters()[0].checked
    && outfits().length === 1 && outfits()[0].value === 'classic' && outfits()[0].checked
    && $('.mascot-preview strong').textContent === 'Loupio · Classique'
    && $$('.mascot-locked').length === 1 && $('.mascot-locked svg')?.getAttribute('aria-hidden') === 'true'
    && $('.mascot-locked progress')?.max === 2 && !$('#toast-zone .mascot-reward');
  localDay(1);
  await go('#/lesson/5e-fr-heros-lecture');
  const onlyOpened = savedDays()?.length === 0;
  tap($('.quit'));
  await sleep(30);
  const quitLesson = savedDays()?.length === 0;
  await go('#/lesson/5e-fr-heros-lecture');
  const lesson = await until(() => $('.end-title')?.textContent === 'Leçon terminée !', 150);
  const firstDay = lesson >= 0 && savedDays()?.join() === '2027-01-01';
  tap($('.lesson-end .again'));
  const replay = await until(() => $('.lesson-end'), 150);
  const duplicate = replay >= 0 && savedDays()?.join() === '2027-01-01';

  localDay(2);
  w.__REV6_TEST_HEARTS = 100;
  await go('#/lesson/5e-fr-heros-defi');
  const challenge = await until(() => $('.end-title')?.textContent === 'Défi réussi !', 150);
  const noChallenge = challenge >= 0 && savedDays()?.join() === '2027-01-01';
  await go('#/exam');
  tap($('.start'));
  const exam = await until(() => $('.score20'), 200);
  const noExam = exam >= 0 && savedDays()?.join() === '2027-01-01';

  await go('#/niveau');
  tap($('.level-tile[data-level="6e"]'));
  await sleep(30);
  state.review = [review];
  localDay(4);
  const wrongReview = async () => {
    await go('#/review');
    tap($('.review-start'));
    tap($$('.choice')[1]);
    await sleep(5);
  };
  await wrongReview();
  tap($('.quit'));
  await go('#/');
  const quitReview = savedDays()?.join() === '2027-01-01';
  await wrongReview();
  tap($('.fb-continue'));
  await Promise.resolve();
  const announced = $('#toast-zone .mascot-reward')?.textContent.includes('Pistache');
  const secondDay = $('h1')?.textContent === 'Révision terminée'
    && savedDays()?.join() === '2027-01-01,2027-01-04';

  await go('#/profil');
  const unlocked = characters().length === 2 && characters()[0].checked && $('.mascot-locked progress')?.max === 5;
  choose(characters()[1]);
  const savedChoice = characters()[1].checked && JSON.parse(w.localStorage.getItem(testKey)).mascotId === 'pistache';
  await wrongReview();
  const feedback = $('.feedback .explain b')?.textContent === 'Pistache t’explique :'
    && $('.feedback .mascot')?.getAttribute('aria-label') === 'Pistache, le lapin';
  tap($('.quit'));
  await go('#/niveau');
  tap($('.level-tile[data-level="ce1"]'));
  await go('#/profil');
  const global = characters()[1]?.checked && $('.mascot-locked progress')?.value === 2;

  state.revisionDays = Array.from({ length: 77 }, (_, i) => new NativeDate(NativeDate.UTC(2027, 0, i + 1)).toISOString().slice(0, 10));
  await go('#/');
  await go('#/profil');
  const firstPage = characters().length === 7 && outfits().length === 7
    && $$('.mascot-collection legend').map((legend) => legend.textContent).join() === 'Personnages,Tenues';
  const names = ['Loupio', 'Pistache', 'Miette', 'Bulle', 'Plico', 'Spirouette', 'Plumette'];
  const outfitNames = ['Vagues du Japon', 'Balade en France', 'Nœud papillon n° 1', 'Cape n° 2', 'Toque n° 3'];
  const fits = outfitNames.map(() => new Set());
  const allPairs = characters().every((character, i) => {
    character.focus();
    character.click(); // Native activation, no pointer event required.
    choose(outfits()[0]);
    const classic = preview().innerHTML;
    return d.activeElement === character && outfits()[0].checked
      && $('.mascot-preview strong').textContent === `${names[i]} · Classique`
      && !preview().querySelector('.mascot-outfit')
      && outfitNames.every((name, j) => {
        const outfit = outfits()[j + 1];
        choose(outfit);
        const svg = preview();
        const art = svg.querySelector('.mascot-outfit');
        if (!art) return false;
        fits[j].add(art.innerHTML);
        const undressed = svg.cloneNode(true);
        undressed.querySelector('.mascot-outfit').remove();
        const thumbnail = outfit.nextElementSibling.querySelector('svg');
        return character.checked && outfit.checked && svg.namespaceURI === 'http://www.w3.org/2000/svg'
          && $('.mascot-preview strong').textContent === `${names[i]} · ${name}`
          && undressed.innerHTML === classic && thumbnail.innerHTML === svg.innerHTML
          && !svg.querySelector('[id], use, image');
      });
  }) && fits.every((fit) => fit.size === 7);
  tap($('[data-mascot-page="1"]'));
  const lastPage = characters().length === 7 && outfits().length === 2
    && outfits()[0].value === 'classic' && outfits()[1].value === 'loupio-tenue-77'
    && $$('.mascot-locked').length === 1 && $('.mascot-locked progress')?.max === 84;
  choose(outfits()[1]);
  const snail = $('.mascot-characters input[value="spirouette"]');
  choose(snail);
  const combined = snail.checked && outfits()[1].checked
    && $('.mascot-preview strong').textContent === 'Spirouette · Cape n° 5';

  const reload = new JSDOM(html, { url: 'http://rev6.local/?test=1#/profil', runScripts: 'outside-only', virtualConsole: vc });
  reload.window.scrollTo = () => {};
  reload.window.matchMedia = w.matchMedia;
  reload.window.structuredClone ??= structuredClone;
  reload.window.localStorage.setItem(testKey, w.localStorage.getItem(testKey));
  reload.window.eval(bundle);
  const reloadedDocument = reload.window.document;
  const reloaded = reloadedDocument.querySelector('.mascot-characters input:checked')?.value === 'spirouette'
    && reloadedDocument.querySelector('.mascot-outfits input:checked')?.value === 'loupio-tenue-77'
    && reloadedDocument.querySelector('.mascot-preview strong')?.textContent === 'Spirouette · Cape n° 5'
    && reloadedDocument.querySelector('.mascot-locked progress')?.value === 77
    && !reloadedDocument.querySelector('#toast-zone .mascot-reward');
  reload.window.close();

  await go('#/niveau');
  tap($('.level-tile[data-level="6e"]'));
  await sleep(30);
  state.review = [review];
  await wrongReview();
  const outfitFeedback = $('.feedback .explain b')?.textContent === 'Spirouette t’explique :'
    && $('.feedback .mascot')?.getAttribute('aria-label') === 'Spirouette, l’escargot, tenue Cape n° 5'
    && !!$('.feedback .mascot .mascot-outfit');
  tap($('.quit'));

  for (const [label, passed] of [
    ['mascottes : silhouette et compteur initial, leçon terminée et répétition le même jour', initial && firstDay && duplicate],
    ['mascottes : lancement, abandons, défi réussi et contrôle exclus', onlyOpened && quitLesson && quitReview && noChallenge && noExam],
    ['mascottes : révision à zéro point, jour non consécutif, déblocage annoncé, choix au toucher et feedback', secondDay && announced && unlocked && savedChoice && feedback],
    ['mascottes : collection globale à travers deux classes, combinaison conservée au rechargement et dans le feedback', global && combined && reloaded && outfitFeedback],
    ['mascottes : 7 personnages × classique et 5 tenues adaptées, aperçus simultanés et focus natif', allPairs],
    ['mascottes : pagination des seules tenues, classique toujours présent, silhouette des 84 jours', firstPage && lastPage],
  ]) {
    results.push(`${passed ? '✅' : '❌'} ${label}`);
    if (!passed) failed++;
  }
  w.Date = NativeDate;
  w.__REV6_TEST_HEARTS = previousHearts;
  Object.assign(state, savedState);
  w.localStorage.setItem(testKey, JSON.stringify(state));
  await go('#/');
}
{
  const legacy = { kind: 'mcq', topic: '6e', prompt: 'Question d’un ancien profil', choices: ['Oui', 'Non'], answer: 0 };
  const review6e = { ...legacy, prompt: 'Question de 6e', lessonId: 'm1-grands', level: '6e' };
  const removed = { ...review6e, lessonId: 'removed-lesson' };
  w.__rev6.state.review.push(legacy, review6e, removed);
  await go('#/niveau');
  tap($('.level-tile[data-level="ce1"]'));
  await sleep(45);
  const picked = w.__rev6.state.level === 'ce1' && $$('.subject-card').length === 5 && d.body.classList.contains('large-reading');
  await go('#/review');
  const isolated = !$('.review-start') && w.__rev6.state.review.includes(review6e)
    && !w.__rev6.state.review.includes(removed);
  const lesson = w.__rev6.allLessons('ce1').find((l) => l.chapter.subjectInfo.id === 'anglais' && l.engine === 'listen');
  const en = { lang: 'en-GB' };
  const fr = { lang: 'fr-FR' };
  voices = [en]; // iOS can initially enumerate only some installed voices.
  const recordingsBeforeLesson = recordedPlayback.length;
  await go(`#/lesson/${lesson.id}`);
  const read = $('.question [data-lang="fr-FR"]');
  const listen = $('.question [data-lang="en-GB"]');
  const manual = playback.length === 0 && recordedPlayback.length === recordingsBeforeLesson;
  tap(read);
  const noWrongVoice = playback.length === 0 && !!$('.speech-status');
  voices.push(fr);
  speech.dispatchEvent(new w.Event('voiceschanged'));
  const ready = /prête/.test($('.speech-status')?.textContent || '');
  tap(read);
  tap(listen);
  const spoke = playback.length === 1 && playback[0].voice === fr
    && recordedPlayback.length === recordingsBeforeLesson + 1
    && !playback[0].text.includes(listen.dataset.say);
  tap($$('.choice')[1]); // A response ensures the feedback offers French read-aloud.
  await sleep(45);
  const correction = !!$('.feedback .explain [data-lang="fr-FR"]');
  const challenge = w.__rev6.allLessons('ce1').find((l) => l.boss);
  await go(`#/lesson/${challenge.id}`);
  const untimed = !$('.hearts') && !$('.timer');
  await go('#/exam');
  const ce1Chapters = w.__rev6.LEVELS.find((level) => level.id === 'ce1').subjects.flatMap((s) => s.chapters);
  const examBank = w.__rev6.buildExam(ce1Chapters);
  const ce1Subjects = $$('.subject-pick input').map((input) => input.value).join('/');
  const english = $('.subject-pick input[value="anglais"]');
  let examOk = false;
  if (english) {
    tap($('.toggle-picks'));
    tap(english.closest('label'));
    tap($('.start'));
    examOk = ce1Subjects === 'francais/maths/qlm/emc/anglais'
      && examBank.length === 20 && examBank.every((q) => q.lessonId.startsWith('ce1-'))
      && !!$('.stage [data-lang="fr-FR"]') && $('.exam-subject')?.textContent === 'Anglais';
  }
  await go('#/lesson/ce1-m-monnaie-caisse');
  const amount = Number($('.question').textContent.match(/\d+/)?.[0]);
  const addOne = $('.amount-change[data-row="0"][data-delta="1"]');
  const addTwo = $('.amount-change[data-row="1"][data-delta="1"]');
  tap(addOne);
  tap($('.amount-change[data-row="0"][data-delta="-1"]'));
  tap(addTwo);
  for (let i = 0; i < amount - 2; i++) tap(addOne);
  const exact = $('.stage [role="status"]').textContent.includes(`Total : ${amount} euros`);
  tap($('.amount-check'));
  await sleep(45);
  const paid = exact && !!$('.feedback.ok') && !!$('.stage [data-lang="fr-FR"]') && !$('.timer');

  await go('#/lesson/ce1-m-problemes-distribue');
  const stock = Number($('.question').textContent.match(/\d+/)?.[0]);
  const addToFirst = $('.amount-change[data-row="0"][data-delta="1"]');
  for (let i = 0; i < stock; i++) tap(addToFirst);
  const exhausted = addToFirst.getAttribute('aria-disabled') === 'true';
  tap(addToFirst);
  tap($('.amount-check'));
  await sleep(45);
  const review = w.__rev6.state.review.find((q) => q.lessonId === 'ce1-m-problemes-distribue');
  const unequal = exhausted && !!$('.feedback.bad .explain [data-lang="fr-FR"]')
    && review?.kind === 'num' && review.answer === stock / $$('.amount-count').length;
  const workshopOk = paid && unequal;
  results.push(`${workshopOk ? '✅' : '❌'} CE1 : compose un prix, retire une pièce, refuse un partage inégal et crée sa révision`);
  if (!workshopOk) failed++;
  w.__rev6.state.review = w.__rev6.state.review.filter((q) => q !== review);

  await go('#/lesson/ce1-q-espace-reperes');
  const mapLesson = w.__rev6.allLessons('ce1').find((l) => l.id === 'ce1-q-espace-reperes');
  const targetName = $('.fr-event b').textContent;
  const target = mapLesson.params.places.findIndex((place) => place.name === targetName);
  const marker = $(`.map-spot[data-i="${target}"][role="button"][tabindex="0"]`);
  const readTarget = $('.question [data-lang="fr-FR"]').dataset.say.includes(targetName);
  marker?.dispatchEvent(new w.KeyboardEvent('keydown', { bubbles: true, cancelable: true, key: 'Enter' }));
  await sleep(45);
  const mapOk = !!marker?.getAttribute('aria-label') && readTarget && !!$('.feedback.ok');
  results.push(`${mapOk ? '✅' : '❌'} CE1 : plan du quartier, repère activé au clavier, consigne et lieu lisibles en français`);
  if (!mapOk) failed++;

  await go('#/lesson/ce1-e2-biens');
  const goodsLesson = w.__rev6.allLessons('ce1').find((l) => l.id === 'ce1-e2-biens');
  const card = $('.dcard');
  const good = goodsLesson.params.items.find(({ label }) => label === card.textContent.trim());
  tap(card);
  tap($(`.bin:not([data-drop="${good.bin}"])`));
  await sleep(45);
  const goodsReview = w.__rev6.state.review[0];
  const sortFeedback = $('.feedback.bad .explain')?.textContent.includes(good.explain)
    && goodsReview.lessonId === goodsLesson.id && goodsReview.prompt === good.review.prompt;
  await go('#/review');
  tap($('.review-start'));
  const appliedReview = $('.question').textContent.includes('Que dois-tu faire ?')
    && $('.question').textContent.includes(good.label);
  tap($(`.choice[data-i="${good.review.answer}"]`));
  await sleep(45);
  const masteredReview = $('.feedback.ok .explain')?.textContent.includes(good.explain)
    && !w.__rev6.state.review.includes(goodsReview);
  await go('#/exam');
  tap($('.toggle-picks'));
  tap($(`.chapter-pick[value="${goodsLesson.chapter.id}"]`).closest('label'));
  const nativeRandom = w.Math.random;
  w.Math.random = () => 0;
  tap($('.start'));
  w.Math.random = nativeRandom;
  const firstGoodsQuestion = goodsLesson.params.items[0].review;
  const examChoice = $(`.choice[data-i="${firstGoodsQuestion.answer}"]`);
  const appliedExam = $('.question').textContent.includes(goodsLesson.params.items[0].label)
    && examChoice?.textContent === firstGoodsQuestion.choices[firstGoodsQuestion.answer];
  const examWrongChoice = $(`.choice:not([data-i="${firstGoodsQuestion.answer}"])`);
  if (examWrongChoice) tap(examWrongChoice);
  const examHidesFeedback = !!$('.choice.chosen') && !$('.feedback');
  const examFinished = await until(() => $('.score20'), 20);
  const examCorrection = $('.corr.bad');
  const examReview = w.__rev6.state.review.find(({ lessonId }) => lessonId === goodsLesson.id);
  const examExplains = examFinished >= 0
    && examCorrection?.querySelector('.explain').textContent.includes(firstGoodsQuestion.explain)
    && examReview?.prompt === firstGoodsQuestion.prompt
    && examReview.choices[examReview.answer] === firstGoodsQuestion.choices[firstGoodsQuestion.answer];
  const loopReviews = new Set(goodsLesson.chapter.lessons.map(({ id }) => id));
  w.__rev6.state.review = w.__rev6.state.review.filter(({ lessonId }) => !loopReviews.has(lessonId));
  const goodsOk = sortFeedback && appliedReview && masteredReview && appliedExam && examHidesFeedback && examExplains;
  results.push(`${goodsOk ? '✅' : '❌'} CE1 EMC : tri en leçon, explication, règle à appliquer en révision et en contrôle blanc`);
  if (!goodsOk) failed++;

  const memoryId = 'ce1-e3-paires';
  await go(`#/lesson/${memoryId}`);
  const republicMemory = w.__rev6.allLessons('ce1').find(({ id }) => id === memoryId);
  const names = new Set(republicMemory.params.pairs.map(({ a }) => a));
  const fronts = $$('.mcard').filter((button) => names.has(button.querySelector('.front').textContent));
  const attemptedPair = republicMemory.params.pairs.find(({ a }) => a === fronts[1].querySelector('.front').textContent);
  for (let i = 0; i < 2; i++) {
    tap(fronts[0]);
    tap(fronts[1]);
    await sleep(45);
  }
  const memoryReview = w.__rev6.state.review.find(({ lessonId }) => lessonId === memoryId);
  const recalled = memoryReview?.prompt === attemptedPair.review.prompt
    && memoryReview.explain === attemptedPair.review.explain;
  results.push(`${recalled ? '✅' : '❌'} CE1 EMC : une confusion au jeu des paires prépare un rappel contextualisé`);
  if (!recalled) failed++;
  w.__rev6.state.review = w.__rev6.state.review.filter(({ lessonId }) => lessonId !== memoryId);

  await go('#/niveau');
  tap($('.level-tile[data-level="6e"]'));
  await sleep(45);
  await go('#/review');
  const legacyKept = !!$('.review-start') && !d.body.classList.contains('large-reading')
    && w.__rev6.state.review.includes(legacy) && w.__rev6.state.review.includes(review6e);
  w.__rev6.state.review = w.__rev6.state.review.filter((q) => q !== legacy && q !== review6e);
  voices = [];
  await go('#/');
  const ok = picked && isolated && manual && noWrongVoice && ready && spoke && correction && untimed && examOk && legacyKept;
  results.push(`${ok ? '✅' : '❌'} CE1 : consigne en français et audio Emma au toucher, voix tardive, correction lue, défi sans chrono, révisions et contrôle par classe`);
  if (!ok) failed++;
}
{
  await go('#/niveau');
  tap($('.level-tile[data-level="ce2"]'));
  await sleep(45);
  const subjects = w.__rev6.LEVELS.find((level) => level.id === 'ce2').subjects;
  const all = w.__rev6.allLessons('ce2');
  const stored = JSON.parse(w.localStorage.getItem('revisions-scolaires.test.v1'));
  const picked = stored.level === 'ce2' && $$('.subject-card').length === 5
    && d.body.classList.contains('large-reading') && d.body.classList.contains('gentle-feedback');
  results.push(`${picked ? '✅' : '❌'} CE2 sélectionnable : cinq matières, profil jeune lecteur mémorisé`);
  if (!picked) failed++;

  voices = [{ lang: 'fr-FR' }];
  const english = all.find((lesson) => lesson.engine === 'listen');
  const recordedBefore = recordedPlayback.length;
  const spokenBefore = playback.length;
  await go(`#/lesson/${english.id}`);
  const read = $('.question [data-lang="fr-FR"]');
  const listen = $('.question [data-lang="en-GB"]');
  tap(read);
  tap(listen);
  const audio = playback.length === spokenBefore + 1 && /^Que dit la personne/.test(playback.at(-1)?.text || '')
    && recordedPlayback.length === recordedBefore + 1;
  tap($('.choice'));
  await sleep(45);
  const correction = Boolean($('.feedback .explain [data-lang="fr-FR"]'));
  results.push(`${audio && correction ? '✅' : '❌'} CE2 : voix française sur la consigne et la correction, Emma sur la phrase anglaise`);
  if (!(audio && correction)) failed++;

  const savedReviews = w.__rev6.state.review.slice();
  await go('#/lesson/ce2-maths-calcul-problemes');
  for (const index of [2, 1, 0]) tap($(`.cards .dcard[data-i="${index}"]`));
  tap($('.check:not([disabled])'));
  await sleep(45);
  const problemReview = w.__rev6.state.review[0];
  const guided = $('.feedback.bad .explain')?.textContent.includes('Le bon ordre est')
    && problemReview?.lessonId === 'ce2-maths-calcul-problemes' && problemReview.kind === 'num';
  await go('#/review');
  tap($('.review-start'));
  const numeric = $('.stage input.num');
  let solved = false;
  if (guided && numeric) {
    const prompt = $('.stage .question');
    numeric.value = String(problemReview.answer);
    press(numeric, 'Enter');
    await sleep(45);
    solved = prompt.textContent.includes(problemReview.prompt) && !!$('.feedback.ok .explain [data-lang="fr-FR"]')
      && !w.__rev6.state.review.includes(problemReview);
  }
  w.__rev6.state.review = savedReviews;
  results.push(`${solved ? '✅' : '❌'} CE2 : étapes ratées en leçon → calcul autonome en révision → correction et retrait de la file`);
  if (!solved) failed++;

  for (const subject of subjects) {
    const before = errors.length;
    w.__REV6_TEST_HEARTS = 999;
    await go('#/');
    tap($(`.subject-card[href="#/matiere/${subject.id}"]`));
    await sleep(30);
    tap($('.list-card'));
    await sleep(30);
    const regular = $('.lesson-link:not(.challenge)');
    const challenge = $('.lesson-link.challenge');
    const prefix = `#/lesson/ce2-${subject.id}-`;
    const routes = regular?.hash.startsWith(prefix) && challenge?.hash.startsWith(prefix)
      && challenge.hash.endsWith('-defi');
    const chapter = w.location.hash;
    tap(regular);
    const lessonEnded = await until(() => $('.lesson-end'), 600);
    await go(chapter);
    tap($('.lesson-link.challenge'));
    const challengeEnded = await until(() => $('.lesson-end'), 600);
    const untimed = !$('.stat-card.time');

    await go('#/exam');
    tap($('.toggle-picks'));
    tap($(`.subject-pick input[value="${subject.id}"]`)?.closest('label'));
    const uniqueSubject = $$('.subject-pick input:checked').length === 1;
    const chapters = subject.chapters.map((chapter) => ({ ...chapter, subjectInfo: subject }));
    const ids = new Set(chapters.flatMap((chapter) => chapter.lessons.map((lesson) => lesson.id)));
    const exam = w.__rev6.buildExam(chapters);
    const profile = w.__rev6.state;
    const priorReviews = profile.review;
    profile.review = [];
    tap($('.start'));
    const started = $('.exam-subject')?.textContent === subject.name && !!$('.stage [data-lang="fr-FR"]');
    const complete = await until(() => $('.score20'), 400);
    const corrections = $$('.corr').length;
    const batch = profile.review.slice(0, 8);
    let reviewed = 0;
    await go('#/review');
    const reviewStart = $('.review-start');
    if (reviewStart) tap(reviewStart);
    for (const q of batch) {
      if (!ids.has(q.lessonId) || !$('.stage .question [data-lang="fr-FR"]')) break;
      const answer = $(`.stage .choice[data-i="${q.answer}"]`);
      const numeric = $('.stage input.num');
      if (q.kind === 'mcq' && answer) tap(answer);
      else if (numeric) {
        numeric.value = String(q.answer);
        press(numeric, 'Enter');
      } else break;
      await sleep(30);
      const feedback = $('.feedback.ok .fb-continue');
      if (!feedback || profile.review.includes(q)) break;
      reviewed++;
      tap(feedback);
      await sleep(30);
    }
    const reviewEnded = reviewed > 0 && reviewed === batch.length && /Révision terminée/.test($('#app h1')?.textContent || '');
    profile.review = priorReviews;
    const ok = routes && lessonEnded >= 0 && challengeEnded >= 0 && untimed && uniqueSubject
      && exam.length === 20 && exam.every((question) => ids.has(question.lessonId))
      && started && complete >= 0 && corrections === 20 && reviewEnded && errors.length === before;
    results.push(`${ok ? '✅' : '❌'} CE2 ${subject.name} : leçon (${lessonEnded}), défi (${challengeEnded}), contrôle (${corrections}/20), révision (${reviewed}/${batch.length})`);
    if (!ok) failed++;
  }
  w.__REV6_TEST_HEARTS = 0;
  voices = [];
  await go('#/niveau');
  tap($('.level-tile[data-level="6e"]'));
  await sleep(45);
}
{
  const savedState = structuredClone(w.__rev6.state);
  const testKey = 'revisions-scolaires.test.v1';
  await go('#/niveau');
  tap($('.level-tile[data-level="3e"]'));
  await sleep(45);
  const subjects = w.__rev6.LEVELS.find((level) => level.id === '3e').subjects;
  const picked = JSON.parse(w.localStorage.getItem(testKey)).level === '3e'
    && $$('.subject-card').length === 12 && !d.body.classList.contains('large-reading')
    && !!$('.subject-card[href="#/matiere/eps"]');

  tap($('.subject-card[href="#/matiere/maths"]'));
  await sleep(30);
  tap($('.list-card'));
  await sleep(30);
  const chapter = w.location.hash;
  const regular = $('.lesson-link:not(.challenge)');
  const regularId = regular.hash.split('/').at(-1);
  tap(regular);
  const completed = await until(() => /Leçon terminée/.test($('.end-title')?.textContent || ''), 400);
  const progressed = JSON.parse(w.localStorage.getItem(testKey)).plays[regularId] === 1;
  await go(chapter);
  w.__REV6_TEST_HEARTS = 999;
  tap($('.lesson-link.challenge'));
  const challenged = await until(() => /Défi réussi/.test($('.end-title')?.textContent || ''), 400);
  w.__REV6_TEST_HEARTS = 0;
  const routeOk = picked && regularId.startsWith('3e-') && completed >= 0 && challenged >= 0 && progressed;
  results.push(`${routeOk ? '✅' : '❌'} 3e : douze matières, leçon de maths terminée, progression mémorisée et défi réussi`);
  if (!routeOk) failed++;

  const geography = subjects.find((subject) => subject.id === 'histoire-geographie');
  const geographyChapters = geography.chapters.filter(({ id }) => id.startsWith('3e-geo-'));
  const maths = subjects.find((subject) => subject.id === 'maths');
  const mathsChapters = maths.chapters.filter(({ id }) => /-(fonctions|geometrie|algorithmes)$/.test(id));
  const geoLessons = geographyChapters.flatMap((c) => c.lessons);
  const map = geoLessons.find((lesson) => lesson.engine === 'map');
  const diagram = geoLessons.find((lesson) => lesson.engine === 'diagram');

  await go(`#/lesson/${map.id}`);
  const mapTarget = () => map.params.places.findIndex((place) => place.name === $('.fr-event b')?.textContent);
  const target = mapTarget();
  const incorrect = (target + 1) % map.params.places.length;
  const wrongPin = $(`.map-spot[data-i="${incorrect}"]`);
  const keyboardPin = wrongPin.tabIndex === 0 && wrongPin.getAttribute('role') === 'button';
  press(wrongPin, ' ');
  await sleep(40);
  const mapCorrection = !!$('.feedback.bad') && !!$(`.map-spot.right[data-i="${target}"] .map-name`)
    && !!$(`.map-spot.wrong[data-i="${incorrect}"]`) && !$('.map-spot[tabindex]');
  const addedToReview = w.__rev6.state.review.some((q) => q.lessonId === map.id && q.level === '3e' && q.visual?.includes('class="map"'));
  tap($('.fb-continue'));
  await sleep(35);
  for (let round = 1; round < map.params.places.length && $('.map-spot[tabindex]') && !$('.feedback'); round++) {
    tap($(`.map-spot[data-i="${mapTarget()}"]`));
    await sleep(35);
    if (!$('.feedback.ok')) break;
    tap($('.fb-continue'));
    await sleep(35);
  }
  const mapRetry = !!$('.mastery .map-spot.active');
  if (mapRetry) tap($(`.mastery .choice[data-i="${$('.mastery').dataset.testAnswer}"]`));
  const mapEnded = await until(() => $('.lesson-end'), 50);
  await go('#/review');
  tap($('.review-start'));
  let reviewMap = false;
  const reviewEnded = await until(() => {
    if ($('.stage .map-spot.active')) {
      reviewMap = true;
      const correct = $('.stage .choice[data-i="0"]:not([disabled])');
      if (correct) tap(correct);
    }
    return /Révision terminée/.test($('#app h1')?.textContent || '');
  }, 200);
  const mapOk = keyboardPin && mapCorrection && addedToReview && mapRetry && mapEnded >= 0
    && reviewMap && reviewEnded >= 0 && !w.__rev6.state.review.some((q) => q.lessonId === map.id);
  results.push(`${mapOk ? '✅' : '❌'} 3e carte : clavier, toucher, repère corrigé, révision avec visuel, leçon terminée`);
  if (!mapOk) failed++;

  await go(`#/lesson/${diagram.id}`);
  const labels = $$('.label-row select');
  const legendKeyboard = labels.length === diagram.params.spots.length
    && labels.every((control) => control.getAttribute('aria-label')?.includes('repère'))
    && $('.check').disabled;
  labels.forEach((select, i) => {
    select.focus();
    select.value = diagram.params.spots[i].answer;
    select.dispatchEvent(new w.Event('change', { bubbles: true }));
  });
  const legendReady = !$('.check').disabled;
  tap($('.check'));
  await sleep(40);
  const legendCorrect = !!$('.feedback.ok') && $$('.spot.filled').length === labels.length
    && diagram.params.spots.every((spot) => $('.feedback .explain').textContent.includes(spot.explain));
  const legendEnded = await until(() => $('.lesson-end'), 50);
  const legendOk = legendKeyboard && legendReady && legendCorrect && legendEnded >= 0;
  results.push(`${legendOk ? '✅' : '❌'} 3e légende guidée : listes nommées, figurés reliés, validation et correction`);
  if (!legendOk) failed++;

  const chemistryTiles = w.__rev6.allLessons('3e').find((l) => l.id === '3e-pc-matiere-phrases');
  const [atoms, ion, ...otherTiles] = chemistryTiles.params.items;
  const enterInContentOrder = async (id) => {
    const random = w.Math.random;
    w.Math.random = () => .999;
    try { await go(`#/lesson/${id}`); } finally { w.Math.random = random; }
  };
  const buildPhrase = async (phrase) => {
    for (const word of phrase.split(' ')) tap($$('.bd-pool .bd-tok').find((tile) => tile.textContent === word));
    tap($('.bd-check'));
    await sleep(40);
  };
  await enterInContentOrder(chemistryTiles.id);
  await buildPhrase(atoms.answer);
  tap($('.fb-continue'));
  await sleep(40);
  await buildPhrase('Il perd ou gagne des électrons.');
  const alternateAccepted = !!$('.feedback.ok') && $('.bd-line').classList.contains('right');

  await go('#/');
  await enterInContentOrder(chemistryTiles.id);
  await buildPhrase(atoms.answer);
  tap($('.fb-continue'));
  await sleep(40);
  await buildPhrase('Il perd ou gagne des protons.');
  const wrongRejected = !!$('.feedback.bad') && $('.bd-line').classList.contains('wrong');
  const ionReview = w.__rev6.state.review.find((q) => q.lessonId === chemistryTiles.id && q.prompt === ion.review.prompt);
  for (const item of otherTiles.slice(0, chemistryTiles.params.count - 2)) {
    tap($('.fb-continue'));
    await sleep(40);
    await buildPhrase(item.answer);
  }
  tap($('.fb-continue'));
  await sleep(40);
  const recalledIon = $('.stage .question')?.textContent.includes(ion.review.prompt);
  const chemistry = subjects.find((subject) => subject.id === 'pc');
  const chapterOfMatter = chemistry.chapters.find(({ id }) => id === '3e-pc-matiere');
  const examBank = w.__rev6.buildExam([{ ...chapterOfMatter, subjectInfo: chemistry }]);
  const examUsesAuthoredChoices = examBank.some((q) => q.lessonId === chemistryTiles.id)
    && examBank.filter((q) => q.lessonId === chemistryTiles.id).every((q) =>
      chemistryTiles.params.items.some((item) => item.review.prompt === q.prompt));
  const tilesOk = alternateAccepted && wrongRejected && recalledIon && ionReview?.choices.includes('Il a gagné deux protons.')
    && examUsesAuthoredChoices;
  results.push(`${tilesOk ? '✅' : '❌'} 3e tuiles : variante de l’ion acceptée, protons rejetés, QCM de fond au rappel, en Révisions et au contrôle`);
  if (!tilesOk) failed++;

  await enterInContentOrder('3e-fr-grammaire-delimiter');
  const words = $$('.tg-word');
  const relative = ['que', 'tu', 'm’as', 'prêté'];
  for (const word of words.filter((tile) => relative.includes(tile.textContent))) tap(word);
  tap($('.tg-check'));
  await sleep(40);
  const tagged = !!$('.feedback.ok') && $$('.tg-word.right').map((tile) => tile.textContent).join(' ') === relative.join(' ');
  results.push(`${tagged ? '✅' : '❌'} 3e balisage : « que tu m’as prêté » accepté en quatre touches`);
  if (!tagged) failed++;

  const mathsLessons = mathsChapters.flatMap((c) => c.lessons);
  const sort = mathsLessons.find((lesson) => lesson.engine === 'sort');
  await go(`#/lesson/${sort.id}`);
  const card = $('.cards .dcard');
  const cardBin = sort.params.items.find((item) => card.textContent.includes(item.label)).bin;
  const bin = $(`.bin[data-drop="${cardBin}"]`);
  press(card, 'Enter');
  const sortSelected = card.getAttribute('aria-pressed') === 'true'
    && d.activeElement === $('.bin[role="button"]');
  press(bin, ' ');
  await sleep(40);
  const sorted = sortSelected && card.parentElement === bin && card.tabIndex === -1
    && !!$('.feedback.ok');
  tap($('.fb-continue'));
  await sleep(40);
  const secondCard = $('.cards .dcard');
  const secondItem = sort.params.items.find((item) => secondCard.textContent.includes(item.label));
  press(secondCard, 'Enter');
  press($$('.bin').find((other) => other.dataset.drop !== secondItem.bin), ' ');
  await sleep(40);
  const sortFeedback = !!$('.feedback.bad') && $('.feedback').textContent.includes(secondItem.label);
  const sortReview = w.__rev6.state.review[0];
  for (const remaining of $$('.cards .dcard')) {
    tap($('.fb-continue'));
    await sleep(40);
    const item = sort.params.items.find((entry) => remaining.textContent.includes(entry.label));
    press(remaining, 'Enter');
    press($(`.bin[data-drop="${item.bin}"]`), ' ');
    await sleep(40);
  }
  const sortEnded = await until(() => $('.lesson-end'), 120);
  await go('#/review');
  tap($('.review-start'));
  const contextualSortReview = sortReview.lessonId === sort.id
    && sortReview.prompt.includes(sort.params.recallPrompt)
    && $('.stage .question')?.textContent.includes(sort.params.recallPrompt);
  tap($('.stage .choice[data-i="0"]'));
  await sleep(40);
  const sortReviewFeedback = !!$('.feedback.ok') && !w.__rev6.state.review.includes(sortReview);

  const order = mathsLessons.find((lesson) => lesson.id === '3e-maths-geometrie-redaction');
  await go(`#/lesson/${order.id}`);
  const firstStep = $('.cards .dcard[data-i="0"]');
  press(firstStep, 'Enter');
  const orderSelected = firstStep.parentElement === $('.order-slot')
    && firstStep.getAttribute('aria-pressed') === 'true';
  press(firstStep, ' ');
  const orderRemoved = firstStep.parentElement === $('.cards')
    && firstStep.getAttribute('aria-pressed') === 'false';
  $$('.order-slot').forEach((_, i) => press($(`.cards .dcard[data-i="${i}"]`), 'Enter'));
  const orderReady = d.activeElement === $('.check:not([disabled])');
  tap($('.check'));
  await sleep(40);
  const ordered = orderSelected && orderRemoved && orderReady && !!$('.feedback.ok') && !!$('.stage .visual svg');
  const orderEnded = await until(() => $('.lesson-end'), 120);
  const keyboardMaths = sorted && sortFeedback && sortEnded >= 0 && contextualSortReview
    && sortReviewFeedback && ordered && orderEnded >= 0;
  results.push(`${keyboardMaths ? '✅' : '❌'} 3e maths : tri au clavier, retour sur l’erreur, révision contextualisée et résolution ordonnée`);
  if (!keyboardMaths) failed++;

  const trace = mathsLessons.find((lesson) => lesson.engine === 'trace');
  await go(`#/lesson/${trace.id}`);
  const inputs = $$('.trace-in');
  const answers = JSON.parse($('.trace').dataset.testAnswers);
  const traceInitiallyDisabled = $('.trace-check').disabled;
  keypadType(inputs[0], String(Number(answers[0].replace(/\s/g, '')) + 1));
  press(inputs[0], 'Enter');
  const nextCell = d.activeElement === inputs[1];
  inputs.slice(1).forEach((input, i) => keypadType(input, answers[i + 1].replace(/\s/g, '')));
  const traceReady = !$('.trace-check').disabled;
  press(inputs.at(-1), 'Enter');
  await sleep(40);
  const traceCorrection = !!$('.feedback.bad') && inputs[0].disabled
    && $('.trace-in.wrong + .trace-fix')?.textContent === answers[0]
    && $$('.trace-in.right').length === inputs.length - 1;
  const traceReview = w.__rev6.state.review.some((q) => q.lessonId === trace.id && q.kind === 'num'
    && q.visual.includes('trace-table') && q.answer === Number(answers[0].replace(/\s/g, '')));
  const traceEnded = await until(() => $('.lesson-end'), 150);
  const traceOk = traceInitiallyDisabled && nextCell && traceReady && traceCorrection && traceReview && traceEnded >= 0;
  results.push(`${traceOk ? '✅' : '❌'} 3e algorithme : pavé, passage de case par Entrée, correction du tableau et question de révision`);
  if (!traceOk) failed++;

  w.__REV6_TEST_HEARTS = 999;
  for (const chapter of [...geographyChapters, ...mathsChapters]) {
    await go(`#/chapitre/${chapter.id}`);
    const challenge = $('.lesson-link.challenge');
    tap(challenge);
    let countdown = false;
    const ended = await until(() => {
      countdown ||= Boolean($('.stage .timer'));
      return /Défi réussi/.test($('.end-title')?.textContent || '');
    }, 400);
    const ok = ended >= 0 && !countdown;
    results.push(`${ok ? '✅' : '❌'} 3e ${chapter.short} : défi jusqu’au résultat, sans chrono`);
    if (!ok) failed++;
  }
  w.__REV6_TEST_HEARTS = 0;

  for (const chapters of [geographyChapters, mathsChapters]) {
    await go('#/');
    await go('#/exam');
    tap($('.toggle-picks'));
    for (const chapter of chapters) {
      const pick = d.querySelector(`.chapter-pick[value="${chapter.id}"]`);
      pick.closest('details').open = true;
      tap(pick.closest('label'));
    }
    const selected = $$('.chapter-pick:checked').map((pick) => pick.value).sort().join();
    const topics = new Set(chapters.flatMap((chapter) => chapter.lessons.map((lesson) => lesson.topic)));
    tap($('.start'));
    let prematureFeedback = false;
    let contextualSort = false;
    const ended = await until(() => {
      prematureFeedback ||= Boolean($('.stage .choice.right, .stage .choice.wrong, .feedback'));
      contextualSort ||= Boolean($('.stage .question')?.textContent.includes(sort.params.recallPrompt));
      return $('.score20');
    }, 400);
    const corrections = $$('.corr');
    const ok = selected === chapters.map((chapter) => chapter.id).sort().join() && ended >= 0 && !prematureFeedback
      && corrections.length === 20 && corrections.every((entry) => [...topics].some((topic) => entry.textContent.includes(topic)))
      && corrections.some((entry) => entry.querySelector('.corr-body .center svg'))
      && (chapters !== mathsChapters || contextualSort);
    results.push(`${ok ? '✅' : '❌'} 3e ${chapters[0].subject} : contrôle des chapitres ciblés, 20 corrections et visuel`);
    if (!ok) failed++;
  }

  await go('#/');
  const listening = w.__rev6.allLessons('3e').find((l) => l.engine === 'listen');
  voices = [{ name: 'Thomas', lang: 'fr-FR' }];
  const recordedBefore = recordedPlayback.length;
  const spokenBefore = playback.length;
  if (listening) await go(`#/lesson/${listening.id}`);
  const audio = $('.listen-box .say-btn');
  const transcript = $('.listen-box .show-text');
  if (audio) tap(audio);
  if (transcript) tap(transcript);
  const audioOk = listening && recordedPlayback.length === recordedBefore + 1
    && playback.length === spokenBefore && $('.said')?.textContent.includes(audio.dataset.say);
  results.push(`${audioOk ? '✅' : '❌'} 3e : enregistrement Emma au toucher et transcription, sans voix système française`);
  if (!audioOk) failed++;
  voices = [];

  for (const subject of subjects) {
    await go('#/');
    await go('#/exam');
    const pick = $(`.subject-pick input[value="${subject.id}"]`);
    const chapters = subject.chapters.map((chapter) => ({ ...chapter, subjectInfo: subject }));
    const bank = w.__rev6.buildExam(chapters);
    if (subject.id === 'eps') {
      const noGrade = !pick && !bank.length && !$('.chapter-pick[value^="3e-eps-"]')
        && /ne reproduit pas les épreuves du brevet/.test($('#app')?.textContent || '');
      results.push(`${noGrade ? '✅' : '❌'} 3e : aide EPS disponible et exclue du contrôle ; avertissement brevet`);
      if (!noGrade) failed++;
      continue;
    }
    tap($('.toggle-picks'));
    if (pick) tap(pick.closest('label'));
    const ids = new Set(chapters.flatMap((c) => c.lessons.map((l) => l.id)));
    const selection = $$('.subject-pick input:checked').length === 1;
    tap($('.start'));
    const started = $('.exam-subject')?.textContent === subject.name;
    const complete = await until(() => $('.score20'), 400);
    const ok = selection && started && bank.length === 20 && bank.every((q) => ids.has(q.lessonId))
      && complete >= 0 && $$('.corr').length === 20;
    results.push(`${ok ? '✅' : '❌'} 3e ${subject.name} : contrôle par matière (${$$('.corr').length}/20, ${bank.length} questions distinctes tirées)`);
    if (!ok) failed++;
  }

  await go('#/niveau');
  tap($('.level-tile[data-level="5e"]'));
  await sleep(45);
  await go('#/exam');
  const otherLevel = !!$('.subject-pick input[value="eps"]')
    && !$('.chapter-pick[value^="3e-"]') && !/ne reproduit pas les épreuves du brevet/.test($('#app')?.textContent || '');
  results.push(`${otherLevel ? '✅' : '❌'} coexistence : retour en 5e, contrôle et EPS de 5e retrouvés`);
  if (!otherLevel) failed++;
  Object.assign(w.__rev6.state, savedState);
  w.localStorage.setItem(testKey, JSON.stringify(savedState));
  await go('#/');
}
{
  tap($('.subject-card'));
  await sleep(45);
  tap($('.list-card'));
  await sleep(45);
  const chapter = w.location.hash;
  const lesson = $$('.lesson-link')[1].hash;
  const breadcrumb = !!$('.crumbs a[href="#/matiere/maths"]');
  const progress = !!$('.chapter-progress progress');
  tap($$('.lesson-link')[1]);
  await sleep(50);
  const playing = w.location.hash === lesson && !$('#tabbar') && !!$('.lesson .quit');
  tap($('.lesson .quit'));
  await sleep(45);
  const returned = w.location.hash === chapter;
  tap($('#tabbar a[href="#/"]'));
  await sleep(45);
  const resume = $('.resume-card')?.hash === lesson;
  const ok = breadcrumb && progress && playing && returned && resume;
  results.push(`${ok ? '✅' : '❌'} matière → chapitre → leçon → retour au chapitre ; reprise depuis l’accueil`);
  if (!ok) failed++;
}
{ // vibrations are always on: no on/off toggle in the top bar, no stored setting
  const ok = !d.getElementById('vib-btn') && !d.querySelector('[aria-label="Vibrations"]') && !('haptics' in w.__rev6.state)
    && !('haptics' in JSON.parse(w.localStorage.getItem('revisions-scolaires.test.v1') || '{}'));
  results.push(`${ok ? '✅' : '❌'} vibrations toujours actives : pas de bouton 📳, pas de réglage enregistré`);
  if (!ok) failed++;
}

if (process.env.HAPTICS_IOS) {
  await go('#/lesson/m4-construire');
  const button = $('.pr-check');
  const sw = $('.haptic-switch');
  const before = sw?.checked;
  const answered = w.__rev6.state.stats.answered;
  const label = button?.querySelector('.haptic-label');
  const usesSwitch = label?.control === sw;
  if (button) tap(button); // the initial angle is always wrong
  await sleep(30);
  const ok = usesSwitch && sw?.checked !== before && !!$('.feedback.bad')
    && w.__rev6.state.stats.answered === answered + 1;
  results.push(`${ok ? '✅' : '❌'} mauvaise réponse via « Vérifier » : switch activé, une seule correction`);
  if (!ok) failed++;
}

const lessons = w.__rev6.allLessons().map((l) => l.id);
for (const id of lessons) {
  if (ONLY && !ONLY.includes(id)) continue;
  const before = errors.length;
  w.__REV6_TEST_HEARTS = 999; // play every step to the end
  await go(`#/lesson/${id}`);
  if (id === '6e-musique-ecoute') {
    const sound = $('[data-sound-example]');
    if (sound) tap(sound);
    const fallback = sound?.nextElementSibling;
    const ok = fallback?.open && !!fallback.querySelector('svg')?.getAttribute('aria-label') && !!$('.choice');
    results.push(`${ok ? '✅' : '❌'} écoute sans WebAudio : le bouton ouvre le repère de lecture et laisse le QCM jouable`);
    if (!ok) failed++;
  }
  const steps = await until(() => $('.lesson-end'), 600);
  const ok = steps >= 0 && errors.length === before && (!/^ce[12]-/.test(id) || !$('.stat-card.time'));
  if (!ok) { failed++; if (process.env.DEBUG) console.log(d.querySelector('.lesson')?.innerHTML.replace(/<svg[\s\S]*?<\/svg>/g, '').slice(0, 3000)); }
  results.push(`${ok ? '✅' : '❌'} ${id}${steps >= 0 ? ` (${steps} actions, ${$('.end-title')?.textContent.trim()})` : ' BLOQUÉ'}`);
}
// feedback sheet must wait for "Continuer" (right AND wrong answers), never auto-advance
{
  let stays = 0;
  for (let k = 0; k < 2; k++) {
    w.__REV6_TEST_HEARTS = 999;
    await go('#/'); await go('#/lesson/pc3-safety');
    await until(() => $('.choice'), 50);
    const btns = $$('.choice');
    tap(btns[k % btns.length]);
    await sleep(300); // auto-advance timers are fast-forwarded to 15 ms: this is ages
    if ($('.feedback .fb-continue') && $('.feedback .explain')) stays++;
  }
  results.push(`${stays === 2 ? '✅' : '❌'} la correction reste affichée jusqu'à « Continuer »`);
  if (stays !== 2) failed++;
  await go('#/');
}
// regular lesson: no hearts; missed questions come back until answered right, then the lesson ends
w.__REV6_TEST_HEARTS = 0; // normal (5) hearts
{
  let sawMastery = false, noHearts = true, end = -1;
  await go('#/'); await go('#/lesson/m6-ordre');
  end = await until(() => {
    if ($('.hearts')) noHearts = false;
    if ($('.mastery-banner')) sawMastery = true;
    return /Leçon terminée/.test($('.end-title')?.textContent || '');
  }, 900);
  const ok = end >= 0 && noHearts && sawMastery;
  results.push(`${ok ? '✅' : '❌'} leçon normale : pas de cœurs, questions ratées reprises en fin de leçon (${sawMastery ? 'vu' : 'pas vu'}) puis « Leçon terminée »`);
  if (!ok) failed++;
}
// défi du chapitre: hearts kept; a random player loses them → « Défi perdu », can retry
{
  let hz = -1, hadHearts = false;
  for (let k = 0; k < 5 && hz < 0; k++) {
    await go('#/'); await go('#/lesson/m6-boss');
    hadHearts = hadHearts || !!$('.hearts');
    hz = await until(() => /Défi perdu/.test($('.end-title')?.textContent || ''), 400);
  }
  const retryBtn = /Retenter/.test($('.lesson-end .again')?.textContent || '');
  const ok = hz >= 0 && hadHearts && retryBtn;
  results.push(`${ok ? '✅' : '❌'} défi : cœurs affichés, plus de cœurs → « Défi perdu » + « Retenter le défi »`);
  if (!ok) failed++;
}
await go('#/');
await go('#/review');
const reviewCount = w.__rev6.state.review.filter((q) => (q.level || '6e') === w.__rev6.state.level).length;
tap($('.review-start'));
const rv = await until(() => $$('h1').some((h) => /Révision terminée/.test(h.textContent)), 300);
results.push(`${rv >= 0 ? '✅' : '❌'} révisions (${reviewCount} questions en attente au départ)`);
if (rv < 0) failed++;
await go('#/');
await go('#/exam');
const currentChapters = !$('.chapter-group input[value^="6e-tech-"]') && !$$('.chapter-group summary').some((s) => /Technologie/.test(s.textContent));
tap($('.toggle-picks'));
const emptySelection = $('.start').disabled;
tap($('.toggle-picks'));
if (!emptySelection || $('.start').disabled) failed++;
tap($('.start'));
const ex = await until(() => $('.score20'), 400);
results.push(`${ex >= 0 && currentChapters ? '✅' : '❌'} contrôle blanc sans technologie → ${$('.score20')?.textContent} ; points à revoir : ${$$('.revise-list li').length}`);
if (ex < 0 || !currentChapters) failed++;
{
  await go('#/');
  await go('#/exam');
  const maths = $('.subject-pick input[value="maths"]');
  const svt = $('.subject-pick input[value="svt"]');
  let ok = Boolean(maths?.checked && svt?.checked);
  if (ok) {
    tap($('.toggle-picks'));
    tap(maths.closest('label'));
    const mathsChapters = '.chapter-group:has(.subject-pick input[value="maths"]) .chapter-pick';
    const svtGroup = '.chapter-group:has(.subject-pick input[value="svt"])';
    ok = maths.checked && !svt.checked && $$(mathsChapters).every((input) => input.checked)
      && $$('.subject-pick input:checked').length === 1;
    const examsBefore = w.__rev6.state.stats.exams.length;
    tap($('.start'));
    ok = ok && $('.exam-subject')?.textContent.trim() === 'Mathématiques';
    tap($('.quit'));
    ok = ok && $$('.subject-pick input').every((input) => input.checked)
      && w.__rev6.state.stats.exams.length === examsBefore;

    tap($('.toggle-picks'));
    tap($('.subject-pick input[value="maths"]').closest('label'));
    tap($(`${svtGroup} summary`));
    tap($(`${svtGroup} input[value="svt-ch1"]`).closest('label'));
    const mixed = $(`${svtGroup} .subject-pick input`);
    ok = ok && mixed.indeterminate && !mixed.checked
      && /Sélection partielle/.test($(`${svtGroup} .group-count`).textContent);
    tap(mixed.closest('label'));
    ok = ok && mixed.checked && !mixed.indeterminate
      && $$(`${svtGroup} .chapter-pick`).every((input) => input.checked);
    tap(mixed.closest('label'));
    ok = ok && !mixed.checked && !mixed.indeterminate
      && $$(`${svtGroup} .chapter-pick`).every((input) => !input.checked);
    tap($(`${svtGroup} input[value="svt-ch1"]`).closest('label'));
    tap($('.start'));
    const subjects = new Map();
    const finished = await until(() => {
      if ($('.qn')) subjects.set($('.qn').textContent, $('.exam-subject')?.textContent.trim());
      return $('.score20');
    }, 400);
    const asked = [...subjects.values()];
    const blocks = asked.filter((subject, i) => subject !== asked[i - 1]);
    const firstChapterTopics = ['Caractéristiques du vivant', 'La cellule', 'Classer les êtres vivants', 'Biodiversité'];
    const correction = $$('.corr summary');
    ok = ok && finished >= 0 && asked.length === 20 && blocks.join('/') === 'Mathématiques/SVT'
      && correction.length === 20 && correction.every((summary, i) =>
        firstChapterTopics.some((topic) => summary.textContent.includes(` — ${topic}`)) === (asked[i] === 'SVT'));
  }
  results.push(`${ok ? '✅' : '❌'} contrôle blanc : matière entière, retour au programme, sélection partielle et blocs contigus en sélection mixte`);
  if (!ok) failed++;
}
{
  await go('#/niveau');
  const state = w.__rev6.state;
  const oldStars = { ...state.stars };
  tap($('.level-tile[data-level="5e"]'));
  await sleep(45);
  const subjects = w.__rev6.LEVELS.find((level) => level.id === '5e').subjects;
  const picked = state.level === '5e' && $$('.subject-card').length === 12
    && $('.level-chip')?.textContent === '5e' && !d.body.classList.contains('large-reading');
  results.push(`${picked ? '✅' : '❌'} 5e sélectionnée : douze parcours`);
  if (!picked) failed++;
  w.__REV6_TEST_HEARTS = 999;
  for (const subject of subjects) {
    const before = errors.length;
    await go('#/');
    tap($(`.subject-card[href="#/matiere/${subject.id}"]`));
    await sleep(30);
    tap($('.list-card'));
    await sleep(30);
    const regular = $('.lesson-link:not(.challenge)');
    const regularHash = regular.hash;
    tap(regular);
    const lessonEnded = await until(() => $('.lesson-end'), 600);
    await go(`#/chapitre/${subject.chapters[0].id}`);
    const challenge = $('.lesson-link.challenge');
    const challengeHash = challenge.hash;
    tap(challenge);
    const challengeEnded = await until(() => $('.lesson-end'), 600);
    await go('#/exam');
    tap($('.toggle-picks'));
    tap($(`.subject-pick input[value="${subject.id}"]`).closest('label'));
    const counts = $$('.chapter-pick:checked');
    const onlyThisSubject = counts.length === subject.chapters.length
      && counts.every((input) => subject.chapters.some((chapter) => chapter.id === input.value));
    tap($('.start'));
    const examSubjects = new Set();
    const examEnded = await until(() => {
      if ($('.exam-subject')) examSubjects.add($('.exam-subject').textContent.trim());
      return $('.score20');
    }, 140);
    const ok = regularHash.startsWith('#/lesson/5e-') && lessonEnded >= 0
      && challengeHash.startsWith('#/lesson/5e-') && challengeEnded >= 0
      && onlyThisSubject && examEnded >= 0 && examSubjects.size === 1 && examSubjects.has(subject.name)
      && $$('.corr').length === 20 && $$('.corr .explain').every((e) => e.textContent.trim())
      && errors.length === before;
    results.push(`${ok ? '✅' : '❌'} 5e ${subject.name} : leçon (${lessonEnded}), défi (${challengeEnded}), contrôle (${$$('.corr').length}/20)`);
    if (!ok) failed++;
  }
  const preserved = Object.entries(oldStars).every(([id, stars]) => id.startsWith('5e-') || state.stars[id] === stars)
    && JSON.parse(w.localStorage.getItem('revisions-scolaires.test.v1')).level === '5e';
  results.push(`${preserved ? '✅' : '❌'} 5e enregistrée dans le profil test ; étoiles des autres classes conservées`);
  if (!preserved) failed++;
  w.__REV6_TEST_HEARTS = 0;
  voices = [];
  const spokenBefore = playback.length;
  const recordedBefore = recordedPlayback.length;
  await go('#/lesson/5e-en-quotidien-reperes');
  const audio = $('.listen-box .say-btn');
  const transcript = $('.listen-box .show-text');
  if (audio) tap(audio);
  if (transcript) tap(transcript);
  const fifthAudio = audio?.dataset.lang === 'en-GB' && recordedPlayback.length === recordedBefore + 1
    && /^js\/audio\/emma\/[a-f0-9]{24}\.mp3$/.test(recordedPlayback.at(-1))
    && playback.length === spokenBefore && $('.listen-box .said')?.textContent === audio.dataset.say;
  results.push(`${fifthAudio ? '✅' : '❌'} anglais 5e : Emma au toucher sans voix système ; transcription accessible`);
  if (!fifthAudio) failed++;
}
{
  const { state, LEVELS } = w.__rev6;
  const chapter = LEVELS.find(({ id }) => id === '5e').subjects
    .find(({ id }) => id === 'maths').chapters.find(({ id }) => id === '5e-maths-nombres');
  const sort = chapter.lessons.find(({ engine }) => engine === 'sort');
  await go(`#/lesson/${sort.id}`);
  const card = $('.cards .dcard');
  const item = sort.params.items.find(({ label }) => label === card?.textContent);
  let recalled = false;
  if (item) {
    tap(card);
    tap($$('.bin').find((bin) => bin.dataset.drop !== item.bin));
    await sleep(30);
    const queued = state.review[0];
    const explained = $('.feedback.bad .explain')?.innerHTML.includes(item.explain)
      || $('.feedback.bad .explain')?.textContent.includes(item.explain);
    await go('#/review');
    tap($('.review-start'));
    await sleep(30);
    const correct = $$('.choice').find((choice) => Number(choice.dataset.i) === queued?.answer);
    if (correct) tap(correct);
    await sleep(30);
    recalled = explained && queued?.lessonId === sort.id
      && queued.prompt === `${sort.params.recallPrompt}<br>${item.label}`
      && !state.review.includes(queued) && $('.feedback.ok .explain')?.textContent.includes(item.explain);
  }
  await go('#/exam');
  tap($('.toggle-picks'));
  tap($(`.chapter-pick[value="${chapter.id}"]`));
  tap($('.start'));
  const ended = await until(() => $('.score20'), 140);
  const exam = ended >= 0 && $$('.corr').length === 20
    && $$('.corr').some((entry) => entry.textContent.includes(sort.params.recallPrompt))
    && $$('.corr').every((entry) => !entry.textContent.includes('dans quelle catégorie'));
  results.push(`${recalled && exam ? '✅' : '❌'} 5e maths : tri, explication, rappel et contrôle avec consigne disciplinaire`);
  if (!recalled || !exam) failed++;
}
await go('#/');
const st = w.__rev6.state;
results.push(`ℹ️ état : ${st.xp} XP, série ${st.streak.count ?? JSON.stringify(st.streak)}, ${Object.keys(st.stars).length} leçons étoilées, ${st.badges.length} badges`);

console.log(results.join('\n'));
console.log('Interactions :', JSON.stringify(used));
if (errors.length) { failed += errors.length; console.log('Erreurs :\n' + [...new Set(errors)].slice(0, 30).join('\n')); } else console.log('✅ 0 erreur console');
if (REAL_KEYS.some((k) => w.localStorage.getItem(k) !== SENTINEL)) { failed++; console.log('❌ le mode test a modifié la progression réelle'); }
else if (!w.localStorage.getItem('revisions-scolaires.test.v1') || !d.querySelector('.test-badge')) { failed++; console.log('❌ profil de test non utilisé'); }
else console.log('✅ mode test : progression réelle intacte');

// A returning 3e profile should keep its progress and unrelated review snapshots.
{
  const returning = new JSDOM(html, { url: 'http://rev6.local/?test=1#/review', runScripts: 'outside-only', pretendToBeVisual: true, virtualConsole: vc });
  const oldWindow = returning.window;
  oldWindow.scrollTo = () => {}; oldWindow.matchMedia = w.matchMedia;
  oldWindow.structuredClone ??= structuredClone;
  const lessonId = '3e-maths-geometrie-hypotheses';
  oldWindow.localStorage.setItem('revisions-scolaires.test.v1', JSON.stringify({
    level: '3e', xp: 361, stars: { [lessonId]: 3 }, plays: { [lessonId]: 2 },
    review: [
      { level: '3e', lessonId, prompt: ' <b>Triangle ABC</b> : dans quelle catégorie ?' },
      { level: '3e', prompt: 'Diminuer un prix de 30 %, c’est le multiplier par quel nombre ?', explain: 'Il reste 100 % − 30 % : 30 % = 70 % = 0,7.' },
      { level: '3e', lessonId: '3e-svt-sante-doc', prompt: '<div>Deux virus</div><div>Les anticorps produits sont-ils efficaces contre un autre virus ?</div>' },
      { level: '3e', lessonId, prompt: 'Quel outil permet de répondre d’après ces données ?<br> <b>Triangle ABC</b>' },
      { level: '6e', prompt: ' <b>Le lait</b> : dans quelle catégorie ?' },
    ],
  }));
  oldWindow.eval(bundle);
  const progress = oldWindow.__rev6.state;
  const ok = progress.xp === 361 && progress.stars[lessonId] === 3 && progress.plays[lessonId] === 2
    && progress.review.length === 2 && progress.review.some((q) => q.level === '6e')
    && progress.review.some((q) => q.prompt.startsWith('Quel outil'));
  returning.window.close();
  console.log(`${ok ? '✅' : '❌'} ancien profil 3e : XP, étoiles et parties intactes, trois instantanés obsolètes écartés`);
  if (!ok) failed++;
}

// migration in a real (non-test) page: progress of the former "Révisions 6e" app is kept
{
  const OLD = JSON.stringify({ xp: 361, stars: { 'm6-mult': 3, 'pc2-sep': 2 }, badges: ['first'], review: [], streak: { count: 1, last: null }, stats: { answered: 10, correct: 8, bestCombo: 5, exams: [], reviewDone: 0 } });
  const vc2 = new VirtualConsole();
  const errs2 = [];
  vc2.on('jsdomError', (e) => errs2.push(e.message)); vc2.on('error', (...a) => errs2.push(a.join(' ')));
  const dom2 = new JSDOM(html, { url: 'http://rev6.local/#/haptique', runScripts: 'outside-only', pretendToBeVisual: true, virtualConsole: vc2 });
  const w2 = dom2.window;
  w2.scrollTo = () => {}; w2.matchMedia = w.matchMedia; w2.HTMLCanvasElement.prototype.getContext = w.HTMLCanvasElement.prototype.getContext;
  w2.structuredClone ??= structuredClone;
  w2.localStorage.setItem('revisions6e.v1', OLD);
  w2.eval(bundle);
  await sleep(60);
  const now = JSON.parse(w2.localStorage.getItem('revisions-scolaires.v1') || '{}');
  const d2 = w2.document;
  const ok = now.xp === 361 && now.stars['m6-mult'] === 3 && now.stars['pc2-sep'] === 2 && now.level === '6e'
    && w2.localStorage.getItem('revisions6e.v1') === OLD && !!d2.querySelector('.subject-card') && !d2.querySelector('.level-picker')
    && d2.getElementById('xp-text').textContent === '361 XP' && d2.querySelector('.subject-card progress').value === 1
    && d2.querySelector('.resume-card').hash === '#/lesson/m6-div'
    && !d2.querySelector('[data-haptic-pattern]') && d2.querySelector('link[rel="manifest"]').getAttribute('href') === 'manifest.webmanifest'
    && !errs2.length;
  console.log(`${ok ? '✅' : '❌'} migration « Révisions 6e » → ${now.xp} XP, ${Object.keys(now.stars || {}).length} leçons étoilées, classe ${now.level}, accueil direct sans choix de classe, ancienne clé conservée`);
  if (!ok) { failed++; console.log(errs2.join('\n')); }
}
// An older CE1 profile replays its saved prompt and choices together.
{
  const archived = {
    level: 'ce1', lessonId: 'ce1-e2-biens', topic: 'Biens personnels et biens collectifs',
    kind: 'mcq', prompt: '<b>Le banc de la cour</b> : dans quelle catégorie ?',
    choices: ['Pour une personne', 'Pour le groupe'], answer: 1,
    explain: 'Le banc sert à tous les élèves. On le laisse propre.',
  };
  const reopened = new JSDOM(html, { url: 'http://rev6.local/?test=1#/review', runScripts: 'outside-only', pretendToBeVisual: true, virtualConsole: vc });
  const oldWindow = reopened.window;
  const oldDocument = oldWindow.document;
  oldWindow.scrollTo = () => {};
  oldWindow.matchMedia = w.matchMedia;
  oldWindow.structuredClone ??= structuredClone;
  const testKey = 'revisions-scolaires.test.v1';
  oldWindow.localStorage.setItem(testKey, JSON.stringify({
    level: 'ce1', xp: 361, stars: { [archived.lessonId]: 3 }, review: [archived],
  }));
  oldWindow.eval(bundle);
  oldDocument.querySelector('.review-start')?.click();
  const archivedPrompt = oldDocument.querySelector('.question')?.textContent.includes('Le banc de la cour : dans quelle catégorie ?');
  const rightChoice = oldDocument.querySelector(`.choice[data-i="${archived.answer}"]`);
  rightChoice?.click();
  await sleep(45);
  const saved = JSON.parse(oldWindow.localStorage.getItem(testKey));
  const ok = archivedPrompt && rightChoice?.textContent === 'Pour le groupe'
    && oldDocument.querySelector('.feedback.ok .explain')?.textContent.includes(archived.explain)
    && saved.stars[archived.lessonId] === 3 && saved.xp === 369 && saved.review.length === 0;
  console.log(`${ok ? '✅' : '❌'} ancien profil CE1 : étoiles conservées et fiche relue avec son propre corrigé`);
  if (!ok) failed++;
  oldWindow.close();
}
// A returning 6e player can follow an old link without reopening any retired lesson.
{
  const legacy = new JSDOM(html, { url: 'http://rev6.local/#/lesson/6e-tech-besoins', runScripts: 'outside-only', pretendToBeVisual: true, virtualConsole: vc });
  const oldWindow = legacy.window;
  const oldDocument = oldWindow.document;
  oldWindow.scrollTo = () => {}; oldWindow.matchMedia = w.matchMedia;
  oldWindow.structuredClone ??= structuredClone;
  oldWindow.localStorage.setItem('revisions-scolaires.v1', JSON.stringify({
    level: '6e', xp: 361, stars: { 'm6-mult': 3, '6e-tech-besoins': 2, 'unknown-lesson': 3 },
    resume: { '6e': '6e-tech-besoins' }, badges: ['chapter', 'exam16'],
    review: [
      { prompt: 'Objet technique ?', lessonId: '6e-tech-besoins' },
      { prompt: 'Ancien exercice ?', lessonId: 'unknown-lesson' },
      { prompt: 'Quel est le rôle du capteur ?', topic: 'Fonctionnement des objets' },
      { prompt: 'Combien font 2 × 3 ?', answer: 6, kind: 'num', topic: 'Calcul' },
    ],
  }));
  const before = errors.length;
  oldWindow.eval(bundle);
  let ok = oldDocument.querySelector('.resume-card')?.hash === '#/lesson/m6-div'
    && !oldDocument.querySelector('.lesson')
    && oldDocument.getElementById('star-count').textContent.trim() === '3 étoiles'
    && oldDocument.querySelector('.tab-count')?.textContent === '1';
  oldWindow.location.hash = '#/review';
  await sleep(45);
  ok &&= /1 question à revoir/.test(oldDocument.querySelector('.activity-intro')?.textContent || '');
  oldWindow.location.hash = '#/badges';
  await sleep(45);
  ok &&= oldDocument.querySelectorAll('.achievement:not(.locked)').length === 2 && errors.length === before;
  oldWindow.location.hash = '#/exam';
  await sleep(45);
  ok &&= oldDocument.querySelectorAll('.subject-pick input:checked').length === 8
    && !oldDocument.querySelector('.subject-pick input[value="technologie"]')
    && oldDocument.getElementById('xp-text').textContent === '361 XP' && errors.length === before;
  console.log(`${ok ? '✅' : '❌'} ancienne progression Technologie : reprise sur une leçon disponible, question de maths et badges conservés, contrôle prêt`);
  if (!ok) failed++;
  oldWindow.close();
}
{
  const old = new JSDOM(html, { url: 'http://rev6.local/?test=1#/review', runScripts: 'outside-only', pretendToBeVisual: true, virtualConsole: vc });
  const oldWindow = old.window;
  oldWindow.scrollTo = () => {}; oldWindow.matchMedia = w.matchMedia;
  oldWindow.structuredClone ??= structuredClone;
  const lessonId = 'ce2-maths-mesures-unites';
  const real = JSON.stringify({ level: 'ce2', xp: 1000 });
  oldWindow.localStorage.setItem('revisions-scolaires.v1', real);
  oldWindow.localStorage.setItem('revisions-scolaires.test.v1', JSON.stringify({
    level: 'ce2', xp: 120, stars: { [lessonId]: 2 }, resume: { ce2: lessonId },
    review: [
      { kind: 'mcq', level: 'ce2', lessonId, prompt: 'Quelle carte va avec : 2 m ?', answer: 0, choices: ['200 cm', '20 mm'] },
      { kind: 'num', level: 'ce2', lessonId, prompt: 'Complète : 2 m = … cm.', answer: 200, explain: '1 m = 100 cm.' },
    ],
  }));
  const before = errors.length;
  oldWindow.eval(bundle);
  await sleep(45);
  oldWindow.document.querySelector('.review-start')?.click();
  const { state: profile } = oldWindow.__rev6;
  const input = oldWindow.document.querySelector('.stage input.num');
  if (input) {
    input.value = '200';
    oldWindow.document.querySelector('.stage button[data-haptic-touch]')?.click();
  }
  await sleep(45);
  const ok = profile.level === 'ce2' && profile.xp === 128 && profile.stars[lessonId] === 2 && profile.resume.ce2 === lessonId
    && profile.review.length === 0 && oldWindow.document.querySelector('.feedback.ok')?.textContent.includes('1 m = 100 cm.')
    && oldWindow.localStorage.getItem('revisions-scolaires.v1') === real && errors.length === before;
  console.log(`${ok ? '✅' : '❌'} ancien profil CE2 sous ?test=1 : progression conservée, conversion conservée, ancien appariement écarté`);
  if (!ok) failed++;
  oldWindow.close();
}
console.log(failed ? `\n❌ ${failed} problème(s)` : '\n✅ Tous les tests DOM passent');
process.exit(failed ? 1 : 0);
