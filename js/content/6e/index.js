// Niveau 6e: its subjects and their chapters. Registered in js/content/registry.js (LEVELS).
// To add a chapter: create js/content/6e/<subject>/<chapter>.js, import it below and add it to
// the `chapters` list of its subject. See docs/AJOUTER-UN-CHAPITRE.md.
// Programme and chapter plan: docs/programme-6e.md.
import mathsCh1 from './maths/ch1.js';
import mathsCh2 from './maths/ch2.js';
import mathsCh3 from './maths/ch3.js';
import mathsCh4 from './maths/ch4.js';
import mathsCh5 from './maths/ch5.js';
import mathsCh6 from './maths/ch6.js';
import mathsCh7 from './maths/ch7.js';
import mathsCh8 from './maths/ch8.js';
import mathsCh9 from './maths/ch9.js';
import pcCh1 from './physique-chimie/ch1.js';
import pcCh2 from './physique-chimie/ch2.js';
import pcCh3 from './physique-chimie/ch3.js';
import pcCh4 from './physique-chimie/ch4.js';
import pcCh5 from './physique-chimie/ch5.js';
import pcCh6 from './physique-chimie/ch6.js';
import svtCh1 from './svt/ch1.js';
import svtCh2 from './svt/ch2.js';
import svtCh3 from './svt/ch3.js';
import svtCh4 from './svt/ch4.js';
import svtCh5 from './svt/ch5.js';

// Chapters without lessons yet are hidden.
const ready = (chapters) => chapters.filter((c) => c.lessons.length);

const SUBJECTS = [
  {
    id: 'maths',
    name: 'Mathématiques',
    icon: '🧮',
    color: '#0984e3',
    colorDark: '#0761a8',
    chapters: ready([mathsCh1, mathsCh2, mathsCh3, mathsCh4, mathsCh5, mathsCh6, mathsCh7, mathsCh8, mathsCh9]),
  },
  {
    id: 'pc',
    name: 'Physique-chimie',
    icon: '⚗️',
    color: '#00a884',
    colorDark: '#007a60',
    chapters: ready([pcCh1, pcCh2, pcCh3, pcCh4, pcCh5, pcCh6]),
  },
  {
    id: 'svt',
    name: 'SVT',
    icon: '🌱',
    color: '#6ab04c',
    colorDark: '#47802d',
    chapters: ready([svtCh1, svtCh2, svtCh3, svtCh4, svtCh5]),
  },
];

// Subjects without any chapter yet are hidden too.
export default SUBJECTS.filter((s) => s.chapters.length);
