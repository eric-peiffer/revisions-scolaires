// App shell: lesson path (home), lesson launch, mock test, review queue, badges.
import { state, save, sfx, el, mascotSVG, confetti, shuffle, resetProgress, dayKey, MASCOT_NAME, TEST_MODE } from './core.js';
import { refreshTopbar, registerChapters, BADGES, checkBadges, addXP, removeFromReview, addToReview, liveStreak, levelInfo } from './progress.js';
import { runLesson, renderQ, showFeedback } from './runner.js';
import { ENGINES } from './engines/index.js';
import { LEVELS, CYCLES, levelById, hasContent, subjectsOf, allChapters, allLessons, findLesson, validateContent } from './content/registry.js';
import { initKeypad } from './keypad.js';
import { haptic, initHapticButtons } from './haptics.js';
import { registerPwa } from './pwa.js';

const app = document.getElementById('app');

const ENGINE_LABEL = {
  quiz: 'Quiz expliqué', shooter: 'Défi chrono 🎈', sort: 'Tri à glisser', order: 'Remettre dans l\'ordre', memory: 'Memory',
  'posed-mult': 'Opération posée', 'posed-div': 'Division posée', priorities: 'Calcul pas à pas', shifter: 'Glisse-nombre',
  catch: 'Attrape-cartes', tube: 'Labo des liquides', diagram: 'Schéma à légender', hunt: 'Chasse aux dangers', lab: 'Labo virtuel', mix: 'Défi mélangé',
};

const go = (hash) => { if (location.hash === hash) route(); else location.hash = hash; };

/* ======================= home: the lesson path ======================= */
function starsHTML(n) {
  return [1, 2, 3].map((i) => `<span class="${i <= n ? '' : 'off'}">⭐</span>`).join('');
}

function home() {
  document.body.classList.remove('has-cta');
  app.innerHTML = '';
  const streak = liveStreak();
  const playedToday = state.streak.last === dayKey();
  const greet = playedToday ? `Bravo, tu as déjà révisé aujourd'hui ! Série : ${streak} jour${streak > 1 ? 's' : ''} 🔥`
    : streak ? `Ta série est de ${streak} jour${streak > 1 ? 's' : ''} : termine une leçon aujourd'hui pour la garder !` : `Salut ! Je suis ${MASCOT_NAME}. Choisis une leçon sur le chemin, et c'est parti !`;
  const level = levelById(state.level);
  const chip = el(`<button class="level-chip" aria-label="Changer de classe (actuellement ${level.long})"><span class="lc-ico">🎒</span><span class="lc-name">${level.name}</span><span class="lc-change">Changer de classe</span></button>`);
  chip.onclick = () => { sfx.click(); go('#/niveau'); };
  app.appendChild(chip);
  app.appendChild(el(`<div class="hero">${mascotSVG(playedToday ? 'happy' : 'neutral')}<div class="bubble">${greet}</div></div>`));
  const actions = el(`<div class="quick-actions">
    <button class="qa review"><span class="qa-ico">🔁</span><span>Révisions</span><span class="qa-badge">${state.review.length}</span></button>
    <button class="qa exam"><span class="qa-ico">📝</span><span>Contrôle blanc</span></button>
    <button class="qa badges"><span class="qa-ico">🏅</span><span>Badges</span><span class="qa-badge">${state.badges.length}/${BADGES.length}</span></button>
  </div>`);
  actions.querySelector('.review').onclick = () => go('#/review');
  actions.querySelector('.exam').onclick = () => go('#/exam');
  actions.querySelector('.badges').onclick = () => go('#/badges');
  app.appendChild(actions);

  // subject tabs
  const SUBJECTS = subjectsOf(level.id);
  const current = SUBJECTS.some((s) => s.id === sessionStorage.getItem('subject')) ? sessionStorage.getItem('subject') : SUBJECTS[0].id;
  const tabs = el(`<div class="subject-tabs">${SUBJECTS.map((s) => `<button data-s="${s.id}" class="${s.id === current ? 'on' : ''}" style="--c:${s.color};--cd:${s.colorDark}">${s.icon} ${s.name}</button>`).join('')}</div>`);
  app.appendChild(tabs);
  tabs.querySelectorAll('button').forEach((b) => (b.onclick = () => { sfx.click(); sessionStorage.setItem('subject', b.dataset.s); home(); }));

  const subject = SUBJECTS.find((s) => s.id === current) || SUBJECTS[0];
  for (const ch of subject.chapters) {
    const unit = el(`<section class="unit" style="--c:${subject.color};--cd:${subject.colorDark}">
      <div class="unit-banner"><div><div class="unit-kicker">${subject.icon} ${subject.name} · ${ch.short || ''}</div><h2>${ch.title}</h2></div>
        <div class="unit-progress">${ch.lessons.filter((l) => state.stars[l.id] > 0).length}/${ch.lessons.length}</div></div>
      <div class="path"></div></section>`);
    const path = unit.querySelector('.path');
    const firstTodo = ch.lessons.find((l) => !(state.stars[l.id] > 0));
    ch.lessons.forEach((l, i) => {
      const s = state.stars[l.id] || 0;
      const offset = Math.round(Math.sin(i * 1.1) * 32); // zigzag
      const node = el(`<div class="node-wrap" style="--x:${offset}%">
        ${l === firstTodo ? '<div class="start-tip">C\'est parti !</div>' : ''}
        <button class="node ${s ? 'done' : ''} ${s === 3 ? 'perfect' : ''} ${l === firstTodo ? 'current' : ''} ${l.boss ? 'boss' : ''}" aria-label="${l.title}">
          <span class="node-ico">${l.icon}</span></button>
        <div class="node-stars stars">${starsHTML(s)}</div>
        <div class="node-name">${l.title}</div></div>`);
      node.querySelector('.node').onclick = () => openLessonCard(node, l, subject);
      path.appendChild(node);
    });
    app.appendChild(unit);
  }
  // thumb-reach shortcut to the next lesson of the selected subject
  const next = subject.chapters.flatMap((c) => c.lessons).find((l) => !(state.stars[l.id] > 0));
  if (next) {
    const cta = el(`<div class="home-cta"><button class="btn big ok"><span class="cta-ico">${next.icon}</span><span><small>Leçon suivante</small><br>${next.title}</span><span aria-hidden="true">▶</span></button></div>`);
    cta.querySelector('button').onclick = () => { sfx.click(); go(`#/lesson/${next.id}`); };
    app.appendChild(cta);
    document.body.classList.add('has-cta');
  }
  app.appendChild(el(`<div class="center" style="margin-top:2rem"><button class="btn secondary small reset">♻️ Remettre à zéro ma progression</button></div>`));
  app.querySelector('.reset').onclick = () => { if (confirm('Effacer toute la progression (XP, étoiles, badges, révisions) ?')) resetProgress(); };
}

/* ======================= level picker ======================= */
function levelPicker() {
  app.innerHTML = '';
  const first = !state.level;
  const box = el(`<div class="level-picker">
    <div class="hero">${mascotSVG(first ? 'happy' : 'neutral')}<div class="bubble">${first
    ? `Bienvenue ! Je suis ${MASCOT_NAME}. <b>En quelle classe es-tu ?</b>`
    : '<b>Change de classe</b> quand tu veux : tes étoiles et ton XP sont gardés.'}</div></div>
    ${CYCLES.map((cy) => `<section class="cycle"><h2>${cy}</h2><div class="level-grid">${LEVELS.filter((l) => l.cycle === cy).map((l) => {
      const on = hasContent(l);
      const n = l.subjects.filter((s) => s.chapters.length).length;
      return `<button class="level-tile ${on ? '' : 'soon'}" data-level="${l.id}" ${on ? '' : 'disabled'} aria-pressed="${state.level === l.id}"
        aria-label="${l.long}${on ? '' : ' (bientôt)'}"><span class="lt-name">${l.name}</span>
        <span class="lt-sub">${on ? `${n} matière${n > 1 ? 's' : ''}` : 'bientôt'}</span></button>`;
    }).join('')}</div></section>`).join('')}
  </div>`);
  box.querySelectorAll('.level-tile:not([disabled])').forEach((b) => (b.onclick = () => {
    if (state.level !== b.dataset.level) sessionStorage.removeItem('subject');
    state.level = b.dataset.level;
    save();
    sfx.good(1);
    go('#/');
  }));
  app.appendChild(box);
}

function openLessonCard(nodeWrap, lesson, subject) {
  sfx.click();
  closeLessonCard();
  const s = state.stars[lesson.id] || 0;
  const card = el(`<div class="lesson-card" style="--c:${subject.color};--cd:${subject.colorDark}">
    <div class="lc-title">${lesson.icon} ${lesson.title}</div>
    <div class="lc-sub">${ENGINE_LABEL[lesson.engine] || ''} · ${lesson.topic}</div>
    <div class="stars">${starsHTML(s)}</div>
    <button class="btn big start">${s ? 'Rejouer' : 'Commencer'} ▶</button></div>`);
  // phones: bottom sheet in thumb reach (outside the transformed path, which would trap position:fixed);
  // larger screens: popover under the node, its wrapper raised above the following nodes
  const sheet = window.matchMedia('(max-width: 600px)').matches;
  if (sheet) {
    card.classList.add('as-sheet');
    document.body.append(el('<div class="lesson-backdrop"></div>'), card);
  } else {
    nodeWrap.classList.add('open');
    nodeWrap.appendChild(card);
  }
  card.querySelector('.start').onclick = () => go(`#/lesson/${lesson.id}`);
  setTimeout(() => {
    // close on click (capture), not pointerdown: closing changes the page height, which would
    // otherwise move a tapped node away before its click and swallow it
    // The click forwarded by an iOS haptic label goes through a shared switch outside the card.
    onOutside = (e) => { if (!card.contains(e.target) && !e.target.closest?.('.haptic-switch')) closeLessonCard(); };
    document.addEventListener('click', onOutside, true);
  }, 0);
  if (!sheet) {
    // keep the whole card above the fixed "Leçon suivante" bar (extra room for the last nodes)
    document.body.classList.add('card-open');
    const cta = document.querySelector('.home-cta');
    const limit = (cta ? cta.getBoundingClientRect().top : window.innerHeight) - 12;
    // offsetTop/offsetHeight ignore the pop-in scale animation, unlike getBoundingClientRect
    const bottom = nodeWrap.getBoundingClientRect().top + card.offsetTop + card.offsetHeight + 8;
    if (bottom > limit) window.scrollBy({ top: bottom - limit, behavior: 'smooth' });
  }
}

let onOutside = null;
function closeLessonCard() {
  document.querySelectorAll('.lesson-card, .lesson-backdrop').forEach((c) => c.remove());
  document.querySelectorAll('.node-wrap.open').forEach((n) => n.classList.remove('open'));
  document.body.classList.remove('card-open');
  if (onOutside) document.removeEventListener('click', onOutside, true);
  onOutside = null;
}

/* ======================= review queue ======================= */
async function review() {
  app.innerHTML = '';
  if (!state.review.length) {
    app.appendChild(el(`<div class="panel center"><h1>🔁 Révisions</h1><div class="hero" style="justify-content:center">${mascotSVG('happy')}<div class="bubble">Aucune question à revoir pour l'instant ! Les questions que tu rates dans les leçons arrivent ici.</div></div>
      <button class="btn big">🗺️ Retour au parcours</button></div>`));
    app.querySelector('button').onclick = () => go('#/');
    return;
  }
  const batch = state.review.slice(0, 8);
  const head = el(`<div class="game-head"><button class="icon-btn quit" aria-label="Quitter">✖</button><div class="progress"><div></div></div><span class="pill">🔁 ${batch.length}</span></div>`);
  const stage = el('<div class="stage"></div>');
  const fb = el('<div></div>');
  app.append(head, el(`<div class="lesson-title"><span>🔁 Révisions : les questions que tu avais ratées</span></div>`), stage, fb);
  let quit = false;
  head.querySelector('.quit').onclick = () => { quit = true; go('#/'); };
  let good = 0;
  for (let i = 0; i < batch.length; i++) {
    if (quit) return;
    head.querySelector('.progress > div').style.width = (i / batch.length) * 100 + '%';
    const q = batch[i];
    const { ok } = await renderQ(stage, q);
    if (quit) return;
    if (ok) {
      good++;
      removeFromReview(q);
      state.stats.reviewDone++;
      addXP(8);
      sfx.good(good);
    } else { sfx.bad(); addToReview(q); }
    save();
    await showFeedback(fb, ok, ok ? `Question retirée de ta liste. ${q.explain || ''}` : q.explain, {});
  }
  checkBadges();
  if (good === batch.length) confetti(150);
  app.innerHTML = '';
  app.appendChild(el(`<div class="panel center"><h1>Révision terminée</h1><p style="font-size:1.3rem">${good} / ${batch.length} réussies</p>
    <p>Il reste <b>${state.review.length}</b> question${state.review.length > 1 ? 's' : ''} dans ta liste.</p>
    <div class="row center"><button class="btn big again">🔁 Continuer</button><button class="btn big secondary home">🗺️ Parcours</button></div></div>`));
  app.querySelector('.again').onclick = () => review();
  app.querySelector('.home').onclick = () => go('#/');
}

/* ======================= mock test (contrôle blanc) ======================= */
function examSetup() {
  app.innerHTML = '';
  const chapters = allChapters(state.level);
  const box = el(`<div class="panel">
    <h1>📝 Contrôle blanc</h1>
    <div class="hero">${mascotSVG('think')}<div class="bubble">20 questions mélangées, <b>sans aide pendant le contrôle</b>. À la fin : ta note sur 20, la correction expliquée et la liste des points à revoir.</div></div>
    <h3 style="margin-top:1rem">Chapitres à réviser :</h3>
    <div class="chapter-picks">${chapters.map((c) => `<label class="pick"><input type="checkbox" value="${c.id}" checked><span>${c.subjectInfo.icon} ${c.title}</span></label>`).join('')}</div>
    <div class="row center" style="margin-top:1rem"><button class="btn big start">C'est parti ! ✏️</button><button class="btn big secondary back">Retour</button></div>
  </div>`);
  app.appendChild(box);
  box.querySelector('.back').onclick = () => go('#/');
  box.querySelector('.start').onclick = () => {
    const ids = [...box.querySelectorAll('input:checked')].map((i) => i.value);
    if (!ids.length) return;
    exam(chapters.filter((c) => ids.includes(c.id)));
  };
}

export function buildExam(chapters, n = 20) {
  const lessons = shuffle(chapters.flatMap((c) => c.lessons.filter((l) => !l.boss && ENGINES[l.engine].sample)));
  const out = [];
  const seen = new Set();
  for (let guard = 0; out.length < n && guard < n * 20; guard++) {
    const l = lessons[guard % lessons.length];
    const q = ENGINES[l.engine].sample({ topic: l.topic, ...l.params });
    if (!q || seen.has(q.prompt)) continue;
    seen.add(q.prompt);
    out.push({ ...q, topic: q.topic || l.topic, lessonId: l.id });
  }
  return out;
}

async function exam(chapters) {
  const qs = buildExam(chapters);
  app.innerHTML = '';
  const head = el(`<div class="game-head"><button class="icon-btn quit" aria-label="Quitter">✖</button><div class="progress"><div></div></div><span class="pill qn">1/${qs.length}</span></div>`);
  const stage = el('<div class="stage"></div>');
  app.append(head, el(`<div class="lesson-title"><span>📝 Contrôle blanc</span></div>`), stage);
  let quit = false;
  head.querySelector('.quit').onclick = () => { quit = true; go('#/'); };
  const results = [];
  for (let i = 0; i < qs.length; i++) {
    head.querySelector('.qn').textContent = `${i + 1}/${qs.length}`;
    head.querySelector('.progress > div').style.width = (i / qs.length) * 100 + '%';
    const r = await renderQ(stage, qs[i], { reveal: false });
    if (quit) return;
    results.push({ q: qs[i], ...r });
    sfx.click();
    await new Promise((res) => setTimeout(res, 350));
  }
  const score = results.filter((r) => r.ok).length * (20 / qs.length);
  state.stats.exams.push({ date: Date.now(), score });
  results.filter((r) => !r.ok).forEach((r) => addToReview(r.q));
  addXP(Math.round(score * 5));
  save();
  checkBadges();
  refreshTopbar();
  const mention = score >= 18 ? 'Excellent ! 🏆' : score >= 16 ? 'Très bien ! 🌟' : score >= 14 ? 'Bien ! 👍' : score >= 10 ? 'Assez bien, continue ! 💪' : 'Il faut encore réviser, courage ! 📚';
  if (score >= 14) { sfx.win(); confetti(220); }
  const byTopic = {};
  results.filter((r) => !r.ok).forEach((r) => { byTopic[r.q.topic] = (byTopic[r.q.topic] || 0) + 1; });
  const topics = Object.entries(byTopic).sort((a, b) => b[1] - a[1]);
  const lessonFor = (topic) => allLessons().find((l) => l.topic === topic);
  app.innerHTML = '';
  const res = el(`<div>
    <div class="panel center">
      <h1>Résultat du contrôle blanc</h1>
      <div class="score20">${Math.round(score * 2) / 2 === score ? String(score).replace('.', ',') : score.toFixed(1).replace('.', ',')} / 20</div>
      <div style="font-size:1.3rem;font-weight:bold">${mention}</div>
      <div class="hero" style="justify-content:center;margin-top:.6rem">${mascotSVG(score >= 10 ? 'party' : 'sad')}<div class="bubble">${topics.length ? 'Les questions ratées ont été ajoutées à tes <b>Révisions 🔁</b>.' : 'Aucune erreur, chapeau !'}</div></div>
    </div>
    ${topics.length ? `<div class="panel"><h2>📌 Points à revoir</h2><ul class="revise-list">${topics.map(([t, n]) => {
      const l = lessonFor(t);
      return `<li><span><b>${t}</b><br><small class="muted">${n} erreur${n > 1 ? 's' : ''}</small></span>${l ? `<button class="btn small" data-l="${l.id}">S'entraîner ▶</button>` : ''}</li>`;
    }).join('')}</ul></div>` : ''}
    <div class="panel"><h2>🧾 Correction détaillée</h2>${results.map((r, i) => `<details class="corr ${r.ok ? 'ok' : 'bad'}"><summary>${r.ok ? '✅' : '❌'} Question ${i + 1} — ${r.q.topic}</summary>
      <div class="corr-body">${r.q.visual ? `<div class="center">${r.q.visual}</div>` : ''}<div>${r.q.prompt}</div>
      <div>Ta réponse : <b>${r.given}</b>${r.ok ? '' : ` · Bonne réponse : <b>${r.q.kind === 'mcq' ? r.q.choices[r.q.answer] : String(r.q.answer).replace('.', ',') + (r.q.unit ? ' ' + r.q.unit : '')}</b>`}</div>
      <div class="explain">${r.q.explain || ''}</div></div></details>`).join('')}</div>
    <div class="row center"><button class="btn big again">🔄 Nouveau contrôle</button><button class="btn big secondary home">🗺️ Parcours</button></div>
  </div>`);
  app.appendChild(res);
  res.querySelectorAll('[data-l]').forEach((b) => (b.onclick = () => go(`#/lesson/${b.dataset.l}`)));
  res.querySelector('.again').onclick = () => exam(chapters);
  res.querySelector('.home').onclick = () => go('#/');
}

/* ======================= badges ======================= */
function badges() {
  app.innerHTML = '';
  const { lvl } = levelInfo();
  const s = state.stats;
  app.appendChild(el(`<div class="panel"><h1>🏅 Mes badges</h1>
    <div class="stat-cards">
      <div class="stat-card xp"><div class="lbl">Niveau</div><div class="val">🦸 ${lvl}</div></div>
      <div class="stat-card acc"><div class="lbl">Réponses justes</div><div class="val">✔ ${s.correct}/${s.answered}</div></div>
      <div class="stat-card combo-c"><div class="lbl">Meilleur combo</div><div class="val">🔥 ${s.bestCombo}</div></div>
      <div class="stat-card time"><div class="lbl">Série</div><div class="val">📅 ${liveStreak()} j</div></div>
    </div>
    <div class="badge-grid" style="margin-top:1rem">${BADGES.map((b) => `<div class="badge ${state.badges.includes(b.id) ? '' : 'locked'}"><div class="b-ico">${b.ico}</div><div class="b-name">${b.name}</div><div class="b-desc">${b.desc}</div></div>`).join('')}</div>
    <div class="row center" style="margin-top:1rem"><button class="btn big">🗺️ Parcours</button></div></div>`));
  app.querySelector('.btn').onclick = () => go('#/');
}

/* ======================= router ======================= */
function route() {
  document.body.classList.remove('has-cta');
  closeLessonCard();
  window.scrollTo(0, 0);
  const h = location.hash.replace(/^#\/?/, '');
  const [page, arg] = h.split('/');
  if (page === 'lesson' && findLesson(arg)) {
    const l = findLesson(arg);
    sessionStorage.setItem('subject', l.chapter.subjectInfo.id);
    runLesson(app, l, () => go('#/'));
  } else if (page === 'haptique' && TEST_MODE) hapticTest();
  else if (page === 'niveau' || !hasContent(levelById(state.level))) levelPicker();
  else if (page === 'exam') examSetup();
  else if (page === 'review') review();
  else if (page === 'badges') badges();
  else if (page === 'loupio' && TEST_MODE) loupioGallery();
  else home();
}

/** Test mode only (?test=1#/haptique): compare the app buttons with a native switch. */
function hapticTest() {
  const standalone = window.matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  const patterns = [
    ['tap', 'Toucher'],
    ['good', 'Bonne réponse'],
    ['bad', 'Erreur'],
    ['win', 'Fin de leçon'],
  ];
  const panel = el(`<section class="panel haptic-test"><h1>Test des vibrations</h1>
    <p class="muted">Mode : ${standalone ? 'application installée' : 'navigateur'}.</p>
    <p>Sur iPhone, les quatre boutons donnent la même petite impulsion. Sur Android, les motifs peuvent différer.</p>
    <div class="haptic-test-buttons">
      ${patterns.map(([kind, name]) => `<button type="button" class="btn big" data-haptic-pattern="${kind}">${name}</button>`).join('')}
    </div>
    <p role="status">Touche un bouton pour essayer.</p>
    <label class="haptic-test-reference"><input type="checkbox" switch> Interrupteur natif (témoin iPhone)</label>
  </section>`);
  const status = panel.querySelector('[role="status"]');
  panel.querySelectorAll('button').forEach((button) => {
    button.onclick = () => {
      haptic(button.dataset.hapticPattern);
      status.textContent = `Bouton touché : ${button.textContent}. Seul ton téléphone permet de sentir l’impulsion.`;
    };
  });
  app.replaceChildren(panel);
}

/** Test mode only (?test=1#/loupio): every mood of the mascot, live, then frozen at a few moments
 * of its animation (crouch and hop, blink, head tilt…), to check the motion on screenshots. */
function loupioGallery() {
  const MOODS = [['neutral', 'calme'], ['happy', 'content'], ['think', 'curieux'], ['sad', 'triste'], ['party', 'fête : accroupi puis petit saut'], ['howl', 'leçon réussie : hurlement'], ['sleep', 'couché, enroulé']];
  const T = [0.2, 1.64, 1.9, 5.33, 6.75];
  app.innerHTML = '';
  app.appendChild(el(`<div class="panel loupio-gallery"><h1>Loupio</h1>
    <p class="muted">À gauche : animé. Puis figé à ${T.map((t) => `${t} s`).join(', ')}.</p>
    ${MOODS.map(([m, label]) => `<div class="lg-row"><div class="lg-name"><b>${m}</b><br><small>${label}</small></div>
      <div class="lg-live">${mascotSVG(m)}</div>${T.map((t) => `<div class="lg-frozen" style="--t:${t}s">${mascotSVG(m)}</div>`).join('')}</div>`).join('')}
  </div>`));
}

/* ======================= boot ======================= */
const problems = validateContent(ENGINES);
if (problems.length) console.error('Problèmes dans le contenu :', problems);
registerChapters(allChapters().map((c) => c.lessons.map((l) => l.id)));
document.getElementById('home-btn').onclick = () => { sfx.click(); go('#/'); };
document.getElementById('mute-btn').onclick = () => { state.muted = !state.muted; save(); refreshTopbar(); sfx.click(); };
initKeypad();
if (TEST_MODE) {
  document.body.classList.add('test-mode');
  document.body.appendChild(el('<div class="test-badge" role="status">MODE TEST</div>'));
  document.querySelector('link[rel="manifest"]').href = 'manifest.test.webmanifest';
  document.querySelector('meta[name="apple-mobile-web-app-title"]').content = 'Révisions test';
}
refreshTopbar();
window.addEventListener('hashchange', route);
route();
initHapticButtons();
registerPwa();
// expose for automated tests
window.__rev6 = { state, ENGINES, allLessons, buildExam, LEVELS, validateContent: () => validateContent(ENGINES) };
