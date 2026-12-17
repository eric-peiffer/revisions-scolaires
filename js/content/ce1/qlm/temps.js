import { chapitre, dessin, quiz } from './outils.js';

const calendrier = dessin('Calendrier de juin, colonnes du lundi au dimanche. Première ligne : 8, 9, 10, 11, 12, 13, 14. Deuxième ligne : 15, 16, 17, 18, 19, 20, 21.', `
  <rect x="10" y="12" width="250" height="96" rx="8" fill="#eaf4fb" stroke="#28617e" stroke-width="2"/>
  <path d="M10 48h250m0 20H10m0 20h250M46 48v60m35-60v60m36-60v60m36-60v60m36-60v60m35-60v60" stroke="#28617e"/>
  <g text-anchor="middle" fill="#22364d" font-family="sans-serif" font-size="12">
    <text x="135" y="36" font-size="20">Juin</text>
    <text y="62"><tspan x="28">Lu</tspan><tspan x="64">Ma</tspan><tspan x="99">Me</tspan><tspan x="135">Je</tspan><tspan x="171">Ve</tspan><tspan x="206">Sa</tspan><tspan x="242">Di</tspan></text>
    <text y="82"><tspan x="28">8</tspan><tspan x="64">9</tspan><tspan x="99">10</tspan><tspan x="135">11</tspan><tspan x="171">12</tspan><tspan x="206">13</tspan><tspan x="242">14</tspan></text>
    <text y="102"><tspan x="28">15</tspan><tspan x="64">16</tspan><tspan x="99">17</tspan><tspan x="135">18</tspan><tspan x="171">19</tspan><tspan x="206">20</tspan><tspan x="242">21</tspan></text>
  </g>
`);

const frise = dessin('De gauche à droite : 1950, 1975, 2000, 2025.', `
  <rect x="7" y="10" width="256" height="100" rx="8" fill="#eaf4fb"/>
  <path d="M18 54h230m-10-8 10 8-10 8" stroke="#28617e" stroke-width="3" fill="none"/>
  <g fill="#28617e"><circle cx="34" cy="54" r="5"/><circle cx="97" cy="54" r="5"/>
    <circle cx="160" cy="54" r="5"/><circle cx="223" cy="54" r="5"/></g>
  <g text-anchor="middle" fill="#22364d" font-family="sans-serif" font-size="15">
    <text x="34" y="82">1950</text><text x="97" y="82">1975</text>
    <text x="160" y="82">2000</text><text x="223" y="82">2025</text>
  </g>
`);

const messages = dessin('Quatre générations donnent des nouvelles à leur famille. En 1950, Rose écrit une lettre. En 1975, sa fille Alice appelle avec un téléphone fixe. En 2000, le fils d’Alice, Sami, envoie un courriel. En 2025, la fille de Sami, Inès, fait un appel vidéo.', `
  <rect x="5" y="6" width="260" height="108" rx="8" fill="#eaf4fb" stroke="#28617e"/>
  <g fill="#203247" font-family="sans-serif" font-size="12">
    <text x="15" y="26" font-weight="bold">Donner des nouvelles à sa famille</text>
    <text x="15" y="46">1950 · Rose : lettre</text>
    <text x="15" y="65">1975 · Alice : téléphone fixe</text>
    <text x="15" y="84">2000 · Sami : courriel</text>
    <text x="15" y="103">2025 · Inès : appel vidéo</text>
  </g>
`);

const reperes = quiz('ce1-q-temps-reperes', 'Jours, mois et saisons', 'calendar', 'Repères et durées', [
  ['L’atelier est chaque mardi. Aujourd’hui, c’est dimanche. Dans combien de jours aura lieu le prochain atelier ?', ['Deux jours', 'Un jour', 'Trois jours'], 'Après dimanche, lundi est dans un jour et mardi dans deux jours.'],
  ['Demain, c’est vendredi. Quel jour était-ce hier ?', ['Mercredi', 'Jeudi', 'Samedi'], 'Aujourd’hui est le jour avant vendredi : jeudi. Hier, c’était mercredi.'],
  ['Le rendez-vous du 12 juin est reporté au même jour de la semaine suivante. Quelle date faut-il noter ?', ['Le 19 juin', 'Le 18 juin', 'Le 20 juin'], 'Le 12 et le 19 sont dans la même colonne, vendredi, sur deux lignes qui se suivent.', calendrier],
  ['Le club commence le deuxième mardi affiché. Quelle date choisis-tu ?', ['Le 16 juin', 'Le 9 juin', 'Le 17 juin'], 'Dans la colonne « Ma », lis la deuxième ligne de dates, pas la première.', calendrier],
  ['Lundi, tu plantes une graine. Tu vérifies sa taille exactement une semaine plus tard. Quel jour comptes-tu ?', ['Le lundi suivant', 'Le dimanche qui suit', 'Le mardi suivant'], 'Une semaine complète dure sept jours. Sept jours après un lundi, c’est de nouveau lundi.'],
  ['On visite le musée en avril, on y retourne deux mois plus tard. Quel est le mois du retour ?', ['Juin', 'Mai', 'Juillet'], 'Après avril, mai est le premier mois et juin le deuxième.'],
  ['Lina a commencé le CE1 en septembre 2025. En janvier qui suit, que s’est-il passé ?', ['L’année civile a changé, mais Lina est toujours en CE1', 'Lina passe en CE2 dès janvier', 'L’année civile reste 2025 jusqu’aux grandes vacances'], 'L’année du calendrier change en janvier. L’année scolaire a commencé en septembre.'],
  ['Le dernier jour de décembre est un mercredi. Quel jour et quel mois viennent ensuite ?', ['Jeudi en janvier', 'Mercredi en janvier', 'Jeudi en décembre'], 'Le lendemain, le jour avance de mercredi à jeudi et le mois passe de décembre à janvier.'],
  ['En France métropolitaine, il y a eu l’hiver, puis le printemps, puis l’été. Quelle saison complète la boucle avant l’hiver suivant ?', ['L’automne', 'Le printemps', 'L’été'], 'Après l’été vient l’automne, puis de nouveau l’hiver.'],
  ['En France métropolitaine, on compare les jours du début juillet à ceux du début janvier. Quand le jour dure-t-il plus longtemps ?', ['Au début juillet, en été', 'Au début janvier, en hiver', 'La durée du jour est toujours la même'], 'En France métropolitaine, le Soleil reste plus longtemps au-dessus de l’horizon début juillet que début janvier.'],
  ['Une photo est prise au lever du Soleil, l’autre au coucher, le même jour. Laquelle a été prise la première ?', ['Celle du lever du Soleil', 'Celle du coucher du Soleil', 'Les deux sont de la même heure'], 'Le Soleil se lève le matin. Il se couche plus tard dans la journée.'],
  ['Il est 11 h 45. Quelle heure sera-t-il un quart d’heure plus tard ?', ['12 h', '11 h 50', '12 h 15'], 'Après 45 minutes, il manque 15 minutes pour atteindre l’heure suivante.'],
  ['Une histoire commence à 10 h et dure vingt minutes. Une autre finit à 10 h 15 après avoir duré cinq minutes. Laquelle se termine la dernière ?', ['Celle de vingt minutes', 'Celle de cinq minutes', 'Les deux finissent ensemble'], 'La première finit à 10 h 20 ; l’autre finit à 10 h 15. Compare les heures de fin.'],
  ['Quelle unité convient pour mesurer le temps d’un petit saut ?', ['La seconde', 'L’heure', 'Le jour'], 'Un saut est un événement très court. La seconde est adaptée à ce qu’on mesure.'],
  ['Le film débute à 14 h et finit à 15 h 30. Combien de temps dure-t-il ?', ['Une heure et demie', 'Une demi-heure', 'Deux heures'], 'De 14 h à 15 h, il passe une heure. De 15 h à 15 h 30, il passe encore une demi-heure.'],
]);

const ordre = {
  id: 'ce1-q-temps-ordre', title: 'Remets le temps en ordre', icon: 'clock', engine: 'order',
  topic: 'Avant, après et générations',
  params: {
    count: 3,
    sequences: [
      ['Lina grandit : du plus ancien au plus récent.', ['Naissance de Lina', 'Entrée de Lina en maternelle', 'Entrée de Lina en CE1'], 'Lina était bébé avant d’entrer à l’école.'],
      ['Dans la famille d’Inès, range les générations de la plus ancienne à la plus récente.', ['Rose, l’arrière-grand-mère d’Inès', 'Alice, la grand-mère d’Inès', 'Sami, le père d’Inès', 'Inès'], 'Rose est la mère d’Alice, Alice la mère de Sami, et Sami le père d’Inès.'],
      ['Omar range trois photos : de la plus ancienne à la plus récente.', ['Son père bébé', 'Son père en CE1', 'Son père adulte'], 'La même personne a été bébé, enfant puis adulte.'],
      ['Les années, de la plus ancienne à la plus récente.', ['1950', '1975', '2000', '2025'], 'Sur une frise, les années plus anciennes sont souvent à gauche.'],
      ['Léo se prépare le matin. Il mange avant de se brosser les dents, puis part à l’école. Range les actions.', ['Léo se réveille', 'Léo prend son petit-déjeuner', 'Léo se brosse les dents', 'Léo part à l’école'], 'Le réveil ouvre la suite. Les trois autres actions sont données dans l’ordre par « avant » et « puis ».'],
      ['Les heures d’une même matinée, de la plus tôt à la plus tard.', ['8 h 30', '9 h', '9 h 30', '10 h'], 'À heure égale, compare les minutes. Quand l’heure augmente, on passe à l’heure suivante.'],
      ['Quatre jours qui se suivent, en commençant vendredi.', ['Vendredi', 'Samedi', 'Dimanche', 'Lundi'], 'Le lundi suit le dimanche : la semaine recommence.'],
      ['Quatre mois qui se suivent, en commençant novembre.', ['Novembre', 'Décembre', 'Janvier', 'Février'], 'Décembre termine une année civile. Janvier commence la suivante.'],
      ['Les saisons à partir de l’automne.', ['Automne', 'Hiver', 'Printemps', 'Été'], 'Après l’été, le cycle recommence avec l’automne.'],
      ['Sur la même place, range les changements du plus ancien au plus récent.', ['Marché devant la mairie en 1965', 'Parking devant la mairie en 1995', 'Parc devant la mairie en 2025'], 'L’usage de la place change : marché, parking, puis parc. La mairie est toujours là.'],
      ['Les étapes racontées par les habitants : on construit une école, puis le parc voisin ; le tram arrive plus tard. Range les événements.', ['Construction de l’école', 'Ouverture du parc voisin', 'Arrivée du tram'], 'Les mots « puis » et « plus tard » donnent un ordre même sans dates.'],
      ['Suis le carnet : la naissance de Mamie est la première. Papa était né avant d’entrer à l’école. Inès est née longtemps après. Range ces souvenirs.', ['Naissance de Mamie', 'Naissance de Papa', 'Entrée de Papa à l’école', 'Naissance d’Inès'], 'On suit deux générations, puis deux événements de la vie de Papa : sa naissance et son entrée à l’école.'],
      ['La rue a d’abord un arbre, puis une rangée d’arbres, puis un trottoir le long de la rangée. Range les descriptions des photos.', ['Rue avec un seul arbre', 'Rue avec une rangée d’arbres sans trottoir', 'Rue avec la rangée d’arbres et un trottoir'], 'C’est la description des ajouts successifs qui aide à remettre les photos dans l’ordre.'],
      ['Le même mercredi, du début à la fin de la journée.', ['Mercredi matin', 'Mercredi après-midi', 'Mercredi soir'], 'Le matin vient avant l’après-midi, puis arrive le soir.'],
      ['Dans la famille d’Inès, range les façons de donner des nouvelles de la plus ancienne à la plus récente.', ['Rose écrit une lettre en 1950', 'Alice appelle avec un téléphone fixe en 1975', 'Sami envoie un courriel en 2000', 'Inès fait un appel vidéo en 2025'], 'Le moyen change au fil des générations. Le but reste le même : donner des nouvelles.'],
      ['Place ces événements du plus ancien au plus récent.', ['1945 : premier vote des femmes en France', '1969 : premiers pas sur la Lune', '1998 : la France gagne la Coupe du monde de football', '2024 : Jeux olympiques à Paris'], 'Ces événements s’étalent sur plusieurs générations. Leurs dates aident à les ranger.'],
    ].map(([title, steps, explain]) => ({ title, steps, explain })),
  },
};

const autrefois = quiz('ce1-q-temps-autrefois', 'La vie au fil des générations', 'book', 'Comparer des traces du passé', [
  ['Quelle année est la plus ancienne sur la frise ?', ['1950', '1975', '2025'], '1950 est l’année la plus à gauche sur cette frise.', frise],
  ['Sur la frise, quelle date est entre 1975 et 2025 ?', ['2000', '1950', '1975'], '2000 vient après 1975 et avant 2025.', frise],
  ['Tu veux connaître un souvenir vécu d’une rentrée dans l’école du village en 1965. Qui interroger en premier ?', ['Une ancienne élève qui y est entrée en septembre 1965', 'Un habitant qui a visité le bâtiment en 1965 pendant les vacances', 'Un élève qui y est entré pour la première fois en 1985'], 'L’ancienne élève peut raconter un souvenir de sa propre rentrée dans cette école en 1965.'],
  ['Quelle trace permet de voir à quoi ressemblait cette rue en 1960 ?', ['Une photo de la rue datée de 1960', 'Une photo de la même rue prise en 2025', 'Une photo d’une autre rue datée de 1960'], 'La photo doit montrer la bonne rue et dater de la bonne année.'],
  ['Sur une photo de 1955, une élève trempe sa plume dans l’encrier ; sur une photo récente, un élève utilise un stylo à bille. Quelle différence voit-on ?', ['Avec la plume, l’encre est prise dans un pot', 'Les deux élèves ont besoin d’un pot d’encre', 'Le stylo à bille doit aussi être trempé dans l’encrier'], 'L’encrier contient l’encre que les élèves prennent avec la plume. L’encre du stylo à bille est déjà dans le stylo.'],
  ['Quelles deux personnes du document transmettent des nouvelles écrites ?', ['Rose et Sami', 'Alice et Inès', 'Rose et Alice'], 'La lettre et le courriel sont des messages écrits. Les deux appels permettent de parler.', messages],
  ['Le tram arrive dans le quartier en 2005. Quel document peut le confirmer ?', ['Un journal local de 2005 qui raconte cette arrivée', 'Un plan actuel qui montre le tracé sans date', 'Un journal qui parle du tram d’un autre quartier'], 'Un journal de l’époque peut dater et raconter l’événement au bon endroit.'],
  ['Dans ces quatre exemples, qu’est-ce qui reste pareil ?', ['Le but : donner des nouvelles à sa famille', 'Le moyen : envoyer du papier', 'Le moyen : parler au téléphone'], 'Les quatre personnes ont le même but, mais chacune utilise un moyen différent.', messages],
  ['Deux légendes : « 1950, élèves et maîtresse devant la grille » ; « 2025, élèves et maître dans la cour ». Qu’est-ce que les légendes ne permettent pas de vérifier ?', ['Que les photos montrent la même école', 'Que les photos sont de deux dates différentes', 'Qu’un adulte accompagne chaque groupe'], 'Les légendes indiquent les dates, les groupes et leurs places, mais pas le nom de l’école.'],
  ['Où chercher l’année d’ouverture de la mairie ?', ['Sur une plaque datée ou dans les archives', 'Sur une carte des rues sans date', 'Dans les horaires actuels de la mairie'], 'Une plaque ou un document conservé peut indiquer la date.'],
  ['Il y avait un champ en 1970, puis des maisons en 2000. Qu’est-ce qui a changé ?', ['Le terrain sert maintenant à loger des gens', 'Le terrain sert toujours à faire pousser des plantes', 'Le terrain est redevenu une forêt'], 'Le terrain servait à cultiver. Plus tard, on y a construit des logements.'],
  ['Une école ouvre dans le village en 1965. Quel témoignage montre un changement dans le trajet des élèves ?', ['« Avant, je prenais le car vers l’autre village. Après, je suis allé à l’école à pied ici. »', '« Avant et après 1965, je prenais le même car pour aller au marché. »', '« Deux maîtresses avaient des cahiers bleus. »'], 'Le premier témoignage compare l’ancien trajet vers un autre village et le nouveau trajet dans le village.'],
  ['Le document donne un exemple par génération. Peut-on dire qu’en 2025 plus personne n’écrit de lettre ?', ['Non, le document montre seulement la façon choisie par Inès', 'Oui, car la lettre n’apparaît que près de 1950', 'Oui, car l’appel vidéo oblige à abandonner le courrier'], 'Un exemple montre un usage à une date. Il ne prouve pas que tous les autres usages ont disparu.', messages],
  ['Sur une photo sans date, on lit « Librairie des Tilleuls » au-dessus de la porte ouverte. Elle a ouvert en 1980. De quand peut dater la photo ?', ['De 1980 ou d’après', 'Forcément d’avant 1980', 'Forcément de 1980 pile'], 'L’enseigne et la porte ouverte donnent un indice : la librairie était déjà là.'],
  ['Un témoin se souvient d’avoir pris la ligne 2 du tram en 1990. Un journal date l’ouverture de cette même ligne de 1995. Que faire ?', ['Chercher une autre trace de l’ouverture de la ligne 2', 'Choisir 1990 parce que le témoin a pris un tram', 'Chercher la date d’ouverture d’une autre ligne'], 'Les deux dates se contredisent. Un ancien plan daté ou un autre journal peut aider à vérifier la ligne 2.'],
  ['Sur la frise, dans quel intervalle placer l’ouverture d’une médiathèque en 1988 ?', ['Entre 1975 et 2000', 'Entre 1950 et 1975', 'Entre 2000 et 2025'], '1988 vient après 1975 et avant 2000. L’ouverture se place entre ces deux repères.', frise],
]);

export default chapitre('ce1-q-temps', 'Le temps qui passe', 'Le temps', 'calendar', [reperes, ordre, autrefois]);
