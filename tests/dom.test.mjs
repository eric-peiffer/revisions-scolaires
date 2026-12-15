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
w.matchMedia = () => ({ matches: false, addEventListener() {}, removeEventListener() {} });
let dropTarget = null;
d.elementFromPoint = () => dropTarget;
w.confirm = () => true;
w.structuredClone ??= structuredClone;
if (!w.PointerEvent) w.PointerEvent = w.MouseEvent;
// the child's real progress (sentinel) must survive a full test run untouched
const REAL_KEY = 'revisions6e.v1';
const SENTINEL = JSON.stringify({ xp: 4242, stars: { sentinel: 3 } });
w.localStorage.setItem(REAL_KEY, SENTINEL);
w.eval(bundle);

const sleep = (ms) => new Promise((r) => realSetTimeout(r, ms));
const $$ = (sel) => [...d.querySelectorAll(sel)].filter((e) => e.isConnected && !e.closest('[hidden]') && !e.closest('[style*="display: none"]') && !e.closest('[style*="display:none"]'));
const $ = (sel) => $$(sel)[0];
const rand = (n) => Math.floor(Math.random() * n);
const pe = (type, el, x = 10, y = 10) => el.dispatchEvent(new w.PointerEvent(type, { bubbles: true, cancelable: true, clientX: x, clientY: y, button: 0, pointerType: 'touch' }));

/** A finger tap: pointerdown → pointerup → click, as a touch screen sends them. */
function tap(el) {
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
  if ((x = $('.feedback button'))) { tap(x); return use('continuer'); }
  if ((x = $('.go:not([disabled])'))) { tap(x); return use('lab'); }
  if ((x = $$('.choice:not([disabled])')).length) { tap(x[rand(x.length)]); return use('choice'); }
  if ((x = $$('.target:not([disabled])')).length) { tap(x[rand(x.length)]); return use('shooter'); }
  if ((x = $$('.posed input.d:not(.carry):not([disabled])')).length) {
    for (const i of x.slice(-3)) keypadType(i, String(rand(10)));
    const fin = $('input.final:not([disabled])');
    if (fin) keypadType(fin, '12,5');
    if ($('.check')) tap($('.check'));
    return use('posed');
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
if (!$('.node')) { console.error('❌ la page d\'accueil ne s\'affiche pas'); process.exit(1); }
results.push(`✅ accueil : ${$$('.node').length} nœuds sur le parcours, ${$$('.subject-tabs button').length} matières`);

const lessons = w.__rev6.allLessons().map((l) => l.id);
for (const id of lessons) {
  if (ONLY && !ONLY.includes(id)) continue;
  const before = errors.length;
  w.__REV6_TEST_HEARTS = 999; // play every step to the end
  await go(`#/lesson/${id}`);
  const steps = await until(() => $('.lesson-end'), 600);
  const ok = steps >= 0 && errors.length === before;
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
// normal hearts: a random player must run out of lives and see the interruption screen
w.__REV6_TEST_HEARTS = 0;
await go('#/lesson/pc2-sep');
let hz = -1;
for (let k = 0; k < 5 && hz < 0; k++) { await go('#/'); await go('#/lesson/m6-ordre'); hz = await until(() => /interrompue/.test($('.end-title')?.textContent || ''), 300); }
results.push(`${hz >= 0 ? '✅' : '❌'} plus de cœurs → écran « Leçon interrompue »`);
if (hz < 0) failed++;
await go('#/');
await go('#/review');
const reviewCount = w.__rev6.state.review.length;
const rv = await until(() => $$('h1').some((h) => /Révision terminée/.test(h.textContent)), 300);
results.push(`${rv >= 0 ? '✅' : '❌'} révisions (${reviewCount} questions en attente au départ)`);
if (rv < 0) failed++;
await go('#/');
await go('#/exam');
tap($('.start'));
const ex = await until(() => $('.score20'), 400);
results.push(`${ex >= 0 ? '✅' : '❌'} contrôle blanc → ${$('.score20')?.textContent} ; points à revoir : ${$$('.revise-list li').length}`);
if (ex < 0) failed++;
await go('#/');
const st = w.__rev6.state;
results.push(`ℹ️ état : ${st.xp} XP, série ${st.streak.count ?? JSON.stringify(st.streak)}, ${Object.keys(st.stars).length} leçons étoilées, ${st.badges.length} badges`);

console.log(results.join('\n'));
console.log('Interactions :', JSON.stringify(used));
if (errors.length) { failed += errors.length; console.log('Erreurs :\n' + [...new Set(errors)].slice(0, 30).join('\n')); } else console.log('✅ 0 erreur console');
console.log(failed ? `\n❌ ${failed} problème(s)` : '\n✅ Tous les tests DOM passent');
if (w.localStorage.getItem(REAL_KEY) !== SENTINEL) { failed++; console.log('❌ le mode test a modifié la progression réelle'); }
else if (!w.localStorage.getItem('revisions6e.test.v1') || !d.querySelector('.test-badge')) { failed++; console.log('❌ profil de test non utilisé'); }
else console.log('✅ mode test : progression réelle intacte');
process.exit(failed ? 1 : 0);
