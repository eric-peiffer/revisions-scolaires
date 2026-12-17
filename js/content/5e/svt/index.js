import { chapter, lesson, question } from '../outils.js';

const planet = chapter('svt', 'svt-planete', 'Planète Terre, environnement et risques', 'Ch. 1', [
  lesson('svt-planete-enqueter', 'Lire des indices sur les risques', 'mountain', 'doc', {
    docs: [
      {
        title: 'Une côte en zone sismique',
        text: 'Sur une carte mondiale, de nombreux épicentres de séismes dessinent des bandes étroites. Des volcans se trouvent aussi le long de certaines de ces bandes. Dans l’une d’elles, deux communes de même taille subissent des secousses comparables. La commune A a renforcé ses bâtiments ; la commune B ne l’a pas fait.',
        questions: [
          question('À quoi correspondent souvent les bandes où les séismes se concentrent ?', 'Aux limites des plaques tectoniques',
            ['Aux frontières des pays', 'Aux contours des déserts'],
            'De nombreux séismes se produisent dans les zones où les plaques se rapprochent, s’écartent ou coulissent l’une contre l’autre.'),
          question('Quel second indice de la dynamique interne de la Terre la carte présente-t-elle ?', 'La répartition des volcans',
            ['La répartition des habitants', 'La hauteur des bâtiments'],
            'Le volcanisme révèle la remontée de magma vers la surface. Comme les séismes, de nombreux volcans se trouvent près de limites de plaques.'),
          question('Où s’attend-on à davantage d’effondrements ?', 'Dans la commune B',
            ['Dans la commune A', 'Autant dans les deux communes'],
            'L’exposition aux secousses est comparable. Les bâtiments non renforcés de B sont plus vulnérables.'),
          question('Quelle mesure réduit la vulnérabilité des habitants aux séismes ?', 'Construire ou renforcer les bâtiments selon des règles parasismiques',
            ['Essayer d’immobiliser les plaques', 'Construire plus de bâtiments fragiles au même endroit'],
            'Les règles parasismiques réduisent le risque d’effondrement : elles ne diminuent pas l’intensité du séisme.'),
        ],
      },
      {
        title: 'En aval après un orage',
        text: 'Dans une zone urbanisée, rues et parkings couvrent une grande partie du sol. Après un gros orage, le niveau de la rivière monte vite. L’historique sur 30 ans permet aussi d’étudier la fréquence des épisodes de pluie intense.',
        questions: [
          question('L’orage observé hier renseigne d’abord sur…', 'La météo locale', ['Le climat à lui seul', 'La tectonique des plaques'],
            'La météo décrit l’état de l’atmosphère à court terme ; le climat s’étudie à partir de statistiques sur de longues périodes.'),
          question('Pourquoi ces surfaces bétonnées peuvent-elles amplifier la montée des eaux ?', 'L’eau s’infiltre moins et ruisselle plus vite',
            ['Le béton déclenche les orages', 'Toute l’eau s’évapore instantanément sur les parkings'],
            'Quand le sol est imperméabilisé, une plus grande part de l’eau de pluie peut rejoindre rapidement la rivière en surface.'),
          question('Quelle information aide à étudier le climat local ?', 'La fréquence des fortes pluies dans les relevés sur 30 ans',
            ['L’heure où la pluie a commencé hier', 'Le niveau de la rivière mesuré à une seule heure'],
            'Une longue série de mesures permet de calculer des statistiques et de distinguer les tendances de la variabilité quotidienne.'),
          question('Quel aménagement peut aider à limiter le ruissellement ?', 'Aménager des espaces végétalisés où l’eau peut s’infiltrer',
            ['Paver toutes les zones de terre', 'Canaliser la pluie de tous les toits directement vers la rivière'],
            'Quand le sol reste perméable, une part de l’eau s’y infiltre et atteint moins vite la rivière.'),
        ],
      },
    ],
  }),
  lesson('svt-planete-risques', 'Aléa, enjeu ou prévention ?', 'shield', 'sort', {
    prompt: 'Un aléa est un phénomène potentiellement dangereux. Un enjeu est une personne ou un bien susceptible d’être touché.',
    recallPrompt: 'Dans la gestion du risque, est-ce un aléa, un enjeu exposé ou une mesure de prévention ?',
    bins: [
      { id: 'alea', label: 'Aléa' },
      { id: 'enjeu', label: 'Enjeu exposé' },
      { id: 'prevention', label: 'Mesure de prévention' },
    ],
    items: [
      { bin: 'alea', label: 'Possibilité d’une crue de la rivière.', explain: 'La crue est le phénomène qui pourrait se produire.' },
      { bin: 'alea', label: 'Possibilité de fortes secousses dans une région.', explain: 'Les secousses sont le phénomène naturel dangereux considéré.' },
      { bin: 'enjeu', label: 'Des habitations situées en zone inondable.', explain: 'Ces bâtiments pourraient subir des dégâts lors d’une crue.' },
      { bin: 'enjeu', label: 'Des élèves dans une école située en zone sismique.', explain: 'Ces personnes sont susceptibles d’être touchées si un séisme se produit.' },
      { bin: 'prevention', label: 'Éviter de construire de nouvelles maisons en zone inondable.', explain: 'Cette décision réduit le nombre de nouveaux bâtiments exposés aux crues.' },
      { bin: 'prevention', label: 'Organiser un exercice de mise en sécurité dans l’école.', explain: 'Un exercice prépare les élèves et les adultes à réagir si le phénomène survient.' },
    ],
    perRound: 6,
  }),
], 'La planète Terre, l’environnement et l’action humaine : phénomènes naturels, météo et climat, exposition et prévention des risques.');

const life = chapter('svt', 'svt-vivant', 'Nutrition, reproduction et parentés du vivant', 'Ch. 2', [
  lesson('svt-vivant-besoins', 'Expliquer comment les êtres vivants se maintiennent', 'leaf', 'quiz', {
    count: 7,
    questions: [
      question('Quel rôle joue la lumière pour une feuille verte ?', 'Elle fournit l’énergie nécessaire à la photosynthèse',
        ['Elle remplace l’eau absorbée par les racines', 'Elle est absorbée par les racines comme un sel minéral'],
        'À la lumière, la feuille peut fabriquer de la matière organique à partir de l’eau et du dioxyde de carbone.'),
      question('D’où provient l’essentiel de l’eau absorbée par une plante terrestre ?', 'Du sol, par les racines',
        ['De l’air, par les pétales', 'De la réserve de dioxyde de carbone des feuilles'],
        'Les racines prélèvent de l’eau et des sels minéraux dissous dans le sol.'),
      question('Un escargot mange une feuille. Que lui apporte cette feuille ?', 'De la matière organique qu’il peut utiliser après digestion',
        ['De la lumière directement utilisable par ses cellules', 'Seulement des sels minéraux'],
        'L’escargot obtient des nutriments en digérant ses aliments. Il prélève de la matière organique dans ce qu’il mange.'),
      question('Dans les conditions habituelles, qu’est-ce qui fournit du dioxygène aux branchies d’un poisson ?', 'L’eau qui passe sur les branchies',
        ['Les écailles qui en fabriquent', 'Les aliments avant leur digestion'],
        'Le dioxygène dissous dans l’eau passe dans le sang à travers les branchies.'),
      question('Qu’est-ce qu’une fécondation ?', 'L’union d’une cellule reproductrice mâle et d’une cellule reproductrice femelle',
        ['La division d’une graine', 'La rencontre de deux animaux sans échange de cellules reproductrices'],
        'L’union des cellules reproductrices donne la première cellule du nouvel individu dans la reproduction sexuée.'),
      question('Un fraisier produit un jeune plant au bout d’une tige rampante sans fécondation. De quel type de reproduction s’agit-il ?',
        'Une reproduction asexuée', ['Une reproduction sexuée', 'Une germination de graine'],
        'Le nouveau plant se développe à partir d’une partie du fraisier, sans union de cellules reproductrices.'),
      question('On observe une souris (poils, pas d’ailes), une chauve-souris (poils et ailes) et un pigeon (plumes et ailes). Quel caractère permet de regrouper la souris et la chauve-souris à l’exclusion du pigeon ?',
        'La présence de poils', ['La présence d’ailes', 'La présence de plumes'],
        'La souris et la chauve-souris ont toutes deux des poils, contrairement au pigeon. Les ailes ne permettent pas ce regroupement : le pigeon et la chauve-souris en ont.'),
    ],
  }),
  lesson('svt-vivant-chaines', 'Suivre la matière dans le vivant', 'arrow', 'order', {
    sequences: [
      {
        title: 'Dans la haie : reconstituer une chaîne alimentaire, de l’aliment à son consommateur',
        steps: ['Feuille de prunellier', 'Chenille qui mange les feuilles', 'Mésange qui mange des chenilles', 'Épervier qui chasse de petits oiseaux'],
        explain: 'Dans une chaîne alimentaire, chaque flèche signifie « est mangé par ». La matière passe d’un organisme au suivant.',
        recall: question('Dans une haie, une chenille mange des feuilles et une mésange mange des chenilles. Quelles flèches suivent le transfert de matière par l’alimentation ?',
          'Feuille → chenille → mésange', ['Mésange → chenille → feuille', 'Chenille → feuille → mésange'],
          'La matière passe de l’aliment à son consommateur : la chenille mange la feuille, puis la mésange mange la chenille.'),
      },
      {
        title: 'Suivre le parcours de l’eau puis son utilisation dans une feuille éclairée',
        steps: ['Eau présente dans le sol', 'Prélèvement de l’eau par les racines', 'Transport de l’eau jusqu’aux feuilles', 'Utilisation d’une partie de l’eau lors de la photosynthèse'],
        explain: 'Dans les feuilles éclairées, la plante utilise de l’eau et du dioxyde de carbone pour fabriquer de la matière organique.',
        recall: question('Une plante a les feuilles éclairées. Le sol sèche et les racines ne prélèvent presque plus d’eau. Quel trajet est interrompu en premier ?',
          'L’entrée d’eau du sol dans les racines', ['La circulation de l’eau des feuilles vers le sol', 'L’entrée de dioxyde de carbone dans les feuilles'],
          'L’eau est prélevée dans le sol par les racines avant d’atteindre les feuilles. Le dioxyde de carbone vient de l’air, par une autre voie.'),
      },
    ],
  }),
], 'Le vivant et son évolution : besoins des organismes, transferts de matière, reproduction sexuée et asexuée, premiers indices de parenté.');

const health = chapter('svt', 'svt-corps-sante', 'Corps humain : alimentation, respiration et santé', 'Ch. 3', [
  lesson('svt-corps-effort', 'Interpréter des données sur le corps', 'heart', 'doc', {
    docs: [
      {
        title: 'Deux mesures avant et après une course',
        text: 'Au repos : 74 battements du cœur et 15 mouvements respiratoires par minute. Juste après une course : 132 battements et 29 mouvements respiratoires par minute. Données fictives.',
        questions: [
          question('Pour cette personne, de combien augmentent les deux fréquences ?',
            'De 58 battements cardiaques et 14 mouvements respiratoires par minute',
            ['De 132 battements cardiaques et 29 mouvements respiratoires par minute', 'De 14 battements cardiaques et 58 mouvements respiratoires par minute'],
            'On soustrait la valeur au repos à celle mesurée après la course : 132 − 74 = 58 pour le cœur et 29 − 15 = 14 pour la respiration.'),
          question('Pourquoi un muscle actif a-t-il besoin de plus de dioxygène ?', 'Pour utiliser davantage de nutriments et obtenir de l’énergie',
            ['Pour transformer le dioxygène en sang', 'Pour fabriquer de l’air dans les poumons'],
            'Lors de l’effort, les cellules musculaires dépensent plus d’énergie ; elles utilisent davantage de dioxygène et de nutriments.'),
          question('Comment le dioxygène des poumons atteint-il les muscles ?', 'Il passe dans le sang, qui circule jusqu’aux muscles',
            ['Les muscles le reçoivent directement par des prolongements de la trachée', 'Il transite par l’estomac'],
            'Le dioxygène passe de l’air des alvéoles pulmonaires vers le sang. La circulation l’achemine ensuite aux organes.'),
        ],
      },
      {
        title: 'Des aliments aux nutriments',
        text: 'On met la même quantité d’amidon dans deux tubes. On ajoute le même volume d’eau dans le premier et de salive dans le second. On les laisse à la même température et pendant la même durée. Seul le tube contenant la salive contient moins d’amidon et davantage de sucres simples à la fin.',
        questions: [
          question('Pourquoi mettre de l’amidon aussi dans le tube sans salive ?', 'Pour savoir si l’amidon se transforme aussi sans salive',
            ['Pour comparer deux quantités de départ différentes', 'Pour trouver la température à laquelle l’amidon se transforme'],
            'Dans le tube témoin, il y a bien de l’amidon, mais pas de salive. Les deux tubes ne diffèrent que par la nature du liquide ajouté.'),
          question('Que montrent la baisse de l’amidon et l’apparition d’autres sucres ?', 'Une substance de la salive aide à transformer l’amidon',
            ['La salive rend seulement l’amidon invisible', 'L’amidon s’évapore dans les deux tubes'],
            'La salive contient une enzyme capable de découper l’amidon en sucres plus simples : c’est un exemple de digestion chimique.'),
          question('Dans quel organe les sucres simples comme le glucose passent-ils principalement dans le sang ?', 'L’intestin grêle',
            ['L’œsophage', 'Le gros intestin'],
            'L’absorption des nutriments se fait surtout à travers la paroi de l’intestin grêle, dont les replis augmentent la surface d’échange.'),
          question('Pourquoi varier les aliments au fil des repas ?', 'Pour couvrir des besoins différents en nutriments',
            ['Parce que le corps utilise un seul nutriment', 'Pour remplacer le besoin de boire de l’eau'],
            'Différents aliments apportent des nutriments en proportions différentes. La variété contribue à couvrir les besoins de l’organisme.'),
        ],
      },
    ],
  }),
  lesson('svt-corps-parcours', 'Remettre les parcours dans l’ordre', 'arrow', 'order', {
    sequences: [
      {
        title: 'Suivre le dioxygène de l’air jusqu’aux cellules musculaires',
        steps: ['Entrée de l’air par le nez ou la bouche', 'Arrivée de l’air dans les alvéoles pulmonaires', 'Passage du dioxygène dans le sang', 'Passage du dioxygène du sang vers les cellules musculaires'],
        explain: 'Le dioxygène passe de l’air au sang dans les poumons, puis du sang aux cellules dans les muscles.',
        recall: question('Dans quel sens le dioxygène traverse-t-il la paroi des alvéoles pendant les échanges respiratoires ?',
          'De l’air des alvéoles vers le sang', ['Du sang vers l’air des alvéoles', 'De l’air des alvéoles vers la trachée'],
          'Le dioxygène de l’air inspiré entre dans le sang au niveau des alvéoles. Le sang le transporte ensuite jusqu’aux organes.'),
      },
      {
        title: 'Suivre une bouchée à travers le début du tube digestif',
        steps: ['Mastication dans la bouche', 'Descente dans l’œsophage', 'Brassage dans l’estomac', 'Poursuite de la digestion dans l’intestin grêle'],
        explain: 'La salive et la mastication commencent la digestion ; elle se poursuit dans l’estomac et dans l’intestin grêle.',
        recall: question('Une bouchée quitte l’estomac après avoir été brassée. Où se poursuit sa digestion ?', 'Dans l’intestin grêle.',
          ['Dans l’œsophage.', 'Directement dans le gros intestin.'],
          'L’œsophage conduit la bouchée vers l’estomac. Après l’estomac, elle atteint l’intestin grêle où la digestion se poursuit.'),
      },
    ],
  }),
], 'Le corps humain et la santé : besoins des muscles à l’effort, digestion, absorption, respiration, circulation et alimentation variée.');

export default [planet, life, health];
