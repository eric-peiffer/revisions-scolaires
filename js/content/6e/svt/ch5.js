// SVT – Chapitre 5 : la planète Terre et l'environnement (système solaire, météo et climat, séismes et volcans,
// peuplement des milieux et impact des activités humaines). Hand-written question bank.

const Q = (prompt, choices, explain) => ({ kind: 'mcq', prompt, choices, answer: 0, explain });

// ---------- 1. La Terre dans le système solaire ----------

const SOLAR_SEQUENCES = [
  { title: '🪐 Les 8 planètes, de la plus proche du Soleil à la plus éloignée', steps: ['Mercure', 'Vénus', 'Terre', 'Mars', 'Jupiter', 'Saturne', 'Uranus', 'Neptune'],
    explain: "Moyen mnémotechnique : « <b>M</b>e <b>V</b>oici <b>T</b>oute <b>M</b>ouillée, <b>J</b>e <b>S</b>uis <b>U</b>n <b>N</b>uage »." },
  { title: '🪨 Les planètes rocheuses, de la plus proche du Soleil à la plus éloignée', steps: ['Mercure', 'Vénus', 'Terre', 'Mars'],
    explain: "Les 4 planètes les plus proches du Soleil sont <b>rocheuses</b> (telluriques)." },
  { title: '🌀 Les planètes géantes, de la plus proche du Soleil à la plus éloignée', steps: ['Jupiter', 'Saturne', 'Uranus', 'Neptune'],
    explain: "Jupiter et Saturne sont des <b>géantes gazeuses</b> ; Uranus et Neptune, des <b>géantes de glace</b>." },
  { title: '📏 Du plus petit au plus grand', steps: ['🌙 Lune', '🌍 Terre', '🪐 Jupiter', '☀️ Soleil'],
    explain: "Le diamètre de la Lune vaut un peu plus du quart de celui de la Terre. Le <b>Soleil</b>, une étoile, est environ 109 fois plus large que la Terre." },
  { title: '⏱️ De la durée la plus courte à la plus longue', steps: ['Rotation de la Terre sur elle-même (24 h)', 'Une semaine (7 jours)', 'Révolution de la Lune autour de la Terre (environ 27 jours)', 'Révolution de la Terre autour du Soleil (environ 365 jours)'],
    explain: "24 h → jour et nuit ; environ un mois → la Lune ; environ <b>365,25 jours</b> → une année." },
];

const SOLAR_QUIZ = [
  Q('Le Soleil est…', ['une étoile', 'une planète', 'un satellite', 'une comète'],
    "Le Soleil est une <b>étoile</b> : il produit sa propre lumière."),
  Q('La Lune est…', ['le satellite naturel de la Terre', 'une étoile', 'une planète', 'une partie du Soleil'],
    "La Lune tourne autour de la Terre : c'est son <b>satellite</b> naturel."),
  Q('La Lune brille parce que…', ['elle est éclairée par le Soleil', 'elle produit sa propre lumière', 'elle est en feu', 'elle reflète la lumière des villes'],
    "La Lune ne produit pas de lumière : elle <b>renvoie</b> celle du Soleil."),
  Q('Combien de temps met la Terre pour faire un tour sur elle-même ?', ['Environ 24 heures', 'Environ 365 jours', 'Environ 1 heure', 'Environ 1 mois'],
    "Ce mouvement s'appelle la <b>rotation</b> : il dure environ 24 heures."),
  Q('Qu\'est-ce qui provoque l\'alternance du jour et de la nuit ?', ['La rotation de la Terre sur elle-même', 'Le Soleil qui s\'éteint la nuit', 'La Lune qui cache le Soleil', 'La révolution de la Terre autour du Soleil'],
    "En tournant sur elle-même, la Terre présente tour à tour chaque face au Soleil : <b>jour</b> du côté éclairé, <b>nuit</b> de l'autre."),
  Q('Combien de temps met la Terre pour faire le tour du Soleil ?', ['Environ 365 jours et 6 heures', 'Environ 24 heures', 'Environ 30 jours', 'Environ 10 ans'],
    "La <b>révolution</b> de la Terre dure environ <b>365,25 jours</b> : c'est une année."),
  Q('Pourquoi ajoute-t-on un 29 février certaines années ?', ['Pour maintenir le calendrier au rythme des saisons', 'Pour avoir plus de vacances', 'Parce que la Lune va plus vite', 'Pour fêter les anniversaires'],
    "Une année astronomique dure un peu moins de 365 jours et 6 heures : on ajoute un jour <b>presque tous les quatre ans</b> pour garder le calendrier au rythme des saisons."),
  Q('Quelle est la place de la Terre dans le système solaire ?', ['3e planète à partir du Soleil', '1re planète', '5e planète', 'Dernière planète'],
    "Mercure, Vénus, puis la <b>Terre</b> : 3e planète."),
  Q('Combien de planètes compte le système solaire ?', ['8', '9', '7', '12'],
    "Il y a <b>8 planètes</b>. Pluton est une planète naine depuis 2006."),
  Q('Quelle est la plus grande planète du système solaire ?', ['Jupiter', 'La Terre', 'Mars', 'Mercure'],
    "<b>Jupiter</b> est une géante gazeuse : plus de 1 000 Terres pourraient y tenir."),
  Q('Pourquoi la Terre est-elle la seule planète connue à abriter la vie ?', ['Elle a de l\'eau liquide et une température adaptée', 'Elle est la plus grande', 'Elle est la plus proche du Soleil', 'Elle n\'a pas d\'atmosphère'],
    "Sa distance au Soleil permet l'<b>eau liquide</b> ; son atmosphère protège et garde une température douce."),
  Q('Le Soleil semble se lever…', ['du côté de l\'est', 'du côté de l\'ouest', 'au nord', 'au sud'],
    "La Terre tourne d'ouest en est : le Soleil semble se lever à l'<b>est</b> et se coucher à l'ouest."),
  Q('Quand il fait jour en France, il peut faire nuit…', ['de l\'autre côté de la Terre (en Australie, par exemple)', 'partout', 'nulle part', 'seulement sur la Lune'],
    "Seule la moitié de la Terre tournée vers le Soleil est éclairée : de l'autre côté, c'est la <b>nuit</b>."),
  Q('Autour de quoi tournent les planètes du système solaire ?', ['Autour du Soleil', 'Autour de la Terre', 'Autour de la Lune', 'Autour de Jupiter'],
    "Toutes les planètes tournent autour du <b>Soleil</b>, au centre du système solaire."),
  Q('En France métropolitaine, qu’observe-t-on en été par rapport à l’hiver ?', ['Le Soleil monte plus haut et les journées sont plus longues', 'Le Soleil reste plus bas et les journées sont plus courtes', 'Les journées durent toujours exactement 12 h', 'Le Soleil se lève toujours à la même heure'],
    "À cause de l'<b>inclinaison de l'axe de la Terre</b>, l'été dans l'hémisphère Nord correspond à un Soleil plus haut et à une durée du jour plus longue."),
  Q("Quand c'est l'été en France, quelle saison fait-il en Australie ?", ["L'hiver", "L'été", 'Le printemps', "L'automne"],
    "L'inclinaison de l'axe terrestre fait que les deux hémisphères ont des <b>saisons opposées</b>."),
  Q('Lequel de ces astres est le plus proche de la Terre ?', ['La Lune', 'Le Soleil', 'Mars', 'Jupiter'],
    "La <b>Lune</b> est à environ 384 000 km, alors que le Soleil est à environ 150 millions de km."),
];

// ---------- 2. Météo et climat ----------

const METEO_PAIRS = [
  { a: '🌡️ Thermomètre', b: 'Température de l\'air', explain: "Le <b>thermomètre</b> mesure la température, en degrés Celsius (°C)." },
  { a: '🌧️ Pluviomètre', b: 'Quantité de pluie tombée', explain: "Le <b>pluviomètre</b> mesure la hauteur de pluie, en millimètres (mm)." },
  { a: '🌀 Anémomètre', b: 'Vitesse du vent', explain: "Les coupelles de l'<b>anémomètre</b> tournent d'autant plus vite que le vent est fort (km/h)." },
  { a: '🧭 Girouette', b: 'Direction du vent', explain: "La <b>girouette</b> indique d'où vient le vent (nord, sud, est, ouest)." },
  { a: '⏲️ Baromètre', b: 'Pression de l\'air', explain: "Le <b>baromètre</b> mesure la pression atmosphérique (en hectopascals) : quand elle baisse, le mauvais temps arrive souvent." },
  { a: '💧 Hygromètre', b: 'Humidité de l\'air', explain: "Un <b>hygromètre</b> indique généralement l'humidité relative de l'air, en pourcentage." },
];

const MC_BINS = [
  { id: 'meteo', label: 'Météo', icon: '⛅', desc: 'le temps à un moment et un lieu donnés' },
  { id: 'climat', label: 'Climat', icon: '📊', desc: 'moyenne sur au moins 30 ans' },
];

const MC_ITEMS = [
  { label: 'Demain, il pleuvra à Lille.', bin: 'meteo', explain: "Un lieu, un jour précis : c'est la <b>météo</b>." },
  { label: 'Ce matin, il fait 3 °C à Strasbourg.', bin: 'meteo', explain: "Un moment et un lieu donnés : <b>météo</b>." },
  { label: 'Un orage éclate cet après-midi.', bin: 'meteo', explain: "Un événement ponctuel : <b>météo</b>." },
  { label: 'Ce week-end, vent fort en Bretagne.', bin: 'meteo', explain: "Prévision pour un lieu et un moment : <b>météo</b>." },
  { label: 'Il a neigé hier à Grenoble.', bin: 'meteo', explain: "Un jour, un lieu : <b>météo</b>." },
  { label: 'Hier, 12 mm de pluie à Brest.', bin: 'meteo', explain: "Une mesure d'un jour donné : <b>météo</b>." },
  { label: 'Il y a du brouillard ce matin sur l\'autoroute.', bin: 'meteo', explain: "Un moment donné : <b>météo</b>." },
  { label: 'À Nice, les étés sont en général chauds et secs.', bin: 'climat', explain: "« En général », sur de nombreuses années : <b>climat</b> (méditerranéen)." },
  { label: 'Le désert du Sahara reçoit très peu de pluie chaque année.', bin: 'climat', explain: "Une moyenne sur de longues années : <b>climat</b> désertique." },
  { label: 'En Bretagne, les hivers sont doux et humides.', bin: 'climat', explain: "Une tendance moyenne : <b>climat</b> océanique." },
  { label: 'Au pôle Nord, il fait froid toute l\'année.', bin: 'climat', explain: "Sur des dizaines d'années : <b>climat</b> polaire." },
  { label: 'La température moyenne de la Terre augmente depuis 150 ans.', bin: 'climat', explain: "Une évolution sur une longue période : c'est le <b>changement climatique</b>." },
  { label: 'En forêt amazonienne, il pleut beaucoup toute l\'année.', bin: 'climat', explain: "Une moyenne sur de nombreuses années : <b>climat</b> équatorial." },
  { label: 'Moyenne des températures de Paris de 1991 à 2020', bin: 'climat', explain: "Une moyenne sur 30 ans : <b>climat</b>." },
  { label: 'À la montagne, il fait plus froid en moyenne qu\'en plaine.', bin: 'climat', explain: "Une moyenne : <b>climat</b> montagnard." },
];

const MC_QUIZ = [
  Q('Quelle est la différence entre météo et climat ?', ['La météo : le temps un jour donné ; le climat : la moyenne sur au moins 30 ans', 'C\'est exactement la même chose', 'La météo dure 30 ans', 'Le climat change chaque heure'],
    "La <b>météo</b> décrit le temps à un moment et un lieu ; le <b>climat</b> est la moyenne sur au moins 30 ans."),
  Q('Un hiver très froid prouve-t-il que le climat ne se réchauffe pas ?', ['Non : une saison est de la météo, le climat se mesure sur des dizaines d\'années', 'Oui, forcément', 'Oui, si il neige', 'Non, car il n\'y a plus d\'hiver'],
    "Une seule saison, c'est de la <b>météo</b>. Pour le climat, on regarde les <b>moyennes</b> sur au moins 30 ans."),
  Q('Où place-t-on un thermomètre pour mesurer la température de l\'air ?', ['À l\'ombre, à l\'abri, à environ 1,5 m du sol', 'En plein soleil sur le sol', 'Dans l\'eau', 'Dans sa poche'],
    "Au soleil, le thermomètre chaufferait lui-même : on le met dans un <b>abri</b> à l'ombre."),
  Q('Quelle unité utilise-t-on pour la pluie tombée ?', ['Le millimètre (mm)', 'Le degré Celsius', 'Le kilomètre par heure', 'Le kilogramme'],
    "1 <b>mm</b> de pluie = 1 litre d'eau sur 1 m² de sol."),
  Q('Qui prévoit le temps qu\'il fera en France ?', ['Météo-France, grâce à des mesures et des calculs', 'Les astronomes uniquement', 'Personne, c\'est impossible', 'Les pompiers'],
    "<b>Météo-France</b> utilise des stations, des satellites, des ballons et des ordinateurs."),
  Q('Quel est le climat du sud-est de la France (Marseille, Nice) ?', ['Méditerranéen : étés chauds et secs', 'Polaire', 'Équatorial', 'Désertique'],
    "Le climat <b>méditerranéen</b> : étés chauds et secs, hivers doux."),
  Q('Une vigilance « rouge orages » signifie…', ['un danger important : il faut se protéger et suivre les consignes', 'qu\'il fera beau', 'une alerte pour les jardiniers seulement', 'qu\'il n\'y aura pas de vent'],
    "La <b>vigilance météo</b> (vert, jaune, orange, rouge) prévient des dangers. Rouge = danger très important."),
  Q('Les satellites météo servent à…', ['observer les nuages et suivre les tempêtes', 'faire pleuvoir', 'mesurer la Lune', 'chauffer l\'atmosphère'],
    "Depuis l'espace, les <b>satellites</b> photographient les nuages et aident à prévoir le temps."),
];

// ---------- 3. Séismes et volcans ----------

const SV_BINS = [
  { id: 'seisme', label: 'Séisme', icon: '🏚️' },
  { id: 'volcan', label: 'Volcan', icon: '🌋' },
];

const SV_ITEMS = [
  { label: 'Coulée de lave', bin: 'volcan', explain: "La <b>lave</b> est du magma sorti du volcan." },
  { label: 'Une ouverture au sommet laisse passer des gaz et des fragments de roche chaude', bin: 'volcan', explain: "Un cratère seul ne suffit pas à reconnaître une éruption. La sortie de gaz et de matière chaude par cette ouverture indique ici une activité volcanique." },
  { label: 'Un nuage de cendres s’élève au-dessus d’une ouverture où de la roche fondue remonte', bin: 'volcan', explain: "La présence de roche fondue distingue ici les projections volcaniques d’un nuage de cendres dû à un incendie." },
  { label: 'Magma', bin: 'volcan', explain: "Roche fondue en profondeur : le <b>magma</b> alimente les volcans." },
  { label: 'Bombes volcaniques', bin: 'volcan', explain: "Morceaux de lave projetés qui refroidissent en l'air : <b>volcan</b>." },
  { label: 'Nuée ardente', bin: 'volcan', explain: "Avalanche brûlante de gaz et de cendres d'un volcan <b>explosif</b>." },
  { label: 'Du magma remonte dans un conduit jusqu’à la surface', bin: 'volcan', explain: "Le conduit par lequel monte le magma est la <b>cheminée</b> volcanique." },
  { label: 'Sur la carte des secousses, point à la verticale de la rupture en profondeur', bin: 'seisme', explain: "Ce point en surface s’appelle l’<b>épicentre</b> du séisme." },
  { label: 'Foyer (en profondeur)', bin: 'seisme', explain: "Lieu, sous terre, où les roches cassent : le <b>foyer</b> du séisme." },
  { label: 'Secousse provoquée par un glissement soudain sur une faille', bin: 'seisme', explain: "Ce glissement fait vibrer le sol : c'est un <b>séisme</b>." },
  { label: 'Réplique après un tremblement de terre', bin: 'seisme', explain: "Une <b>réplique</b> est un autre séisme après la secousse principale." },
  { label: 'Magnitude', bin: 'seisme', explain: "La <b>magnitude</b> mesure l'énergie libérée par un séisme." },
  { label: 'Le sol a tremblé lorsque deux blocs de roche ont glissé brusquement le long d’une cassure', bin: 'seisme', explain: "La cassure est une <b>faille</b>. C’est le glissement brusque et les vibrations qui indiquent ici un séisme, pas la seule présence de la faille." },
  { label: 'Bâtiments parasismiques', bin: 'seisme', explain: "Ces bâtiments sont conçus pour mieux résister aux secousses et <b>réduire les dégâts</b>. Ils n'empêchent pas les séismes." },
  { label: 'Fumerolles (gaz chauds)', bin: 'volcan', explain: "Des gaz chauds s'échappent du sol volcanique : <b>volcan</b>." },
];

const SV_QUIZ = [
  Q('Que nous montrent les séismes et les volcans ?', ['Que l\'intérieur de la Terre est actif', 'Que la Terre est morte', 'Que la Lune attire le sol', 'Que le Soleil chauffe le sol'],
    "Séismes et volcans sont des <b>indices de l'activité interne</b> de la Terre."),
  Q('Qu\'est-ce qu\'un séisme ?', ['Des vibrations du sol dues à la cassure brutale de roches en profondeur', 'Une forte pluie', 'Une éruption de lave', 'Un vent violent'],
    "Les roches, sous tension, <b>cassent</b> brusquement : les vibrations se propagent jusqu'à la surface."),
  Q('Un volcan effusif produit surtout…', ['des coulées de lave fluide', 'de violentes explosions', 'des tornades', 'de la neige'],
    "Volcan <b>effusif</b> : lave fluide qui coule (ex. Piton de la Fournaise, à La Réunion)."),
  Q('Un volcan explosif produit surtout…', ['des explosions, des cendres et des nuées ardentes', 'des coulées de lave très fluide', 'des pluies d\'eau douce', 'rien'],
    "Volcan <b>explosif</b> : lave épaisse, gaz bloqués, explosions (ex. montagne Pelée, en Martinique)."),
  Q('Que faire pendant un séisme si on est en classe ?', ['S\'abriter sous une table solide, loin des fenêtres', 'Sortir en courant par l\'escalier', 'Prendre l\'ascenseur', 'Se mettre près des vitres'],
    "On se <b>protège la tête</b> sous un meuble solide et on attend la fin des secousses."),
  Q('Après un séisme, il faut…', ['sortir calmement et s\'éloigner des bâtiments', 'rentrer chercher ses affaires', 'prendre l\'ascenseur', 'rester sous un balcon'],
    "Des <b>répliques</b> peuvent avoir lieu : on s'éloigne des bâtiments et des fils électriques."),
  Q('Comment surveille-t-on un volcan ?', ['Avec des capteurs : sismomètres, mesures de gaz et de déformation du sol', 'On ne peut pas', 'En écoutant les oiseaux', 'Avec un thermomètre de cuisine'],
    "Les <b>observatoires volcanologiques</b> repèrent des signes d'agitation, sans pouvoir toujours prévoir l'éruption. Ils informent les autorités, qui décident si une évacuation est nécessaire."),
  Q('Peut-on prévoir le jour exact d\'un séisme ?', ['Non, mais on sait quelles régions sont à risque', 'Oui, toujours', 'Oui, grâce à la météo', 'Oui, grâce à la Lune'],
    "On ne sait pas prévoir la date. La <b>prévention</b> consiste à connaître les zones à risque et à construire parasismique."),
  Q('Quand existe-t-il un risque naturel ?', ['Quand un phénomène naturel peut atteindre des personnes ou des biens exposés', 'Dès qu’un phénomène naturel est possible, même sans aucun enjeu exposé', 'Seulement après une catastrophe', 'Seulement si le phénomène est prévisible'],
    "Un phénomène naturel possible est un <b>aléa</b>. Le <b>risque</b> dépend aussi des personnes et des biens exposés et de leur vulnérabilité."),
  Q('Un séisme sous la mer peut provoquer…', ['un tsunami (une très grande vague)', 'une tempête de neige', 'une éruption sur la Lune', 'un orage'],
    "Le fond de la mer bouge et soulève l'eau : un <b>tsunami</b> peut frapper les côtes."),
  Q('Où se forme le magma ?', ['En profondeur, à l\'intérieur de la Terre', 'Dans les nuages', 'Au fond des rivières', 'Dans le cratère seulement'],
    "Le <b>magma</b> est de la roche fondue qui se forme en profondeur et remonte par la cheminée."),
  Q('En France, quelle région a des volcans actifs ?', ['La Réunion et les Antilles', 'La Bretagne', 'L\'Île-de-France', 'La Normandie'],
    "Le Piton de la Fournaise (<b>La Réunion</b>) et la montagne Pelée (<b>Martinique</b>) sont actifs."),
];

// ---------- 4. Peuplement des milieux et impact humain ----------

const SEASON_QUIZ = [
  Q('Que fait la marmotte en hiver ?', ['Elle hiberne dans son terrier', 'Elle migre vers l\'Afrique', 'Elle perd ses feuilles', 'Elle pond des œufs'],
    "La marmotte <b>hiberne</b> : sa température baisse, elle vit au ralenti sur ses réserves de graisse."),
  Q('Pourquoi l\'hirondelle quitte-t-elle la France à l\'automne ?', ['Elle migre vers l\'Afrique où elle trouve des insectes', 'Elle a trop chaud', 'Elle hiberne', 'Elle est chassée'],
    "En hiver, les insectes volants dont elle se nourrit deviennent très rares en France : l'hirondelle <b>migre</b> vers l'Afrique."),
  Q('Pourquoi beaucoup d\'arbres perdent-ils leurs feuilles en automne ?', ['Pour limiter les pertes d\'eau et résister au froid', 'Parce qu\'ils meurent', 'Parce que les animaux les mangent', 'Pour faire des fruits'],
    "En perdant leurs feuilles, ils passent l'hiver en <b>vie ralentie</b> ; les bourgeons protègent les futures feuilles."),
  Q('Sous quelle forme passent l\'hiver beaucoup d\'insectes ?', ['Œufs, larves ou nymphes cachés à l\'abri', 'Ils migrent tous en avion', 'Ils grossissent', 'Ils deviennent des plantes'],
    "Beaucoup d'insectes passent l'hiver sous forme d'<b>œufs</b>, de <b>larves</b> ou de <b>nymphes</b>."),
  Q('Les plantes annuelles (comme le coquelicot) passent l\'hiver sous forme de…', ['graines', 'fleurs', 'fruits mûrs', 'feuilles vertes'],
    "La plante meurt, mais ses <b>graines</b> en vie ralentie germeront au printemps."),
  Q('Pourquoi le peuplement d\'une mare change-t-il au fil des saisons ?', ['Les conditions (température, lumière, nourriture) changent', 'Les animaux s\'ennuient', 'L\'eau devient salée', 'Il ne change jamais'],
    "Le <b>peuplement</b> d'un milieu varie avec les saisons : migrations, hibernation, vie ralentie."),
  Q('Lequel de ces gestes réduit vraiment la pollution ?', ['Trier ses déchets pour qu\'ils soient recyclés', 'Jeter ses piles à la poubelle normale', 'Laisser la lumière allumée', 'Brûler ses déchets dans le jardin'],
    "Le <b>tri</b> permet de recycler : moins de déchets et moins de matières premières prélevées."),
  Q('Pourquoi faut-il rapporter les piles usagées en magasin ?', ['Elles contiennent des métaux qui polluent le sol et l\'eau', 'Pour les recharger', 'Pour gagner de l\'argent', 'Elles sentent mauvais'],
    "Les <b>piles</b> contiennent des métaux toxiques : elles sont recyclées dans une filière spéciale."),
  Q('Prendre le vélo plutôt que la voiture pour un petit trajet permet de…', ['rejeter moins de gaz polluants et de dioxyde de carbone', 'consommer plus de pétrole', 'polluer davantage', 'abîmer la route'],
    "Le vélo ne brûle pas de carburant : moins de <b>pollution</b> et moins de gaz à effet de serre."),
  Q('Pourquoi éviter de laisser couler l\'eau en se brossant les dents ?', ['L\'eau douce est précieuse et sa potabilisation coûte de l\'énergie', 'L\'eau est infinie', 'Pour faire du bruit', 'Pour salir le lavabo'],
    "Fermer le robinet économise jusqu'à 10 L à chaque brossage : <b>préserver la ressource</b>."),
  Q('Que signifie « ressource non renouvelable » ?', ['Une ressource dont les stocks ne se reforment pas à l\'échelle humaine', 'Une ressource infinie', 'Une ressource qui repousse en un an', 'Une ressource vivante'],
    "Le pétrole a mis des millions d'années à se former : une fois utilisé, il ne se <b>renouvelle</b> pas à notre échelle."),
  Q('Les engrais en excès dans les champs peuvent…', ['polluer les rivières et faire proliférer les algues', 'purifier l\'eau', 'faire pleuvoir', 'n\'avoir aucun effet'],
    "Entraînés par la pluie, les <b>engrais</b> font proliférer les algues qui étouffent les rivières."),
];

const RES_BINS = [
  { id: 'renouv', label: 'Renouvelable', icon: '♻️', desc: 'se reforme rapidement' },
  { id: 'non', label: 'Non renouvelable', icon: '⛏️', desc: 'stock limité, ne se reforme pas à notre échelle' },
];

const RES_ITEMS = [
  { label: 'Pétrole', icon: '🛢️', bin: 'non', explain: "Formé en millions d'années : <b>non renouvelable</b>." },
  { label: 'Charbon', icon: '⚫', bin: 'non', explain: "Formé à partir de végétaux enfouis il y a des millions d'années : <b>non renouvelable</b>." },
  { label: 'Gaz naturel', icon: '🔥', bin: 'non', explain: "Comme le pétrole : <b>non renouvelable</b>." },
  { label: 'Minerai de fer', icon: '⛏️', bin: 'non', explain: "Les gisements de minerai s'épuisent : <b>non renouvelable</b> (d'où l'intérêt de recycler les métaux)." },
  { label: 'Uranium', icon: '☢️', bin: 'non', explain: "Extrait des mines, stock limité : <b>non renouvelable</b>." },
  { label: 'Sable des carrières', icon: '🏖️', bin: 'non', explain: "Il se forme beaucoup plus lentement qu'on ne l'utilise pour le béton : <b>non renouvelable</b> à notre échelle." },
  { label: 'Lumière du Soleil', icon: '☀️', bin: 'renouv', explain: "Elle arrive chaque jour : <b>renouvelable</b>." },
  { label: 'Vent', icon: '🌬️', bin: 'renouv', explain: "Le vent se renouvelle sans cesse : <b>renouvelable</b>." },
  { label: 'Bois d\'une forêt bien gérée', icon: '🌲', bin: 'renouv', explain: "Si on ne coupe pas plus de bois que la forêt n'en produit en grandissant, le bois est <b>renouvelable</b>." },
  { label: 'Eau des rivières', icon: '🏞️', bin: 'renouv', explain: "Renouvelée par la pluie (cycle de l'eau) : <b>renouvelable</b>, mais à ne pas gaspiller ni polluer." },
  { label: 'Coton cultivé', icon: '🌱', bin: 'renouv', explain: "On peut le recultiver chaque année : <b>renouvelable</b>." },
  { label: 'Poissons pêchés raisonnablement', icon: '🐟', bin: 'renouv', explain: "Si on laisse les poissons se reproduire, la ressource est <b>renouvelable</b>." },
];

const CLIMATE_DOCS = [
  {
    title: 'Une hausse mesurée sur la planète',
    source: 'GIEC, AR6, groupe I (2021), résumé A.1.2 et A.1.3. Les nombres sont les estimations centrales.',
    text: `<p>Écart de température moyenne mondiale par rapport à 1850–1900 :</p>
      <table class="ptable"><tr><th>Période</th><th>Écart moyen</th></tr>
      <tr><td>1850–1900 (référence)</td><td>0 °C</td></tr>
      <tr><td>2001–2020</td><td>+0,99 °C</td></tr>
      <tr><td>2011–2020</td><td>+1,09 °C</td></tr></table>`,
    questions: [
      Q('Quel résultat montre un réchauffement récent ?', ['La moyenne de 2011–2020 dépasse celle de 1850–1900 de 1,09 °C', 'Chaque jour est plus chaud que le précédent', 'La Terre avait une température de 0 °C au XIXe siècle'], 'Le zéro est un écart par rapport à une référence, pas la température de la Terre.'),
      Q('Quelle moyenne est la plus élevée dans le tableau ?', ['2011–2020', '2001–2020', '1850–1900'], 'Toutes ont la même référence ; +1,09 °C est le plus grand écart.'),
      Q('Une semaine froide contredit-elle le tableau ?', ['Non, une semaine locale ne décrit pas la moyenne mondiale de plusieurs années', 'Oui, il fait toujours chaud en période de réchauffement', 'Oui, car la météo se mesure toujours sur dix ans'], 'Un épisode météo et une tendance du climat ne s’observent pas à la même échelle.'),
      Q('Ce tableau de températures suffit-il à identifier la cause ?', ['Non, il faut aussi confronter les mesures à des explications testables', 'Oui, le signe + désigne les activités humaines', 'Oui, l’écart révèle directement la quantité de CO₂'], 'Ces données établissent la hausse. Pour identifier ses causes, il faut d’autres observations et comparaisons.'),
      Q('Pourquoi 2001–2020 et 2011–2020 ne sont-elles pas deux périodes indépendantes ?', ['Elles partagent les années 2011 à 2020', 'Elles n’ont aucune année en commun', 'L’une est mondiale et l’autre locale'], 'La deuxième période est comprise dans la première.'),
    ],
  },
  {
    title: 'D’où vient la hausse ?',
    source: 'GIEC, AR6, groupe I (2021), résumé A.1.3 et figure SPM.2.',
    text: `<p>De 1850–1900 à 2010–2019, la hausse observée est d’environ 1,1 °C. Le GIEC estime la contribution des activités humaines entre +0,8 et +1,3 °C (meilleure estimation : +1,07 °C), et celle des facteurs naturels entre −0,1 et +0,1 °C (Soleil, volcans).</p>
      <p>Les simulations qui prennent en compte les influences humaines et naturelles reproduisent la hausse mesurée. Celles qui ne prennent en compte que les influences naturelles restent proches de la température de référence.</p>
      <p>Les combustibles fossiles libèrent du CO₂. Les gaz à effet de serre, comme le CO₂ et le méthane, retiennent une partie de l’énergie que la Terre émet vers l’espace.</p>`,
    questions: [
      Q('Quels chiffres appuient le mieux une origine principalement humaine ?', ['Environ 1,1 °C observé et 1,07 °C estimé pour les activités humaines', '1,1 °C observé et +1,09 °C pour les volcans', '−0,1 °C à +0,1 °C pour les facteurs naturels, donc toute la hausse'], 'La contribution humaine estimée est proche de la hausse observée ; les facteurs naturels seuls ne l’expliquent pas.'),
      Q('Que libère la combustion du charbon ?', ['Du dioxyde de carbone (CO₂)', 'De la lumière uniquement', 'De l’air froid uniquement'], 'La combustion du charbon augmente la quantité de CO₂ dans l’air.'),
      Q('Pourquoi davantage de CO₂ peut-il réchauffer la surface ?', ['Il freine la perte d’énergie vers l’espace', 'Il rend le Soleil plus chaud', 'Il empêche le jour de finir'], 'L’augmentation des gaz à effet de serre renforce l’effet de serre.'),
      Q('Quel autre gaz à effet de serre le texte cite-t-il ?', ['Le méthane', 'Le dioxygène', 'Le diazote'], 'Le méthane participe lui aussi à l’effet de serre.'),
      Q('Si on ne considère que le Soleil et les volcans, que manque-t-il ?', ['Une explication de presque toute la hausse observée', 'Une explication de la succession du jour et de la nuit', 'La preuve que la hausse dépasse 10 °C'], 'Leur contribution est estimée entre −0,1 et +0,1 °C, bien moins que la hausse observée.'),
    ],
  },
  {
    title: 'Des milieux qui changent : que faire ?',
    source: 'Situations illustratives ; GIEC, AR6, synthèse (2023), sections A.2 et C.3.',
    text: '<p>Dans un cours d’eau qui se réchauffe, certains poissons d’eau froide survivent moins bien dans les tronçons les plus chauds. Ils peuvent trouver refuge en amont si l’eau y reste assez fraîche et si le passage est possible. En ville, des arbres peuvent rendre une cour plus supportable pendant les fortes chaleurs.</p>',
    questions: [
      Q('Que peut-il arriver au peuplement de la rivière ?', ['Des poissons d’eau froide peuvent disparaître de certains tronçons', 'Tous les poissons restent au même endroit quoi qu’il arrive', 'L’eau chaude fait revenir toutes les espèces absentes'], 'Le peuplement dépend des conditions de vie propres à chaque espèce.'),
      Q('Quel obstacle peut empêcher les poissons d’atteindre une zone fraîche ?', ['Un barrage qu’ils ne peuvent pas franchir', 'Une ombre sur la rive', 'Un thermomètre sur un pont'], 'Un refuge sert seulement si les individus peuvent l’atteindre.'),
      Q('Quel exemple est surtout une adaptation aux fortes chaleurs ?', ['Créer de l’ombre dans la cour', 'Remplacer un chauffage fossile par une source moins émettrice', 'Réduire les trajets motorisés'], 'S’adapter, c’est réduire les effets subis ici, en limitant l’exposition à la chaleur.'),
      Q('Quel exemple agit surtout sur les causes du réchauffement ?', ['Éviter des émissions de CO₂ en réduisant les trajets en voiture à essence', 'Ouvrir une salle fraîche pendant une canicule', 'Ombrager une cour'], 'Atténuer le réchauffement, c’est notamment réduire les émissions de gaz à effet de serre.'),
      Q('Quelle combinaison répond aux deux objectifs ?', ['Créer de l’ombre et réduire l’usage de combustibles fossiles', 'Créer de l’ombre et ouvrir une salle fraîche', 'Réduire les trajets motorisés et mieux isoler les bâtiments pour moins les chauffer'], 'On peut réduire à la fois les effets actuels (adaptation) et les émissions futures (atténuation).'),
    ],
  },
];

const CLIMATE_SYNTHESIS = [{
  title: 'Construis ton argumentation',
  source: 'GIEC, AR6, groupe I (2021), résumé A.1.2–A.1.3 et figure SPM.2.',
  text: `<p><b>Observation :</b> +1,09 °C en 2011–2020 par rapport à 1850–1900.</p>
    <p><b>Attribution du réchauffement en 2010–2019 :</b> contribution humaine estimée entre +0,8 et +1,3 °C ; contribution des facteurs naturels estimée entre −0,1 et +0,1 °C.</p>
    <p>Sur papier ou à l’oral, réponds à « Que sait-on du réchauffement récent et de sa cause ? » Vérifie trois points : une conclusion qui répond à la question, une mesure et une estimation chiffrées, puis une phrase qui explique pourquoi ces deux résultats soutiennent la conclusion. Explique le rôle des gaz à effet de serre. Donne ensuite un effet sur un milieu, une adaptation et une atténuation.</p>`,
  questions: [
    Q('Quel lien entre les résultats doit figurer dans ton argumentation ?', ['La hausse est mesurée et les facteurs naturels seuls ne permettent pas de l’expliquer', 'La hausse dépend d’une seule journée chaude', 'La contribution naturelle estimée est plus grande que la hausse mesurée'], 'Distingue bien ce que les mesures montrent et ce que la comparaison des simulations permet d’expliquer.'),
  ],
}];

export default {
  id: 'svt-ch5',
  subject: 'svt',
  title: 'Chapitre 5 – La Terre, une planète peuplée par des êtres vivants',
  short: 'Ch. 5',
  detail: 'À l’oral ou sur papier : défends l’idée que le réchauffement récent est principalement dû aux activités humaines. Cite un chiffre pour établir la hausse, un chiffre pour expliquer sa cause, puis donne un effet sur un milieu et propose une adaptation et une atténuation.',
  lessons: [
    {
      id: 'svt5-systeme', title: 'La Terre dans le système solaire', icon: 'globe', engine: 'mix', topic: 'La Terre dans le système solaire',
      params: {
        parts: [
          { engine: 'order', params: { sequences: SOLAR_SEQUENCES, count: 2 } },
          { engine: 'quiz', params: { questions: SOLAR_QUIZ, count: 5 } },
        ],
      },
    },
    {
      id: 'svt5-meteo', title: 'Rappel du cours moyen – Météo et climat', icon: 'globe', engine: 'mix', topic: 'Météorologie et climat', exam: false,
      params: {
        parts: [
          { engine: 'memory', params: { pairs: METEO_PAIRS.map((p) => ({ ...p, aText: p.a, bText: p.b })), perGame: 5, prompt: 'Associe chaque instrument à ce qu\'il mesure !' } },
          { engine: 'sort', params: { bins: MC_BINS, items: MC_ITEMS, perRound: 6, prompt: 'Cette phrase parle de météo ou de climat ?' } },
          { engine: 'quiz', params: { questions: MC_QUIZ, count: 3 } },
        ],
      },
    },
    {
      id: 'svt5-seismes', title: 'Rappel et enrichissement – Séismes et volcans', icon: 'flame', engine: 'mix', topic: 'Séismes, volcans et risques', exam: false,
      params: {
        parts: [
          { engine: 'sort', params: { bins: SV_BINS, items: SV_ITEMS, perRound: 6, prompt: 'Ce mot concerne un séisme ou un volcan ?' } },
          { engine: 'quiz', params: { questions: SV_QUIZ, count: 5 } },
        ],
      },
    },
    {
      id: 'svt5-milieux', title: 'Les milieux et les activités humaines', icon: 'leaf', engine: 'mix', topic: 'Peuplement des milieux et impact humain',
      params: {
        parts: [
          { engine: 'quiz', params: { questions: SEASON_QUIZ, count: 5 } },
          { engine: 'sort', params: { bins: RES_BINS, items: RES_ITEMS, perRound: 6, prompt: 'Ressource renouvelable ou non renouvelable ?' } },
        ],
      },
    },
    {
      id: 'svt5-climat', title: 'Argumenter sur le réchauffement récent', icon: 'chart', engine: 'mix', topic: 'Réchauffement climatique récent',
      params: { parts: [
        { engine: 'doc', params: { docs: CLIMATE_DOCS, count: 3 } },
        { engine: 'doc', params: { docs: CLIMATE_SYNTHESIS, count: 1 } },
      ] },
    },
    {
      id: 'svt5-boss', title: 'Défi du chapitre', icon: 'trophy', engine: 'mix', topic: 'La planète Terre et l\'environnement (révision)', boss: true,
      params: {
        parts: [
          { engine: 'order', params: { sequences: SOLAR_SEQUENCES.slice(1), count: 1 } },
          { engine: 'doc', params: { docs: CLIMATE_DOCS, count: 1 } },
          { engine: 'quiz', params: { questions: [...SOLAR_QUIZ, ...SEASON_QUIZ], count: 4 } },
        ],
      },
    },
  ],
};
