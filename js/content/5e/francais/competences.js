import { chapter, lesson, question } from '../outils.js';

const reading = chapter('francais', 'fr-lecture', 'Lire, comprendre et interpréter', 'Lecture', [
  lesson('fr-lecture-indices', 'Relier les indices du texte', 'file', 'doc', {
    count: 2,
    docs: [
      {
        title: 'Une place réservée',
        source: 'Texte d’entraînement.',
        text: 'Nina fit glisser son sac sous la table et posa un verre devant la chaise vide. À chaque bruit de pas, elle se retournait vers la porte. Quand Samir entra, elle lui montra la chaise en souriant.',
        questions: [
          question('Que peut-on déduire avant même que Samir entre ?', 'Nina semble attendre quelqu’un.',
            ['Nina s’apprête à rentrer chez elle.', 'Nina craint de perdre son sac.', 'Nina interdit à quiconque de s’asseoir.'],
            'Le verre devant la chaise vide et les regards vers la porte se complètent : deux indices rendent cette interprétation plausible.'),
          question('À qui renvoie « lui » dans la dernière phrase ?', 'À Samir', ['À Nina', 'Au sac', 'Au verre'],
            '« Elle » reprend Nina. « Lui » répond à « à qui montre-t-elle la chaise ? » : à Samir, qui vient d’entrer.'),
        ],
      },
      {
        title: 'Deux trajets pour aller au collège',
        source: 'Textes d’entraînement.',
        text: '<b>Horaire de la ligne 3 :</b> le bus de 7 h 42 passe devant le collège à 7 h 56.<br><b>Témoignage de Lyne :</b> « Je prends le bus quand il pleut. Mais par beau temps, je préfère marcher : je suis plus tranquille. »',
        questions: [
          question('Quel document permet de savoir à quelle heure le bus passe devant le collège ?', 'L’horaire de la ligne 3',
            ['Le témoignage de Lyne', 'Les deux donnent la même heure', 'Aucun des deux'],
            'L’horaire donne une donnée précise et vérifiable. Le témoignage indique ce que Lyne fait ou préfère.'),
          question('Quelle conclusion reste valable pour le seul témoignage de Lyne ?', 'Lyne trouve la marche plus tranquille par beau temps.',
            ['Tous les élèves préfèrent marcher.', 'Le bus est supprimé les jours de beau temps.', 'La marche prend moins de quatorze minutes.'],
            'Le pronom « je » et le verbe « préfère » signalent une expérience personnelle. Le texte ne donne pas la durée de la marche.'),
        ],
      },
    ],
  }),
  lesson('fr-lecture-preuves', 'Le texte le dit-il ?', 'chapters', 'sort', {
    recallPrompt: 'Le texte donne-t-il directement la seconde information, ou faut-il la déduire d’un indice ?',
    bins: [
      { id: 'dit', label: 'Information explicite' },
      { id: 'deduit', label: 'Déduction appuyée sur un indice' },
    ],
    items: [
      { label: '« Le ticket portait la date du 9 juin. » → Le ticket est daté du 9 juin.', bin: 'dit', explain: 'La date figure directement dans la phrase.' },
      { label: '« Les bougies entouraient son prénom sur le gâteau. » → C’est probablement sa fête.', bin: 'deduit', explain: 'Le gâteau, le prénom et les bougies suggèrent une fête sans que le texte l’annonce.' },
      { label: '« Le sentier est fermé jusqu’à lundi. » → Le texte annonce une fermeture.', bin: 'dit', explain: 'Le mot « fermé » donne l’information sans qu’il faille l’inférer.' },
      { label: '« En voyant la vitre fendue, elle a caché son ballon. » → Elle pourrait se croire responsable.', bin: 'deduit', explain: 'On relie son geste et l’état de la vitre. Le texte laisse place à d’autres explications.' },
    ],
  }),
], 'Justifier une interprétation sur des textes courts. À compléter par les œuvres intégrales, les lectures cursives et les groupements de textes de l’année.');

const writing = chapter('francais', 'fr-ecriture', 'Écrire, organiser et réviser un texte', 'Écriture', [
  lesson('fr-ecriture-choix', 'Réécrire pour être compris', 'question', 'quiz', {
    count: 4,
    questions: [
      question('« Inès montre son carnet à Nora. Elle est ravie. » Inès est ravie. Quelle réécriture lève l’ambiguïté ?', 'Ravie, Inès montre son carnet à Nora.',
        ['Inès montre son carnet à Nora. Ravie, elle sourit.', 'Inès montre son carnet à Nora, qui est ravie.', 'Inès montre son carnet à Nora. Celle-ci est ravie.'],
        'Au début de la nouvelle phrase, « Ravie » décrit le sujet « Inès ». « Celle-ci » ou « qui » renverraient ici à Nora.'),
      question('Quelle phrase enrichit le décor sans changer le moment ni l’action de « Le soir, elle entrait dans le village » ?', 'Le soir, elle entrait dans le village aux ruelles étroites.',
        ['Au matin, elle entrait dans le village aux ruelles étroites.', 'Le soir, elle quittait le village aux ruelles étroites.', 'Le soir, elle entrait dans le port aux ruelles étroites.'],
        'L’ajout « aux ruelles étroites » précise le décor. Le moment, l’action et le lieu restent les mêmes.'),
      question('Lina est sortie malgré la pluie. Quel connecteur rend cette opposition explicite ?', 'Il pleuvait. Pourtant, Lina est sortie.',
        ['Il pleuvait. Donc, Lina est sortie.', 'Il pleuvait. En effet, Lina est sortie.', 'Il pleuvait. Par exemple, Lina est sortie.'],
        '« Pourtant » oppose la sortie à ce qu’on pourrait attendre quand il pleut ; « donc » présenterait la sortie comme une conséquence de la pluie.'),
      question('Quel ajout étaye le mieux l’avis « La fin est surprenante » ?', 'Le personnage qu’on croyait parti revient à la dernière page.',
        ['La fin est vraiment très surprenante.', 'Le livre fait beaucoup de pages.', 'Il y a un dessin sur la couverture.'],
        'Cet exemple précis explique en quoi la fin déjoue une attente du lecteur. Répéter son avis ne suffit pas à le justifier.'),
    ],
  }),
  lesson('fr-ecriture-etapes', 'Organiser son brouillon', 'pen', 'order', {
    count: 3,
    sequences: [
      {
        title: 'Préparer un récit à partir de « raconte une rencontre qui change ton personnage ».',
        steps: ['Repérer la contrainte : la rencontre doit transformer le personnage.', 'Choisir la rencontre et prévoir ce qui va changer.', 'Rédiger avec des indices avant et après la rencontre.', 'Relire pour vérifier que la transformation est compréhensible.'],
        explain: 'Repérer la contrainte donne un but à l’écriture. La relecture vérifie ensuite si le lecteur perçoit le changement.',
        recall: question('Dans ton brouillon, Lila ne parle à personne avant sa rencontre avec Nour. Quelle suite montrerait que la rencontre l’a changée ?',
          'Le lendemain, Lila prend l’initiative de proposer son aide à un voisin.', ['Lila rencontre Nour devant une grande porte.', 'Le lendemain, le voisin laisse une lettre devant chez Lila, sans la voir.'],
          'Le changement se voit si Lila agit différemment après la rencontre. Les autres suites ajoutent un événement sans montrer ce qu’elle fait désormais.'),
      },
      {
        title: 'Construire un paragraphe argumenté en partant de l’avis et en terminant par une vérification.',
        steps: ['Énoncer l’avis à défendre.', 'Donner une raison qui soutient cet avis.', 'Illustrer cette raison par un exemple précis.', 'Relire pour vérifier le lien entre l’exemple et l’avis.'],
        explain: 'Une raison explique l’avis ; l’exemple la rend concrète et vérifiable.',
        recall: question('Tu écris : « La fin me touche parce que Zoé retrouve confiance. » Quel exemple précis appuie cette raison ?',
          'Dans la dernière scène, Zoé ose lire son texte devant les autres.', ['Le récit se déroule dans une école.', 'Je trouve vraiment l’histoire émouvante.'],
          'Lire son texte devant les autres est un acte précis qui illustre le regain de confiance de Zoé.'),
      },
      {
        title: 'Réviser une scène de dialogue déjà rédigée.',
        steps: ['Repérer les paroles dont on ne sait pas qui les prononce.', 'Clarifier les changements de locuteur.', 'Relire la nouvelle version à deux voix.'],
        explain: 'La lecture à deux voix permet de vérifier rapidement que les prises de parole sont claires.',
        recall: question('Dans ton dialogue, deux lecteurs ne savent pas qui dit « Je viendrai ». La phrase précédente est dite par Inès ; tu veux que Malik réponde. Quel ajout lève le doute ?',
          '« Je viendrai », répondit Malik.', ['Inès ajouta : « Je viendrai. »', '« Je viendrai », répondit-il, sans autre indice sur la personne.'],
          'L’incise « répondit Malik » précise qui prend la parole après Inès.'),
      },
    ],
  }),
], 'Pour prolonger les ateliers, écris la scène complète, puis fais-la relire à quelqu’un.');

const speaking = chapter('francais', 'fr-oral', 'Écouter, dire et échanger', 'Oral', [
  lesson('fr-oral-voix', 'Faire entendre le sens', 'chat', 'quiz', {
    count: 4,
    questions: [
      question('À voix haute, où marquer une légère pause dans « Quand la cloche sonna, les visiteurs se turent » ?', 'Après « sonna »',
        ['Après « Quand »', 'Après « la »', 'Entre « les » et « visiteurs »'],
        'Une légère pause sépare le groupe qui situe l’action dans le temps de l’action principale. Essaie de lire la phrase sans couper les groupes de mots.'),
      question('Comment préparer une présentation d’une minute sur ton personnage préféré ?', 'Garder trois mots-clés : le personnage, une action, ce qu’elle révèle.',
        ['Apprendre une page entière sans en retenir le plan.', 'Énumérer tous les titres de la collection.', 'Se limiter à donner le nom du personnage.'],
        'Quelques mots-clés organisent la présentation et laissent de la place à un exemple précis, sans imposer de réciter mot à mot.'),
      question('En débat, comment répondre à « C’est un héros parce qu’il gagne » en ouvrant l’échange ?', '« Tu relies le courage à la victoire. Peut-on être courageux et échouer ? »',
        ['« Je ne suis pas d’accord : gagner ne suffit pas. »', '« Je dirais plutôt que c’est le courage qui compte. »', '« Tu veux dire que la victoire suffit. »'],
        'La reformulation montre ce que tu as compris. La question invite ensuite à examiner une autre possibilité.'),
      question('Tu écoutes deux camarades défendre des avis différents. Quelles notes t’aideront à restituer leurs propos ?', 'Chaque avis accompagné de la raison donnée pour le défendre.',
        ['Les hésitations de chaque personne uniquement.', 'Seulement le dernier mot de chaque intervention.', 'Ton avis personnel, même s’ils en donnent un autre.'],
        'En notant avis et raison ensemble, tu peux reformuler les deux interventions sans attribuer à un camarade l’idée de l’autre.'),
    ],
  }),
  lesson('fr-oral-echange', 'Reconnaître les gestes du débat', 'chapters', 'sort', {
    recallPrompt: 'Quel geste aide l’échange dans cette prise de parole ?',
    bins: [
      { id: 'reformule', label: 'Reformuler une idée' },
      { id: 'justifie', label: 'Justifier son avis' },
      { id: 'eclaircit', label: 'Demander une précision' },
    ],
    items: [
      { label: '« Si je t’ai bien comprise, c’est son retour qui t’a surprise. »', bin: 'reformule', explain: 'Tu redis l’idée de l’autre en tes propres mots et tu vérifies ainsi ce que tu as compris.' },
      { label: '« La scène me fait rire parce que le valet donne les ordres. »', bin: 'justifie', explain: '« Parce que » introduit la raison du jugement porté sur la scène.' },
      { label: '« À quelle réplique penses-tu exactement ? »', bin: 'eclaircit', explain: 'La question invite l’autre à préciser le passage auquel il fait référence.' },
      { label: '« Autrement dit, tu trouves le titre trompeur. »', bin: 'reformule', explain: '« Autrement dit » introduit une nouvelle formulation de la même idée.' },
    ],
  }),
], 'Le jeu fait repérer à l’écrit des gestes d’écoute et de prise de parole. Essaie-les ensuite à voix haute.');

const vocabulary = chapter('francais', 'fr-vocabulaire', 'Comprendre et enrichir le vocabulaire', 'Vocabulaire', [
  lesson('fr-vocabulaire-sens', 'Déduire le sens des mots', 'question', 'quiz', {
    count: 4,
    questions: [
      question('Dans « Du large, le phare paraissait minuscule », que signifie « du large » ?', 'Depuis la mer, loin du rivage', ['Depuis une route large', 'Depuis le haut du phare', 'Depuis la plage au pied du phare'],
        '« Le large » désigne ici la mer éloignée de la côte. Le phare paraît petit parce qu’on le voit de loin.'),
      question('Que signifie « prévisible » dans « Le résultat était prévisible » ?', 'Qu’on pouvait prévoir le résultat', ['Qu’on voyait mal le résultat', 'Qu’on pouvait écrire le résultat', 'Qu’on devait cacher le résultat'],
        '« Prévoir » aide à retrouver la famille ; le suffixe « -ible » indique ici une possibilité.'),
      question('Dans « une remarque glaciale », qu’exprime « glaciale » ?', 'Une absence de chaleur dans l’attitude', ['Une température mesurée sous zéro', 'Une difficulté à entendre les mots', 'Un bruit de glace qui se brise'],
        'Le froid physique sert à évoquer au sens figuré une attitude distante ou hostile.'),
      question('Pour préciser « Il regarde l’horizon avec attention », quel verbe traduit le mieux la recherche d’un indice lointain ?', 'scruter', ['apercevoir', 'entrevoir', 'ignorer'],
        '« Scruter » signifie regarder très attentivement pour découvrir quelque chose ; « apercevoir » insiste plutôt sur ce qu’on parvient à voir.'),
    ],
  }),
  lesson('fr-vocabulaire-liens', 'Famille ou champ lexical ?', 'chapters', 'sort', {
    recallPrompt: 'Ces mots ont-ils une base commune ou partagent-ils seulement un thème ?',
    bins: [
      { id: 'famille', label: 'Même famille de mots' },
      { id: 'champ', label: 'Même thème, familles différentes' },
    ],
    items: [
      { label: 'terre · terrain · terrestre', bin: 'famille', explain: 'Les mots ont une base commune liée à « terre » et un lien de sens.' },
      { label: 'tempête · embruns · boussole', bin: 'champ', explain: 'Ces mots évoquent un voyage en mer, mais ils ne sont pas formés à partir d’une même base.' },
      { label: 'plume · plumage · déplumer', bin: 'famille', explain: 'On reconnaît la base « plum- ». Les affixes ajoutent ou modifient une partie du sens.' },
      { label: 'comédien · rideau · réplique', bin: 'champ', explain: 'Ces mots renvoient à la scène de théâtre et appartiennent à des familles différentes.' },
    ],
  }),
]);

const spelling = chapter('francais', 'fr-orthographe', 'Maîtriser les accords et l’orthographe des mots', 'Orthographe', [
  lesson('fr-orthographe-accords', 'Repérer ce qui commande l’accord', 'pen', 'tagger', {
    count: 5,
    items: [
      { sentence: 'Au fond du jardin poussent [deux rosiers].', ask: 'Touche tout le groupe sujet qui impose le pluriel de « poussent ».', wrong: ['Au fond du jardin', 'rosiers', 'du jardin'], explain: 'Remets le sujet devant : « deux rosiers poussent ». Le sujet inversé commande le pluriel.' },
      { sentence: 'La [couverture] de ces romans brille sous la lampe.', ask: 'Touche le nom noyau du sujet qui explique le singulier de « brille ».', wrong: ['romans', 'lampe'], explain: 'C’est la couverture qui brille. Le nom noyau du sujet est singulier, même si « romans » est pluriel.' },
      { sentence: '[Les lettres] sont enfin arrivées.', ask: 'Touche le groupe sujet avec lequel « arrivées » s’accorde.', wrong: ['lettres', 'Les lettres sont'], explain: 'Avec « être », le participe passé s’accorde avec le sujet « les lettres » : féminin pluriel.' },
      { sentence: 'Le guide a rangé [ses cartes].', ask: 'Touche le groupe complément d’objet qui vient après « a rangé ».', wrong: ['cartes', 'Le guide'], explain: 'Le verbe est au passé composé avec « avoir ». Le COD « ses cartes » vient après le verbe : le participe ne s’accorde pas avec lui.' },
      { sentence: 'De longues [ombres] traversaient la place.', ask: 'Touche le nom avec lequel « longues » s’accorde.', wrong: ['place', 'De longues ombres'], explain: 'L’adjectif se rapporte à « ombres », nom féminin pluriel : « longues ».' },
    ],
  }),
  lesson('fr-orthographe-mots', 'Vérifier l’orthographe lexicale', 'question', 'quiz', {
    count: 4,
    questions: [
      question('Quel mot de la même famille aide à retrouver le « d » muet de « retard » ?', 'retarder',
        ['rarement', 'retour', 'rentrer'], 'Dans « retarder », on entend le « d ». Chercher un mot apparenté peut aider à retrouver une lettre muette.'),
      question('Comment compléter « Depuis …, elle nourrit les oiseaux » ?', 'longtemps', ['longtemp', 'lontemps', 'long-temps'],
        '« Longtemps » s’écrit en un seul mot : on y retrouve « long » et « temps », y compris leurs lettres finales.'),
      question('Quelle graphie convient à « Elle a dû … les consignes » ?', 'relire', ['re-lire', 'rellire', 'relyre'],
        'Le préfixe « re- » signifie ici « de nouveau ». Il se soude à « lire » : « relire ».'),
      question('Quel mot convient à « Elle aime ce livre et le lit … » ?', 'souvent', ['souvents', 'souvant', 'souven'],
        'L’adverbe « souvent » est invariable : il se termine toujours par « -ent », quel que soit le sujet du verbe.'),
    ],
  }),
]);

const grammar = chapter('francais', 'fr-grammaire', 'Analyser la phrase et les formes verbales', 'Grammaire', [
  lesson('fr-grammaire-groupes', 'Repérer les fonctions', 'target', 'tagger', {
    count: 6,
    items: [
      { sentence: '[Le départ des bateaux] inquiète Lina.', ask: 'Touche tout le groupe sujet de « inquiète ».', wrong: ['Le départ', 'des bateaux', 'Lina'], explain: 'C’est le départ des bateaux qui inquiète Lina. Le nom noyau « départ » commande le singulier du verbe.' },
      { sentence: 'Le guide déplie [sa carte] pour trouver le refuge.', ask: 'Touche tout le complément d’objet direct de « déplie ».', wrong: ['Le guide', 'pour trouver le refuge', 'le refuge'], explain: 'On peut dire « le guide la déplie ». Le groupe « sa carte » complète directement le verbe.' },
      { sentence: 'Lina pense [à son départ] depuis plusieurs jours.', ask: 'Touche tout le complément d’objet indirect de « pense ».', wrong: ['son départ', 'depuis plusieurs jours', 'Lina'], explain: 'Lina pense à quoi ? À son départ. « À » introduit le complément demandé par ce sens du verbe « penser ».' },
      { sentence: '[Chaque matin], le bateau traverse le détroit.', ask: 'Touche tout le complément circonstanciel de temps.', wrong: ['matin', 'le bateau', 'le détroit'], explain: '« Chaque matin » situe l’action dans le temps. On peut le déplacer : « Le bateau traverse le détroit chaque matin. »' },
      { sentence: 'Les randonneuses semblent [fatiguées] après la montée.', ask: 'Touche l’attribut du sujet.', wrong: ['Les randonneuses', 'après la montée', 'semblent fatiguées'], explain: 'Le verbe « semblent » relie l’adjectif au sujet. « Fatiguées » indique l’état des randonneuses.' },
      { sentence: 'Le carnet [de voyage] est resté sur la table.', ask: 'Touche tout le complément du nom « carnet ».', wrong: ['voyage', 'Le carnet de voyage', 'sur la table'], explain: '« De voyage » précise le type de carnet. Ce groupe complète le nom, tandis que « sur la table » indique le lieu.' },
    ],
  }),
  lesson('fr-grammaire-phrases', 'Types de phrases, propositions et temps', 'question', 'quiz', {
    count: 6,
    questions: [
      question('« Je me demande pourquoi le batelier hésite. » Comment poser la même question directement au narrateur, avec inversion du sujet et du verbe ?',
        'Pourquoi le batelier hésite-t-il ?', ['Pourquoi le batelier hésite ?', 'Pourquoi le batelier hésite-il ?', 'Le batelier hésite-t-il ?'],
        'On garde « pourquoi » pour demander une raison. Avec le groupe sujet « le batelier », on reprend celui-ci après le verbe par « -t-il ».'),
      question('Comment les deux propositions sont-elles reliées dans « Le soir tombait et la brume se levait » ?', 'Par coordination', ['Par juxtaposition', 'Par subordination', 'Par un pronom relatif'],
        'Les verbes conjugués « tombait » et « se levait » appartiennent à deux propositions. La conjonction « et » les coordonne.'),
      question('Dans « Le train part, les quais se vident », comment les propositions sont-elles reliées ?', 'Par juxtaposition', ['Par coordination', 'Par subordination', 'Par un adverbe de temps'],
        'Une virgule suffit ici à placer les deux propositions côte à côte : aucun mot de liaison ne les relie.'),
      question('La nuit tombe. C’est la raison pour laquelle nous rentrons. Quelle reformulation conserve ce lien de cause ?', 'Nous rentrons parce que la nuit tombe.', ['La nuit tombe parce que nous rentrons.', 'Nous rentrons bien que la nuit tombe.'],
        '« Parce que » introduit la cause : la tombée de la nuit explique le retour. Inverser les propositions change la cause ; « bien que » marque une concession.'),
      question('Dans « La neige tombait quand le train entra en gare », quel verbe donne l’arrière-plan ?', 'tombait', ['entra', 'entrer', 'tomba'],
        'L’imparfait décrit une situation en cours. Le passé simple « entra » présente l’événement qui survient dans cette situation.'),
      question('« Quand elle ouvrit la porte, ils avaient déjà quitté la maison. » Quelle action est la plus ancienne ?', 'Ils ont quitté la maison.', ['Elle a ouvert la porte.', 'Les deux actions sont simultanées.', 'Le texte ne permet pas de savoir.'],
        'Le plus-que-parfait (« avaient quitté ») situe le départ avant un autre événement passé (« ouvrit »).'),
    ],
  }),
]);

export default [reading, writing, speaking, vocabulary, spelling, grammar];
