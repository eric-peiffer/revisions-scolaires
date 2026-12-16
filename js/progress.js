// XP, levels, stars, badges and the review queue.
import { state, save, sfx, toast, confetti, dayKey, mascotSVG } from './core.js';
import { icon } from './icons.js';
import { mascotAt, mascotIndexAt } from './mascots.js';

export const xpForLevel = (n) => 50 * (n - 1) * n; // level 2 at 100 XP, 3 at 300, 4 at 600...

export function levelInfo() {
  let lvl = 1;
  while (state.xp >= xpForLevel(lvl + 1)) lvl++;
  const from = xpForLevel(lvl), to = xpForLevel(lvl + 1);
  return { lvl, from, to, pct: ((state.xp - from) / (to - from)) * 100 };
}

export function totalStars() {
  return [...lessonIds].reduce((sum, id) => sum + (state.stars[id] || 0), 0);
}

export function refreshTopbar() {
  const { lvl, pct } = levelInfo();
  document.getElementById('level-badge').textContent = `Niv. ${lvl}`;
  document.getElementById('xp-fill').style.width = pct + '%';
  document.getElementById('xp-text').textContent = `${state.xp} XP`;
  document.getElementById('star-count').innerHTML = `${icon('star')} ${totalStars()}<span class="sr-only"> étoiles</span>`;
  const fl = document.getElementById('streak');
  const n = liveStreak();
  fl.innerHTML = `${icon('flame')} ${n}<span class="sr-only"> jours de suite</span>`;
  fl.classList.toggle('cold', !(state.streak.last === dayKey()));
}

export function addXP(n) {
  const before = levelInfo().lvl;
  state.xp += n;
  const after = levelInfo().lvl;
  if (after > before) {
    sfx.badge();
    confetti(80);
    toast(`${icon('spark')} Niveau ${after} atteint !`);
  }
  checkBadges();
  save();
  refreshTopbar();
}

/** Record a completed ordinary lesson or review session, once per local date. */
export function recordRevisionDay(date = new Date()) {
  const day = dayKey(date);
  if (state.revisionDays.includes(day)) return;
  const count = state.revisionDays.push(day);
  save();
  const reward = mascotAt(mascotIndexAt(count));
  if (reward.days !== count) return;
  const portrait = reward.outfit ? mascotSVG('happy', state.mascotId, reward.id) : mascotSVG('happy', reward.id);
  toast(`<div class="mascot-reward">
    <span class="mascot-reward-art" aria-hidden="true">${portrait}</span>
    <span><strong>${count} jours de révision !</strong><br>
    ${reward.outfit ? 'Nouvelle tenue' : 'Nouveau personnage'} : <b>${reward.name}</b><br>
    Retrouve ta collection dans Profil.</span>
  </div>`, 5500);
}

export const BADGES = [
  { id: 'first', ico: 'flag', name: 'Premier pas', desc: 'Terminer une première partie' },
  { id: 'combo5', ico: 'flame', name: 'En feu', desc: 'Faire un combo de 5 bonnes réponses' },
  { id: 'combo10', ico: 'bolt', name: 'Inarrêtable', desc: 'Faire un combo de 10' },
  { id: 'star3', ico: 'star', name: 'Parfait', desc: 'Obtenir 3 étoiles à un niveau' },
  { id: 'chapter', ico: 'book', name: 'Chapitre bouclé', desc: 'Au moins 1 étoile à toutes les leçons d\'un chapitre' },
  { id: 'all', ico: 'trophy', name: 'Grand explorateur', desc: 'Au moins 1 étoile à toutes les leçons' },
  { id: 'streak3', ico: 'calendar', name: 'Régulier', desc: 'Réviser 3 jours de suite' },
  { id: 'streak7', ico: 'mountain', name: 'Volcan', desc: 'Réviser 7 jours de suite' },
  { id: 'exam10', ico: 'clipboard', name: 'Contrôle réussi', desc: 'Avoir au moins 10/20 au contrôle blanc' },
  { id: 'exam16', ico: 'medal', name: 'Très bien !', desc: 'Avoir au moins 16/20 au contrôle blanc' },
  { id: 'exam20', ico: 'trophy', name: 'Vingt sur vingt', desc: 'Avoir 20/20 au contrôle blanc' },
  { id: 'answers100', ico: 'target', name: 'Centenaire', desc: 'Répondre à 100 questions' },
  { id: 'answers500', ico: 'bolt', name: 'Marathonien', desc: 'Répondre à 500 questions' },
  { id: 'review10', ico: 'review', name: 'Rien ne m\'échappe', desc: 'Réussir 10 questions de révision' },
  { id: 'level5', ico: 'bulb', name: 'Sage hibou', desc: 'Atteindre le niveau 5' },
];

let chapterLessonIds = []; // array of arrays of lesson ids, one per chapter
let lessonIds = new Set();
export function registerChapters(lists, inventory) {
  chapterLessonIds = lists;
  lessonIds = new Set(lists.flat());
  const knownLessons = new Set(inventory.flat());
  state.review = state.review.filter((q) => !q.lessonId || knownLessons.has(q.lessonId));
}

/** Update the daily streak; call when a lesson is completed. */
export function touchStreak() {
  const today = dayKey();
  const st = state.streak;
  if (st.last === today) return false;
  const y = new Date(); y.setDate(y.getDate() - 1);
  st.count = st.last === dayKey(y) ? st.count + 1 : 1;
  st.last = today;
  save();
  return true;
}

/** Streak shown in the top bar: 0 if the last activity is older than yesterday. */
export function liveStreak() {
  const st = state.streak;
  if (!st.last) return 0;
  const y = new Date(); y.setDate(y.getDate() - 1);
  return st.last === dayKey() || st.last === dayKey(y) ? st.count : 0;
}

export function grantBadge(id) {
  if (state.badges.includes(id)) return;
  const b = BADGES.find((x) => x.id === id);
  if (!b) return;
  state.badges.push(id);
  save();
  sfx.badge();
  toast(`${icon(b.ico)} Badge gagné : <b>${b.name}</b>`, 3500);
}

export function checkBadges() {
  const s = state.stats;
  if (s.bestCombo >= 5) grantBadge('combo5');
  if (s.bestCombo >= 10) grantBadge('combo10');
  if ([...lessonIds].some((id) => state.stars[id] >= 3)) grantBadge('star3');
  const done = (ids) => ids.length && ids.every((id) => state.stars[id] > 0);
  if (chapterLessonIds.some(done)) grantBadge('chapter');
  if (chapterLessonIds.length && chapterLessonIds.every(done)) grantBadge('all');
  if (liveStreak() >= 3) grantBadge('streak3');
  if (liveStreak() >= 7) grantBadge('streak7');
  const best = Math.max(0, ...s.exams.map((e) => e.score));
  if (best >= 10) grantBadge('exam10');
  if (best >= 16) grantBadge('exam16');
  if (best >= 20) grantBadge('exam20');
  if (s.answered >= 100) grantBadge('answers100');
  if (s.answered >= 500) grantBadge('answers500');
  if (s.reviewDone >= 10) grantBadge('review10');
  if (levelInfo().lvl >= 5) grantBadge('level5');
}

/* ---------------- review queue ---------------- */
// Questions saved before there were multiple classes all came from 6e.
const reviewLevel = (q) => q.level || '6e';
export const reviewsForLevel = (level = state.level) => state.review.filter((q) => reviewLevel(q) === level);

const keyOf = (q) => {
  // Ignore decorative changes to prompts already present in a saved review queue.
  const prompt = String(q.prompt)
    .replace(/<svg class="icon"[^>]*><use href="#ico-[a-z-]+"\/><\/svg> /g, '')
    .replace('<div class="doc-title">📜 ', '<div class="doc-title">')
    .replace(/^📅 (?=À quelle date place-t-on)/, '');
  return `${reviewLevel(q)}|${q.topic}|${prompt}|${q.visual || ''}`;
};

export function addToReview(q) {
  if (!q || !q.prompt) return;
  const k = keyOf(q);
  state.review = state.review.filter((x) => keyOf(x) !== k);
  state.review.unshift({ ...q, addedAt: Date.now() });
  const sameLevel = reviewsForLevel(reviewLevel(q));
  if (sameLevel.length > 60) {
    const overflow = new Set(sameLevel.slice(60));
    state.review = state.review.filter((item) => !overflow.has(item));
  }
  save();
}

export function removeFromReview(q) {
  const k = keyOf(q);
  state.review = state.review.filter((x) => keyOf(x) !== k);
  save();
}
