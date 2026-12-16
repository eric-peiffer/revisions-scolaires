import { chapter, quiz, sort, withPractice } from './format.js';

const qlm = (...args) => chapter('qlm', ...args);
const vivant = quiz('vivant', 'Grandir, se nourrir et être en bonne santé', 'leaf', [
  ['Que voit-on d’abord chez un haricot qui germe ?', ['Une racine sort de la graine', 'Une fleur s’ouvre', 'Une gousse apparaît'], 'La racine sort d’abord et aide la jeune plante à puiser de l’eau.'],
  ['Quelle étape vient après la fleur du haricot ?', ['La formation de la gousse', 'La germination de cette même plante', 'La première racine'], 'La gousse est un fruit qui peut contenir de nouvelles graines.'],
  ['Chez le papillon, que tire-t-on de l’observation des œufs ?', ['Des chenilles en sortent', 'Des chrysalides pondent les œufs', 'Des papillons adultes en sortent'], 'Le papillon passe par les étapes œuf, chenille, chrysalide puis adulte.'],
  ['Pourquoi comparer deux pots avec les mêmes graines, dont un seul reçoit de l’eau ?', ['Pour étudier le rôle de l’eau', 'Pour connaître le nom de la plante', 'Pour étudier deux espèces'], 'Si seul l’arrosage change, on peut comparer les effets de l’eau.'],
  ['Pour tester le rôle de la lumière, que faut-il changer entre deux pots ?', ['La quantité de lumière seulement', 'La lumière et l’arrosage', 'La taille du pot seulement'], 'On garde l’arrosage et les autres conditions identiques afin de comparer la lumière.'],
  ['Que mange le lapin sauvage parmi ces aliments ?', ['Des herbes', 'Des mouches', 'Des poissons'], 'Le lapin se nourrit de végétaux : il est herbivore.'],
  ['Un merle mange des vers et des baies. Que mange-t-il ?', ['Des animaux et des végétaux', 'Seulement des végétaux', 'Seulement des animaux'], 'Les vers sont des animaux ; les baies viennent de plantes.'],
  ['Quelle chaîne alimentaire est possible ?', ['Herbe → lapin → renard', 'Lapin → herbe → renard', 'Renard → lapin → herbe'], 'Ici, la flèche veut dire « est mangé par ». Le lapin mange l’herbe, le renard peut manger le lapin.'],
  ['À quoi servent les racines d’une plante ?', ['À l’ancrer et à puiser de l’eau', 'À attirer les insectes par leurs couleurs', 'À porter les fruits en l’air'], 'Les racines retiennent la plante dans le sol et y absorbent notamment l’eau.'],
  ['Dans un jardin, quelle action aide les pollinisateurs ?', ['Laisser des fleurs adaptées pousser', 'Couper toutes les fleurs dès l’ouverture', 'Recouvrir la terre de plastique'], 'Des fleurs offrent notamment du nectar ou du pollen à des insectes.'],
  ['Après avoir joué dehors, quel geste prépare le goûter ?', ['Se laver les mains avec du savon', 'Essuyer ses mains sur son pantalon', 'Tremper seulement ses doigts dans l’eau'], 'Le savon, le frottement et le rinçage aident à enlever les saletés et des microbes.'],
  ['Pour étancher sa soif au quotidien, quelle boisson choisir ?', ['De l’eau', 'Du sirop pur', 'Un soda à chaque repas'], 'L’eau hydrate sans sucre ajouté.'],
  ['À quoi sert le sommeil ?', ['À récupérer et à mieux apprendre', 'À remplacer l’eau', 'À empêcher le corps de grandir'], 'Dormir aide le corps et le cerveau à récupérer.'],
  ['Comment composer des repas variés ?', ['Faire varier les aliments au fil des repas', 'Choisir toujours le même aliment', 'Ne prendre que des boissons'], 'Différents aliments apportent des éléments différents à ton corps.'],
  ['Pourquoi observer plusieurs escargots dans un jardin ?', ['Pour comparer leurs ressemblances et différences', 'Pour prouver que tous les animaux sont identiques', 'Pour trouver la date du jardin'], 'Comparer des observations aide à décrire des êtres vivants.'],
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
      title: 'Pars du gland. Comment pousse le chêne ?',
      steps: ['Gland', 'Première racine', 'Jeune pousse avec des feuilles', 'Arbre adulte'],
      explain: 'Le gland germe. Sa racine sort avant la pousse qui se développe au-dessus de la terre.',
    },
    {
      title: 'Pars de l’œuf. Comment grandit la grenouille ?',
      steps: ['Œuf', 'Têtard sans pattes', 'Têtard avec des pattes', 'Grenouille sans queue'],
      explain: 'Le têtard grandit, ses pattes se développent et sa queue disparaît peu à peu.',
    },
    {
      title: 'Pars de la graine. Comment pousse le haricot ?',
      steps: ['Graine', 'Première racine', 'Fleur', 'Gousse'],
      explain: 'Après la germination, le haricot pousse et fleurit. Une fleur fécondée donne une gousse.',
    },
    {
      title: 'Pars de l’herbe. Construis la chaîne alimentaire.',
      steps: ['Herbe', 'Criquet', 'Mésange'],
      explain: 'L’herbe est mangée par le criquet. Le criquet peut être mangé par la mésange.',
    },
  ],
});

const matter = sort('matiere', 'Observer l’eau et l’air', 'drop', 'Classe la matière décrite sur chaque carte.',
  ['Eau solide', 'Eau liquide', 'Air', 'Vapeur d’eau'], [
    ['Un glaçon au congélateur', 0, 'Un glaçon est de l’eau solide : la glace.'],
    ['Une flaque après la pluie', 1, 'L’eau liquide s’étale et prend la forme du creux du sol.'],
    ['Ce qui gonfle un ballon de baudruche', 2, 'On pousse de l’air dans le ballon. L’air occupe de la place.'],
    ['Le givre qui recouvre une vitre', 0, 'Le givre est formé de cristaux de glace.'],
    ['Les gouttes de rosée', 1, 'La rosée est de l’eau liquide en gouttes.'],
    ['Ce qui emplit une bouteille ouverte et sèche', 2, 'La bouteille contient de l’air, même quand on la dit vide.'],
    ['Les cristaux d’un flocon de neige', 0, 'Les cristaux qui forment la neige sont faits de glace.'],
    ['Les gouttes qui apparaissent sur la paroi froide d’un verre', 1, 'De la vapeur d’eau de l’air se transforme en gouttes liquides sur le verre froid.'],
    ['Ce qui s’échappe d’une chambre à air percée', 2, 'L’air de la chambre à air s’échappe par le trou.'],
    ['La glace qui flotte sur le bassin en hiver', 0, 'C’est de l’eau gelée : elle est solide.'],
    ['L’eau qui coule au robinet', 1, 'L’eau liquide s’écoule et peut remplir un récipient.'],
    ['Ce que pousse un éventail vers ton visage', 2, 'L’éventail met l’air en mouvement.'],
    ['Les grêlons qui tombent pendant un orage', 0, 'Un grêlon est un morceau de glace.'],
    ['Les gouttes de pluie sur un parapluie', 1, 'Les gouttes sont de l’eau liquide.'],
    ['Ce que tu sens bouger quand le vent souffle', 2, 'Le vent, c’est de l’air qui se déplace.'],
    ['L’eau sous forme de gaz invisible', 3, 'La vapeur d’eau est un gaz invisible. Le petit nuage blanc près d’une casserole contient des gouttelettes liquides.'],
    ['L’eau passée dans l’air quand un linge humide sèche', 3, 'L’eau liquide s’évapore : elle passe dans l’air sous forme de gaz invisible.'],
    ['L’eau qui s’échappe dans l’air quand une flaque s’évapore', 3, 'En s’évaporant, l’eau liquide de la flaque devient de la vapeur d’eau.'],
  ]);

const objets = quiz('objets', 'Comprendre les objets et les circuits', 'bulb', [
  ['Quel objet éclaire quand il est branché à une pile dans un circuit fermé ?', ['Une petite lampe adaptée', 'Un trombone', 'Un bouton en plastique'], 'La lampe reçoit de l’énergie lorsque le courant peut circuler dans le circuit fermé.'],
  ['Pourquoi une lampe s’éteint-elle quand on ouvre son interrupteur ?', ['Le circuit est coupé', 'La pile disparaît', 'Le fil change de matériau'], 'Un interrupteur ouvert interrompt le trajet du courant.'],
  ['Avec quoi peut-on fermer un circuit à pile : un fil de cuivre ou du fil de laine ?', ['Un fil de cuivre dénudé aux extrémités', 'Un fil de laine sec', 'Les deux de la même façon'], 'Le cuivre conduit le courant. La laine sèche ne le conduit pas dans cette expérience.'],
  ['Quel matériau isole le cuivre d’un fil électrique ?', ['La gaine de plastique autour du fil', 'Le cuivre au centre', 'Un autre morceau de cuivre nu'], 'La gaine empêche le conducteur de toucher d’autres pièces du circuit.'],
  ['Une lampe est reliée à une seule borne de la pile. Comment fermer le circuit ?', ['Relier son autre contact à l’autre borne', 'Poser une deuxième lampe à côté', 'Laisser le second fil débranché'], 'Le circuit doit relier les deux bornes de la pile en passant par les deux contacts de la lampe.'],
  ['Que faut-il utiliser pour une expérience électrique en classe ?', ['Le matériel à pile prévu par l’adulte', 'Une prise murale', 'Un câble électrique abîmé'], 'Une expérience de classe se fait avec du matériel adapté à basse tension et sous surveillance.'],
  ['À quoi sert la poignée d’une paire de ciseaux ?', ['À tenir et actionner les lames', 'À couper le papier par elle-même', 'À coller les morceaux'], 'La poignée permet aux doigts de faire pivoter les lames.'],
  ['À quoi servent les roues d’un chariot ?', ['À le faire rouler', 'À l’empêcher de bouger', 'À mesurer sa masse'], 'Les roues tournent pour permettre le déplacement du chariot.'],
  ['Pourquoi tourne-t-on la manivelle d’une essoreuse à salade ?', ['Pour faire tourner le panier', 'Pour chauffer l’eau', 'Pour peser la salade'], 'Le mouvement de la manivelle est transmis au panier.'],
  ['Pourquoi la tête d’un marteau est-elle souvent en métal ?', ['Pour résister aux chocs', 'Pour absorber l’eau', 'Pour laisser passer la lumière'], 'Un matériau dur et résistant à l’impact convient à une tête de marteau.'],
  ['Quelle partie arrête en général la pluie sur un parapluie ?', ['La toile', 'La poignée', 'Le bouton'], 'La toile tendue forme la surface qui intercepte les gouttes.'],
  ['Pour fabriquer un objet qui doit flotter, quel essai aide le plus ?', ['Tester un modèle dans l’eau', 'Choisir sa couleur au hasard', 'Observer son ombre'], 'Un essai permet de vérifier si le modèle remplit sa fonction.'],
  ['Quel appareil permet de saisir du texte sur un ordinateur ?', ['Le clavier', 'Le haut-parleur', 'La lampe de bureau'], 'Le clavier envoie les lettres que l’on tape à l’ordinateur.'],
  ['Quel appareil permet d’entendre un enregistrement ?', ['Un haut-parleur', 'Une souris', 'Une règle'], 'Le haut-parleur transforme le signal en son.'],
  ['Tu veux retrouver un texte plus tard sur le même appareil. Que faire ?', ['Enregistrer le fichier avec un nom clair', 'Éteindre avant de l’enregistrer', 'Augmenter la luminosité'], 'Enregistrer et donner un nom précis aide à retrouver le bon fichier.'],
]);

const histoire = sort('histoire', 'Se repérer dans le temps long', 'calendar', 'Range chaque repère dans la période étudiée.',
  ['Préhistoire', 'Antiquité', 'Moyen Âge', 'Temps modernes', 'Époque contemporaine'], [
    ['Les peintures de la grotte de Lascaux', 0, 'Ces peintures datent de la Préhistoire, bien avant l’écriture dans cette région.'],
    ['Les premiers humains taillent des pierres pour en faire des outils', 0, 'On a retrouvé des outils en pierre très anciens, qui témoignent de la Préhistoire.'],
    ['Des villages d’agriculteurs du Néolithique', 0, 'Le Néolithique appartient à la fin de la Préhistoire dans la frise étudiée.'],
    ['Les arènes romaines de Nîmes', 1, 'Elles sont un monument de la période romaine, dans l’Antiquité.'],
    ['La ville de Pompéi est recouverte par les cendres en 79', 1, 'L’an 79 se situe dans l’Antiquité romaine.'],
    ['Les premiers Jeux olympiques de la Grèce antique', 1, 'La Grèce antique fait partie de l’Antiquité.'],
    ['Le couronnement de Charlemagne en 800', 2, 'L’année 800 est au Moyen Âge.'],
    ['Le début du chantier de Notre-Dame de Paris au XIIe siècle', 2, 'Le XIIe siècle se situe au Moyen Âge.'],
    ['Les châteaux forts du XIIIe siècle', 2, 'Ces châteaux forts témoignent du Moyen Âge.'],
    ['François Ier devient roi en 1515', 3, '1515 se situe pendant les Temps modernes, après le Moyen Âge.'],
    ['Le château de Versailles sous Louis XIV', 3, 'Le règne de Louis XIV appartient aux Temps modernes.'],
    ['La publication des premiers volumes de l’Encyclopédie au XVIIIe siècle', 3, 'Ces premiers volumes paraissent avant 1789, à la fin des Temps modernes.'],
    ['La tour Eiffel ouvre en 1889', 4, 'Dans cette frise, l’époque contemporaine commence en 1789.'],
    ['Les premiers pas sur la Lune en 1969', 4, '1969 appartient à l’époque contemporaine.'],
    ['Les Jeux olympiques de Paris en 2024', 4, 'Cette époque va de la Révolution française jusqu’à aujourd’hui.'],
  ]);

const espace = quiz('espace', 'Se repérer sur un plan et un globe', 'map', Array.from({ length: 10 }, (_, i) => {
  const places = ['École', 'Parc', 'Mairie', 'Gare', 'Place', 'Musée'];
  const cells = Array.from({ length: 6 }, (_, index) => places[(index + i % 6) % 6]);
  const letters = ['A', 'B', 'C'];
  const mark = (i * 3 + 2 + Math.floor(i / 6)) % cells.length;
  const code = (n) => `${letters[n % 3]}${1 + Math.floor(n / 3)}`;
  const visual = `<table><caption>Plan du quartier (nord en haut)</caption><thead><tr><th></th>${letters.map((letter) => `<th scope="col">${letter}</th>`).join('')}</tr></thead><tbody>${[0, 3].map((start) => `<tr><th scope="row">${start / 3 + 1}</th>${cells.slice(start, start + 3).map((cell) => `<td>${cell}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  return [`Quelle est la case de ce lieu : <b>${cells[mark]}</b> ?`, [code(mark), code((mark + 1) % 6), code((mark + 3) % 6)],
    `Cherche le lieu dans le plan, puis lis sa colonne et sa ligne : ${code(mark)}.`, { visual }];
}).concat([
  ['Sur un plan dont le nord est en haut, où se trouve le sud ?', ['En bas', 'À gauche', 'En haut'], 'Le nord et le sud sont dans des directions opposées.'],
  ['Que montre la légende d’un plan ?', ['Ce que signifient les signes et les couleurs', 'Le nom du dessinateur seulement', 'Le temps qu’il fera'], 'La légende explique de quoi les symboles sont le signe.'],
  ['Quel objet représente toute la Terre sous forme de boule ?', ['Un globe', 'Un plan de classe', 'Une photographie du quartier'], 'Le globe terrestre donne une représentation en trois dimensions de la Terre.'],
  ['Sur quel continent se trouve la France métropolitaine ?', ['L’Europe', 'L’Afrique', 'L’Amérique'], 'La France métropolitaine se trouve en Europe ; des territoires français se trouvent aussi outre-mer.'],
  ['Quel océan sépare l’ouest de l’Europe et l’est de l’Amérique du Nord ?', ['L’Atlantique', 'Le Pacifique', 'L’océan Indien'], 'Sur un planisphère, l’Atlantique se situe entre ces côtes.'],
]));

const paysages = quiz('paysages', 'Lire des paysages et des modes de vie', 'mountain', [
  ['Une photo montre des champs et de petites routes. Quel indice évoque un paysage agricole ?', ['Les champs cultivés', 'Le ciel', 'La couleur de la photo'], 'Les parcelles cultivées sont une trace visible de l’agriculture.'],
  ['Qu’est-ce qui aide à reconnaître un port de pêche ?', ['Des quais et des bateaux de pêche', 'Des pistes de ski', 'Des tours de bureaux seulement'], 'Les quais relient les bateaux à la terre pour charger ou débarquer.'],
  ['Quel aménagement sert au train ?', ['Une gare et des rails', 'Une piste d’envol', 'Un phare'], 'La gare accueille les voyageurs ; les rails guident les trains.'],
  ['Quel indice signale que le paysage est en montagne ?', ['Des pentes et des sommets élevés', 'Un passage piéton', 'Une fontaine'], 'Le relief, notamment les pentes et les sommets, aide à reconnaître la montagne.'],
  ['Une école remplace un sol goudronné par un jardin. Quel changement verrait-on ?', ['De la terre et des plantes à la place du goudron', 'Une nouvelle montagne', 'Un déplacement de l’école'], 'Les activités humaines modifient les paysages, même à petite échelle.'],
  ['Comment trouver un terrain de sport sur le plan du quartier ?', ['Repérer sur le plan le symbole indiqué dans la légende', 'Chercher toujours à gauche de l’école', 'Regarder seulement au centre du plan'], 'La légende donne le symbole correspondant à cet équipement.'],
  ['Sur deux photos du même lieu, on voit plus de maisons cinquante ans après. Que peut-on dire ?', ['Le quartier s’est construit davantage', 'Toutes les familles vivent pareil', 'Il y a forcément moins d’habitants'], 'On peut comparer les bâtiments visibles sans deviner le mode de vie de chaque personne.'],
  ['Quel est un moyen commun de traverser une rivière sans mouiller ses pieds ?', ['Un pont', 'Une place', 'Un tunnel aérien'], 'Un pont relie les deux rives en passant au-dessus de l’eau.'],
  ['Quel aménagement aide à marcher près d’une route ?', ['Un trottoir', 'Un quai ferroviaire', 'Un champ de blé'], 'Le trottoir réserve un espace pour les piétons.'],
  ['Quelle activité est liée à une plage surveillée ?', ['Se baigner là où c’est autorisé', 'Prendre un train dans l’eau', 'Cultiver le sommet d’une montagne'], 'Sur certains littoraux, des aménagements permettent la baignade.'],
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
