// Content registry: niveaux (school years) → matières (subjects) → chapitres → leçons.
// Each level with content has a folder js/content/<level>/ whose index.js exports its subjects.
// To add a level or a subject, see docs/AJOUTER-UN-CHAPITRE.md. No engine code to change.
import sixieme from './6e/index.js';
import cinquieme from './5e/index.js';
import troisieme from './3e/index.js';
import ce1 from './ce1/index.js';
import ce2 from './ce2/index.js';
import { hasIcon } from '../icons.js';

/**
 * Every school year from CP to Terminale, in order. `subjects: []` = no content yet: the level
 * is shown as « bientôt » in the picker. Lesson ids must stay unique across ALL levels
 * (progress is stored per lesson id).
 */
export const LEVELS = [
  { id: 'cp', name: 'CP', long: 'Cours préparatoire', cycle: 'Primaire', subjects: [] },
  { id: 'ce1', name: 'CE1', long: 'Cours élémentaire 1', cycle: 'Primaire', subjects: ce1,
    profile: { largeText: true, readAloud: 'fr-FR', untimed: true, gentleFeedback: true } },
  { id: 'ce2', name: 'CE2', long: 'Cours élémentaire 2', cycle: 'Primaire', subjects: ce2,
    profile: { largeText: true, readAloud: 'fr-FR', untimed: true, gentleFeedback: true } },
  { id: 'cm1', name: 'CM1', long: 'Cours moyen 1', cycle: 'Primaire', subjects: [] },
  { id: 'cm2', name: 'CM2', long: 'Cours moyen 2', cycle: 'Primaire', subjects: [] },
  { id: '6e', name: '6e', long: 'Sixième', cycle: 'Collège', subjects: sixieme },
  { id: '5e', name: '5e', long: 'Cinquième', cycle: 'Collège', subjects: cinquieme },
  { id: '4e', name: '4e', long: 'Quatrième', cycle: 'Collège', subjects: [] },
  { id: '3e', name: '3e', long: 'Troisième', cycle: 'Collège', subjects: troisieme },
  { id: '2de', name: '2de', long: 'Seconde', cycle: 'Lycée', subjects: [] },
  { id: '1re', name: '1re', long: 'Première', cycle: 'Lycée', subjects: [] },
  { id: 'tle', name: 'Tle', long: 'Terminale', cycle: 'Lycée', subjects: [] },
];

/* ---------- lookups (do not edit) ---------- */
export const CYCLES = [...new Set(LEVELS.map((l) => l.cycle))];
export const levelById = (id) => LEVELS.find((l) => l.id === id);
export const hasContent = (level) => !!level && level.subjects.some((s) => s.chapters.length);
export const activeLevels = () => LEVELS.filter(hasContent);
/** Subjects of a level (empty list for an unknown or empty level). */
export const subjectsOf = (levelId) => levelById(levelId)?.subjects || [];
/** Chapters of one level, or of every level when levelId is omitted. */
export const allChapters = (levelId) => LEVELS.filter((lv) => !levelId || lv.id === levelId)
  .flatMap((lv) => lv.subjects.flatMap((s) => s.chapters.map((c) => ({ ...c, subjectInfo: s, levelInfo: lv }))));
export const allLessons = (levelId) => allChapters(levelId).flatMap((c) => c.lessons.map((l) => ({ ...l, chapter: c })));
export const findLesson = (id) => allLessons().find((l) => l.id === id);

/** Sanity checks run at start-up: unique ids, known engines. Returns a list of problems. */
export function validateContent(engines) {
  const problems = [];
  const levelIds = new Set();
  for (const lv of LEVELS) {
    if (!lv.id || !lv.name || !lv.cycle || !Array.isArray(lv.subjects)) problems.push(`Niveau invalide : ${lv.id || '?'}`);
    if (levelIds.has(lv.id)) problems.push(`Niveau en double : ${lv.id}`);
    levelIds.add(lv.id);
    const subjectIds = new Set();
    for (const s of lv.subjects || []) {
      if (!s.id || !s.name || !Array.isArray(s.chapters)) problems.push(`Matière invalide dans ${lv.id} : ${s.id || '?'}`);
      if (subjectIds.has(s.id)) problems.push(`Matière en double dans ${lv.id} : ${s.id}`);
      if (!hasIcon(s.icon)) problems.push(`Icône inconnue dans la matière ${s.id} : ${s.icon}`);
      subjectIds.add(s.id);
    }
  }
  const ids = new Set();
  for (const c of allChapters()) {
    if (!c.id || !c.title || !Array.isArray(c.lessons)) problems.push(`Chapitre invalide : ${c.id || '?'}`);
    if (ids.has(c.id)) problems.push(`Identifiant en double : ${c.id}`);
    if (c.icon && !hasIcon(c.icon)) problems.push(`Icône inconnue dans le chapitre ${c.id} : ${c.icon}`);
    ids.add(c.id);
    for (const l of c.lessons || []) {
      if (ids.has(l.id)) problems.push(`Identifiant en double : ${l.id}`);
      ids.add(l.id);
      if (!engines[l.engine]) problems.push(`Moteur inconnu « ${l.engine} » dans la leçon ${l.id}`);
      if (!hasIcon(l.icon)) problems.push(`Icône inconnue dans la leçon ${l.id} : ${l.icon}`);
      if (l.engine === 'mix') (l.params.parts || []).forEach((p) => { if (!engines[p.engine]) problems.push(`Moteur inconnu « ${p.engine} » dans ${l.id}`); });
    }
  }
  return problems;
}
