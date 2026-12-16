// Sciences et technologie – Réinvestissement : numérique et programmation d’objets.

const Q = (prompt, choices, explain) => ({ kind: 'mcq', prompt, choices, answer: 0, explain });

const PERIPHERALS = {
  prompt: 'Dans chaque situation, classe l’appareil selon son rôle pour l’ordinateur.',
  bins: [
    { id: 'input', label: 'Entrée', desc: 'Envoie une information à l’ordinateur', icon: '⬅️' },
    { id: 'output', label: 'Sortie', desc: 'Restitue une information venant de l’ordinateur', icon: '➡️' },
    { id: 'storage', label: 'Stockage', desc: 'Garde des fichiers pour les retrouver', icon: '💾' },
  ],
  items: [
    { label: 'Clavier : saisie du titre d’un exposé', bin: 'input', explain: 'Le clavier envoie les caractères saisis à l’ordinateur.' },
    { label: 'Souris : clic sur l’icône d’un fichier', bin: 'input', explain: 'La souris transmet le déplacement et le clic à l’ordinateur.' },
    { label: 'Micro : enregistrement d’un commentaire', bin: 'input', explain: 'Le microphone capte ta voix et transmet l’information sonore à l’ordinateur.' },
    { label: 'Webcam : capture de l’image du présentateur', bin: 'input', explain: 'La caméra fournit des images à l’ordinateur, qui peut ensuite les transmettre.' },
    { label: 'Scanner : numérisation d’un dessin sur papier', bin: 'input', explain: 'Le scanner transforme le dessin en données que l’ordinateur peut utiliser comme image.' },
    { label: 'Écran : affichage de la diapositive suivante', bin: 'output', explain: 'L’ordinateur envoie l’image à afficher ; l’écran permet à l’utilisateur de la voir.' },
    { label: 'Imprimante : impression d’une affiche', bin: 'output', explain: 'L’imprimante reçoit les données de l’ordinateur et restitue le document sur papier.' },
    { label: 'Casque : écoute d’un fichier audio', bin: 'output', explain: 'Le casque reçoit le signal de l’ordinateur et le transforme en son.' },
    { label: 'Vidéoprojecteur : projection d’une vidéo sur le mur', bin: 'output', explain: 'L’appareil restitue sur le mur les images qu’il reçoit de l’ordinateur.' },
    { label: 'Plage braille : affichage de lettres par des points en relief', bin: 'output', explain: 'La plage braille restitue le texte envoyé par l’ordinateur : on le lit en touchant les points.' },
    { label: 'Clé USB : sauvegarde d’un dossier de photos', bin: 'storage', explain: 'Enregistrées sur la clé, les photos restent disponibles après avoir éteint l’ordinateur.' },
    { label: 'Disque externe : conservation d’une copie des documents', bin: 'storage', explain: 'Le disque externe garde une copie qu’on peut relire plus tard.' },
    { label: 'Carte mémoire : conservation de vidéos pour le montage', bin: 'storage', explain: 'La carte garde les fichiers vidéo que le monteur utilisera.' },
    { label: 'Pavé tactile : déplacement du pointeur avec un doigt', bin: 'input', explain: 'Le pavé tactile transmet le mouvement du doigt à l’ordinateur.' },
    { label: 'Enceinte : diffusion d’une alerte sonore', bin: 'output', explain: 'L’enceinte produit le son que l’ordinateur lui demande de diffuser.' },
  ],
};

const COMPUTER_SYSTEMS = [
  {
    title: 'Une lampe qui réagit à l’obscurité',
    text: 'Une lampe de jardin mesure la luminosité avec un capteur. Sa carte programmable compare la valeur reçue à un seuil. Elle commande une LED : allumée si la mesure est inférieure à 30, éteinte sinon.',
    questions: [
      Q('Quel composant fournit l’information sur la lumière ambiante ?', ['Le capteur de luminosité', 'La LED', 'La carte qui compare la mesure au seuil'],
        'Le capteur mesure ; la carte utilise la mesure ; la LED produit la lumière.'),
      Q('Que commande la carte pour une mesure de 30 ?', ['Éteindre la LED', 'Allumer la LED', 'Garder l’état précédent de la LED'],
        'La mesure doit être <b>strictement</b> inférieure à 30 pour allumer la LED. À 30, on exécute « sinon ».'),
      Q('Avec quelle modification la lampe s’allumerait-elle aussi pour une mesure de 35 ?', ['Allumer si la mesure est inférieure à 40', 'Allumer si la mesure est inférieure à 20', 'Allumer si la mesure vaut exactement 30'],
        '35 est inférieur à 40. Relever le seuil change les valeurs pour lesquelles la condition est vraie.'),
    ],
  },
  {
    title: 'Un distributeur de savon sans contact',
    text: 'Un capteur détecte une main devant le distributeur. La carte exécute le programme suivant : attendre une main, actionner la pompe pendant 1 seconde, attendre le retrait de la main, puis recommencer.',
    questions: [
      Q('Quelle pièce agit sur le savon ?', ['La pompe', 'Le capteur', 'La carte qui exécute le programme'],
        'La pompe met le savon en mouvement : c’est un <b>actionneur</b>. Le capteur fournit une information.'),
      Q('Pourquoi attendre que la main soit retirée ?', ['Pour éviter plusieurs doses de suite si la main reste en place', 'Pour que la pompe continue à tourner après la première seconde', 'Pour détecter si le réservoir est plein'],
        'Le retrait de la main est nécessaire avant une nouvelle détection. La pompe ne redémarre donc pas tant que la main reste là.'),
      Q('Quelle trace correspond à une utilisation normale ?', ['Main détectée → pompe active 1 s → pompe arrêtée, main retirée', 'Pompe active 1 s → main détectée → attente du retrait', 'Main détectée → attente du retrait → pompe active 1 s'],
        'Le programme déclenche la pompe dès qu’il détecte la main et attend le retrait après la dose.'),
    ],
  },
  {
    title: 'Le plan évolue sur l’espace de travail du collège',
    text: 'Mila enregistre une copie locale du plan sur le poste A. Elle place aussi le plan dans un espace partagé du collège accessible en se connectant. Sur le poste B, les membres du groupe peuvent ouvrir le fichier partagé et enregistrer leurs modifications.',
    questions: [
      Q('Quel fichier le groupe doit-il ouvrir sur le poste B pour travailler sur le plan en commun ?', ['Celui de l’espace partagé', 'Celui conservé uniquement sur le poste A', 'Une copie vierge sans les modifications du groupe'],
        'L’espace partagé est accessible depuis les deux postes avec les autorisations du groupe.'),
      Q('Que faut-il pour accéder au fichier partagé décrit, depuis le poste B ?', ['Une connexion à l’espace du collège et un accès autorisé', 'Un écran du même modèle que sur le poste A', 'Un dossier local qui porte le même nom que l’espace partagé'],
        'La connexion permet d’échanger les données ; les droits d’accès autorisent l’ouverture ou la modification.'),
      Q('Que risque Mila si elle modifie seulement sa copie locale ?', ['Le groupe peut continuer à voir une ancienne version dans l’espace partagé', 'Le fichier partagé est mis à jour automatiquement dans toutes les situations', 'Son poste ne peut plus afficher le plan local'],
        'Sans synchronisation ou dépôt de la nouvelle version, la copie locale et le fichier partagé restent deux fichiers différents.'),
    ],
  },
  {
    title: 'Une maquette de serre arrosée automatiquement',
    text: 'En mode automatique, une carte lit un capteur d’humidité toutes les minutes. Si la terre est sèche, elle démarre une petite pompe pendant 2 secondes. En mode manuel, le jardinier doit utiliser un bouton pour démarrer la pompe.',
    questions: [
      Q('Quelle différence décrit les deux modes ?', ['En mode automatique, la mesure peut déclencher l’arrosage sans appui sur le bouton', 'En mode manuel, la terre sèche déclenche à elle seule l’arrosage', 'En mode automatique, la pompe démarre chaque minute même si la terre est humide'],
        'Le programme décide à partir du capteur en mode automatique. En mode manuel, c’est le jardinier qui donne l’ordre.'),
      Q('Comment vérifier que le programme laisse la pompe éteinte quand la terre est suffisamment humide ?', ['Mettre le capteur en terre humide et observer la pompe au moment d’une mesure', 'Débrancher le capteur et regarder seulement le niveau du réservoir', 'Utiliser le bouton du mode manuel et observer si la pompe démarre'],
        'Le test doit réellement faire lire au programme une situation de terre humide, sans commander la pompe à la main.'),
      Q('Pourquoi recommencer la mesure plusieurs fois au lieu de mesurer seulement au démarrage ?', ['Parce que l’humidité de la terre peut changer au cours du temps', 'Parce qu’un capteur ne peut transmettre une information qu’une seule fois', 'Parce que la pompe doit fonctionner à chaque mesure'],
        'Une répétition permet de réagir si la terre sèche plus tard, sans relancer le programme.'),
    ],
  },
  {
    title: 'Des messages pour suivre la température',
    text: 'Une station météo scolaire mesure la température et envoie ses relevés par Wi-Fi à l’ordinateur de la classe. L’ordinateur enregistre une ligne par mesure reçue. On suppose que la station n’a pas de mémoire pour garder les messages perdus.',
    questions: [
      Q('Quel est le rôle du réseau Wi-Fi dans cette situation ?', ['Transporter les données de la station vers l’ordinateur', 'Mesurer la température à la place du capteur', 'Garder le tableau des données sans ordinateur'],
        'Le Wi-Fi est un moyen de communication entre appareils ; la mesure est faite par le capteur.'),
      Q('Lors d’une coupure du réseau, que manque-t-il dans le tableau ?', ['Les mesures qui n’ont pas pu arriver à l’ordinateur', 'Toutes les mesures enregistrées avant la coupure', 'Seulement le nom de la station, mais aucune mesure'],
        'L’ordinateur enregistre les données reçues. La station de l’exercice ne garde pas les messages perdus pour les renvoyer.'),
      Q('Quel ajout limiterait ce problème lors d’une prochaine coupure ?', ['Garder les mesures en mémoire sur la station et les envoyer après le retour du réseau', 'Régler l’ordinateur pour qu’il affiche le tableau dans une autre couleur', 'Effacer les anciennes lignes avant d’envoyer les nouvelles mesures'],
        'Stocker temporairement les données permet de les transmettre plus tard au lieu de les perdre.'),
    ],
  },
];

const PROGRAMS = [
  Q('On veut que la maquette d’un ventilateur démarre quand on appuie sur le bouton A. Quel bloc doit lancer les instructions ?', ['« Quand le bouton A est pressé »', '« Attendre 2 secondes »', '« Répéter 4 fois »'],
    'L’appui est l’<b>événement</b> attendu pour lancer les instructions. Attendre et répéter ne reconnaissent pas un appui.'),
  Q('Un voyant doit s’allumer 2 secondes après l’appui, puis rester allumé. Dans quel ordre écrire les blocs après « bouton pressé » ?', ['Attendre 2 s → allumer', 'Allumer → attendre 2 s', 'Allumer → attendre 2 s → éteindre'],
    'Pour allumer avec un retard, on place l’attente avant l’allumage.'),
  Q('Au démarrage, une lampe est éteinte. Pour produire exactement trois éclairs, que met-on dans la boucle « répéter 3 fois » ?', ['Allumer → attendre → éteindre → attendre', 'Allumer → attendre', 'Attendre → éteindre → attendre'],
    'Un éclair demande d’allumer puis d’éteindre. La pause éteinte sépare les éclairs.'),
  Q('Deux blocs font « afficher PRÊT → effacer l’écran ». Le mot disparaît aussitôt. Où placer « attendre 2 secondes » ?', ['Entre l’affichage et l’effacement', 'Avant l’affichage', 'Après l’effacement'],
    'L’attente doit avoir lieu pendant que le mot est visible.'),
  Q('Quand la porte d’une maquette de réfrigérateur s’ouvre, un contact envoie l’information « porte ouverte » à la carte. Quel bloc peut choisir d’allumer ou d’éteindre la lampe selon cet état ?', ['« Si… alors… sinon… »', '« Répéter 5 fois »', '« Attendre 2 secondes »'],
    'Une <b>condition</b> permet à la carte de commander l’allumage à partir de l’information du contact.'),
  Q('Un volet de maquette doit se fermer seulement si le détecteur indique de la pluie. Les blocs actuels disent « si pluie : ne rien faire ; sinon : fermer ». Que corriger ?', ['Mettre « fermer » dans le cas où il pleut', 'Mettre « fermer » dans les deux cas', 'Remplacer la condition par une attente de même durée'],
    'Le cas « sinon » correspond à l’absence de pluie. C’est dans le cas « si pluie » que le volet doit se fermer.'),
  Q('Un voyant doit rester rouge pendant que la boîte est ouverte, puis passer au vert dès qu’elle est refermée. Pourquoi relire le capteur régulièrement ?', ['Pour repérer une fermeture après le démarrage du programme', 'Pour conserver toujours la première mesure en mémoire', 'Pour éviter d’utiliser une condition'],
    'Si la carte lit le capteur une seule fois, elle peut garder la couleur liée à l’état du départ.'),
  Q('Une maquette doit sonner si la température dépasse 28 °C. Quels essais vérifient les deux côtés du seuil et la valeur exacte du seuil ?', ['27 °C, 28 °C, 29 °C', '29 °C, 30 °C, 31 °C', '26 °C, 27 °C, 28 °C'],
    '27 est sous le seuil, 28 est au seuil, 29 est au-dessus. Avec « dépasse », seule la dernière de ces valeurs doit déclencher le son.'),
  Q('Deux boutons commandent deux lampes : A allume la verte, B la rouge. La lampe rouge s’allume avec A. Quel bloc vérifier d’abord ?', ['L’action associée à « quand A est pressé »', 'Le temps d’attente après le démarrage du programme', 'La consigne qui s’exécute uniquement quand B est pressé'],
    'Commence par le scénario où l’erreur se produit : que fait le programme en réponse à A ?'),
  Q('Un minuteur affiche 5 puis retire une seconde à chaque tour d’une boucle, jusqu’à 0. Quelle valeur change à chaque tour ?', ['Le nombre de secondes restantes', 'Le temps fixe d’une pause entre deux affichages', 'Le nombre de touches du clavier'],
    'La carte garde le nombre de secondes restantes dans une <b>variable</b> et lui retire 1 à chaque tour.'),
  Q('Une pompe doit tourner 2 secondes puis s’arrêter. Les blocs « démarrer → attendre 2 s » la laissent tourner. Que manque-t-il ?', ['« Arrêter la pompe » après l’attente', 'Une deuxième instruction « démarrer » après l’attente', '« Arrêter la pompe » avant le démarrage'],
    'Attendre ne coupe pas la pompe. Il faut donner explicitement l’ordre de l’arrêter après les 2 secondes.'),
  Q('Une maquette de jeu donne un point par appui. Le score augmente sans arrêt lorsqu’on maintient le bouton. Que peut-on faire après avoir ajouté un point ?', ['Attendre que le bouton soit relâché', 'Relire tout de suite si le bouton est pressé', 'Remettre le score à zéro à chaque boucle'],
    'En attendant le relâchement, le même appui ne peut pas être compté plusieurs fois.'),
  Q('Un bloc « répéter 4 fois » contient « jouer un son → attendre ». Où placer « afficher FIN » pour qu’il apparaisse une seule fois, à la fin ?', ['Juste après la boucle', 'À la fin de chaque tour, dans la boucle', 'Juste avant la boucle'],
    'Les instructions dans la boucle reviennent à chaque tour. Celle placée après attend la fin des quatre tours.'),
  Q('Une lampe programmable ne s’allume pas. La carte capte bien l’obscurité et envoie l’ordre « allumer », mais un fil de la LED est débranché. Que vérifier d’abord ?', ['Le branchement qui permet de fermer le circuit de la LED', 'La condition qui détecte l’obscurité', 'La durée entre deux lectures du capteur'],
    'L’ordre est correct, mais dans un circuit ouvert le courant ne circule pas. On vérifie les branchements avant de modifier le programme.'),
  Q('Pourquoi essayer le programme d’une maquette sur un simulateur avant de l’envoyer à la carte ?', ['Pour observer le comportement prévu et corriger des erreurs de logique', 'Pour vérifier à lui seul tous les branchements réels', 'Pour garantir que la pile tiendra aussi longtemps que prévu'],
    'La simulation aide à vérifier les instructions. Il faut encore tester la carte et les branchements sur la maquette réelle.'),
];

export default {
  id: '6e-tech-ch3', subject: 'technologie', title: 'Chapitre 3 – Le numérique et les objets programmés', short: 'Ch. 3',
  lessons: [
    { id: '6e-tech-peripheriques', title: 'Les périphériques et leurs rôles', icon: 'grid', engine: 'sort', topic: 'Périphériques et stockage',
      params: { ...PERIPHERALS, perRound: 6 } },
    { id: '6e-tech-systemes', title: 'Capturer, traiter et transmettre', icon: 'bolt', engine: 'doc', topic: 'Systèmes numériques et réseaux',
      params: { docs: COMPUTER_SYSTEMS, count: 2 } },
    { id: '6e-tech-programmes', title: 'Lire et corriger des programmes', icon: 'chapters', engine: 'quiz', topic: 'Programmation des objets',
      params: { questions: PROGRAMS, count: 6 } },
    { id: '6e-tech-defi-programmation', title: 'Défi du chapitre', icon: 'trophy', boss: true, engine: 'mix', topic: 'Numérique et programmation',
      params: { parts: [
        { engine: 'sort', params: { ...PERIPHERALS, perRound: 4, topic: 'Périphériques et stockage' } },
        { engine: 'doc', params: { docs: COMPUTER_SYSTEMS, count: 1, topic: 'Systèmes numériques et réseaux' } },
        { engine: 'quiz', params: { questions: PROGRAMS, count: 4, topic: 'Programmation des objets' } },
      ] } },
  ],
};
