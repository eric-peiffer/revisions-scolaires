// Histoire – Thème 1 : la longue histoire de l'humanité et des migrations (programme cycle 3, BO n°31 du 30/07/2020).
// Débuts de l'humanité, « révolution » néolithique, premiers États et premières écritures.
// Hand-written banks. Explanations are what Loupio says after an answer.
import { MAP_VIEWBOX, PROCHE_ORIENT_SVG } from './cartes-histoire.js';

const Q = (prompt, choices, explain) => ({ kind: 'mcq', prompt, choices, answer: 0, explain });

// ---------- 1. Les débuts de l'humanité ----------

const PREHISTOIRE_PAIRS = [
  { a: '🪨 Biface', b: 'Outil de pierre taillé sur deux faces', explain: 'Le <b>biface</b> est une pierre taillée sur ses deux faces pour couper, gratter, creuser.' },
  { a: '🦴 Paléolithique', b: 'Âge de la pierre taillée', explain: '« Paléo » = ancien, « lithos » = pierre : le <b>Paléolithique</b> est l\'âge de la pierre taillée.' },
  { a: '🌾 Néolithique', b: 'Âge de la pierre polie', explain: '« Néo » = nouveau : au <b>Néolithique</b>, on polit la pierre et on invente l\'agriculture.' },
  { a: '🐎 Art pariétal', b: 'Peintures sur les parois des grottes', explain: '« Paroi » se dit <i>paries</i> en latin : l\'<b>art pariétal</b> est peint ou gravé sur les parois des grottes.' },
  { a: '⛺ Nomade', b: 'Se déplace sans cesse', explain: 'Les chasseurs-cueilleurs sont <b>nomades</b> : ils suivent les animaux et les saisons.' },
  { a: '🏠 Sédentaire', b: 'Vit toujours au même endroit', explain: 'Avec l\'agriculture, les humains deviennent <b>sédentaires</b> : ils restent près de leurs champs.' },
  { a: '🦌 Chasseur-cueilleur', b: 'Vit de chasse, pêche et cueillette', explain: 'Au Paléolithique, les humains sont des <b>chasseurs-cueilleurs</b> : ils ne cultivent pas encore.' },
  { a: '🧑‍🔬 Archéologue', b: 'Fouille le sol pour étudier le passé', explain: 'L\'<b>archéologue</b> fouille et étudie les traces laissées par les humains (outils, os, foyers).' },
  { a: '🔥 Foyer', b: 'Traces d\'un feu entretenu', explain: 'Un <b>foyer</b> (cendres, pierres brûlées) prouve que les humains maîtrisaient le feu.' },
];

const PREHISTOIRE_QUIZ = [
  Q('Sur quel continent sont apparus les premiers humains ?', ['L\'Afrique', 'L\'Europe', 'L\'Asie', 'L\'Amérique'],
    'Les plus anciens fossiles d\'humains ont été trouvés en <b>Afrique</b>, surtout en Afrique de l\'Est.'),
  Q('La Préhistoire commence il y a plus de…', ['3 millions d\'années', '3 000 ans', '30 000 ans', '300 ans'],
    'Les premiers outils de pierre ont plus de <b>3 millions d\'années</b> : c\'est le début de la Préhistoire.'),
  Q('Qu\'est-ce qui marque la fin de la Préhistoire ?', ['L\'invention de l\'écriture', 'La découverte du feu', 'L\'invention de la roue', 'La naissance de Jésus'],
    'Quand l\'<b>écriture</b> apparaît (vers -3 500 en Mésopotamie), on entre dans l\'Histoire : on a enfin des textes.'),
  Q('Lucy, célèbre fossile trouvé en Éthiopie, a vécu il y a…', ['environ 3,2 millions d\'années', 'environ 3 200 ans', 'environ 32 000 ans', 'environ 320 ans'],
    '<b>Lucy</b> vivait en Afrique de l\'Est il y a environ <b>3,2 millions d\'années</b>. C\'est une australopithèque, une très lointaine cousine.'),
  Q('Où notre espèce, Homo sapiens, est-elle apparue ?', ['En Afrique', 'En France', 'En Australie', 'En Amérique'],
    '<b>Homo sapiens</b> est apparu en <b>Afrique</b> il y a environ 300 000 ans, puis il a peuplé toute la Terre.'),
  Q('Parmi ces régions, laquelle Homo sapiens a-t-il peuplée le plus tard ?', ['L\'Amérique', 'L\'Afrique', 'L\'Asie', 'L\'Europe'],
    'Homo sapiens est apparu en Afrique. Les populations ont atteint l’Asie et l’Europe avant de peupler l’<b>Amérique</b>.'),
  Q('Quel autre humain vivait en Europe avant l\'arrivée de Sapiens ?', ['L\'homme de Néandertal', 'Lucy', 'Le pharaon', 'Le scribe'],
    'L\'<b>homme de Néandertal</b> vivait en Europe. Il a côtoyé Sapiens puis a disparu il y a environ 40 000 ans.'),
  Q('Pourquoi la maîtrise du feu a-t-elle tout changé ?', ['Chaleur, cuisson, protection', 'Pour fondre le fer', 'Pour écrire', 'Pour cultiver le blé'],
    'Le <b>feu</b> (maîtrisé vers -400 000) chauffe, éclaire, éloigne les bêtes et permet de cuire la viande.'),
  Q('Comment vivaient les humains du Paléolithique ?', ['De chasse, pêche et cueillette', 'De l\'agriculture', 'Du commerce de la soie', 'Dans des villes'],
    'Au Paléolithique, les humains sont des <b>chasseurs-cueilleurs</b> nomades : ils ne cultivent pas encore la terre.'),
  Q('Quelle grotte ornée française est l\'une des plus anciennes (vers -36 000 ans) ?', ['La grotte Chauvet', 'La tour Eiffel', 'Le Parthénon', 'La pyramide de Khéops'],
    'La grotte <b>Chauvet</b> (Ardèche) a des peintures de lions, rhinocéros et chevaux vieilles d\'environ <b>36 000 ans</b>.'),
  Q('La grotte de Lascaux, en Dordogne, est célèbre pour…', ['ses peintures d\'animaux', 'ses pyramides', 'ses temples grecs', 'ses tablettes d\'argile'],
    'Les parois de <b>Lascaux</b> sont couvertes de chevaux, taureaux et cerfs peints il y a environ 20 000 ans : c\'est de l\'<b>art pariétal</b>.'),
  Q('Avec quoi les artistes de la Préhistoire peignaient-ils ?', ['Des pigments naturels (ocre, charbon)', 'De la peinture en tube', 'De l\'encre de Chine', 'Des feutres'],
    'Ils utilisaient des <b>pigments</b> : ocre (terre rouge ou jaune), charbon de bois, mélangés avec de l\'eau ou de la graisse.'),
  Q('Comment les humains ont-ils pu passer d\'Asie en Amérique ?', ['À pied, par une terre émergée (la Béringie)', 'En avion', 'En traversant l\'Atlantique en bateau à voile', 'Par un tunnel'],
    'Pendant la période glaciaire, la mer était plus basse : une terre émergée, la <b>Béringie</b>, reliait la Sibérie à l\'Alaska : on pouvait passer à pied.'),
  Q('Comment sait-on comment vivaient les humains de la Préhistoire ?', ['Grâce aux fouilles des archéologues', 'Grâce à leurs livres', 'Grâce à leurs lettres', 'Grâce à des films de l\'époque'],
    'Il n\'y a pas d\'écrits ! Ce sont les <b>archéologues</b> qui étudient les os, les outils, les foyers et les peintures.'),
];

// ---------- 2. La « révolution » néolithique ----------

const NEO_BINS = [
  { id: 'paleo', label: 'Paléolithique', icon: '🦌', desc: 'chasseurs-cueilleurs nomades' },
  { id: 'neo', label: 'Néolithique', icon: '🌾', desc: 'agriculteurs et éleveurs sédentaires' },
];

const NEO_ITEMS = [
  { label: 'Chasser le mammouth', icon: '🦣', bin: 'paleo', explain: 'Le <b>mammouth</b> vivait pendant la période glaciaire : les chasseurs du <b>Paléolithique</b> le chassaient.' },
  { label: 'Vivre uniquement de chasse, de pêche et de cueillette, sans agriculture', icon: '🫐', bin: 'paleo', explain: 'Sans champs ni troupeaux, on vit de ce que la nature offre : ce sont les chasseurs-cueilleurs du <b>Paléolithique</b>.' },
  { label: 'Vivre sous une tente de peaux', icon: '⛺', bin: 'paleo', explain: 'Les nomades du <b>Paléolithique</b> s\'abritent sous des tentes ou à l\'entrée des grottes.' },
  { label: 'Tailler un biface', icon: '🪨', bin: 'paleo', explain: 'Le <b>biface</b>, pierre taillée, est un outil du <b>Paléolithique</b> (âge de la pierre taillée).' },
  { label: 'Peindre la grotte de Lascaux', icon: '🐎', bin: 'paleo', explain: 'Lascaux date d\'environ 20 000 ans : c\'est l\'art des chasseurs du <b>Paléolithique</b>.' },
  { label: 'Suivre les troupeaux de rennes', icon: '🦌', bin: 'paleo', explain: 'Les <b>nomades</b> du Paléolithique se déplacent avec le gibier.' },
  { label: 'Faire un harpon en os', icon: '🎣', bin: 'paleo', explain: 'Harpons et aiguilles en os sont des inventions des chasseurs-pêcheurs du <b>Paléolithique</b>.' },
  { label: 'Semer du blé', icon: '🌾', bin: 'neo', explain: 'Cultiver des céréales, c\'est l\'<b>agriculture</b> : la grande nouveauté du <b>Néolithique</b>.' },
  { label: 'Élever des chèvres', icon: '🐐', bin: 'neo', explain: 'Les humains domestiquent chèvres, moutons, porcs et bœufs : c\'est l\'<b>élevage</b> du <b>Néolithique</b>.' },
  { label: 'Construire une maison au village', icon: '🛖', bin: 'neo', explain: 'Les agriculteurs restent près de leurs champs : ils deviennent <b>sédentaires</b> et bâtissent des villages.' },
  { label: 'Fabriquer un pot en terre cuite', icon: '🏺', bin: 'neo', explain: 'La <b>poterie</b> sert à conserver les récoltes : elle se développe au <b>Néolithique</b>.' },
  { label: 'Polir une hache en pierre', icon: '🪓', bin: 'neo', explain: 'Néolithique = âge de la <b>pierre polie</b> : les haches polies servent à défricher la forêt.' },
  { label: 'Tisser de la laine', icon: '🧶', bin: 'neo', explain: 'Grâce aux moutons élevés, on <b>tisse</b> des vêtements : une invention du <b>Néolithique</b>.' },
  { label: 'Dresser un menhir', icon: '🗿', bin: 'neo', explain: 'Menhirs et dolmens (Carnac, vers -4 500) sont des <b>mégalithes</b> élevés par les sociétés du <b>Néolithique</b>.' },
  { label: 'Stocker les grains dans un grenier', icon: '🫙', bin: 'neo', explain: 'Les agriculteurs du <b>Néolithique</b> conservent leurs <b>récoltes</b> pour l\'hiver.' },
  { label: 'Moudre le grain sur une meule', icon: '🫓', bin: 'neo', explain: 'La <b>meule</b> en pierre écrase les céréales cultivées : un outil d\'agriculteur du <b>Néolithique</b>.' },
];

const NEO_QUIZ = [
  Q('Vers quelle date commence le Néolithique au Proche-Orient ?', ['Vers -10 000', 'Vers -3 millions', 'Vers -500', 'Vers 1 500'],
    'Le Néolithique commence <b>vers -10 000</b> au Proche-Orient : les humains inventent l\'agriculture et l\'élevage.'),
  Q('Dans quelle région l\'agriculture est-elle apparue en premier ?', ['Le Croissant fertile', 'La Gaule', 'La Chine des Han', 'L\'Amérique'],
    'Le <b>Croissant fertile</b>, au Proche-Orient, a un sol riche et de l\'eau : on y cultive blé et orge dès -10 000.'),
  Q('Pourquoi parle-t-on de « révolution » néolithique ?', ['La façon de vivre change totalement', 'Il y a eu une guerre', 'Un roi a été renversé', 'On a inventé l\'écriture'],
    'En quelques milliers d\'années, les humains passent de la chasse à l\'<b>agriculture</b> : leur vie change complètement.'),
  Q('Que veut dire « sédentaire » ?', ['Qui vit toujours au même endroit', 'Qui se déplace sans cesse', 'Qui chasse le mammouth', 'Qui sait écrire'],
    'Un <b>sédentaire</b> reste au même endroit, près de ses champs et de ses greniers.'),
  Q('Que veut dire « domestiquer » un animal ?', ['Élever et sélectionner des animaux sur plusieurs générations', 'Le chasser', 'Le peindre', 'Le manger cru'],
    'La <b>domestication</b> transforme peu à peu des espèces animales élevées par les humains (chèvre, mouton, bœuf…).'),
  Q('Quelles céréales cultive-t-on d\'abord au Proche-Orient ?', ['Le blé et l\'orge', 'Le maïs', 'Le riz', 'La pomme de terre'],
    'Le <b>blé</b> et l\'<b>orge</b> poussaient à l\'état sauvage dans le Croissant fertile : on les a cultivés en premier.'),
  Q('Les débuts de l\'agriculture sur le territoire de la France actuelle datent d\'environ…', ['-6 000', '-30 000', '-500', '1 000'],
    'Venue du Proche-Orient par migrations et échanges, l\'agriculture atteint notre territoire vers <b>-6 000</b>.'),
  Q('Jéricho est l\'un des plus anciens…', ['villages d\'agriculteurs', 'temples grecs', 'ports romains', 'châteaux forts'],
    '<b>Jéricho</b>, au Proche-Orient, est l\'un des plus vieux villages d\'agriculteurs (vers -9 000), entouré d\'un mur.'),
  Q('Grâce aux récoltes conservées, la population…', ['augmente', 'disparaît', 'devient nomade', 'arrête de manger'],
    'Avec des réserves de nourriture, on souffre moins de la faim : la <b>population augmente</b> et les villages grandissent.'),
  Q('Qu\'est-ce qu\'un dolmen ?', ['Une grande table de pierre (tombe)', 'Un outil en os', 'Une peinture de grotte', 'Un pot en terre'],
    'Le <b>dolmen</b> est formé de grosses pierres dressées recouvertes d\'une dalle : c\'était souvent une tombe collective.'),
];

// ---------- 3. Premiers États, premières écritures ----------

const ORIENT_PLACES = [
  { name: 'Le Nil', x: 176, y: 236, explain: 'Le <b>Nil</b> traverse le désert du sud au nord : sa crue fertilise les champs d\'Égypte.' },
  { name: 'Le Tigre', x: 437, y: 74, explain: 'Le <b>Tigre</b> est le fleuve oriental de la Mésopotamie ; il rejoint l\'Euphrate avant le golfe.' },
  { name: 'L\'Euphrate', x: 400, y: 113, explain: 'L\'<b>Euphrate</b> est le fleuve occidental de la Mésopotamie ; Babylone et Uruk sont sur ses rives.' },
  { name: 'La mer Méditerranée', x: 110, y: 120, explain: 'La <b>Méditerranée</b> borde le nord de l\'Égypte : le Nil s\'y jette par son delta.' },
  { name: 'La mer Rouge', x: 285, y: 320, explain: 'La <b>mer Rouge</b> sépare l\'Égypte de l\'Arabie.' },
  { name: 'Le golfe Persique', x: 608, y: 265, explain: 'Le Tigre et l\'Euphrate se jettent dans le <b>golfe Persique</b>.' },
  { name: 'Uruk', x: 495, y: 174, explain: '<b>Uruk</b>, au sud de la Mésopotamie, est une des cités où l\'on a trouvé les plus anciennes tablettes écrites (vers -3 300).' },
  { name: 'Babylone', x: 466, y: 150, explain: '<b>Babylone</b>, au bord de l\'Euphrate, est la capitale du roi Hammurabi (vers -1 750).' },
  { name: 'Gizeh', x: 152, y: 204, explain: 'À <b>Gizeh</b>, près du Nil et du delta, se dressent les pyramides des pharaons Khéops, Khéphren et Mykérinos.' },
  { name: 'Thèbes', x: 198, y: 286, explain: '<b>Thèbes</b>, en Haute-Égypte au bord du Nil, est une grande ville de temples (Karnak, Louxor).' },
  { name: 'Jéricho', x: 261, y: 162, explain: '<b>Jéricho</b>, près du Jourdain, est un des plus anciens villages d\'agriculteurs du Croissant fertile.' },
  { name: 'Çatal Höyük', x: 202, y: 47, explain: '<b>Çatal Höyük</b>, en Anatolie, est un gros village néolithique (vers -7 000) aux maisons serrées.' },
];

const ECRITURE_DOCS = [
  {
    title: 'Le code de Hammurabi',
    source: 'Stèle de basalte gravée en écriture cunéiforme, Babylone, vers 1750 av. J.-C. (extraits adaptés). Musée du Louvre.',
    text: '« Les dieux m\'ont appelé, moi <b>Hammurabi</b>, roi pieux, pour faire régner la justice dans le pays, pour empêcher le fort d\'opprimer le faible. »<br>« Si un homme a crevé l\'œil d\'un homme libre, on lui crèvera l\'œil. »<br>« Si un homme vole un bœuf ou un mouton appartenant au dieu ou au palais, il rendra trente fois sa valeur. »',
    questions: [
      Q('Qui fait écrire ces lois ?', ['Le roi Hammurabi', 'Un pharaon', 'Un paysan', 'Un chasseur'],
        'C\'est <b>Hammurabi</b>, roi de Babylone en Mésopotamie, qui fait graver ces lois.'),
      Q('Selon Hammurabi, qui lui a donné le pouvoir ?', ['Les dieux', 'Le peuple', 'Les scribes', 'Les marchands'],
        'Il dit que <b>les dieux</b> l\'ont appelé : le roi mésopotamien tient son pouvoir des dieux.'),
      Q('Pourquoi le roi fait-il graver ses lois sur une stèle ?', ['Pour affirmer son autorité', 'Pour décorer un tombeau', 'Pour les cacher', 'Pour jouer'],
        'Gravées sur une <b>stèle</b>, les décisions du roi affirment son <b>autorité</b>. Les peines varient selon le statut social des personnes.'),
    ],
  },
  {
    title: 'L\'Égypte, un don du Nil',
    source: 'D\'après Hérodote, historien grec qui a visité l\'Égypte, Histoires, livre II, Ve siècle av. J.-C.',
    text: 'Hérodote présente les terres autour du Nil comme un <b>don du fleuve</b>. Dans l\'Égypte antique, chaque été, le Nil sort de son lit et inonde les champs. Quand l\'eau se retire, elle laisse un dépôt fertile appelé limon. Les paysans peuvent alors semer.',
    questions: [
      Q('Comment appelle-t-on la montée du Nil chaque été ?', ['La crue', 'La marée', 'La sécheresse', 'La tempête'],
        'Chaque été, le Nil déborde : c\'est la <b>crue</b>. Elle apporte l\'eau et le limon fertile.'),
      Q('Pourquoi parle-t-on d\'un don du Nil ?', ['Le Nil permet de cultiver ses rives malgré le désert environnant', 'Le Nil offre de l\'or', 'Le Nil est un dieu grec', 'Le Nil sépare deux pays'],
        'Autour, c\'est le désert : seule la vallée arrosée par le <b>Nil</b> permet de cultiver et de nourrir l\'Égypte.'),
      Q('De quel historien grec le document reprend-il une idée ?', ['Hérodote', 'Homère', 'Périclès', 'Hannibal'],
        'Le document est une reformulation inspirée des <b>Histoires</b> d\'Hérodote, un historien grec du Ve siècle av. J.-C.'),
    ],
  },
  {
    title: 'Deviens scribe !',
    source: 'D\'après un texte égyptien écrit sur papyrus pour les élèves scribes, vers 2000 av. J.-C. (adapté).',
    text: '« Deviens <b>scribe</b> ! Cela t\'évitera les travaux pénibles. Tu ne porteras ni la houe ni la pioche. Le scribe dirige le travail de tous. C\'est lui qui compte les récoltes et note les impôts dus au <b>pharaon</b>. Aime les livres comme ta mère ! »',
    questions: [
      Q('Quel est le métier du scribe ?', ['Il sait lire, écrire et compter', 'Il cultive les champs', 'Il construit les pyramides', 'Il pêche dans le Nil'],
        'Le <b>scribe</b> est l\'un des rares Égyptiens à savoir lire, écrire et compter.'),
      Q('Pour qui le scribe note-t-il les impôts ?', ['Pour le pharaon', 'Pour les paysans', 'Pour les Grecs', 'Pour lui-même'],
        'Le scribe travaille pour l\'État du <b>pharaon</b> : il compte les récoltes et les impôts.'),
      Q('D\'après le texte, être scribe, c\'est…', ['un métier respecté et moins pénible', 'un métier d\'esclave', 'un métier dangereux', 'un métier de soldat'],
        'Le texte veut donner envie : le scribe <b>commande</b> et ne fait pas de travaux pénibles.'),
    ],
  },
];

const ECRITURE_QUIZ = [
  Q('Vers quelle date l\'écriture apparaît-elle en Mésopotamie ?', ['Vers -3 500', 'Vers -10 000', 'Vers -500', 'Vers 1 000'],
    'Les plus anciennes tablettes écrites ont été trouvées en Mésopotamie : vers <b>-3 500 / -3 300</b>. C\'est le début de l\'Histoire.'),
  Q('Que veut dire « Mésopotamie » ?', ['Le pays entre les fleuves', 'Le pays des pyramides', 'Le pays de la soie', 'Le pays du froid'],
    '<b>Mésopotamie</b> veut dire « entre les fleuves » en grec : entre le Tigre et l\'Euphrate.'),
  Q('Comment s\'appelle l\'écriture de Mésopotamie ?', ['Le cunéiforme', 'Les hiéroglyphes', 'L\'alphabet latin', 'Le braille'],
    'Le <b>cunéiforme</b> est fait de petits clous (« cuneus » = clou) enfoncés dans l\'argile.'),
  Q('Sur quoi écrivait-on en Mésopotamie ?', ['Des tablettes d\'argile', 'Du papier', 'Des tablettes numériques', 'De la soie'],
    'On écrivait avec un roseau taillé (un calame) sur des <b>tablettes d\'argile</b> molle, puis séchée.'),
  Q('Comment s\'appelle l\'écriture des anciens Égyptiens ?', ['Les hiéroglyphes', 'Le cunéiforme', 'Les idéogrammes chinois', 'L\'alphabet grec'],
    'Les <b>hiéroglyphes</b> sont des petits dessins qui représentent des mots ou des sons.'),
  Q('Sur quel support les Égyptiens écrivaient-ils souvent ?', ['Le papyrus', 'L\'argile', 'Le plastique', 'Le parchemin de vache'],
    'Le <b>papyrus</b> est une plante du Nil : on en fait des feuilles pour écrire.'),
  Q('Comment s\'appelle le roi de l\'Égypte ancienne ?', ['Le pharaon', 'Le consul', 'L\'empereur de Chine', 'Le citoyen'],
    'Le <b>pharaon</b> gouverne l\'Égypte ; les Égyptiens le considèrent comme le fils des dieux.'),
  Q('À quoi servaient d\'abord les premières écritures ?', ['À compter les biens et les impôts', 'À écrire des romans', 'À envoyer des SMS', 'À faire des dessins d\'animaux'],
    'Les premières tablettes sont des <b>comptes</b> : sacs de grain, têtes de bétail, impôts dus au roi ou au temple.'),
  Q('Qu\'est-ce qu\'une cité-État en Mésopotamie ?', ['Une ville indépendante avec son roi', 'Une pyramide', 'Un village nomade', 'Un fleuve'],
    'Uruk, Ur, Babylone… chaque <b>cité-État</b> est une ville indépendante, avec son roi, ses dieux et ses terres.'),
  Q('À quoi servaient les pyramides de Gizeh ?', ['De tombeaux pour les pharaons', 'De greniers à blé', 'De maisons', 'D\'écoles de scribes'],
    'Les <b>pyramides</b> sont les tombeaux des pharaons, comme celle de Khéops (vers -2 500).'),
  Q('Qui a déchiffré les hiéroglyphes en 1822 ?', ['Champollion', 'Hammurabi', 'Périclès', 'Jules César'],
    'Le Français <b>Champollion</b> a déchiffré les hiéroglyphes grâce à la pierre de Rosette, gravée en trois écritures.'),
];

// ---------- 4. Repères : frise et ordre ----------

const H1_EVENTS = [
  { label: 'Peintures de la grotte de Lascaux', year: -18000, date: 'vers 18 000 av. J.-C.', explain: 'Les chasseurs du Paléolithique ont peint <b>Lascaux</b> il y a environ 20 000 ans.' },
  { label: 'Débuts de l\'agriculture au Proche-Orient', year: -10000, date: 'vers 10 000 av. J.-C.', explain: 'C\'est le début du <b>Néolithique</b>, dans le Croissant fertile.' },
  { label: 'Village de Jéricho', year: -9000, date: 'vers 9 000 av. J.-C.', explain: '<b>Jéricho</b> est l\'un des tout premiers villages d\'agriculteurs sédentaires.' },
  { label: 'Débuts de l\'agriculture sur le territoire de la France actuelle', year: -6000, date: 'vers 6 000 av. J.-C.', explain: 'L\'agriculture se diffuse depuis le Proche-Orient et atteint le territoire de la France actuelle vers <b>6 000 av. J.-C.</b>.' },
  { label: 'Alignements de menhirs de Carnac', year: -4500, date: 'vers 4 500 av. J.-C.', explain: 'Les mégalithes de <b>Carnac</b> (Bretagne) sont dressés par des agriculteurs du Néolithique.' },
  { label: 'Premières écritures en Mésopotamie', year: -3500, date: 'vers 3 500 av. J.-C.', explain: 'Les tablettes d\'Uruk marquent le <b>début de l\'Histoire</b>.' },
  { label: 'Pyramide de Khéops', year: -2500, date: 'vers 2 500 av. J.-C.', explain: 'La grande <b>pyramide</b> de Gizeh est le tombeau du pharaon Khéops.' },
  { label: 'Code de Hammurabi', year: -1750, date: 'vers 1 750 av. J.-C.', explain: 'Le roi de Babylone fait graver ses <b>lois</b> en cunéiforme sur une stèle.' },
  { label: 'Règne du pharaon Ramsès II', year: -1250, date: 'vers 1 250 av. J.-C.', explain: '<b>Ramsès II</b> est un des pharaons les plus célèbres ; il a régné plus de 60 ans.' },
];

const H1_SEQUENCES = [
  { title: 'Range du plus ancien au plus récent 🦴',
    steps: ['Lucy (–3,2 millions d\'années)', 'Maîtrise du feu (–400 000)', 'Apparition d\'Homo sapiens (–300 000)', 'Grotte Chauvet (–36 000)', 'Grotte de Lascaux (–18 000)'],
    explain: 'Les dates « avant J.-C. » : plus le nombre est <b>grand</b>, plus c\'est <b>ancien</b>.' },
  { title: 'Range ces repères approximatifs de peuplement du plus ancien au plus récent 🌍',
    steps: ['Homo sapiens en Afrique, il y a 300 000 ans', 'Des traces en Asie du Sud-Ouest, il y a 100 000 ans',
      'Des traces en Australie, il y a 60 000 ans', 'Des traces en Europe, il y a 45 000 ans', 'Des traces en Amérique, il y a 15 000 ans'],
    explain: 'Un repère à 60 000 ans est plus ancien qu’un repère à 45 000 ans. Cet ordre compare des traces ; ce n’est pas le trajet d’un même groupe passant par tous les continents.' },
  { title: 'Les grandes périodes, dans l\'ordre ⏳',
    steps: ['Paléolithique', 'Néolithique', 'Premières écritures', 'Antiquité grecque et romaine'],
    explain: 'L\'âge de la pierre taillée, puis de la pierre polie (agriculture), puis l\'<b>écriture</b> ouvre l\'Histoire.' },
  { title: 'Du chasseur au roi 👑 (dans l\'ordre)',
    steps: ['Des chasseurs-cueilleurs se sédentarisent', 'Agriculture et élevage', 'Développement des villages agricoles', 'Villes et cités-États'],
    explain: 'Des groupes se fixent, cultivent et élèvent ; les <b>villages</b> se multiplient puis certains deviennent des <b>villes</b> et des cités-États.' },
  { title: 'Fabriquer une tablette d\'argile 📜 (dans l\'ordre)',
    steps: ['Pétrir l\'argile', 'Aplatir une tablette', 'Écrire avec le calame', 'Faire sécher au soleil'],
    explain: 'On écrit dans l\'argile <b>molle</b> avec un roseau taillé, puis on la fait <b>sécher</b> pour qu\'elle dure.' },
  { title: 'Une année au bord du Nil 🌊 (dans l\'ordre)',
    steps: ['La crue inonde les champs', 'L\'eau se retire et laisse le limon', 'Les paysans sèment', 'La moisson et l\'impôt'],
    explain: 'Le calendrier égyptien suit le <b>Nil</b> : crue, semailles, récolte, puis les scribes comptent l\'<b>impôt</b>.' },
];

export default {
  id: 'hgemc-h1', subject: 'hgemc', title: "Histoire 1 – La longue histoire de l'humanité et des migrations", short: 'Hist. 1',
  lessons: [
    {
      id: '6e-h1-premiers-hommes', title: 'Les premiers humains', icon: 'leaf', engine: 'mix', topic: 'Les débuts de l\'humanité',
      params: {
        parts: [
          { engine: 'memory', params: { pairs: PREHISTOIRE_PAIRS, perGame: 5, prompt: 'Retrouve les paires : mot ↔ définition' } },
          { engine: 'quiz', params: { questions: PREHISTOIRE_QUIZ, count: 6 } },
        ],
      },
    },
    {
      id: '6e-h1-neolithique', title: 'La révolution néolithique', icon: 'leaf', engine: 'mix', topic: 'La révolution néolithique',
      params: {
        parts: [
          { engine: 'sort', params: { bins: NEO_BINS, items: NEO_ITEMS, perRound: 6, prompt: 'Paléolithique ou Néolithique ? Range chaque activité !' } },
          { engine: 'quiz', params: { questions: NEO_QUIZ, count: 5 } },
        ],
      },
    },
    {
      id: '6e-h1-ecriture', title: 'Premiers États, premières écritures', icon: 'file', engine: 'mix', topic: 'Premiers États, premières écritures',
      params: {
        parts: [
          { engine: 'map', params: { title: 'Le Croissant fertile et l\'Égypte', svg: PROCHE_ORIENT_SVG, viewBox: MAP_VIEWBOX, places: ORIENT_PLACES, count: 4, r: 11 } },
          { engine: 'doc', params: { docs: ECRITURE_DOCS, count: 1 } },
          { engine: 'quiz', params: { questions: ECRITURE_QUIZ, count: 4 } },
        ],
      },
    },
    {
      id: '6e-h1-reperes', title: 'Frise de la Préhistoire à l\'écriture', icon: 'clock', engine: 'mix', topic: 'Repères : de la Préhistoire à l\'écriture',
      params: {
        parts: [
          { engine: 'order', params: { sequences: H1_SEQUENCES, count: 2 } },
          { engine: 'frise', params: { from: -20000, to: 1000, step: 2000, events: H1_EVENTS, count: 4,
            prompt: 'Place l’événement sur la frise (de 20 000 av. J.-C. à 1000 apr. J.-C.).' } },
        ],
      },
    },
    {
      id: '6e-h1-boss', title: 'Défi du chapitre', icon: 'trophy', engine: 'mix', boss: true, topic: 'La longue histoire de l\'humanité (révision)',
      params: {
        parts: [
          { engine: 'sort', params: { bins: NEO_BINS, items: NEO_ITEMS, perRound: 4 } },
          { engine: 'frise', params: { from: -20000, to: 1000, step: 2000, events: H1_EVENTS, count: 3 } },
          { engine: 'quiz', params: { questions: [...PREHISTOIRE_QUIZ, ...NEO_QUIZ, ...ECRITURE_QUIZ], count: 6 } },
        ],
      },
    },
  ],
};
