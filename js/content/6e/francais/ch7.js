// French vocabulary progression: word building, meaning in context, then word history.
const bank = (rows) => rows.map(([prompt, choices, explain]) => ({ kind: 'mcq', prompt, choices, answer: 0, explain }));

const FORMATION = bank([
  ['Que signifie « relire » ?', ['Lire de nouveau', 'Lire en secret', 'Lire moins vite'], 'Le préfixe re- indique ici la répétition.'],
  ['Dans « invisible », quel morceau donne un sens contraire ?', ['in-', '-ible', 'vis-'], 'in- marque ici la négation : « invisible » signifie « qu’on ne peut pas voir ».'],
  ['Quel verbe veut dire « faire le contraire de nouer » ?', ['Dénouer', 'Renouer', 'Replier'], 'dé- indique ici que l’on défait l’action.'],
  ['Quel suffixe transforme « tondre » en nom de machine ?', ['-euse dans tondeuse', '-age dans tondage', '-able dans tondable'], '-euse peut désigner ce qui fait l’action, comme une tondeuse.'],
  ['Que signifie « réparable » ?', ['Qu’on peut réparer', 'Qui répare', 'Qui a déjà été réparé'], '-able indique ici la possibilité.'],
  ['Quel mot appartient à la famille de « terre » ?', ['Terrain', 'Terrible', 'Terminer'], 'Un terrain est une étendue de terre ; la ressemblance sonore de « terrible » ne suffit pas.'],
  ['Quel mot appartient à la famille de « dent » ?', ['Dentiste', 'Dedans', 'Danseur'], 'Le dentiste soigne les dents.'],
  ['Quel mot nomme l’action de laver ?', ['Lavage', 'Laveur', 'Lavable'], 'Le suffixe -age permet ici de former un nom d’action.'],
  ['Quel mot désigne une petite maison ?', ['Maisonnette', 'Maisonnée', 'Maison mère'], '-ette exprime ici la petite taille.'],
  ['Quel nom désigne la personne qui joue ?', ['Joueur', 'Jouet', 'Jeu'], '-eur désigne ici la personne qui effectue l’action.'],
  ['Comment « porte-monnaie » est-il formé ?', ['Par composition de « porte » et « monnaie »', 'Par ajout du suffixe « monnaie »', 'Par ajout du préfixe dé-'], '« Porte » et « monnaie » sont deux mots associés pour former un mot composé.'],
  ['Quel nom est composé à partir d’un verbe et d’un nom ?', ['Tire-bouchon', 'Relecture', 'Jardinage'], 'Un tire-bouchon sert à tirer un bouchon.'],
  ['Quel nom désigne ce qui protège du soleil ?', ['Parasol', 'Solarium', 'Insolation'], 'Dans « parasol », para- indique la protection et sol renvoie au soleil.'],
  ['Quel nouveau mot obtient-on avec « sous » et « marin » ?', ['Sous-marin', 'Surmarin', 'Maritime'], 'Le nom « sous-marin » associe « sous » et « marin ».'],
  ['Dans « arc-en-ciel », quels mots désignent une forme et un lieu ?', ['arc et ciel', 'en et ciel', 'arc et en'], 'Le mot composé désigne un arc qui apparaît dans le ciel.'],
]);

const CONTEXTE = bank([
  ['« Nous déjeunons à la terrasse d’un café. » Que désigne « café » ?', ['Un établissement', 'Une tasse', 'Un grain'], 'La terrasse appartient à un établissement où l’on peut consommer.'],
  ['« Elle serre le bouton dans sa main. » Quel indice suggère un objet ?', ['Dans sa main', 'Elle', 'Le'], 'On peut tenir un objet dans sa main.'],
  ['« La tête du cortège avance. » Que désigne « tête » ?', ['L’avant du cortège', 'Une partie du visage', 'Le chef endormi'], 'Le complément « du cortège » oriente vers la position à l’avant.'],
  ['« La feuille du cahier est déchirée. » Quel sens convient ?', ['Page de papier', 'Partie d’un arbre', 'Pâte très fine'], 'Le contexte « du cahier » permet de trancher.'],
  ['« Il dévore ce roman. » Que fait-il ?', ['Il le lit avec avidité', 'Il le mange', 'Il le déchire'], 'Le roman est un livre ; « dévorer » est employé au sens figuré.'],
  ['« Les étoiles brillent cette nuit. » Quel sens de « briller » ?', ['Émettre ou renvoyer de la lumière', 'Réussir très bien', 'Courir vite'], 'Le sujet « les étoiles » indique un phénomène lumineux.'],
  ['Dans « Sam brille en calcul », quel verbe garde l’idée ?', ['Excelle', 'Scintille', 'S’éteint'], 'Ici, « briller » signifie se distinguer par sa réussite.'],
  ['« Cette route est barrée. » Quel mot peut remplacer « barrée » ?', ['Fermée', 'Peinte', 'Allongée'], 'Une voie barrée n’est pas accessible à la circulation.'],
  ['Dans « une réponse sèche », quel mot garde le sens ?', ['Brusque', 'Déshydratée', 'Ensoleillée'], 'Le mot qualifie la manière de répondre, pas l’humidité.'],
  ['Quel mot courant peut remplacer « bagnole » dans un compte rendu ?', ['Voiture', 'Tacot', 'Carrosse'], '« Bagnole » est familier ; « voiture » convient dans un texte courant.'],
  ['Entre camarades, quelle formulation est familière ?', ['On se casse ?', 'Est-il temps de partir ?', 'Pouvons-nous prendre congé ?'], '« Se casser » est un registre familier pour « partir ».'],
  ['Quel mot soutenu remplacerait « habiter » dans « habiter à Paris » ?', ['Résider', 'Déguerpir', 'Travailler'], '« Résider » signifie avoir son domicile quelque part.'],
  ['Dans un article neutre, quel nom remplace « bouquin » dans « Le bouquin est en rayon » ?', ['Livre', 'Pote', 'Bidule'], '« Bouquin » appartient au registre familier ; « livre » est de registre courant.'],
  ['Quelle demande s’adresse poliment à une inconnue ?', ['Pourriez-vous m’indiquer le chemin ?', 'Hé, c’est par où ?', 'Bouge et montre-moi.'], 'La forme au conditionnel et le vouvoiement conviennent ici.'],
  ['« Ce bouquet a un parfum délicat. » Quel sens de « délicat » ?', ['Léger et agréable', 'Difficile à résoudre', 'Qui risque de casser'], 'Le nom « parfum » permet de choisir le sens qui convient.'],
]);

const CONTEXT_CLUES = [
  {
    sentence: 'Le jardinier ramasse les feuilles [tombées du chêne].',
    ask: 'Ici, « feuilles » ne désigne pas du papier. Touche les trois mots qui indiquent d’où elles viennent.',
    explain: 'Le chêne est un arbre : « tombées du chêne » désigne l’origine des feuilles et révèle leur sens.',
  },
  {
    sentence: 'Lina dépose sa souris [près du clavier].',
    ask: 'Touche les trois mots qui orientent vers le sens informatique de « souris ».',
    explain: 'Un clavier sert à utiliser un ordinateur. « Près du clavier » aide donc à comprendre qu’il s’agit d’un accessoire informatique.',
  },
  {
    sentence: '[Les spectateurs applaudissent] quand le rideau tombe.',
    ask: 'Touche le sujet et le verbe qui indiquent que la scène se passe pendant un spectacle.',
    explain: '« Les spectateurs » est le sujet ; « applaudissent » est le verbe. Ces deux indices montrent que le rideau est celui de la scène.',
  },
  {
    sentence: 'Au restaurant, Mahmoud commande une glace [à la vanille].',
    ask: 'Touche les trois mots qui indiquent le parfum de cette glace.',
    explain: '« À la vanille » indique un parfum. La glace est un dessert et non de l’eau gelée : le contexte permet de préciser le sens.',
  },
  {
    sentence: 'Sur le chantier, la grue [soulève des poutres].',
    ask: 'Touche les trois mots qui montrent que « grue » désigne ici une machine et non un oiseau.',
    explain: 'Une grue de chantier soulève de lourdes charges, comme des poutres. Le verbe et son complément permettent de reconnaître ce sens.',
  },
];

const ORIGINES = bank([
  ['En grec ancien, biblion signifie « livre ». Quel mot en garde une trace ?', ['Bibliothèque', 'Bicyclette', 'Biscuit'], 'Dans « bibliothèque », biblio- renvoie aux livres.'],
  ['Télé- signifie « à distance ». Quel mot désigne un instrument pour observer au loin ?', ['Télescope', 'Thermomètre', 'Microscope'], 'Le télescope sert à voir des objets éloignés.'],
  ['En grec ancien, mikros signifie « petit ». À quoi sert un microscope ?', ['À observer de très petits objets', 'À compter les étoiles', 'À entendre plus fort'], 'micro- renvoie ici à la petite taille.'],
  ['Dans « thermomètre », thermo- indique la chaleur. Que mesure l’instrument ?', ['La température', 'La vitesse', 'La longueur'], '-mètre indique ici une mesure.'],
  ['En grec ancien, phônê signifie « voix, son ». Quel mot désigne un appareil pour parler à distance ?', ['Téléphone', 'Télévision', 'Télescope'], '-phone renvoie au son ou à la voix ; télé- à la distance.'],
  ['En grec ancien, gê signifie « terre ». Quel mot sert à nommer l’étude des espaces terrestres et de leurs habitants ?', ['Géographie', 'Géométrie', 'Graphisme'], 'géo- renvoie à la Terre et -graphie à la description.'],
  ['Photo- vient d’un mot grec signifiant « lumière ». Quel mot associe lumière et trace d’une image ?', ['Photographie', 'Géographie', 'Biographie'], 'La photographie enregistre une image à l’aide de la lumière.'],
  ['En grec ancien, bios signifie « vie ». Quel mot désigne le récit de la vie de quelqu’un ?', ['Biographie', 'Bibliographie', 'Calligraphie'], 'bio- renvoie à la vie et -graphie à l’écriture.'],
  ['Que partage « biologie » avec « biographie » ?', ['Un élément qui signifie « vie »', 'Un élément qui signifie « livre »', 'Un élément qui signifie « deux »'], 'Le sens aide à reconnaître bio-, qui n’est pas bi- (« deux »).'],
  ['Le latin aqua signifie « eau ». Quel mot contient cette racine ?', ['Aquarium', 'Arcade', 'Acoustique'], 'Un aquarium est un réservoir d’eau où vivent notamment des poissons.'],
  ['Le latin manus signifie « main ». Quel mot garde cette racine ?', ['Manuel', 'Manteau', 'Mammifère'], 'Une activité manuelle se fait avec les mains.'],
  ['En latin, scribere signifie « écrire ». Quel mot garde une trace de cette origine ?', ['Inscription', 'Inspiration', 'Installation'], 'Une inscription est un texte écrit ou gravé.'],
  ['En grec ancien, khronos signifie « temps ». Quel mot évoque une suite datée ?', ['Chronologie', 'Chorégraphie', 'Chroma'], 'Une chronologie organise des événements dans l’ordre du temps.'],
  ['Quel outil permet de vérifier l’origine d’un mot ?', ['Un dictionnaire étymologique', 'Un atlas', 'Un dictionnaire de rimes'], 'Un dictionnaire étymologique décrit l’histoire des mots.'],
  ['Deux mots se ressemblent. Comment vérifier qu’ils ont la même origine ?', ['Chercher leur étymologie et comparer leurs sens', 'Compter leurs lettres', 'Faire rimer les deux mots'], 'La seule ressemblance ne suffit pas ; le dictionnaire permet de vérifier.'],
]);

export default {
  id: 'fr-ch7', subject: 'francais', title: 'Chapitre 7 – Former et comprendre les mots', short: 'Ch. 7',
  detail: 'Fabrique un carnet de mots : relève un mot dans une lecture, propose un sens à partir du contexte et de sa formation, puis vérifie dans un dictionnaire. Réutilise-le dans une phrase dans un autre contexte.',
  lessons: [
    { id: '6e-fr7-formation', title: 'Familles, dérivation et composition', icon: 'pen', engine: 'quiz', topic: 'Formation des mots', params: { questions: FORMATION, count: 6 } },
    { id: '6e-fr7-contexte', title: 'Sens en contexte et registres', icon: 'book', engine: 'mix', topic: 'Polysémie et registres',
      params: { parts: [
        { engine: 'tagger', params: { items: CONTEXT_CLUES, count: 3 } },
        { engine: 'quiz', params: { questions: CONTEXTE, count: 3 } },
      ] } },
    { id: '6e-fr7-origines', title: 'Les origines des mots', icon: 'file', engine: 'quiz', topic: 'Initiation à l’étymologie', params: { questions: ORIGINES, count: 6 } },
    { id: '6e-fr7-boss', title: 'Défi du chapitre', icon: 'trophy', engine: 'mix', topic: 'Vocabulaire (révision)', boss: true,
      params: { parts: [FORMATION, CONTEXTE, ORIGINES].map((questions) => ({ engine: 'quiz', params: { questions, count: 3 } })) } },
  ],
};
