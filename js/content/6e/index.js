// Niveau 6e: its subjects and their chapters. Registered in js/content/registry.js (LEVELS).
// To add a chapter: create js/content/6e/<subject>/<chapter>.js, import it below and add it to
// the `chapters` list of its subject. See docs/AJOUTER-UN-CHAPITRE.md.
import mathsCh6 from './maths/ch6.js';
import pcCh2 from './physique-chimie/ch2.js';
import pcCh3 from './physique-chimie/ch3.js';

export default [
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
