// Programme and coverage: docs/programme-3e.md.
import francais from './francais.js';
import maths from './maths.js';
import histoireGeographie from './histoire-geographie.js';
import emc from './emc.js';
import anglais from './anglais.js';
import espagnol from './espagnol.js';
import physiqueChimie from './physique-chimie.js';
import svt from './svt.js';
import technologie from './technologie.js';
import artsPlastiques from './arts-plastiques.js';
import educationMusicale from './education-musicale.js';
import eps from './eps.js';

export default [
  { id: 'francais', name: 'Français', icon: 'book', color: '#e84393', colorDark: '#b0306f', chapters: francais },
  { id: 'maths', name: 'Mathématiques', icon: 'calculator', color: '#0984e3', colorDark: '#0761a8', chapters: maths },
  { id: 'histoire-geographie', name: 'Histoire-Géographie', icon: 'landmark', color: '#d35400', colorDark: '#a04000', chapters: histoireGeographie },
  { id: 'emc', name: 'EMC', icon: 'shield', color: '#8e4a6d', colorDark: '#67324d', chapters: emc },
  {
    id: 'anglais', name: 'Anglais', label: 'Langue vivante A · A2 vers B1',
    detail: 'Lis, reformule et réécoute de courts extraits disponibles. Pour le dialogue et la prise de parole, entraîne-toi aussi avec un partenaire.',
    icon: 'chat', color: '#3c40c6', colorDark: '#2a2d8f', chapters: anglais,
  },
  {
    id: 'espagnol', name: 'Espagnol', label: 'Langue vivante B · vers A2',
    detail: 'Lis et construis des phrases. Ce parcours écrit est un exemple de LVB : les langues proposées varient selon les collèges.',
    icon: 'globe', color: '#a5521a', colorDark: '#813b0d', chapters: espagnol,
  },
  {
    id: 'pc', name: 'Physique-chimie',
    detail: 'Relie mesures, modèles et observations. Les manipulations restent à réaliser en classe.',
    icon: 'flask', color: '#00a884', colorDark: '#007a60', chapters: physiqueChimie,
  },
  {
    id: 'svt', name: 'SVT',
    detail: 'Interprète des observations sur la planète, le vivant et la santé. L’ordre des sujets dépend de la progression de ton collège.',
    icon: 'leaf', color: '#6ab04c', colorDark: '#3c7026', chapters: svt,
  },
  {
    id: 'technologie', name: 'Technologie',
    detail: 'Analyse un système, diagnostique un écart, compare des solutions. Complète ces activités par des essais et des réalisations en atelier.',
    icon: 'bolt', color: '#157b87', colorDark: '#0e5c66', chapters: technologie,
  },
  {
    id: 'arts-plastiques', name: 'Arts plastiques', label: 'Aide à la révision',
    detail: 'Interprète des intentions et des choix plastiques ; expérimente ensuite tes idées avec des matériaux, des images et des espaces réels.',
    icon: 'shapes', color: '#a24236', colorDark: '#7a3028', chapters: artsPlastiques,
  },
  {
    id: 'education-musicale', name: 'Éducation musicale', label: 'Aide à la révision',
    detail: 'Décris et compare des idées musicales. L’écoute intégrale, l’interprétation et la création collective se prolongent en classe.',
    icon: 'music', color: '#7c4484', colorDark: '#57305e', chapters: educationMusicale,
  },
  {
    id: 'eps', name: 'EPS', label: 'Aide à la révision · hors contrôle blanc',
    detail: 'Prépare les séances avec des situations d’observation, de stratégie et de sécurité. Le jeu n’évalue ni tes gestes ni tes performances physiques.',
    icon: 'target', color: '#436c48', colorDark: '#305234', chapters: eps,
  },
];
