// End-to-end smoke test: plays every lesson, the review queue and a mock test in headless Chromium,
// on a touch phone (portrait + landscape) and on desktop. Fails on any console error.
// Files are served through request interception (no web server needed).
// Run: ./tests/run-e2e.sh   (gets Playwright through nix)
import { createRequire } from 'node:module';
import { strict as assert } from 'node:assert';
import { readFile, mkdir } from 'node:fs/promises';
import { join, extname, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const { chromium, firefox, webkit } = require(join(process.env.PW_NODE_MODULES, 'playwright'));
const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const SHOTS = process.env.SHOTS_DIR || join(ROOT, '.tmp', 'shots');
const BASE = 'http://rev6.local';
const ONLY = process.env.ONLY ? process.env.ONLY.split(',') : null;
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.mjs': 'text/javascript', '.svg': 'image/svg+xml' };

const PROFILES = [
  { name: 'phone-portrait', viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 },
  { name: 'phone-landscape', viewport: { width: 844, height: 390 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 },
  { name: 'tablet', viewport: { width: 820, height: 1180 }, isMobile: true, hasTouch: true },
  { name: 'desktop', viewport: { width: 1280, height: 860 }, isMobile: false, hasTouch: false },
];

async function newPage(browser, profile, errors) {
  const ctx = await browser.newContext({ ...profile, locale: 'fr-FR' });
  await ctx.route(`${BASE}/**`, async (route) => {
    let p = new URL(route.request().url()).pathname;
    if (p.endsWith('/')) p += 'index.html';
    try {
      const body = await readFile(join(ROOT, p));
      await route.fulfill({ status: 200, body, contentType: TYPES[extname(p)] || 'application/octet-stream' });
    } catch { await route.fulfill({ status: 404, body: 'not found' }); }
  });
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push(`pageerror: ${e.message}`));
  page.on('console', (m) => { if (m.type() === 'error') errors.push(`console: ${m.text()}`); });
  page.on('requestfailed', (r) => errors.push(`requestfailed: ${r.url()}`));
  await page.clock.install();
  return { ctx, page };
}

const vis = async (loc) => (await loc.count()) > 0 && (await loc.first().isVisible().catch(() => false));
const rand = (n) => Math.floor(Math.random() * n);

/** Touch drag through CDP (real touch events → pointer events), or mouse drag on desktop. */
async function drag(page, profile, from, to) {
  const a = await from.boundingBox(), b = await to.boundingBox();
  if (!a || !b) return false;
  const p1 = { x: a.x + a.width / 2, y: a.y + a.height / 2 }, p2 = { x: b.x + b.width / 2, y: b.y + Math.min(b.height / 2, 40) };
  if (profile.hasTouch) {
    const cdp = await page.context().newCDPSession(page);
    const tp = (p) => [{ x: p.x, y: p.y, id: 1 }];
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: tp(p1) });
    for (let i = 1; i <= 8; i++) await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: tp({ x: p1.x + ((p2.x - p1.x) * i) / 8, y: p1.y + ((p2.y - p1.y) * i) / 8 }) });
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
    await cdp.detach();
  } else {
    await page.mouse.move(p1.x, p1.y); await page.mouse.down();
    await page.mouse.move(p2.x, p2.y, { steps: 8 }); await page.mouse.up();
  }
  return true;
}

async function tap(page, profile, loc) {
  if (profile.hasTouch) await loc.tap({ timeout: 2000 }); else await loc.click({ timeout: 2000 });
}

/** Type a number with the on-screen keypad. */
async function keypadType(page, profile, input, text) {
  await tap(page, profile, input);
  await page.waitForSelector('#keypad.open', { timeout: 2000 });
  for (const ch of text) await tap(page, profile, page.locator(`#keypad button[data-k="${ch}"]`));
}

const stats = {};
async function act(page, profile) {
  const T = (l) => tap(page, profile, l);
  const used = (k) => { stats[k] = (stats[k] || 0) + 1; };
  // feedback "Continuer"
  const cont = page.locator('.feedback .fb-continue');
  if (await vis(cont)) { await T(cont.first()); used('continuer'); return; }
  const hintBtn = page.locator('.step-box button:not([disabled])');
  if (await vis(hintBtn)) { await T(hintBtn.last()); used('step-ok'); return; }
  const lab = page.locator('.go');
  if (await vis(lab)) { await T(lab); used('lab'); return; }
  const choice = page.locator('.choice:not([disabled])');
  if (await vis(choice)) { const n = await choice.count(); await T(choice.nth(rand(n))); used('choice'); return; }
  const target = page.locator('.target:not([disabled])');
  if (await vis(target)) { const n = await target.count(); await T(target.nth(rand(n))); used('shooter'); return; }
  const amountCheck = page.locator('.amount-check:not([disabled])');
  if (await vis(amountCheck)) {
    await T(page.locator('.amount-change[data-delta="1"]').first());
    await T(amountCheck);
    used('build-amount'); return;
  }
  // posed multiplication: fill digit cells with the keypad
  const dcell = page.locator('.posed input.d:not(.carry):not([disabled])');
  if (await vis(dcell)) {
    const n = await dcell.count();
    for (let i = n - 1; i >= Math.max(0, n - 3); i--) await keypadType(page, profile, dcell.nth(i), String(rand(10)));
    const fin = page.locator('.posed ~ .step-box input.final:not([disabled]), input.final:not([disabled])');
    if (await vis(fin)) await keypadType(page, profile, fin.first(), '12,5');
    await T(page.locator('.check'));
    used('posed-mult'); return;
  }
  // numeric answers (quiz, division steps, priorities)
  const num = page.locator('input.num:not([disabled])');
  if (await vis(num)) {
    const n = await num.count();
    for (let i = 0; i < n; i++) await keypadType(page, profile, num.nth(i), String(rand(30)) + (Math.random() < 0.3 ? ',5' : ''));
    await T(page.locator('#keypad .kp-ok'));
    const ok = page.locator('.step-box .btn.ok:not([disabled]), .row .btn:not([disabled]):has-text("Valider")');
    if (await vis(ok)) await T(ok.first());
    used('keypad'); return;
  }
  const op = page.locator('.tok.op');
  if (await vis(op)) { const n = await op.count(); await T(op.nth(rand(n))); used('priorities'); return; }
  // sorting: drag a card into a bin
  const sortCard = page.locator('.cards .dcard:not(.placed-ok):not(.placed-bad)');
  const bins = page.locator('.bin');
  if (await vis(bins) && await vis(sortCard)) {
    const nb = await bins.count();
    if (Math.random() < 0.6) await drag(page, profile, sortCard.first(), bins.nth(rand(nb)));
    else { await T(sortCard.first()); await T(bins.nth(rand(nb))); }
    used('sort'); return;
  }
  // ordering steps / tube: tap cards, then validate
  const check = page.locator('.check:not([disabled])');
  const slots = page.locator('.order-slot');
  if (await vis(slots)) {
    const pool = page.locator('.cards .dcard');
    if (await vis(pool)) {
      if (Math.random() < 0.5) {
        const empty = page.locator('.order-slot:empty');
        if (await empty.count()) { await drag(page, profile, pool.first(), empty.first()); used('order-drag'); return; }
      }
      await T(pool.first()); used('order'); return;
    }
    if (await vis(check)) { await T(check); return; }
  }
  const liquid = page.locator('.liquids .dcard:visible');
  if (await vis(liquid)) {
    const empty = page.locator('.layer.empty');
    if (Math.random() < 0.5) await drag(page, profile, liquid.first(), empty.first());
    else { await T(liquid.first()); await T(empty.first()); }
    used('tube'); return;
  }
  const sel = page.locator('.label-row select:not([disabled])');
  if (await vis(sel)) {
    const n = await sel.count();
    for (let i = 0; i < n; i++) { const opts = await sel.nth(i).locator('option').count(); await sel.nth(i).selectOption({ index: 1 + rand(opts - 1) }); }
    used('diagram');
  }
  const mcard = page.locator('.mcard:not(.flipped):not(.done)');
  if (await vis(mcard)) { const n = await mcard.count(); await T(mcard.nth(rand(n))); used('memory'); return; }
  const hot = page.locator('.hot:not([disabled])');
  if (await vis(hot)) { const n = await hot.count(); await T(hot.nth(rand(n))); used('hunt'); return; }
  const arrows = page.locator('.big-arrows .btn:not([disabled])');
  if (await vis(arrows)) { for (let i = 0; i < rand(4); i++) await T(arrows.nth(rand(2))); await T(page.locator('.check')); used('shifter'); return; }
  if (await vis(check)) { await T(check); used('check'); return; }
  if (await vis(page.locator('.catch-area'))) {
    if (profile.hasTouch) await page.locator('.catch-area').tap({ position: { x: 30 + rand(250), y: 380 } }).catch(() => {});
    used('catch');
  }
}

async function playLesson(page, profile, id, shot) {
  await page.goto(`${BASE}/?test=1#/lesson/${id}`);
  await page.waitForSelector('.lesson');
  for (let i = 0; i < 400; i++) {
    if (await vis(page.locator('.lesson-end'))) {
      if (shot) await page.screenshot({ path: `${SHOTS}/${profile.name}-${id}-end.png` });
      return { ok: true, steps: i };
    }
    if (i === 3 && shot) await page.screenshot({ path: `${SHOTS}/${profile.name}-${id}.png` });
    await act(page, profile).catch(() => {});
    await page.clock.runFor(450);
  }
  await page.screenshot({ path: `${SHOTS}/${profile.name}-${id}-STUCK.png` });
  return { ok: false };
}

// MASCOTS=1 ./tests/run-e2e.sh checks the collection on a small touch screen.
async function testMascots(browser) {
  const phone = { ...PROFILES[0], viewport: { width: 320, height: 640 }, colorScheme: 'dark', reducedMotion: 'reduce' };
  const errors = [];
  const { ctx, page } = await newPage(browser, phone, errors);
  const testKey = 'revisions-scolaires.test.v1';
  const realKey = 'revisions-scolaires.v1';
  await page.addInitScript(({ testKey, realKey }) => {
    if (localStorage.getItem(testKey)) return;
    localStorage.setItem(realKey, JSON.stringify({ level: '6e', xp: 6000 }));
    localStorage.setItem(testKey, JSON.stringify({
      level: '6e',
      revisionDays: ['2027-01-02', '2027-01-06', '2027-01-09', '2027-01-16', '2027-01-21'],
    }));
  }, { testKey, realKey });
  try {
    await page.goto(`${BASE}/?test=1#/profil`);
    const collection = page.getByRole('group', { name: 'Mes mascottes' });
    const choices = collection.getByRole('radio');
    await choices.first().waitFor();
    assert.equal(await choices.count(), 3);
    assert.equal(await choices.first().isChecked(), true);
    await collection.getByRole('heading', { name: 'Personnages' }).waitFor();
    await collection.getByRole('heading', { name: 'Tenues' }).waitFor();
    const progress = collection.getByRole('progressbar', { name: 'Prochaine tenue · À débloquer' });
    assert.equal(await progress.getAttribute('value'), '5');
    assert.equal(await progress.getAttribute('max'), '9');
    assert.equal(await collection.locator('.mascot-locked').count(), 1);
    assert.equal(await page.locator('#toast-zone .toast').count(), 0);

    await choices.first().focus();
    await page.keyboard.press('ArrowRight');
    assert.equal(await choices.nth(1).isChecked(), true);
    await choices.nth(2).locator('..').tap();
    assert.equal(await choices.nth(2).isChecked(), true);
    await page.reload();
    const japan = collection.getByRole('radio', { name: 'Loupio · Vagues du Japon' });
    await japan.waitFor();
    assert.equal(await japan.isChecked(), true);
    const overflow = () => page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
    assert.ok(await overflow() <= 1, 'collection sombre sans débordement à 320 px');
    await page.emulateMedia({ colorScheme: 'light' });
    assert.ok(await overflow() <= 1, 'collection claire sans débordement à 320 px');
    assert.equal(await page.evaluate((key) => JSON.parse(localStorage.getItem(key)).xp, realKey), 6000);
    await page.goto(`${BASE}/#/profil`);
    await choices.first().waitFor();
    assert.equal(await choices.count(), 1);
    assert.equal(await choices.first().getAttribute('aria-label'), 'Loupio');
    assert.deepEqual(errors, []);
    console.log('✅ Mascottes : catégories, silhouette, clavier, toucher, rechargement et isolation à 320 px');
  } finally {
    await ctx.close();
  }
}

async function main() {
  await mkdir(SHOTS, { recursive: true });
  const browser = await ({ chromium, firefox, webkit })[process.env.BROWSER || "chromium"].launch();
  if (process.env.MASCOTS === '1') {
    try { await testMascots(browser); } finally { await browser.close(); }
    return;
  }
  let failed = 0;
  for (const profile of PROFILES) {
    if (process.env.PROFILE && profile.name !== process.env.PROFILE) continue;
    const errors = [];
    const { ctx, page } = await newPage(browser, profile, errors);
    await page.goto(`${BASE}/?test=1`);
    await page.waitForSelector('.subject-card, .level-picker');
    if (await page.locator('.level-picker').count()) await tap(page, profile, page.locator('.level-tile[data-level="6e"]')); // first launch
    await page.waitForSelector('.subject-card');
    await page.screenshot({ path: `${SHOTS}/${profile.name}-home.png`, fullPage: profile.name === 'phone-portrait' });
    const lessons = await page.evaluate(() => window.__rev6.allLessons().map((l) => l.id));
    const results = [];
    for (const id of lessons) {
      if (ONLY && !ONLY.includes(id)) continue;
      const r = await playLesson(page, profile, id, profile.name !== 'desktop' || true);
      results.push(`${r.ok ? '✅' : '❌'} ${id}${r.ok ? ` (${r.steps} actions)` : ' BLOQUÉ'}`);
      if (!r.ok) failed++;
    }
    // review queue
    await page.goto(`${BASE}/?test=1#/review`);
    const hasReview = await vis(page.locator('.review-start'));
    if (hasReview) await tap(page, profile, page.locator('.review-start'));
    const reviewEnd = page.locator(hasReview ? 'h1:has-text("Révision terminée")' : 'h2:has-text("Tu es à jour")');
    for (let i = 0; i < 120 && !(await vis(reviewEnd)); i++) { await act(page, profile).catch(() => {}); await page.clock.runFor(450); }
    const reviewOk = await vis(reviewEnd);
    results.push(`${reviewOk ? '✅' : '❌'} révisions`);
    if (!reviewOk) failed++;
    // mock test
    await page.goto(`${BASE}/?test=1#/exam`);
    await tap(page, profile, page.locator('.start'));
    for (let i = 0; i < 200 && !(await vis(page.locator('.score20'))); i++) { await act(page, profile).catch(() => {}); await page.clock.runFor(450); }
    const score = await page.locator('.score20').textContent().catch(() => null);
    results.push(`${score ? '✅' : '❌'} contrôle blanc → ${score}`);
    if (!score) failed++;
    await page.screenshot({ path: `${SHOTS}/${profile.name}-exam.png` });
    // horizontal overflow check on the home page
    await page.goto(`${BASE}/?test=1#/`);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    results.push(`${overflow <= 1 ? '✅' : '❌'} pas de débordement horizontal (${overflow}px)`);
    if (overflow > 1) failed++;
    console.log(`\n=== ${profile.name} ===\n${results.join('\n')}`);
    if (errors.length) { failed += errors.length; console.log('Erreurs console :\n' + [...new Set(errors)].join('\n')); } else console.log('✅ 0 erreur console');
    await ctx.close();
  }
  console.log('\nInteractions utilisées :', JSON.stringify(stats));
  await browser.close();
  console.log(failed ? `\n❌ ${failed} problème(s)` : '\n✅ Tous les tests E2E passent');
  process.exit(failed ? 1 : 0);
}
main();
