// Migration of the former "Révisions 6e" progress to the multi-level app, on a fake storage.
// Run: node tests/migration.test.mjs
import { migrateStorage, KEYS, LEGACY_KEYS } from '../js/storage.js';
import { normalizeState } from '../js/core.js';

let failed = 0;
const check = (ok, msg) => { console.log(`${ok ? '✅' : '❌'} ${msg}`); if (!ok) failed++; };
const fakeStorage = (init = {}) => {
  const m = new Map(Object.entries(init));
  return { getItem: (k) => (m.has(k) ? m.get(k) : null), setItem: (k, v) => m.set(k, String(v)), map: m };
};

// a realistic progress of the former app (lesson ids unchanged)
const OLD = {
  xp: 361, stars: { 'm6-mult': 3, 'pc2-sep': 2 }, plays: { 'm6-mult': 4 }, badges: ['first', 'combo5'], muted: true,
  review: [{ prompt: 'Combien font 2 × 3 ?', answer: 6, kind: 'num', topic: 'Calcul' }],
  streak: { count: 1, last: '2026-12-15' }, stats: { answered: 40, correct: 31, bestCombo: 7, exams: [{ date: 1, score: 2 }], reviewDone: 3 },
};

{
  const replaced = {
    level: '5e', lessonId: '5e-maths-proportionnalite-representations', kind: 'mcq',
    prompt: 'On exprime le périmètre d’un carré en fonction de la longueur de son côté. Quelle est la donnée de départ ?',
    choices: ['La longueur du côté', 'Le périmètre'], answer: 0,
  };
  const replacedSort = { ...replaced, lessonId: '5e-maths-nombres-defi', prompt: ' <b>−7 + 3</b> : dans quelle catégorie ?' };
  const retained = { ...replaced, prompt: 'Sur ce graphique, quel prix correspond à une masse de 3 kg ?' };
  const otherLevel = { ...replaced, level: '6e' };
  const saved = { ...OLD, level: '5e', review: [replaced, replacedSort, retained, otherLevel], stars: { [retained.lessonId]: 3 } };
  const normalized = normalizeState(saved);
  check(normalized.review.length === 2 && normalized.review[0] === retained && normalized.review[1] === otherLevel
    && normalized.stars[retained.lessonId] === 3 && normalized.xp === saved.xp && saved.review.length === 4,
  'ancien profil 5e : seuls les rappels remplacés sont retirés, sans réutiliser leurs anciennes réponses');
}

{ // real namespace: old progress is copied, level set to 6e, old key kept as backup
  const s = fakeStorage({ [LEGACY_KEYS.real[0]]: JSON.stringify(OLD) });
  const r = migrateStorage(s, false);
  const now = JSON.parse(s.getItem(KEYS.real));
  check(r.key === KEYS.real && r.migratedFrom === 'revisions6e.v1', 'clé réelle migrée depuis revisions6e.v1');
  const { level, migratedFrom, ...rest } = now;
  check(JSON.stringify(rest) === JSON.stringify(OLD), 'XP, étoiles, badges, révisions, série et stats repris à l\'identique');
  check(level === '6e' && migratedFrom === 'revisions6e.v1', 'classe réglée sur 6e');
  check(s.getItem('revisions6e.v1') === JSON.stringify(OLD), 'ancienne clé conservée intacte (sauvegarde)');
  check(!s.map.has(KEYS.test), 'aucune clé de test écrite');
}
{ // runs only once: never overwrites newer progress
  const s = fakeStorage({ [LEGACY_KEYS.real[0]]: JSON.stringify(OLD), [KEYS.real]: JSON.stringify({ xp: 999, level: '5e' }) });
  const r = migrateStorage(s, false);
  check(r.migratedFrom === null && JSON.parse(s.getItem(KEYS.real)).xp === 999, 'migration ignorée si la nouvelle clé existe déjà');
}
{ // test namespace: migrates only test data, never touches real keys
  const s = fakeStorage({ 'revisions6e.v1': JSON.stringify(OLD), 'revisions6e.test.v1': JSON.stringify({ xp: 20 }) });
  const r = migrateStorage(s, true);
  check(r.key === KEYS.test && JSON.parse(s.getItem(KEYS.test)).xp === 20, 'mode test : reprend seulement l\'ancien profil de test');
  check(!s.map.has(KEYS.real) && s.getItem('revisions6e.v1') === JSON.stringify(OLD), 'mode test : clés réelles ni lues ni modifiées');
}
{ // fresh install and corrupted data
  const s = fakeStorage();
  check(migrateStorage(s, false).migratedFrom === null && s.map.size === 0, 'première installation : rien à migrer, rien d\'écrit');
  const bad = fakeStorage({ 'revisions6e.v1': '{oops' });
  check(migrateStorage(bad, false).migratedFrom === null && !bad.map.has(KEYS.real), 'données illisibles : laissées telles quelles');
}

{
  const previous = normalizeState({ ...OLD, mascotLevel: 3 });
  check(previous.xp === 361 && previous.streak.count === 1 && previous.revisionDays.length === 0
    && previous.mascotId === 'loupio' && !('mascotLevel' in previous),
    'ancien profil : progression intacte, aucun jour déduit de la série ni du prototype XP');
  const selected = normalizeState({ ...OLD, revisionDays: ['2027-01-01', '2027-01-01', null, '2027-01-03'], mascotId: 'pistache' });
  check(selected.revisionDays.length === 2 && selected.mascotId === 'pistache' && selected.outfitId === null,
    'jours distincts et animal débloqué conservés en tenue classique');
  const legacyLocked = normalizeState({ ...OLD, revisionDays: selected.revisionDays, mascotId: 'loupio-japon' });
  check(legacyLocked.mascotId === 'loupio' && legacyLocked.outfitId === null,
    'ancienne tenue verrouillée : retour à Loupio classique');
  const revisionDays = Array.from({ length: 63 }, (_, i) => new Date(Date.UTC(2027, 0, i + 1)).toISOString().slice(0, 10));
  for (const id of ['loupio-japon', 'loupio-france', 'loupio-tenue-63']) {
    const saved = { ...OLD, revisionDays, mascotId: id };
    const migrated = normalizeState(saved);
    check(migrated.mascotId === 'loupio' && migrated.outfitId === id && migrated.xp === saved.xp
      && migrated.stars['m6-mult'] === 3 && migrated.revisionDays.join() === revisionDays.join()
      && saved.mascotId === id && !Object.hasOwn(saved, 'outfitId'),
    `ancienne tenue ${id} : Loupio + même identifiant de tenue, progression intacte`);
  }
  const invalidOutfit = normalizeState({ ...OLD, revisionDays, mascotId: 'bulle', outfitId: 'loupio-tenue-70' });
  const invalidCharacter = normalizeState({ ...OLD, revisionDays: revisionDays.slice(0, 9), mascotId: 'bulle', outfitId: 'loupio-france' });
  check(invalidOutfit.mascotId === 'bulle' && invalidOutfit.outfitId === null
    && invalidCharacter.mascotId === 'loupio' && invalidCharacter.outfitId === 'loupio-france',
  'sélections invalides corrigées indépendamment');
}

{ // vibrations are always on: the former on/off setting (`haptics`) is dropped, nothing else is lost
  const st = normalizeState(JSON.parse(JSON.stringify({ ...OLD, level: '6e' })));
  check(!('haptics' in st) && st.muted === true && st.xp === 361 && st.stars['m6-mult'] === 3 && st.stats.reviewDone === 3, 'ancienne progression sans réglage « vibrations » : tout est gardé');
  for (const h of [false, true]) {
    const saved = { ...OLD, level: '6e', haptics: h };
    const n = normalizeState(saved);
    check(!('haptics' in n) && n.xp === 361 && n.level === '6e' && n.muted === true && saved.haptics === h, `ancien réglage « vibrations » = ${h} : clé ignorée et retirée, progression intacte`);
  }
  check(!('haptics' in normalizeState(null)) && normalizeState(null).xp === 0, 'données vides : état par défaut, sans réglage « vibrations »');
}

{ // Tech questions from exams have an id; older lesson questions only have a topic.
  const kept = { prompt: 'Combien font 2 × 3 ?', answer: 6, kind: 'num', topic: 'Calcul' };
  const saved = {
    ...OLD,
    level: '6e',
    stars: { ...OLD.stars, '6e-tech-besoins': 3 },
    plays: { ...OLD.plays, '6e-tech-besoins': 1 },
    resume: { '6e': '6e-tech-besoins', '5e': '5e-tech-reseaux' },
    review: [
      { ...kept, lessonId: '6e-tech-besoins' },
      { ...kept, topic: 'Fonctionnement des objets' },
      kept,
    ],
  };
  const original = JSON.stringify(saved);
  const state = normalizeState(saved);
  check(JSON.stringify(state.stars) === JSON.stringify(OLD.stars)
    && JSON.stringify(state.plays) === JSON.stringify(OLD.plays)
    && !state.resume['6e'] && state.resume['5e'] === '5e-tech-reseaux',
    'retrait Technologie : étoiles, parties et reprise obsolètes écartées');
  check(state.review.length === 1 && state.review[0] === kept,
    'retrait Technologie : questions obsolètes écartées, ancienne question de maths gardée');
  check(state.xp === OLD.xp && state.badges === OLD.badges
    && JSON.stringify(state.stats) === JSON.stringify(OLD.stats),
    'retrait Technologie : XP, badges et statistiques historiques conservés');
  check(JSON.stringify(saved) === original && JSON.stringify(normalizeState(state)) === JSON.stringify(state),
    'retrait Technologie : normalisation répétable, données source inchangées');
}

{
  const kept = { level: '6e', lessonId: 'm6-prio', prompt: 'Calcule : <b>(2 + 3) × 4</b>' };
  const ce1 = { ...kept, level: 'ce1', lessonId: 'ce1-calcul', prompt: 'Calcule : <b>12 ÷ 3 × 2</b>' };
  const review = [
    kept, ce1,
    { ...kept, prompt: 'Calcule : <b>12 ÷ 3 × 2</b>' },
    { ...kept, prompt: 'Calcule : <b>2 × (3 + 4 × 5)</b>' },
    { lessonId: 'm1-fracdec', prompt: 'Dans <b>5,6789</b>, quel est le chiffre des <b>dix-millièmes</b> ?' },
    { lessonId: 'm1-ranger', prompt: 'Arrondi à l’unité de <b>5,6789</b> ?' },
  ];
  const state = normalizeState({ ...OLD, review });
  check(state.review.length === 2 && state.review[0] === kept && state.review[1] === ce1 && review.length === 6,
    'audit maths : questions hors programme écartées, priorités simples et autre niveau conservés');
}

{
  const kept = { level: '6e', lessonId: '6e-en5-rules', prompt: 'Tu acceptes l’invitation avec plaisir :', answer: 0 };
  const previous = { ...kept, prompt: '🐕 <b>You must bring your dog.</b> : dans quelle catégorie ?', answer: 1 };
  const fixed = { ...previous, prompt: '<b>You must speak quietly in the rooms.</b><br>Cette phrase est-elle compatible avec le règlement ?', answer: 0 };
  const anotherLevel = { ...previous, level: '5e' };
  const protocolLost = { prompt: 'Simulation : plantes. Observation : plantules jaunes. Que s’est-il passé ?', answer: 0 };
  const staleFruit = { prompt: 'Complète : « … banana, please. »', answer: 0 };
  const stalePort = { lessonId: '6e-g3-tourisme', prompt: '<b>Pétrolier</b> : dans quelle catégorie ?', choices: ['Littoral touristique', 'Littoral industrialo-portuaire'], answer: 1 };
  const review = [kept, previous, fixed, anotherLevel, protocolLost, staleFruit, stalePort];
  const state = normalizeState({ ...OLD, review });
  check(state.review.length === 3 && state.review[0] === kept && state.review[1] === fixed && state.review[2] === anotherLevel
    && review.length === 7 && state.xp === OLD.xp,
    'audit 6e : anciens instantanés ambigus retirés, réponses valides et progression conservées');
}

{
  const suffix = '<br><span class="muted">Quelle phrase est correcte ?</span>';
  const obsolete = {
    level: '3e', lessonId: '3e-pc-matiere-phrases', kind: 'mcq',
    prompt: `Que vaut le pH d’une solution neutre ?${suffix}`,
    choices: ['Une solution neutre a un pH égal à 7.'], answer: 0,
  };
  const current = { ...obsolete, prompt: `Que vaut le pH d’une solution neutre à 25 °C ?${suffix}` };
  const anotherLevel = { ...obsolete, level: 'ce1', lessonId: 'ce1-f-ecrire-phrases' };
  const review = [obsolete, current, anotherLevel];
  const state = normalizeState({ ...OLD, level: '3e', review });
  check(state.review.length === 2 && state.review[0] === current && state.review[1] === anotherLevel
    && review.length === 3 && state.xp === OLD.xp,
    'audit 3e : ancien rappel de construction du pH retiré, rappel corrigé et autre niveau conservés');
}

{
  const resume = { '6e': 'm6-mult', ce1: 'ce1-f-lecture-sons', ce2: 'ce2-maths-nombres-entiers' };
  const stars = Object.fromEntries(Object.values(resume).map((id) => [id, 2]));
  const raw = JSON.stringify({ ...OLD, level: 'ce2', resume, stars });
  const s = fakeStorage({ [KEYS.test]: raw });
  const result = migrateStorage(s, true);
  const state = normalizeState(JSON.parse(s.getItem(KEYS.test)));
  check(result.migratedFrom === null && s.getItem(KEYS.test) === raw && state.level === 'ce2'
    && JSON.stringify(state.resume) === JSON.stringify(resume) && JSON.stringify(state.stars) === JSON.stringify(stars),
  'profil multiclasse : reprises et étoiles de 6e, CE1 et CE2 conservées');
}

console.log(failed ? `\n❌ ${failed} échec(s)` : '\n✅ Migration OK');
process.exit(failed ? 1 : 0);
