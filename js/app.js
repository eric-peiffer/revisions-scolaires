// App shell: lesson path (home), lesson launch, mock test, review queue, badges.
import { state, save, sfx, el, mascotSVG, confetti, shuffle, mascotName, TEST_MODE } from './core.js';
import { STARTER_MASCOT } from './mascots.js';
import { refreshTopbar, registerChapters, checkBadges, addXP, removeFromReview, addToReview, reviewsForLevel, recordRevisionDay } from './progress.js';
import { dismissFeedback, runLesson, renderQ, showFeedback } from './runner.js';
import { ENGINES } from './engines/index.js';
import { LEVELS, CYCLES, levelById, hasContent, subjectsOf, allChapters, allLessons, findLesson, validateContent } from './content/registry.js';
import { initKeypad } from './keypad.js';
import { canPlayHapticPatterns, haptic, hapticsSupported, initHapticButtons } from './haptics.js';
import { hapticExperiments } from './haptic-experiments.js';
import { renderVoiceTest } from './voice-test.js';
import { registerPwa } from './pwa.js';
import { icon, iconSprite } from './icons.js';
import { stopSpeech } from './speech.js';
import { addReadButton } from './read-aloud.js';
import { applyTheme, badges, breadcrumbs, chapterPage, chapterURL, home, pageTitle, profile, settings, subjectPage, updateTabs } from './navigation.js';

const app = document.getElementById('app');

const go = (hash) => { if (location.hash === hash) route(); else location.hash = hash; };

/* ======================= level picker ======================= */
function levelPicker() {
  app.innerHTML = '';
  const first = !state.level;
  const box = el(`<div class="level-picker">
    ${first ? '' : breadcrumbs([['Profil', '#/profil'], ['Réglages', '#/reglages']], 'Classe')}
    ${pageTitle('Mon espace', first ? 'Choisis ta classe' : 'Changer de classe')}
    <div class="hero">${mascotSVG(first ? 'happy' : 'neutral')}<div class="bubble">${first
    ? `Bienvenue ! Je suis ${mascotName()}. <b>En quelle classe es-tu ?</b>`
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
    state.level = b.dataset.level;
    save();
    sfx.good(1);
    go('#/');
  }));
  app.appendChild(box);
}

/* ======================= review queue ======================= */
function reviewSetup() {
  updateTabs('/review');
  const count = reviewsForLevel().length;
  app.innerHTML = `${pageTitle('Entraînement', 'Révisions', 'Retrouve les questions que tu avais ratées.')}
    <div class="panel activity-panel">
      <div class="activity-intro">${mascotSVG(count ? 'think' : 'happy')}<div>
        <h2>${count ? `${count} question${count > 1 ? 's' : ''} à revoir` : 'Tu es à jour !'}</h2>
        <p>${count ? 'Joue une série de huit questions au maximum. Chaque question réussie quitte ta liste.'
    : 'Les questions que tu rates en leçon ou en contrôle blanc apparaissent ici.'}</p>
      </div></div>
      ${count ? `<button class="btn review-start">${icon('play')} Commencer la révision</button>`
    : '<a class="btn secondary" href="#/">Voir les matières</a>'}
    </div>`;
  const start = app.querySelector('.review-start');
  if (start) start.onclick = review;
}

async function review() {
  const batch = reviewsForLevel().slice(0, 8);
  if (!batch.length) return reviewSetup();
  const profile = levelById(state.level)?.profile;
  updateTabs();
  app.innerHTML = '';
  const head = el(`<div class="game-head"><button class="icon-btn quit" aria-label="Quitter la série">${icon('back')}</button><div class="progress"><div></div></div><span class="pill qn"></span></div>`);
  const stage = el('<div class="stage"></div>');
  const fb = el('<div></div>');
  app.append(head, el(`<div class="lesson-title"><h1 class="game-title">${icon('review')} Révisions</h1></div>`), stage, fb);
  window.scrollTo(0, 0);
  app.focus({ preventScroll: true });
  head.querySelector('.quit').onclick = () => go('#/review');
  let good = 0;
  for (let i = 0; i < batch.length; i++) {
    if (!stage.isConnected) return;
    head.querySelector('.qn').textContent = `${i + 1}/${batch.length}`;
    head.querySelector('.progress > div').style.width = (i / batch.length) * 100 + '%';
    const q = batch[i];
    const { ok } = await renderQ(stage, q, { readAloud: profile?.readAloud });
    if (!stage.isConnected) return;
    if (ok) {
      good++;
      removeFromReview(q);
      state.stats.reviewDone++;
      addXP(8);
      sfx.good(good);
    } else { if (!profile?.gentleFeedback) sfx.bad(); addToReview(q); }
    save();
    await showFeedback(fb, ok, ok ? `Question retirée de ta liste. ${q.explain || ''}` : q.explain, { profile });
  }
  if (!stage.isConnected) return;
  recordRevisionDay();
  checkBadges();
  if (good === batch.length) confetti(150);
  app.innerHTML = '';
  const count = reviewsForLevel().length;
  app.appendChild(el(`<div class="panel center"><h1>Révision terminée</h1><p style="font-size:1.3rem">${good} / ${batch.length} réussies</p>
    <p>${count ? `Questions en attente : <b>${count}</b>.` : 'Ta liste est vide !'}</p>
    <div class="row center">${count ? `<button class="btn again">${icon('review')} Nouvelle série</button>` : ''}
      <button class="btn secondary home">${icon('back')} Retour aux révisions</button></div></div>`));
  updateTabs('/review');
  const again = app.querySelector('.again');
  if (again) again.onclick = review;
  app.querySelector('.home').onclick = reviewSetup;
  app.focus({ preventScroll: true });
}

/* ======================= mock test (contrôle blanc) ======================= */
const examLessons = (chapter) => chapter.lessons.filter((l) => !l.boss && l.exam !== false && ENGINES[l.engine].sample);

function examSetup() {
  app.innerHTML = '';
  updateTabs('/exam');
  const chapters = allChapters(state.level).filter((c) => examLessons(c).length);
  const description = 'Jusqu’à 20 questions sans aide. Retrouve ta note sur 20 et la correction à la fin.';
  const thirdGrade = state.level === '3e';
  const box = el(`<div>
    ${pageTitle('Entraînement', 'Contrôle blanc', thirdGrade ? `${description} Ce contrôle de révision ne reproduit pas les épreuves du brevet.` : description)}
    <section class="panel exam-panel">
      <h2>${thirdGrade ? 'Matières et chapitres disponibles' : 'Matières et chapitres au programme'}</h2>
      <p>Coche une matière entière ou choisis ses chapitres.</p>
      <p class="muted exam-count" aria-live="polite"></p>
      <div class="row exam-actions"><button class="btn start">${icon('play')} Lancer le contrôle</button>
        <button class="btn secondary toggle-picks" type="button">Tout désélectionner</button></div>
      <div class="chapter-groups">${subjectsOf(state.level).map((subject) => {
    const group = chapters.filter((c) => c.subjectInfo === subject);
    if (!group.length) return '';
    const nameId = `exam-subject-${subject.id}`;
    const countId = `exam-count-${subject.id}`;
    return `<div class="chapter-group">
      <label class="pick subject-pick">
        <input type="checkbox" value="${subject.id}" aria-labelledby="${nameId}" aria-describedby="${countId}" checked>
        <span><span id="${nameId}">${icon(subject.icon)} ${subject.name}</span>
          <span class="group-count" id="${countId}"></span></span>
      </label>
      <details>
        <summary aria-describedby="${nameId}">Choisir les chapitres</summary>
        ${group.map((c) => `<label class="pick"><input class="chapter-pick" type="checkbox" value="${c.id}" checked><span>${c.title}</span></label>`).join('')}
      </details>
    </div>`;
  }).join('')}</div></section></div>`);
  app.appendChild(box);
  const start = box.querySelector('.start');
  const toggle = box.querySelector('.toggle-picks');
  const chapterPicks = box.querySelectorAll('.chapter-pick');
  const selectedChapters = () => box.querySelectorAll('.chapter-pick:checked');
  const updateSelection = () => {
    const count = selectedChapters().length;
    box.querySelector('.exam-count').textContent = count ? `${count} chapitre${count > 1 ? 's' : ''} sur ${chapters.length} sélectionné${count > 1 ? 's' : ''}.` : 'Sélectionne au moins un chapitre.';
    start.disabled = !count;
    toggle.textContent = count === chapters.length ? 'Tout désélectionner' : 'Tout sélectionner';
    box.querySelectorAll('.chapter-group').forEach((group) => {
      const subject = group.querySelector('.subject-pick input');
      const picked = group.querySelectorAll('.chapter-pick:checked').length;
      const total = group.querySelectorAll('.chapter-pick').length;
      subject.checked = picked === total;
      subject.indeterminate = picked > 0 && !subject.checked;
      group.querySelector('.group-count').textContent = `${picked}/${total} chapitre${total > 1 ? 's' : ''}${subject.indeterminate ? ' · Sélection partielle' : ''}`;
    });
  };
  box.onchange = ({ target }) => {
    if (target.matches('.subject-pick input')) {
      target.closest('.chapter-group').querySelectorAll('.chapter-pick').forEach((input) => { input.checked = target.checked; });
    }
    updateSelection();
  };
  toggle.onclick = () => {
    const select = selectedChapters().length !== chapters.length;
    chapterPicks.forEach((input) => { input.checked = select; });
    updateSelection();
  };
  updateSelection();
  start.onclick = () => {
    const ids = [...selectedChapters()].map((i) => i.value);
    if (!ids.length) return;
    exam(chapters.filter((c) => ids.includes(c.id)));
  };
}

export function buildExam(chapters, n = 20) {
  const lessons = shuffle(chapters.flatMap((c) => examLessons(c).map((lesson) => ({ lesson, subject: c.subjectInfo }))));
  if (!lessons.length) return [];
  // Give each selected subject a question when possible, then fill from the same shuffled pool.
  const pending = new Set(lessons.map(({ subject }) => subject));
  const first = [];
  const more = [];
  const seen = new Set();
  for (let guard = 0; guard < n * 20 && first.length < n && (pending.size || first.length + more.length < n); guard++) {
    const { lesson: l, subject } = lessons[guard % lessons.length];
    const q = ENGINES[l.engine].sample({ topic: l.topic, ...l.params });
    if (!q) continue;
    const key = `${q.prompt}|${q.visual || ''}`;
    if (seen.has(key)) continue;
    seen.add(key);
    const question = { ...q, topic: q.topic || l.topic, lessonId: l.id };
    if (pending.delete(subject)) first.push(question);
    else if (more.length < n - first.length) more.push(question);
  }
  return first.concat(more).slice(0, n);
}

async function exam(chapters) {
  const level = state.level;
  const profile = levelById(level)?.profile;
  const subjectByLesson = new Map(chapters.flatMap((c) => c.lessons.map((l) => [l.id, c.subjectInfo])));
  const subjectOrder = subjectsOf(level);
  const qs = buildExam(chapters).map((q) => ({ q, subject: subjectByLesson.get(q.lessonId) }))
    .sort((a, b) => subjectOrder.indexOf(a.subject) - subjectOrder.indexOf(b.subject));
  if (!qs.length) return;
  updateTabs();
  app.innerHTML = '';
  const head = el(`<div class="game-head"><button class="icon-btn quit" aria-label="Quitter le contrôle">${icon('back')}</button><div class="progress"><div></div></div><span class="pill qn">1/${qs.length}</span></div>`);
  const subjectLabel = el('<p class="exam-subject" role="status"></p>');
  const title = el(`<div class="lesson-title exam-title"><h1 class="game-title">${icon('clipboard')} Contrôle blanc</h1></div>`);
  title.appendChild(subjectLabel);
  const stage = el('<div class="stage"></div>');
  app.append(head, title, stage);
  app.focus({ preventScroll: true });
  head.querySelector('.quit').onclick = () => go('#/exam');
  const results = [];
  for (let i = 0; i < qs.length; i++) {
    const { q, subject } = qs[i];
    if (subjectLabel.textContent !== subject.name) subjectLabel.textContent = subject.name;
    head.querySelector('.qn').textContent = `${i + 1}/${qs.length}`;
    head.querySelector('.progress > div').style.width = (i / qs.length) * 100 + '%';
    window.scrollTo(0, 0);
    const r = await renderQ(stage, q, { reveal: false, readAloud: profile?.readAloud });
    if (!stage.isConnected) return;
    if (profile?.readAloud) stopSpeech();
    results.push({ q, ...r });
    sfx.click();
    await new Promise((res) => setTimeout(res, 350));
    if (!stage.isConnected) return;
  }
  const score = results.filter((r) => r.ok).length * (20 / qs.length);
  state.stats.exams.push({ date: Date.now(), score });
  results.filter((r) => !r.ok).forEach((r) => addToReview({ ...r.q, level }));
  addXP(Math.round(score * 5));
  save();
  checkBadges();
  refreshTopbar();
  const mention = score >= 18 ? 'Excellent !' : score >= 16 ? 'Très bien !' : score >= 14 ? 'Bien !' : score >= 10 ? 'Assez bien, continue !' : 'Il faut encore réviser, courage !';
  if (score >= 14) { sfx.win(); confetti(220); }
  const byTopic = {};
  results.filter((r) => !r.ok).forEach((r) => { byTopic[r.q.topic] = (byTopic[r.q.topic] || 0) + 1; });
  const topics = Object.entries(byTopic).sort((a, b) => b[1] - a[1]);
  const lessonFor = (topic) => allLessons(state.level).find((l) => l.topic === topic);
  app.innerHTML = '';
  const res = el(`<div>
    <div class="panel center">
      <h1>Résultat du contrôle blanc</h1>
      <div class="score20">${Math.round(score * 2) / 2 === score ? String(score).replace('.', ',') : score.toFixed(1).replace('.', ',')} / 20</div>
      <div style="font-size:1.3rem;font-weight:bold">${mention}</div>
      <div class="hero" style="justify-content:center;margin-top:.6rem">${mascotSVG(score >= 10 ? 'party' : 'sad')}<div class="bubble">${topics.length ? 'Les questions ratées ont été ajoutées à tes <a href="#/review">Révisions</a>.' : 'Aucune erreur, chapeau !'}</div></div>
    </div>
    ${topics.length ? `<div class="panel"><h2>${icon('pin')} Points à revoir</h2><ul class="revise-list">${topics.map(([t, n]) => {
      const l = lessonFor(t);
      return `<li><span><b>${t}</b><br><small class="muted">${n} erreur${n > 1 ? 's' : ''}</small></span>${l ? `<a class="btn small" href="#/lesson/${l.id}">S'entraîner ${icon('play')}</a>` : ''}</li>`;
    }).join('')}</ul></div>` : ''}
    <div class="panel"><h2>${icon('file')} Correction détaillée</h2>${results.map((r, i) => `<details class="corr ${r.ok ? 'ok' : 'bad'}"><summary>${icon(r.ok ? 'check' : 'close')} Question ${i + 1} — ${r.q.topic}<span class="sr-only">${r.ok ? ' (juste)' : ' (fausse)'}</span></summary>
      <div class="corr-body">${r.q.visual ? `<div class="center">${r.q.visual}</div>` : ''}<div>${r.q.prompt}</div>
      <div>Ta réponse : <b>${r.given}</b>${r.ok ? '' : ` · Bonne réponse : <b>${r.q.kind === 'mcq' ? r.q.choices[r.q.answer] : String(r.q.answer).replace('.', ',') + (r.q.unit ? ' ' + r.q.unit : '')}</b>`}</div>
       <div class="explain">${r.q.explain || ''}</div></div></details>`).join('')}</div>
    <div class="row center"><button class="btn again">${icon('review')} Nouveau contrôle</button><a class="btn secondary" href="#/">Matières</a></div>
  </div>`);
  app.appendChild(res);
  res.querySelectorAll('.corr .explain').forEach((explanation) =>
    addReadButton(explanation, profile?.readAloud, 'Lire l’explication'));
  res.querySelector('.again').onclick = examSetup;
  updateTabs('/exam');
  app.focus({ preventScroll: true });
}

/* ======================= router ======================= */
const inventory = allChapters().map((c) => c.lessons.map((l) => l.id));
function route() {
  dismissFeedback();
  stopSpeech();
  window.scrollTo(0, 0);
  const h = location.hash.replace(/^#\/?/, '');
  const [page, arg] = h.split('/');
  const lesson = page === 'lesson' ? findLesson(arg) : null;
  const subject = page === 'matiere' && subjectsOf(state.level).find((s) => s.id === arg);
  const chapter = page === 'chapitre' && allChapters(state.level).find((c) => c.id === arg);
  const activeLevel = lesson?.chapter.levelInfo || levelById(state.level);
  registerChapters(activeLevel?.subjects.flatMap((s) => s.chapters.map((c) => c.lessons.map((l) => l.id))) || [], inventory);
  refreshTopbar();
  document.body.classList.toggle('large-reading', Boolean(activeLevel?.profile?.largeText));
  document.body.classList.toggle('gentle-feedback', Boolean(activeLevel?.profile?.gentleFeedback));
  if (lesson) {
    const level = lesson.chapter.levelInfo.id;
    state.level = level;
    state.resume = { ...state.resume, [level]: lesson.id };
    save();
    updateTabs();
    runLesson(app, lesson, () => go(chapterURL(lesson.chapter)));
  } else if (page === 'haptique' && TEST_MODE) {
    updateTabs();
    hapticTest();
  } else if (page === 'voix' && TEST_MODE) {
    updateTabs();
    app.replaceChildren(renderVoiceTest());
  } else if (!hasContent(levelById(state.level))) {
    updateTabs();
    levelPicker();
  } else {
    switch (page) {
      case 'niveau': updateTabs('/profil'); levelPicker(); break;
      case 'profil': updateTabs('/profil'); profile(app); break;
      case 'reglages': updateTabs('/profil'); settings(app); break;
      case 'badges': updateTabs('/profil'); badges(app); break;
      case 'exam': examSetup(); break;
      case 'review': reviewSetup(); break;
      case 'loupio':
        if (TEST_MODE) { updateTabs(); loupioGallery(); break; }
        // Fall through outside the test profile.
      default:
        updateTabs('/');
        if (subject) subjectPage(app, subject);
        else if (chapter) chapterPage(app, chapter);
        else home(app);
    }
  }
}

/** Test mode only (?test=1#/haptique): compare the app buttons with a native switch. */
function hapticTest() {
  const standalone = window.matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  const timed = canPlayHapticPatterns();
  const nativeTick = !timed && hapticsSupported();
  const details = timed ? 'La durée et le rythme des vibrations varient selon le bouton.'
    : nativeTick ? 'Sur iPhone, le toucher est silencieux ; les trois autres boutons testent chacun le tic système. Plus bas, essaie les variantes à plusieurs tics.'
    : 'Ce navigateur ne signale pas de support des vibrations.';
  const patterns = [
    ['tap', 'Toucher'],
    ['good', 'Bonne réponse'],
    ['bad', 'Mauvaise réponse'],
    ['win', 'Fin de leçon / Défi gagné'],
  ];
  const patternButton = ([kind, name]) => `<button type="button" class="btn big" data-haptic-pattern="${kind}"${kind === 'tap' ? '' : ' data-haptic-touch'}>${name}</button>`;
  const panel = el(`<section class="panel haptic-test"><h1>Test des vibrations</h1>
    <p class="muted">Mode : ${standalone ? 'application installée' : 'navigateur'}.</p>
    <p><a href="#/voix">Tester les voix</a></p>
    <p>${details}</p>
    <div class="haptic-test-buttons">
      ${patterns.map(patternButton).join('')}
    </div>
    ${timed || nativeTick ? `<h2>Comparer</h2>
    <div class="row haptic-test-compare">
      ${timed ? patternButton(['compare', 'Bonne puis mauvaise réponse'])
        : [patternButton(['good', '1. Bonne réponse']), patternButton(['bad', '2. Mauvaise réponse'])].join('')}
    </div>` : ''}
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
  panel.appendChild(hapticExperiments());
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
      <div class="lg-live">${mascotSVG(m, STARTER_MASCOT.id)}</div>${T.map((t) => `<div class="lg-frozen" style="--t:${t}s">${mascotSVG(m, STARTER_MASCOT.id)}</div>`).join('')}</div>`).join('')}
  </div>`));
}

/* ======================= boot ======================= */
const problems = validateContent(ENGINES);
if (problems.length) console.error('Problèmes dans le contenu :', problems);
document.body.insertAdjacentHTML('afterbegin', iconSprite());
applyTheme();
document.addEventListener('click', (event) => {
  if (event.target.closest?.('a[href^="#/"]')) sfx.click();
});
initKeypad();
if (TEST_MODE) {
  document.body.classList.add('test-mode');
  document.body.appendChild(el('<div class="test-badge" role="status">MODE TEST</div>'));
  document.querySelector('link[rel="manifest"]').href = 'manifest.test.webmanifest';
  document.querySelector('meta[name="apple-mobile-web-app-title"]').content = 'Révisions test';
}
window.addEventListener('hashchange', () => { route(); app.focus({ preventScroll: true }); });
route();
initHapticButtons();
registerPwa();
// expose for automated tests
window.__rev6 = { state, ENGINES, allLessons, buildExam, LEVELS, validateContent: () => validateContent(ENGINES) };
