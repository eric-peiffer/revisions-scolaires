import { chapter, lesson, question } from '../outils.js';

const planet = chapter('svt', 'svt-planete', 'Planète Terre, environnement et risques', 'Ch. 1', [
  lesson('svt-planete-enqueter', 'Lire des indices sur les risques', 'mountain', 'doc', {
    docs: [
      {
        title: 'Une côte en zone sismique',
        text: 'Sur une carte mondiale, de nombreux foyers de séismes dessinent des bandes étroites. Des volcans se trouvent aussi le long de certaines de ces bandes. Dans l’une d’elles, deux communes subissent des secousses comparables. L’une est plus peuplée et ses bâtiments résistent moins bien.',
        questions: [
          question('À quoi correspondent souvent les bandes où les séismes se concentrent ?', 'Aux limites des plaques tectoniques',
            ['Aux frontières des pays', 'Aux contours des déserts'],
            'De nombreux séismes se produisent dans les zones où les plaques se rapprochent, s’écartent ou coulissent l’une contre l’autre.'),
          question('Quel second indice de la dynamique interne de la Terre la carte présente-t-elle ?', 'La répartition des volcans',
            ['La répartition des habitants', 'La hauteur des bâtiments'],
            'Le volcanisme révèle la remontée de magma vers la surface. Comme les séismes, de nombreux volcans se trouvent près de limites de plaques.'),
          question('À secousses comparables, quelle commune risque le plus de dégâts ?', 'La plus peuplée, dont les bâtiments résistent moins bien',
            ['La moins peuplée, par définition', 'Les dégâts sont toujours identiques'],
            'Les dommages dépendent aussi de ce qui est exposé et de sa vulnérabilité : une même secousse ne fait pas les mêmes dégâts partout.'),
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
      question('Une chauve-souris et une souris ont des poils ; un pigeon a des plumes. Quel caractère rapproche ici souris et chauve-souris ?',
        'La présence de poils', ['La capacité à voler', 'La présence de plumes'],
        'On regroupe les êtres vivants en s’appuyant sur leurs caractères partagés. Les poils sont un caractère des mammifères.'),
    ],
  }),
  lesson('svt-vivant-chaines', 'Suivre la matière dans le vivant', 'arrow', 'order', {
    sequences: [
      {
        title: 'Dans la haie : reconstituer une chaîne alimentaire, de l’aliment à son consommateur',
        steps: ['Feuille de prunellier', 'Chenille qui mange les feuilles', 'Mésange qui mange des chenilles', 'Épervier qui chasse de petits oiseaux'],
        explain: 'Dans une chaîne alimentaire, chaque flèche signifie « est mangé par ». La matière passe d’un organisme au suivant.',
      },
      {
        title: 'Suivre le parcours de l’eau puis son utilisation dans une feuille éclairée',
        steps: ['Eau présente dans le sol', 'Prélèvement de l’eau par les racines', 'Transport de l’eau jusqu’aux feuilles', 'Utilisation d’une partie de l’eau lors de la photosynthèse'],
        explain: 'Dans les feuilles éclairées, la plante utilise de l’eau et du dioxyde de carbone pour fabriquer de la matière organique.',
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
          question('Comment évolue la fréquence respiratoire de cette personne ?', 'Elle augmente de 14 mouvements par minute',
            ['Elle baisse de 14 mouvements par minute', 'Elle reste à 15 mouvements par minute'],
            'On compare les deux mesures : 29 − 15 = 14 mouvements respiratoires de plus par minute.'),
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
        text: 'Dans une petite expérience, on mélange de l’amidon à de l’eau dans un tube et à de la salive dans un autre. À la même température, seul le tube contenant la salive voit la quantité d’amidon diminuer et des sucres plus simples apparaître.',
        questions: [
          question('Quel est le rôle du tube avec de l’eau seule ?', 'Servir de témoin pour isoler l’effet de la salive',
            ['Mesurer la fréquence cardiaque', 'Accélérer la transformation dans l’autre tube'],
            'En comparant les deux tubes placés à la même température, on peut relier la transformation observée à la présence de salive.'),
          question('Que montrent la baisse de l’amidon et l’apparition d’autres sucres ?', 'Une substance de la salive aide à transformer l’amidon',
            ['La salive rend seulement l’amidon invisible', 'L’amidon s’évapore dans les deux tubes'],
            'La salive contient une enzyme capable de découper l’amidon en sucres plus simples : c’est un exemple de digestion chimique.'),
          question('Dans quel organe la plupart des nutriments passent-ils dans le sang ?', 'L’intestin grêle',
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
        steps: ['Entrée de l’air par le nez ou la bouche', 'Arrivée de l’air dans les alvéoles pulmonaires', 'Passage du dioxygène dans le sang', 'Arrivée du sang riche en dioxygène dans les muscles'],
        explain: 'La respiration renouvelle l’air des poumons, et le sang transporte le dioxygène jusqu’aux organes.',
      },
      {
        title: 'Suivre une bouchée à travers le début du tube digestif',
        steps: ['Mastication dans la bouche', 'Descente dans l’œsophage', 'Brassage dans l’estomac', 'Poursuite de la digestion dans l’intestin grêle'],
        explain: 'La salive et la mastication commencent la digestion ; elle se poursuit dans l’estomac et dans l’intestin grêle.',
      },
    ],
  }),
], 'Le corps humain et la santé : besoins des muscles à l’effort, digestion, absorption, respiration, circulation et alimentation variée.');

export default [planet, life, health];
