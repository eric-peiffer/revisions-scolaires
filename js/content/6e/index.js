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
import hgH1 from './hgemc/h1.js';
import hgH2 from './hgemc/h2.js';
import hgH3 from './hgemc/h3.js';
import hgG1 from './hgemc/g1.js';
import hgG2 from './hgemc/g2.js';
import hgG3 from './hgemc/g3.js';
import hgG4 from './hgemc/g4.js';
import hgEmc1 from './hgemc/emc1.js';
import hgEmc2 from './hgemc/emc2.js';
import hgEmc3 from './hgemc/emc3.js';
import frCh1 from './francais/ch1.js';
import frCh2 from './francais/ch2.js';
import frCh3 from './francais/ch3.js';
import frCh4 from './francais/ch4.js';
import frCh5 from './francais/ch5.js';
import frCh6 from './francais/ch6.js';
import frCh7 from './francais/ch7.js';
import enCh1 from './anglais/ch1.js';
import enCh2 from './anglais/ch2.js';
import enCh3 from './anglais/ch3.js';
import enCh4 from './anglais/ch4.js';
import enCh5 from './anglais/ch5.js';
import musiqueCh1 from './education-musicale/ch1.js';
import musiqueCh2 from './education-musicale/ch2.js';
import artsCh1 from './arts-plastiques/ch1.js';
import artsCh2 from './arts-plastiques/ch2.js';
import artsCh3 from './arts-plastiques/ch3.js';

// Chapters without lessons yet are hidden.
const ready = (chapters) => chapters.filter((c) => c.lessons.length);

const SUBJECTS = [
  {
    id: 'maths',
    name: 'Mathématiques',
    icon: 'calculator',
    color: '#0984e3',
    colorDark: '#0761a8',
    chapters: ready([mathsCh1, mathsCh2, mathsCh3, mathsCh4, mathsCh5, mathsCh6, mathsCh7, mathsCh8, mathsCh9]),
  },
  {
    id: 'pc',
    name: 'Physique-chimie',
    label: 'Sciences et technologie',
    icon: 'flask',
    color: '#00a884',
    colorDark: '#007a60',
    chapters: ready([pcCh1, pcCh2, pcCh3, pcCh4, pcCh5, pcCh6]),
  },
  {
    id: 'svt',
    name: 'SVT',
    label: 'Sciences et technologie',
    icon: 'leaf',
    color: '#6ab04c',
    colorDark: '#3c7026',
    chapters: ready([svtCh1, svtCh2, svtCh3, svtCh4, svtCh5]),
  },
  {
    // Histoire, Géographie and EMC share one subject (one tab); their chapters are labelled
    // « Hist. », « Géo. », « EMC » (see docs/programme-6e.md).
    id: 'hgemc',
    name: 'Histoire-Géo-EMC',
    icon: 'landmark',
    color: '#d35400',
    colorDark: '#a04000',
    chapters: ready([hgH1, hgH2, hgH3, hgG1, hgG2, hgG3, hgG4, hgEmc1, hgEmc2, hgEmc3]),
  },
  {
    id: 'francais',
    name: 'Français',
    icon: 'book',
    color: '#e84393',
    colorDark: '#b0306f',
    chapters: ready([frCh1, frCh2, frCh3, frCh4, frCh5, frCh6, frCh7]),
  },
  {
    id: 'anglais',
    name: 'Anglais',
    icon: 'chat',
    color: '#3c40c6',
    colorDark: '#2a2d8f',
    chapters: ready([enCh1, enCh2, enCh3, enCh4, enCh5]),
  },
  {
    id: 'education-musicale',
    name: 'Éducation musicale',
    label: 'Aide à la révision',
    detail: 'Travaille le vocabulaire avec des sons de synthèse et des fiches. L’écoute des œuvres, le chant et la création se pratiquent aussi en classe.',
    icon: 'music',
    color: '#7c4484',
    colorDark: '#57305e',
    chapters: ready([musiqueCh1, musiqueCh2]),
  },
  {
    id: 'arts-plastiques',
    name: 'Arts plastiques',
    label: 'Aide à la révision',
    detail: 'Les quiz aident à analyser des œuvres. Les chapitres proposent aussi des activités à faire hors écran, seul ou en classe.',
    icon: 'shapes',
    color: '#a24236',
    colorDark: '#7a3028',
    chapters: ready([artsCh1, artsCh2, artsCh3]),
  },
];

// Subjects without any chapter yet are hidden too.
export default SUBJECTS.filter((s) => s.chapters.length);
