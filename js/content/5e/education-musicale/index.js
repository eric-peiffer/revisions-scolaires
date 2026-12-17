import { soundExample } from '../../../sound-example.js';
import { chapter, lesson, question } from '../outils.js';
import { reconstruction, reponsesRythmiques, miseEnScene } from './ateliers.js';

const subject = 'education-musicale';

const ecoute = [
  question('Dans quelle direction évolue le motif de trois notes ?',
    'Il monte', ['Il descend', 'Il répète la même hauteur'],
    'Les notes deviennent progressivement plus aiguës : le contour du motif monte.',
    soundExample([[262, 0.3], [330, 0.3], [392, 0.3]], 'De gauche à droite : do, mi, sol.')),
  question('Ce motif répète la même note. Où tombe la note tenue plus longtemps que les autres ?',
    'À la deuxième attaque', ['À la première attaque', 'À la troisième attaque'],
    'La deuxième note dure le double des autres. Une seule attaque suffit pour tenir un son plus longtemps.',
    soundExample([[330, 0.2], [330, 0.4], [330, 0.2]], 'Chaque ● marque une attaque et chaque ▬ représente la même durée : ●▬ | ●▬▬ | ●▬.')),
  question('La même flûte joue deux versions d’une phrase. Les notes sont dans le même ordre, mais dans la seconde version chaque battement passe deux fois plus vite. Que doit faire un accompagnateur pour suivre cette version ?',
    'Rapprocher ses battements sans changer de hauteur.', ['Jouer les notes une octave plus haut à la même vitesse.', 'Jouer plus fort sans changer la vitesse.'],
    'Le tempo augmente : les battements sont plus rapprochés. Changer les hauteurs ou le volume ne règle pas ce décalage.'),
  question('La basse joue « do do sol | do do sol | do do sol », pendant que la voix chante « mi ré do | fa mi ré | sol fa mi ». Quelle partie peux-tu reprendre à l’identique pour accompagner un quatrième groupe de notes ?',
    'Le motif de basse « do do sol »', ['Les trois premières notes de la voix', 'Les trois dernières notes de la voix'],
    'La basse répète le même motif : c’est un <b>ostinato</b>. Les groupes de notes de la voix changent.'),
];

const bolero = {
  title: 'Boléro : ce qui revient, ce qui change',
  source: 'Maurice Ravel, Boléro (1928). Guide d’écoute pédagogique.',
  text: 'Ravel compose le <i>Boléro</i> en 1928 pour un ballet. La caisse claire reprend le même rythme. Deux mélodies reviennent et circulent entre des instruments différents : la flûte expose la première, puis la clarinette la reprend. Au fil de l’œuvre, l’orchestre joue de plus en plus fort sans que ce crescendo repose sur une accélération.',
  questions: [
    question('Quel instrument permet de suivre le rythme répété dès le début du Boléro ?',
      'La caisse claire', ['La flûte', 'La clarinette'],
      'La caisse claire fait entendre le motif rythmique répété. Les instruments qui jouent la mélodie peuvent changer pendant qu’il continue.'),
    question('Que change le passage de la flûte à la clarinette quand la première mélodie revient ?',
      'Le timbre de la mélodie', ['L’ordre des notes de la mélodie', 'La mélodie devient un solo de caisse claire'],
      'La mélodie se reconnaît, mais sa couleur change avec l’instrument. C’est un choix d’<b>orchestration</b>.'),
    question('Quel commentaire d’écoute distingue correctement volume et vitesse ?',
      'Le volume augmente, sans accélération nécessaire de la pulsation', ['Le volume baisse à mesure que la pulsation accélère', 'Ravel ajoute une pulsation à chaque reprise pour jouer plus fort'],
      'Un <b>crescendo</b> concerne l’intensité sonore. Une accélération concerne le tempo : les deux peuvent varier indépendamment.'),
  ],
};

const interpretation = [
  question('Quatre chanteurs doivent reprendre ensemble après deux temps silencieux. Quel repère les aide ?',
    'Compter les deux temps intérieurement et suivre le geste de reprise', ['Faire chacun une pause de la durée qui lui convient', 'Attendre la première note sans garder la pulsation'],
    'Le silence fait partie du temps musical. La pulsation intérieure et un geste commun permettent une reprise ensemble.'),
  question('Dans un canon, le premier groupe commence seul et le second entre plus tard. Quelle partie le second chante-t-il ?',
    'La même mélodie, en partant de son début', ['La note que chante le premier groupe au moment de l’entrée', 'Une mélodie entièrement différente'],
    'Dans un <b>canon</b>, on imite une mélodie avec un décalage. Les mêmes phrases se superposent à des moments différents.'),
  question('Tu veux faire ressortir la fin d’une phrase chantée sans modifier les notes. Que peux-tu essayer avec le groupe ?',
    'Choisir une nuance et comparer le résultat à une version uniforme', ['Réécrire la mélodie avec d’autres notes', 'Garder uniquement l’accompagnement'],
    'Modifier la <b>nuance</b> est un choix d’interprétation : une même mélodie peut recevoir un relief différent.'),
  question('Deux groupes frappent en même temps sur les temps 1 et 3. B décale chacune de ses frappes d’un temps plus tard. Sur quels temps entend-on les deux groupes ensemble ?',
    'Sur aucun temps', ['Sur les temps 1 et 3', 'Sur les temps 2 et 4'],
    'A frappe toujours aux temps 1 et 3. B frappe désormais aux temps 2 et 4 : les deux groupes alternent.'),
];

const atelier = {
  title: 'Préparer un refrain avec deux groupes',
  source: 'Situation de création collective.',
  text: 'Le groupe A chante un refrain. Le groupe B l’accompagne avec un court motif de frappements. À la première répétition, les syllabes du refrain sont couvertes. À la deuxième, B frappe moins fort ; le refrain s’entend. Les groupes veulent aussi une fin nette, tous ensemble.',
  questions: [
    question('Quel indice précis justifie de préférer la deuxième version si le but est de comprendre le texte ?',
      'Les syllabes du refrain sont mieux audibles', ['Il y a encore deux groupes', 'La mélodie du refrain est toujours la même'],
      'Un avis s’appuie sur ce que l’on entend et sur l’intention annoncée. Ici, l’équilibre des intensités rend la voix plus lisible.'),
    question('Quel retour sera le plus utile pour améliorer l’accompagnement ?',
      '« Sur le premier vers, les frappes masquent les mots : essayons plus doux. »',
      ['« On pourrait changer la chanson. »', '« Le motif de frappements est court. »'],
      'Le retour situe un passage, décrit l’effet entendu et propose un essai que le groupe peut comparer à la version précédente.'),
    question('Comment préparer une fin commune lors de la répétition ?',
      'Convenir d’un dernier temps et d’un signal de fin, puis les essayer ensemble', ['Laisser chaque groupe choisir son dernier temps en jouant', 'Attendre que la salle devienne silencieuse pour donner le signal'],
      'Un repère partagé permet de coordonner l’arrêt. Tester la fin seule aide à entendre si les deux groupes s’arrêtent ensemble.'),
  ],
};

const scene = [
  question('Deux interprètes chantent le même texte : l’un appuie certains mots et laisse des silences, l’autre chante tout au même niveau. Quel indice permet de discuter de leur effet dramatique ?',
    'La façon dont les accents et les pauses mettent certains mots en relief', ['La longueur du titre de la scène', 'Le nombre de spectateurs dans la salle'],
    'Les choix d’accentuation et de silence changent ce que l’oreille remarque. Ce sont des indices précis pour argumenter.'),
  question('Dans une scène chantée, la partie instrumentale continue pendant le silence de la voix. Quelle proposition d’écoute est la plus utile pour décrire ce passage ?',
    'Repérer ce que les instruments font entendre quand la voix s’interrompt', ['Ne relever que le nombre de chanteurs', 'Considérer tout le passage comme un silence'],
    'Une partie peut se taire dès que d’autres restent audibles. Séparer les parties aide à expliquer leurs rôles dans la scène.'),
  question('Le texte dit que le personnage hésite avant de lancer son appel. Quelle mise en musique peut rendre cette hésitation perceptible avant le premier mot ?',
    'Deux départs très courts, séparés par un silence, puis l’appel.', ['Un accompagnement régulier qui ne s’interrompt jamais avant l’appel.', 'Une accélération continue qui se poursuit pendant l’appel.'],
    'Les deux départs interrompus peuvent suggérer un élan retenu. La régularité ou l’accélération continue ne produisent pas le même effet.'),
  question('Lors d’un essai de mise en musique, tu veux transformer une réplique en un appel inquiet. Quel choix peux-tu mettre à l’épreuve puis discuter ?',
    'Accentuer un mot et marquer une pause juste après', ['Changer seulement le titre sur la feuille', 'Noter le nombre de pupitres dans la salle'],
    'En variant l’accent et la pause, on modifie le relief du texte. Deux versions permettent de discuter de l’effet produit.'),
];

const orfeo = {
  title: 'L’Orfeo : une scène chantée à la cour de Mantoue',
  source: 'Claudio Monteverdi et Alessandro Striggio, L’Orfeo (1607). Repère d’histoire des arts.',
  text: '<i>L’Orfeo</i> est présenté en 1607 à Mantoue, dans le milieu de la cour des Gonzague. Monteverdi compose la musique sur un texte de Striggio. Dans « Possente spirto », Orphée chante pour convaincre Charon de le laisser franchir le fleuve des Enfers. Sa voix est ornée et des interventions instrumentales ponctuent le chant.',
  questions: [
    question('Quel rôle joue le chant d’Orphée dans cette scène ?',
      'Il cherche à persuader Charon', ['Il annonce le retour d’Orphée à Mantoue', 'Il explique le nom de chaque instrument au public'],
      'Le chant est une action dans le récit : Orphée tente de convaincre Charon pour poursuivre sa quête.'),
    question('Quelles contributions la fiche distingue-t-elle dans la création de L’Orfeo ?',
      'Le texte de Striggio et la musique de Monteverdi', ['Deux mélodies composées séparément par Charon', 'Le texte de Monteverdi et la musique de Striggio'],
      'Le texte chanté est un <b>livret</b>. Striggio l’écrit et Monteverdi le met en musique : spectacle, poésie et musique se rencontrent.'),
    question('Quel indice rattache cet opéra à la vie artistique des cours au début du XVIIe siècle ?',
      'Sa présentation dans le milieu de la cour des Gonzague à Mantoue',
      ['La présence d’un fleuve dans l’histoire', 'Le fait qu’Orphée soit un personnage de la mythologie'],
      'Le récit vient d’un mythe antique ; sa mise en musique et sa représentation à Mantoue témoignent de la vie artistique des cours au début du XVIIe siècle.'),
  ],
};

export default [
  chapter(subject, 'musique-ecoute', 'Entendre les motifs et comparer les sons', 'Musique 1', [
    lesson('musique-ecoute-motifs', 'Comparer hauteur, durée et timbre', 'sound', 'quiz', { questions: ecoute, count: 4 }),
    lesson('musique-ecoute-bolero', 'Suivre une répétition chez Ravel', 'file', 'doc', { docs: [bolero], count: 1 }),
  ], 'Les motifs sonores sont des exemples originaux avec repère écrit. La fiche de Ravel prépare l’écoute d’un enregistrement en classe : elle ne contient pas l’œuvre.', [
    lesson('musique-ecoute-reconstruction', 'Reconstituer un motif entendu', 'sound', 'builder', reconstruction),
  ]),
  chapter(subject, 'musique-creation', 'Interpréter et créer en groupe', 'Musique 2', [
    lesson('musique-creation-pulsation', 'Entrer, varier et répondre', 'clock', 'quiz', { questions: interpretation, count: 4 }),
    lesson('musique-creation-refrain', 'Améliorer une interprétation collective', 'file', 'doc', { docs: [atelier], count: 1 }),
  ], 'En classe, chante ou joue deux versions d’un refrain, puis justifie le choix du groupe à partir de ce qui s’entend. Le jeu prépare la répétition ; il ne valide ni le chant ni le jeu collectif.', [
    lesson('musique-creation-reponse', 'Écrire une réponse rythmique', 'music', 'builder', reponsesRythmiques),
  ]),
  chapter(subject, 'musique-scene', 'Raconter et argumenter par le son', 'Musique 3', [
    lesson('musique-scene-intentions', 'Relier des choix sonores à un récit', 'sound', 'quiz', { questions: scene, count: 4 }),
    lesson('musique-scene-orfeo', 'Découvrir L’Orfeo à la cour de Mantoue', 'file', 'doc', { docs: [orfeo], count: 1 }),
  ], 'Repère d’histoire des arts : Le sacre de l’artiste (XIVe–début du XVIIe siècle). En classe, compare des interprétations de la scène et argumente à partir d’un passage écouté. Les œuvres proposées sont des exemples.', [
    lesson('musique-scene-regie', 'Préparer les effets d’une scène', 'sound', 'sort', miseEnScene),
  ]),
];
