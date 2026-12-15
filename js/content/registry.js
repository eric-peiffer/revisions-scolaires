// Content registry: subjects → chapters → lessons.
// To add a chapter: create js/content/<subject>/<chapter>.js (see docs/AJOUTER-UN-CHAPITRE.md),
// import it below and add it to the `chapters` list of its subject. No engine code to change.
import mathsCh6 from './maths/ch6.js';
import pcCh2 from './physique-chimie/ch2.js';
import pcCh3 from './physique-chimie/ch3.js';

export const SUBJECTS = [
  {
    id: 'maths',
    name: 'Mathématiques',
    icon: '🧮',
    color: '#0984e3',
    colorDark: '#0761a8',
    chapters: [mathsCh6],
  },
  {
    id: 'pc',
    name: 'Physique-chimie',
    icon: '⚗️',
    color: '#00a884',
    colorDark: '#007a60',
    chapters: [pcCh2, pcCh3],
  },
];

/* ---------- lookups (do not edit) ---------- */
export const allChapters = () => SUBJECTS.flatMap((s) => s.chapters.map((c) => ({ ...c, subjectInfo: s })));
export const allLessons = () => allChapters().flatMap((c) => c.lessons.map((l) => ({ ...l, chapter: c })));
export const findLesson = (id) => allLessons().find((l) => l.id === id);

/** Sanity checks run at start-up: unique ids, known engines. Returns a list of problems. */
export function validateContent(engines) {
  const problems = [];
  const ids = new Set();
  for (const c of allChapters()) {
    if (!c.id || !c.title || !Array.isArray(c.lessons)) problems.push(`Chapitre invalide : ${c.id || '?'}`);
    if (ids.has(c.id)) problems.push(`Identifiant en double : ${c.id}`);
    ids.add(c.id);
    for (const l of c.lessons || []) {
      if (ids.has(l.id)) problems.push(`Identifiant en double : ${l.id}`);
      ids.add(l.id);
      if (!engines[l.engine]) problems.push(`Moteur inconnu « ${l.engine} » dans la leçon ${l.id}`);
      if (l.engine === 'mix') (l.params.parts || []).forEach((p) => { if (!engines[p.engine]) problems.push(`Moteur inconnu « ${p.engine} » dans ${l.id}`); });
    }
  }
  return problems;
}
