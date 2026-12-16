// Programme and coverage: docs/programme-5e.md.
import francais from './francais/index.js';
import maths from './maths/index.js';
import histoireGeographie from './histoire-geographie/index.js';
import emc from './emc/index.js';
import anglais from './anglais/index.js';
import espagnol from './espagnol/index.js';
import physiqueChimie from './physique-chimie/index.js';
import svt from './svt/index.js';
import technologie from './technologie/index.js';
import artsPlastiques from './arts-plastiques/index.js';
import educationMusicale from './education-musicale/index.js';
import eps from './eps/index.js';

export default [
  { id: 'francais', name: 'Français', icon: 'book', color: '#e84393', colorDark: '#b0306f', chapters: francais },
  { id: 'maths', name: 'Mathématiques', icon: 'calculator', color: '#0984e3', colorDark: '#0761a8', chapters: maths },
  { id: 'histoire-geographie', name: 'Histoire-Géographie', icon: 'landmark', color: '#d35400', colorDark: '#a04000', chapters: histoireGeographie },
  { id: 'emc', name: 'EMC', icon: 'shield', color: '#8e4a6d', colorDark: '#67324d', chapters: emc },
  {
    id: 'anglais', name: 'Anglais', label: 'Langue vivante A · A2',
    detail: 'Des repères culturels et des activités pour travailler l’anglais en LVA. Les échanges et la prise de parole se pratiquent avec d’autres personnes.',
    icon: 'chat', color: '#3c40c6', colorDark: '#2a2d8f', chapters: anglais,
  },
  {
    id: 'espagnol', name: 'Espagnol', label: 'Langue vivante B · A1+',
    detail: 'Des repères culturels et des activités écrites pour débuter l’espagnol en LVB. Les langues proposées varient selon le collège.',
    icon: 'globe', color: '#a5521a', colorDark: '#813b0d', chapters: espagnol,
  },
  {
    id: 'pc', name: 'Physique-chimie',
    detail: 'Révise les notions avec des observations et des situations. Les mesures et manipulations se font en classe.',
    icon: 'flask', color: '#00a884', colorDark: '#007a60', chapters: physiqueChimie,
  },
  {
    id: 'svt', name: 'SVT',
    detail: 'Révise la Terre, les êtres vivants et la santé. Le choix et l’ordre des chapitres peuvent varier selon le collège.',
    icon: 'leaf', color: '#6ab04c', colorDark: '#3c7026', chapters: svt,
  },
  {
    id: 'technologie', name: 'Technologie',
    detail: 'Révise les usages, le fonctionnement et la conception des objets techniques. Les essais, le codage et la fabrication se pratiquent en classe.',
    icon: 'bolt', color: '#157b87', colorDark: '#0e5c66', chapters: technologie,
  },
  {
    id: 'arts-plastiques', name: 'Arts plastiques', label: 'Aide à la révision',
    detail: 'Observe, compare et analyse des choix d’artistes. Expérimente aussi les gestes, les matériaux et la présentation hors écran.',
    icon: 'shapes', color: '#a24236', colorDark: '#7a3028', chapters: artsPlastiques,
  },
  {
    id: 'education-musicale', name: 'Éducation musicale', label: 'Aide à la révision',
    detail: 'Révise le vocabulaire et les démarches. L’écoute d’œuvres entières, le chant et la création collective se pratiquent en classe.',
    icon: 'music', color: '#7c4484', colorDark: '#57305e', chapters: educationMusicale,
  },
  {
    id: 'eps', name: 'EPS', label: 'Aide à la révision',
    detail: 'Révise comment observer, coopérer et agir en sécurité. Les savoir-faire moteurs se travaillent en séance avec ton professeur.',
    icon: 'target', color: '#436c48', colorDark: '#305234', chapters: eps,
  },
];
