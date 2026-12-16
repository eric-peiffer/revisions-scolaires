// Programme and chapter plan: docs/programme-ce1.md.
import francais from './francais/index.js';
import maths from './maths/index.js';
import qlm from './qlm/index.js';
import emc from './emc/index.js';
import anglais from './anglais/index.js';

export default [
  { id: 'francais', name: 'Français', icon: 'book', color: '#e84393', colorDark: '#b0306f', chapters: francais },
  { id: 'maths', name: 'Mathématiques', icon: 'calculator', color: '#0984e3', colorDark: '#0761a8', chapters: maths },
  { id: 'qlm', name: 'Questionner le monde', icon: 'globe', color: '#6ab04c', colorDark: '#3c7026', chapters: qlm },
  { id: 'emc', name: 'Enseignement moral et civique', icon: 'group', color: '#d35400', colorDark: '#a04000', chapters: emc },
  { id: 'anglais', name: 'Anglais', icon: 'chat', color: '#3c40c6', colorDark: '#2a2d8f', chapters: anglais },
];
