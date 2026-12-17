import { chapter, document, lesson, order, question, quiz, words } from './outils.js';

const S = 'technologie';

const watering = {
  title: 'Le robot arrose quand le sol est sec. L’alimentation électrique n’est pas représentée. Identifie les éléments du montage.',
  viewBox: '0 0 360 192',
  svg: `<title>Montage simplifié d’un arrosage automatique</title>
    <desc>Le repère 1 désigne la sonde enfoncée dans la terre. Sa mesure arrive par une flèche au repère 2, un boîtier qui décide. Une flèche de commande relie le boîtier au repère 3, qui propulse l’eau du réservoir par le tuyau.</desc>
    <path d="M22 135h78l-8 39H30Z" fill="#ddb697" stroke="#483625" stroke-width="2"/>
    <path d="M52 136v20m15-20v20" stroke="#354052" stroke-width="3"/>
    <path d="M56 126V82h67m-8-5 8 5-8 5M204 82h58m-8-5 8 5-8 5" fill="none" stroke="#354052" stroke-width="2"/>
    <rect x="123" y="51" width="81" height="62" rx="8" fill="#bfdcec" stroke="#354052" stroke-width="2"/>
    <path d="M281 104v37M301 82h27V15H78v94" fill="none" stroke="#185184" stroke-width="4"/>
    <path d="M72 115v6m6-6v8m6-8v6" stroke="#185184" stroke-width="2"/>
    <rect x="251" y="135" width="62" height="39" rx="4" fill="#b9ddfa" stroke="#354052" stroke-width="2"/>
    <circle cx="281" cy="82" r="20" fill="#f3ddb7" stroke="#354052" stroke-width="2"/>
    <path d="m275 72 13 10-13 10Z" fill="#483625"/>
    <text x="260" y="162" fill="#283448" font-size="12">Réservoir</text>`,
  spots: [
    { x: 48, y: 121, answer: 'Capteur d’humidité', explain: 'La sonde est enfoncée dans la terre. Elle mesure l’humidité du sol et transmet cette information à la carte.' },
    { x: 162, y: 82, answer: 'Carte programmable', explain: 'Le boîtier reçoit la mesure de la sonde, la compare au seuil et envoie un ordre à la pompe.' },
    { x: 281, y: 49, answer: 'Pompe (actionneur)', explain: 'La pompe reçoit l’ordre et met l’eau en mouvement, du réservoir au tuyau. Son alimentation électrique est distincte du signal de commande.' },
  ],
  extraLabels: ['Capteur de luminosité'],
  explain: 'Le capteur mesure l’humidité. La carte traite cette mesure et envoie un ordre à la pompe. Alimentée séparément de ce signal de commande, la pompe convertit l’énergie électrique en mouvement de l’eau.',
};

const uses = chapter(S, 'technologie-usages', 'Usages, réseaux et impacts des objets connectés', 'Ch. 1',
  'Usages et interactions : objets et services connectés, réseaux et Internet, données personnelles, cycle de vie et impacts environnementaux et sociétaux.', [
    quiz('technologie-usages-quiz', 'Réseaux, données et impacts', [
      question('À quoi sert l’adresse IP de destination d’un paquet ?', 'À aider les routeurs à l’acheminer vers la bonne destination',
        ['À indiquer le débit maximal de sa connexion', 'À donner le nom de la page web qu’il transporte'],
        'Les routeurs se servent de l’adresse IP de destination pour choisir où transmettre le paquet. Elle correspond à une interface réseau.'),
      question('Le téléphone est connecté au Wi-Fi de la maison. Quel équipement achemine ses paquets entre le réseau local et Internet ?', 'Le routeur de la box', ['Le point d’accès Wi-Fi seul', 'Un commutateur du réseau local'],
        'Le routeur oriente les paquets entre le réseau local et les autres réseaux.'),
      question('Quand Zoé consulte une vidéo en ligne, son téléphone joue le rôle de…', 'client', ['serveur', 'routeur'],
        'Le client envoie une requête ; le serveur, une machine distante, stocke la vidéo et la lui envoie.'),
      question('Qu’est-ce qu’un protocole de communication ?', 'Un ensemble de règles communes pour échanger des données',
        ['Une adresse utilisée pour choisir le destinataire', 'Un équipement qui décide sur quel lien transmettre un paquet'],
        'Pour échanger, les appareils suivent les mêmes règles. Par exemple, HTTP définit la forme d’une requête web et de sa réponse.'),
      question('Quelle donnée est une donnée personnelle ?', 'La position GPS associée à un compte',
        ['Le nombre total de connexions sur le mois, sans détail individuel', 'La liste des versions de l’application disponibles au téléchargement'],
        'Toute information qui permet d’identifier directement ou indirectement une personne est une donnée personnelle, protégée par le RGPD.'),
      question('Pour un smartphone, quelle étape du cycle de vie pèse souvent le plus sur l’environnement ?', 'La fabrication',
        ['Le transport et la distribution', 'L’utilisation et la recharge'],
        'L’extraction des métaux et la production des composants dominent : garder son appareil plus longtemps réduit l’impact.'),
      question('Un téléphone fonctionne encore, mais ne reçoit plus de mises à jour et certaines applications ne sont plus compatibles. De quoi s’agit-il ?', 'D’une obsolescence logicielle',
        ['D’une usure mécanique du téléphone', 'D’une obsolescence liée au changement de mode'],
        'Un objet devient obsolète lorsqu’il n’est plus adapté à un usage. Ici, la perte de compatibilité vient du logiciel, pas d’une panne matérielle.'),
      question('Pourquoi utiliser un mot de passe long et unique par service ?', 'Pour limiter les conséquences d’une fuite et résister aux tentatives',
        ['Pour empêcher le service de subir une fuite de données', 'Pour remplacer la vérification en deux étapes avec la même protection'],
        'Un mot de passe long est plus difficile à deviner. S’il est unique, sa fuite sur un service ne permet pas de le réutiliser sur les autres.'),
    ]),
    document('technologie-usages-doc', 'Analyser un service connecté', [
      {
        title: 'Une sonnette vidéo',
        source: 'Produit fictif',
        text: 'La sonnette « Toc » filme l’entrée et envoie une alerte au téléphone quand on sonne. Les vidéos sont stockées 30 jours sur un serveur à l’étranger. Une option permet de les garder uniquement sur une carte mémoire dans la sonnette.',
        questions: [
          question('Quel besoin principal la sonnette satisfait-elle ?', 'Savoir qui se présente à la porte, même à distance',
            ['Chauffer l’entrée', 'Remplacer la serrure'],
            'Le besoin s’exprime du point de vue de l’utilisateur, indépendamment de la solution.'),
          question('Quel risque pose le stockage en ligne ?', 'Les images de passants et de visiteurs peuvent être consultées ou piratées',
            ['La sonnette sonne moins fort', 'Le téléphone se décharge'],
            'Ces vidéos sont des données personnelles : leur stockage à distance multiplie les accès possibles.'),
          question('Quel compromis implique le stockage des vidéos uniquement sur la carte mémoire ?', 'Il évite leur conservation sur le serveur, mais les vidéos peuvent être perdues si on emporte la sonnette',
            ['Il garantit une copie sur le serveur si la carte est retirée', 'Il rend inutile la protection de l’accès aux vidéos'],
            'Le stockage local réduit les transferts et les accès distants. Sans autre copie, l’historique est perdu si la carte est volée ou endommagée.'),
          question('Quel élément faut-il intégrer pour évaluer l’impact environnemental ?', 'La fabrication, l’énergie des serveurs et la fin de vie',
            ['La fabrication seule, car l’usage en ligne ne consomme rien', 'Seulement l’électricité de la sonnette chez l’utilisateur'],
            'Le numérique a un coût matériel : terminaux, réseaux et centres de données.'),
        ],
      },
      {
        title: 'Réparer ou remplacer ?',
        source: 'Données fictives',
        text: 'L’écran du téléphone de Malo est cassé. Réparation : 90 €, 2 jours, pièce garantie. Nouveau téléphone : 350 €. Le fabricant publie un indice de réparabilité de 8/10 pour ce modèle.',
        questions: [
          question('Que signifie un indice de réparabilité de 8/10 ?', 'Le modèle est plutôt facile à réparer',
            ['Il tombe en panne 8 fois sur 10', 'Il dure 8 ans exactement'],
            'L’indice prend en compte la documentation, le démontage, la disponibilité et le prix des pièces.'),
          question('Si la réparation suffit à garder le téléphone, quel est son avantage par rapport au remplacement ?', 'Elle coûte 260 € de moins et évite l’achat d’un appareil neuf',
            ['Elle coûte 90 € de moins, sans effet sur la durée d’usage', 'Elle coûte 350 € de moins, mais oblige à changer le téléphone'],
            '350 € − 90 € = 260 €. Réparer l’écran prolonge l’usage du téléphone et évite les impacts liés à la fabrication d’un nouvel appareil pour le remplacer.'),
          question('Où déposer un téléphone en fin de vie ?', 'Dans un point de collecte pour qu’il soit recyclé',
            ['Dans la poubelle de tri du papier', 'Dans un tiroir indéfiniment'],
            'La collecte permet de dépolluer et de récupérer une partie des métaux.'),
        ],
      },
    ]),
    order('technologie-usages-requete', 'Ordonner des échanges réseau et un cycle de vie', [
      { title: 'Afficher une page web', steps: ['Saisie de l’adresse dans le navigateur', 'Envoi de la requête par le client', 'Acheminement par les routeurs', 'Réponse du serveur', 'Affichage de la page'],
        explain: 'Les données circulent en paquets, de routeur en routeur, entre le client et le serveur.' },
      { title: 'Cycle de vie d’un objet', steps: ['Extraction des matières premières', 'Fabrication', 'Transport et distribution', 'Utilisation', 'Fin de vie et recyclage'],
        explain: 'Une analyse de cycle de vie évalue les impacts à chaque étape, pas seulement pendant l’utilisation.' },
      { title: 'Envoyer un fichier photo déjà enregistré à un ami', steps: ['Sélectionner le fichier et lancer l’envoi', 'Diviser les données en paquets', 'Transmettre les paquets sur le réseau', 'Reconstituer le fichier à la réception'],
        explain: 'Le fichier est déjà numérique. Ses données sont réparties en paquets, qui peuvent emprunter des chemins différents avant d’être réassemblées.' },
    ]),
  ]);

const systems = chapter(S, 'technologie-systemes', 'Structure, fonctionnement et programmation', 'Ch. 2',
  'Structure, fonctionnement et comportement : chaîne d’information et chaîne d’énergie, capteurs et actionneurs, algorithmes et programmes, modélisation et simulation.', [
    quiz('technologie-systemes-quiz', 'Chaînes, capteurs et programmes', [
      question('Dans un portail automatique, quel élément est un capteur ?', 'La cellule qui détecte un passage',
        ['Le moteur', 'Le gyrophare'],
        'Un capteur prélève une information sur l’environnement ; il appartient à la chaîne d’information.'),
      question('Quel élément est un actionneur ?', 'Le moteur qui ouvre le portail', ['Le détecteur de présence', 'La télécommande'],
        'Un actionneur reçoit un ordre et convertit l’énergie pour produire un effet. Ici, le moteur met le portail en mouvement.'),
      question('Quel est le rôle de la carte programmable ?', 'Traiter les informations et décider des ordres à envoyer',
        ['Stocker l’énergie', 'Transmettre le mouvement mécanique'],
        'Elle exécute le programme : elle lit les capteurs et commande les actionneurs.'),
      question('Dans un programme, qu’est-ce qu’une variable ?', 'Un emplacement nommé qui stocke une valeur pouvant changer',
        ['Une instruction qui répète', 'Un capteur de lumière'],
        'Par exemple, « température » peut recevoir la dernière mesure. Une variable peut aussi conserver la même valeur pendant toute l’exécution.'),
      question('Quelle structure permet de choisir entre deux actions selon le résultat d’un test ?', 'Si… alors… sinon', ['Répéter les deux actions 10 fois', 'Exécuter les deux actions l’une après l’autre'],
        'La structure conditionnelle permet au système de réagir différemment selon les mesures.'),
      question('Un programme contient « répéter indéfiniment : lire la luminosité ». Pourquoi cette boucle ?', 'Pour surveiller la mesure en permanence',
        ['Pour refaire une série limitée à dix mesures', 'Pour relire seulement si une autre condition l’exige'],
        'Un système automatique doit réagir à tout moment : il relit ses capteurs en boucle.'),
      question('Pourquoi simuler un système avant de le fabriquer ?', 'Pour tester son comportement et corriger la conception à moindre coût',
        ['Pour éviter tout essai réel ensuite', 'Parce qu’une simulation est toujours exacte'],
        'Un modèle aide à prévoir ; ses résultats doivent ensuite être comparés à des mesures sur le prototype.'),
      question('Quel signal un bouton-poussoir fournit-il ?', 'Un signal logique : appuyé ou relâché',
        ['Une valeur de température', 'Une tension variable comme un son'],
        'Un signal logique ne prend que deux états ; un capteur de lumière peut fournir une valeur analogique.'),
    ]),
    document('technologie-systemes-doc', 'Lire un algorithme', [
      {
        title: 'Un éclairage de couloir',
        source: 'Algorithme d’entraînement',
        text: 'Répéter indéfiniment : si le détecteur de présence détecte quelqu’un ET que la mesure de luminosité est strictement inférieure à 200 (en unités du capteur), alors allumer la lampe et attendre 60 s ; sinon éteindre la lampe.',
        questions: [
          question('Au moment du test, le capteur détecte un passage et indique exactement 200. Quel ordre est envoyé ?', 'Éteindre la lampe',
            ['Allumer la lampe et attendre 60 s', 'N’envoyer aucun ordre et conserver l’état précédent'],
            'À 200, la luminosité n’est pas strictement inférieure au seuil. Le test avec ET est faux et le programme exécute « sinon ».'),
          question('Le soir (luminosité 50), quelqu’un passe. Que se passe-t-il ?', 'La lampe s’allume au moins 60 s',
            ['Rien, le détecteur est désactivé', 'La lampe s’éteint'],
            'Présence et faible luminosité : les deux conditions sont réunies.'),
          question('Quels sont les capteurs de ce système ?', 'Le détecteur de présence et le capteur de luminosité',
            ['Le détecteur de présence et la lampe', 'Le capteur de luminosité et la carte programmable'],
            'La lampe est l’actionneur commandé ; les capteurs fournissent les deux informations testées.'),
          question('Comment rendre le seuil de luminosité facile à régler ?', 'Le stocker dans une variable « seuil »',
            ['Supprimer la condition', 'Remplacer ET par une boucle'],
            'Une variable nommée évite de chercher la valeur dans tout le programme et clarifie son rôle.'),
        ],
      },
      {
        title: 'Une serre automatisée',
        source: 'Système fictif',
        text: 'Un capteur mesure l’humidité du sol. Quand elle descend sous 30 %, la carte commande une pompe alimentée par une batterie chargée par un panneau solaire. Une alerte est envoyée par Wi-Fi au téléphone du jardinier.',
        questions: [
          question('À quelle chaîne appartient la pompe ?', 'À la chaîne d’énergie', ['À la chaîne d’information', 'À aucune chaîne'],
            'Elle convertit l’énergie électrique en énergie mécanique pour déplacer l’eau.'),
          question('Le Wi-Fi ne fonctionne plus, mais le reste du système fonctionne normalement. Quel effet prévoit-on ?', 'La pompe peut encore arroser, mais l’alerte n’arrive plus sur le téléphone',
            ['La pompe s’arrête et le téléphone reçoit quand même l’alerte', 'La carte ne peut plus lire la mesure locale d’humidité'],
            'La sonde et la commande de la pompe fonctionnent localement. Le Wi-Fi sert uniquement à communiquer l’alerte au téléphone.'),
          question('Quelle fonction réalise la batterie ?', 'Stocker l’énergie', ['Acquérir une mesure', 'Traiter les données'],
            'Elle stocke l’énergie fournie par le panneau pour que la pompe fonctionne même la nuit.'),
        ],
      },
    ]),
    words('technologie-systemes-phrases', 'Décrire un système automatisé', [
      ['Quel est le rôle d’un capteur ?', 'Le capteur acquiert une information.',
        'Il transforme une grandeur physique (lumière, présence, température) en signal exploitable.',
        { extra: ['traite', 'commande'], review: question('Dans une serre, une sonde renvoie une valeur qui varie avec la température. Quel rôle joue-t-elle ?', 'Elle acquiert une information sur la température.', ['Elle décide quand lancer la ventilation.', 'Elle transforme l’énergie électrique en mouvement d’air.']) }],
      ['Quel est le rôle d’un actionneur ?', 'Il convertit une énergie pour produire un effet.',
        'Commandé par le système, un moteur produit un mouvement ; une lampe produit de la lumière.',
        { extra: ['information', 'mesurer'], review: question('La lampe d’un éclairage automatique vient de recevoir un ordre. Quel rôle joue-t-elle ?', 'Elle convertit l’énergie électrique en lumière.', ['Elle mesure la luminosité ambiante.', 'Elle compare la luminosité mesurée à un seuil.']) }],
      ['Que fait le programme dans la carte ?', 'Le programme traite les informations reçues.',
        'Il compare les mesures à des conditions et décide des ordres envoyés.',
        { extra: ['mesure', 'efface'], review: question('Le capteur envoie « 18 °C ». Le chauffage ne doit démarrer qu’en dessous de 19 °C. Que fait le programme ?', 'Il compare 18 à 19 et commande le démarrage.', ['Il mesure lui-même la température en remplacement du capteur.', 'Il chauffe directement la pièce dès qu’il reçoit une valeur.']) }],
      ['À quoi sert une boucle ?', 'Une boucle répète une suite d’instructions.',
        'Une boucle évite de recopier les mêmes instructions. Elle peut répéter un nombre fixé de fois ou rester active pour surveiller une mesure.',
        { extra: ['teste', 'supprime'], review: question('Une station doit mesurer et afficher la température toutes les minutes. Où placer ces actions ?', 'Dans une boucle qui attend une minute à chaque tour.', ['Dans une condition qui se teste une seule fois au démarrage.', 'Avant une boucle qui attend une minute à chaque tour.']) }],
    ]),
  ], [
    lesson('technologie-systemes-arrosage', 'Légender un arrosage automatique', 'bolt', 'diagram', watering),
  ]);

const design = chapter(S, 'technologie-projet', 'Concevoir et innover en projet', 'Ch. 3',
  'Création, conception, réalisation et innovation : besoin et cahier des charges, recherche et choix de solutions, prototype, tests, éco-conception et innovation.', [
    quiz('technologie-projet-quiz', 'Démarche de projet', [
      question('Que contient un cahier des charges ?', 'Les fonctions attendues et les contraintes à respecter',
        ['Seulement la liste des opérations de fabrication', 'Seulement les solutions techniques choisies'],
        'Il traduit le besoin en exigences précises, parfois chiffrées, qui serviront à valider la solution.'),
      question('Quelle exigence fixe une limite d’encombrement vérifiable pour une télécommande ?', 'Le boîtier doit mesurer moins de 10 cm de long',
        ['La télécommande doit commander l’éclairage', 'Le boîtier doit être agréable à tenir'],
        'Une contrainte limite les choix possibles ; elle est vérifiable, ici par une mesure.'),
      question('À quoi sert un prototype ?', 'À tester une solution avant de la produire',
        ['À vendre l’objet définitif', 'À remplacer le cahier des charges'],
        'On le confronte aux exigences ; les essais révèlent des améliorations à faire.'),
      question('Quelle démarche relève de l’éco-conception ?', 'Choisir des matériaux recyclables et faciliter le démontage',
        ['Choisir le matériau le moins cher sans examiner sa durée de vie', 'Optimiser uniquement l’apparence de l’objet et de son emballage'],
        'L’éco-conception réduit les impacts dès la conception, sur tout le cycle de vie.'),
      question('Quel cas relève d’une innovation ?', 'Un atelier met en usage un nouveau procédé de réparation',
        ['Un nouveau procédé est imaginé mais n’a jamais été mis en pratique', 'Un atelier poursuit le même procédé de réparation sans le modifier'],
        'Une innovation est une nouveauté ou une amélioration mise à disposition ou mise en usage. Elle peut concerner un produit ou un procédé.'),
      question('Pourquoi utiliser un logiciel de modélisation 3D ?', 'Pour représenter et vérifier les pièces avant fabrication',
        ['Pour éviter de définir des dimensions', 'Pour remplacer les essais réels'],
        'Le modèle numérique permet de contrôler les dimensions et les assemblages et de préparer l’impression 3D ou la découpe.'),
      question('Un test montre que le prototype ne respecte pas une exigence. Que faire ?', 'Analyser la cause, modifier la solution et refaire le test',
        ['Supprimer l’exigence du cahier des charges', 'Livrer sans rien dire'],
        'La démarche de projet est itérative : on améliore jusqu’à satisfaire les critères.'),
      question('Pourquoi répartir les rôles dans une équipe de projet ?', 'Pour avancer en parallèle tout en restant coordonnés',
        ['Pour que chacun ignore le travail des autres', 'Pour supprimer le planning'],
        'Un planning partagé et des points réguliers évitent les oublis et les doublons.'),
    ]),
    document('technologie-projet-doc', 'Choisir une solution avec des critères', [
      {
        title: 'Un support de téléphone pour vélo',
        source: 'Projet fictif',
        text: 'Exigences : tenir un téléphone de 7 à 8 cm de large ; limiter son glissement à 5 mm entre le départ et l’arrivée d’un parcours pavé ; se monter sans outil ; coûter moins de 5 € en matière. Solution A : pince imprimée en PLA, 3 €, montage par collier rapide. Solution B : boîtier en aluminium usiné, 12 €, fixation par vis à serrer au tournevis.',
        questions: [
          question('Quelle solution respecte la contrainte de coût ?', 'La solution A', ['La solution B', 'Aucune des deux'],
            'A coûte 3 €, sous la limite de 5 € ; B la dépasse.'),
          question('Quelle exigence la solution B ne respecte-t-elle pas non plus ?', 'Le montage sans outil',
            ['L’accueil d’un téléphone de 7 à 8 cm', 'La limitation du déplacement à 5 mm'],
            'Une fixation par vis demande un tournevis : l’exigence n’est pas satisfaite.'),
          question('Quel essai permet de vérifier la limite de 5 mm ?', 'Fixer un téléphone factice et comparer ses positions au départ et à l’arrivée',
            ['Mesurer la largeur du téléphone factice avant le départ', 'Mesurer uniquement la durée du montage du support'],
            'Marquer la position de départ permet de mesurer le glissement après le parcours et de le comparer au seuil ; répéter l’essai dans les mêmes conditions rend les résultats comparables.'),
        ],
      },
      {
        title: 'Un tableau de choix',
        source: 'Notation fictive sur 5',
        text: 'Pour une lampe de bureau, l’équipe note trois solutions de 1 à 5 ; 5 est toujours la meilleure note : la plus efficace, la moins chère, la plus facile à réparer. Lampe 1 : efficacité 4, coût 2, réparabilité 5. Lampe 2 : efficacité 5, coût 3, réparabilité 1. Lampe 3 : efficacité 3, coût 5, réparabilité 3.',
        questions: [
          question('Sans pondération, quelles lampes obtiennent le meilleur score total ?', 'Les lampes 1 et 3, à égalité avec 11 points', ['La lampe 2 seule, avec 13 points', 'La lampe 3 seule, avec 12 points'],
            'Lampe 1 : 4 + 2 + 5 = 11 ; lampe 2 : 5 + 3 + 1 = 9 ; lampe 3 : 3 + 5 + 3 = 11. Une égalité oblige à préciser les priorités.'),
          question('Si la réparabilité compte double, quelle lampe l’emporte ?', 'La lampe 1', ['La lampe 2', 'La lampe 3'],
            'Lampe 1 : 4 + 2 + 10 = 16 ; lampe 3 : 3 + 5 + 6 = 14 ; lampe 2 : 5 + 3 + 2 = 10.'),
          question('Que montre cet exemple ?', 'Le choix dépend des critères et de leur importance',
            ['Une note suffit toujours à décider', 'Le coût est le seul critère valable'],
            'Pondérer les critères rend explicites les priorités de l’équipe.'),
        ],
      },
    ]),
    order('technologie-projet-etapes', 'Ordonner une démarche de projet', [
      { title: 'Du besoin au premier essai du prototype', steps: ['Identifier le besoin', 'Traduire le besoin en exigences dans le cahier des charges', 'Rechercher des solutions qui répondent aux exigences', 'Choisir une solution parmi les propositions', 'Réaliser le prototype de la solution choisie', 'Tester le prototype à partir du cahier des charges'],
        explain: 'Le test compare le prototype aux exigences. Si un résultat ne convient pas, on revient sur la solution et on refait l’essai avant de valider.' },
      { title: 'Fabriquer une pièce en impression 3D', steps: ['Modéliser la pièce en 3D', 'Exporter le fichier', 'Préparer l’impression avec le logiciel de tranchage', 'Imprimer la pièce', 'Contrôler les dimensions'],
        explain: 'Le contrôle final vérifie que la pièce fabriquée correspond au modèle.' },
      { title: 'Corriger un programme qui ne marche pas', steps: ['Noter l’écart entre le comportement attendu et le résultat du test', 'Formuler une hypothèse sur la cause de cet écart', 'Modifier une instruction liée à cette hypothèse', 'Refaire le même test et comparer au résultat attendu'],
        explain: 'Modifier un seul élément puis rejouer le même test aide à vérifier si la modification explique l’amélioration observée.' },
    ]),
  ]);

export default [uses, systems, design];
