import { document, lesson, question } from './outils.js';
import {
  AIRBUS_MAP, AIRE_DIAGRAM, DROM_MAP, EUROPE_CROQUIS, EUROPE_MAP, FIGURES_VISUAL,
  FRANCE_CROQUIS, INSTITUTIONS_MAP, MAYOTTE_DIAGRAM, METROPOLES_MAP, STRASBOURG_KEHL_DIAGRAM,
} from './cartes-geo.js';

const locate = (id, title, params) => lesson(id, title, 'map', 'map', { ...params, count: params.places.length });
const label = (id, title, params) => lesson(id, title, 'map', 'diagram', params);
const readMap = (visual, prompt, correct, wrong, explain) => ({ ...question(prompt, correct, wrong, explain), visual });

const sources = {
  programme: '<a href="https://cache.media.education.gouv.fr/file/31/89/1/ensel714_annexe3_1312891.pdf">BO du 30 juillet 2020, annexe 3 (géographie de 3e)</a>',
  urban: '<a href="https://www.insee.fr/fr/statistiques/4806694">Insee Focus n° 211, « En France, neuf personnes sur dix vivent dans l’aire d’attraction d’une ville » (2020)</a>',
  rural: '<a href="https://www.parc-naturel-aubrac.fr/le-parc/cartes/">Parc naturel régional de l’Aubrac, le territoire classé</a> ; <a href="https://www.parc-naturel-aubrac.fr/territoire/region-elevage">l’élevage</a>',
  airbus: '<a href="https://www.airbus.com/en/newsroom/stories/2018-05-focus-on-how-an-aircraft-is-built">Airbus, « Focus on how an aircraft is built » (2018)</a>',
  aeronautics: '<a href="https://www.insee.fr/fr/statistiques/7733506">Insee, la filière aéronautique et spatiale dans le Grand Sud-Ouest</a>',
  mayotteStatus: '<a href="https://www.vie-publique.fr/lettre_essentiel/32">Vie publique, les outre-mer français</a>',
  mayotteIncome: '<a href="https://www.insee.fr/fr/statistiques/4622454">Insee Analyses Mayotte n° 25, « Les inégalités de niveau de vie se sont creusées : revenus et pauvreté à Mayotte en 2018 » (2020)</a>',
  mayotteCyclone: '<a href="https://meteofrance.com/actualites/le-cyclone-chido-a-frappe-mayotte-le-14-decembre-2024">Météo-France, « Le cyclone Chido a frappé Mayotte le 14 décembre 2024 »</a>',
  mayotteReconstruction: '<a href="https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000051244562">Loi d’urgence pour Mayotte du 24 février 2025</a>',
  outermost: '<a href="https://ec.europa.eu/regional_policy/policy/themes/outermost-regions_en">Commission européenne, régions ultrapériphériques et politique de cohésion</a>',
  crossBorder: '<a href="https://www.eurodistrict.eu/fr">Eurodistrict Strasbourg-Ortenau</a> ; <a href="https://participer.strasbourg.eu/extension-ligne-d">Eurométropole de Strasbourg, extension de la ligne D</a> ; <a href="https://www.interreg-rhin-sup.eu/">Interreg Rhin supérieur</a>',
  eu: '<a href="https://european-union.europa.eu/principles-countries-history/eu-countries_fr">Union européenne, États membres</a> ; <a href="https://european-union.europa.eu/institutions-law-budget/institutions-and-bodies_fr">institutions et organes</a>',
  schengen: '<a href="https://www.consilium.europa.eu/fr/policies/schengen-area/">Conseil de l’Union européenne, espace Schengen</a>',
};

export const dynamiques = [
  locate('geo-dynamiques-metropoles', 'Localiser les principales métropoles', METROPOLES_MAP),
  label('geo-dynamiques-aire', 'Compléter le schéma d’une aire urbaine', AIRE_DIAGRAM),
  document('geo-dynamiques-croquis', 'Lire et organiser une légende', [{
    title: 'Des dynamiques territoriales inégales en France métropolitaine',
    source: `Croquis d’entraînement dessiné pour l’application (contours approximatifs, sans échelle). Thème du ${sources.programme} ; ${sources.urban}.`,
    text: 'Le croquis simplifie l’organisation du territoire. Sa légende distingue trois idées : les contrastes entre espaces, le poids des métropoles et les connexions. Les figurés ne donnent ni les limites exactes des espaces ni des valeurs mesurées.',
    questions: [
      readMap(FRANCE_CROQUIS, 'Quel figuré permet de suivre le grand axe Lille–Paris–Lyon–Marseille sur ce croquis ?', 'Le trait rouge', ['Les cercles rouges', 'Les flèches noires'], 'Le trait est un figuré linéaire : il montre un axe qui relie des lieux. Les cercles marquent les villes ; les flèches montrent des ouvertures vers l’extérieur.'),
      readMap(FRANCE_CROQUIS, 'Quelle information les hachures de ce croquis permettent-elles de repérer ?', 'La bande des faibles densités qui traverse l’intérieur du pays', ['Les limites administratives des régions', 'Les couronnes urbaines délimitées par l’Insee'], 'Les hachures sont un figuré de surface. Ici, elles indiquent la diagonale des faibles densités, du nord-est vers le sud-ouest, en passant par le Massif central. Le tracé est schématique.'),
      readMap(FRANCE_CROQUIS, 'Que signifie le plus grand cercle rouge dans le nord du pays ?', 'Paris se distingue par le poids de sa métropole', ['Paris se trouve sur le littoral', 'Paris est la seule ville qui possède une gare'], 'Le cercle localise la métropole. Sa taille plus grande donne une indication qualitative de son poids : population, concentration des emplois et des fonctions de commandement.'),
      readMap(FIGURES_VISUAL, 'Tu veux ajouter le déplacement de travailleurs d’une couronne périurbaine vers un pôle. Quel figuré choisis-tu ?', 'C : une flèche pointant vers le pôle', ['A : un point rouge', 'B : un aplat orange', 'D : des hachures grises'], 'Une flèche représente un flux et son sens. Un point localise un lieu ; un aplat ou des hachures couvrent une surface.'),
      readMap(FRANCE_CROQUIS, 'Tu ajoutes « axe ferroviaire entre Paris et Bordeaux ». Dans quelle partie de la légende vas-tu l’inscrire ?', 'III. Des territoires reliés', ['I. Des espaces inégalement dynamiques', 'II. Des métropoles hiérarchisées'], 'L’information porte sur une liaison. On reporte ensuite le figuré linéaire sur le croquis, puis on vérifie la correspondance avec la légende.'),
    ],
  }]),
  locate('geo-dynamiques-airbus-carte', 'Localiser la chaîne de production d’Airbus', AIRBUS_MAP),
  document('geo-dynamiques-airbus', 'Expliquer l’espace productif toulousain à trois échelles', [{
    title: 'Comment un avion assemblé à Toulouse mobilise-t-il des sites éloignés ?',
    source: `Synthèse d’après ${sources.airbus} et ${sources.aeronautics}.`,
    text: '<p><b>Échelle locale et régionale.</b> À Toulouse et autour de l’aéroport de Blagnac, Airbus assemble des avions. Des entreprises sous-traitantes du Grand Sud-Ouest fabriquent des pièces et fournissent des services ; des formations et laboratoires apportent les compétences nécessaires.</p><p><b>Échelle européenne.</b> Les ailes de la famille A320 sont produites à Broughton (Royaume-Uni). Des tronçons de fuselage sont préparés à Saint-Nazaire (France) et des pièces de la partie arrière à Getafe (Espagne). Hambourg (Allemagne) est aussi un lieu d’assemblage. Il faut relier ces sites spécialisés.</p><p><b>Échelle mondiale.</b> Les avions sont vendus à des compagnies du monde entier. Airbus assemble aussi des avions en Chine et aux États-Unis. Toulouse est un nœud d’un réseau de production qui dépasse l’Europe.</p>',
    questions: [
      question('Quel élément montre l’ancrage local de l’activité ?', 'Les sous-traitants, les formations et les laboratoires autour de Toulouse', ['La vente d’avions à des clients étrangers', 'L’assemblage d’avions aux États-Unis'], 'L’espace productif fonctionne grâce à la proximité d’entreprises, de main-d’œuvre qualifiée et d’un aéroport.'),
      question('Comment les sites de Broughton et Toulouse se complètent-ils ?', 'L’un produit des ailes, l’autre assemble des avions', ['Ils construisent les mêmes pièces sans jamais échanger', 'L’un fournit des touristes à l’autre'], 'La division du travail entre sites spécialisés crée des flux de pièces. Depuis le Brexit, ces échanges franchissent une frontière extérieure de l’UE.'),
      question('Quel couple de figurés montrerait le mieux cette organisation sur un croquis ?', 'Des points pour les usines et des flèches orientées pour les flux de pièces', ['Une couleur identique sur toute l’Europe', 'Des hachures pour chaque usine et un seul point pour tous les échanges'], 'Une usine est localisée par un point. Une flèche relie un site fournisseur au site d’assemblage, dans le sens du flux.'),
      question('Quelle conclusion relie les trois échelles ?', 'Un pôle régional assemble grâce à un réseau européen de fournisseurs et vend sur un marché mondial', ['Toute la filière se concentre à Blagnac', 'Le marché mondial dispense de former des salariés à Toulouse'], 'On explique l’activité locale par son ancrage régional et sa connexion à des réseaux plus vastes.'),
      question('Pourquoi distinguer les données d’Airbus de celles de l’Insee ?', 'Airbus présente ses sites ; l’Insee étudie aussi les emplois et l’ensemble de la filière', ['Airbus dirige l’Insee', 'Ces sources mesurent exactement la même chose'], 'La géographie confronte les sources : un constructeur connaît son réseau, tandis que la statistique publique renseigne sur les entreprises et l’emploi au-delà de ce réseau.'),
    ],
  }]),
  document('geo-dynamiques-aubrac', 'Comprendre les atouts d’un espace de faible densité', [{
    title: 'L’Aubrac, un espace de faible densité dans le Massif central',
    source: `Synthèse d’après ${sources.rural}.`,
    text: 'L’Aubrac est un plateau entre l’Aveyron, le Cantal et la Lozère. Les villages et les bourgs sont dispersés. L’élevage bovin, les paysages de pâturage et les chemins de randonnée font vivre des activités agricoles et touristiques. Depuis 2018, un parc naturel régional rassemble des communes et d’autres collectivités de deux régions pour préserver les paysages et soutenir l’économie locale.',
    questions: [
      question('Comment situer l’Aubrac à l’échelle de la France métropolitaine ?', 'Dans le sud du Massif central, sur la diagonale des faibles densités', ['Dans la couronne périurbaine de Paris', 'Sur le littoral de la Manche'], 'L’Aubrac n’est ni une banlieue métropolitaine ni un littoral ; le plateau se trouve à l’intérieur des terres.'),
      question('Pourquoi parler d’atouts malgré le faible peuplement ?', 'Les paysages et l’élevage soutiennent des activités locales et attirent des visiteurs', ['Le tourisme exige toujours une densité élevée', 'L’agriculture empêche toute activité touristique'], 'Les ressources de ce territoire se complètent : les pâturages sont à la fois un espace de production et un paysage apprécié des visiteurs.'),
      question('À quoi sert la coopération à l’échelle du parc ?', 'À mener une action commune sur un plateau qui dépasse les limites de chaque commune et région', ['À rattacher le plateau à une seule commune', 'À interdire toute activité agricole'], 'Les limites administratives ne coïncident pas avec le territoire vécu ou les paysages à protéger. Le parc facilite la coopération.'),
    ],
  }]),
];

export const amenager = [
  locate('geo-amenager-drom', 'Localiser les cinq DROM', DROM_MAP),
  label('geo-amenager-mayotte-schema', 'Légender un schéma de Mayotte', MAYOTTE_DIAGRAM),
  document('geo-amenager-mayotte-echelles', 'Reconstruire Mayotte à plusieurs échelles', [{
    title: 'Mayotte après Chido : de la vulnérabilité locale à la solidarité nationale',
    source: `Données et synthèse d’après ${sources.mayotteIncome} ; ${sources.mayotteCyclone} ; ${sources.mayotteReconstruction} ; ${sources.mayotteStatus}.`,
    text: '<p>Mayotte se trouve dans le canal du Mozambique, au nord-ouest de Madagascar. En 2018, l’Insee estime que 77 % des habitants vivent sous le seuil national de pauvreté. Le 14 décembre 2024, le cyclone Chido endommage des logements, des écoles et des réseaux. Les constructions précaires sont particulièrement exposées.</p><p>Dans les communes, remettre les services en fonctionnement et reconstruire des équipements répond à des besoins immédiats. La loi d’urgence nationale du 24 février 2025 facilite la remise en état et la reconstruction, par exemple en adaptant temporairement certaines règles de construction et de passation des marchés publics.</p>',
    questions: [
      question('Pourquoi les dégâts ne s’expliquent-ils pas seulement par la force du cyclone ?', 'Les logements précaires et les réseaux fragiles augmentent la vulnérabilité', ['Tous les bâtiments résistent de la même façon', 'Un cyclone ne frappe que les lieux habités'], 'L’aléa est le cyclone ; le risque dépend aussi de la présence et de la vulnérabilité des habitants et des équipements exposés.'),
      question('Pourquoi l’Insee précise-t-il l’année et le seuil utilisé ?', 'La proportion dépend de la date et de la définition de la pauvreté', ['Le seuil et la date ne changent jamais', 'Ce chiffre mesure uniquement les dégâts de Chido'], '77 % est une estimation pour 2018 avec le seuil national. Elle renseigne sur la pauvreté avant le cyclone.'),
      question('Comment les actions locale et nationale se complètent-elles après le cyclone, selon le texte ?', 'La remise en service répond aux besoins des communes ; l’État facilite les travaux par une loi nationale.', ['L’État se limite à évaluer les dégâts ; les communes modifient les règles nationales des marchés publics.', 'La loi nationale fixe à elle seule les travaux à réaliser dans chaque quartier.'], 'La loi adapte les règles d’intervention. Le diagnostic et les travaux dépendent des besoins constatés dans les lieux touchés.'),
      question('Sur un croquis local, comment représenterais-tu des équipements isolés à remettre en service et les voies qui les relient ?', 'Des points pour les équipements et des traits pour les voies', ['Des aplats pour chacun des équipements et des points pour les voies', 'Une seule flèche identique pour tout le territoire'], 'Le point fixe un lieu précis et le trait suit un tracé. La légende peut séparer les équipements des connexions à rétablir.'),
    ],
  }, {
    title: 'Une île du canal du Mozambique dans l’Union européenne',
    source: `Synthèse d’après ${sources.mayotteStatus} et ${sources.outermost}.`,
    text: 'Mayotte est l’un des cinq DROM. Depuis le 1er janvier 2026, son Département-Région est une collectivité unique. Mayotte fait aussi partie de l’Union européenne comme région ultrapériphérique depuis 2014. Les politiques de cohésion européennes soutiennent le développement régional, notamment via le FEDER. À l’échelle de l’océan Indien, Mayotte appartient à l’archipel des Comores, voisin de Madagascar et des côtes africaines.',
    questions: [
      question('Quelle formulation distingue localisation de Mayotte et appartenance à l’Union européenne ?', 'L’île se situe dans l’océan Indien et appartient à l’UE comme région ultrapériphérique.', ['L’île est hors du continent européen et reçoit donc seulement des fonds destinés aux pays extérieurs à l’UE.', 'L’île appartient à l’UE et ses voisins de l’archipel ont le même statut européen.'], 'La localisation physique ne détermine pas l’appartenance institutionnelle. Mayotte est une région ultrapériphérique de l’UE depuis 2014.'),
      question('À quoi sert le fonds européen FEDER dans cet exemple ?', 'À soutenir le développement régional et à réduire des écarts territoriaux', ['À tracer les limites du lagon', 'À remplacer durablement les communes'], 'Le FEDER est un levier européen d’aménagement et de cohésion ; des acteurs locaux et nationaux interviennent aussi.'),
      question('Quel enchaînement permet d’expliquer Mayotte à différentes échelles ?', 'Un bassin de vie autour du lagon ; une île de l’archipel des Comores ; un DROM et une région de l’UE', ['Une capitale européenne ; une frontière avec l’Allemagne ; un quartier du Grand Paris', 'Une île isolée sans voisins ; un État indépendant ; une région continentale'], 'Ces trois regards se complètent : organisation locale, voisinage régional et rattachements politiques plus lointains.'),
    ],
  }]),
];

export const franceUE = [
  locate('geo-france-ue-reperes', 'Localiser les grandes villes européennes', EUROPE_MAP),
  locate('geo-france-ue-institutions', 'Localiser les sièges des institutions de l’UE', INSTITUTIONS_MAP),
  label('geo-france-ue-strasbourg-kehl-schema', 'Légender le schéma Strasbourg–Kehl', STRASBOURG_KEHL_DIAGRAM),
  document('geo-france-ue-strasbourg-kehl', 'Lire Strasbourg–Kehl à plusieurs échelles', [{
    title: 'Une ligne de tram, une agglomération et une frontière',
    source: `Synthèse d’après ${sources.crossBorder} et ${sources.schengen}.`,
    text: '<p>La ligne D du tram strasbourgeois traverse le Rhin depuis 2017 pour desservir Kehl. Le pont Beatus-Rhenanus porte les voies du tram et comporte un passage pour piétons et cyclistes. Pour les habitants, la liaison facilite l’accès aux emplois, aux commerces et aux services de l’autre rive.</p><p>L’Eurodistrict Strasbourg-Ortenau réunit des partenaires français et allemands qui travaillent ensemble sur des projets de mobilité ou de services. À l’échelle européenne, Interreg appuie des projets de coopération dans le Rhin supérieur. Schengen permet en principe de se déplacer sans contrôle aux frontières intérieures ; des contrôles temporaires peuvent cependant être rétablis.</p>',
    questions: [
      question('Quel aménagement modifie concrètement les déplacements du quotidien ?', 'Le pont franchi par la ligne D et utilisable à pied ou à vélo', ['Le siège de la Banque centrale à Francfort', 'L’agrandissement du port de Rotterdam'], 'Un ouvrage local ouvre de nouvelles possibilités de déplacements entre deux villes.'),
      question('Quel exemple correspond à l’échelle du territoire transfrontalier ?', 'L’Eurodistrict coordonne des projets entre partenaires des deux rives', ['Une station de tram près du centre-ville', 'La politique commerciale de toute l’UE'], 'Le territoire de coopération dépasse les limites de chaque commune et réunit des collectivités de deux États.'),
      question('Tu veux tracer un croquis de la frontière et des déplacements en tram. Quels figurés choisis-tu ?', 'Un trait qui suit le Rhin pour la frontière ; des flèches qui le traversent pour les déplacements', ['Des flèches qui suivent le fleuve pour la frontière ; un point pour tous les déplacements', 'Un trait du centre de Strasbourg à Kehl pour la frontière ; des flèches le long du Rhin pour les déplacements'], 'La frontière suit le fleuve sur ce tronçon. Les flux du tram franchissent le fleuve : on trace des figurés dont le sens et l’orientation diffèrent.'),
      question('Qu’est-ce qu’un simple plan de la ligne D ne permet pas de savoir ?', 'La fréquence réelle des déplacements et les raisons de voyager', ['Qu’un tram relie les deux rives', 'Où le tram traverse le Rhin'], 'Le plan donne le tracé et les stations. Des comptages et des enquêtes seraient nécessaires pour mesurer les mobilités et comprendre leurs motifs.'),
    ],
  }]),
  document('geo-france-ue-croquis', 'Lire un croquis de l’espace européen', [{
    title: 'Des villes reliées, des territoires européens et transfrontaliers',
    source: `Croquis d’entraînement dessiné pour l’application (contours approximatifs, sans échelle). ${sources.eu} ; ${sources.crossBorder}.`,
    text: 'Le croquis met en évidence des fonctions et des réseaux dans l’ouest de l’Europe. Les hachures figurent la mégalopole européenne : un ensemble de régions très peuplées et urbanisées, reliées par des réseaux. Le tracé est indicatif ; seule la France métropolitaine est distinguée par un aplat de couleur.',
    questions: [
      readMap(EUROPE_CROQUIS, 'D’après la légende, que représentent les étoiles bleues ?', 'Les villes sièges d’institutions de l’UE', ['Les capitales de tous les États membres', 'Les métropoles mondiales'], 'Quatre étoiles signalent Bruxelles, Strasbourg, Luxembourg et Francfort. Une étoile localise une fonction institutionnelle ; elle n’indique pas le poids démographique.'),
      readMap(EUROPE_CROQUIS, 'Où le croquis place-t-il les villes sièges d’institutions de l’UE qu’il représente ?', 'Dans le cœur hachuré ou à proximité de celui-ci', ['Entre Milan et le sud de l’Italie seulement', 'En dehors du cœur hachuré, sur la façade atlantique française'], 'Les étoiles signalent Bruxelles, Strasbourg, Luxembourg et Francfort dans ou près du cœur hachuré. Ce croquis de l’ouest ne suffit pas à comparer toutes les régions de l’Union.'),
      readMap(EUROPE_CROQUIS, 'Quel figuré indique la région transfrontalière du Rhin supérieur à cette échelle ?', 'Un cercle vert en tirets', ['Une étoile bleue', 'Un carré noir'], 'Le cercle localise approximativement cette région. À l’échelle locale, le schéma Strasbourg–Kehl permet de détailler le fleuve-frontière et le passage du tram.'),
      readMap(EUROPE_CROQUIS, 'Pourquoi Londres porte-t-elle un carré noir plutôt qu’une étoile bleue sur ce croquis ?', 'Elle reste une métropole mondiale, même après le Brexit.', ['Elle représente le siège actuel d’une institution de l’UE.', 'Le carré signale qu’elle est la capitale d’un État membre de l’UE.'], 'Les carrés marquent des métropoles mondiales ; les étoiles signalent les villes sièges d’institutions de l’UE. Le continent européen ne se confond pas avec l’Union européenne.'),
      question('Tu veux montrer la présence de la France dans plusieurs océans et continents. Quel fond convient ?', 'Un planisphère qui situe les territoires ultramarins', ['Le plan de la ligne D à Strasbourg et Kehl', 'Un croquis des villes de l’Europe occidentale'], 'Pour montrer une présence mondiale, il faut changer d’échelle. L’outre-mer étend notamment la présence maritime française au-delà de l’Europe.'),
    ],
  }]),
];
