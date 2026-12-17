import { chapter, document, lesson, order, question, quiz, sort, tag, words } from './outils.js';

const subject = 'francais';

// Programme de français du cycle 4 (BO n° 31 du 30 juillet 2020, annexe 3) : entrées littéraires de 3e
// et questionnement complémentaire, puis les exercices écrits du brevet (questions sur un texte,
// grammaire, réécriture, dictée, rédaction). Banque de révision ludique, pas une simulation d'épreuve.
export default [
  chapter(subject, 'fr-se-raconter', 'Se raconter, se représenter', 'Se raconter',
    'Autobiographie, mémoires, journal et autoportrait : le pacte autobiographique, le regard de l’adulte sur l’enfant qu’il a été et les raisons d’écrire sur soi.', [
      document('fr-se-raconter-textes', 'Lire des écritures de soi', [
        {
          title: 'Un projet sans exemple',
          source: 'Jean-Jacques Rousseau, Les Confessions, livre I (rédigé à partir de 1765, publié en 1782) — début.',
          text: 'Je forme une entreprise qui n’eut jamais d’exemple, et dont l’exécution n’aura point d’imitateur. Je veux montrer à mes semblables un homme dans toute la vérité de la nature ; et cet homme, ce sera moi.',
          questions: [
            question('Quel est le projet annoncé par Rousseau ?', 'Faire de lui-même le sujet d’un récit sincère', ['Raconter la vie d’un héros imaginaire', 'Défendre une idée sans raconter sa vie'], '« Cet homme, ce sera moi » désigne Rousseau comme le sujet de son récit ; « dans toute la vérité » annonce son engagement de sincérité.'),
            question('Pourquoi la chute « ce sera moi » produit-elle un effet fort ?', 'Le mot « moi » est retardé et placé en fin de phrase', ['Le pronom « moi » ouvre la phrase', 'L’auteur ne se nomme jamais'], 'Rousseau parle d’abord d’« un homme » de façon générale, puis révèle en dernier qu’il s’agit de lui : cette attente met le « moi » en valeur.'),
            question('Que promet l’expression « dans toute la vérité de la nature » ?', 'La sincérité, même sur ses défauts', ['Une description de paysages', 'Un récit inventé mais vraisemblable'], 'L’autobiographe s’engage à dire la vérité sur lui-même : c’est ce que Philippe Lejeune appellera le « pacte autobiographique ».'),
          ],
        },
        {
          title: 'Un livre de bonne foi',
          source: 'Michel de Montaigne, Essais, « Au lecteur » (1580) — graphie modernisée.',
          text: 'C’est ici un livre de bonne foi, lecteur. […] Je veux qu’on m’y voie en ma façon simple, naturelle et ordinaire, sans contention et artifice : car c’est moi que je peins. […] Ainsi, lecteur, je suis moi-même la matière de mon livre.',
          questions: [
            question('À qui Montaigne s’adresse-t-il directement ?', 'Au lecteur', ['À un roi', 'À un personnage de roman'], 'L’apostrophe « lecteur » crée un dialogue : l’écrivain établit un contrat de confiance avec celui qui le lit.'),
            question('Quelle métaphore Montaigne utilise-t-il pour son écriture ?', 'Celle du peintre qui fait son portrait', ['Celle du soldat qui part au combat', 'Celle du marin perdu en mer'], '« C’est moi que je peins » : écrire sur soi revient à faire son autoportrait par les mots.'),
            question('Que signifie « je suis moi-même la matière de mon livre » ?', 'Le sujet du livre est l’auteur lui-même', ['Le livre est fabriqué avec du papier', 'L’auteur a écrit un traité de physique'], 'La « matière » désigne ici le sujet traité : les Essais explorent la pensée et la personnalité de Montaigne.'),
          ],
        },
        {
          title: 'Le regard de l’adulte',
          source: 'Texte d’entraînement écrit pour cette activité.',
          text: 'J’avais neuf ans et je croyais que le grenier de ma grand-mère contenait tous les trésors du monde. Aujourd’hui, je sais qu’il n’y avait là que des malles poussiéreuses et des journaux jaunis ; pourtant, quand j’y repense, je sens encore battre le cœur de l’enfant que j’étais.',
          questions: [
            question('Quels sont les deux temps de la vie mis en relation ?', 'L’enfance et l’âge adulte du narrateur', ['La jeunesse de la grand-mère et sa vieillesse', 'Le passé lointain et un futur imaginé'], 'L’imparfait (« j’avais », « je croyais ») évoque l’enfant ; le présent (« je sais ») exprime le regard du narrateur adulte qui écrit.'),
            question('Quelle est la valeur du présent dans « Aujourd’hui, je sais » ?', 'Un présent d’énonciation : le moment où le narrateur écrit', ['Un présent de vérité générale', 'Un présent de narration qui rend le passé vivant'], 'Le présent d’énonciation correspond au moment de l’écriture : il marque la distance avec les souvenirs racontés à l’imparfait.'),
            question('Que montre le mot « pourtant » ?', 'Malgré la lucidité de l’adulte, l’émotion d’enfant demeure', ['L’adulte se moque de l’enfant', 'Le grenier contenait vraiment des trésors'], 'Ce connecteur d’opposition souligne la double voix de l’autobiographie : l’adulte corrige l’illusion, mais garde l’émotion intacte.'),
          ],
        },
      ]),
      quiz('fr-se-raconter-notions', 'Les genres de l’écriture de soi', [
        question('Dans une autobiographie, qui sont l’auteur, le narrateur et le personnage principal ?', 'Une seule et même personne', ['Trois personnes différentes', 'L’auteur et le narrateur seulement'], 'C’est la définition retenue par Philippe Lejeune : l’identité entre auteur, narrateur et personnage, avec un engagement de vérité.'),
        question('Quelle différence entre des mémoires et une autobiographie ?', 'Les mémoires insistent sur les événements historiques vécus', ['Les mémoires sont toujours en vers', 'Les mémoires racontent une vie imaginaire'], 'Le mémorialiste témoigne d’une époque dont il a été acteur ou témoin, alors que l’autobiographe se concentre sur la construction de sa personnalité.'),
        question('Comment appelle-t-on un récit où l’auteur s’inspire de sa vie mais change les noms et invente des épisodes ?', 'Un roman autobiographique', ['Un journal intime', 'Un éloge funèbre'], 'Le roman autobiographique mélange souvenirs réels et fiction : le pacte de vérité n’est plus garanti.'),
        question('Quel trait caractérise le journal intime ?', 'Des entrées souvent datées, écrites au fil des jours', ['Un récit rétrospectif qui retrace toute une enfance', 'Un portrait de soi organisé par thèmes'], 'L’auteur du journal écrit au fil des événements, sans connaître leur suite. L’autobiographe, lui, revient sur ce qu’il a déjà vécu.'),
        question('Qu’est-ce que le « pacte autobiographique » ?', 'L’engagement de l’auteur à dire la vérité sur lui-même', ['Un contrat signé avec l’éditeur', 'Une promesse de finir le livre à temps'], 'Le lecteur accepte de croire le récit parce que l’auteur s’engage à être sincère, souvent dès le début du livre.'),
        question('Pourquoi un autobiographe écrit-il souvent « je ne me souviens plus très bien » ?', 'Pour reconnaître les limites de sa mémoire', ['Pour montrer qu’il invente tout', 'Pour changer de narrateur'], 'Avouer les failles de la mémoire est une manière d’être honnête : c’est une marque de sincérité.'),
        question('Lequel de ces motifs peut conduire un auteur à raconter sa propre vie ?', 'Mieux se comprendre et témoigner', ['Effacer toute trace de son expérience', 'Rapporter des faits sans évoquer son expérience'], 'On peut écrire sur soi pour se connaître, se justifier, garder une trace ou témoigner. Plusieurs motifs peuvent se mêler dans un même récit.'),
        question('Qu’est-ce qu’un autoportrait en peinture ?', 'Un portrait que l’artiste fait de lui-même', ['Le portrait d’une voiture', 'Le portrait d’un roi par son peintre'], 'Comme l’autobiographie, l’autoportrait est une représentation de soi : le programme invite à comparer textes et images.'),
        question('Dans « je me revois, petit, courant dans la cour », quelle expression signale le souvenir ?', '« je me revois »', ['« courant dans la cour »', '« petit »'], '« Je me revois » signale que le narrateur évoque un souvenir. Le mot « petit » précise son âge dans la scène remémorée.'),
      ]),
      words('fr-se-raconter-phrases', 'Construire une phrase d’analyse', [
        ['Reconstitue la définition de l’autobiographie.', 'L’auteur raconte sa propre vie avec sincérité.', 'On parle d’autobiographie quand l’auteur, le narrateur et le personnage sont une même personne qui s’engage à dire vrai.', {
          extra: ['invente'],
          review: question('Quelle phrase définit l’autobiographie ?', 'L’auteur raconte sa propre vie avec sincérité.', ['Le narrateur raconte la vie d’un personnage inventé.', 'L’auteur raconte la vie d’une personne célèbre qu’il a connue.']),
        }],
        ['Reconstitue la phrase d’analyse qui dit ce que marque le présent.', 'Le présent marque le moment de l’écriture.', 'Dans un récit autobiographique, le présent d’énonciation s’oppose aux temps du passé qui racontent les souvenirs.', {
          extra: ['passé'],
          review: question('Dans un récit autobiographique, quelle phrase décrit le présent d’énonciation ?', 'Le présent marque le moment de l’écriture.', ['L’imparfait marque le moment de l’écriture.', 'Le présent marque toujours le moment de l’enfance racontée.']),
        }],
        ['Reconstitue une phrase d’analyse sur le regard porté sur l’enfance, où « adulte » qualifie le narrateur.', 'Le narrateur adulte commente l’enfant qu’il était.', 'L’autobiographie fait entendre deux voix : celle de l’enfant qui vit les événements et celle de l’adulte qui les juge.', {
          extra: ['deviendra.'],
          review: question('Quelle phrase décrit le double regard de l’autobiographie ?', 'Le narrateur adulte commente l’enfant qu’il était.', ['L’enfant commente l’adulte qu’il deviendra.', 'Le narrateur adulte raconte son enfance sans jamais la juger.']),
        }],
        ['Reconstitue la phrase sur les mémoires.', 'Les mémoires témoignent d’une époque historique.', 'Le mémorialiste raconte sa vie en la reliant aux grands événements dont il a été témoin.', {
          review: question('Quelle phrase distingue les mémoires de l’autobiographie ?', 'Les mémoires témoignent d’une époque historique.', ['Les mémoires racontent surtout la vie intérieure de l’enfant.', 'Les mémoires sont écrits par un témoin extérieur à la vie racontée.']),
        }],
        ['Reconstitue une phrase de rédaction autobiographique.', 'Je me souviens encore de ce premier jour.', 'Un verbe de souvenir et un indicateur de temps installent le récit de soi.', {
          extra: ['souvient'],
          review: question('Quelle phrase de rédaction autobiographique est correctement écrite ?', 'Je me souviens encore de ce premier jour.', ['Je me souvient encore de ce premier jour.', 'Je me souviens encore ce premier jour.']),
        }],
      ]),
    ], [
      tag('fr-se-raconter-indices', 'Repérer les indices du récit de soi', [
        ['[Maintenant], je souris en repensant à ma première rentrée.', 'Touche l’indicateur du moment où le narrateur écrit.', '« Maintenant » situe le commentaire au présent, par opposition au souvenir.', ['souris', 'repensant', 'première']],
        ['Enfant, [je] prenais le grenier pour un château.', 'Touche le pronom qui désigne à la fois le narrateur et l’enfant.', 'Le même « je » désigne la personne qui raconte et le personnage dont elle raconte l’enfance.', ['Enfant', 'grenier', 'château']],
        ['Il me semble que la lettre est arrivée en mars, [mais je reste incertaine].', 'Touche tous les mots du dernier groupe, introduit par « mais », qui reconnaît un doute.', 'L’autrice indique la limite de sa mémoire au lieu de présenter la date comme certaine.', ['Il me semble', 'la lettre est arrivée en mars', 'je reste incertaine']],
      ]),
    ]),

  chapter(subject, 'fr-denoncer', 'Dénoncer les travers de la société', 'Dénoncer',
    'Satire, ironie, fable et poésie engagée : comprendre comment un texte critique la société et convainc son lecteur.', [
      document('fr-denoncer-textes', 'Analyser des textes qui dénoncent', [
        {
          title: 'Le travail des enfants',
          source: 'Victor Hugo, Les Contemplations, « Melancholia » (1856) — extrait.',
          text: 'Où vont tous ces enfants dont pas un seul ne rit ?<br>Ces doux êtres pensifs que la fièvre maigrit ?<br>Ces filles de huit ans qu’on voit cheminer seules ?<br>Ils s’en vont travailler quinze heures sous des meules ;',
          questions: [
            question('Quel abus Victor Hugo dénonce-t-il ?', 'Le travail des enfants', ['La guerre', 'La peine de mort'], 'Les enfants de huit ans qui travaillent « quinze heures » rappellent le travail des enfants dans les usines du XIXe siècle.'),
            question('Quel est l’effet des questions successives ?', 'Elles interpellent le lecteur et suscitent son indignation', ['Elles montrent que le poète ignore la réponse', 'Elles annoncent une comédie'], 'Les questions rhétoriques obligent le lecteur à regarder la réalité : le poète cherche à émouvoir pour convaincre.'),
            question('Quel registre domine dans ces vers ?', 'Le registre pathétique', ['Le registre comique', 'Le registre fantastique'], 'La fièvre, la maigreur et la tristesse des enfants cherchent à susciter la pitié : c’est le registre pathétique.'),
          ],
        },
        {
          title: 'Le prix du sucre',
          source: 'Voltaire, Candide ou l’Optimisme (1759), chapitre XIX — passage reformulé, dernière phrase citée.',
          text: 'Candide et son valet rencontrent près de Surinam un homme esclavisé à qui il manque une jambe et une main. L’homme explique calmement qu’on lui a coupé la main parce que son doigt s’était pris dans la meule du moulin à sucre, et la jambe parce qu’il avait tenté de s’enfuir. Il conclut : « C’est à ce prix que vous mangez du sucre en Europe. »',
          questions: [
            question('Quelle pratique Voltaire dénonce-t-il ?', 'L’esclavage dans les colonies', ['La vie de cour à Versailles', 'Les dangers de la navigation'], 'Les mutilations infligées dans une plantation de canne à sucre révèlent la cruauté du système esclavagiste.'),
            question('Quel lien la dernière phrase établit-elle ?', 'Elle relie le sucre consommé en Europe aux violences de l’esclavage', ['Elle attribue les violences à un accident sans rapport avec le sucre', 'Elle explique pourquoi le sucre produit en Europe est rare'], 'Dans le dialogue, « vous » s’adresse à Candide et à son compagnon. La mention de l’Europe interpelle aussi le lecteur : sa consommation est liée à cette exploitation.'),
            question('Pourquoi le ton calme de l’homme rend-il la scène plus forte ?', 'Le contraste entre le calme et l’horreur fait réagir le lecteur', ['Il prouve que la scène est drôle', 'Il montre que l’homme approuve son sort'], 'Le récit sans plainte des violences crée un décalage saisissant : Voltaire laisse le lecteur s’indigner lui-même.'),
          ],
        },
        {
          title: 'Un portrait satirique',
          source: 'Texte d’entraînement écrit pour cette activité, à la manière des Caractères de La Bruyère.',
          text: 'Arsène entre dans le salon comme on monte sur un trône. Il parle haut, coupe la parole, rit le premier de ses propres plaisanteries et ne demande jamais de nouvelles de personne. Il est riche : on l’écoute ; on le trouve même spirituel.',
          questions: [
            question('Quels comportements le portrait d’Arsène tourne-t-il en ridicule ?', 'Son arrogance et la complaisance envers les riches', ['Sa timidité et le manque de patience de ses hôtes', 'Son avarice et la générosité de ses hôtes'], 'Arsène accapare la parole comme s’il régnait sur le salon. On lui prête de l’esprit parce qu’il est riche : la satire vise aussi son entourage.'),
            question('Quelle figure de style dans « comme on monte sur un trône » ?', 'Une comparaison', ['Une anaphore', 'Un oxymore'], 'L’outil « comme » rapproche son entrée de celle d’un roi : l’image grossit son orgueil.'),
            question('Pourquoi le mot « même » rend-il le compliment ironique ?', 'Il souligne le décalage entre le portrait d’Arsène et l’esprit qu’on lui prête', ['Il indique que le narrateur partage sans réserve l’avis du salon', 'Il souligne que les autres convives sont encore plus spirituels'], 'Le texte vient de montrer un homme qui rit de ses propres plaisanteries. « Même » souligne combien le jugement du salon paraît surprenant, et la mention de sa richesse en donne la clé.'),
          ],
        },
      ]),
      quiz('fr-denoncer-procedes', 'Les procédés de la dénonciation', [
        question('Comment une antiphrase peut-elle produire un effet ironique ?', 'Elle fait entendre le contraire de ce que les mots semblent dire', ['Elle grossit un défaut en le nommant directement', 'Elle rapproche deux éléments grâce au mot « comme »'], 'Un éloge apparent peut cacher un reproche. L’antiphrase est l’un des procédés de l’ironie : le contexte aide le lecteur à saisir le décalage.'),
        question('Quel genre bref associe souvent un récit à une morale ?', 'La fable', ['Le sonnet lyrique', 'Le portrait satirique'], 'La fable met en scène des personnages, souvent des animaux, pour transmettre une leçon sur la société. La morale peut précéder le récit, le suivre ou rester implicite.'),
        question('Comment appelle-t-on un texte qui se moque des mœurs ou des institutions ?', 'Une satire', ['Une élégie', 'Une épopée'], 'La satire ridiculise les vices d’une époque pour les corriger ou les dénoncer.'),
        question('Dans l’analyse d’un texte engagé, à quoi servent principalement un raisonnement et un appel à la pitié ?', 'Le raisonnement cherche à convaincre ; l’appel à la pitié cherche à persuader', ['Le raisonnement cherche à persuader par l’émotion ; l’appel à la pitié cherche à convaincre par la logique', 'Les deux procédés s’appuient uniquement sur un raisonnement logique'], 'On distingue souvent, pour analyser un texte, ce qui sollicite la raison et ce qui touche les émotions. Les textes engagés combinent fréquemment les deux.'),
        question('Quel est l’intérêt d’un apologue (fable, conte philosophique) pour dénoncer ?', 'Faire passer une critique à travers un récit plaisant', ['Éviter toute leçon', 'Raconter uniquement des faits réels'], 'Le récit divertit, ce qui rend la leçon plus facile à recevoir et parfois permet d’échapper à la censure.'),
        question('Dans « Quelle belle justice, qui envoie les pauvres en prison ! », quel procédé repère-t-on ?', 'L’antiphrase ironique', ['La personnification', 'L’allitération'], 'Le mot « belle » signifie ici l’inverse : l’auteur juge cette justice injuste.'),
        question('Quel registre cherche à provoquer la pitié ?', 'Le pathétique', ['Le comique', 'Le merveilleux'], 'Le pathétique émeut le lecteur par la souffrance des victimes.'),
        question('À quoi sert une hyperbole dans un texte critique ?', 'Grossir un défaut pour le rendre visible', ['Atténuer une idée', 'Marquer une date précise'], 'L’exagération met en relief ce qui est dénoncé, souvent avec un effet comique ou choquant.'),
        question('Quel connecteur introduit une concession ?', '« certes »', ['« donc »', '« d’abord »'], '« Certes… mais » reconnaît une idée adverse avant de la réfuter : c’est un outil de l’argumentation.'),
      ]),
      order('fr-denoncer-argumenter', 'Organiser une argumentation', [
        { title: 'Construis ce paragraphe : pars de l’argument, puis appuie-le sur un exemple que tu expliques.', steps: ['La satire peut rendre un abus visible.', 'Par exemple, dans Candide, le sucre est lié aux mutilations d’un homme esclavisé.', 'Ce contraste montre la violence que masque un produit de consommation ordinaire.'], explain: '« Par exemple » introduit le cas précis ; « ce contraste » reprend le rapprochement entre le sucre et les mutilations pour expliquer en quoi le passage dénonce un abus.' },
        { title: 'Ordonne les étapes d’une introduction de réflexion.', steps: ['Amener le sujet par une phrase générale', 'Poser la question du sujet', 'Annoncer le plan'], explain: 'L’introduction part du général, pose la problématique puis annonce les parties.' },
        { title: 'Ordonne une concession.', steps: ['Certes, certains pensent que la satire est méchante.', 'Elle peut en effet blesser des personnes.', 'Cependant, elle vise surtout à corriger des injustices.'], explain: 'On reconnaît d’abord l’objection (certes), on l’illustre, puis on la dépasse (cependant).' },
        { title: 'Ordonne les étapes pour analyser un texte qui dénonce.', steps: ['Identifier ce qui est dénoncé', 'Repérer les procédés d’écriture', 'Expliquer l’effet sur le lecteur'], explain: 'On part du « quoi » (la cible), puis du « comment » (les procédés), pour finir par le « pourquoi » (l’effet recherché).' },
      ]),
    ]),

  chapter(subject, 'fr-poesie', 'Visions poétiques du monde', 'Visions poétiques',
    'Comment le poète renouvelle notre regard sur le monde : images, rythme, versification et poésie en prose.', [
      document('fr-poesie-textes', 'Lire des poèmes', [
        {
          title: 'La liberté du poète vagabond',
          source: 'Arthur Rimbaud, « Ma Bohême » (1870), éd. Vanier (1895), premier quatrain.',
          text: 'Je m’en allais, les poings dans mes poches crevées ;<br>Mon paletot aussi devenait idéal ;<br>J’allais sous le ciel, Muse ! et j’étais ton féal ;<br>Oh ! là là ! que d’amours splendides j’ai rêvées !',
          questions: [
            question('Quel est le schéma des rimes de ce quatrain ?', 'ABBA : des rimes embrassées', ['AABB : des rimes suivies', 'ABAB : des rimes croisées'], '« Crevées » rime avec « rêvées » et encadre le couple « idéal » / « féal ». Le poème entier est un sonnet.'),
            question('Que suggèrent les « poches crevées » ?', 'La pauvreté d’un jeune vagabond insouciant', ['La richesse du poète', 'Une blessure de guerre'], 'Les vêtements usés contrastent avec les rêves « splendides » : la pauvreté matérielle s’oppose à la richesse de l’imagination.'),
            question('À qui le poète s’adresse-t-il avec « Muse ! » ?', 'À l’inspiration poétique personnifiée', ['À sa mère', 'À un ami de voyage'], 'Dans la mythologie, les Muses inspirent les artistes. Le poète se dit son « féal », c’est-à-dire son fidèle serviteur.'),
          ],
        },
        {
          title: 'Le temps qui passe',
          source: 'Guillaume Apollinaire, Alcools (1913), « Le Pont Mirabeau », première strophe et refrain.',
          text: 'Sous le pont Mirabeau coule la Seine<br>Et nos amours<br>Faut-il qu’il m’en souvienne<br>La joie venait toujours après la peine<br><br>Vienne la nuit sonne l’heure<br>Les jours s’en vont je demeure',
          questions: [
            question('Quelle particularité de ponctuation remarque-t-on ?', 'Il n’y a aucune ponctuation', ['Chaque vers finit par un point d’exclamation', 'Les vers sont séparés par des virgules'], 'Apollinaire supprime la ponctuation dans Alcools : le lecteur fait les pauses lui-même, et les vers coulent comme l’eau.'),
            question('Que symbolise l’eau de la Seine qui coule ?', 'La fuite du temps et des amours', ['La pollution des villes', 'La puissance de l’industrie'], 'Le fleuve qui passe sans revenir est une image traditionnelle du temps qui s’écoule.'),
            question('Quel contraste exprime « Les jours s’en vont je demeure » ?', 'Le temps passe alors que le locuteur reste', ['Le locuteur part et les jours s’arrêtent', 'Les jours reviennent sans que rien ne change'], '« S’en vont » présente les jours comme s’ils pouvaient partir ; « je demeure » oppose à leur fuite la présence du locuteur.'),
          ],
        },
        {
          title: 'Le poète et l’oiseau',
          source: 'Charles Baudelaire, Les Fleurs du mal (1861), « L’Albatros », dernière strophe.',
          text: 'Le Poète est semblable au prince des nuées<br>Qui hante la tempête et se rit de l’archer ;<br>Exilé sur le sol au milieu des huées,<br>Ses ailes de géant l’empêchent de marcher.',
          questions: [
            question('Quelle figure de style ouvre la strophe ?', 'Une comparaison entre le poète et l’albatros', ['Une énumération de couleurs', 'Une question rhétorique'], '« Est semblable à » est un outil de comparaison : le poète est rapproché du « prince des nuées », l’albatros.'),
            question('Que signifient les « ailes de géant » qui empêchent de marcher ?', 'Le génie du poète le rend maladroit parmi les hommes', ['Le poète est blessé physiquement', 'L’oiseau est trop jeune pour voler'], 'Ce qui fait la grandeur du poète dans le ciel de l’imagination le rend ridicule sur terre, au milieu de la foule moqueuse.'),
            question('Combien de syllabes compte un alexandrin, le vers de ce poème ?', '12', ['10', '8'], 'Baudelaire emploie l’alexandrin, vers de douze syllabes souvent coupé en deux hémistiches de six.'),
          ],
        },
      ]),
      quiz('fr-poesie-outils', 'Versification et images poétiques', [
        question('Combien de vers compte un sonnet ?', '14', ['12', '16'], 'Dans le sonnet français traditionnel, les quatorze vers sont répartis en deux quatrains et deux tercets.'),
        question('Comment appelle-t-on la répétition d’un même son consonantique ?', 'Une allitération', ['Une assonance', 'Une anaphore'], 'L’allitération répète un son consonantique, comme [s] dans « Pour qui sont ces serpents qui sifflent sur vos têtes ? ». L’assonance répète un son vocalique.'),
        question('Comment appelle-t-on la répétition d’un mot en début de vers ou de phrase ?', 'Une anaphore', ['Une antithèse', 'Une litote'], 'L’anaphore crée un rythme insistant, souvent utilisé dans la poésie engagée.'),
        question('Dans « la terre est bleue comme une orange », quelle figure repère-t-on ?', 'Une comparaison surprenante', ['Une métaphore filée', 'Une hyperbole'], 'Ce vers de Paul Éluard utilise l’outil « comme » pour associer deux éléments inattendus : la poésie surréaliste aime ces rapprochements.'),
        question('Comment s’appellent des rimes disposées AABB ?', 'Des rimes plates (ou suivies)', ['Des rimes croisées', 'Des rimes embrassées'], 'AABB : plates ; ABAB : croisées ; ABBA : embrassées.'),
        question('Qu’est-ce qu’un poème en prose ?', 'Un texte poétique sans vers ni rimes obligatoires', ['Un roman très court', 'Une pièce de théâtre rimée'], 'Baudelaire (Petits poèmes en prose) ou Rimbaud ont montré que la poésie tient aux images et au rythme, pas seulement aux vers.'),
        question('Qu’est-ce qu’un oxymore ?', 'L’association de deux mots de sens opposés', ['Une exagération', 'Un mot qui imite un bruit'], '« Cette obscure clarté » (Corneille) réunit deux idées contraires dans un même groupe de mots.'),
        question('Qu’est-ce qu’une métaphore ?', 'Une image qui rapproche deux réalités sans outil de comparaison', ['Une comparaison avec « comme »', 'La répétition d’un son'], '« Le Poète est un albatros » serait une métaphore ; « est semblable à » en fait une comparaison.'),
        question('Combien de syllabes compte un décasyllabe ?', '10', ['8', '12'], 'Le décasyllabe (dix syllabes) est un vers ancien, utilisé notamment dans les chansons de geste et par Apollinaire.'),
      ]),
      words('fr-poesie-phrases', 'Commenter une image poétique', [
        ['Reconstitue une phrase d’analyse sur Baudelaire.', 'Le poète est comparé à un albatros.', 'Repérer le comparé (le poète) et le comparant (l’albatros) est la première étape de l’analyse d’une image.', {
          extra: ['comparer'],
          review: question('Dans « L’Albatros » de Baudelaire, quelle phrase analyse correctement l’image ?', 'Le poète est comparé à un albatros.', ['L’albatros est le comparé et le poète le comparant.', 'Le poète est assimilé à l’albatros sans aucun outil de comparaison.']),
        }],
        ['Reconstitue une phrase d’analyse sur Apollinaire.', 'La Seine symbolise la fuite du temps.', 'Un élément concret (le fleuve) devient le symbole d’une idée abstraite (le temps).', {
          extra: ['fixité'],
          review: question('Dans « Le Pont Mirabeau », quelle phrase analyse le rôle de la Seine ?', 'La Seine symbolise la fuite du temps.', ['La Seine symbolise la stabilité de l’amour.', 'La Seine est seulement un décor réaliste, sans valeur symbolique.']),
        }],
        ['Reconstitue la phrase qui dit l’effet de l’absence de ponctuation sur le choix des pauses.', 'L’absence de ponctuation libère le rythme.', 'Sans ponctuation, le lecteur choisit les pauses : le poème coule comme l’eau qu’il évoque.', {
          extra: ['impose'],
          review: question('Quel effet produit l’absence de ponctuation dans « Le Pont Mirabeau » ?', 'L’absence de ponctuation libère le rythme.', ['L’absence de ponctuation rend le poème impossible à lire.', 'L’absence de ponctuation impose des pauses fixes au lecteur.']),
        }],
        ['Reconstitue la phrase sur le rôle de la poésie en terminant par « notre regard sur le monde ».', 'La poésie renouvelle notre regard sur le monde.', 'Le poème change la façon dont nous regardons ce qui nous entoure.', {
          extra: ['fige'],
          review: question('Quelle phrase résume un rôle de la poésie ?', 'La poésie renouvelle notre regard sur le monde.', ['La poésie décrit le monde sans rien changer à notre regard.', 'La poésie sert uniquement à respecter des règles de versification.']),
        }],
      ]),
    ], [
      tag('fr-poesie-reperer', 'Surligner le procédé poétique', [
        ['Le Poète [est semblable au] prince des nuées', 'Dans ce vers de Baudelaire (« L’Albatros »), touche les trois mots qui introduisent le comparant.', '« Est semblable au » introduit « prince des nuées », qui désigne l’albatros.', ['prince des nuées', 'Le Poète', 'semblable au prince']],
        ['Cette [obscure clarté] qui tombe des étoiles', 'Dans ce vers de Corneille (Le Cid), touche les deux mots dont les sens s’opposent.', 'L’obscurité est associée à la clarté dans le même groupe : c’est un oxymore.', ['Cette obscure', 'tombe des étoiles', 'clarté qui']],
        ['Les jours s’en vont je [demeure]', 'Touche le verbe qui exprime le fait de rester, dans « Le Pont Mirabeau » d’Apollinaire.', '« Demeure » signifie « reste » et s’oppose au mouvement des jours qui « s’en vont ».', ['jours', 'vont', 'je']],
      ]),
    ]),

  chapter(subject, 'fr-agir-cite', 'Agir dans la cité : individu et pouvoir', 'Individu et pouvoir',
    'Textes de témoignage et d’engagement des XIXe et XXe siècles : écrire pour résister, se souvenir et défendre la liberté face à l’oppression.', [
      document('fr-agir-cite-textes', 'Lire des textes d’engagement', [
        {
          title: 'Un poème de la Résistance',
          source: 'Paul Éluard, « Liberté », Poésie et vérité 1942, première strophe.',
          text: 'Sur mes cahiers d’écolier<br>Sur mon pupitre et les arbres<br>Sur le sable sur la neige<br>J’écris ton nom',
          questions: [
            question('Quel procédé structure cette strophe ?', 'L’anaphore de « Sur »', ['L’alexandrin rimé', 'Le dialogue'], 'La reprise de « Sur » en début de vers crée un rythme de litanie ; elle revient tout au long du poème.'),
            question('Quel effet produit « J’écris ton nom » à la fin de l’extrait ?', 'Le lecteur se demande quel nom le poète écrit', ['Le nom de la personne est déjà indiqué dans le premier vers', 'Le lecteur sait déjà sur quel seul objet le nom est écrit'], 'Le vers s’adresse à un « tu » dont le nom n’est pas encore donné dans la strophe. Dans le poème intégral, le dernier vers apporte la réponse : « Liberté ».'),
            question('Pourquoi ce poème est-il un acte de résistance ?', 'Il affirme la liberté face à l’occupant nazi', ['Il fait l’éloge du régime de Vichy', 'Il décrit des vacances au bord de la mer'], 'Écrire et faire circuler un tel texte sous l’Occupation, c’est refuser l’oppression avec les mots.'),
          ],
        },
        {
          title: 'Rester debout',
          source: 'Victor Hugo, Les Châtiments (1853), « Ultima verba », dernier vers.',
          text: 'Exilé après le coup d’État de Louis-Napoléon Bonaparte en 1851, Victor Hugo refuse de rentrer en France tant que dure l’Empire. Il termine ainsi son poème :<br><br>Et s’il n’en reste qu’un, je serai celui-là !',
          questions: [
            question('Quelle attitude Hugo affirme-t-il ?', 'Le refus de se soumettre, même seul', ['Le désir de rentrer en France au plus vite', 'L’admiration pour l’empereur'], 'Hugo s’engage à rester l’opposant ultime au pouvoir de Napoléon III : il ne rentrera qu’en 1870.'),
            question('Quel est le rôle de l’écrivain selon ce vers ?', 'Être la conscience qui résiste au pouvoir injuste', ['Divertir la cour', 'Rester neutre en politique'], 'Pour Hugo, le poète a une mission : défendre le peuple et la liberté face à la tyrannie.'),
            question('Quel signe de ponctuation renforce la force de l’engagement ?', 'Le point d’exclamation', ['Le point d’interrogation', 'Les points de suspension'], 'L’exclamation marque la détermination et l’émotion du poète.'),
          ],
        },
        {
          title: 'Témoigner pour ne pas oublier',
          source: 'Texte d’entraînement écrit pour cette activité, inspiré des récits de déportés.',
          text: 'Je n’écris pas pour qu’on me plaigne. J’écris parce que ceux qui ne sont pas revenus ne peuvent plus parler. Si je me tais, ils mourront une seconde fois, effacés des mémoires.',
          questions: [
            question('Quelle est la fonction de ce texte ?', 'Témoigner au nom des disparus', ['Distraire le lecteur', 'Expliquer une découverte scientifique'], 'Le témoin écrit pour transmettre la mémoire de ceux qui ont péri : c’est un devoir envers les morts et les vivants.'),
            question('Que signifie « ils mourront une seconde fois » ?', 'L’oubli serait une seconde disparition', ['Ils sont revenus à la vie', 'Ils vont être jugés'], 'Cette image souligne que la mémoire fait vivre les victimes : se taire les ferait disparaître de l’histoire.'),
            question('Quelle est la valeur de « Si je me tais » ?', 'Une hypothèse', ['Une cause certaine', 'Une concession'], 'La conjonction « si » introduit une condition : le narrateur envisage les conséquences du silence.'),
          ],
        },
      ]),
      quiz('fr-agir-cite-reperes', 'Écrire face au pouvoir', [
        question('Qu’est-ce qu’un écrivain engagé ?', 'Un écrivain qui met son œuvre au service d’une cause', ['Un écrivain payé par un journal', 'Un écrivain qui n’écrit que des romans d’aventures'], 'L’engagement signifie prendre position dans les débats de son temps, au risque parfois de la censure ou de l’exil.'),
        question('Sous l’Occupation, comment les poètes résistants publient-ils souvent leurs textes ?', 'Clandestinement, parfois sous un pseudonyme', ['Dans les journaux officiels de Vichy', 'En attendant systématiquement la Libération'], 'Les Éditions de Minuit, fondées clandestinement en 1941, publient par exemple Le Silence de la mer de Vercors en 1942.'),
        question('Quel personnage de la tragédie grecque, repris par Anouilh en 1944, dit « non » au roi Créon ?', 'Antigone', ['Ulysse', 'Œdipe'], 'Antigone refuse d’obéir à une loi qu’elle juge injuste : elle incarne la révolte de l’individu face au pouvoir.'),
        question('Quel genre rassemble des textes qui racontent des faits vécus pour en garder la trace ?', 'Le témoignage', ['La fable', 'Le conte merveilleux'], 'Le témoignage engage la parole d’une personne qui a vécu les faits, par exemple Primo Levi dans Si c’est un homme.'),
        question('Qu’est-ce que la censure ?', 'Le contrôle ou l’interdiction d’œuvres par une autorité', ['Un genre poétique', 'Une récompense littéraire'], 'Les régimes autoritaires censurent les écrits critiques : les écrivains contournent la censure par l’allusion, l’apologue ou la clandestinité.'),
        question('Pourquoi un auteur choisit-il parfois un récit symbolique plutôt qu’un texte direct ?', 'Pour faire passer sa critique malgré la censure', ['Pour éviter d’avoir des lecteurs', 'Parce que la prose est interdite'], 'L’allégorie ou la fable masquent la cible réelle tout en permettant au lecteur de la reconnaître.'),
        question('Dans Les Châtiments, contre qui Victor Hugo écrit-il ?', 'Napoléon III', ['Louis XIV', 'Charles de Gaulle'], 'Hugo dénonce le coup d’État du 2 décembre 1851 et l’Empire autoritaire qui suit.'),
        question('Quelle phrase exprime un engagement ?', '« Je refuse de me taire devant l’injustice. »', ['« Il faisait beau ce matin-là. »', '« Le train part à huit heures. »'], 'Le verbe « refuser » et l’objet « injustice » expriment une prise de position morale.'),
      ]),
      order('fr-agir-cite-temps', 'Remettre l’histoire des textes dans l’ordre', [
        { title: 'Classe ces œuvres de la plus ancienne à la plus récente.', steps: ['Les Châtiments de Victor Hugo', 'Liberté de Paul Éluard', 'Antigone de Jean Anouilh'], explain: 'Les Châtiments datent de 1853 ; « Liberté » de 1942 ; Antigone est jouée en 1944, sous l’Occupation.' },
        { title: 'Ordonne les étapes de cette publication clandestine sous l’Occupation.', steps: ['Le poète signe son manuscrit d’un pseudonyme', 'Un imprimeur clandestin en tire des exemplaires', 'Des résistants distribuent les exemplaires', 'Les destinataires lisent les exemplaires reçus'], explain: 'De l’auteur aux lecteurs, la diffusion clandestine mobilise plusieurs personnes qui prennent des risques. Un pseudonyme peut protéger l’identité de l’auteur.' },
        { title: 'Ordonne les étapes du raisonnement d’un personnage qui désobéit.', steps: ['Le pouvoir impose une loi', 'Le personnage la juge injuste', 'Il refuse d’obéir', 'Il en assume les conséquences'], explain: 'C’est le schéma d’Antigone : la désobéissance au nom d’une valeur supérieure entraîne un conflit tragique.' },
      ]),
    ]),

  chapter(subject, 'fr-progres', 'Progrès et rêves scientifiques', 'Progrès et science',
    'Questionnement complémentaire : récits d’anticipation et de science-fiction, fascination et inquiétude face au progrès.', [
      document('fr-progres-textes', 'Lire des récits d’anticipation', [
        {
          title: 'Un navire sous les mers',
          source: 'Jules Verne, Vingt mille lieues sous les mers (1870), première partie — passage reformulé.',
          text: 'Le capitaine Nemo montre au professeur Aronnax les machines du Nautilus. Tout, à bord, fonctionne grâce à l’électricité : elle éclaire, chauffe et fait avancer le navire. Nemo explique qu’à bord de ce sous-marin il est libre et n’obéit plus aux lois des hommes de la terre.',
          questions: [
            question('Quelle énergie fait fonctionner le Nautilus ?', 'L’électricité', ['La vapeur du charbon', 'La force des rameurs'], 'En 1870, l’électricité est encore une technologie neuve : Verne imagine ses usages futurs à partir des savoirs de son époque.'),
            question('Que représente le Nautilus pour Nemo ?', 'Un moyen d’échapper à la société', ['Un simple bateau de pêche', 'Une prison imposée'], 'La machine sert le rêve de liberté d’un homme en rupture avec le monde : le progrès est lié à une question morale.'),
            question('À quel genre appartient ce roman ?', 'Le roman d’anticipation scientifique', ['La tragédie classique', 'Le journal intime'], 'Verne extrapole à partir des sciences de son temps : on parle de « voyages extraordinaires » et d’anticipation.'),
          ],
        },
        {
          title: 'La créature',
          source: 'Mary Shelley, Frankenstein ou le Prométhée moderne, chapitre V de l’édition de 1831 — passage reformulé.',
          text: 'Par une nuit de novembre, Victor Frankenstein voit enfin s’ouvrir l’œil jaune de l’être qu’il a fabriqué. Mais au lieu de la joie attendue, l’horreur l’envahit : le rêve qu’il poursuivait depuis deux ans se change en cauchemar, et il s’enfuit loin de sa création.',
          questions: [
            question('Quel sentiment éprouve le savant devant sa réussite ?', 'L’horreur et le dégoût', ['La fierté tranquille', 'L’indifférence'], 'Le retournement du rêve en cauchemar montre les dangers d’une science qui ne mesure pas les conséquences de ses actes.'),
            question('Prométhée dérobe le feu aux dieux pour le donner aux humains. Qu’est-ce qui rapproche Frankenstein de ce titan ?', 'Tous deux franchissent une limite : le savant s’arroge le pouvoir de donner la vie', ['Tous deux dérobent le feu pour fabriquer une créature', 'Tous deux renoncent à leur projet avant de dépasser les limites humaines'], 'Le sous-titre « Le Prométhée moderne » invite à rapprocher le vol du feu et la création d’un être vivant : chacun pose la question des limites à ne pas franchir.'),
            question('Quelle question le départ précipité de Frankenstein soulève-t-il ?', 'De quoi est-il responsable envers l’être auquel il a donné la vie ?', ['Comment remplacer la créature par une machine plus efficace ?', 'Pourquoi a-t-il choisi de travailler une nuit de novembre ?'], 'En s’enfuyant, le savant abandonne sa créature. Le roman invite à réfléchir à la responsabilité scientifique au-delà du succès de l’expérience.'),
          ],
        },
      ]),
      quiz('fr-progres-notions', 'Science-fiction et progrès', [
        question('Qu’est-ce qu’une dystopie ?', 'Un récit qui met en scène une société imaginaire inquiétante', ['Un récit qui présente une société imaginaire comme un idéal', 'Un récit qui fait le portrait d’une personne historique'], 'En imaginant une société marquée, par exemple, par la surveillance, la dystopie invite à réfléchir aux dérives possibles de sociétés réelles.'),
        question('Qu’est-ce qu’une utopie ?', 'Une société idéale imaginée', ['Un roman policier', 'Une catastrophe naturelle'], 'Le mot vient de Thomas More (1516) : un « lieu de nulle part » où tout serait parfait.'),
        question('Quel roman de George Orwell (1949) imagine une société de surveillance totale ?', '1984', ['Le Tour du monde en quatre-vingts jours', 'Candide'], 'Dans 1984, « Big Brother » surveille chaque citoyen : le roman alerte contre le totalitarisme.'),
        question('Sur quoi repose la vraisemblance d’un récit de science-fiction ?', 'Sur des connaissances scientifiques réelles ou plausibles', ['Sur la magie et les fées', 'Sur des dates historiques exactes'], 'La science-fiction extrapole à partir du savoir réel, à la différence du merveilleux qui admet la magie.'),
        question('Quelle attitude face au progrès un texte d’anticipation peut-il exprimer ?', 'Fascination ou inquiétude, parfois les deux', ['Uniquement l’enthousiasme', 'Uniquement l’ennui'], 'Le programme invite à étudier cette ambivalence : le progrès émerveille mais peut aussi menacer l’humain.'),
        question('Quel terme désigne spécifiquement un robot à l’apparence humaine ?', 'Un androïde', ['Un automate', 'Un cyborg'], '« Andro- » vient du grec et renvoie à l’être humain ; « -oïde » indique la ressemblance. Un automate n’a pas forcément une apparence humaine ; un cyborg associe un organisme vivant et des éléments techniques.'),
        question('Quel préfixe signifie « à distance » dans « télescope » ou « téléphone » ?', 'télé-', ['micro-', 'auto-'], 'Télé- vient du grec et signifie « loin » ; micro- signifie « petit », auto- « soi-même ».'),
      ]),
      words('fr-progres-phrases', 'Formuler une réflexion', [
        ['Reconstitue une thèse sur le progrès scientifique.', 'Le progrès scientifique doit rester au service des humains.', 'Une thèse est une phrase affirmative claire, que l’on défend ensuite par des arguments et des exemples.', {
          review: question('Laquelle de ces phrases formule une thèse ?', 'Le progrès scientifique doit rester au service des humains.', ['Le progrès scientifique a-t-il toujours servi les humains ?', 'En 1969, des astronautes ont marché sur la Lune.']),
        }],
        ['Reconstitue une phrase d’analyse sur Frankenstein.', 'Le savant ne mesure pas les conséquences de sa découverte.', 'Le roman de Mary Shelley est souvent cité pour illustrer la responsabilité des scientifiques.', {
          extra: ['mesurent'],
          review: question('Quelle phrase analyse le personnage du savant dans Frankenstein ?', 'Le savant ne mesure pas les conséquences de sa découverte.', ['Le savant anticipe toutes les conséquences de sa découverte.', 'Le savant ne mesurent pas les conséquences de sa découverte.']),
        }],
        ['Reconstitue une phrase sur ce que la dystopie dénonce dans le présent.', 'La dystopie invite à réfléchir aux dérives du présent.', 'Les sociétés imaginaires d’une dystopie peuvent amplifier des tendances déjà visibles dans le monde réel.', {
          extra: ['progrès'],
          review: question('Quelle phrase définit la portée d’une dystopie ?', 'La dystopie invite à réfléchir aux dérives du présent.', ['La dystopie décrit une société idéale à imiter.', 'La dystopie raconte des faits réels du passé.']),
        }],
        ['Reconstitue une phrase sur Jules Verne : nomme d’abord ce qu’il imagine, puis ce dont il part.', 'Jules Verne imagine des machines à partir des sciences de son temps.', 'L’anticipation part de connaissances réelles pour imaginer l’avenir.', {
          review: question('Quelle phrase décrit le roman d’anticipation de Jules Verne ?', 'Jules Verne imagine des machines à partir des sciences de son temps.', ['Jules Verne décrit des machines qui existaient toutes à son époque.', 'Jules Verne imagine des machines sans aucun lien avec les sciences.']),
        }],
      ]),
    ], [
      sort('fr-progres-trier', 'Monter un dossier sur le progrès', 'Classe ces extraits fictifs selon le rôle de l’invention dans chaque scène.',
        [['avantage', 'Un avantage mis en avant'], ['risque', 'Un risque mis en avant'], ['ambivalence', 'Les deux dans la même scène']], [
          ['La serre autonome nourrit le village après trois années de sécheresse.', 'avantage', 'L’invention résout ici un problème vital. Aucun coût n’est évoqué.'],
          ['Le radar guide enfin les chalutiers jusqu’au port dans le brouillard.', 'avantage', 'La technique est présentée comme une aide à la navigation.'],
          ['Depuis que le bracelet enregistre les conversations, les élèves n’osent plus se parler.', 'risque', 'Le récit critique la surveillance en montrant ses effets sur la liberté de parole.'],
          ['Personne ne sait arrêter les machines quand leurs ordres deviennent incohérents.', 'risque', 'La perte de contrôle est au centre de la scène.'],
          ['La ville reçoit du courant sans interruption, mais le barrage engloutit les maisons de la vallée.', 'ambivalence', 'Le bénéfice pour la ville et le coût pour la vallée sont donnés dans la même phrase.'],
          ['La machine traduit aussitôt toutes les langues, mais efface les jeux de mots.', 'ambivalence', 'La communication devient plus facile au prix d’une perte expressive.'],
        ]),
    ]),

  chapter(subject, 'fr-grammaire', 'Grammaire et langue pour le brevet', 'Grammaire',
    'Classes et fonctions, propositions subordonnées, valeurs des temps et des modes, voix passive, discours rapporté : les questions de langue du brevet.', [
      quiz('fr-grammaire-phrase', 'Analyser la phrase complexe', [
        question('Dans « Je crois qu’il viendra demain », quelle est la nature de « qu’il viendra demain » ?', 'Une proposition subordonnée complétive', ['Une proposition subordonnée relative', 'Une proposition indépendante'], 'Introduite par la conjonction « que » après un verbe d’opinion, elle est COD de « crois » : c’est une complétive.'),
        question('Dans « Le livre que tu m’as prêté est passionnant », quelle est la nature de « que tu m’as prêté » ?', 'Une proposition subordonnée relative', ['Une proposition subordonnée complétive', 'Une proposition circonstancielle de cause'], 'Le pronom relatif « que » reprend l’antécédent « livre » : la relative complète ce nom.'),
        question('Quelle est la circonstance exprimée dans « Bien qu’il pleuve, nous sortirons » ?', 'La concession', ['La cause', 'Le but'], '« Bien que » + subjonctif exprime une opposition qui n’empêche pas l’action : c’est la concession.'),
        question('Quelle est la circonstance exprimée dans « Il travaille pour que ses enfants réussissent » ?', 'Le but', ['La conséquence', 'Le temps'], '« Pour que » + subjonctif exprime le but : l’objectif visé par l’action principale.'),
        question('Dans « Il était si fatigué qu’il s’endormit », quelle circonstance repère-t-on ?', 'La conséquence', ['La cause', 'La comparaison'], 'La structure « si… que » présente le résultat de la fatigue : c’est une subordonnée de conséquence.'),
        question('Combien de propositions dans « Elle ouvrit la porte, son frère regarda dehors et le bébé sourit » ?', '3', ['1', '2'], 'Chaque proposition a ici son sujet et son verbe : « elle ouvrit », « son frère regarda », « le bébé sourit ». La virgule juxtapose les deux premières ; « et » coordonne les deux dernières.'),
        question('Quelle est la fonction de « inquiet » dans « Le gardien semblait inquiet » ?', 'Attribut du sujet', ['COD', 'Complément du nom'], 'Après un verbe d’état (sembler), l’adjectif qui qualifie le sujet est attribut du sujet.'),
        question('Quelle est la fonction de « de la mer » dans « le bruit de la mer » ?', 'Complément du nom', ['Complément d’objet indirect', 'Complément circonstanciel de lieu'], 'Le groupe prépositionnel complète le nom « bruit » : c’est un complément du nom, supprimable dans le groupe nominal.'),
        question('Quelle est la nature de « lentement » ?', 'Un adverbe', ['Un adjectif', 'Un nom'], 'Les adverbes en -ment sont invariables et modifient souvent un verbe.'),
        question('Dans « Je lui parle », quelle est la fonction de « lui » ?', 'COI (complément d’objet indirect)', ['COD', 'Sujet'], 'On parle « à quelqu’un » : « lui » remplace un complément introduit par « à », donc un COI.'),
      ]),
      quiz('fr-grammaire-verbe', 'Temps, modes et voix', [
        question('Quelle est la valeur du présent dans « La Terre tourne autour du Soleil » ?', 'Présent de vérité générale', ['Présent de narration', 'Présent d’habitude'], 'Ce présent énonce un fait toujours vrai, indépendant du moment où l’on parle.'),
        question('Dans un récit au passé, quelle est la valeur habituelle de l’imparfait dans « La maison était grande et silencieuse » ?', 'La description, l’arrière-plan', ['Une action soudaine de premier plan', 'Un ordre'], 'L’imparfait pose le décor ; le passé simple fait avancer les actions principales.'),
        question('Quelle est la valeur du passé simple dans « Soudain, la porte claqua » ?', 'Un événement de premier plan', ['Une habitude', 'Une description'], 'Le passé simple introduit un événement qui fait avancer le récit. Il présente l’événement dans son ensemble ; ici, « claqua » désigne un événement bref.'),
        question('À quel mode est « qu’il vienne » ?', 'Au subjonctif', ['À l’indicatif', 'À l’impératif'], 'Après « je souhaite », par exemple, le subjonctif présente le fait comme souhaité plutôt que constaté.'),
        question('Quelle est la valeur du conditionnel dans « Pourriez-vous m’aider ? » ?', 'La politesse', ['Le futur dans le passé', 'L’hypothèse irréelle'], 'Le conditionnel atténue la demande : c’est le conditionnel de politesse.'),
        question('Transforme à la voix passive : « Le jury récompense la lauréate. »', 'La lauréate est récompensée par le jury.', ['La lauréate a été récompensée par le jury.', 'Le jury est récompensé par la lauréate.'], 'Le COD « la lauréate » devient sujet. On garde le présent avec « est » et on accorde « récompensée » au féminin singulier. « Par le jury » indique qui récompense.'),
        question('À quel temps est « il aura fini » ?', 'Futur antérieur', ['Plus-que-parfait', 'Passé composé'], 'Auxiliaire au futur (aura) + participe passé : futur antérieur, qui marque une action antérieure à une autre action future.'),
        question('Quel discours dans : Il déclara qu’il partirait le lendemain ?', 'Le discours indirect', ['Le discours direct', 'Le discours narrativisé sans verbe'], 'Pas de guillemets, une subordonnée introduite par « que » et des repères transformés (« le lendemain ») : c’est le discours indirect.'),
        question('Lundi, Lina a dit : « Je pars demain. » Mercredi, tu rapportes ses paroles en gardant le lundi comme repère : « Lina a dit qu’elle partirait… »', '« le lendemain »', ['« le jour même »', '« la veille »'], '« Le lendemain » est le jour qui suit celui où Lina a parlé, donc mardi. « Le jour même » renverrait au lundi et « la veille » au dimanche.'),
      ]),
      words('fr-grammaire-construire', 'Transformer des phrases', [
        ['Mets à la voix passive : « Les enfants plantent un arbre. »', 'Un arbre est planté par les enfants.', 'Le COD « un arbre » devient sujet ; « planter » au présent passif donne « est planté » ; l’ancien sujet devient complément d’agent.', {
          extra: ['plantés'],
          review: question('Mets à la voix passive : « Les enfants plantent un arbre. »', 'Un arbre est planté par les enfants.', ['Un arbre a été planté par les enfants.', 'Les enfants sont plantés par un arbre.', 'Un arbre est plantés par les enfants.']),
        }],
        ['Mets au discours indirect : Il dit : « Je suis prêt. »', 'Il dit qu’il est prêt.', 'Le verbe introducteur est au présent : le temps ne change pas, mais « je » devient « il ».', {
          extra: ['était'],
          review: question('Mets au discours indirect : Il dit : « Je suis prêt. »', 'Il dit qu’il est prêt.', ['Il dit qu’il était prêt.', 'Il dit que je suis prêt.', 'Il dit : il est prêt.']),
        }],
        ['Relie par une relative : « J’ai lu un roman. Ce roman parle de l’exil. »', 'J’ai lu un roman qui parle de l’exil.', 'Le pronom relatif sujet « qui » évite la répétition de « ce roman ».', {
          extra: ['que'],
          review: question('Relie par une relative : « J’ai lu un roman. Ce roman parle de l’exil. »', 'J’ai lu un roman qui parle de l’exil.', ['J’ai lu un roman que parle de l’exil.', 'J’ai lu un roman dont parle de l’exil.', 'J’ai lu un roman, il parle de l’exil.']),
        }],
        ['Relie les deux phrases dans le même ordre avec « parce que ». Garde les temps : « Il est resté chez lui. Il était malade. »', 'Il est resté chez lui parce qu’il était malade.', '« Parce que » introduit la cause. On conserve le passé composé pour le fait et l’imparfait pour l’état qui l’explique.', {
          extra: ['sera'],
          review: question('Relie les deux phrases dans le même ordre avec « parce que », en gardant les temps : « Il est resté chez lui. Il était malade. »', 'Il est resté chez lui parce qu’il était malade.', ['Il est resté chez lui parce qu’il est malade.', 'Il était malade parce qu’il est resté chez lui.', 'Il est resté chez lui donc il était malade.']),
        }],
        ['Relie avec « bien que » pour exprimer la concession, en plaçant la subordonnée en tête : « Il pleut. Nous sortons. »', 'Bien qu’il pleuve, nous sortons.', '« Bien que » est suivi du subjonctif : « il pleuve ».', {
          extra: ['pleut,'],
          review: question('Relie avec « bien que », subordonnée en tête : « Il pleut. Nous sortons. »', 'Bien qu’il pleuve, nous sortons.', ['Bien qu’il pleut, nous sortons.', 'Parce qu’il pleut, nous sortons.', 'Bien qu’il pleuve, nous sortions.']),
        }],
      ]),
    ], [
      tag('fr-grammaire-delimiter', 'Délimiter les subordonnées', [
        ['Le récit [que tu m’as prêté] se termine en mer.', 'Touche tous les mots de la proposition subordonnée relative.', 'Le pronom relatif « que » reprend « récit ». Le verbe « se termine » appartient à la principale.', ['Le récit que tu m’as prêté', 'que tu m’as prêté se termine', 'se termine en mer']],
        ['Nous pensons [que le bateau entrera au port ce soir].', 'Touche tous les mots de la proposition subordonnée complétive.', 'Toute la proposition à partir de « que » est COD de « pensons ».', ['Nous pensons', 'le bateau', 'au port ce soir']],
        ['[Quand les lumières s’éteignent], la salle se tait.', 'Touche tous les mots de la proposition subordonnée de temps.', '« Quand » relie la première proposition à la principale « la salle se tait ».', ['les lumières', 'la salle se tait', 's’éteignent']],
        ['Il allume une lampe [pour que les passants voient le panneau].', 'Touche tous les mots de la proposition subordonnée de but.', '« Pour que » introduit l’objectif recherché, distinct de l’action principale.', ['Il allume une lampe', 'les passants', 'voient le panneau']],
      ]),
    ]),

  chapter(subject, 'fr-reecriture', 'Réécriture et orthographe', 'Réécriture et dictée',
    'Transformer un texte en changeant de personne, de nombre ou de temps, et s’entraîner aux pièges orthographiques de la dictée.', [
      words('fr-reecriture-transformer', 'Réécrire en changeant les marques', [
        ['Réécris au pluriel en gardant l’ordre et en répétant le sujet : « Elle est partie tôt et elle est revenue épuisée. »', 'Elles sont parties tôt et elles sont revenues épuisées.', 'Avec l’auxiliaire « être », le participe passé s’accorde avec le sujet : féminin pluriel ici. L’adjectif « épuisées » s’accorde aussi.', {
          extra: ['partis', 'épuisés.'],
          review: question('Réécris au pluriel : « Elle est partie tôt et elle est revenue épuisée. »', 'Elles sont parties tôt et elles sont revenues épuisées.', ['Elles sont partie tôt et elles sont revenue épuisée.', 'Elles sont partis tôt et elles sont revenus épuisés.', 'Elles ont parties tôt et elles ont revenues épuisées.']),
        }],
        ['Réécris au passé simple : « Il ouvre la lettre et pâlit. »', 'Il ouvrit la lettre et pâlit.', '« Ouvrir » au passé simple : il ouvrit. « Pâlir » a la même forme au présent et au passé simple à la 3e personne du singulier.', {
          extra: ['ouvra'],
          review: question('Réécris au passé simple : « Il ouvre la lettre et pâlit. »', 'Il ouvrit la lettre et pâlit.', ['Il ouvra la lettre et pâlit.', 'Il ouvrait la lettre et pâlissait.', 'Il ouvrit la lettre et pâlissa.']),
        }],
        ['Réécris à l’imparfait en gardant l’ordre et en répétant le sujet : « Nous voyons la mer et nous courons. »', 'Nous voyions la mer et nous courions.', 'À l’imparfait, « nous » se termine par -ions : voyions (avec y et i), courions.', {
          extra: ['voyons', 'courrions.'],
          review: question('Réécris à l’imparfait : « Nous voyons la mer et nous courons. »', 'Nous voyions la mer et nous courions.', ['Nous voyons la mer et nous courions.', 'Nous voyions la mer et nous courrions.', 'Nous voyiions la mer et nous courions.']),
        }],
        ['Réécris avec « nous » (deux garçons) et garde les deux sujets : « Je me suis assis et j’ai attendu. »', 'Nous nous sommes assis et nous avons attendu.', 'Le pronom réfléchi change (me → nous), le participe « assis » s’accorde au masculin pluriel avec le sujet ; « attendu » avec avoir et sans COD placé avant reste invariable.', {
          extra: ['assises', 'attendus.'],
          review: question('Réécris avec « nous » (deux garçons) : « Je me suis assis et j’ai attendu. »', 'Nous nous sommes assis et nous avons attendu.', ['Nous nous sommes assises et nous avons attendu.', 'Nous nous sommes assis et nous avons attendus.', 'Nous sommes assis et nous avons attendu.']),
        }],
        ['Réécris au futur en répétant le sujet : « Tu prends ton sac et tu vas au stade. »', 'Tu prendras ton sac et tu iras au stade.', '« Aller » au futur a un radical irrégulier : tu iras.', {
          extra: ['alleras', 'prendra'],
          review: question('Réécris au futur : « Tu prends ton sac et tu vas au stade. »', 'Tu prendras ton sac et tu iras au stade.', ['Tu prendras ton sac et tu alleras au stade.', 'Tu prendra ton sac et tu ira au stade.', 'Tu prenderas ton sac et tu iras au stade.']),
        }],
        ['Réécris en remplaçant chaque « il » par « ils » : « Il croit qu’il peut réussir. »', 'Ils croient qu’ils peuvent réussir.', '« Croire » et « pouvoir » changent de radical au pluriel : croient, peuvent.', {
          extra: ['croyent', 'peut'],
          review: question('Réécris en remplaçant chaque « il » par « ils » : « Il croit qu’il peut réussir. »', 'Ils croient qu’ils peuvent réussir.', ['Ils croyent qu’ils peuvent réussir.', 'Ils croient qu’ils peut réussir.', 'Ils croivent qu’ils peuvent réussir.']),
        }],
      ]),
      lesson('fr-reecriture-dictee', 'Dictée à trous : accords et orthographe', 'pen', 'dictee', {
        accents: true,
        prompt: 'Écris le mot qui manque',
        items: [
          { text: 'Les lettres qu’elle a [écrites] sont restées sans réponse.', hint: 'participe passé de « écrire »', wrong: ['écrit', 'écrits', 'écrite'], explain: 'Avec « avoir », le participe s’accorde avec le COD placé avant : « qu’ » reprend « les lettres », féminin pluriel.' },
          { text: 'Ils se sont [lavé] les mains avant le repas.', hint: 'participe passé de « laver »', wrong: ['lavés', 'laver', 'lavées'], explain: 'Le COD « les mains » vient après le verbe : « lavé » reste invariable. Dans « Ils se sont lavés », « se » est le COD et précède le verbe : on écrit alors « lavés ».' },
          { text: 'Il faut que tu [sois] à l’heure demain.', hint: 'être, subjonctif présent', wrong: ['soit', 'sois-tu', 'es'], explain: '« Il faut que » impose le subjonctif ; à la 2e personne : que tu sois.' },
          { text: 'Quoi qu’il arrive, nous [resterons] unis.', hint: 'rester, futur', wrong: ['resteront', 'resterions', 'restrons'], explain: 'Le sujet « nous » commande la terminaison -ons ; le futur garde l’infinitif « rester » comme radical.' },
          { text: 'Les feuilles mortes se [ramassent] à la pelle.', hint: 'ramasser, présent', wrong: ['ramasse', 'ramassant', 'ramassés'], explain: 'Le sujet « les feuilles » est au pluriel : terminaison -ent.' },
          { text: 'Elle s’est [aperçue] de son erreur trop tard.', hint: 'participe passé de « s’apercevoir »', wrong: ['aperçu', 'aperçus', 'apercue'], explain: 'Dans « s’apercevoir de » au sens de « se rendre compte de », le participe s’accorde avec le sujet « elle ». Le ç garde le son [s] devant u.' },
          { text: 'Je ne sais pas [quel] chemin prendre.', hint: 'déterminant interrogatif', wrong: ['qu’elle', 'quelle', 'qu’el'], explain: '« Quel » détermine « chemin », un nom masculin singulier. Compare avec « Je crois qu’elle prend ce chemin » : « elle » est alors le sujet du verbe « prend ».' },
          { text: 'Il a [dû] partir avant la fin.', hint: 'participe passé de « devoir »', wrong: ['du', 'dut', 'dûe'], explain: 'Le participe passé de « devoir » prend un accent circonflexe au masculin singulier pour le distinguer de l’article « du ».' },
        ],
      }),
      quiz('fr-reecriture-homophones', 'Homophones et accords', [
        question('Complète : « Il ___ trouvé la solution ».', 'a', ['à', 'as'], 'On peut dire « il avait trouvé » : c’est le verbe avoir, sans accent.'),
        question('Complète : « Ils ___ sont allés ce matin ».', 's’en', ['sans', 'c’en'], '« S’en » (se + en) accompagne le verbe « s’en aller » ; « sans » est une préposition qui marque l’absence.'),
        question('Tu montres des livres, sans indiquer à qui ils appartiennent. Complète : « ___ livres sont sur la table. »', 'Ces', ['Ses', 'C’est'], '« Ces » est le déterminant démonstratif pluriel. « Ses » est un déterminant possessif ; « c’est » signifie « cela est » et ne peut pas déterminer le nom « livres ».'),
        question('Quelle phrase est correcte ?', 'Quoique fatiguée, elle continua.', ['Quoi que fatiguée, elle continua.', 'Quoiques fatiguée, elle continua.'], '« Quoique » en un mot signifie « bien que » ; « quoi que » en deux mots signifie « quelle que soit la chose que ».'),
        question('Quelle forme convient : « Les robes ___ que j’ai vues » ?', 'bleues', ['bleu', 'bleus'], 'L’adjectif « bleu » s’accorde avec « robes », féminin pluriel. On écrit en revanche « des robes bleu clair » ou « des robes marron » : ces indications de couleur restent invariables.'),
        question('Complète : « Elle s’est ___ de partir ».', 'dépêchée', ['dépêché', 'dépêcher'], 'Dans « se dépêcher » au sens de « se hâter », le participe passé s’accorde avec le sujet « elle », féminin singulier.'),
        question('Quelle est la bonne forme : « Je ___ que tu viendras » ?', 'pense', ['pence', 'penses'], 'Avec « je », le verbe du 1er groupe se termine par -e au présent.'),
        question('Complète : « Les enfants ___ amusés toute la journée ».', 'se sont', ['ce sont', 'ses sont'], '« Se » est ici le pronom réfléchi du verbe « s’amuser ». On peut vérifier : « ils se sont amusés ».'),
      ]),
    ]),

  chapter(subject, 'fr-redaction', 'Rédaction : imagination et réflexion', 'Rédaction',
    'Méthode pour les deux sujets possibles du brevet : prolonger un récit (imagination) ou défendre une opinion argumentée (réflexion).', [
      order('fr-redaction-methode', 'Planifier sa rédaction', [
        { title: 'Ordonne les étapes de la rédaction, de la lecture des sujets à la relecture.', steps: ['Lire les deux sujets et souligner leurs consignes', 'Choisir entre imagination et réflexion', 'Faire un plan au brouillon', 'Rédiger le texte', 'Relire pour corriger l’orthographe et la syntaxe'], explain: 'Prévois du temps pour relire : pendant ce dernier passage, vérifie que ton texte répond bien au sujet, puis corrige les erreurs que tu repères.' },
        { title: 'Remets dans l’ordre les événements de ce récit d’imagination.', steps: ['Nora attend le dernier bus sous la pluie.', 'Le bus passe sans s’arrêter.', 'Nora cherche un abri et demande de l’aide à la libraire qui ferme sa boutique.', 'La libraire prête son téléphone à Nora, qui trouve quelqu’un pour venir la chercher.'], explain: 'L’attente constitue la situation de départ. Le bus qui ne s’arrête pas déclenche la recherche d’une solution, puis le dénouement résout le problème. C’est une structure possible parmi d’autres.' },
        { title: 'Ordonne les parties de cette réponse à la question « La lecture aide-t-elle à comprendre les autres ? »', steps: ['Peut-on mieux comprendre les autres en lisant leurs histoires ?', 'Un récit nous fait d’abord partager les émotions d’un personnage : dans Le Petit Prince, le départ rend la séparation sensible.', 'Cependant, un récit ne donne qu’un point de vue : dans un roman à la première personne, les pensées des autres personnages restent souvent inconnues.', 'La lecture peut donc nous rapprocher des autres si l’on garde à l’esprit les limites du point de vue adopté.'], explain: 'La question ouvre la réflexion. L’exemple du Petit Prince appuie le premier argument, puis « cependant » introduit une limite. La conclusion formule une réponse nuancée.' },
        { title: 'Dans cette méthode de relecture, on contrôle le sens avant de corriger la langue, et les accords avant la ponctuation.', steps: ['Vérifier que le sujet est respecté', 'Contrôler les accords des verbes et des groupes nominaux', 'Vérifier la ponctuation'], explain: 'Une relecture en plusieurs passages permet de se concentrer sur un objectif à la fois. Cette méthode laisse le temps de modifier le contenu avant de corriger la forme.' },
      ]),
      quiz('fr-redaction-pieges', 'Réussir sa copie', [
        question('Le narrateur raconte la scène à travers ce que Léa perçoit. Quelle suite garde son point de vue ?', 'Léa entendit des pas derrière la porte. Elle se demanda qui arrivait.', ['Derrière la porte, Sami se promit de ne rien dire à Léa.', 'Sans que Léa puisse le savoir, Sami venait de cacher la lettre sous le tapis.'], 'Garder ce point de vue, c’est raconter ce que Léa perçoit, sait ou suppose. Les trois suites sont à la troisième personne, mais les deux autres révèlent ce que Léa ignore.'),
        question('Qu’apporte un exemple dans une réflexion ?', 'Il illustre et rend concret l’argument', ['Il remplace l’argument', 'Il suffit pour conclure sans explication'], 'Un exemple précis étaye l’argument. Explique le lien entre les deux : un cas particulier ne suffit pas toujours à établir une règle générale.'),
        question('Quel connecteur introduit une conclusion ?', '« En définitive »', ['« Par exemple »', '« Tout d’abord »'], '« En définitive », « finalement », « ainsi » annoncent le bilan.'),
        question('Comment varier les reprises d’un personnage nommé Léa ?', 'Utiliser « la jeune fille », « elle », « l’adolescente »', ['Répéter « Léa » à chaque phrase', 'Ne jamais la nommer'], 'Les reprises nominales et pronominales évitent les répétitions et enrichissent le texte.'),
        question('Le récit commence par « La pluie tombait quand Nora sortit. » Quelle suite conserve son système de temps ?', 'La rue était déserte ; Nora pressa le pas.', ['La rue est déserte ; Nora presse le pas.', 'La rue sera déserte ; Nora pressera le pas.'], 'Le début combine l’imparfait pour l’arrière-plan (« tombait ») et le passé simple pour l’action (« sortit »). « Était » et « pressa » reprennent ce système.'),
        question('Comment insérer un dialogue dans un récit ?', 'Avec des guillemets ou des tirets et des verbes de parole', ['Sans aucune ponctuation', 'En le mettant en majuscules'], 'Les guillemets ouvrent le dialogue, les tirets signalent les changements d’interlocuteur, et les verbes de parole (répliqua, murmura) précisent le ton.'),
        question('Que faut-il faire dans la conclusion d’une réflexion ?', 'Répondre clairement à la question posée', ['Introduire un argument entièrement nouveau', 'Recopier l’introduction'], 'La conclusion fait le bilan et peut ouvrir sur une question proche.'),
        question('Le sujet demande « Selon vous, la lecture rend-elle libre ? ». Quel type de sujet est-ce ?', 'Un sujet de réflexion', ['Un sujet d’imagination', 'Une question de grammaire'], 'La formule « selon vous » appelle une opinion argumentée.'),
      ]),
    ]),
];
