import { soundExample } from '../../../sound-example.js';

const grave = 262;
const aigu = 392;
const bref = 0.18;
const long = 0.45;

export const reconstruction = {
  items: [
    {
      prompt: 'Écoute, puis place une tuile par note, de gauche à droite. Code la hauteur.' +
        soundExample([[aigu, bref], [grave, bref], [aigu, bref], [grave, bref]],
          'Sur une portée, la 1ʳᵉ et la 3ᵉ notes sont au niveau du haut ; la 2ᵉ et la 4ᵉ, au niveau du bas.'),
      answer: 'Aigu Grave Aigu Grave',
      explain: 'Le motif alterne deux hauteurs : aigu, grave, puis la même paire à nouveau.',
    },
    {
      prompt: 'Écoute, puis place une tuile par note. Cette fois, code la durée, à hauteur constante.' +
        soundExample([[grave, long], [grave, bref], [grave, bref], [grave, long]],
          'Les sons du début et de la fin durent presque une demi-seconde. Ceux du milieu durent moins d’un quart de seconde.'),
      answer: 'Long Bref Bref Long',
      explain: 'Les sons du début et de la fin sont tenus plus longtemps. Les quatre notes gardent la même hauteur.',
    },
    {
      prompt: 'Écoute dans l’ordre et place une tuile par événement : une note ou un silence.' +
        soundExample([[aigu, bref], [0, long], [grave, bref], [grave, bref]],
          'Un trait court en haut, un espace marqué, puis deux petits traits voisins au niveau du bas.'),
      answer: 'Aigu Silence Grave Grave',
      explain: 'Le silence sépare la première note, aiguë, des deux notes graves. Il fait partie du motif.',
    },
  ],
};

export const reponsesRythmiques = {
  items: [
    {
      prompt: 'Le groupe A joue quatre temps : frappe · frappe · silence · frappe. Écris la réponse de B sur quatre temps. Déplace le silence un temps plus tôt et conserve toutes les autres frappes.',
      answer: 'Frappe Silence Frappe Frappe',
      explain: 'Le silence passe du troisième au deuxième temps. La réponse garde quatre temps et trois frappes.',
    },
    {
      prompt: 'Écris le rythme de B sur quatre temps. Les deux premiers temps sont silencieux. Le groupe reprend ensuite par une frappe faible puis une frappe forte.',
      answer: 'Silence Silence Faible Forte',
      explain: 'On garde la pulsation pendant les deux temps silencieux. Une reprise douce suivie d’une frappe forte donne un accent à la fin.',
    },
    {
      prompt: 'Écris le rythme de B sur quatre temps. L’accent du premier temps revient au troisième. Le deuxième temps est silencieux ; une frappe faible termine la réponse.',
      answer: 'Forte Silence Forte Faible',
      explain: 'Les deux frappes fortes marquent les temps un et trois. Le silence garde sa place dans les quatre temps.',
    },
  ],
};

export const miseEnScene = {
  prompt: 'Tu prépares une courte scène chantée. Range chaque proposition de la régie selon son effet principal.',
  bins: [
    { id: 'mots', label: 'Faire ressortir les mots chantés' },
    { id: 'action', label: 'Continuer le récit sans paroles' },
    { id: 'transition', label: 'Faire entendre le changement de lieu' },
  ],
  items: [
    { label: 'L’orchestre baisse le volume pendant la phrase qui révèle le secret.', bin: 'mots', explain: 'La voix se détache : le public peut saisir les paroles qui font avancer le récit.' },
    { label: 'Sur « Au secours ! », la voix appuie le deuxième mot et les instruments s’arrêtent.', bin: 'mots', explain: 'L’accent et l’arrêt de l’accompagnement attirent l’attention sur l’appel.' },
    { label: 'Pendant que le personnage se cache sans chanter, un motif de pas se rapproche dans les percussions.', bin: 'action', explain: 'On peut suivre l’arrivée des pas malgré l’absence de paroles.' },
    { label: 'Après l’appel, deux sons brefs se répondent derrière la scène : un compagnon signale qu’il a entendu.', bin: 'action', explain: 'La réponse instrumentale prolonge l’action, sans nouvelle réplique.' },
    { label: 'Le motif du village s’efface ; celui entendu chaque fois près du fleuve prend sa place.', bin: 'transition', explain: 'Les motifs associés aux lieux aident le public à suivre le passage du village au fleuve.' },
    { label: 'Au passage du jardin à une grotte, la régie conserve le motif mais ajoute de l’écho.', bin: 'transition', explain: 'Le traitement sonore évoque la nouvelle acoustique et aide à reconnaître le changement d’espace.' },
  ],
};
