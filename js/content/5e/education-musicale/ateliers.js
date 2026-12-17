import { soundExample } from '../../../sound-example.js';
import { question } from '../outils.js';

const grave = 262;
const aigu = 392;
const bref = 0.18;
const long = 0.45;

function listeningMotif(cue, notes, alternative, answer, wrong, explain) {
  const sound = soundExample(notes, alternative);
  return {
    prompt: `${cue} Place une tuile par événement, de gauche à droite.${sound}`,
    answer, explain,
    recall: question(cue, answer, wrong, explain, sound),
  };
}

export const reconstruction = {
  items: [
    listeningMotif('Dans quel ordre entends-tu les hauteurs ?', [[aigu, bref], [grave, bref], [aigu, bref], [grave, bref]],
      'Sur deux lignes : points en haut aux positions 1 et 3, points en bas aux positions 2 et 4.',
      'Aigu Grave Aigu Grave', ['Grave Aigu Grave Aigu', 'Aigu Aigu Grave Grave'],
      'Le motif alterne deux hauteurs : aigu, grave, puis la même paire à nouveau.'),
    listeningMotif('Dans quel ordre entends-tu les durées, à hauteur constante ?', [[grave, long], [grave, bref], [grave, bref], [grave, long]],
      'Chaque rectangle représente une même durée : ▬▬ | ▬ | ▬ | ▬▬.',
      'Long Bref Bref Long', ['Bref Long Long Bref', 'Long Long Bref Bref'],
      'Les sons du début et de la fin sont tenus plus longtemps. Les quatre notes gardent la même hauteur.'),
    listeningMotif('Dans quel ordre entends-tu les notes et le silence ?', [[aigu, bref], [0, long], [grave, bref], [grave, bref]],
      'Un trait court en haut, un espace marqué, puis deux petits traits voisins au niveau du bas.',
      'Aigu Silence Grave Grave', ['Aigu Grave Silence Grave', 'Grave Silence Aigu Grave'],
      'Le silence sépare la première note, aiguë, des deux notes graves. Il fait partie du motif.'),
  ],
};

function rhythmicResponse(prompt, answer, wrong, explain) {
  return { prompt, answer, explain, recall: question(prompt, answer, wrong, explain) };
}

export const reponsesRythmiques = {
  items: [
    rhythmicResponse('Le groupe A joue quatre temps : frappe · frappe · silence · frappe. Décale le silence d’un temps vers le début et garde trois frappes.',
      'Frappe Silence Frappe Frappe', ['Frappe Frappe Frappe Silence', 'Silence Frappe Frappe Frappe'],
      'Le silence passe du troisième au deuxième temps. La réponse garde quatre temps et trois frappes.'),
    rhythmicResponse('A joue Forte Faible Faible Faible. Pour la réponse de B, décale l’unique accent deux temps plus tard, sans ajouter de silence.',
      'Faible Faible Forte Faible', ['Faible Forte Faible Faible', 'Forte Faible Forte Faible'],
      'La frappe forte se déplace du premier au troisième temps. Le premier temps est désormais joué sans accent.'),
    rhythmicResponse('Le motif est Forte Silence Faible Faible. Pour la réponse, reprends l’accent du premier temps au troisième aussi. Garde le silence et le dernier temps à leur place.',
      'Forte Silence Forte Faible', ['Faible Silence Forte Faible', 'Forte Silence Faible Forte'],
      'Les deux frappes fortes marquent les temps un et trois. Le silence reste au deuxième temps.'),
  ],
};

export const miseEnScene = {
  prompt: 'Tu prépares une courte scène chantée. Range chaque proposition de la régie selon son effet principal.',
  recallPrompt: 'Quel est l’effet principal de cette proposition dans la scène chantée ?',
  bins: [
    { id: 'mots', label: 'Faire ressortir les mots chantés' },
    { id: 'action', label: 'Faire comprendre une action sans changer de lieu' },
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
