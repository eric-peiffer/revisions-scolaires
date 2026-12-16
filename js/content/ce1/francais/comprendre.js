import { chapter, lesson, question } from './format.js';

function document(title, text, questions) {
  return { title, text, questions: questions.map(([prompt, right, first, second, explain]) =>
    question(prompt, right, [first, second], explain)) };
}

const details = [
  document('Une écharpe perdue', 'Mardi, Zoé a perdu son écharpe jaune dans la cour. Yanis la retrouve près du banc. Il la rend à Zoé à la fin de la récréation.', [
    ['Quel jour Zoé perd-elle son écharpe ?', 'Mardi', 'Mercredi', 'Vendredi', 'Le premier mot du texte est « Mardi ».'],
    ['Où est l’écharpe quand Yanis la trouve ?', 'Près du banc', 'Sous la table', 'Dans le cartable', 'Relis la deuxième phrase : « près du banc ».'],
    ['Quand Yanis rend-il l’écharpe ?', 'À la fin de la récréation', 'Avant la classe', 'Pendant le repas', 'Le moment est donné à la fin du texte.'],
  ]),
  document('La visite de la ferme', 'Vendredi, la classe prend le car pour aller à la ferme. Les enfants nourrissent les poules avec du grain. Avant de partir, ils caressent un petit âne.', [
    ['Comment les enfants vont-ils à la ferme ?', 'En car', 'À pied', 'En train', 'La première phrase dit que la classe prend le car.'],
    ['Que donnent-ils aux poules ?', 'Du grain', 'Du foin', 'Des feuilles', 'Le texte dit : « avec du grain ».'],
    ['Quel animal les enfants caressent-ils ?', 'Un âne', 'Une chèvre', 'Un lapin', 'La dernière phrase parle d’un petit âne.'],
  ]),
  document('La boîte à livres', 'Une boîte à livres se trouve devant la mairie. On peut y prendre un livre ou en déposer un. Nora y laisse un album sur les étoiles et choisit un livre de recettes.', [
    ['Où se trouve la boîte ?', 'Devant la mairie', 'Devant l’école', 'Derrière la poste', 'Le lieu est donné dès la première phrase.'],
    ['Quel album Nora laisse-t-elle ?', 'Un album sur les étoiles', 'Un album sur les chats', 'Un album sur les châteaux', '« Y laisse » indique ce que Nora dépose : l’album sur les étoiles.'],
    ['Que prend Nora ?', 'Un livre de recettes', 'Un livre de contes', 'Un livre de chansons', 'Regarde ce que Nora « choisit » à la fin du texte.'],
  ]),
  document('Le hérisson', 'Le hérisson se cache le jour sous les feuilles. Il sort surtout la nuit pour chercher des insectes. S’il a peur, il se met en boule.', [
    ['Où le hérisson se cache-t-il le jour ?', 'Sous les feuilles', 'Dans une mare', 'Sur une branche', 'Les mots « sous les feuilles » donnent sa cachette.'],
    ['Que cherche le hérisson ?', 'Des insectes', 'Des noisettes', 'Des graines', 'Il sort « pour chercher des insectes ».'],
    ['Que fait le hérisson quand il a peur ?', 'Il se met en boule.', 'Il monte dans un arbre.', 'Il rentre dans l’eau.', 'La dernière phrase dit ce qu’il fait s’il a peur.'],
  ]),
  document('L’affiche de la fête', 'Fête de l’école — Samedi à 14 h, dans la cour. Spectacle de danse à 15 h. Apporte un verre pour le goûter.', [
    ['À quelle heure commence la fête ?', 'À 14 h', 'À 15 h', 'À 16 h', 'La fête commence à 14 h. Le spectacle a lieu plus tard, à 15 h.'],
    ['Que verra-t-on à 15 h ?', 'Un spectacle de danse', 'Un dessin animé', 'Un match de foot', 'L’affiche annonce « Spectacle de danse à 15 h ».'],
    ['Quel objet faut-il apporter ?', 'Un verre', 'Une assiette', 'Une serviette', 'La dernière ligne demande d’apporter un verre.'],
  ]),
];

const clues = [
  document('Une surprise dans la nuit', 'Lina ferme les yeux et souffle. Les petites flammes s’éteignent. Tout le monde applaudit autour de la table.', [
    ['Sur quoi Lina souffle-t-elle sûrement ?', 'Des bougies', 'Des feuilles', 'Des nuages', 'Les petites flammes près de la table font penser à des bougies.'],
    ['Que fête-t-on sans doute ?', 'Un anniversaire', 'La rentrée des classes', 'Un match qui commence', 'Des bougies à souffler et des applaudissements font penser à un anniversaire.'],
    ['Que fait-on juste après que les flammes s’éteignent ?', 'On applaudit.', 'On allume les flammes.', 'On ouvre les fenêtres.', '« Tout le monde applaudit » vient après les flammes qui s’éteignent.'],
  ]),
  document('En route !', 'Amir pose une serviette au fond de son sac. Il prend aussi son maillot et ses lunettes de nage. Son cours commence bientôt.', [
    ['Où va sans doute Amir ?', 'À la piscine', 'À la bibliothèque', 'À la boulangerie', 'Le maillot et les lunettes de nage donnent un indice.'],
    ['Que va-t-il sûrement apprendre à faire ?', 'Nager', 'Lire une carte', 'Jouer de la guitare', 'Le texte parle d’un cours et Amir prépare des affaires pour nager.'],
    ['À quoi la serviette servira-t-elle le plus sûrement à la sortie du bassin ?', 'À se sécher', 'À s’asseoir au bord du bassin', 'À envelopper ses affaires mouillées', 'Après avoir nagé, Amir sera mouillé. En sortant du bassin, il prend sa serviette pour se sécher.'],
  ]),
  document('Des traces au réveil', 'Les toits sont blancs. Lila sort avec son bonnet et ses gants. À chaque pas, ses bottes s’enfoncent dans la couche blanche.', [
    ['Qu’est-ce qui couvre sûrement les toits ?', 'De la neige', 'De l’herbe', 'Du sable', 'Tout est blanc et Lila met des gants : c’est un indice de neige.'],
    ['Que sait-on le mieux du temps qu’il fait ?', 'Il fait froid.', 'Il y a beaucoup de vent.', 'Il pleut fort.', 'La neige et les vêtements de Lila indiquent le froid. Aucun indice n’annonce de la pluie ou du vent.'],
    ['Quel indice montre que Lila laissera des traces ?', 'Ses bottes s’enfoncent dans la neige.', 'Les toits sont blancs.', 'Elle porte un bonnet et des gants.', 'En s’enfonçant dans la neige, les bottes laissent des empreintes.'],
  ]),
  document('Un drôle de bruit', 'Ana entend gratter à la porte. Elle ouvre, et Moka se frotte contre ses jambes. Puis il ronronne sur le tapis.', [
    ['Quel animal est sûrement Moka ?', 'Un chat', 'Une poule', 'Un poisson', 'Ronronner est un indice : c’est le bruit que fait un chat.'],
    ['Pourquoi Moka gratte-t-il sans doute ?', 'Pour qu’Ana le laisse entrer', 'Pour fermer la porte à clé', 'Pour déplacer le tapis', 'Il gratte à la porte et entre dès qu’Ana ouvre.'],
    ['Quel signe montre que Moka est à l’aise ?', 'Il ronronne sur le tapis.', 'La porte est grande.', 'Ana entend gratter.', 'Ici, Moka se frotte puis ronronne : il semble tranquille sur le tapis.'],
  ]),
  document('Le dernier morceau', 'Il reste une part de gâteau. Tom tend l’assiette à Rose. « On la coupe en deux ? », demande Rose. Tom sourit et va chercher un couteau.', [
    ['Que veut faire Rose ?', 'Partager le gâteau', 'Cacher le gâteau', 'Donner le gâteau entier à Tom', 'Couper le morceau en deux permet à chacun d’en avoir une part.'],
    ['Tom accepte-t-il sans le dire ?', 'Oui, il va chercher un couteau.', 'Non, il sort seul.', 'Non, il jette la part.', 'Il va chercher ce qu’il faut pour couper le gâteau.'],
    ['De quoi parle Rose quand elle dit « la » ?', 'De la part de gâteau', 'De la table', 'De la porte', 'Relis le début : la part de gâteau est ce qu’on va couper.'],
  ]),
];

const characters = [
  document('Le ballon dans l’arbre', 'Maya lance le ballon. Le jouet se coince entre deux branches. Hugo apporte une longue perche et le fait tomber.', [
    ['Que désigne « le jouet » ?', 'Le ballon', 'La perche', 'Une branche', 'Le texte donne deux noms au même objet : le ballon et le jouet.'],
    ['Qui apporte la perche ?', 'Hugo', 'Maya', 'Personne', 'La troisième phrase commence par « Hugo apporte ».'],
    ['Que fait tomber Hugo ?', 'Le ballon', 'L’arbre', 'Une branche', '« Le fait tomber » reprend le ballon, coincé dans l’arbre.'],
  ]),
  document('Deux amis', 'Ali invite sa voisine Nina. Elle arrive avec son jeu de cartes. Les deux amis jouent jusqu’au goûter.', [
    ['De qui parle le mot « elle » ?', 'De Nina', 'D’Ali', 'D’une maîtresse', '« Elle » remplace Nina, la voisine d’Ali.'],
    ['Qui sont « les deux amis » ?', 'Ali et Nina', 'Nina et sa sœur', 'Ali et son frère', 'Les deux personnes nommées sont Ali et Nina.'],
    ['Qu’apporte Nina ?', 'Son jeu de cartes', 'Son ballon', 'Son goûter', '« Elle arrive avec » annonce ce qu’elle apporte.'],
  ]),
  document('Le cheval de Lou', 'Lou s’approche du cheval blanc. L’animal baisse la tête. Lou lui donne une pomme. Le cheval la mange.', [
    ['Qui est « l’animal » ?', 'Le cheval', 'Un chien', 'Un âne', '« L’animal » désigne le cheval déjà nommé.'],
    ['À qui Lou donne-t-elle une pomme ?', 'Au cheval', 'À son père', 'À sa sœur', '« Lui » renvoie au cheval qui vient de baisser la tête.'],
    ['Que désigne « la » dans « Le cheval la mange » ?', 'La pomme', 'La tête', 'La main', 'Le cheval mange la pomme que Lou vient de lui donner.'],
  ]),
  document('Le cartable oublié', 'Jade pose son cartable à côté de la porte. Le matin, elle sort sans le prendre. Son père voit le sac et le rapporte à l’école.', [
    ['Que signifie « le sac » ?', 'Le cartable de Jade', 'Le manteau de Jade', 'Le cahier de Jade', '« Le sac » est une autre façon de dire « le cartable ».'],
    ['Qui sort sans prendre le cartable ?', 'Jade', 'Le père', 'Un camarade', '« Elle » reprend Jade, qui est nommée au début.'],
    ['Qui rapporte le cartable ?', 'Le père de Jade', 'Jade', 'Le gardien de l’école', 'Dans la dernière phrase, c’est le père qui voit puis rapporte le sac.'],
  ]),
  document('Les semis', 'Mila et Sacha mettent des graines en terre. Ils arrosent les graines chaque jour. Une semaine plus tard, de petites tiges sortent.', [
    ['Qui désigne « ils » ?', 'Mila et Sacha', 'Les enfants de la classe entière', 'Les parents de Mila', '« Ils » remplace les deux enfants nommés avant.'],
    ['Qu’arrosent les enfants ?', 'Les graines', 'Leurs bottes', 'Les tiges déjà grandes', 'Les enfants arrosent les graines qu’ils ont semées.'],
    ['Combien de temps s’écoule avant que les tiges sortent ?', 'Une semaine', 'Un jour', 'Un mois', '« Une semaine plus tard » relie les semis aux premières tiges.'],
  ]),
];

const listening = [
  ['Range ton cahier sous la trousse, puis ferme ton sac.', 'Où dois-tu ranger le cahier ?', 'Sous la trousse', 'Sur la trousse', 'Dans le casier', 'Le petit mot « sous » donne la place du cahier.'],
  ['Avant de sortir, prends ton manteau et ferme la fenêtre.', 'Quels sont les deux gestes demandés ?', 'Prendre le manteau et fermer la fenêtre', 'Prendre le manteau et ouvrir la fenêtre', 'Ranger le manteau et fermer la porte', 'Il faut prendre le manteau et fermer la fenêtre.'],
  ['Dessine un rond, puis place un point au milieu du rond.', 'Que dois-tu dessiner en premier ?', 'Un rond', 'Un point', 'Un carré', '« Puis » indique ce qui vient après le rond.'],
  ['Le bus arrivera devant l’école à neuf heures. Il partira à neuf heures et demie.', 'À quelle heure partira le bus ?', 'À neuf heures et demie', 'À neuf heures', 'À dix heures', 'La première heure est celle de l’arrivée, la seconde est celle du départ.'],
  ['Prends deux feuilles. Sur la première, écris ton prénom. Garde la seconde pour le dessin.', 'Que feras-tu sur la seconde feuille ?', 'Un dessin', 'Ton prénom', 'Un calcul', 'Ton prénom va sur la première feuille. Le dessin va sur la seconde.'],
  ['Je n’ai pas entendu le dernier mot. Peux-tu le redire, s’il te plaît ?', 'Que te demande cette personne ?', 'De redire le dernier mot', 'D’écrire le premier mot', 'De parler moins fort', 'Elle n’a pas entendu un mot et elle demande de le répéter.'],
  ['Pardon, je ne connais pas ce jeu. Est-ce que tu peux m’expliquer les règles ?', 'Quelle réponse aide le mieux ?', 'Oui. On lance le dé, puis on avance.', 'Oui. Mon jeu est dans mon sac.', 'Non. La boîte est bleue.', 'Expliquer comment jouer répond à sa question. Dis la réponse à voix haute.'],
  ['Je suis triste parce que mon château est tombé.', 'Quelle réponse tient compte de ce que la personne dit ?', 'Je comprends. Tu veux qu’on le reconstruise ?', 'Combien de livres as-tu ?', 'Il est dans mon cartable.', 'Tu réponds à sa tristesse et tu proposes de l’aider. Dis la réponse à voix haute.'],
  ['J’ai prêté mon livre à Lina lundi. Elle me l’a rendu jeudi.', 'Quel jour le livre a-t-il été rendu ?', 'Jeudi', 'Lundi', 'Samedi', 'Le livre est prêté lundi, puis rendu jeudi.'],
  ['Pose le pot de crayons entre les deux cahiers.', 'Où doit être le pot ?', 'Au milieu des deux cahiers', 'Derrière les deux cahiers', 'Sous un seul cahier', '« Entre » veut dire ici qu’il y a un cahier de chaque côté.'],
  ['Pour la sortie, emporte une gourde. Le repas est déjà prévu.', 'Que dois-tu emporter ?', 'Une gourde', 'Un repas', 'Un ballon', 'Seule la gourde est demandée : le repas est prévu.'],
  ['Après la lecture, note le titre du livre sur ton cahier.', 'Quand dois-tu noter le titre ?', 'Après la lecture', 'Avant la lecture', 'Pendant la lecture', 'La phrase commence par « Après la lecture » : écris le titre quand tu as fini de lire.'],
  ['Le couloir est bruyant. Je n’entends plus l’histoire.', 'Que peux-tu dire pour demander une solution ?', 'Peux-tu fermer la porte, s’il te plaît ?', 'As-tu fini ton goûter ?', 'De quelle couleur est ton sac ?', 'Fermer la porte peut réduire le bruit. Dis ta demande poliment à voix haute.'],
  ['Je crois qu’on doit lire la première page, mais je ne suis pas sûr.', 'Que peux-tu dire pour vérifier ?', 'Peux-tu répéter la consigne ?', 'Est-ce que ton crayon est rouge ?', 'Je n’aime pas la couleur du livre.', 'Demander la consigne permet de vérifier et de repartir ensemble.'],
  ['Dans mon histoire, le loup sort de la forêt et voit la maison. Il est surpris.', 'Quelle question aide à comprendre ce qui se passe ?', 'Pourquoi le loup est-il surpris ?', 'Quel jour sommes-nous ?', 'Peux-tu fermer ton cartable ?', 'La question sur la surprise aide à comprendre le personnage. Pose-la à voix haute.'],
].map(([say, ask, right, first, second, explain]) =>
  ({ say, ask, choices: [right, first, second], answer: 0, explain }));

const evidence = [
  ['Lina a mis ses [bottes mouillées] à sécher.', 'Qu’est-ce qui a besoin de sécher ?', 'Ce sont les bottes mouillées.'],
  ['La classe est vide. Sami attend près de la porte [après la sonnerie].', 'Quels mots disent quand Sami attend ?', '« Après la sonnerie » donne le moment.'],
  ['Le vent souffle. Jade reprend [son bonnet] avant de sortir.', 'Que reprend Jade ?', 'Jade reprend son bonnet.'],
  ['Mia met la table : [trois assiettes] sont déjà posées.', 'Quels mots disent combien il y a d’assiettes ?', 'On lit « trois assiettes ».'],
  ['Le chat remue les oreilles. Un grillon chante [sous le banc].', 'Où le grillon chante-t-il ?', 'Le lieu du chant est « sous le banc ».'],
  ['Nora est perdue. Elle demande de l’aide [à la bibliothécaire].', 'À qui Nora demande-t-elle de l’aide ?', '« À la bibliothécaire » dit à qui elle parle.'],
  ['Noé porte un sac [rempli de livres]. Il le pose par terre.', 'Quels mots expliquent pourquoi le sac est lourd ?', 'Les livres rendent le sac lourd.'],
  ['Lila cherche ses clés. Elle les trouve [dans sa poche].', 'Où étaient les clés ?', '« Dans sa poche » donne le lieu.'],
  ['Un bruit réveille Malo. Au loin, [le tonnerre gronde].', 'Quels mots expliquent le bruit ?', 'Le bruit vient du tonnerre.'],
  ['Zoé sort dans la neige. Elle [frissonne de froid].', 'Quels mots montrent que Zoé a froid ?', '« Frissonne de froid » décrit ce que Zoé ressent.'],
  ['Les enfants se cachent derrière le canapé. Ils préparent [une surprise].', 'Que préparent les enfants ?', 'La dernière phrase dit qu’ils préparent une surprise.'],
  ['Le soleil se couche. La rue devient sombre. [Les lampes] s’allument.', 'Qu’est-ce qui s’allume ?', 'La dernière phrase nomme les lampes.'],
  ['Ali range ses affaires. Il veut retrouver [son cahier] demain.', 'Que veut retrouver Ali ?', '« Son cahier » désigne ce qu’Ali veut retrouver.'],
  ['La salle est silencieuse. Les enfants [lisent sans parler].', 'Quels mots expliquent le silence ?', 'Les enfants ne parlent pas pendant leur lecture.'],
  ['Le vélo de Tom ne roule plus. Il a [un pneu crevé].', 'Quels mots expliquent la panne ?', 'Le pneu crevé explique pourquoi le vélo ne roule plus.'],
].map(([sentence, ask, explain]) => ({ sentence, ask: `Touche l’indice. ${ask}`, explain }));

export default chapter('comprendre', 2, 'Comprendre des textes et écouter', 'file', [
  lesson('comprendre-infos', 'Retrouver une information', 'eye', 'doc', { docs: details, count: 2 }),
  lesson('comprendre-indices', 'Chercher des indices', 'bulb', 'doc', { docs: clues, count: 2 }),
  lesson('comprendre-reprises', 'Suivre de qui on parle', 'group', 'doc', { docs: characters, count: 2 }),
  lesson('comprendre-oral', 'Écouter et répondre (ou lire le message)', 'sound', 'listen', { items: listening, lang: 'fr-FR', count: 5 }),
], [
  lesson('comprendre-surligne', 'Surligne l’indice', 'eye', 'tagger', { items: evidence, count: 4 }),
]);
