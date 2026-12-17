import { chapter, quiz, sort, withPractice } from './format.js';

const qlm = (...args) => chapter('qlm', ...args);
const vivant = quiz('vivant', 'Grandir, se nourrir et être en bonne santé', 'leaf', [
  ['Que voit-on d’abord chez un haricot qui germe ?', ['Une racine sort de la graine', 'Une fleur s’ouvre', 'Une gousse apparaît'], 'La racine sort d’abord et aide la jeune plante à puiser de l’eau.'],
  ['Quelle étape vient après la fleur du haricot ?', ['La formation de la gousse', 'La germination de cette même plante', 'La première racine'], 'La gousse est un fruit qui peut contenir de nouvelles graines.'],
  ['Sur une feuille près d’un œuf vide, Lila voit une chenille. Que peut-elle vérifier en observant d’autres œufs ?', ['Si des chenilles sortent des œufs', 'Si des adultes sortent des œufs', 'Si les chrysalides deviennent des œufs'], 'On peut suivre l’éclosion : c’est la chenille qui sort de l’œuf. Elle devient ensuite une chrysalide.'],
  ['On prépare deux pots identiques : mêmes graines de haricot, même lumière. On arrose un seul pot. Dans quel cas cette expérience apporte-t-elle un indice que l’eau aide les graines à germer ?', ['Si seules les graines arrosées germent', 'Si les graines germent de la même façon dans les deux pots', 'Si aucune graine ne germe'], 'Seul l’arrosage change. Si les graines arrosées germent et les autres non, cette différence est un indice du rôle de l’eau.'],
  ['Pour tester le rôle de la lumière, que faut-il changer entre deux pots ?', ['La quantité de lumière seulement', 'La lumière et l’arrosage', 'La taille du pot seulement'], 'On garde l’arrosage et les autres conditions identiques afin de comparer la lumière.'],
  ['On observe un lapin sauvage qui broute de l’herbe et grignote des feuilles. Que montrent ces deux observations ?', ['Il mange plusieurs parties de plantes', 'Il mange un animal et une plante', 'Il mange seulement des racines'], 'L’herbe et les feuilles viennent de plantes. Le lapin est herbivore : il se nourrit de végétaux.'],
  ['Un merle mange des vers et des baies. Peut-on dire qu’il mange seulement des animaux ?', ['Non : les baies viennent de plantes', 'Oui : les baies sont de petits animaux', 'Non : les vers poussent sur des plantes'], 'Les vers sont des animaux et les baies sont des fruits. Le merle mange donc à la fois des animaux et des végétaux.'],
  ['La flèche signifie « est mangé par ». Quelle chaîne respecte le sens des deux flèches ?', ['Herbe → lapin → renard', 'Lapin → herbe → renard', 'Renard → lapin → herbe'], 'Le lapin mange l’herbe et le renard peut manger le lapin. Lis de gauche à droite : l’herbe est mangée par le lapin.'],
  ['À quoi servent les racines d’une plante ?', ['À l’ancrer et à puiser de l’eau', 'À attirer les insectes par leurs couleurs', 'À porter les fruits en l’air'], 'Les racines retiennent la plante dans le sol et y absorbent notamment l’eau.'],
  ['Dans un jardin, les abeilles visitent les fleurs pour se nourrir. Quel aménagement peut les aider à trouver de la nourriture plus longtemps ?', ['Planter des fleurs qui s’ouvrent à différentes saisons', 'Planter seulement des fleurs qui s’ouvrent la même semaine', 'Remplacer les fleurs par des plantes en plastique'], 'Des fleurs offrent du nectar ou du pollen. Si elles ne fleurissent pas toutes en même temps, les abeilles trouvent leur nourriture sur une période plus longue.'],
  ['Après avoir joué dehors, quel geste prépare le goûter ?', ['Se laver les mains avec du savon', 'Essuyer ses mains sur son pantalon', 'Tremper seulement ses doigts dans l’eau'], 'Le savon, le frottement et le rinçage aident à enlever les saletés et des microbes.'],
  ['Pour boire au goûter, quel choix apporte de l’eau sans sucre ajouté ?', ['De l’eau nature', 'De l’eau avec du sirop', 'Du thé avec du sucre'], 'Toutes ces boissons contiennent de l’eau. Les deux autres contiennent aussi du sucre ajouté, sous forme de sirop ou directement.'],
  ['Depuis quelques jours, Nora se couche tard. Le matin elle bâille et se concentre moins. Quelle habitude peut-elle essayer ?', ['Se coucher plus tôt à une heure régulière', 'Se coucher à la même heure tardive et boire plus d’eau', 'Se coucher encore plus tard pour s’habituer'], 'Des horaires réguliers et un temps de sommeil suffisant aident le corps et le cerveau à récupérer.'],
  ['Le midi, Sami a mangé du riz, des carottes et un œuf. Quel dîner lui fait goûter le plus d’aliments différents de ceux du midi ?', ['Des pâtes, des courgettes et du poisson', 'Du riz, des courgettes et un œuf', 'Des pâtes, des carottes et un œuf'], 'Les trois aliments du premier dîner sont différents de ceux du midi. Varier les repas aide à varier les apports.'],
  ['Mina dessine un escargot vu au jardin puis veut décrire ceux qui y vivent. Que peut-elle faire pour vérifier si tous ont la même couleur de coquille ?', ['Noter la couleur de la coquille de plusieurs escargots', 'Observer plusieurs fois la coquille du même escargot', 'Comparer plusieurs dessins du même escargot'], 'Observer plusieurs individus permet de repérer des différences entre eux. Revoir le même escargot ne suffit pas.'],
]);

const livingPractice = withPractice(vivant, 'order', {
  count: 3,
  sequences: [
    {
      title: 'Remets le développement du papillon dans l’ordre.',
      steps: ['Œuf', 'Chenille', 'Chrysalide', 'Papillon adulte'],
      explain: 'La chenille sort de l’œuf. Elle devient une chrysalide, d’où sort le papillon.',
    },
    {
      title: 'Dans quel ordre grandit le chêne ?',
      steps: ['Gland', 'Première racine', 'Jeune pousse avec des feuilles', 'Arbre adulte'],
      explain: 'Le gland germe. Sa racine sort avant la pousse qui se développe au-dessus de la terre.',
    },
    {
      title: 'Dans quel ordre grandit la grenouille ?',
      steps: ['Œuf', 'Têtard sans pattes', 'Têtard avec des pattes', 'Grenouille sans queue'],
      explain: 'Le têtard grandit, ses pattes se développent et sa queue disparaît peu à peu.',
    },
    {
      title: 'Dans quel ordre pousse le haricot ?',
      steps: ['Graine', 'Première racine', 'Fleur', 'Gousse'],
      explain: 'Après la germination, le haricot pousse et fleurit. Une fleur fécondée donne une gousse.',
    },
    {
      title: 'Construis la chaîne alimentaire. Lis de gauche à droite : « est mangé par ».',
      steps: ['Herbe', 'Criquet', 'Mésange'],
      explain: 'L’herbe est mangée par le criquet. Le criquet peut être mangé par la mésange.',
    },
  ],
});

const matter = sort('matiere', 'Observer l’eau et l’air', 'drop', 'Classe la matière décrite sur chaque carte.',
  ['Eau solide', 'Eau liquide', 'Air', 'Vapeur d’eau'], [
    ['Un glaçon au congélateur', 0, 'Un glaçon est de l’eau solide : la glace.'],
    ['Une flaque après la pluie', 1, 'L’eau liquide s’étale et prend la forme du creux du sol.'],
    ['Ce qu’on souffle dans un ballon de baudruche', 2, 'On pousse de l’air dans le ballon. L’air occupe de la place.'],
    ['Le givre qui recouvre une vitre', 0, 'Le givre est formé de cristaux de glace.'],
    ['Les gouttes de rosée', 1, 'La rosée est de l’eau liquide en gouttes.'],
    ['Ce qui emplit une bouteille ouverte et sèche', 2, 'La bouteille contient de l’air, même quand on la dit vide.'],
    ['Les cristaux d’un flocon de neige', 0, 'Les cristaux qui forment la neige sont faits de glace.'],
    ['Les gouttes qui apparaissent sur la paroi froide d’un verre', 1, 'De la vapeur d’eau de l’air se transforme en gouttes liquides sur le verre froid.'],
    ['Ce qu’une pompe à vélo fait entrer dans le pneu', 2, 'La pompe pousse de l’air dans le pneu.'],
    ['La couche dure qui se forme à la surface du bassin quand il gèle', 0, 'C’est de l’eau gelée : elle est solide.'],
    ['L’eau qui coule au robinet', 1, 'L’eau liquide s’écoule et peut remplir un récipient.'],
    ['Ce que pousse un éventail vers ton visage', 2, 'L’éventail met l’air en mouvement.'],
    ['Les grêlons qui tombent pendant un orage', 0, 'Un grêlon est un morceau de glace.'],
    ['Les gouttes de pluie sur un parapluie', 1, 'Les gouttes sont de l’eau liquide.'],
    ['Ce que tu sens bouger quand le vent souffle', 2, 'Le vent, c’est de l’air qui se déplace.'],
    ['L’eau invisible qui quitte la casserole, avant de former un petit nuage blanc', 3, 'La vapeur d’eau est un gaz invisible. Le petit nuage blanc près d’une casserole contient des gouttelettes liquides.'],
    ['L’eau passée dans l’air quand un linge humide sèche', 3, 'L’eau liquide s’évapore : elle passe dans l’air sous forme de gaz invisible.'],
    ['L’eau qui s’échappe dans l’air quand une flaque s’évapore', 3, 'En s’évaporant, l’eau liquide de la flaque devient de la vapeur d’eau.'],
  ], (label) => `De quelle matière parle-t-on ?<br><b>${label}</b>`);

const objets = quiz('objets', 'Comprendre les objets et les circuits', 'bulb', [
  ['Dans un circuit à pile, une lampe s’allume puis s’éteint quand on débranche un fil. Pourquoi ?', ['Le courant ne peut plus faire le tour du circuit', 'La pile n’a plus d’énergie dès qu’un fil est débranché', 'Le courant continue à circuler dans la lampe par le fil resté branché'], 'Lorsqu’un fil est débranché, le circuit est ouvert : le courant ne circule plus.'],
  ['La lampe fonctionne quand l’interrupteur est fermé. Que se passe-t-il quand on l’ouvre ?', ['La lampe s’éteint, car le circuit est coupé', 'La lampe reste allumée, car les fils restent en place', 'La lampe s’allume plus fort, car le courant circule mieux'], 'Un interrupteur ouvert interrompt le trajet du courant, même si les fils restent branchés.'],
  ['Avec quoi peut-on fermer un circuit à pile : un fil de cuivre ou du fil de laine ?', ['Un fil de cuivre dénudé aux extrémités', 'Un fil de laine sec', 'Les deux de la même façon'], 'Le cuivre conduit le courant. La laine sèche ne le conduit pas dans cette expérience.'],
  ['Quel matériau isole le cuivre d’un fil électrique ?', ['La gaine de plastique autour du fil', 'Le cuivre au centre', 'Un autre morceau de cuivre nu'], 'La gaine empêche le conducteur de toucher d’autres pièces du circuit.'],
  ['Une lampe est reliée à une seule borne de la pile. Comment fermer le circuit ?', ['Relier son autre contact à l’autre borne', 'Poser une deuxième lampe à côté', 'Laisser le second fil débranché'], 'Le circuit doit relier les deux bornes de la pile en passant par les deux contacts de la lampe.'],
  ['Que faut-il utiliser pour une expérience électrique en classe ?', ['Le matériel à pile prévu par l’adulte', 'Une prise murale', 'Un câble électrique abîmé'], 'Une expérience de classe se fait avec du matériel adapté à basse tension et sous surveillance.'],
  ['À quoi sert la poignée d’une paire de ciseaux ?', ['À tenir et actionner les lames', 'À couper le papier par elle-même', 'À coller les morceaux'], 'La poignée permet aux doigts de faire pivoter les lames.'],
  ['Un chariot est difficile à pousser : l’une des roues ne tourne plus. Par quoi commencer ?', ['Vérifier si quelque chose bloque la roue', 'Ajouter une charge pour appuyer sur la roue', 'Bloquer les autres roues pour qu’elles soient pareilles'], 'Pour déplacer facilement le chariot, ses roues doivent pouvoir tourner.'],
  ['Pourquoi tourne-t-on la manivelle d’une essoreuse à salade ?', ['Pour faire tourner le panier', 'Pour chauffer l’eau', 'Pour peser la salade'], 'Le mouvement de la manivelle est transmis au panier.'],
  ['Pourquoi la tête d’un marteau est-elle souvent en métal ?', ['Pour résister aux chocs', 'Pour absorber l’eau', 'Pour laisser passer la lumière'], 'Un matériau dur et résistant à l’impact convient à une tête de marteau.'],
  ['On verse la même quantité d’eau sur trois tissus. Sous A, le papier reste sec ; sous B, il y a une goutte ; sous C, il est mouillé. Quel tissu choisir pour un parapluie ?', ['A', 'B', 'C'], 'Le tissu A ne laisse pas passer l’eau pendant cet essai. C’est le meilleur choix parmi ces trois tissus.'],
  ['Tu veux fabriquer un petit bateau qui transporte trois billes. Quel essai vérifie qu’il remplit bien ce rôle ?', ['Le mettre à l’eau avec les trois billes', 'Le mettre à l’eau sans les billes', 'Poser les billes dedans sans mettre le bateau à l’eau'], 'Le bateau doit rester à la surface avec la charge. L’essai doit vérifier les deux conditions ensemble.'],
  ['Lou tape une lettre et la voit sur son écran. Quel objet a transmis la lettre à l’ordinateur ?', ['Le clavier', 'L’écran', 'La souris'], 'Le clavier transmet la lettre tapée à l’ordinateur. L’écran sert ici à l’afficher.'],
  ['Lou veut enregistrer sa voix puis écouter le résultat. Que lui faut-il pour ces deux étapes ?', ['Un microphone puis un haut-parleur', 'Un haut-parleur puis un microphone', 'Deux haut-parleurs'], 'Le microphone capte la voix lors de l’enregistrement ; le haut-parleur produit le son à l’écoute.'],
  ['Tu enregistres ton compte rendu sur les escargots. Quel nom t’aidera le plus à le retrouver parmi tes autres fichiers ?', ['Observation des escargots', 'Nouveau document', 'Travail de classe'], 'Un nom qui décrit le sujet aide à distinguer ce fichier des autres travaux.'],
]);

const histoire = sort('histoire', 'Se repérer dans le temps long', 'calendar', 'Range chaque repère dans la période étudiée.',
  ['Préhistoire', 'Antiquité', 'Moyen Âge', 'Temps modernes', 'Époque contemporaine'], [
    ['Les peintures de la grotte de Lascaux', 0, 'Ces peintures datent de la Préhistoire, bien avant l’écriture dans cette région.'],
    ['Les premiers humains taillent des pierres pour en faire des outils', 0, 'On a retrouvé des outils en pierre très anciens, qui témoignent de la Préhistoire.'],
    ['Des villages d’agriculteurs du Néolithique', 0, 'Le Néolithique appartient à la fin de la Préhistoire dans la frise étudiée.'],
    ['Les arènes romaines de Nîmes', 1, 'Elles sont un monument de la période romaine, dans l’Antiquité.'],
    ['La ville de Pompéi est recouverte par les cendres en 79', 1, 'L’an 79 se situe dans l’Antiquité romaine.'],
    ['Les premiers Jeux olympiques à Olympie, en Grèce, en 776 avant notre ère', 1, 'Les jeux d’Olympie existaient déjà dans la Grèce de l’Antiquité. La date les place bien avant le Moyen Âge.'],
    ['Le couronnement de Charlemagne en 800', 2, 'L’année 800 est au Moyen Âge.'],
    ['Le début du chantier de Notre-Dame de Paris au XIIe siècle', 2, 'Le XIIe siècle se situe au Moyen Âge.'],
    ['Les châteaux forts du XIIIe siècle', 2, 'Ces châteaux forts témoignent du Moyen Âge.'],
    ['François Ier devient roi en 1515', 3, '1515 se situe pendant les Temps modernes, après le Moyen Âge.'],
    ['Le château de Versailles sous Louis XIV', 3, 'Le règne de Louis XIV appartient aux Temps modernes.'],
    ['La publication des premiers volumes de l’Encyclopédie en 1751', 3, 'Les premiers volumes paraissent en 1751, avant la Révolution française de 1789.'],
    ['La tour Eiffel ouvre en 1889', 4, 'Dans cette frise, l’époque contemporaine commence en 1789.'],
    ['Les premiers pas sur la Lune en 1969', 4, '1969 appartient à l’époque contemporaine.'],
    ['Les Jeux olympiques de Paris en 2024', 4, 'Cette époque va de la Révolution française jusqu’à aujourd’hui.'],
  ], (label) => `Dans quelle période de la frise historique place-t-on ce repère ?<br><b>${label}</b>`);

const espace = quiz('espace', 'Se repérer sur un plan et un globe', 'map', Array.from({ length: 10 }, (_, i) => {
  const places = ['École', 'Parc', 'Mairie', 'Gare', 'Place', 'Musée'];
  const cells = Array.from({ length: 6 }, (_, index) => places[(index + i % 6) % 6]);
  const letters = ['A', 'B', 'C'];
  const mark = (i + 2 + Math.floor(i / 6)) % cells.length;
  const code = (n) => `${letters[n % 3]}${1 + Math.floor(n / 3)}`;
  const otherColumn = Math.floor(mark / 3) * 3 + (mark + 1) % 3;
  const visual = `<table><caption>Plan du quartier (nord en haut)</caption><thead><tr><th></th>${letters.map((letter) => `<th scope="col">${letter}</th>`).join('')}</tr></thead><tbody>${[0, 3].map((start) => `<tr><th scope="row">${start / 3 + 1}</th>${cells.slice(start, start + 3).map((cell) => `<td>${cell}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  return [`Quelle est la case de ce lieu : <b>${cells[mark]}</b> ?`, [code(mark), code(otherColumn), code((mark + 3) % 6)],
    `Cherche le lieu dans le plan, puis lis sa colonne et sa ligne : ${code(mark)}.`, { visual }];
}).concat([
  ['Sur un plan dont le nord est en haut, où se trouve le sud ?', ['En bas', 'À gauche', 'En haut'], 'Le nord et le sud sont dans des directions opposées.'],
  ['Sur un plan, l’école porte un carré noir. Où peux-tu vérifier le sens des autres signes ?', ['Dans la légende', 'Dans le titre du plan', 'Sur la flèche du nord'], 'La légende explique les symboles. Le titre indique le lieu représenté et la flèche indique une direction.'],
  ['Tu veux suivre l’équateur tout autour de la Terre avec ton doigt, sans quitter le support. Que peux-tu utiliser ?', ['Un globe où l’équateur est tracé', 'Un planisphère à plat', 'Un plan du quartier'], 'Sur le globe, la ligne de l’équateur se referme sur elle-même. Sur le planisphère, elle s’arrête aux deux bords de la carte.'],
  ['Sur quel continent se trouve la France métropolitaine ?', ['L’Europe', 'L’Afrique', 'L’Amérique'], 'La France métropolitaine se trouve en Europe ; des territoires français se trouvent aussi outre-mer.'],
  ['Quel océan sépare l’ouest de l’Europe et l’est de l’Amérique du Nord ?', ['L’Atlantique', 'Le Pacifique', 'L’océan Indien'], 'Sur un planisphère, l’Atlantique se situe entre ces côtes.'],
]));

const paysages = quiz('paysages', 'Lire des paysages et des modes de vie', 'mountain', [
  ['Sur une photo, on voit de longues rangées de plants de vigne entre des chemins. Quelle activité a laissé cette trace ?', ['La culture de la vigne', 'La construction de logements', 'Le transport de voyageurs'], 'Les rangées de plants montrent que des personnes cultivent la terre dans cet espace.'],
  ['Deux ports ont des quais. Sur la photo A, on décharge des caisses de poissons. Sur la photo B, des voyageurs montent avec leurs valises. Quel indice montre une activité de pêche ?', ['Les caisses de poissons déchargées en A', 'Les voyageurs avec des valises en B', 'Les quais visibles sur les deux photos'], 'Les quais équipent plusieurs types de ports. Ce qu’on décharge des bateaux aide à reconnaître l’activité.'],
  ['Sur une ancienne photo, des rails passent devant un bâtiment ; sur une photo récente, une piste cyclable suit exactement le même trajet. Quel changement est visible ?', ['La voie ferrée a laissé place à une piste pour les vélos', 'La piste cyclable a laissé place à une voie ferrée', 'Le bâtiment a changé de place'], 'La comparaison des deux vues montre le changement d’usage d’un même trajet.'],
  ['La photo A montre des sommets élevés séparés par des vallées. La photo B montre des champs à perte de vue, sans pente visible. Laquelle montre un paysage de montagne ?', ['A : les sommets et les vallées montrent un relief marqué', 'B : les grands champs montrent un relief marqué', 'Les deux : des champs peuvent pousser sur des pentes'], 'Le relief visible en A est marqué par des pentes, des sommets et des vallées. En B, on voit une étendue plate.'],
  ['Sur une photo de la cour en juin, une partie du sol est goudronnée. En septembre, on y voit de la terre et des plantations. Qu’est-ce que les photos permettent d’affirmer ?', ['Une partie du sol de la cour a changé', 'Les élèves ont fait seuls tous les travaux', 'Toutes les cours de la ville ont changé'], 'Les photos montrent un changement dans cette cour. Elles ne disent ni qui a fait les travaux ni ce qui se passe ailleurs.'],
  ['Dans la légende du plan : ● = école, ▲ = terrain de sport, ■ = mairie. Dans la case B2, tu vois ▲. Que trouveras-tu en B2 ?', ['Un terrain de sport', 'Une école', 'Une mairie'], 'Le triangle ▲ correspond au terrain de sport dans la légende.'],
  ['Sur deux photos du même lieu, on voit plus de maisons cinquante ans après. Que peut-on dire ?', ['Le quartier s’est construit davantage', 'Toutes les familles vivent pareil', 'Il y a forcément moins d’habitants'], 'On peut comparer les bâtiments visibles sans deviner le mode de vie de chaque personne.'],
  ['Avant, les habitants devaient longer la rivière jusqu’au prochain village pour la traverser. Un nouveau pont relie les deux rues en face l’une de l’autre. Pourquoi le trajet est-il plus court ?', ['On peut traverser à cet endroit', 'Le pont déplace les rues près de l’autre village', 'Le pont raccourcit le cours de la rivière'], 'Le pont relie directement les deux rives : on évite le détour par l’autre village.'],
  ['Devant l’école, les élèves marchent au bord des voitures. Quel aménagement leur donnerait un espace continu le long de la rue ?', ['Un trottoir qui longe la rue', 'Un passage piéton devant la porte', 'Un arrêt de bus avec un abri'], 'Le trottoir est réservé aux piétons le long de la rue. Un passage piéton sert à traverser à un endroit précis.'],
  ['Sur une plage, des sauveteurs surveillent l’espace entre deux drapeaux. Que change cet aménagement pour les baigneurs ?', ['Ils peuvent repérer la zone de baignade surveillée', 'Ils peuvent se baigner partout sous surveillance', 'Ils peuvent prévoir la hauteur des vagues grâce aux drapeaux'], 'Les drapeaux délimitent la zone surveillée ; la surveillance ne s’étend pas automatiquement à toute la plage.'],
  ['Quel document est le plus utile pour comparer deux paysages différents ?', ['Une photo de chaque lieu prise d’assez loin', 'La liste des prénoms de la classe', 'Un seul dessin sans légende'], 'Deux vues d’ensemble permettent de comparer les bâtiments, le relief ou la végétation.'],
  ['Pour étudier les trajets vers l’école dans deux lieux, que peut-on comparer ?', ['Les distances et les moyens de transport utilisés', 'Seulement la couleur des cartables', 'Le nom du maître ou de la maîtresse'], 'Les trajets dépendent, entre autres, de la distance et des transports disponibles.'],
  ['Des maisons sont construites sur pilotis dans un lieu souvent inondé. À quoi servent les pilotis ?', ['À surélever le plancher', 'À faire monter le niveau de la rivière', 'À supprimer la pluie'], 'Les pilotis élèvent le bâtiment au-dessus du sol.'],
  ['Quelle source aide le mieux à connaître les jeux d’une personne lorsqu’elle était enfant ?', ['Son témoignage sur son enfance', 'Une météo de cette semaine', 'Une carte routière seule'], 'Son témoignage donne un souvenir personnel utile à comparer avec d’autres traces.'],
  ['Des enfants vivent dans deux pays différents. Que faut-il faire avant de comparer leurs repas ?', ['Observer des exemples précis et poser des questions', 'Supposer que chaque pays n’a qu’un seul plat', 'Conclure à partir d’une seule image sans contexte'], 'Les habitudes varient même dans un pays : il vaut mieux comparer des situations précises.'],
]);

export default [
  qlm('observer', 'Le vivant, la matière et les objets', 'Observer le monde', 'leaf', [livingPractice, matter, objets]),
  qlm('se-reperer', 'Le temps, l’espace et les modes de vie', 'Se repérer', 'globe', [histoire, espace, paysages]),
];
