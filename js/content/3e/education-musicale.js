import { soundExample } from '../../sound-example.js';
import { chapter, document, lesson, order, pairs, question, quiz } from './outils.js';

const subject = 'education-musicale';

// Short original motifs, heard before reconstructing their pitch contour one move at a time.
const contours = [
  [[262, 330, 330, 294], 'monte reste descend', 'Positions de la première à la quatrième note : 1, 3, 3, 2 (1 est le plus grave).',
    undefined, ['monte → monte → monte', 'monte → reste → monte', 'monte → descend → reste']],
  [[392, 330, 262, 294], 'descend descend monte', 'Positions : 4, 3, 1, 2 (1 est le plus grave).',
    ['reste', 'reste'], ['descend → descend → descend', 'descend → monte → descend', 'monte → monte → descend']],
  [[294, 294, 330, 392], 'reste monte monte', 'Positions : 2, 2, 3, 4 (2 est plus grave que 3 et 4).',
    ['descend', 'descend'], ['monte → monte → monte', 'monte → monte → reste', 'reste → descend → descend']],
].map(([notes, answer, alternative, extra, wrong]) => {
  const sound = soundExample(notes.map((frequency) => [frequency, 0.38]), alternative);
  const direction = answer.split(' ').join(' → ');
  const explain = `Compare chaque note à la précédente : ${direction}. Deux notes identiques donnent « reste ».`;
  return {
    prompt: `Écoute les quatre notes. Assemble les trois déplacements de hauteur, du premier au dernier.${sound}`,
    answer, extra, explain,
    review: question(`Quel contour décrit les trois déplacements successifs de hauteur ?${sound}`, direction, wrong, explain),
  };
});

const comparer = [
  question(`Écoute les deux arpèges. Lequel fait entendre un accord mineur ?${soundExample([[262, 0.35], [330, 0.35], [392, 0.5], [0, 0.4], [262, 0.35], [311, 0.35], [392, 0.5]], 'Premier arpège : do, mi, sol. Second arpège : do, mi bémol, sol. Seule la note du milieu change, abaissée d’un demi-ton dans le second.')}`,
    'Le second', ['Le premier', 'Aucun des deux'],
    'La tierce au-dessus de do vaut trois demi-tons avec mi bémol : c’est une <b>tierce mineure</b>. Avec mi naturel, elle vaut quatre demi-tons et l’accord est majeur.'),
  question(`Écoute les six notes répétées. Quel changement entends-tu ?${soundExample([[440, 0.15], [0, 0.45], [440, 0.15], [0, 0.35], [440, 0.15], [0, 0.25], [440, 0.15], [0, 0.15], [440, 0.15], [0, 0.08], [440, 0.15]], 'Même note et même volume. Intervalles de temps entre les départs, en secondes : 0,76 ; 0,66 ; 0,56 ; 0,46 ; 0,39.')}`,
    'Un accelerando', ['Un crescendo', 'Une modulation'],
    'L’<b>accelerando</b> est une accélération du tempo. Le crescendo concerne l’intensité et la modulation le changement de tonalité.'),
  question('Dans les deux versions d’un chant, on entend les mêmes quatre voix. Dans la seconde seulement, une guitare joue. Quelle observation est justifiée ?',
    'L’effectif change sans que le nombre de chanteurs change', ['La seconde version a une voix de plus au lieu d’un instrument', 'Les deux versions sont a cappella puisque les quatre voix sont présentes'],
    'L’<b>effectif</b> comprend les voix et les instruments. Seule la première version est <i>a cappella</i>, c’est-à-dire sans accompagnement instrumental.'),
  question('Une mélodie est jouée une première fois puis reprise une quarte plus haut. Qu’est-ce qui reste identique ?',
    'Le dessin mélodique et le rythme', ['La hauteur de chaque note', 'L’instrument utilisé obligatoirement'],
    'En <b>transposant</b>, on décale toutes les hauteurs du même intervalle : le contour et le rythme sont conservés.'),
  question('Dans un extrait, la musique alterne un soliste et tout l’orchestre. Comment décrire ce procédé ?',
    'Une alternance soliste / tutti', ['Un unisson permanent', 'Un bourdon tenu'],
    'Le <b>tutti</b> fait entendre tous les musiciens. Son alternance avec un soliste crée des contrastes de masse sonore.'),
  question('Tu veux vérifier si une interprétation accélère davantage que l’autre avant le refrain. Quelles mesures faut-il comparer ?',
    'La pulsation au début et à la fin du même passage, dans les deux versions', ['La pulsation au début du passage dans la première et à la fin dans la seconde', 'La durée totale des deux enregistrements uniquement'],
    'Comparer exige des <b>critères communs</b> appliqués aux mêmes moments de l’œuvre.'),
];

const reich = {
  title: 'Clapping Music : deux mains, un décalage',
  source: 'Steve Reich, Clapping Music (1972). Fiche d’écoute pédagogique.',
  text: 'Le compositeur américain Steve Reich écrit <i>Clapping Music</i> pour deux interprètes qui frappent dans leurs mains, sans autre instrument. Le premier répète le même motif rythmique du début à la fin. Le second joue d’abord le même motif, puis, après un certain nombre de répétitions, le décale d’une croche. Les décalages se succèdent jusqu’à ce que les deux parties se retrouvent alignées comme au départ.',
  questions: [
    question('Un troisième interprète doit marquer le début de chaque répétition au même moment pendant toute la pièce. Sur quelle partie peut-il s’appuyer ?',
      'Celle du premier interprète', ['Celle du second interprète', 'Les frappes où les deux jouent ensemble'],
      'La partie fixe sert de repère : c’est par rapport à elle qu’on entend les décalages de l’autre.'),
    question('Qu’est-ce qui crée des combinaisons rythmiques nouvelles alors que le motif ne change pas ?',
      'Le décalage progressif entre les deux parties', ['L’ajout d’instruments à percussion', 'Une accélération régulière du tempo'],
      'En superposant un motif à lui-même avec un décalage, Reich obtient des rythmes résultants différents.'),
    question('Pour créer votre propre pièce sur le principe de Reich, que faudrait-il préserver même avec un autre motif ?',
      'Deux répétitions du motif superposées, dont l’une se décale par étapes', ['Deux motifs différents qui changent entièrement à chaque répétition', 'Deux répétitions du motif qui accélèrent ensemble sans se décaler'],
      'La <b>musique répétitive</b> construit ici une évolution en changeant le rapport entre deux lignes, sans remplacer le motif.'),
  ],
};

const creation = [
  question('Ton groupe crée une pièce de percussions corporelles. Comment vérifier que tout le monde garde le même tempo ?',
    'S’appuyer sur une pulsation commune donnée au départ', ['Laisser chacun choisir sa vitesse', 'Accélérer dès qu’on se trompe'],
    'Une <b>pulsation de référence</b> partagée (compte, geste) permet de jouer ensemble.'),
  question('Pour écrire la structure de votre création, vous notez A – B – A. Que signifie ce schéma ?',
    'Une première partie revient après une partie contrastée', ['Trois parties toutes différentes', 'Une seule partie jouée trois fois'],
    'La forme <b>ABA</b> (ou forme ternaire) repose sur un retour après un contraste.'),
  question('Sur la partition, un signe &lt; s’étend sous quatre mesures et la vitesse ne change pas. Que doivent coordonner les chanteurs ?',
    'Une augmentation progressive de l’intensité sur les quatre mesures', ['Une attaque plus forte au début, puis rester au même volume', 'Une accélération progressive sans changer le volume'],
    'Le signe <b>crescendo</b> ressemble à un éventail qui s’ouvre : le son grandit progressivement. La pulsation reste stable.'),
  question('À l’enregistrement, les percussions masquent la voix seulement au retour du refrain. Quel ajustement pouvez-vous essayer avant de réécouter ?',
    'Alléger les frappes à ce moment sans changer la pulsation', ['Ralentir l’introduction sans toucher au refrain', 'Renforcer le volume de toutes les parties en même temps'],
    'L’<b>écoute critique</b> repère où l’équilibre se perd. Baisser les percussions au refrain cible ce problème sans déplacer les entrées.'),
  question('Tu dois justifier le choix d’un tempo lent pour un passage. Quel argument est recevable ?',
    'Le tempo lent soutient le caractère calme recherché dans ce passage', ['Le tempo lent est toujours meilleur', 'Un tempo lent évite de compter'],
    'Un argument relie un élément musical à une <b>intention expressive</b> précise.'),
];

const projet = [
  {
    title: 'Mener un projet d’interprétation collective',
    steps: ['Écouter et analyser le modèle', 'Répartir les voix ou les parties', 'Répéter par groupes puis ensemble', 'Interpréter devant un public', 'Écouter l’enregistrement et en tirer un bilan'],
    explain: 'Le projet part de l’écoute, passe par le travail des parties, puis s’achève par une prestation et un retour critique.',
  },
  {
    title: 'Construire une courte pièce sur un ostinato, puis décider où faire entrer et sortir chacune des deux parties.',
    steps: ['Inventer un motif rythmique court', 'Le répéter pour en faire un ostinato', 'Superposer une mélodie ou un texte', 'Écouter les deux parties et fixer leurs entrées et leurs sorties'],
    explain: 'L’ostinato sert de base stable. Les ajouts se construisent par-dessus, puis la forme est fixée.',
  },
  {
    title: 'Construire le commentaire de la référence de l’extrait jusqu’à l’avis : l’effet et le jugement devront s’appuyer sur les observations.',
    steps: ['Situer l’extrait : titre, compositeur, date', 'Décrire ce que l’on entend avec le vocabulaire précis', 'Relier ces éléments à un effet produit', 'Donner un avis justifié'],
    explain: 'Un commentaire va de la description à l’interprétation : l’avis s’appuie sur des éléments entendus.',
  },
];

const repere = [
  question('Une chanson est composée pour être reprise en chœur lors d’une manifestation. Quel choix musical est particulièrement cohérent avec cette destination ?',
    'Un refrain bref, répété sur la même mélodie', ['Un refrain dont la mélodie change à chaque retour', 'Un long solo improvisé à la place du refrain'],
    'Le contexte éclaire les choix musicaux : un refrain stable et court est plus facile à mémoriser et à reprendre ensemble.'),
  question('Une chanson engagée dénonce une guerre. Quel élément faut-il analyser pour en comprendre le message ?',
    'Le texte et la façon dont la musique le met en valeur', ['Uniquement la tonalité', 'Seulement la durée totale'],
    'Dans une chanson, texte, mélodie, accompagnement et interprétation agissent ensemble.'),
  question('Au XXe siècle, certains compositeurs utilisent des sons enregistrés et transformés. Comment appelle-t-on cette pratique née en France à la fin des années 1940 ?',
    'La musique concrète', ['Le chant grégorien', 'La fugue baroque'],
    'Pierre Schaeffer fonde la <b>musique concrète</b> en 1948 : on compose avec des sons enregistrés que l’on transforme.'),
];

const messiaen = {
  title: 'Quatuor pour la fin du Temps : composer en captivité',
  source: 'Olivier Messiaen, Quatuor pour la fin du Temps, créé le 15 janvier 1941 au Stalag VIII-A (Görlitz). Repère d’histoire des arts.',
  text: 'Fait prisonnier en 1940, Olivier Messiaen compose en captivité une œuvre pour les instruments disponibles parmi les détenus : clarinette, violon, violoncelle et piano. L’œuvre est créée devant des prisonniers et des gardiens. Messiaen y imite notamment des chants d’oiseaux et utilise des rythmes qui échappent à une pulsation régulière.',
  questions: [
    question('Pourquoi l’effectif de l’œuvre est-il inhabituel ?',
      'Messiaen écrit pour les instruments disponibles parmi les prisonniers', ['Il veut imiter un orchestre symphonique complet', 'Il écrit pour quatre chanteurs a cappella'],
      'Les conditions de création imposent l’effectif : clarinette, violon, violoncelle et piano.'),
    question('Quel passage pourrait illustrer les deux procédés décrits dans la fiche ?',
      'De brefs appels évoquant des oiseaux, espacés de façon irrégulière', ['De brefs appels évoquant des oiseaux, placés sur une pulsation régulière', 'Des accords tenus sans appels d’oiseaux, espacés de façon irrégulière'],
      'Les appels évoquent les <b>chants d’oiseaux</b> ; leur espacement irrégulier illustre une écriture qui échappe à une pulsation stable.'),
    question('Quel lien peut-on établir entre cette œuvre et la Seconde Guerre mondiale ?',
      'Elle est composée en captivité et créée dans un camp pendant le conflit', ['Elle célèbre la fin de la guerre en 1945', 'Elle a été écrite avant 1914'],
      'Créée en 1941 au Stalag VIII-A, l’œuvre témoigne de la vie artistique malgré la captivité.'),
  ],
};

const vocabulaire = [
  ['Une flûte remplace un violon sur la même note, au même volume.', 'Changement de timbre', 'Le <b>timbre</b> permet de distinguer deux instruments même s’ils jouent la même note.'],
  ['La flûte tient le même la, mais le son devient de plus en plus fort.', 'Changement de nuance', 'Le volume augmente sans changer la hauteur : c’est un <b>crescendo</b>.'],
  ['La pulsation passe de 60 à 90 battements par minute.', 'Changement de tempo', 'Le <b>tempo</b> est la vitesse de la pulsation ; ici les battements se rapprochent.'],
  ['Un motif court à la basse revient à l’identique sous une mélodie qui évolue.', 'Ostinato', 'C’est le motif répété qui forme l’<b>ostinato</b>, même si la mélodie se renouvelle.'],
];

export default [
  chapter(subject, 'musique-comparer', 'Écouter et comparer', 'Musique 1',
    'Écouter, comparer, construire une culture musicale : hauteur, mode, tempo, effectif, transposition et musique répétitive. Les exemples sonores sont générés par l’appareil, avec un repère écrit si le son n’est pas disponible ; la fiche sur Reich prépare l’écoute en classe.', [
      quiz('musique-comparer-criteres', 'Comparer avec des critères précis', comparer),
      document('musique-comparer-reich', 'Analyser Clapping Music de Steve Reich', [reich]),
    ], [
      lesson('musique-comparer-contours', 'Reconstruire le contour d’un motif', 'music', 'builder', { items: contours, count: 3 }),
    ]),
  chapter(subject, 'musique-projet', 'Interpréter, créer et argumenter', 'Musique 2',
    'Explorer, imaginer, créer et produire ; échanger, partager, argumenter. Le jeu prépare un projet collectif : il ne remplace ni la pratique vocale ni sa préparation en classe.', [
      quiz('musique-projet-choix', 'Faire et justifier des choix musicaux', creation),
      order('musique-projet-etapes', 'Ordonner un projet musical', projet),
    ]),
  chapter(subject, 'musique-histoire', 'Musique et histoire des arts', 'Musique 3',
    'Histoire des arts : relier une œuvre à son contexte, du XXe siècle à aujourd’hui. Les œuvres proposées sont des exemples à écouter en classe.', [
      quiz('musique-histoire-contextes', 'Situer une œuvre dans son contexte', repere),
      document('musique-histoire-messiaen', 'Découvrir le Quatuor de Messiaen', [messiaen]),
      pairs('musique-histoire-vocabulaire', 'Réviser le vocabulaire d’écoute', 'Associe chaque description à ce qui se passe dans la musique.', vocabulaire),
    ]),
];
