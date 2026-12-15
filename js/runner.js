// Lesson runner: header (hearts, combo, progress), mascot feedback, end-of-lesson celebration,
// and the generic question renderer shared by engines, the review queue and the mock test.
import { state, save, sfx, confetti, mascotSVG, el, parseNum, fmt, floatXP, shuffle, MASCOT_NAME } from './core.js';
import { addXP, addToReview, grantBadge, checkBadges, refreshTopbar, touchStreak, liveStreak } from './progress.js';
import { ENGINES } from './engines/index.js';

export const HEARTS = 5;

const PRAISE = ['Bravo !', 'Super !', 'Génial !', 'Excellent !', 'Trop fort !', 'Parfait !', 'Bien joué !', 'Yes !'];
const OOPS = ['Oups !', 'Presque !', 'Pas tout à fait…', 'Aïe, raté !'];

/** Thrown inside engines to stop a lesson (quit or no hearts left). */
export class LessonStop extends Error {
  constructor(reason) { super(reason); this.reason = reason; }
}

/**
 * Render a generic question into `area`. Resolves with { ok, given } once answered.
 * Question shape (also used by the review queue and the mock test):
 *   { kind:'mcq', topic, prompt, visual?, choices:[html], answer:index, explain }
 *   { kind:'num', topic, prompt, visual?, answer:number, unit?, explain }
 */
export function renderQ(area, q, { reveal = true } = {}) {
  return new Promise((resolve) => {
    area.innerHTML = '';
    const box = el(`<div class="panel pop-in"></div>`);
    if (q.visual) box.appendChild(el(`<div class="center visual">${q.visual}</div>`));
    box.appendChild(el(`<div class="question">${q.prompt}</div>`));
    area.appendChild(box);
    if (q.kind === 'mcq') {
      const order = q.keepOrder ? q.choices.map((c, i) => i) : shuffle(q.choices.map((c, i) => i));
      const grid = el(`<div class="choices"></div>`);
      order.forEach((i) => {
        const b = el(`<button class="choice">${q.choices[i]}</button>`);
        b.dataset.i = i;
        b.onclick = () => {
          sfx.click();
          const ok = i === q.answer;
          grid.querySelectorAll('button').forEach((x) => (x.disabled = true));
          if (reveal) {
            b.classList.add(ok ? 'right' : 'wrong');
            if (!ok) grid.querySelector(`[data-i="${q.answer}"]`).classList.add('right');
          } else b.classList.add('chosen');
          resolve({ ok, given: q.choices[i] });
        };
        grid.appendChild(b);
      });
      box.appendChild(grid);
    } else {
      const row = el(`<div class="row center">
        <input class="num" inputmode="decimal" autocomplete="off" aria-label="Ta réponse" placeholder="?">
        ${q.unit ? `<span style="font-size:1.3rem;font-weight:bold">${q.unit}</span>` : ''}
        <button class="btn">Valider</button></div>`);
      const inp = row.querySelector('input');
      const go = () => {
        const v = parseNum(inp.value);
        if (Number.isNaN(v)) { inp.classList.add('wrong'); setTimeout(() => inp.classList.remove('wrong'), 400); return; }
        const ok = Math.abs(v - q.answer) < 1e-6;
        inp.disabled = true;
        row.querySelector('button').disabled = true;
        inp.classList.add(reveal ? (ok ? 'right' : 'wrong') : 'chosen');
        resolve({ ok, given: fmt(v) });
      };
      row.querySelector('button').onclick = go;
      inp.addEventListener('keydown', (e) => { if (e.key === 'Enter') go(); });
      box.appendChild(row);
      setTimeout(() => inp.focus({ preventScroll: true }), 50);
    }
  });
}

/**
 * Mascot feedback sheet, fixed at the bottom of the screen (thumb reach). It never closes by itself
 * when it shows an explanation: the child taps "Continuer". `auto` is only honoured for a bare
 * "correct!" without any explanation (timed games). `container` is kept for API compatibility.
 */
/**
 * The sheet covers the bottom of the screen: scroll the page so the corrected figure (the last
 * element marked .reveal, else the last drawing of the stage: line, grid, protractor…) sits just above it.
 */
function revealVisual(fb) {
  requestAnimationFrame(() => {
    const figs = document.querySelectorAll('.stage svg');
    const v = document.querySelector('.stage .reveal') || figs[figs.length - 1]; // .reveal: the card just placed
    if (!v || !fb.isConnected) return;
    const r = v.getBoundingClientRect();
    if (!r.height) return;
    const sheetTop = window.innerHeight - fb.offsetHeight;
    const need = r.bottom + 8 - sheetTop;
    if (need <= 0) return;
    const top = Math.min(need, r.top - 64); // never push the top of the figure under the header
    if (top > 0) window.scrollBy({ top, behavior: 'smooth' });
  });
}

export function showFeedback(container, ok, explain, { auto = false, title } = {}) {
  return new Promise((resolve) => {
    const t = title || (ok ? PRAISE[Math.floor(Math.random() * PRAISE.length)] : OOPS[Math.floor(Math.random() * OOPS.length)]);
    document.querySelectorAll('.feedback').forEach((x) => x.remove());
    const fb = el(`<div class="feedback ${ok ? 'ok' : 'bad'}" role="dialog" aria-live="polite">
      <div class="fb-head">${mascotSVG(ok ? 'happy' : 'sad')}<div class="title">${ok ? '✅' : '💡'} ${t}</div></div>
      ${explain ? `<div class="explain">${!ok ? `<b>${MASCOT_NAME} t'explique :</b> ` : ''}${explain}</div>` : ''}
      <button class="btn big fb-continue ${ok ? 'ok' : 'danger'}">Continuer ➜</button>
    </div>`);
    document.body.appendChild(fb);
    document.body.classList.add('fb-open');
    revealVisual(fb);
    let done = false;
    const finish = () => {
      if (done) return;
      done = true;
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('hashchange', finish);
      fb.remove();
      document.body.classList.remove('fb-open');
      resolve();
    };
    const onKey = (e) => { if (e.key === 'Enter') { e.preventDefault(); finish(); } };
    setTimeout(() => window.addEventListener('keydown', onKey), 250);
    window.addEventListener('hashchange', finish); // leaving the screen closes the sheet
    fb.querySelector('.fb-continue').onclick = () => { sfx.click(); finish(); };
    if (auto && ok && !explain) setTimeout(finish, 1100);
  });
}

const heartsHTML = (n) => Array.from({ length: HEARTS }, (_, i) => `<span class="heart ${i < n ? '' : 'lost'}">❤️</span>`).join('');

/**
 * Run a lesson. lesson = { id, title, icon, engine, params, topic, total? } (see docs/AJOUTER-UN-CHAPITRE.md).
 */
export async function runLesson(app, lesson, onExit) {
  const engine = ENGINES[lesson.engine];
  if (!engine) throw new Error(`Unknown engine "${lesson.engine}" in lesson ${lesson.id}`);
  app.innerHTML = '';
  window.scrollTo(0, 0);
  const screen = el(`<div class="lesson">
    <div class="game-head">
      <button class="icon-btn quit" title="Quitter" aria-label="Quitter">✖</button>
      <div class="progress"><div></div></div>
      <span class="hearts" title="Vies">${heartsHTML(HEARTS)}</span>
    </div>
    <div class="lesson-title"><span>${lesson.icon} ${lesson.title}</span><span class="combo">🔥 x0</span></div>
    <div class="stage"></div>
    <div class="fb-zone"></div>
  </div>`);
  app.appendChild(screen);
  const stage = screen.querySelector('.stage');
  const fbZone = screen.querySelector('.fb-zone');
  const comboEl = screen.querySelector('.combo');
  const heartsEl = screen.querySelector('.hearts');
  const bar = screen.querySelector('.progress > div');

  let combo = 0, bestCombo = 0, correct = 0, total = 0, xpGained = 0, stopped = null;
  let hearts = window.__REV6_TEST_HEARTS || HEARTS; // tests may raise it to play every step
  const t0 = Date.now();
  const expected = lesson.total || engine.defaultTotal?.(lesson.params) || 8;
  const cleanupFns = [];
  const cleanup = () => { cleanupFns.splice(0).forEach((f) => { try { f(); } catch { /* ignore */ } }); };

  screen.querySelector('.quit').onclick = () => { stopped = 'quit'; cleanup(); onExit(); };
  // leaving the screen any other way (home button, browser back, new URL) stops the lesson too:
  // otherwise its timers keep running and pop feedback over the next screen
  const onLeave = () => { if (!stopped) { stopped = 'quit'; cleanup(); } };
  window.addEventListener('hashchange', onLeave);

  const updateHud = () => {
    comboEl.textContent = `🔥 x${combo}`;
    comboEl.classList.toggle('hot', combo >= 3);
    bar.style.width = Math.min(100, (total / expected) * 100) + '%';
    heartsEl.innerHTML = heartsHTML(hearts);
  };

  const api = {
    stage,
    lesson,
    get stopped() { return stopped; },
    onCleanup(f) { cleanupFns.push(f); },
    /** Throw if the lesson must stop (call between rounds in long engines). */
    check() { if (stopped) throw new LessonStop(stopped); },
    /** Count a result immediately (real-time games). noHeart: mistakes do not cost a heart. */
    record(ok, reviewQ, { silent = false, noHeart = false } = {}) {
      if (stopped) return;
      total++;
      state.stats.answered++;
      if (ok) {
        correct++; combo++; bestCombo = Math.max(bestCombo, combo);
        state.stats.correct++;
        state.stats.bestCombo = Math.max(state.stats.bestCombo, combo);
        const gain = 10 + Math.min(combo - 1, 10);
        xpGained += gain;
        addXP(gain);
        if (!silent) { sfx.good(combo); floatXP(`+${gain} XP`); }
        if (combo > 0 && combo % 5 === 0) { confetti(60); comboEl.classList.add('boom'); setTimeout(() => comboEl.classList.remove('boom'), 600); }
      } else {
        combo = 0;
        if (!noHeart) {
          hearts = Math.max(0, hearts - 1);
          heartsEl.classList.remove('hit'); void heartsEl.offsetWidth; heartsEl.classList.add('hit');
        }
        if (!silent) sfx.bad();
        if (reviewQ) addToReview({ ...reviewQ, topic: reviewQ.topic || lesson.topic });
      }
      save();
      updateHud();
    },
    /** Record + mascot feedback; resolves when the child continues. Throws LessonStop if hearts run out. */
    async answer(ok, explain, reviewQ, opts = {}) {
      api.check();
      api.record(ok, reviewQ, opts);
      await showFeedback(fbZone, ok, explain, { ...opts, auto: Boolean(opts.timed && ok && !explain) });
      if (hearts <= 0 && !stopped) stopped = 'hearts';
      api.check();
    },
    /** Ask a generic question with feedback. Returns ok. */
    async ask(q) {
      api.check();
      const { ok } = await renderQ(stage, q);
      await api.answer(ok, q.explain, q, { keep: !ok });
      return ok;
    },
    feedback: (ok, explain, opts) => showFeedback(fbZone, ok, explain, opts),
  };

  updateHud();
  try {
    await engine.play(stage, api, lesson.params || {});
  } catch (e) {
    if (!(e instanceof LessonStop)) { window.removeEventListener('hashchange', onLeave); cleanup(); throw e; }
  }
  window.removeEventListener('hashchange', onLeave);
  cleanup();
  if (stopped === 'quit') return;
  showLessonEnd(app, { lesson, correct, total, xpGained, bestCombo, seconds: Math.round((Date.now() - t0) / 1000), outOfHearts: stopped === 'hearts' }, onExit);
}

function showLessonEnd(app, r, onExit) {
  const { lesson, correct, total, outOfHearts } = r;
  const ratio = total ? correct / total : 0;
  const stars = outOfHearts ? 0 : ratio >= 0.9 ? 3 : ratio >= 0.7 ? 2 : ratio >= 0.4 ? 1 : 0;
  const prev = state.stars[lesson.id] || 0;
  if (stars > prev) state.stars[lesson.id] = stars;
  state.plays[lesson.id] = (state.plays[lesson.id] || 0) + 1;
  const bonus = stars * 15;
  addXP(bonus);
  const streakUp = !outOfHearts && touchStreak();
  save();
  grantBadge('first');
  checkBadges();
  refreshTopbar();
  if (!outOfHearts) { sfx.win(); confetti(stars === 3 ? 220 : 110); } else sfx.bad();

  const msg = outOfHearts ? 'Plus de cœurs ! Ce n\'est pas grave : lis bien mes explications et retente ta chance.'
    : stars === 3 ? 'Incroyable, tu maîtrises !' : stars === 2 ? 'Très bien ! Encore un effort pour les 3 étoiles.'
      : stars === 1 ? 'C\'est un bon début, rejoue pour progresser !' : 'Courage ! Relis bien mes explications et réessaie.';
  const mm = Math.floor(r.seconds / 60), ss = String(r.seconds % 60).padStart(2, '0');
  app.innerHTML = '';
  const res = el(`<div class="lesson-end">
    <div class="end-mascot">${mascotSVG(outOfHearts ? 'sleep' : stars >= 1 ? 'howl' : 'think')}</div>
    <h1 class="end-title">${outOfHearts ? '💔 Leçon interrompue' : 'Leçon terminée !'}</h1>
    <div class="result-stars">${[1, 2, 3].map((i) => `<span class="${i <= stars ? 'on' : 'off'}" style="animation-delay:${i * 0.25}s">⭐</span>`).join('')}</div>
    <div class="stat-cards">
      <div class="stat-card xp"><div class="lbl">XP gagnés</div><div class="val">⚡ ${r.xpGained + bonus}</div></div>
      <div class="stat-card acc"><div class="lbl">Précision</div><div class="val">🎯 ${Math.round(ratio * 100)} %</div></div>
      <div class="stat-card time"><div class="lbl">Temps</div><div class="val">⏱️ ${mm}:${ss}</div></div>
      <div class="stat-card combo-c"><div class="lbl">Meilleur combo</div><div class="val">🔥 ${r.bestCombo}</div></div>
    </div>
    ${streakUp ? `<div class="streak-up">🔥 Série : <b>${liveStreak()} jour${liveStreak() > 1 ? 's' : ''}</b> d'affilée !</div>` : ''}
    <div class="bubble" style="margin:1rem auto;max-width:520px">${msg}${total - correct > 0 ? '<br><small>Les questions ratées t\'attendent dans <b>Révisions 🔁</b>.</small>' : ''}</div>
    <div class="row center">
      <button class="btn big again">🔄 Rejouer</button>
      <button class="btn big secondary home">🗺️ Parcours</button>
    </div></div>`);
  app.appendChild(res);
  res.querySelector('.again').onclick = () => runLesson(app, lesson, onExit);
  res.querySelector('.home').onclick = onExit;
}
