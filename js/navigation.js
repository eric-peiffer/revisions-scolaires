// Browse the school year without entering a game.
import { chooseMascot, chooseOutfit, dayKey, mascotName, mascotSVG, save, sfx, state, resetProgress } from './core.js';
import { allLessons, levelById, subjectsOf } from './content/registry.js';
import { BADGES, levelInfo, liveStreak, reviewsForLevel, totalStars } from './progress.js';
import { icon, starsHTML } from './icons.js';
import { CLASSIC_OUTFIT, mascotAt, mascotIndexAt, mascotSilhouette, outfitAt, outfitById, outfitCountAt, unlockedCharacters } from './mascots.js';

const TABS = [
  ['/', 'Matières', 'book'],
  ['/review', 'Révisions', 'review'],
  ['/exam', 'Contrôle', 'clipboard'],
  ['/profil', 'Profil', 'user'],
];

export function updateTabs(section = '') {
  const bar = document.getElementById('tabbar');
  bar.hidden = !section;
  document.body.classList.toggle('has-tabs', !!section);
  if (!section) return;
  const reviewCount = reviewsForLevel().length;
  bar.innerHTML = TABS.map(([path, label, name]) =>
    `<a href="#${path}"${section === path ? ' aria-current="page"' : ''}>
      <span class="tab-icon">${icon(name)}${name === 'review' && reviewCount ? `<span class="tab-count">${reviewCount}</span>` : ''}</span>
      <span>${label}</span>
    </a>`).join('');
}

export const subjectURL = (subject) => `#/matiere/${subject.id}`;
export const chapterURL = (chapter) => `#/chapitre/${chapter.id}`;
const lessonURL = (lesson) => `#/lesson/${lesson.id}`;
const complete = (lesson) => state.stars[lesson.id] > 0;
const accent = (subject) => `style="--subject:${subject.colorDark};--subject-light:${subject.color}"`;

export function breadcrumbs(ancestors, current) {
  return `<nav class="crumbs" aria-label="Fil d’Ariane">
    <a class="back-link" href="${ancestors.at(-1)[1]}" aria-label="Retour : ${ancestors.at(-1)[0]}">${icon('back')}</a>
    <ol>${ancestors.map(([label, url]) => `<li><a href="${url}">${label}</a>${icon('chevron')}</li>`).join('')}
      <li aria-current="page">${current}</li>
    </ol>
  </nav>`;
}

export function pageTitle(label, title, detail = '') {
  return `<header class="page-title"><p class="eyebrow">${label}</p><h1>${title}</h1>${detail ? `<p class="muted">${detail}</p>` : ''}</header>`;
}

function progress(lessons) {
  const done = lessons.filter(complete).length;
  return `<span class="card-progress"><progress value="${done}" max="${lessons.length}" aria-label="Leçons réussies"></progress>
    <span>${done}/${lessons.length} leçons</span></span>`;
}

function resumeLesson(lessons) {
  const previous = lessons.find((l) => l.id === state.resume?.[state.level]);
  // A finished lesson advances within its own subject, wrapping to any earlier gaps.
  if (previous) {
    if (!complete(previous)) return previous;
    const sameSubject = (l) => l.chapter.subjectInfo.id === previous.chapter.subjectInfo.id;
    return lessons.slice(lessons.indexOf(previous) + 1).find((l) => sameSubject(l) && !complete(l))
      || lessons.find((l) => sameSubject(l) && !complete(l))
      || lessons.find((l) => !complete(l)) || previous;
  }
  // Old saves only know which lessons have stars. Prefer a chapter already started.
  return lessons.find((l) => !complete(l) && l.chapter.lessons.some(complete)) || lessons.find((l) => !complete(l));
}

export function home(app) {
  const level = levelById(state.level);
  const today = state.streak.last === dayKey();
  const lessons = allLessons(level.id);
  const next = resumeLesson(lessons);
  const started = Boolean(state.resume?.[level.id]) || lessons.some(complete);
  app.innerHTML = `
    <header class="welcome">
      <div><p class="eyebrow">Mon espace · ${level.name}</p><h1>À toi de jouer !</h1>
        <p>${today ? 'Bravo, tu as déjà révisé aujourd’hui.' : `Un petit pas chaque jour avec ${mascotName()}.`}</p></div>
      ${mascotSVG(today ? 'happy' : 'neutral')}
    </header>
    ${next ? `<a class="resume-card" href="${lessonURL(next)}">
      <span class="resume-icon">${icon('play')}</span>
      <span><strong>${started ? 'Continuer où j’en étais' : 'Ma première leçon'}</strong>
        <small>${next.chapter.subjectInfo.name} · ${next.title}</small></span>${icon('arrow')}
    </a>` : ''}
    <section aria-labelledby="subjects-title">
      <div class="section-title"><h2 id="subjects-title">Mes matières</h2><span class="level-chip">${level.name}</span></div>
      <ul class="subject-grid">${subjectsOf(level.id).map((subject) => `<li ${accent(subject)}>
        <a class="subject-card" href="${subjectURL(subject)}">
          <span class="card-icon">${icon(subject.icon)}</span>${icon('chevron')}
          <strong>${subject.name}</strong>${progress(subject.chapters.flatMap((c) => c.lessons))}
        </a></li>`).join('')}</ul>
    </section>`;
}

export function subjectPage(app, subject) {
  app.innerHTML = `
    ${breadcrumbs([['Matières', '#/']], subject.name)}
    <div ${accent(subject)}>
      ${pageTitle(subject.label || 'Parcours', `${icon(subject.icon)} ${subject.name}`, subject.detail || 'Choisis un chapitre pour voir ses leçons.')}
      <ul class="card-list">${subject.chapters.map((chapter) => `<li>
        <a class="list-card" href="${chapterURL(chapter)}">
          <span class="card-icon">${icon(chapter.icon || 'chapters')}</span>
          <span><small>${chapter.short || 'Chapitre'}</small><strong>${chapter.title.replace(/^Chapitre \d+ [–-] /, '')}</strong>
            ${progress(chapter.lessons)}</span>${icon('chevron')}
        </a></li>`).join('')}</ul>
    </div>`;
}

export function chapterPage(app, chapter) {
  const subject = chapter.subjectInfo;
  const next = chapter.lessons.find((l) => !complete(l));
  app.innerHTML = `
    ${breadcrumbs([['Matières', '#/'], [subject.name, subjectURL(subject)]], chapter.short || 'Chapitre')}
    <div ${accent(subject)}>
      ${pageTitle(subject.name, chapter.title, chapter.detail)}
      <div class="chapter-progress">${progress(chapter.lessons)}</div>
      <ol class="card-list lesson-path">${chapter.lessons.map((lesson, i) => `<li>
        <a class="list-card lesson-link${lesson.boss ? ' challenge' : ''}${lesson === next ? ' next-lesson' : ''}" href="${lessonURL(lesson)}">
          <span class="card-icon">${icon(lesson.icon)}</span>
          <span><small>${lesson.boss ? 'Défi final' : `Leçon ${i + 1}`}${lesson === next ? ' · À suivre' : ''}</small>
            <strong>${lesson.title}</strong>${starsHTML(state.stars[lesson.id] || 0)}</span>
          ${icon('play')}
        </a></li>`).join('')}</ol>
    </div>`;
}

function stat(label, value, name) {
  return `<div><dt>${icon(name)} ${label}</dt><dd>${value}</dd></div>`;
}

const OUTFITS_PER_PAGE = 6;

function mascotCard({ id, name, days }, group, portrait, selected) {
  const value = id ?? 'classic';
  return `<li><label class="mascot-option">
    <input type="radio" name="${group}" value="${value}" aria-label="${name}" aria-describedby="mascot-days-${value}"${selected ? ' checked' : ''}>
    <span class="mascot-portrait" aria-hidden="true">${portrait}</span>
    <strong>${name}</strong><small id="mascot-days-${value}">${days ? `${days} jours de révision` : group === 'outfit' ? 'Toujours disponible' : 'Mascotte de départ'}</small>
    <small class="mascot-active" aria-hidden="true">${icon('check')} ${group === 'outfit' ? 'Équipée' : 'Équipé'}</small>
  </label></li>`;
}

function renderMascotCollection(collection, days) {
  const characters = collection.querySelector('.mascot-characters');
  const outfits = collection.querySelector('.mascot-outfits');
  const preview = collection.querySelector('.mascot-preview');
  const previous = collection.querySelector('[data-mascot-page="-1"]');
  const next = collection.querySelector('[data-mascot-page="1"]');
  const count = outfitCountAt(days);
  const lastPage = Math.max(0, Math.ceil(count / OUTFITS_PER_PAGE) - 1);
  const equipped = outfitById(state.outfitId);
  let page = equipped ? Math.floor((outfitCountAt(equipped.days) - 1) / OUTFITS_PER_PAGE) : 0;

  function showPreview() {
    const outfit = outfitById(state.outfitId) || CLASSIC_OUTFIT;
    preview.querySelector('.mascot-portrait').innerHTML = mascotSVG('neutral');
    preview.querySelector('strong').textContent = `${mascotName()} · ${outfit.name}`;
  }

  function outfitPortrait(id) {
    return mascotSVG('neutral', state.mascotId, id);
  }

  function showPage() {
    const first = page * OUTFITS_PER_PAGE;
    const unlocked = Array.from({ length: Math.min(OUTFITS_PER_PAGE, count - first) }, (_, i) => outfitAt(first + i));
    outfits.innerHTML = [CLASSIC_OUTFIT, ...unlocked].map((outfit) =>
      mascotCard(outfit, 'outfit', outfitPortrait(outfit.id), state.outfitId === outfit.id)).join('');
    previous.setAttribute('aria-disabled', page === 0);
    next.setAttribute('aria-disabled', page === lastPage);
    collection.querySelector('.mascot-page-count').textContent = `Page ${page + 1} sur ${lastPage + 1}`;
  }

  collection.querySelector('.mascot-pages').hidden = lastPage === 0;
  for (const button of [previous, next]) {
    button.onclick = () => {
      if (button.getAttribute('aria-disabled') === 'true') return;
      page += Number(button.dataset.mascotPage);
      showPage();
    };
  }
  characters.innerHTML = unlockedCharacters(days).map((character) =>
    mascotCard(character, 'mascot', mascotSVG('neutral', character.id), state.mascotId === character.id)).join('');
  characters.onchange = ({ target }) => {
    if (!chooseMascot(target.value)) return;
    showPreview();
    for (const input of outfits.querySelectorAll('input')) {
      input.nextElementSibling.innerHTML = outfitPortrait(input.value === 'classic' ? null : input.value);
    }
  };
  outfits.onchange = ({ target }) => {
    if (chooseOutfit(target.value === 'classic' ? null : target.value)) showPreview();
  };
  showPreview();
  showPage();
}

export function profile(app) {
  const { lvl } = levelInfo();
  const { correct, answered, bestCombo } = state.stats;
  const days = state.revisionDays.length;
  const lastUnlocked = mascotIndexAt(days);
  const next = mascotAt(lastUnlocked + 1);
  app.innerHTML = `${pageTitle('Mes réussites', 'Mon profil', 'Retrouve tes progrès et personnalise ton espace.')}
    <dl class="profile-stats">
      ${stat('Niveau', lvl, 'flag')}${stat('XP', state.xp, 'bolt')}
      ${stat('Étoiles', totalStars(), 'star')}${stat('Jours de suite', liveStreak(), 'flame')}
      ${stat('Réponses justes', `${correct}/${answered}`, 'check')}${stat('Meilleur combo', bestCombo, 'target')}
    </dl>
    <section class="mascot-collection" aria-labelledby="mascot-heading">
      <h2 id="mascot-heading">Mes mascottes</h2>
      <p class="muted">Choisis un personnage et une tenue. Chaque tenue débloquée va à tous tes personnages.</p>
      <div class="mascot-preview">
        <span class="mascot-portrait" aria-hidden="true"></span>
        <div><small>Aperçu de ta mascotte</small><br><strong aria-live="polite"></strong></div>
      </div>
      <div class="mascot-locked">
        <span class="mascot-portrait" aria-hidden="true">${mascotSilhouette(next)}</span>
        <div><h3 id="mascot-next">${next.outfit ? 'Prochaine tenue' : 'Prochain personnage'} · À débloquer</h3>
          <p id="mascot-days-next">${days} sur ${next.days} jours de révision cumulés</p>
          <progress value="${days}" max="${next.days}" aria-labelledby="mascot-next" aria-describedby="mascot-days-next"></progress>
        </div>
      </div>
      <p class="muted">Chaque journée compte une fois quand tu termines une leçon ordinaire ou une séance de Révisions. Les jours n’ont pas besoin de se suivre.</p>
      <fieldset>
        <legend>Personnages</legend>
        <ul class="mascot-grid mascot-characters"></ul>
      </fieldset>
      <fieldset>
        <legend>Tenues</legend>
        <ul class="mascot-grid mascot-outfits"></ul>
        <div class="mascot-pages">
          <button type="button" class="btn secondary" data-mascot-page="-1" aria-label="Page de tenues précédente">${icon('back')}</button>
          <span class="mascot-page-count" aria-live="polite"></span>
          <button type="button" class="btn secondary" data-mascot-page="1" aria-label="Page de tenues suivante">${icon('arrow')}</button>
        </div>
      </fieldset>
    </section>
    <ul class="card-list">
      <li><a class="list-card" href="#/badges"><span class="card-icon">${icon('medal')}</span>
        <span><strong>Mes badges</strong><small>${state.badges.length}/${BADGES.length} obtenus</small></span>${icon('chevron')}</a></li>
      <li><a class="list-card" href="#/reglages"><span class="card-icon">${icon('settings')}</span>
        <span><strong>Réglages</strong><small>Apparence, son et classe</small></span>${icon('chevron')}</a></li>
    </ul>`;
  renderMascotCollection(app.querySelector('.mascot-collection'), days);
}

export function badges(app) {
  const unlocked = BADGES.filter((badge) => state.badges.includes(badge.id));
  const locked = BADGES.filter((badge) => !state.badges.includes(badge.id));
  const group = (title, items, owned) => `<section class="badge-group"><h2>${title}</h2>
    ${items.length ? `<ul class="badge-grid">${items.map((badge) => `<li class="achievement${owned ? '' : ' locked'}">
      <span class="card-icon">${icon(badge.ico)}</span><strong>${badge.name}</strong><small>${badge.desc}</small>
    </li>`).join('')}</ul>` : '<p class="muted">Ton premier badge t’attend au bout d’une leçon.</p>'}</section>`;
  app.innerHTML = `${breadcrumbs([['Profil', '#/profil']], 'Badges')}
    ${pageTitle('Collection', 'Mes badges', `${unlocked.length} sur ${BADGES.length} obtenus`)}
    ${group('Obtenus', unlocked, true)}${locked.length ? group('À débloquer', locked, false) : ''}`;
}

const THEMES = { auto: 'Auto', light: 'Clair', dark: 'Sombre' };
const activeTheme = () => Object.hasOwn(THEMES, state.theme) ? state.theme : 'auto';

export function applyTheme() {
  const theme = activeTheme();
  if (theme === 'auto') delete document.documentElement.dataset.theme;
  else document.documentElement.dataset.theme = theme;
}

export function settings(app) {
  const level = levelById(state.level);
  app.innerHTML = `${breadcrumbs([['Profil', '#/profil']], 'Réglages')}
    ${pageTitle('Mon espace', 'Réglages')}
    <div class="panel settings-panel">
      <fieldset><legend>Apparence</legend>
        <p class="muted" id="theme-help">En mode Auto, l’application suit le thème de ton appareil.</p>
        <div class="theme-options">${Object.entries(THEMES).map(([value, name]) => `<label>
          <input type="radio" name="theme" value="${value}" aria-describedby="theme-help"${activeTheme() === value ? ' checked' : ''}>
          <span>${name}</span></label>`).join('')}</div>
      </fieldset>
      <div class="setting-row"><label for="sound-setting">${icon('sound')} Sons du jeu</label>
        <input id="sound-setting" type="checkbox"${state.muted ? '' : ' checked'}></div>
      <a class="list-card" href="#/niveau"><span class="card-icon">${icon('school')}</span>
        <span><strong>Changer de classe</strong><small>Classe actuelle : ${level.name}</small></span>${icon('chevron')}</a>
    </div>
    <button class="btn secondary reset">${icon('review')} Remettre à zéro mes résultats</button>`;
  app.querySelector('.theme-options').onchange = ({ target }) => {
    state.theme = target.value;
    applyTheme();
    save();
  };
  app.querySelector('#sound-setting').onchange = ({ target }) => {
    state.muted = !target.checked;
    save();
    sfx.click();
  };
  app.querySelector('.reset').onclick = () => {
    if (confirm('Effacer tes résultats (XP, étoiles, badges, révisions) ? Tes jours cumulés et tes mascottes seront gardés.')) resetProgress();
  };
}
