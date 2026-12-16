import { chapitre, dessin, quiz } from './outils.js';

const calendrier = dessin('Calendrier de juin. Lundi 8, mardi 9, mercredi 10, jeudi 11, vendredi 12, samedi 13, dimanche 14.', `
  <rect x="10" y="12" width="250" height="96" rx="8" fill="#eaf4fb" stroke="#28617e" stroke-width="2"/>
  <path d="M10 55h250m0 23H10M46 55v53m35-53v53m36-53v53m36-53v53m36-53v53m35-53v53" stroke="#28617e"/>
  <g text-anchor="middle" fill="#22364d" font-family="sans-serif" font-size="12">
    <text x="135" y="40" font-size="20">Juin</text>
    <text y="71"><tspan x="28">Lu</tspan><tspan x="64">Ma</tspan><tspan x="99">Me</tspan><tspan x="135">Je</tspan><tspan x="171">Ve</tspan><tspan x="206">Sa</tspan><tspan x="242">Di</tspan></text>
    <text y="97"><tspan x="28">8</tspan><tspan x="64">9</tspan><tspan x="99">10</tspan><tspan x="135">11</tspan><tspan x="171">12</tspan><tspan x="206">13</tspan><tspan x="242">14</tspan></text>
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
  ['Quel jour vient après mardi ?', ['Mercredi', 'Lundi', 'Samedi'], 'Mercredi vient juste après mardi.'],
  ['Hier, c’était jeudi. Quel jour sommes-nous ?', ['Vendredi', 'Mercredi', 'Samedi'], 'Hier est le jour d’avant. Après jeudi vient vendredi.'],
  ['Quel jour est le 12 juin ?', ['Vendredi', 'Jeudi', 'Dimanche'], 'La case 12 est dans la colonne « Ve », comme vendredi.', calendrier],
  ['Quel est le numéro du mardi de ce calendrier ?', ['9', '8', '11'], 'Sous « Ma », comme mardi, on lit le nombre 9.', calendrier],
  ['Combien de jours forment une semaine ?', ['Sept', 'Cinq', 'Douze'], 'Du lundi au dimanche, il y a sept jours.'],
  ['Quel mois vient après avril ?', ['Mai', 'Mars', 'Juin'], 'Mars, avril, mai : mai vient juste après avril.'],
  ['Quel mois ouvre l’année du calendrier ?', ['Janvier', 'Septembre', 'Décembre'], 'L’année civile commence en janvier.'],
  ['Quel mois termine l’année du calendrier ?', ['Décembre', 'Novembre', 'Janvier'], 'Après décembre, une nouvelle année commence.'],
  ['Quelle saison vient après l’hiver ?', ['Le printemps', 'L’automne', 'L’été'], 'On passe de l’hiver au printemps, puis à l’été.'],
  ['En France métropolitaine, en quelle saison tombe généralement le mois de juillet ?', ['En été', 'En hiver', 'En automne'], 'Juillet se trouve au début de l’été.'],
  ['Le soleil se couche. À quel moment de la journée cela arrive-t-il ?', ['Le soir', 'Le matin', 'À midi'], 'Dans la journée, on voit le soleil se coucher le soir.'],
  ['Quel outil donne l’heure de la journée ?', ['Une horloge', 'Une balance', 'Un mètre'], 'Les aiguilles ou les chiffres d’une horloge donnent l’heure.'],
  ['Une histoire dure 5 minutes, une autre 20. Laquelle est la plus longue ?', ['Celle de 20 minutes', 'Celle de 5 minutes', 'Elles durent autant'], '20 minutes, c’est plus long que 5 minutes.'],
  ['Quelle durée convient le mieux pour une nuit de sommeil ?', ['Plusieurs heures', 'Quelques secondes', 'Plusieurs semaines'], 'Une nuit de sommeil dure bien plus que quelques secondes.'],
  ['Le film débute à 14 h et finit à 15 h. Combien de temps dure-t-il ?', ['Une heure', 'Quinze heures', 'Une minute'], 'De 14 h à 15 h, il s’est passé une heure.'],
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
      ['La matinée de Léo, dans l’ordre.', ['Léo se réveille', 'Léo prend son petit-déjeuner', 'Léo arrive à l’école'], 'Ce matin-là, Léo mange avant de partir à l’école.'],
      ['De trois heures de classe, place la plus tôt d’abord.', ['9 h', '10 h', '11 h'], 'À 9 h, il est plus tôt qu’à 10 h et 11 h.'],
      ['Trois jours à partir de lundi.', ['Lundi', 'Mardi', 'Mercredi'], 'Mardi se trouve entre lundi et mercredi.'],
      ['Trois mois à partir d’avril.', ['Avril', 'Mai', 'Juin'], 'Mai vient après avril et avant juin.'],
      ['Les saisons à partir de l’automne.', ['Automne', 'Hiver', 'Printemps', 'Été'], 'Après l’été, le cycle recommence avec l’automne.'],
      ['Sur la même place, range les changements du plus ancien au plus récent.', ['Marché devant la mairie en 1965', 'Parking devant la mairie en 1995', 'Parc devant la mairie en 2025'], 'L’usage de la place change : marché, parking, puis parc. La mairie est toujours là.'],
      ['Les trois événements du quartier, du premier au dernier.', ['École inaugurée en 1954', 'Parc ouvert en 1983', 'Tram arrivé en 2010'], 'Une date permet de placer chaque événement sur une frise.'],
      ['Les dates du carnet du plus ancien au plus récent.', ['Naissance de Mamie en 1963', 'Naissance de Papa en 1992', 'Naissance d’Inès en 2019'], '1963 vient avant 1992, qui vient avant 2019.'],
      ['La même rue en images : de la photo la plus ancienne à la plus récente.', ['Rue en 1958', 'Rue en 1988', 'Rue en 2018'], 'Dans ce cas, les photos sont prises à trente ans d’écart.'],
      ['Le même mercredi, du début à la fin de la journée.', ['Mercredi matin', 'Mercredi après-midi', 'Mercredi soir'], 'Le matin vient avant l’après-midi, puis arrive le soir.'],
      ['Dans la famille d’Inès, range les façons de donner des nouvelles de la plus ancienne à la plus récente.', ['Rose écrit une lettre en 1950', 'Alice appelle avec un téléphone fixe en 1975', 'Sami envoie un courriel en 2000', 'Inès fait un appel vidéo en 2025'], 'Le moyen change au fil des générations. Le but reste le même : donner des nouvelles.'],
      ['Place ces événements du plus ancien au plus récent.', ['1945 : premier vote des femmes en France', '1969 : premiers pas sur la Lune', '1998 : la France gagne la Coupe du monde de football', '2024 : Jeux olympiques à Paris'], 'Ces événements s’étalent sur plusieurs générations. Leurs dates aident à les ranger.'],
    ].map(([title, steps, explain]) => ({ title, steps, explain })),
  },
};

const autrefois = quiz('ce1-q-temps-autrefois', 'La vie au fil des générations', 'book', 'Comparer des traces du passé', [
  ['Quelle année est la plus ancienne sur la frise ?', ['1950', '1975', '2025'], '1950 est l’année la plus à gauche sur cette frise.', frise],
  ['Sur la frise, quelle date est entre 1975 et 2025 ?', ['2000', '1950', '1975'], '2000 vient après 1975 et avant 2025.', frise],
  ['Qui peut raconter sa propre rentrée à l’école en 1965 ?', ['Une personne qui est entrée à l’école en 1965', 'Une personne qui a commencé l’école en 1985', 'Une personne qui visitait la ville en 1965 sans aller à l’école'], 'Une personne qui a vécu cette rentrée peut en témoigner.'],
  ['Quelle trace permet de voir à quoi ressemblait cette rue en 1960 ?', ['Une photo de la rue datée de 1960', 'Une photo de la même rue prise en 2025', 'Une photo d’une autre rue datée de 1960'], 'La photo doit montrer la bonne rue et dater de la bonne année.'],
  ['Sur une photo de 1955, les élèves écrivent avec une plume. Aujourd’hui ils utilisent des stylos. Qu’a-t-on comparé ?', ['Des outils pour écrire', 'Des jeux de cour', 'Des moyens de transport'], 'Les deux outils servent à écrire. Leur forme et leur usage changent.'],
  ['Rose, Alice, Sami et Inès utilisent-ils tous le même moyen pour écrire ou parler ?', ['Non : leurs façons de donner des nouvelles changent', 'Oui : tous écrivent une lettre', 'Oui : tous passent un appel vidéo'], 'On lit quatre moyens différents : lettre, téléphone fixe, courriel et appel vidéo.', messages],
  ['Le tram arrive dans le quartier en 2005. Quel document peut le confirmer ?', ['Un journal local de 2005 qui raconte cette arrivée', 'Un plan actuel qui montre le tracé sans date', 'Un journal qui parle du tram d’un autre quartier'], 'Un journal de l’époque peut dater et raconter l’événement au bon endroit.'],
  ['Dans ces quatre exemples, qu’est-ce qui reste pareil ?', ['Le but : donner des nouvelles à sa famille', 'Le moyen : envoyer du papier', 'Le moyen : parler au téléphone'], 'Les quatre personnes ont le même but, mais chacune utilise un moyen différent.', messages],
  ['Deux légendes : « 1950, élèves et maîtresse devant la grille » ; « 2025, élèves et maître dans la cour ». Que montrent les deux photos ?', ['Un groupe d’élèves avec un adulte', 'Le même lieu devant la grille', 'Le même maître avec ses élèves'], 'Les deux légendes indiquent un groupe d’élèves avec la maîtresse ou le maître.'],
  ['Où chercher l’année d’ouverture de la mairie ?', ['Sur une plaque datée ou dans les archives', 'Sur une carte des rues sans date', 'Dans les horaires actuels de la mairie'], 'Une plaque ou un document conservé peut indiquer la date.'],
  ['Il y avait un champ en 1970, puis des maisons en 2000. Qu’est-ce qui a changé ?', ['Le terrain sert maintenant à loger des gens', 'Le terrain sert toujours à faire pousser des plantes', 'Le terrain est redevenu une forêt'], 'Le terrain servait à cultiver. Plus tard, on y a construit des logements.'],
  ['En 1960, le village n’avait pas d’école. Une école ouvre en 1965. Que permet l’ouverture ?', ['D’aller à l’école dans le village', 'De supprimer tous les trajets', 'De rallonger les années'], 'L’ouverture de l’école change la façon dont les enfants du village peuvent aller en classe.'],
  ['Quels moyens utilisent les deux plus jeunes générations du document ?', ['Un courriel et un appel vidéo', 'Une lettre et un appel sur un téléphone fixe', 'Une lettre et un courriel'], 'Sami envoie un courriel en 2000. Inès fait un appel vidéo en 2025.', messages],
  ['Sur une photo sans date, on lit « Librairie des Tilleuls » au-dessus de la porte ouverte. Elle a ouvert en 1980. De quand peut dater la photo ?', ['De 1980 ou d’après', 'Forcément d’avant 1980', 'Forcément de 1980 pile'], 'L’enseigne et la porte ouverte donnent un indice : la librairie était déjà là.'],
  ['Un témoin se souvient d’avoir pris la ligne 2 du tram en 1990. Un journal date l’ouverture de cette même ligne de 1995. Que faire ?', ['Chercher une autre trace de l’ouverture de la ligne 2', 'Choisir 1990 parce que le témoin a pris un tram', 'Chercher la date d’ouverture d’une autre ligne'], 'Les deux dates se contredisent. Un ancien plan daté ou un autre journal peut aider à vérifier la ligne 2.'],
  ['1945 : premier vote des femmes en France. 2024 : Jeux olympiques à Paris. Quel événement vient d’abord ?', ['Le premier vote des femmes en France', 'Les Jeux olympiques de Paris en 2024', 'Ils ont lieu la même année'], '1945 vient avant 2024. Il y a plusieurs générations entre les deux événements.'],
]);

export default chapitre('ce1-q-temps', 'Le temps qui passe', 'Le temps', 'calendar', [reperes, ordre, autrefois]);
