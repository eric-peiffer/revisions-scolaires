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

const plan = quiz('ce1-q-espace-plan', 'Lis un plan', 'map', 'Se repérer et représenter un lieu', [
  ['Quel lieu est à gauche de l’école sur le plan ?', ['Le parc', 'La gare', 'La route'], 'Le parc et l’école sont sur la ligne du haut. Le parc est à gauche.', quartier],
  ['Quel lieu est en bas à droite ?', ['La gare', 'La mairie', 'L’école'], 'La gare est en bas, dans le rectangle de droite.', quartier],
  ['Quels lieux sont du même côté de la route que la mairie ?', ['La mairie et la gare', 'La mairie et le parc', 'L’école et la gare'], 'La mairie et la gare sont toutes les deux en bas de la route.', quartier],
  ['Quel lieu est juste au-dessus de la mairie ?', ['Le parc', 'L’école', 'La gare'], 'Regarde la colonne de gauche : le parc est au-dessus de la mairie.', quartier],
  ['Que dessine un plan de classe ?', ['La classe vue de dessus', 'La classe vue depuis la porte', 'La classe vue depuis une fenêtre'], 'Sur un plan, on place les meubles et les murs comme si on regardait d’en haut.'],
  ['À quoi sert la légende d’un plan ?', ['À expliquer les signes du plan', 'À donner la taille du papier', 'À raconter une histoire inventée'], 'La légende indique ce que représentent les signes ou les couleurs.'],
  ['La légende dit « étoile = école ». Que cherches-tu pour trouver l’école ?', ['Une étoile', 'Un rond', 'Un carré'], 'On utilise la légende pour retrouver le signe de l’école.'],
  ['Quel document aide à trouver une rue du quartier ?', ['Un plan du quartier', 'Un calendrier', 'Une photo d’une chaise'], 'Un plan du quartier montre les rues à leur place.'],
  ['Quel repère t’aide à retrouver une rue lors d’une promenade ?', ['La plaque avec son nom', 'La couleur de ton cartable', 'L’heure sur ta montre'], 'La plaque indique le nom de la rue où tu te trouves.'],
  ['Sur le plan de la salle, la fenêtre et la porte sont de chaque côté de toi. Comment dire où tu es ?', ['Entre la fenêtre et la porte', 'À gauche des deux', 'À droite des deux'], 'Tu es entre les deux repères. Tu peux être plus près de la porte ou plus près de la fenêtre.'],
  ['Tu vas tout droit, puis à gauche. Que fais-tu au premier moment ?', ['Tu avances tout droit', 'Tu tournes à gauche', 'Tu fais demi-tour'], '« Puis » indique ce que tu feras après le premier mouvement.'],
  ['Comment montrer le trajet sur un plan ?', ['Tracer une ligne qui suit les rues empruntées', 'Colorier toute la feuille', 'Dessiner seulement une voiture'], 'La ligne relie le départ à l’arrivée en suivant le chemin.'],
  ['Quel objet représente la Terre comme une boule ?', ['Un globe terrestre', 'Un plan de classe', 'Une règle'], 'Le globe est un modèle de la Terre.'],
  ['Sur un planisphère, que veut dire le bleu si la légende indique « océans » ?', ['De grandes étendues d’eau', 'Des montagnes', 'Des routes'], 'Les océans sont de très grandes étendues d’eau.'],
  ['Quel document est une carte du monde à plat ?', ['Un planisphère', 'Un globe', 'Le plan de la classe'], 'Un planisphère montre le monde sur une surface plate.'],
  ['Sur quel continent se situe Paris ?', ['En Europe', 'En Amérique du Sud', 'En Antarctique'], 'Paris est en France métropolitaine, qui fait partie de l’Europe.'],
]);

const habiter = quiz('ce1-q-espace-habiter', 'Habiter ici et ailleurs', 'school', 'Comparer des paysages et des logements', [
  ['Dans un village, on voit de nombreuses parcelles cultivées. Quel paysage peut-on reconnaître ?', ['Un paysage de campagne', 'Un centre-ville dense', 'Un port de pêche'], 'Des champs cultivés sont des éléments d’un paysage de campagne.'],
  ['Un quartier a des immeubles serrés et beaucoup de rues. Quel paysage décrit-on ?', ['Un paysage de ville', 'Une plage déserte', 'Une forêt sans chemin'], 'Les immeubles et les rues rapprochés sont des indices d’un paysage urbain.'],
  ['Quel indice montre que les gens ont aménagé ce paysage ?', ['Un pont', 'Une falaise', 'Un nuage'], 'Un pont est construit par des personnes.'],
  ['Dans un village en montagne, quel élément naturel peut-on observer ?', ['Une pente', 'Une route goudronnée', 'Une remontée mécanique'], 'La pente fait partie du relief. La route est construite.'],
  ['Quel lieu aide à reconnaître un paysage de bord de mer ?', ['Un port au bord de l’eau salée', 'Une place sans eau', 'Un champ en haut d’une montagne'], 'Un port maritime se trouve au bord de la mer ou d’un océan.'],
  ['Quels types de logements vois-tu sur ces deux plans ?', ['Des immeubles près de Lille, des maisons près de Dakar', 'Des maisons près de Lille, des immeubles près de Dakar', 'Des immeubles sur les deux plans'], 'Lis le nom sous chaque groupe de bâtiments : « Immeubles » et « Maisons ».', logements],
  ['Quel lieu retrouve-t-on dans les deux quartiers dessinés ?', ['Une école', 'Une gare', 'Un port'], 'Le mot « École » apparaît sur les deux plans.', logements],
  ['Dans deux rues, l’une avec des commerces et l’autre sans, où peut-on acheter du pain si une boulangerie est ouverte ?', ['Dans la rue avec la boulangerie', 'Dans n’importe quelle rue', 'Dans la rue sans commerce'], 'Une boulangerie est un commerce où l’on vend du pain.'],
  ['Sur quel plan les logements laissent-ils plus d’espace entre eux ?', ['Sur le plan près de Dakar', 'Sur le plan près de Lille', 'L’écart est pareil sur les deux plans'], 'Les maisons du plan près de Dakar sont plus espacées que les immeubles de l’autre plan.', logements],
  ['Un village est entouré de champs. En quoi le travail des agriculteurs se voit-il ?', ['On voit des terres cultivées', 'On voit toujours des immeubles', 'On voit toujours des bateaux'], 'Cultiver transforme la parcelle : on peut voir des rangs de plantes ou des sillons.'],
  ['Les deux plans montrent chacun trois bâtiments d’habitation. Peut-on en déduire qu’ils logent autant de familles ?', ['Non, les plans ne disent pas combien de familles y vivent', 'Oui, car il y a trois bâtiments de chaque côté', 'Oui, car il y a une école de chaque côté'], 'On peut compter les bâtiments, mais ils ne contiennent pas forcément le même nombre de logements.', logements],
  ['Dans un quartier, la place devient un parc. Que peut-on y ajouter pour se promener ?', ['Des allées', 'Des voies de train sans passage', 'Un mur partout autour, sans entrée'], 'Les allées permettent aux personnes de circuler dans le parc.'],
  ['Une école est à deux rues de chez toi. Une autre est à vingt kilomètres d’une élève. Que compare-t-on ?', ['La distance entre la maison et l’école', 'Le nombre de classes', 'Le nombre de jours d’école'], 'Les deux exemples montrent des distances différentes.'],
  ['La famille de Lou achète ses légumes au supermarché. À Tunis, la famille de Sami les achète au marché. Qu’ont-elles en commun ?', ['Elles achètent des légumes', 'Elles vont au même type de commerce', 'Elles font leurs courses dans la même ville'], 'Ces deux familles achètent des légumes dans des commerces différents.'],
  ['Pourquoi comparer plusieurs photos de logements d’une même ville ?', ['Pour voir qu’on peut y habiter de différentes façons', 'Pour décider que tous les logements sont les mêmes', 'Pour connaître le prénom de tous les habitants'], 'Une seule photo ne montre pas tous les logements d’une ville.'],
]);

const circuler = quiz('ce1-q-espace-circuler', 'Se déplacer ici et ailleurs', 'pin', 'Comparer des trajets et des moyens de transport', [
  ['D’après le dessin, quel transport relie A à B ?', ['Le bus', 'Le train', 'Le bateau'], 'Le trait entre A et B est marqué « Bus ».', trajets],
  ['Sur le dessin, où changes-tu de transport pour aller de A à C ?', ['Au village B', 'Au village C', 'Nulle part'], 'Le bus s’arrête à B. C’est là qu’on peut prendre le train.', trajets],
  ['Sur le dessin, quel transport prend-on entre B et C ?', ['Le train', 'Le bus', 'Le métro'], 'Le trait en pointillés entre B et C est marqué « Train ».', trajets],
  ['Quel lieu dessert normalement un train ?', ['Une gare', 'Un arrêt de bus sans rails', 'Une piste d’atterrissage'], 'Les voyageurs peuvent monter ou descendre du train à la gare.'],
  ['Un village et une île se font face, sans pont. Quel transport relie les rives sur l’eau ?', ['Un bateau', 'Un vélo', 'Un tram'], 'Un bateau se déplace sur l’eau.'],
  ['Un fleuve coupe une ville en deux. Qu’a-t-on pu construire pour passer d’une rive à l’autre à pied ?', ['Un pont', 'Un rond-point', 'Une aire de jeux'], 'Un pont relie les deux rives.'],
  ['Sam habite juste à côté de l’école. Quel trajet peut-il faire sans véhicule ?', ['Un trajet à pied', 'Un trajet en bus', 'Un trajet en tram'], 'Pour un trajet court et praticable, marcher peut suffire.'],
  ['À pied, où suis-tu le bord de la route quand il y en a un ?', ['Sur le trottoir', 'Au milieu des voitures', 'Sur les rails'], 'Le trottoir est un espace pour les piétons.'],
  ['Quel aménagement est prévu pour les vélos ?', ['Une piste cyclable', 'Un quai de gare', 'Une piste d’atterrissage'], 'Une piste cyclable est aménagée pour la circulation des vélos.'],
  ['Une navette circule sur les rails d’une rue. Quel véhicule cela peut-il être ?', ['Un tramway', 'Un vélo', 'Un bateau'], 'Un tramway peut circuler sur des rails dans les rues.'],
  ['Les deux enfants partent de chez eux. Quel lieu veulent-ils rejoindre ?', ['L’école', 'La gare', 'Le marché'], 'Les deux trajets commencent à la maison et finissent à l’école.', ecoles],
  ['Dans un quartier, un bus passe à heures fixes. Que lis-tu pour savoir quand il part ?', ['Ses horaires', 'La carte des températures', 'Le menu de midi'], 'Les horaires indiquent à quelles heures le bus passe ou part.'],
  ['Une route de montagne monte en zigzag. Quel élément du paysage explique ces virages ?', ['La pente', 'La couleur du ciel', 'Le nom du village'], 'Les virages peuvent rendre la montée moins raide.'],
  ['Sur lequel de ces deux trajets l’enfant se déplace-t-il sur l’eau ?', ['Celui du lac Titicaca', 'Celui près de Nantes', 'Les deux trajets'], 'Le bateau se déplace sur l’eau. Le bus circule sur une route.', ecoles],
  ['Qu’est-ce qui change d’un trajet à l’autre ?', ['Le moyen de transport : bus ou bateau', 'Le lieu de départ : maison ou école', 'Le but : aller à l’école ou au marché'], 'Dans les deux cas, on va de la maison à l’école. Seul le moyen de transport comparé change.', ecoles],
]);

const places = [
  ['Le parc', '🌳', 'un arbre', 'C’est un espace vert.'],
  ['La poste', '✉️', 'une enveloppe', 'On peut y envoyer des lettres.'],
  ['L’école', '🎒', 'un cartable', 'Les enfants y apprennent.'],
  ['La gare', '🚆', 'un train', 'On peut y prendre le train.'],
  ['La piscine', '🏊', 'une personne qui nage', 'On peut y nager.'],
  ['La pharmacie', '💊', 'une gélule', 'On peut y acheter des médicaments.'],
  ['Le stade', '⚽', 'un ballon de football', 'On peut y jouer au football.'],
  ['Le cinéma', '🎬', 'un clap de cinéma', 'On y voit des films.'],
  ['La boulangerie', '🥖', 'une baguette de pain', 'On y achète du pain.'],
  ['Le garage', '🔧', 'une clé à molette', 'On peut y faire réparer une voiture.'],
  ['La bibliothèque', '📚', 'des livres', 'On peut y emprunter des livres.'],
  ['Le marché', '🍎', 'une pomme', 'On peut y acheter des fruits.'],
  ['Le pont', '🌉', 'un pont au-dessus de l’eau', 'Il sert à franchir la rivière.'],
  ['Le théâtre', '🎭', 'deux masques de scène', 'On peut y voir des pièces.'],
  ['L’hôpital', '🚑', 'une ambulance', 'On peut y recevoir des soins.'],
].map(([name, symbol, hint, explain], i) => ({
  name, symbol, hint: `Rangée ${Math.floor(i / 4) + 1}, colonne ${i % 4 + 1} : ${hint}`,
  explain, x: 40 + i % 4 * 80, y: 35 + Math.floor(i / 4) * 70,
}));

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
  params: { title: 'Cherche le bon dessin.', viewBox: '0 0 320 284', svg: quartierJeu, places, count: 5, r: 14 },
}]);
