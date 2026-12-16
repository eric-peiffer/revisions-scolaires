import { soundExample } from '../../sound-example.js';
import { chapter, document, lesson, order, question, quiz, words } from './outils.js';

const subject = 'education-musicale';

// Short original motifs, heard before reconstructing their pitch contour one move at a time.
const contours = [
  [[262, 330, 330, 294], 'monte reste descend', 'Positions de la première à la quatrième note : 1, 3, 3, 2 (1 est le plus grave).'],
  [[392, 330, 262, 294], 'descend descend monte', 'Positions : 4, 3, 1, 2 (1 est le plus grave).', ['reste', 'reste']],
  [[294, 294, 330, 392], 'reste monte monte', 'Positions : 2, 2, 3, 4 (2 est plus grave que 3 et 4).', ['descend', 'descend']],
].map(([notes, answer, alternative, extra]) => ({
  prompt: `Écoute les quatre notes. Assemble les trois déplacements de hauteur, du premier au dernier.${soundExample(notes.map((frequency) => [frequency, 0.38]), alternative)}`,
  answer,
  extra,
  explain: `Compare les hauteurs deux par deux : ${answer.split(' ').join(' → ')}. Une note identique conserve la même hauteur.`,
}));

const comparer = [
  question(`Écoute les deux accords arpégés. Lequel sonne en mode mineur ?${soundExample([[262, 0.35], [330, 0.35], [392, 0.5], [0, 0.4], [262, 0.35], [311, 0.35], [392, 0.5]], 'Premier arpège : do, mi, sol. Second arpège : do, mi bémol, sol. Seule la note du milieu change, abaissée d’un demi-ton dans le second.')}`,
    'Le second', ['Le premier', 'Aucun des deux'],
    'Le second arpège contient une <b>tierce mineure</b> (do – mi bémol). Le mode ne se déduit pas du tempo mais des intervalles.'),
  question(`Les notes répétées de cet extrait se rapprochent peu à peu. Quel terme décrit ce changement ?${soundExample([[440, 0.15], [0, 0.45], [440, 0.15], [0, 0.35], [440, 0.15], [0, 0.25], [440, 0.15], [0, 0.15], [440, 0.15], [0, 0.08], [440, 0.15]], 'Six notes identiques. L’espace entre elles diminue : ●———●——●—●-●●.')}`,
    'Un accelerando', ['Un crescendo', 'Une modulation'],
    'L’<b>accelerando</b> est une accélération du tempo. Le crescendo concerne l’intensité et la modulation le changement de tonalité.'),
  question('Deux versions d’un même chant : l’une a cappella, l’autre accompagnée par une guitare. Quel critère précis peut-on comparer ?',
    'L’effectif et l’accompagnement', ['La date de naissance du compositeur', 'Le nombre de couplets imprimés'],
    'L’<b>effectif</b> désigne les voix et instruments présents. <i>A cappella</i> signifie sans accompagnement instrumental.'),
  question('Une mélodie est jouée une première fois puis reprise une quarte plus haut. Qu’est-ce qui reste identique ?',
    'Le dessin mélodique et le rythme', ['La hauteur de chaque note', 'L’instrument utilisé obligatoirement'],
    'En <b>transposant</b>, on décale toutes les hauteurs du même intervalle : le contour et le rythme sont conservés.'),
  question('Dans un extrait, la musique alterne un soliste et tout l’orchestre. Comment décrire ce procédé ?',
    'Une alternance soliste / tutti', ['Un unisson permanent', 'Un bourdon tenu'],
    'Le <b>tutti</b> fait entendre tous les musiciens. Son alternance avec un soliste crée des contrastes de masse sonore.'),
  question('Pour comparer deux enregistrements d’une même œuvre, quelle démarche est la plus rigoureuse ?',
    'Choisir les mêmes passages et relever tempo, nuances et timbres', ['Comparer seulement les pochettes des disques', 'Préférer automatiquement le plus récent'],
    'Comparer exige des <b>critères communs</b> appliqués aux mêmes moments de l’œuvre.'),
];

const reich = {
  title: 'Clapping Music : deux mains, un décalage',
  source: 'Steve Reich, Clapping Music (1972). Fiche d’écoute pédagogique.',
  text: 'Le compositeur américain Steve Reich écrit <i>Clapping Music</i> pour deux interprètes qui frappent dans leurs mains, sans autre instrument. Le premier répète le même motif rythmique du début à la fin. Le second joue d’abord le même motif, puis, après un certain nombre de répétitions, le décale d’une croche. Les décalages se succèdent jusqu’à ce que les deux parties se retrouvent alignées comme au départ. On rattache ce type de musique à la musique répétitive.',
  questions: [
    question('Quelle partie reste fixe pendant toute la pièce ?',
      'Celle du premier interprète', ['Celle du second interprète', 'Aucune des deux'],
      'La partie fixe sert de repère : c’est par rapport à elle qu’on entend les décalages de l’autre.'),
    question('Qu’est-ce qui crée des combinaisons rythmiques nouvelles alors que le motif ne change pas ?',
      'Le décalage progressif entre les deux parties', ['L’ajout d’instruments à percussion', 'Une accélération régulière du tempo'],
      'En superposant un motif à lui-même avec un décalage, Reich obtient des rythmes résultants différents.'),
    question('À quel courant du XXe siècle associe-t-on cette œuvre ?',
      'La musique répétitive', ['L’opéra baroque', 'Le chant grégorien'],
      'La <b>musique répétitive</b> (années 1960-1970) construit des pièces à partir de motifs répétés qui évoluent lentement.'),
  ],
};

const creation = [
  question('Ton groupe crée une pièce de percussions corporelles. Comment vérifier que tout le monde garde le même tempo ?',
    'S’appuyer sur une pulsation commune donnée au départ', ['Laisser chacun choisir sa vitesse', 'Accélérer dès qu’on se trompe'],
    'Une <b>pulsation de référence</b> partagée (compte, geste) permet de jouer ensemble.'),
  question('Pour écrire la structure de votre création, vous notez A – B – A. Que signifie ce schéma ?',
    'Une première partie revient après une partie contrastée', ['Trois parties toutes différentes', 'Une seule partie jouée trois fois'],
    'La forme <b>ABA</b> (ou forme ternaire) repose sur un retour après un contraste.'),
  question('Pendant l’interprétation d’un chant, le chef ouvre lentement les mains vers l’extérieur. Quelle indication donne-t-il probablement ?',
    'Augmenter progressivement l’intensité', ['S’arrêter immédiatement', 'Chanter une octave plus bas'],
    'Les gestes de direction indiquent départs, arrêts et <b>nuances</b>. Le geste s’ouvre souvent pour un crescendo.'),
  question('Votre groupe enregistre sa création puis l’écoute. Quel est l’intérêt principal de cette écoute ?',
    'Repérer des points précis à améliorer et en discuter', ['Vérifier seulement que le micro fonctionne', 'Éviter de répéter'],
    'L’<b>écoute critique</b> de sa propre production permet d’argumenter des choix et de les ajuster.'),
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
    title: 'Construire une courte pièce sur un ostinato',
    steps: ['Inventer un motif rythmique court', 'Le répéter pour en faire un ostinato', 'Superposer une mélodie ou un texte', 'Prévoir un début et une fin nets'],
    explain: 'L’ostinato sert de base stable. Les ajouts se construisent par-dessus, puis la forme est fixée.',
  },
  {
    title: 'Préparer un commentaire d’écoute argumenté',
    steps: ['Situer l’extrait : titre, compositeur, date', 'Décrire ce que l’on entend avec le vocabulaire précis', 'Relier ces éléments à un effet produit', 'Donner un avis justifié'],
    explain: 'Un commentaire va de la description à l’interprétation : l’avis s’appuie sur des éléments entendus.',
  },
];

const repere = [
  question('Pourquoi relie-t-on une œuvre musicale à son contexte historique ?',
    'Le contexte éclaire les intentions et les conditions de création', ['Le contexte remplace l’écoute de l’œuvre', 'Le contexte détermine la note du devoir'],
    'Situer une œuvre aide à comprendre pourquoi elle a été composée ainsi, sans dispenser de l’écouter.'),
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
    question('Quel élément sonore de la nature Messiaen imite-t-il dans cette œuvre ?',
      'Des chants d’oiseaux', ['Le bruit des machines d’usine', 'Des sirènes de bateaux'],
      'Ornithologue passionné, Messiaen transcrit des <b>chants d’oiseaux</b> pour les instruments.'),
    question('Quel lien peut-on établir entre cette œuvre et la Seconde Guerre mondiale ?',
      'Elle est composée en captivité et créée dans un camp pendant le conflit', ['Elle célèbre la fin de la guerre en 1945', 'Elle a été écrite avant 1914'],
      'Créée en 1941 au Stalag VIII-A, l’œuvre témoigne de la vie artistique malgré la captivité.'),
  ],
};

const vocabulaire = [
  ['Remets en ordre la définition du timbre.', 'Le timbre est la couleur du son.', 'Le <b>timbre</b> permet de distinguer deux instruments qui jouent la même note.'],
  ['Remets en ordre la définition de la nuance.', 'La nuance indique l’intensité du son.', 'Piano, forte, crescendo ou decrescendo sont des indications de <b>nuance</b>.'],
  ['Remets en ordre la définition du tempo.', 'Le tempo est la vitesse de la pulsation.', 'On l’indique en battements par minute ou par des termes comme lento ou allegro.'],
  ['Remets en ordre la définition de l’ostinato.', 'Un ostinato est un motif répété.', 'L’<b>ostinato</b> revient obstinément, souvent sous une partie qui évolue.'],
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
      words('musique-histoire-vocabulaire', 'Réviser le vocabulaire d’écoute', vocabulaire),
    ]),
];
