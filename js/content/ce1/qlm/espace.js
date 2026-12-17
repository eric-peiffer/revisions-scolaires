import { chapitre, dessin, quiz } from './outils.js';

const quartier = dessin('En haut, le parc est à gauche et l’école à droite. En bas, la mairie est à gauche et la gare à droite. La route est au milieu.', `
  <rect x="7" y="3" width="256" height="114" rx="8" fill="#ecf2f7"/>
  <g stroke-width="2">
    <rect x="20" y="12" width="98" height="32" fill="#d0edc0" stroke="#477341"/>
    <rect x="151" y="12" width="98" height="32" fill="#ffedc8" stroke="#956719"/>
    <rect x="20" y="77" width="98" height="32" fill="#ffedc8" stroke="#956719"/>
    <rect x="151" y="77" width="98" height="32" fill="#dfdbf9" stroke="#696099"/>
  </g>
  <path d="M7 60h256" stroke="#596578" stroke-width="17"/>
  <path d="M7 60h256" stroke="#fff" stroke-dasharray="7 5" stroke-width="2"/>
  <g fill="#203247" text-anchor="middle" font-family="sans-serif" font-size="15">
    <text x="69" y="33">Parc</text><text x="200" y="33">École</text>
    <text x="69" y="98">Mairie</text><text x="200" y="98">Gare</text>
  </g>
`);

const trajets = dessin('Trois villages : A en haut, B au milieu, C en bas. La ligne de bus relie A à B. La ligne de train relie B à C.', `
  <rect x="9" y="4" width="252" height="112" rx="8" fill="#f3f6fb"/>
  <path d="M65 20L131 59" stroke="#276a51" stroke-width="5"/>
  <path d="M131 59l64 41" stroke="#624779" stroke-width="5" stroke-dasharray="8 4"/>
  <g fill="#203247"><circle cx="65" cy="20" r="5"/><circle cx="131" cy="59" r="5"/><circle cx="195" cy="100" r="5"/></g>
  <g fill="#203247" font-family="sans-serif" font-size="15">
    <text x="45" y="24">A</text><text x="111" y="62">B</text><text x="206" y="106">C</text>
    <text x="108" y="32">Bus</text><text x="169" y="74">Train</text>
  </g>
`);

const logements = dessin('Deux plans à la même échelle. Près de Lille : des immeubles serrés et une école. Près de Dakar : des maisons espacées et une école.', `
  <rect x="4" y="6" width="128" height="108" rx="7" fill="#eaf4fb"/>
  <rect x="138" y="6" width="128" height="108" rx="7" fill="#eaf4fb"/>
  <g fill="#394e71">
    <path d="M25 42h24v30H25zM53 42h24v30H53zM81 42h24v30H81z"/>
  </g>
  <g fill="#8a5726">
    <path d="m148 54 9-10 9 10v14h-18zm49 0 9-10 9 10v14h-18zm48 0 9-10 9 10v14h-18z"/>
  </g>
  <g fill="#203247" text-anchor="middle" font-family="sans-serif" font-size="12">
    <text x="68" y="24">Près de Lille</text><text x="202" y="24">Près de Dakar</text>
    <text x="68" y="87">Immeubles</text><text x="202" y="87">Maisons</text>
    <text x="68" y="105">École</text><text x="202" y="105">École</text>
  </g>
`);

const ecoles = dessin('Deux trajets d’école. Près de Nantes, le bus relie la maison à l’école. Sur le lac Titicaca, un bateau relie la maison à l’école.', `
  <rect x="4" y="6" width="128" height="108" rx="7" fill="#eaf4fb"/>
  <rect x="138" y="6" width="128" height="108" rx="7" fill="#eaf4fb"/>
  <path d="M24 72h88" stroke="#675641" stroke-width="5"/>
  <path d="M158 72h88" stroke="#29729e" stroke-width="5" stroke-dasharray="6 3"/>
  <g fill="#203247" text-anchor="middle" font-family="sans-serif" font-size="12">
    <text x="68" y="26">Près de Nantes</text><text x="202" y="26">Lac Titicaca</text>
    <text x="68" y="60">Bus</text><text x="202" y="60">Bateau</text>
    <text x="32" y="93">Maison</text><text x="104" y="93">École</text>
    <text x="166" y="93">Maison</text><text x="238" y="93">École</text>
  </g>
`);

const classe = dessin('Plan de classe vu de dessus : en haut, trois rectangles jaunes avec une étoile dans celui du milieu. En bas, trois rectangles jaunes sans étoile. À gauche, une ligne bleue. Au milieu du bord du bas, une coupure.', `
  <rect x="28" y="12" width="214" height="96" fill="#ecf2f7" stroke="#203247" stroke-width="3"/>
  <path d="M28 34v50" stroke="#29729e" stroke-width="5"/>
  <path d="M122 108h26" stroke="#ecf2f7" stroke-width="5"/>
  <g fill="#ffedc8" stroke="#956719" stroke-width="2">
    <path d="M52 32h42v22H52zM114 32h42v22h-42zM176 32h42v22h-42zM52 65h42v22H52zM114 65h42v22h-42zM176 65h42v22h-42z"/>
  </g>
  <text x="135" y="49" text-anchor="middle" fill="#203247" font-size="17">★</text>
`);

const plan = quiz('ce1-q-espace-plan', 'Lis un plan', 'map', 'Se repérer et représenter un lieu', [
  ['Quel lieu est à gauche de l’école sur le plan ?', ['Le parc', 'La gare', 'La route'], 'Le parc et l’école sont sur la ligne du haut. Le parc est à gauche.', quartier],
  ['Quel lieu est en bas à droite ?', ['La gare', 'La mairie', 'L’école'], 'La gare est en bas, dans le rectangle de droite.', quartier],
  ['Tu pars de la mairie et tu vas au parc. Quel repère se trouve entre les deux sur le plan ?', ['La route', 'La gare', 'L’école'], 'La mairie et le parc sont dans la même colonne, de part et d’autre de la route.', quartier],
  ['Tu traces de l’école à la mairie sans passer par le parc ni par la gare. Dans quel sens va ton trait ?', ['Vers le bas et la gauche', 'Vers le bas et la droite', 'Vers le haut et la gauche'], 'La mairie est sur la ligne du bas et dans la colonne de gauche ; l’école est en haut à droite.', quartier],
  ['Que dessine un plan de classe ?', ['La classe vue de dessus', 'La classe vue depuis la porte', 'La classe vue depuis une fenêtre'], 'Sur un plan, on place les meubles et les murs comme si on regardait d’en haut.'],
  ['Sur un plan, des ronds bleus représentent des fontaines. Sur un autre, ils représentent des arrêts. Comment savoir ce qu’ils veulent dire sur le second plan ?', ['Lire la légende du second plan', 'Garder le sens des ronds sur le premier plan', 'Compter les ronds sans lire la légende'], 'Chaque plan a sa propre légende. Un même signe peut avoir un sens différent.'],
  ['La légende indique une table par rectangle jaune et la place de Lina par une étoile. Combien de tables vois-tu en tout ?', ['Six', 'Cinq', 'Sept'], 'Il y a deux rangées de trois rectangles. L’étoile indique une place sur une table et ne compte pas comme une autre table.', classe],
  ['Tu connais le nom d’une rue, mais pas les carrefours à prendre. Quel document est le plus utile ?', ['Un plan qui nomme les rues du quartier', 'Une photo d’une plaque prise dans la rue', 'Une carte de France qui place la ville'], 'Le plan montre les rues les unes par rapport aux autres. La photo permet de reconnaître le nom, mais pas de trouver le trajet.'],
  ['Deux rues se croisent près de la gare. Qu’est-ce qui aide à vérifier que tu es bien rue des Écoles ?', ['Lire la plaque de la rue où tu marches', 'Voir la gare depuis le carrefour', 'Voir un bus passer dans la rue'], 'La gare et le bus peuvent être visibles depuis plusieurs rues. La plaque donne le nom de celle où tu es.'],
  ['Sur le plan de la classe, tu es à la table juste sous l’étoile. Quelle table est-ce ?', ['Celle du milieu de la rangée du bas', 'Celle de gauche dans la rangée du bas', 'Celle du milieu de la rangée du haut'], 'On reste dans la colonne du milieu et on descend d’une rangée.', classe],
  ['La consigne dit : « Avance jusqu’au parc, puis tourne à gauche ». Où dois-tu tourner ?', ['Au parc', 'Dès le départ', 'Au prochain carrefour après le parc'], 'Le parc est le repère à atteindre avant de tourner.'],
  ['Sur un plan, un trait droit jusqu’à l’école coupe un bâtiment. Comment dessiner le trajet réellement suivi ?', ['Faire passer le trait par les rues empruntées', 'Laisser le trait droit même s’il traverse le bâtiment', 'Marquer seulement l’école sans tracer le chemin'], 'Un trajet suit les endroits où on peut passer. Le trait change de direction avec les rues suivies.'],
  ['Tu veux faire tourner un modèle de la Terre pour voir le côté caché. Quel objet convient ?', ['Un globe terrestre', 'Un planisphère posé à plat', 'Une carte de l’Europe'], 'Le globe représente la forme de la Terre. En le tournant, on voit les parties cachées.'],
  ['La légende d’un planisphère colore l’océan en bleu. Le bleu touche les côtes de deux continents. Que peux-tu lire sur cette carte ?', ['Un océan s’étend entre ces deux côtes', 'Les deux continents se touchent par la terre', 'Le bleu est une route tracée entre les deux côtes'], 'D’après la légende, le bleu est de l’eau. Les terres sont séparées par une étendue d’eau.'],
  ['Sur quel support peut-on montrer tous les continents sur une même feuille ?', ['Un planisphère', 'Une seule vue de face d’un globe', 'Un plan du quartier'], 'Le planisphère représente le monde à plat. Sur un globe, une partie de la Terre est toujours de l’autre côté.'],
  ['Sur quel continent se situe Paris ?', ['En Europe', 'En Amérique du Sud', 'En Antarctique'], 'Paris est en France métropolitaine, qui fait partie de l’Europe.'],
]);

const habiter = quiz('ce1-q-espace-habiter', 'Habiter ici et ailleurs', 'school', 'Comparer des paysages et des logements', [
  ['Dans un village, on voit de nombreuses parcelles cultivées. Quel paysage peut-on reconnaître ?', ['Un paysage de campagne', 'Un centre-ville dense', 'Un port de pêche'], 'Des champs cultivés sont des éléments d’un paysage de campagne.'],
  ['Deux photos montrent une rue et des maisons. Quel indice aide à reconnaître le centre d’une grande ville ?', ['De nombreux immeubles et carrefours rapprochés', 'Des maisons écartées au milieu de grands champs', 'Des rangées de légumes derrière quelques maisons'], 'Les bâtiments et carrefours rapprochés sont des indices d’un espace urbain dense.'],
  ['Quel indice montre que les gens ont aménagé ce paysage ?', ['Un pont', 'Une falaise', 'Un nuage'], 'Un pont est construit par des personnes.'],
  ['Dans un village en montagne, quel élément naturel peut-on observer ?', ['Une pente', 'Une route goudronnée', 'Une remontée mécanique'], 'La pente fait partie du relief. La route est construite.'],
  ['On voit des bateaux sur deux photos. Quel autre indice aide à reconnaître le bord de mer plutôt qu’un canal ?', ['Des vagues arrivent au pied d’une plage ouverte sur l’horizon', 'Les bateaux avancent entre deux berges droites', 'Une écluse ouvre un passage entre deux niveaux d’eau'], 'Des bateaux circulent aussi sur les canaux. Une plage ouverte sur une grande étendue d’eau et ses vagues donne d’autres indices.'],
  ['Les deux plans ont-ils le même type de bâtiments pour se loger ?', ['Non : des immeubles sur l’un, des maisons sur l’autre', 'Oui, car il y a trois bâtiments de chaque côté', 'Oui, car il y a aussi une école de chaque côté'], 'On compare le type de logement. Le nombre de bâtiments et la présence d’une école sont des points communs, mais les logements diffèrent.', logements],
  ['Que peux-tu affirmer sur l’école dans ces deux quartiers ?', ['Chaque plan montre une école', 'Les deux écoles accueillent autant d’élèves', 'Tous les enfants habitent à la même distance de leur école'], 'Les plans indiquent le même type de lieu, mais ils ne donnent ni l’effectif ni les trajets des enfants.', logements],
  ['Une rue est surtout bordée de logements. L’autre a des logements et beaucoup de boutiques ouvertes en bas des bâtiments. Qu’est-ce que les plans doivent montrer en plus pour la deuxième rue ?', ['Des lieux pour faire des achats', 'Des logements seulement', 'Des écoles à la place des boutiques'], 'Une rue peut servir à la fois à habiter et à faire des achats. Les boutiques peuvent être au pied des logements.'],
  ['Sur quel plan les logements laissent-ils plus d’espace entre eux ?', ['Sur le plan près de Dakar', 'Sur le plan près de Lille', 'L’écart est pareil sur les deux plans'], 'Les maisons du plan près de Dakar sont plus espacées que les immeubles de l’autre plan.', logements],
  ['Après les récoltes, on ne voit plus de plantes dans un champ. Quel indice montre qu’il a été travaillé ?', ['Des sillons réguliers dans la terre', 'L’ombre d’un nuage au-dessus du champ', 'Un rocher isolé dans la terre'], 'Des sillons en lignes sont les traces du travail de la terre, même quand les plantes ont été récoltées.'],
  ['Les deux plans montrent chacun trois bâtiments d’habitation. Peut-on en déduire qu’ils logent autant de familles ?', ['Non, les plans ne disent pas combien de familles y vivent', 'Oui, car il y a trois bâtiments de chaque côté', 'Oui, car il y a une école de chaque côté'], 'On peut compter les bâtiments, mais ils ne contiennent pas forcément le même nombre de logements.', logements],
  ['Sur le plan d’un nouveau parc, une pelouse s’étend entre l’entrée et les jeux. Quel aménagement permet d’y arriver sans couper par l’herbe ?', ['Une allée qui relie l’entrée aux jeux', 'Une allée qui s’arrête au milieu de la pelouse', 'Une nouvelle entrée éloignée des allées'], 'Une allée continue indique un chemin praticable entre le départ et l’arrivée.'],
  ['Pour expliquer où elles habitent par rapport à leur école, quelles mesures deux élèves peuvent-elles comparer ?', ['La longueur réelle de chaque trajet maison-école', 'Le nombre de rues, sans tenir compte de leur longueur', 'La taille de chacune des écoles'], 'Deux rues courtes et deux rues longues ne font pas la même distance. La longueur du trajet permet de mieux comparer.'],
  ['La famille de Lou achète ses légumes au supermarché. À Tunis, la famille de Sami va les acheter au marché. Quelle différence ces exemples montrent-ils ?', ['On peut faire le même achat dans des types de commerces différents', 'Une famille se loge autrement que l’autre', 'Les familles ne peuvent pas acheter les mêmes produits'], 'Le besoin est le même. Les familles trouvent des légumes dans deux lieux de vente différents.'],
  ['Une photo montre des tours dans une ville. Quel document aide à vérifier si tous ses habitants vivent dans des tours ?', ['Des photos de logements prises dans plusieurs quartiers', 'Des photos répétées de la même tour', 'Une photo d’une tour dans une autre ville'], 'On varie les quartiers pour voir si la même ville a d’autres formes de logement.'],
]);

const circuler = quiz('ce1-q-espace-circuler', 'Se déplacer ici et ailleurs', 'pin', 'Comparer des trajets et des moyens de transport', [
  ['Tu es en C et tu veux aller à A. Dans quel ordre prends-tu les deux transports ?', ['Le train, puis le bus', 'Le bus, puis le train', 'Le train jusqu’à A sans changement'], 'Depuis C, le trait en pointillés conduit à B. De B, le trait continu en bus conduit à A.', trajets],
  ['Sur le dessin, où changes-tu de transport pour aller de A à C ?', ['Au village B', 'Au village C', 'Nulle part'], 'Le bus s’arrête à B. C’est là qu’on peut prendre le train.', trajets],
  ['Le train est arrêté aujourd’hui. Jusqu’où peux-tu aller depuis A en bus sur ce dessin ?', ['Jusqu’à B', 'Jusqu’à C', 'Nulle part au-delà de A'], 'La ligne de bus s’arrête à B. La suite vers C dépend du train.', trajets],
  ['Le train s’arrête en gare, mais ton logement n’est pas à côté. Quel document aide à choisir comment finir le trajet ?', ['Un plan qui montre les rues autour de la gare et le logement', 'Les horaires du train que tu viens de quitter', 'Une carte des chemins de fer sans rues'], 'Après être descendu, tu dois te repérer dans le quartier. Le plan montre les rues entre la gare et ton adresse.'],
  ['Une île n’a ni pont ni piste d’atterrissage. Les deux rives ont un quai. Quel lien peut-on organiser ?', ['Une traversée en bateau entre les quais', 'Une ligne de tram qui s’arrête sur la rive de départ', 'Un bus sur chaque rive sans liaison entre elles'], 'Un bateau peut traverser l’eau et accoster aux quais des deux côtés.'],
  ['Une ville ouvre une passerelle pour piétons au-dessus d’un fleuve. Quel trajet devient possible ?', ['Passer à pied d’une rive à l’autre', 'Continuer uniquement le long de la même rive', 'Prendre le bus sur la passerelle'], 'La passerelle relie les rives. Ici, elle est destinée aux personnes à pied.'],
  ['Sur le plan, une école est proche à vol d’oiseau, mais une voie ferrée sépare l’école de la maison. Quel chemin à pied choisir ?', ['Celui qui rejoint un passage prévu pour traverser la voie', 'Le trait droit qui coupe les rails sans passage', 'Celui qui s’arrête devant les rails'], 'La distance à vol d’oiseau ne dit pas où l’on peut passer. Le passage aménagé permet de franchir la voie.'],
  ['Le trottoir se termine au bord d’une rue. Quel repère aide à trouver où la traverser ?', ['Les bandes du passage pour piétons', 'La flèche d’une voie réservée aux voitures', 'Les places de stationnement peintes le long du trottoir'], 'Les bandes indiquent un endroit prévu pour traverser à pied. Il faut vérifier que les véhicules s’arrêtent avant de s’engager.'],
  ['La piste cyclable passe entre la chaussée et le trottoir. Par où continuer à vélo tant que la piste existe ?', ['Sur la piste cyclable', 'Sur le trottoir parmi les piétons', 'En changeant de voie à chaque carrefour sans suivre les marques'], 'La piste indique où circulent les vélos. Le trottoir reste l’espace des piétons.'],
  ['Comment reconnaître un trajet de tram en regardant les aménagements dans la rue ?', ['Suivre les rails qui relient ses arrêts', 'Suivre les passages piétons entre les arrêts', 'Suivre les emplacements de stationnement'], 'Le tram roule sur des rails. On repère sa ligne en suivant ces rails entre les arrêts.'],
  ['Le bus part à 8 h, à 8 h 30 et à 9 h. Tu arrives à l’arrêt à 8 h 10. Quel est le prochain départ ?', ['8 h 30', '8 h', '9 h'], 'Le bus de 8 h est déjà parti. 8 h 30 est le premier départ après 8 h 10.'],
  ['Pourquoi une route de montagne peut-elle être plus longue quand elle monte en zigzag ?', ['Elle fait des détours pour monter moins raide', 'Elle descend à chaque virage puis ne remonte plus', 'Elle gagne la même hauteur en moins de distance'], 'Les virages allongent le trajet. Pour gagner la même hauteur, la route peut alors monter moins fortement.'],
  ['La traversée du lac est interrompue. Lequel des deux trajets est directement touché ?', ['Celui du lac Titicaca', 'Celui près de Nantes', 'Les deux trajets'], 'La traversée en bateau dépend du lac. Le bus du dessin circule sur la route.', ecoles],
  ['Sur ces deux dessins, quelle comparaison est exacte ?', ['Le but est le même et le véhicule change', 'Le véhicule est le même et le but change', 'Le véhicule et le but sont les mêmes'], 'Dans les deux cas, on va de la maison à l’école. L’un prend le bus, l’autre un bateau.', ecoles],
  ['Les deux dessins permettent-ils de dire quel enfant met le moins de temps ?', ['Non, aucun temps de trajet n’est indiqué', 'Oui, le trajet en bus est forcément plus court', 'Oui, les deux mettent autant de temps parce que les traits ont la même longueur'], 'Un schéma indique le moyen de transport et les lieux. Des traits de même longueur ne donnent pas une durée.', ecoles],
]);

const places = [
  ['Le parc', '🌳', 'un arbre', 'un arbre rappelle l’espace vert'],
  ['La poste', '✉️', 'une enveloppe', 'l’enveloppe rappelle le courrier à envoyer'],
  ['L’école', '🎒', 'un cartable', 'le cartable rappelle le matériel de classe'],
  ['La gare', '🚆', 'un train', 'le train rappelle le lieu où les voyageurs montent et descendent'],
  ['La piscine', '🏊', 'une personne qui nage', 'la personne qui nage rappelle le bassin'],
  ['La pharmacie', '💊', 'une gélule', 'la gélule représente les médicaments qu’on peut y obtenir'],
  ['Le stade', '⚽', 'un ballon de football', 'le ballon rappelle les terrains de sport'],
  ['Le cinéma', '🎬', 'un clap', 'le clap, utilisé lors des tournages, représente les films qu’on y voit'],
  ['La boulangerie', '🥖', 'une baguette', 'la baguette représente le pain qu’on peut y acheter'],
  ['Le garage', '🔧', 'une clé à molette', 'la clé rappelle les outils qui servent à réparer les voitures'],
  ['La bibliothèque', '📚', 'des livres', 'les livres rappellent qu’on peut en lire et en emprunter'],
  ['Le marché', '🍎', 'une pomme', 'la pomme représente les fruits vendus sur les étals'],
  ['Le pont', '🌉', 'un passage au-dessus de l’eau', 'le passage au-dessus de l’eau indique où franchir la rivière'],
  ['Le théâtre', '🎭', 'deux masques', 'les masques rappellent les personnages des pièces de théâtre'],
  ['L’hôpital', '🚑', 'une ambulance', 'l’ambulance rappelle les soins qu’on donne à l’hôpital'],
].map(([name, symbol, hint, clue], i) => {
  const row = Math.floor(i / 4);
  const column = i % 4;
  const position = `Rangée ${row + 1}, colonne ${column + 1}`;
  return {
    name, symbol, hint: `${position} : ${hint}`, explain: `${position}, ${clue}.`,
    x: 40 + column * 80, y: 35 + row * 70,
  };
});

const quartierJeu = `
  <rect x="0" y="0" width="320" height="284" fill="#ecf2f7"/>
  <path d="M80 0v210M160 0v284M240 0v284M0 70h320M0 140h320M0 210h320" stroke="#718094" stroke-width="5"/>
  <path d="M80 213v71" stroke="#3983a9" stroke-width="12"/>
  <g aria-hidden="true" font-size="21" text-anchor="middle">
    ${places.map(({ x, y, symbol }) => `<text x="${x}" y="${y + 23}">${symbol}</text>`).join('')}
  </g>`;

export default chapitre('ce1-q-espace', 'L’espace et les modes de vie', 'L’espace', 'globe', [plan, habiter, circuler], [{
  id: 'ce1-q-espace-reperes', title: 'Trouve le lieu sur le plan', icon: 'map',
  topic: 'Se repérer et représenter un lieu', engine: 'map',
  params: { title: 'Lis les symboles du quartier', viewBox: '0 0 320 284', svg: quartierJeu, places, count: 5, r: 14 },
}]);
