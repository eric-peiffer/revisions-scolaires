// TEMPLATE – index of a school year (niveau). Copy to js/content/<level>/index.js, import its chapters,
// then plug it into its line of LEVELS in js/content/registry.js (`subjects: <this list>`).
// See docs/AJOUTER-UN-CHAPITRE.md. This template itself is NOT registered.
import mathsCh1 from './maths/ch1.js';

export default [
  // One card on the home screen per subject. `id` unique within the level.
  { id: 'maths', name: 'Mathématiques', icon: 'calculator', color: '#0984e3', colorDark: '#0761a8', chapters: [mathsCh1] },
  // { id: 'francais', name: 'Français', icon: 'book', color: '#e17055', colorDark: '#b3553f', chapters: [] },
];
