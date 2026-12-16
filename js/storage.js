// Storage keys and the one-way migration from the former single-level app ("Révisions 6e").
// No side effects on import: core.js calls migrateStorage() once at start-up, tests call it on a fake storage.

export const KEYS = {
  real: 'revisions-scolaires.v1',
  test: 'revisions-scolaires.test.v1',
};
/** Keys of the former app, per namespace. The test namespace only ever migrates test data. */
export const LEGACY_KEYS = {
  real: ['revisions6e.v1'],
  test: ['revisions6e.test.v1'],
};
/** Level of all the content that existed before levels were introduced. */
export const LEGACY_LEVEL = '6e';

const isRetiredTechnology = (id) => typeof id === 'string' && id.startsWith('6e-tech-');
// Lesson reviews saved before the removal have a topic but no lesson id.
const retiredTechnologyTopics = new Set([
  'Besoins et fonctions',
  'Fonctionnement des objets',
  'Évolution et impacts des objets',
  'Objets techniques et société',
  'Conception et contraintes',
  'Réalisation et essais',
  'Validation et communication',
  'De l’idée au prototype',
  'Périphériques et stockage',
  'Systèmes numériques et réseaux',
  'Programmation des objets',
  'Numérique et programmation',
]);

/** Strip retired references from loaded progress; keep earned XP, badges and historical stats. */
export function removeRetiredTechnology(progress) {
  for (const key of ['stars', 'plays', 'resume']) {
    const entries = Object.entries(progress[key] || {});
    progress[key] = Object.fromEntries(entries.filter(([id, value]) =>
      !isRetiredTechnology(key === 'resume' ? value : id)));
  }
  const review = Array.isArray(progress.review) ? progress.review : [];
  progress.review = review.filter((q) =>
    q && (q.lessonId ? !isRetiredTechnology(q.lessonId) : !retiredTechnologyTopics.has(q.topic)));
  return progress;
}

/** Retire only old question snapshots whose calculation no longer belongs to the 6e lesson. */
export function removeOutdatedMathReviews(review) {
  return review.filter((q) => {
    if (q.level && q.level !== LEGACY_LEVEL) return true;
    const text = String(q.prompt).replace(/<[^>]*>/g, '');
    const decimalRank = q.topic === 'Fractions décimales et écriture décimale' || q.lessonId === 'm1-fracdec';
    if (decimalRank && /dix-millième/i.test(text)) return false;
    if (/^Arrondi .* de \d+,\d{4}\b/.test(text)) return false;
    if (q.topic !== 'Priorités opératoires' && q.lessonId !== 'm6-prio') return true;
    const expr = text.match(/^Calcule(?: en respectant les priorités)? :\s*(.+)$/)?.[1];
    if (!expr) return true;
    return !expr.includes('÷') && (expr.match(/[+−×]/g) || []).length <= 2 && /[×(]/.test(expr);
  });
}

/**
 * Copy the progress of the former app into the new key, once.
 * - Never overwrites an existing new key, never deletes the old key (kept as a backup).
 * - Progress is stored per lesson id, which did not change: stars, XP, badges, review queue
 *   and stats carry over as they are; `level` is set to 6e (the only level that existed).
 * - Real and test namespaces are separate: test mode never reads nor writes a real key.
 * Returns { key, migratedFrom } (migratedFrom = null when nothing was migrated).
 */
export function migrateStorage(storage, testMode) {
  const ns = testMode ? 'test' : 'real';
  const key = KEYS[ns];
  try {
    if (storage.getItem(key) != null) return { key, migratedFrom: null };
    for (const old of LEGACY_KEYS[ns]) {
      const raw = storage.getItem(old);
      if (raw == null) continue;
      let data;
      try { data = JSON.parse(raw); } catch { continue; } // unreadable: leave it alone
      if (!data || typeof data !== 'object') continue;
      const migrated = { ...data, level: data.level || LEGACY_LEVEL, migratedFrom: old };
      storage.setItem(key, JSON.stringify(migrated));
      return { key, migratedFrom: old };
    }
  } catch { /* storage disabled */ }
  return { key, migratedFrom: null };
}
