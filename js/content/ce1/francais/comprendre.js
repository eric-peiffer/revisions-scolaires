import { chapter, lesson, question } from './format.js';

function document(title, text, questions) {
  return { title, text, questions: questions.map(([prompt, right, first, second, explain]) =>
    question(prompt, right, [first, second], explain)) };
}

const details = [
  document('Une écharpe perdue', 'Mardi, Zoé a perdu son écharpe jaune dans la cour. Yanis la retrouve près du banc. Il la rend à Zoé à la fin de la récréation.', [
    ['Quel jour Zoé perd-elle son écharpe ?', 'Mardi', 'Mercredi', 'Vendredi', 'Le premier mot du texte est « Mardi ».'],
    ['Où est l’écharpe quand Yanis la trouve ?', 'Près du banc', 'Au milieu de la cour', 'À l’entrée de la cour', 'Le début donne un lieu général, « dans la cour ». La deuxième phrase donne le lieu précis : « près du banc ».'],
    ['Quand Yanis rend-il l’écharpe à Zoé ?', 'À la fin de la récréation', 'Au début de la récréation', 'Dès qu’il la trouve près du banc', 'Dans « il la rend à Zoé », « à la fin de la récréation » indique quand Yanis la rend, pas quand il la trouve.'],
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
    ['Tu veux voir la danse. Quel jour et à quelle heure dois-tu être dans la cour pour le début du spectacle ?', 'Samedi à 15 h', 'Samedi à 14 h', 'Dimanche à 15 h', 'L’affiche donne le jour de la fête et deux horaires différents. La danse commence samedi à 15 h.'],
    ['Quel objet faut-il apporter ?', 'Un verre', 'Une assiette', 'Une serviette', 'La dernière ligne demande d’apporter un verre.'],
  ]),
];

const clues = [
  document('Une surprise dans la nuit', 'Lina ferme les yeux et souffle. Les petites flammes s’éteignent. Tout le monde applaudit autour de la table.', [
    ['Sur quoi Lina souffle-t-elle sûrement ?', 'Des bougies', 'Une tasse de chocolat chaud', 'Des braises dans la cheminée', 'Les petites flammes qui s’éteignent et les gens réunis autour de la table font penser à des bougies.'],
    ['Que fête-t-on sans doute ?', 'Un anniversaire', 'Le début d’un spectacle', 'Un repas de famille sans occasion spéciale', 'Des bougies à souffler et des applaudissements autour d’une table font penser à un anniversaire.'],
    ['Quels sont les deux indices qui te font penser à un anniversaire ?', 'Lina souffle des flammes et les autres applaudissent.', 'Lina ferme les yeux et reste à table.', 'Les autres allument des flammes puis sortent de la pièce.', 'On peut fermer les yeux à d’autres moments. C’est le lien entre le souffle, les petites flammes qui s’éteignent et les applaudissements qui donne l’indice.'],
  ]),
  document('En route !', 'Amir pose une serviette au fond de son sac. Il prend aussi son maillot et ses lunettes de nage. Son cours commence bientôt.', [
    ['Où va sans doute Amir ?', 'À la piscine', 'Au cours de sport dans le gymnase', 'Dans un magasin de sport', 'Le maillot et les lunettes de nage indiquent qu’il va dans l’eau. « Son cours » fait penser à la piscine.'],
    ['Quel détail indique qu’Amir ne part pas seulement se baigner pour s’amuser ?', 'Son cours va bientôt commencer.', 'Il prend un maillot.', 'Il met une serviette dans son sac.', 'Une serviette et un maillot servent aussi pour une baignade de loisir. Le mot « cours » indique qu’Amir a une leçon.'],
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
    ['Quel signe montre que Moka est à l’aise une fois à l’intérieur ?', 'Il ronronne sur le tapis.', 'Il gratte à la porte.', 'Ana ouvre la porte.', 'Il gratte avant d’entrer. Une fois sur le tapis, il ronronne : dans cette scène, il semble tranquille.'],
  ]),
  document('Le dernier morceau', 'Il reste une part de gâteau. Tom tend l’assiette à Rose. « On la coupe en deux ? », demande Rose. Tom sourit et va chercher un couteau.', [
    ['Que veut faire Rose ?', 'Partager le gâteau', 'Cacher le gâteau', 'Donner le gâteau entier à Tom', 'Couper le morceau en deux permet à chacun d’en avoir une part.'],
    ['Quel geste montre le mieux que Tom accepte le partage ?', 'Il va chercher un couteau.', 'Il tend l’assiette à Rose.', 'Il sourit à Rose.', 'Tom tend l’assiette avant la proposition. Ensuite, il va chercher le couteau nécessaire pour couper la part en deux.'],
    ['Rose dit : « On la coupe en deux ? » Qu’est-ce que Tom doit couper ?', 'La part de gâteau', 'L’assiette', 'Le gâteau entier', '« La » pourrait reprendre « l’assiette », mais c’est la part de gâteau que l’on peut couper pour la partager.'],
  ]),
];

const characters = [
  document('Le ballon dans l’arbre', 'Maya lance le ballon. Le jouet se coince entre deux branches. Hugo arrive avec une longue perche. Il la lève et fait tomber le ballon.', [
    ['Que désigne « le jouet » ?', 'Le ballon', 'La perche', 'Une branche', 'Le texte donne deux noms au même objet : le ballon et le jouet.'],
    ['Qui désigne « il » dans la dernière phrase ?', 'Hugo', 'Maya', 'Le jouet', '« Il » reprend Hugo : c’est lui qui vient d’arriver avec la perche et qui peut la lever.'],
    ['Que désigne « la » dans « Il la lève » ?', 'La perche', 'Une branche', 'La main de Maya', '« La » reprend la perche que Hugo apporte. Les branches sont déjà en hauteur et Maya ne lève pas la main dans ce récit.'],
  ]),
  document('Deux amis', 'Ali invite sa voisine Nina. Elle arrive avec son jeu de cartes. Les deux amis jouent jusqu’au goûter.', [
    ['De qui parle le mot « elle » ?', 'De Nina', 'D’Ali', 'D’une maîtresse', '« Elle » remplace Nina, la voisine d’Ali.'],
    ['Qui sont « les deux amis » ?', 'Ali et Nina', 'Nina et sa sœur', 'Ali et son frère', 'Les deux personnes nommées sont Ali et Nina.'],
    ['À qui appartient le jeu de cartes, d’après « Elle arrive avec son jeu de cartes » ?', 'À Nina', 'À Ali', 'À la maîtresse', '« Elle » désigne Nina. Dans cette phrase, « son jeu » veut dire « le jeu de Nina ».'],
  ]),
  document('Le cheval de Lou', 'Lou s’approche du cheval blanc. L’animal baisse la tête. Lou lui donne une pomme. Le cheval la mange.', [
    ['Est-ce que « l’animal » est un nouveau personnage ?', 'Non, c’est le cheval blanc.', 'Oui, c’est un deuxième cheval.', 'Oui, c’est Lou qui arrive.', '« L’animal » est une autre manière de nommer le cheval blanc déjà rencontré dans la phrase précédente.'],
    ['À qui Lou donne-t-elle une pomme ?', 'Au cheval', 'À son père', 'À sa sœur', '« Lui » renvoie au cheval qui vient de baisser la tête.'],
    ['Que désigne « la » dans « Le cheval la mange » ?', 'La pomme', 'La tête', 'La main', 'Le cheval mange la pomme que Lou vient de lui donner.'],
  ]),
  document('Le cartable oublié', 'Jade pose son cartable à côté de la porte. Le matin, elle sort sans le prendre. Son père voit le sac et le rapporte à l’école.', [
    ['Que signifie « le sac » ?', 'Le cartable de Jade', 'Le manteau de Jade', 'Le cahier de Jade', '« Le sac » est une autre façon de dire « le cartable ».'],
    ['Qui sort sans prendre le cartable ?', 'Jade', 'Le père', 'Un camarade', '« Elle » reprend Jade, qui est nommée au début.'],
    ['Dans « Son père voit le sac », de qui parle le mot « son » ?', 'De Jade', 'Du père', 'D’un enfant de l’école', '« Son père » indique le père de Jade, nommée au début. Le cartable appartient également à Jade.'],
  ]),
  document('Les semis', 'Mila et Sacha sèment des graines dans un pot. Ils les arrosent chaque jour. Une semaine plus tard, de petites tiges sortent de terre. Mila les montre à son frère.', [
    ['Qui désigne « ils » dans « Ils les arrosent » ?', 'Mila et Sacha', 'Sacha et le frère de Mila', 'Mila et son frère', '« Ils » remplace les deux enfants nommés juste avant. Le frère n’arrive qu’à la fin du texte.'],
    ['Que désigne « les » dans « Ils les arrosent chaque jour » ?', 'Les graines semées', 'Les tiges déjà sorties', 'Mila et Sacha', 'À ce moment de l’histoire, les tiges ne sont pas encore sorties. Ils arrosent les graines qu’ils viennent de semer.'],
    ['Que désigne « les » dans « Mila les montre » ?', 'Les petites tiges', 'Les graines encore sous terre', 'Les deux enfants', 'Le même mot « les » peut désigner autre chose dans une nouvelle phrase. Ici, Mila montre les tiges qui viennent de sortir.'],
  ]),
];

const listening = [
  ['Range ton cahier sous la trousse, puis ferme ton sac.', 'Où dois-tu ranger le cahier ?', 'Sous la trousse', 'Sur la trousse', 'Dans le casier', 'Le petit mot « sous » donne la place du cahier.'],
  ['Avant de sortir, prends ton manteau et ferme la fenêtre.', 'Quels sont les deux gestes demandés ?', 'Prendre le manteau et fermer la fenêtre', 'Prendre le manteau et ouvrir la fenêtre', 'Ranger le manteau et fermer la porte', 'Il faut prendre le manteau et fermer la fenêtre.'],
  ['Dessine un rond, puis place un point au milieu du rond.', 'Que dois-tu dessiner en premier ?', 'Un rond', 'Un point', 'Un carré', '« Puis » indique ce qui vient après le rond.'],
  ['Le bus arrivera devant l’école à neuf heures. Il partira à neuf heures et demie.', 'À quelle heure partira le bus ?', 'À neuf heures et demie', 'À neuf heures', 'À dix heures', 'La première heure est celle de l’arrivée, la seconde est celle du départ.'],
  ['Prends deux feuilles. Sur la première, écris ton prénom. Garde la seconde pour le dessin.', 'Que feras-tu sur la seconde feuille ?', 'Un dessin', 'Ton prénom', 'Un calcul', 'Ton prénom va sur la première feuille. Le dessin va sur la seconde.'],
  ['Je n’ai pas entendu le dernier mot. Peux-tu le redire, s’il te plaît ?', 'Que te demande cette personne ?', 'De redire le dernier mot', 'D’écrire le premier mot', 'De parler moins fort', 'Elle n’a pas entendu un mot et elle demande de le répéter.'],
  ['Pardon, je ne connais pas ce jeu. Est-ce que tu peux m’expliquer les règles ?', 'Quelle réponse explique comment commencer à jouer ?', 'Oui. On lance le dé, puis on avance.', 'Oui. On pourra y jouer à la récréation.', 'Oui. Il y a un dé et des pions dans la boîte.', 'La personne veut savoir quoi faire pour jouer. La première réponse donne deux actions dans l’ordre. Essaie de l’expliquer à voix haute.'],
  ['Je suis triste parce que mon château est tombé.', 'Quelle réponse montre que tu as écouté et propose de l’aide ?', 'Je comprends. Tu veux qu’on le reconstruise ?', 'Je comprends. Moi aussi, j’ai construit un château hier.', 'Déplace tes cubes, je veux faire mon château ici.', 'Tu réponds à sa tristesse et tu proposes de l’aider à reconstruire son château. Essaie de le dire à voix haute.'],
  ['J’ai prêté mon livre à Lina lundi. Elle me l’a rendu jeudi.', 'Quel jour le livre a-t-il été rendu ?', 'Jeudi', 'Lundi', 'Samedi', 'Le livre est prêté lundi, puis rendu jeudi.'],
  ['Pose le pot de crayons entre les deux cahiers.', 'Où doit être le pot ?', 'Au milieu des deux cahiers', 'Derrière les deux cahiers', 'Sous un seul cahier', '« Entre » veut dire ici qu’il y a un cahier de chaque côté.'],
  ['Pour la sortie, emporte une gourde. Le repas est déjà prévu.', 'Que dois-tu emporter ?', 'Une gourde', 'Un repas', 'Un ballon', 'Seule la gourde est demandée : le repas est prévu.'],
  ['Après la lecture, note le titre du livre sur ton cahier.', 'Quand dois-tu noter le titre ?', 'Après la lecture', 'Avant la lecture', 'Pendant la lecture', 'La phrase commence par « Après la lecture » : écris le titre quand tu as fini de lire.'],
  ['Le couloir est bruyant. Je n’entends plus l’histoire.', 'Quelle demande peut aider à réduire le bruit du couloir ?', 'Peux-tu fermer la porte, s’il te plaît ?', 'Peux-tu relire le début, s’il te plaît ?', 'Peux-tu me montrer l’image, s’il te plaît ?', 'Relire ou montrer une image ne réduit pas le bruit du couloir. Fermer la porte peut aider. Dis ta demande à voix haute.'],
  ['Je crois qu’on doit lire la première page, mais je ne suis pas sûr.', 'Que peux-tu dire pour vérifier ce qu’on doit faire ?', 'Peux-tu répéter la consigne ?', 'Peux-tu me prêter ton livre ?', 'Peux-tu lire la première page à ma place ?', 'Demander de redire la consigne permet de vérifier la tâche sans décider à l’avance qu’il faut lire la première page.'],
  ['Dans mon histoire, le loup sort de la forêt et voit la maison. Il est surpris.', 'Quelle question aide à comprendre la réaction du loup ?', 'Pourquoi le loup est-il surpris ?', 'D’où le loup vient-il ?', 'Que voit-il en sortant de la forêt ?', 'On sait déjà d’où il vient et ce qu’il voit. Avec « pourquoi », tu demandes ce qui explique sa réaction. Pose la question à voix haute.'],
].map(([say, ask, right, first, second, explain]) =>
  ({ say, ask, choices: [right, first, second], answer: 0, explain }));

const evidence = [
  ['Lina revient de la cour. [De l’eau coule de ses bottes]. Elle les pose près du radiateur.', 'Pourquoi Lina met-elle ses bottes à sécher ?', 'L’eau qui coule des bottes montre qu’elles sont mouillées.', 'revient de la cour', 'près du radiateur'],
  ['La classe est vide. Sami attend près de la porte [après la sonnerie].', 'Quels mots prouvent que la sonnerie a déjà retenti ?', '« Après » indique que la sonnerie a eu lieu avant le moment où Sami attend.', 'La classe est vide', 'près de la porte'],
  ['Dehors, [le vent est glacé]. Jade remet son bonnet. Elle cherche aussi son sac.', 'Pourquoi Jade remet-elle son bonnet ?', 'Le vent glacé indique qu’elle peut avoir froid sans son bonnet.', 'Elle cherche aussi son sac', 'Jade remet son bonnet'],
  ['Mia met la table pour trois personnes. Deux assiettes sont posées et [la troisième est encore dans le placard].', 'Comment sais-tu que la table n’est pas tout à fait prête ?', 'Il manque une assiette sur la table : la troisième est encore rangée.', 'Deux assiettes sont posées', 'Mia met la table pour trois personnes'],
  ['Le chat regarde un papillon au-dessus de lui. Soudain, un grillon chante [sous le banc].', 'Quels mots indiquent que le chat doit baisser la tête pour chercher le grillon ?', '« Sous le banc » place le grillon en bas, alors que le papillon était au-dessus du chat.', 'au-dessus de lui', 'un grillon chante'],
  ['Nora ne trouve pas le rayon des albums. La porte est loin. Nora demande de l’aide [à la bibliothécaire].', 'Quel détail confirme que Nora est dans une bibliothèque ?', 'La bibliothécaire est la personne qui travaille à la bibliothèque.', 'La porte est loin', 'Nora demande de l’aide'],
  ['Noé a du mal à soulever son sac [rempli de livres]. Il le pose par terre.', 'Quels mots expliquent pourquoi le sac est lourd ?', 'Le sac est plein de livres : c’est ce qui le rend lourd.', 'a du mal à soulever', 'le pose par terre'],
  ['Lila croyait avoir laissé ses clés sur la table. Elle les retrouve [dans sa poche].', 'Quels mots montrent que Lila a ses clés sur elle ?', 'Ses clés étaient dans sa poche, alors que la table était seulement l’endroit où elle pensait les avoir laissées.', 'sur la table', 'Elle les retrouve'],
  ['Un bruit réveille Malo. Au loin, [le tonnerre gronde]. Son frère dort encore.', 'Quels mots expliquent le bruit qui a réveillé Malo ?', 'Le tonnerre est le bruit de l’orage. Rien ne dit que le frère a fait du bruit.', 'Un bruit réveille Malo', 'Son frère dort encore'],
  ['Zoé sort dans la neige. Elle parle à sa sœur et [ses dents claquent].', 'Quels mots montrent comment le corps de Zoé réagit au froid ?', 'Ses dents claquent : sa mâchoire tremble sous l’effet du froid.', 'sort dans la neige', 'Elle parle à sa sœur'],
  ['Les enfants préparent une surprise. Ils se cachent [derrière le canapé] avant le retour de papa.', 'Quels mots indiquent que papa ne pourra pas voir les enfants tout de suite ?', '« Derrière le canapé » indique la cachette qui les masque.', 'préparent une surprise', 'avant le retour de papa'],
  ['Le soleil se couche. Dans la rue, les volets se ferment. [Les lampadaires s’allument].', 'Quels mots indiquent que la rue va de nouveau être éclairée ?', 'Le soleil se couche, mais les lampadaires prennent le relais pour éclairer la rue.', 'Le soleil se couche', 'les volets se ferment'],
  ['Ali veut retrouver son cahier demain. Il ferme sa trousse et pose le cahier [à côté de son sac].', 'Quels mots donnent à Ali un repère pour retrouver son cahier demain ?', '« À côté de son sac » indique l’endroit où Ali pose le cahier.', 'Il ferme sa trousse', 'retrouver son cahier demain'],
  ['La salle est silencieuse. Les enfants [lisent sans parler]. La maîtresse tourne une page.', 'Quels mots expliquent le silence ?', '« Sans parler » indique qu’ils lisent en silence, et non à voix haute.', 'La salle est silencieuse', 'La maîtresse tourne une page'],
  ['Le vélo de Tom ne roule plus. Il a [un pneu crevé]. Tom le pousse jusqu’au garage.', 'Quels mots expliquent la panne ?', 'L’air s’échappe du pneu crevé : c’est la cause de la panne, alors que pousser le vélo est une conséquence.', 'ne roule plus', 'le pousse jusqu’au garage'],
].map(([sentence, ask, explain, first, second]) =>
  ({ sentence, ask: `Touche l’indice qui répond à la question : ${ask}`, explain, wrong: [first, second] }));

export default chapter('comprendre', 2, 'Comprendre des textes et écouter', 'file', [
  lesson('comprendre-infos', 'Retrouver une information', 'eye', 'doc', { docs: details, count: 2 }),
  lesson('comprendre-indices', 'Chercher des indices', 'bulb', 'doc', { docs: clues, count: 2 }),
  lesson('comprendre-reprises', 'Suivre de qui on parle', 'group', 'doc', { docs: characters, count: 2 }),
  lesson('comprendre-oral', 'Écouter et répondre (ou lire le message)', 'sound', 'listen', { items: listening, lang: 'fr-FR', count: 5 }),
], [
  lesson('comprendre-surligne', 'Surligne l’indice', 'eye', 'tagger', { items: evidence, count: 4 }),
]);
