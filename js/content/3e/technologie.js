import { chapter, document, lesson, order, question, quiz, words } from './outils.js';

const S = 'technologie';

const watering = {
  title: 'Le robot doit arroser seulement quand le sol est sec. Identifie les éléments du montage.',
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
    { x: 48, y: 121, answer: 'Capteur d’humidité' },
    { x: 162, y: 82, answer: 'Carte programmable' },
    { x: 281, y: 49, answer: 'Pompe (actionneur)' },
  ],
  extraLabels: ['Capteur de luminosité'],
  explain: 'Le capteur acquiert l’information, la carte la traite et envoie un ordre. La pompe convertit l’énergie électrique en mouvement de l’eau.',
};

const uses = chapter(S, 'technologie-usages', 'Usages, réseaux et impacts des objets connectés', 'Ch. 1',
  'Usages et interactions : objets et services connectés, réseaux et Internet, données personnelles, cycle de vie et impacts environnementaux et sociétaux.', [
    quiz('technologie-usages-quiz', 'Réseaux, données et impacts', [
      question('À quoi sert une adresse IP ?', 'À identifier un appareil sur un réseau pour lui acheminer des données',
        ['À mesurer la vitesse du processeur', 'À protéger l’écran des rayures'],
        'Comme une adresse postale, elle permet aux routeurs de savoir où livrer les paquets de données.'),
      question('Quel équipement relie le réseau de la maison à Internet ?', 'Le routeur (la box)', ['Le clavier', 'Un capteur de température'],
        'Le routeur oriente les paquets entre le réseau local et les autres réseaux.'),
      question('Quand Zoé consulte une vidéo en ligne, son téléphone joue le rôle de…', 'client', ['serveur', 'routeur'],
        'Le client envoie une requête ; le serveur, une machine distante, stocke la vidéo et la lui envoie.'),
      question('Qu’est-ce qu’un protocole de communication ?', 'Un ensemble de règles communes pour échanger des données',
        ['Un câble plus rapide', 'Le nom du fournisseur d’accès'],
        'Deux machines ne se comprennent que si elles appliquent les mêmes règles, par exemple HTTP ou TCP/IP.'),
      question('Quelle donnée est une donnée personnelle ?', 'La position GPS associée à un compte',
        ['La température moyenne d’un pays', 'La masse volumique de l’eau'],
        'Toute information qui permet d’identifier directement ou indirectement une personne est une donnée personnelle, protégée par le RGPD.'),
      question('Pour un smartphone, quelle étape du cycle de vie pèse souvent le plus sur l’environnement ?', 'La fabrication',
        ['La lecture du mode d’emploi', 'Le transport du chargeur dans un sac'],
        'L’extraction des métaux et la production des composants dominent : garder son appareil plus longtemps réduit l’impact.'),
      question('Qu’est-ce que l’obsolescence d’un objet ?', 'La perte d’utilité d’un objet qui fonctionne encore ou devient irréparable',
        ['Son recyclage complet', 'Son augmentation de performance'],
        'Elle peut être technique, logicielle (mises à jour arrêtées) ou liée à la mode.'),
      question('Pourquoi utiliser un mot de passe long et unique par service ?', 'Pour limiter les conséquences d’une fuite et résister aux tentatives',
        ['Pour accélérer la connexion Wi-Fi', 'Parce que la loi interdit les mots courts'],
        'Un même mot de passe partout ouvre tous les comptes si un seul site est piraté.'),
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
          question('Quel est l’intérêt de l’option carte mémoire ?', 'Les données restent dans l’objet, sous le contrôle du propriétaire',
            ['La vidéo est de meilleure qualité', 'Elle supprime le besoin d’électricité'],
            'Stocker localement limite la circulation des données sur le réseau.'),
          question('Quel élément faut-il intégrer pour évaluer l’impact environnemental ?', 'La fabrication, l’énergie des serveurs et la fin de vie',
            ['Seulement la couleur du boîtier', 'Le nombre de visiteurs par jour'],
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
          question('Quel choix réduit l’impact environnemental ?', 'Réparer et prolonger la durée d’usage',
            ['Remplacer à chaque défaut', 'Jeter le téléphone avec les ordures ménagères'],
            'Prolonger l’usage évite la fabrication d’un nouvel appareil, étape la plus impactante.'),
          question('Où déposer un téléphone en fin de vie ?', 'Dans un point de collecte pour qu’il soit recyclé',
            ['Dans la poubelle de tri du papier', 'Dans un tiroir indéfiniment'],
            'La collecte permet de dépolluer et de récupérer une partie des métaux.'),
        ],
      },
    ]),
    order('technologie-usages-requete', 'Suivre une requête sur Internet', [
      { title: 'Afficher une page web', steps: ['Saisie de l’adresse dans le navigateur', 'Envoi de la requête par le client', 'Acheminement par les routeurs', 'Réponse du serveur', 'Affichage de la page'],
        explain: 'Les données circulent en paquets, de routeur en routeur, entre le client et le serveur.' },
      { title: 'Cycle de vie d’un objet', steps: ['Extraction des matières premières', 'Fabrication', 'Transport et distribution', 'Utilisation', 'Fin de vie et recyclage'],
        explain: 'Une analyse de cycle de vie évalue les impacts à chaque étape, pas seulement pendant l’utilisation.' },
      { title: 'Envoyer une photo à un ami', steps: ['Prise de la photo', 'Conversion en données numériques', 'Découpage en paquets', 'Transmission sur le réseau', 'Réassemblage sur le téléphone de l’ami'],
        explain: 'Un fichier est numérisé puis découpé en paquets qui peuvent emprunter des chemins différents.' },
    ]),
  ]);

const systems = chapter(S, 'technologie-systemes', 'Structure, fonctionnement et programmation', 'Ch. 2',
  'Structure, fonctionnement et comportement : chaîne d’information et chaîne d’énergie, capteurs et actionneurs, algorithmes et programmes, modélisation et simulation.', [
    quiz('technologie-systemes-quiz', 'Chaînes, capteurs et programmes', [
      question('Dans un portail automatique, quel élément est un capteur ?', 'La cellule qui détecte un passage',
        ['Le moteur', 'Le gyrophare'],
        'Un capteur prélève une information sur l’environnement ; il appartient à la chaîne d’information.'),
      question('Quel élément est un actionneur ?', 'Le moteur qui ouvre le portail', ['Le détecteur de présence', 'La télécommande'],
        'L’actionneur convertit l’énergie pour agir sur la matière : il appartient à la chaîne d’énergie.'),
      question('Quel est le rôle de la carte programmable ?', 'Traiter les informations et décider des ordres à envoyer',
        ['Stocker l’énergie', 'Transmettre le mouvement mécanique'],
        'Elle exécute le programme : elle lit les capteurs et commande les actionneurs.'),
      question('Dans un programme, qu’est-ce qu’une variable ?', 'Un emplacement nommé qui stocke une valeur pouvant changer',
        ['Une instruction qui répète', 'Un capteur de lumière'],
        'Par exemple « score » ou « température » : sa valeur évolue pendant l’exécution.'),
      question('Quelle structure exécute des instructions seulement si une condition est vraie ?', 'Si… alors… sinon', ['Répéter 10 fois', 'Attendre 1 seconde'],
        'La structure conditionnelle permet au système de réagir différemment selon les mesures.'),
      question('Un programme contient « répéter indéfiniment : lire la luminosité ». Pourquoi cette boucle ?', 'Pour surveiller la mesure en permanence',
        ['Pour arrêter le système', 'Pour lire une seule fois'],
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
        text: 'Répéter indéfiniment : si le détecteur de présence détecte quelqu’un ET que la luminosité est inférieure à 200, alors allumer la lampe et attendre 60 s ; sinon éteindre la lampe.',
        questions: [
          question('En plein jour (luminosité 800), quelqu’un passe. Que fait la lampe ?', 'Elle reste éteinte',
            ['Elle s’allume 60 s', 'Elle clignote'],
            'Les deux conditions doivent être vraies avec ET ; la luminosité est trop forte.'),
          question('Le soir (luminosité 50), quelqu’un passe. Que se passe-t-il ?', 'La lampe s’allume au moins 60 s',
            ['Rien, le détecteur est désactivé', 'La lampe s’éteint'],
            'Présence et faible luminosité : les deux conditions sont réunies.'),
          question('Quels sont les capteurs de ce système ?', 'Le détecteur de présence et le capteur de luminosité',
            ['La lampe et le minuteur', 'Seulement la lampe'],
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
          question('Quelle fonction réalise le module Wi-Fi ?', 'Communiquer une information', ['Stocker l’énergie', 'Alimenter la pompe'],
            'Il transmet l’alerte : c’est la fonction « communiquer » de la chaîne d’information.'),
          question('Quelle fonction réalise la batterie ?', 'Stocker l’énergie', ['Acquérir une mesure', 'Traiter les données'],
            'Elle stocke l’énergie fournie par le panneau pour que la pompe fonctionne même la nuit.'),
        ],
      },
    ]),
    words('technologie-systemes-phrases', 'Décrire un système automatisé', [
      ['Quel est le rôle d’un capteur ?', 'Le capteur acquiert une information.',
        'Il transforme une grandeur physique (lumière, présence, température) en signal exploitable.'],
      ['Quel est le rôle d’un actionneur ?', 'L’actionneur agit sur la matière.',
        'Moteur, vérin ou lampe convertissent l’énergie reçue pour produire un effet.'],
      ['Que fait le programme dans la carte ?', 'Le programme traite les informations reçues.',
        'Il compare les mesures à des conditions et décide des ordres envoyés.'],
      ['À quoi sert une boucle ?', 'Une boucle répète une suite d’instructions.',
        'Elle évite de recopier les mêmes instructions et permet une surveillance continue.'],
    ]),
  ], [
    lesson('technologie-systemes-arrosage', 'Légender un arrosage automatique', 'bolt', 'diagram', watering),
  ]);

const design = chapter(S, 'technologie-projet', 'Concevoir et innover en projet', 'Ch. 3',
  'Création, conception, réalisation et innovation : besoin et cahier des charges, recherche et choix de solutions, prototype, tests, éco-conception et innovation.', [
    quiz('technologie-projet-quiz', 'Démarche de projet', [
      question('Que contient un cahier des charges ?', 'Les fonctions attendues et les contraintes à respecter',
        ['La liste des élèves de la classe', 'Uniquement le prix de vente'],
        'Il traduit le besoin en exigences précises, parfois chiffrées, qui serviront à valider la solution.'),
      question('Laquelle est une contrainte de conception ?', 'Le boîtier doit mesurer moins de 10 cm', ['Le client aime les objets', 'Le projet est intéressant'],
        'Une contrainte limite les choix possibles ; elle est vérifiable, ici par une mesure.'),
      question('À quoi sert un prototype ?', 'À tester une solution avant de la produire',
        ['À vendre l’objet définitif', 'À remplacer le cahier des charges'],
        'On le confronte aux exigences ; les essais révèlent des améliorations à faire.'),
      question('Quelle démarche relève de l’éco-conception ?', 'Choisir des matériaux recyclables et faciliter le démontage',
        ['Coller toutes les pièces définitivement', 'Multiplier les emballages'],
        'L’éco-conception réduit les impacts dès la conception, sur tout le cycle de vie.'),
      question('Qu’est-ce qu’une innovation ?', 'Une nouveauté qui trouve sa place dans la société et ses usages',
        ['Toute idée dessinée sur un carnet', 'Un objet copié à l’identique'],
        'Une invention devient innovation lorsqu’elle est adoptée, produite et utilisée.'),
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
        text: 'Exigences : tenir un téléphone de 7 à 8 cm de large ; résister aux vibrations ; se monter sans outil ; coûter moins de 5 € en matière. Solution A : pince imprimée en PLA, 3 €, montage par collier rapide. Solution B : boîtier en aluminium usiné, 12 €, fixation par vis.',
        questions: [
          question('Quelle solution respecte la contrainte de coût ?', 'La solution A', ['La solution B', 'Aucune des deux'],
            'A coûte 3 €, sous la limite de 5 € ; B la dépasse.'),
          question('Quelle exigence la solution B ne respecte-t-elle pas non plus ?', 'Le montage sans outil',
            ['La tenue d’un téléphone', 'La présence d’un matériau'],
            'Une fixation par vis demande un tournevis : l’exigence n’est pas satisfaite.'),
          question('Comment vérifier la résistance aux vibrations ?', 'Faire un essai sur un parcours pavé avec le prototype',
            ['Lire la couleur du PLA', 'Demander l’avis d’un ami sans tester'],
            'Une exigence se valide par un test reproductible, en conditions proches de l’usage.'),
        ],
      },
      {
        title: 'Un tableau de choix',
        source: 'Notation fictive sur 5',
        text: 'Pour une lampe de bureau, l’équipe note trois solutions de 1 à 5 ; 5 est toujours la meilleure note : la plus efficace, la moins chère, la plus facile à réparer. Lampe 1 : efficacité 4, coût 2, réparabilité 5. Lampe 2 : efficacité 5, coût 3, réparabilité 1. Lampe 3 : efficacité 3, coût 5, réparabilité 3.',
        questions: [
          question('Sans pondération, quel est le meilleur total ?', 'Les lampes 1 et 3, à égalité avec 11 points', ['La lampe 2 seule, avec 13 points', 'La lampe 3 seule, avec 12 points'],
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
      { title: 'Du besoin au produit', steps: ['Identifier le besoin', 'Rédiger le cahier des charges', 'Rechercher des solutions', 'Choisir une solution', 'Réaliser un prototype', 'Tester et valider'],
        explain: 'Chaque étape s’appuie sur la précédente ; le test renvoie au cahier des charges.' },
      { title: 'Fabriquer une pièce en impression 3D', steps: ['Modéliser la pièce en 3D', 'Exporter le fichier', 'Préparer l’impression avec le logiciel de découpe', 'Imprimer la pièce', 'Contrôler les dimensions'],
        explain: 'Le contrôle final vérifie que la pièce fabriquée correspond au modèle.' },
      { title: 'Corriger un programme qui ne marche pas', steps: ['Observer le comportement inattendu', 'Formuler une hypothèse sur la cause', 'Modifier une seule instruction', 'Tester à nouveau'],
        explain: 'Ne changer qu’un élément à la fois permet de savoir ce qui a corrigé le défaut.' },
    ]),
  ]);

export default [uses, systems, design];
