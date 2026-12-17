// SVT – Chapitre 2 : se nourrir (besoins alimentaires, groupes d'aliments, origine et transformation des aliments,
// conservation et micro-organismes). Hand-written question bank.

const Q = (prompt, choices, explain) => ({ kind: 'mcq', prompt, choices, answer: 0, explain });

// ---------- 1. Besoins alimentaires ----------

const BESOINS_QUIZ = [
  Q('À quoi servent les aliments ?', ['À fournir de l\'énergie et la matière pour grandir et réparer le corps', 'Seulement à avoir bon goût', 'Seulement à boire', 'À rien, on peut s\'en passer'],
    "Les aliments apportent l'<b>énergie</b> pour bouger, respirer, garder le corps chaud, et la <b>matière</b> pour grandir et se réparer."),
  Q('Qui a le plus de besoins en énergie ?', ['Un cycliste pendant le Tour de France', 'Un enfant qui lit', 'Une personne qui dort', 'Une personne assise devant la télé'],
    "Plus on fait d'<b>activité physique</b>, plus on dépense d'énergie, donc plus on a besoin de manger."),
  Q('Les besoins alimentaires dépendent…', ['de l\'âge, de l\'activité et de l\'environnement', 'uniquement de la couleur des cheveux', 'du jour de la semaine', 'de rien, ils sont les mêmes pour tous'],
    "Les besoins <b>varient</b> selon l'âge, l'activité physique, le sexe, la taille et l'environnement (froid, chaleur)."),
  Q('Pourquoi un adolescent a-t-il de grands besoins alimentaires ?', ['Parce qu\'il grandit vite', 'Parce qu\'il dort beaucoup', 'Parce qu\'il est petit', 'Parce qu\'il va à l\'école'],
    "Pendant la <b>croissance</b>, le corps fabrique beaucoup de nouvelle matière (os, muscles) : il lui faut plus d'aliments."),
  Q('Un randonneur dans le froid de la montagne a besoin…', ['de plus d\'énergie pour garder son corps chaud', 'de moins manger', 'de ne boire que de l\'eau glacée', 'd\'aucun aliment'],
    "Dans le <b>froid</b>, le corps dépense de l'énergie pour rester à 37 °C : les besoins augmentent."),
  Q('Quand il fait très chaud, il faut surtout…', ['boire davantage d\'eau', 'manger plus de sucre', 'arrêter de boire', 'manger plus de sel'],
    "La transpiration fait perdre de l'eau : il faut <b>boire</b> plus pour compenser."),
  Q('Quelle est la seule boisson indispensable ?', ['L\'eau', 'Le soda', 'Le jus de fruit', 'Le sirop'],
    "L'<b>eau</b> est la seule boisson indispensable. Les sodas et sirops contiennent beaucoup de sucre."),
  Q('À quoi servent les repas répartis dans la journée ?', ['À apporter de l’énergie et des nutriments à différents moments', 'À empêcher le corps d’utiliser de l’énergie', 'À fournir exclusivement du sucre', 'À remplacer l’eau nécessaire au corps'],
    "Les repas apportent des <b>nutriments</b> et de l'énergie. On peut les répartir dans la journée selon ses besoins."),
  Q('Après la nuit, que peut apporter un petit-déjeuner ?', ['De l’énergie et des nutriments pour la matinée', 'Seulement de l’air', 'Aucun nutriment', 'Une dispense de boire de l’eau'],
    "Le <b>petit-déjeuner</b> est une occasion de boire et de manger après la nuit."),
  Q('Si on mange beaucoup plus que ses besoins, sans bouger…', ['le corps stocke l\'excès sous forme de graisse', 'le corps rejette tout', 'on grandit plus vite', 'on devient plus fort'],
    "L'<b>excès</b> est mis en réserve sous forme de graisse ; à la longue, cela peut nuire à la santé."),
  Q('Si on mange moins que ses besoins pendant longtemps…', ['on maigrit et on se fatigue', 'on devient plus fort', 'on grandit plus vite', 'rien ne change'],
    "Le corps utilise ses réserves puis manque d'<b>énergie</b> et de matière : fatigue, amaigrissement."),
  Q('Lequel a les besoins en énergie les plus faibles ?', ['Un bébé de 6 mois', 'Un adolescent sportif', 'Un adulte maçon', 'Un adulte qui fait du vélo'],
    "Un <b>bébé</b> est petit : ses besoins totaux sont faibles, même s'ils sont élevés pour sa taille."),
  Q('Une femme enceinte a des besoins…', ['un peu plus élevés, car le bébé grandit en elle', 'nuls', 'plus faibles', 'identiques à ceux d\'un bébé'],
    "Le bébé se construit à partir de ce que mange sa mère : ses <b>besoins augmentent</b>."),
  Q('L\'énergie apportée par les aliments se mesure en…', ['kilocalories (kcal) ou kilojoules (kJ)', 'litres', 'mètres', 'degrés'],
    "Sur les emballages, l'énergie est écrite en <b>kcal</b> et en <b>kJ</b>."),
  Q('Où trouve-t-on les informations sur ce que contient un aliment ?', ['Sur l\'étiquette (tableau nutritionnel)', 'Sur le ticket de caisse', 'Dans le code-barres seulement', 'Nulle part'],
    "L'<b>étiquette</b> indique l'énergie, les graisses, les sucres, le sel… pour 100 g."),
  Q('Pour 100 g, une étiquette annonce 16 g de sucres pour le produit A et 9 g pour le produit B. Lequel contient le moins de sucres à masse égale ?', ['Le produit B', 'Le produit A', 'Les deux en contiennent autant', 'Le tableau ne le dit pas'],
    "On compare pour la <b>même quantité</b> (100 g) : 9 g est inférieur à 16 g."),
];

// ---------- 2. Groupes d'aliments ----------

const GROUP_BINS = [
  { id: 'fl', label: 'Fruits et légumes', icon: '🥕' },
  { id: 'fec', label: 'Féculents', icon: '🍞' },
  { id: 'lait', label: 'Produits laitiers', icon: '🧀' },
  { id: 'vpo', label: 'Viande, poisson, œufs', icon: '🍗' },
  { id: 'mg', label: 'Matières grasses', icon: '🧈' },
  { id: 'sucre', label: 'Produits sucrés', icon: '🍬' },
];

const GROUP_ITEMS = [
  { label: 'Pomme', icon: '🍎', bin: 'fl', explain: "Fruit : apporte des <b>vitamines</b>, des fibres et de l'eau." },
  { label: 'Carotte', icon: '🥕', bin: 'fl', explain: "Légume : <b>vitamines</b> et fibres." },
  { label: 'Haricots verts', icon: '🫛', bin: 'fl', explain: "Ce sont des légumes : groupe <b>fruits et légumes</b>." },
  { label: 'Banane', icon: '🍌', bin: 'fl', explain: "Fruit : <b>fruits et légumes</b>." },
  { label: 'Tomate', icon: '🍅', bin: 'fl', explain: "La tomate est un fruit qu'on mange comme un légume : <b>fruits et légumes</b>." },
  { label: 'Pain', icon: '🍞', bin: 'fec', explain: "Fait avec de la farine de blé : <b>féculent</b>, il apporte de l'énergie durable." },
  { label: 'Pâtes', icon: '🍝', bin: 'fec', explain: "Faites avec du blé : <b>féculent</b>." },
  { label: 'Riz', icon: '🍚', bin: 'fec', explain: "Céréale : <b>féculent</b>." },
  { label: 'Pomme de terre', icon: '🥔', bin: 'fec', explain: "Piège ! Elle est riche en amidon : c'est un <b>féculent</b>, pas un légume vert." },
  { label: 'Lait', icon: '🥛', bin: 'lait', explain: "<b>Produit laitier</b> : riche en calcium pour les os." },
  { label: 'Yaourt', icon: '🥣', bin: 'lait', explain: "Fait avec du lait : <b>produit laitier</b>." },
  { label: 'Fromage', icon: '🧀', bin: 'lait', explain: "Fait avec du lait : <b>produit laitier</b>, riche en calcium." },
  { label: 'Œuf', icon: '🥚', bin: 'vpo', explain: "Groupe <b>viande, poisson, œufs</b> : riche en protéines pour construire les muscles." },
  { label: 'Poulet', icon: '🍗', bin: 'vpo', explain: "Viande : <b>protéines</b>." },
  { label: 'Sardine', icon: '🐟', bin: 'vpo', explain: "Poisson : groupe <b>viande, poisson, œufs</b>." },
  { label: 'Jambon', icon: '🥓', bin: 'vpo', explain: "Viande de porc : <b>viande, poisson, œufs</b>." },
  { label: 'Beurre', icon: '🧈', bin: 'mg', explain: "Fait à partir de la crème du lait, mais presque uniquement du gras : <b>matières grasses</b>." },
  { label: 'Huile d\'olive', icon: '🫒', bin: 'mg', explain: "<b>Matière grasse</b> : très énergétique, à utiliser en petite quantité." },
  { label: 'Bonbons', icon: '🍬', bin: 'sucre', explain: "Presque uniquement du sucre : <b>produits sucrés</b>, à limiter." },
  { label: 'Confiture', icon: '🍯', bin: 'sucre', explain: "Fruits cuits avec beaucoup de sucre : <b>produits sucrés</b>." },
  { label: 'Soda', icon: '🥤', bin: 'sucre', explain: "Une canette contient l'équivalent de plusieurs morceaux de sucre : <b>produits sucrés</b>." },
];

const REPAS_QUIZ = [
  Q('Un repas équilibré contient…', ['des aliments de plusieurs groupes', 'un seul groupe d\'aliments', 'uniquement des produits sucrés', 'uniquement de la viande'],
    "Chaque groupe apporte des choses différentes : un repas <b>équilibré</b> associe plusieurs groupes."),
  Q('Pour quel groupe conseille-t-on au moins cinq portions par jour ?', ['Les fruits et légumes', 'Les produits sucrés', 'Les matières grasses', 'Les sodas'],
    "Le repère concerne <b>cinq portions de fruits et légumes</b> par jour, à répartir sur la journée."),
  Q('Quel groupe faut-il limiter ?', ['Les produits sucrés', 'Les fruits', 'Les légumes', 'L\'eau'],
    "Trop de sucre favorise les caries et le surpoids : <b>limiter</b> les produits sucrés."),
  Q('Au petit déjeuner, Lina a pris du pain, du fromage blanc et une pomme. À midi, elle prend du riz et des lentilles. Quel ajout apporte pour la première fois une portion de légumes à sa journée ?', ['Des carottes râpées', 'Une deuxième pomme', 'Un yaourt nature', 'Un morceau de pain complet'],
    "Les carottes ajoutent un légume. Les autres choix peuvent aussi faire partie d’un repas : ici, l’objectif est de varier les aliments déjà pris au cours de la journée."),
  Q('Les produits laitiers apportent surtout…', ['du calcium pour les os et les dents', 'des fibres', 'du sucre seulement', 'de la vitamine C'],
    "Le <b>calcium</b> du lait, des yaourts et du fromage solidifie les os."),
  Q('Les féculents (pain, pâtes, riz) apportent surtout…', ['de l\'énergie', 'du calcium', 'de la vitamine C', 'rien d\'utile'],
    "Les <b>féculents</b> apportent surtout de l'<b>amidon</b>, une source d'énergie pour bouger, réfléchir et grandir."),
  Q('Viande, poisson et œufs apportent surtout…', ['des protéines pour construire les muscles', 'du sucre', 'des fibres', 'de l\'eau'],
    "Les <b>protéines</b> servent à construire et réparer le corps."),
  Q('Les fruits et légumes apportent surtout…', ['des vitamines, des fibres et de l\'eau', 'beaucoup de graisses', 'beaucoup de sucre ajouté', 'du calcium seulement'],
    "<b>Vitamines</b>, minéraux et <b>fibres</b> : indispensables au bon fonctionnement du corps."),
];

// ---------- 3. Origine et transformation des aliments ----------

const ORIGINE_BINS = [
  { id: 'ani', label: 'Origine animale', icon: '🐄' },
  { id: 'veg', label: 'Origine végétale', icon: '🌾' },
  { id: 'min', label: 'Origine minérale', icon: '🧂' },
];

const ORIGINE_ITEMS = [
  { label: 'Lait', icon: '🥛', bin: 'ani', explain: "Produit par la vache (ou la chèvre, la brebis) : <b>origine animale</b>." },
  { label: 'Œuf', icon: '🥚', bin: 'ani', explain: "Pondu par la poule : <b>origine animale</b>." },
  { label: 'Lait de chèvre', icon: '🐐', bin: 'ani', explain: "Le lait est produit par un animal : <b>origine animale</b>." },
  { label: 'Beurre', icon: '🧈', bin: 'ani', explain: "Fait avec la crème du lait : <b>origine animale</b>." },
  { label: 'Steak', icon: '🥩', bin: 'ani', explain: "Viande de bœuf : <b>origine animale</b>." },
  { label: 'Yaourt', icon: '🥣', bin: 'ani', explain: "Fait avec du lait : <b>origine animale</b>." },
  { label: 'Farine de blé', icon: '🌾', bin: 'veg', explain: "Grains de blé moulus : <b>origine végétale</b>." },
  { label: 'Huile de tournesol', icon: '🌻', bin: 'veg', explain: "Extraite des graines de tournesol : <b>origine végétale</b>." },
  { label: 'Sucre', icon: '🍬', bin: 'veg', explain: "Extrait de la betterave ou de la canne à sucre : <b>origine végétale</b>." },
  { label: 'Riz', icon: '🍚', bin: 'veg', explain: "Graines d'une plante : <b>origine végétale</b>." },
  { label: 'Fève de cacao', icon: '🫘', bin: 'veg', explain: "Graine du cacaoyer : <b>origine végétale</b>." },
  { label: 'Pomme', icon: '🍎', bin: 'veg', explain: "Fruit du pommier : <b>origine végétale</b>." },
  { label: 'Sel', icon: '🧂', bin: 'min', explain: "Tiré de l'eau de mer ou de mines : <b>origine minérale</b>, jamais vivant." },
  { label: 'Eau minérale', icon: '💧', bin: 'min', explain: "L'eau est <b>minérale</b> : elle n'a jamais été vivante." },
  { label: 'Bicarbonate de sodium', icon: '🥄', bin: 'min', explain: "Le bicarbonate de sodium est un produit <b>minéral</b>." },
  { label: 'Jus d\'orange', icon: '🍊', bin: 'veg', explain: "Pressé à partir d'oranges : <b>origine végétale</b>." },
];

const TRANSFO_SEQUENCES = [
  { title: 'Du blé au pain', steps: ['Semer le blé', 'Récolter les grains (moisson)', 'Moudre les grains en farine', 'Pétrir la farine avec eau, sel et levure', 'Laisser lever la pâte', 'Cuire au four'],
    explain: "Agriculteur → meunier → boulanger. La <b>levure</b> (un champignon microscopique) fait gonfler la pâte." },
  { title: 'Du lait au yaourt', steps: ['Traire la vache', 'Chauffer le lait pour réduire les micro-organismes présents', 'Ajouter des bactéries lactiques (ferments) après refroidissement', 'Laisser les ferments agir', 'Mettre au réfrigérateur'],
    explain: "Les <b>bactéries lactiques</b> transforment le sucre du lait : le lait épaissit et devient acide. C'est une <b>fermentation</b>." },
  { title: 'Du lait au fromage', steps: ['Traire la vache', 'Faire cailler le lait (ferments, présure)', 'Égoutter le caillé', 'Mouler et saler', 'Affiner en cave'],
    explain: "Les ferments font <b>cailler</b> le lait ; pendant l'affinage, des micro-organismes donnent le goût du fromage." },
  { title: 'De l\'olive à l\'huile', steps: ['Récolter les olives', 'Laver et broyer les olives en pâte', 'Presser la pâte', 'Laisser l\'huile se séparer de l\'eau', 'Mettre l\'huile en bouteille'],
    explain: "L'huile est contenue dans le fruit : on la fait sortir en <b>broyant</b> et en <b>pressant</b>." },
  { title: 'De la betterave au sucre', steps: ['Récolter les betteraves', 'Les laver et les couper en lamelles', 'Extraire le jus sucré avec de l\'eau chaude', 'Chauffer le jus pour évaporer l\'eau', 'Récupérer les cristaux de sucre'],
    explain: "Le sucre est dans la racine de betterave : on le <b>dissout</b> dans l'eau puis on fait <b>évaporer</b> l'eau." },
  { title: 'Du raisin au jus de raisin', steps: ['Cueillir le raisin', 'Écraser et presser les grains', 'Filtrer le jus', 'Chauffer le jus pour le conserver', 'Mettre en bouteille'],
    explain: "La <b>pasteurisation</b> réduit le nombre de micro-organismes et aide à conserver le jus ; elle ne le stérilise pas." },
];

// ---------- 4. Conservation et micro-organismes ----------

const CONSERV_BINS = [
  { id: 'froid', label: 'Le froid', icon: '❄️', desc: 'ralentit les micro-organismes' },
  { id: 'chaud', label: 'La chaleur', icon: '🔥', desc: 'réduit ou élimine les micro-organismes' },
  { id: 'eau', label: 'Moins d\'eau disponible', icon: '☀️', desc: 'séchage, sel, sucre' },
];

const CONSERV_ITEMS = [
  { label: 'Yaourt au réfrigérateur (4 °C)', icon: '🧊', bin: 'froid', explain: "Au <b>froid</b>, les micro-organismes se multiplient très lentement." },
  { label: 'Petits pois surgelés (−18 °C)', icon: '🥶', bin: 'froid', explain: "La <b>surgélation</b> bloque les micro-organismes, sans les tuer : ne pas recongeler un aliment décongelé." },
  { label: 'Viande au congélateur', icon: '🥩', bin: 'froid', explain: "Le <b>congélateur</b> conserve plusieurs mois." },
  { label: 'Poisson sur la glace', icon: '🐟', bin: 'froid', explain: "La glace garde le poisson au <b>froid</b>." },
  { label: 'Boîte de conserve', icon: '🥫', bin: 'chaud', explain: "On ferme la boîte puis on la chauffe longtemps à plus de 100 °C : c'est la <b>stérilisation</b>." },
  { label: 'Lait UHT', icon: '🥛', bin: 'chaud', explain: "Chauffé à environ 140 °C quelques secondes : il se garde des mois fermé (<b>chaleur</b>)." },
  { label: 'Jus de fruit pasteurisé', icon: '🧃', bin: 'chaud', explain: "La <b>pasteurisation</b> (chauffage vers 70 °C) tue la plupart des micro-organismes." },
  { label: 'Bocal de haricots stérilisé', icon: '🫙', bin: 'chaud', explain: "Le bocal fermé est chauffé : <b>stérilisation</b>." },
  { label: 'Abricots secs', icon: '🍑', bin: 'eau', explain: "Le <b>séchage</b> enlève l'eau : sans eau, les micro-organismes ne se développent pas." },
  { label: 'Pâtes sèches', icon: '🍝', bin: 'eau', explain: "Les pâtes <b>sèches</b> se gardent des mois." },
  { label: 'Jambon sec', icon: '🥓', bin: 'eau', explain: "Le <b>sel</b> et le séchage retirent l'eau de la viande." },
  { label: 'Morue salée', icon: '🧂', bin: 'eau', explain: "Le <b>sel</b> réduit la quantité d'eau disponible. Beaucoup de micro-organismes se multiplient alors difficilement." },
  { label: 'Confiture (rôle du sucre)', icon: '🍓', bin: 'eau', explain: "Beaucoup de <b>sucre</b> retient l'eau : les micro-organismes ne peuvent pas l'utiliser. (La cuisson aide aussi, mais c'est le sucre qui la conserve longtemps.)" },
  { label: 'Lait en poudre', icon: '🥄', bin: 'eau', explain: "On a enlevé l'eau du lait : <b>déshydratation</b>." },
  { label: 'Glace à la vanille', icon: '🍨', bin: 'froid', explain: "Conservée au <b>congélateur</b>." },
];

const MICRO_LAB = [
  { title: 'du lait avec des ferments', add: '🦠', into: 'On ajoute un peu de yaourt (qui contient des bactéries lactiques) dans du lait, puis on laisse 8 h au chaud (40 °C).', liquid: '#ffffff', anim: 'settle', action: 'Attendre 8 h',
    observe: 'Le lait a épaissi et a un goût acide.',
    choices: ['Des bactéries lactiques ont transformé le lait en yaourt', 'Le lait a gelé', 'Le lait s\'est évaporé', 'Rien ne s\'est passé'], answer: 0,
    explain: "Les <b>bactéries lactiques</b> se multiplient et transforment le sucre du lait : c'est une <b>fermentation</b> utile." },
  { title: 'de la levure dans de l\'eau sucrée', add: '🍞', into: 'On mélange de la levure de boulanger avec de l\'eau tiède sucrée.', liquid: '#ffeaa7', anim: 'bubbles', action: 'Mélanger',
    observe: 'Des bulles de gaz apparaissent et une mousse se forme.',
    choices: ['Les levures, êtres vivants microscopiques, se nourrissent du sucre et rejettent un gaz', 'Le sucre bout', 'L\'eau s\'évapore', 'La levure fond'], answer: 0,
    explain: "La <b>levure</b> est un champignon microscopique : en se nourrissant du sucre, elle rejette du <b>dioxyde de carbone</b>. C'est ce gaz qui fait gonfler la pâte à pain." },
  { title: 'les ballons de Pasteur', add: '🍲', into: 'Dans l\'expérience de Pasteur, deux ballons contenant du bouillon chauffé sont en contact avec l\'air. Le col recourbé de l\'un retient les poussières ; celui de l\'autre les laisse atteindre le bouillon.', liquid: '#e1b12c', anim: 'color', action: 'Comparer les ballons',
    observe: 'Le bouillon protégé des poussières reste limpide. L\'autre devient trouble.',
    choices: ['Des poussières peuvent apporter des micro-organismes au bouillon', 'L\'air n\'entre dans aucun ballon', 'Le bouillon se trouble dès qu\'il refroidit', 'Le verre transforme le bouillon'], answer: 0,
    explain: "Les deux bouillons sont en contact avec l'air. Le <b>col de cygne</b> retient les poussières qui peuvent transporter des micro-organismes : c'est le facteur testé." },
  { title: 'du pain humide dans un sac fermé', add: '🍞', into: 'On laisse une tranche de pain humide une semaine dans un sac fermé, à température ambiante.', liquid: '#b8e994', anim: 'color', action: 'Attendre une semaine',
    observe: 'Des taches vertes et duveteuses apparaissent sur le pain.',
    choices: ['Des moisissures (champignons microscopiques) ont poussé', 'Le pain a pris un coup de soleil', 'Le pain est devenu une plante verte', 'La farine a changé de couleur seule'], answer: 0,
    explain: "Les <b>moisissures</b> sont des champignons : chaleur + humidité + nourriture = elles se développent. Ne mange pas un aliment moisi !" },
];

const MICRO_QUIZ = [
  Q('Un sac isotherme garde un goûter frais plus longtemps. Que fait sa paroi isolante ?',
    ['Elle ralentit les échanges thermiques avec l’extérieur', 'Elle produit du froid comme un réfrigérateur', 'Elle élimine tous les micro-organismes'],
    'L’isolant ralentit le réchauffement du goûter. Il ne refroidit pas activement et ne remplace pas un réfrigérateur.'),
  Q('Qu\'est-ce qu\'un micro-organisme ?', ['Un être vivant si petit qu\'on le voit seulement au microscope', 'Un tout petit caillou', 'Une poussière non vivante', 'Un insecte'],
    "Bactéries, levures, moisissures : ce sont des <b>micro-organismes</b>, des êtres vivants microscopiques."),
  Q('Les micro-organismes ont besoin, pour se multiplier, de…', ['nourriture, eau et chaleur douce', 'froid intense', 'sel en grande quantité', 'rien du tout'],
    "Sans <b>eau</b>, sans <b>nourriture</b> ou au <b>froid</b>, ils se multiplient mal : c'est ce qu'utilisent les techniques de conservation."),
  Q('Quel aliment est fabriqué grâce à des micro-organismes ?', ['Le yaourt', 'Le sel', 'L\'eau', 'Le sucre en morceaux'],
    "Les bactéries lactiques transforment le lait en <b>yaourt</b> : fermentation utile."),
  Q('Le pain lève grâce…', ['aux levures', 'au sel', 'au four seulement', 'à l\'eau froide'],
    "Les <b>levures</b> rejettent du gaz qui forme les trous de la mie."),
  Q('Certains micro-organismes sont pathogènes. Cela signifie…', ['qu\'ils peuvent rendre malade', 'qu\'ils fabriquent du fromage', 'qu\'ils sont toujours utiles', 'qu\'ils sont morts'],
    "<b>Pathogène</b> = qui provoque une maladie, comme certaines bactéries responsables d'intoxications alimentaires."),
  Q('Pourquoi se laver les mains avant de cuisiner ?', ['Pour ne pas déposer de micro-organismes pathogènes sur les aliments', 'Pour que les aliments soient plus salés', 'Pour faire pousser les levures', 'Ça ne sert à rien'],
    "Les mains transportent des microbes : l'<b>hygiène</b> évite les intoxications."),
  Q('Pourquoi ne faut-il pas recongeler un aliment décongelé ?', ['Les micro-organismes se sont remis à se multiplier pendant la décongélation', 'Il deviendrait trop dur', 'Il changerait de couleur', 'Le congélateur pourrait exploser'],
    "Le froid ne <b>tue pas</b> les micro-organismes : ils reprennent leur multiplication en se réchauffant."),
  Q('La date limite de consommation (DLC) sur un yaourt indique…', ['la date après laquelle il ne faut plus le manger', 'la date de fabrication', 'la date de la traite', 'la date d\'achat'],
    "Après la <b>DLC</b>, les micro-organismes ont pu se multiplier : risque pour la santé."),
  Q('Pourquoi faut-il bien cuire un steak haché ?', ['La chaleur tue les bactéries pathogènes à l\'intérieur', 'Pour qu\'il soit plus gros', 'Pour ajouter des vitamines', 'Pour le refroidir'],
    "Dans la viande hachée, les bactéries peuvent être au cœur : une bonne <b>cuisson</b> les tue."),
  Q('Quel est le rôle du réfrigérateur ?', ['Ralentir la multiplication des micro-organismes', 'Tuer tous les micro-organismes', 'Faire mûrir les aliments', 'Sécher les aliments'],
    "Au <b>froid</b>, les micro-organismes se multiplient lentement : on gagne quelques jours."),
];

export default {
  id: 'svt-ch2',
  subject: 'svt',
  title: 'Chapitre 2 – Se nourrir : besoins et aliments',
  short: 'Ch. 2',
  lessons: [
    {
      id: 'svt2-besoins', title: 'Nos besoins alimentaires', icon: 'flag', engine: 'quiz', topic: 'Besoins alimentaires',
      params: { questions: BESOINS_QUIZ, count: 8 },
    },
    {
      id: 'svt2-groupes', title: 'Groupes d\'aliments et repas équilibré', icon: 'basket', engine: 'mix', topic: 'Groupes d\'aliments et équilibre',
      params: {
        parts: [
          { engine: 'sort', params: { bins: GROUP_BINS, items: GROUP_ITEMS, perRound: 6, prompt: 'Range chaque aliment dans son groupe !' } },
          { engine: 'quiz', params: { questions: REPAS_QUIZ, count: 4 } },
        ],
      },
    },
    {
      id: 'svt2-origine', title: 'D\'où viennent nos aliments ?', icon: 'leaf', engine: 'mix', topic: 'Origine et transformation des aliments',
      params: {
        parts: [
          { engine: 'sort', params: { bins: ORIGINE_BINS, items: ORIGINE_ITEMS, perRound: 6, prompt: 'Animale, végétale ou minérale : quelle est l\'origine de cet aliment ?' } },
          { engine: 'order', params: { sequences: TRANSFO_SEQUENCES, count: 2 } },
        ],
      },
    },
    {
      id: 'svt2-conserv', title: 'Conserver et micro-organismes', icon: 'leaf', engine: 'mix', topic: 'Conservation des aliments et micro-organismes',
      params: {
        parts: [
          { engine: 'sort', params: { bins: CONSERV_BINS, items: CONSERV_ITEMS, perRound: 5, prompt: 'Comment cet aliment est-il conservé ?' } },
          { engine: 'lab', params: { experiments: MICRO_LAB, count: 2 } },
          { engine: 'quiz', params: { questions: MICRO_QUIZ, count: 3 } },
        ],
      },
    },
    {
      id: 'svt2-boss', title: 'Défi du chapitre', icon: 'trophy', engine: 'mix', topic: 'Se nourrir (révision)', boss: true,
      params: {
        parts: [
          { engine: 'sort', params: { bins: GROUP_BINS, items: GROUP_ITEMS, perRound: 4 } },
          { engine: 'order', params: { sequences: TRANSFO_SEQUENCES, count: 1 } },
          { engine: 'lab', params: { experiments: MICRO_LAB, count: 1 } },
          { engine: 'quiz', params: { questions: [...BESOINS_QUIZ, ...REPAS_QUIZ, ...MICRO_QUIZ], count: 4 } },
        ],
      },
    },
  ],
};
