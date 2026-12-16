// XP, levels, stars, badges and the review queue.
import { state, save, sfx, toast, confetti, dayKey } from './core.js';

export const xpForLevel = (n) => 50 * (n - 1) * n; // level 2 at 100 XP, 3 at 300, 4 at 600...

export function levelInfo() {
  let lvl = 1;
  while (state.xp >= xpForLevel(lvl + 1)) lvl++;
  const from = xpForLevel(lvl), to = xpForLevel(lvl + 1);
  return { lvl, from, to, pct: ((state.xp - from) / (to - from)) * 100 };
}

export function totalStars() {
  return Object.values(state.stars).reduce((a, b) => a + b, 0);
}

export function refreshTopbar() {
  const { lvl, pct } = levelInfo();
  document.getElementById('level-badge').textContent = `Niv. ${lvl}`;
  document.getElementById('xp-fill').style.width = pct + '%';
  document.getElementById('xp-text').textContent = `${state.xp} XP`;
  document.getElementById('star-count').textContent = `⭐ ${totalStars()}`;
  const fl = document.getElementById('streak');
  const n = liveStreak();
  fl.textContent = `🔥 ${n}`;
  fl.classList.toggle('cold', !(state.streak.last === dayKey()));
  document.getElementById('mute-btn').textContent = state.muted ? '🔇' : '🔊';
  const vib = document.getElementById('vib-btn');
  if (vib) {
    vib.textContent = state.haptics ? '📳' : '📴';
    vib.setAttribute('aria-pressed', String(state.haptics));
    vib.title = `Vibrations : ${state.haptics ? 'activées' : 'désactivées'}`;
    vib.setAttribute('aria-label', vib.title);
  }
}

export function addXP(n) {
  const before = levelInfo().lvl;
  state.xp += n;
  const after = levelInfo().lvl;
  if (after > before) {
    sfx.badge();
    confetti(80);
    toast(`🎉 Niveau ${after} atteint !`);
  }
  checkBadges();
  save();
  refreshTopbar();
}

export const BADGES = [
  { id: 'first', ico: '🐣', name: 'Premier pas', desc: 'Terminer une première partie' },
  { id: 'combo5', ico: '🔥', name: 'En feu', desc: 'Faire un combo de 5 bonnes réponses' },
  { id: 'combo10', ico: '☄️', name: 'Inarrêtable', desc: 'Faire un combo de 10' },
  { id: 'star3', ico: '🌟', name: 'Parfait', desc: 'Obtenir 3 étoiles à un niveau' },
  { id: 'chapter', ico: '📗', name: 'Chapitre bouclé', desc: 'Au moins 1 étoile à toutes les leçons d\'un chapitre' },
  { id: 'all', ico: '🏆', name: 'Grand explorateur', desc: 'Au moins 1 étoile à toutes les leçons' },
  { id: 'streak3', ico: '🔥', name: 'Régulier', desc: 'Réviser 3 jours de suite' },
  { id: 'streak7', ico: '🌋', name: 'Volcan', desc: 'Réviser 7 jours de suite' },
  { id: 'exam10', ico: '📝', name: 'Contrôle réussi', desc: 'Avoir au moins 10/20 au contrôle blanc' },
  { id: 'exam16', ico: '🏅', name: 'Très bien !', desc: 'Avoir au moins 16/20 au contrôle blanc' },
  { id: 'exam20', ico: '👑', name: 'Vingt sur vingt', desc: 'Avoir 20/20 au contrôle blanc' },
  { id: 'answers100', ico: '💯', name: 'Centenaire', desc: 'Répondre à 100 questions' },
  { id: 'answers500', ico: '🚀', name: 'Marathonien', desc: 'Répondre à 500 questions' },
  { id: 'review10', ico: '🔁', name: 'Rien ne m\'échappe', desc: 'Réussir 10 questions de révision' },
  { id: 'level5', ico: '🦉', name: 'Sage hibou', desc: 'Atteindre le niveau 5' },
];

let chapterLessonIds = []; // array of arrays of lesson ids, one per chapter
export function registerChapters(lists) { chapterLessonIds = lists; }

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
  toast(`${b.ico} Badge gagné : <b>${b.name}</b>`, 3500);
}

export function checkBadges() {
  const s = state.stats;
  if (s.bestCombo >= 5) grantBadge('combo5');
  if (s.bestCombo >= 10) grantBadge('combo10');
  if (Object.values(state.stars).some((v) => v >= 3)) grantBadge('star3');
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
const keyOf = (q) => q.topic + '|' + q.prompt;

export function addToReview(q) {
  if (!q || !q.prompt) return;
  const k = keyOf(q);
  state.review = state.review.filter((x) => keyOf(x) !== k);
  state.review.unshift({ ...q, addedAt: Date.now() });
  if (state.review.length > 60) state.review.length = 60;
  save();
}

export function removeFromReview(q) {
  const k = keyOf(q);
  state.review = state.review.filter((x) => keyOf(x) !== k);
  save();
}
