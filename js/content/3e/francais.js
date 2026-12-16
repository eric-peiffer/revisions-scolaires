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
            question('Quel est le projet annoncé par Rousseau ?', 'Se peindre lui-même avec une totale sincérité', ['Raconter la vie d’un héros imaginaire', 'Décrire les mœurs de la nature sauvage'], 'La phrase « cet homme, ce sera moi » révèle que l’auteur, le narrateur et le personnage ne font qu’un : c’est le principe de l’autobiographie.'),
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
        question('Quel trait caractérise le journal intime ?', 'Des entrées datées écrites au fil des jours', ['Un récit rédigé d’un seul coup en fin de vie', 'Une pièce de théâtre en cinq actes'], 'Le journal est écrit au jour le jour : le diariste ignore la suite des événements, contrairement à l’autobiographe qui connaît la fin.'),
        question('Qu’est-ce que le « pacte autobiographique » ?', 'L’engagement de l’auteur à dire la vérité sur lui-même', ['Un contrat signé avec l’éditeur', 'Une promesse de finir le livre à temps'], 'Le lecteur accepte de croire le récit parce que l’auteur s’engage à être sincère, souvent dès le début du livre.'),
        question('Pourquoi un autobiographe écrit-il souvent « je ne me souviens plus très bien » ?', 'Pour reconnaître les limites de sa mémoire', ['Pour montrer qu’il invente tout', 'Pour changer de narrateur'], 'Avouer les failles de la mémoire est une manière d’être honnête : c’est une marque de sincérité.'),
        question('Lequel de ces motifs pousse le plus souvent à écrire sur soi ?', 'Mieux se comprendre et témoigner', ['Obtenir une note au brevet', 'Décrire un pays imaginaire'], 'On écrit sur soi pour se connaître, se justifier, garder une trace ou témoigner : ces enjeux sont souvent étudiés au brevet.'),
        question('Qu’est-ce qu’un autoportrait en peinture ?', 'Un portrait que l’artiste fait de lui-même', ['Le portrait d’une voiture', 'Le portrait d’un roi par son peintre'], 'Comme l’autobiographie, l’autoportrait est une représentation de soi : le programme invite à comparer textes et images.'),
        question('Dans « je me revois, petit, courant dans la cour », quel verbe signale le souvenir ?', '« je me revois »', ['« courant »', '« petit »'], 'Les verbes de mémoire (se souvenir, revoir, se rappeler) marquent le passage du présent de l’écriture au passé raconté.'),
      ]),
      words('fr-se-raconter-phrases', 'Construire une phrase d’analyse', [
        ['Reconstitue la définition de l’autobiographie.', 'L’auteur raconte sa propre vie avec sincérité.', 'On parle d’autobiographie quand l’auteur, le narrateur et le personnage sont une même personne qui s’engage à dire vrai.'],
        ['Reconstitue la phrase d’analyse sur les temps.', 'Le présent marque le moment de l’écriture.', 'Dans un récit autobiographique, le présent d’énonciation s’oppose aux temps du passé qui racontent les souvenirs.'],
        ['Reconstitue une phrase d’analyse sur le regard porté sur l’enfance.', 'Le narrateur adulte commente l’enfant qu’il était.', 'L’autobiographie fait entendre deux voix : celle de l’enfant qui vit les événements et celle de l’adulte qui les juge.'],
        ['Reconstitue la phrase sur les mémoires.', 'Les mémoires témoignent d’une époque historique.', 'Le mémorialiste raconte sa vie en la reliant aux grands événements dont il a été témoin.'],
        ['Reconstitue une phrase de rédaction autobiographique.', 'Je me souviens encore de ce premier jour.', 'Un verbe de souvenir et un indicateur de temps installent le récit de soi.'],
      ]),
    ], [
      tag('fr-se-raconter-indices', 'Repérer les indices du récit de soi', [
        ['[Aujourd’hui], je souris en repensant à ma première rentrée.', 'Touche l’indicateur du moment où le narrateur écrit.', '« Aujourd’hui » situe le commentaire au présent, par opposition au souvenir.'],
        ['Enfant, [je] prenais le grenier pour un château.', 'Touche le pronom qui désigne à la fois le narrateur et l’enfant.', 'Le même « je » désigne la personne qui raconte et le personnage dont elle raconte l’enfance.'],
        ['Il me semble que la lettre est arrivée en mars, [mais je n’en suis plus certaine].', 'Touche la proposition finale qui reconnaît explicitement un doute.', 'L’autrice indique la limite de sa mémoire au lieu de présenter la date comme certaine.'],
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
            question('Pourquoi la dernière phrase frappe-t-elle le lecteur européen ?', 'Elle le rend complice de cette souffrance', ['Elle le félicite pour sa gourmandise', 'Elle donne une recette'], 'Le pronom « vous » vise directement le lecteur : en consommant du sucre, il profite de l’exploitation des esclaves.'),
            question('Pourquoi le ton calme de l’homme rend-il la scène plus forte ?', 'Le contraste entre le calme et l’horreur fait réagir le lecteur', ['Il prouve que la scène est drôle', 'Il montre que l’homme approuve son sort'], 'Le récit sans plainte des violences crée un décalage saisissant : Voltaire laisse le lecteur s’indigner lui-même.'),
          ],
        },
        {
          title: 'Un portrait satirique',
          source: 'Texte d’entraînement écrit pour cette activité, à la manière des Caractères de La Bruyère.',
          text: 'Arsène entre dans le salon comme on monte sur un trône. Il parle haut, coupe la parole, rit le premier de ses propres plaisanteries et ne demande jamais de nouvelles de personne. Il est riche : on l’écoute ; on le trouve même spirituel.',
          questions: [
            question('Quel défaut est critiqué à travers Arsène ?', 'L’orgueil des puissants et la flatterie qui l’entoure', ['La timidité excessive', 'La pauvreté honteuse'], 'Arsène se croit roi et les autres le flattent parce qu’il est riche : la satire vise à la fois l’arrogant et les flatteurs.'),
            question('Quelle figure de style dans « comme on monte sur un trône » ?', 'Une comparaison', ['Une anaphore', 'Un oxymore'], 'L’outil « comme » rapproche son entrée de celle d’un roi : l’image grossit son orgueil.'),
            question('Que suggère « on le trouve même spirituel » ?', 'Une critique ironique : son argent fait oublier son manque d’esprit', ['Un vrai compliment sur son intelligence', 'Une description neutre'], 'L’ironie consiste à dire une chose pour en faire comprendre une autre : la richesse, non le talent, attire l’admiration.'),
          ],
        },
      ]),
      quiz('fr-denoncer-procedes', 'Les procédés de la dénonciation', [
        question('Qu’est-ce que l’ironie ?', 'Dire le contraire de ce que l’on pense pour faire comprendre sa critique', ['Exagérer pour faire peur', 'Répéter un mot en début de vers'], 'L’ironie suppose un lecteur complice qui comprend le vrai sens. Voltaire l’utilise souvent dans ses contes.'),
        question('Quel genre court se termine souvent par une morale ?', 'La fable', ['Le sonnet', 'L’autobiographie'], 'La fable met en scène des personnages, souvent des animaux, pour transmettre une leçon sur la société.'),
        question('Comment appelle-t-on un texte qui se moque des mœurs ou des institutions ?', 'Une satire', ['Une élégie', 'Une épopée'], 'La satire ridiculise les vices d’une époque pour les corriger ou les dénoncer.'),
        question('Quelle est la différence entre convaincre et persuader ?', 'Convaincre fait appel à la raison, persuader aux émotions', ['Ce sont deux mots exactement synonymes', 'Convaincre fait appel aux émotions, persuader à la raison'], 'Un argument logique convainc ; un appel aux sentiments (pitié, colère) persuade. Les textes engagés combinent souvent les deux.'),
        question('Quel est l’intérêt d’un apologue (fable, conte philosophique) pour dénoncer ?', 'Faire passer une critique à travers un récit plaisant', ['Éviter toute leçon', 'Raconter uniquement des faits réels'], 'Le récit divertit, ce qui rend la leçon plus facile à recevoir et parfois permet d’échapper à la censure.'),
        question('Dans « Quelle belle justice, qui envoie les pauvres en prison ! », quel procédé repère-t-on ?', 'L’antiphrase ironique', ['La personnification', 'L’allitération'], 'Le mot « belle » signifie ici l’inverse : l’auteur juge cette justice injuste.'),
        question('Quel registre cherche à provoquer la pitié ?', 'Le pathétique', ['Le comique', 'Le merveilleux'], 'Le pathétique émeut le lecteur par la souffrance des victimes.'),
        question('À quoi sert une hyperbole dans un texte critique ?', 'Grossir un défaut pour le rendre visible', ['Atténuer une idée', 'Marquer une date précise'], 'L’exagération met en relief ce qui est dénoncé, souvent avec un effet comique ou choquant.'),
        question('Quel connecteur introduit une concession ?', '« certes »', ['« donc »', '« d’abord »'], '« Certes… mais » reconnaît une idée adverse avant de la réfuter : c’est un outil de l’argumentation.'),
      ]),
      order('fr-denoncer-argumenter', 'Organiser une argumentation', [
        { title: 'Ordonne un paragraphe argumentatif.', steps: ['Énoncer l’argument', 'Donner un exemple précis', 'Expliquer l’exemple', 'Conclure le paragraphe en reliant à la thèse'], explain: 'Un paragraphe solide suit le trajet argument → exemple → explication → bilan : l’exemple seul ne suffit jamais.' },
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
            question('Quelle forme poétique Rimbaud utilise-t-il pour « Ma Bohème » ?', 'Un sonnet', ['Une ballade', 'Un poème en prose'], 'Ce poème compte quatorze vers : deux quatrains et deux tercets, comme tout sonnet.'),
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
            question('Quel contraste exprime « Les jours s’en vont je demeure » ?', 'Le temps passe alors que le poète reste immobile', ['Le poète part en voyage', 'Les jours reviennent identiques'], 'Les deux verbes opposés (s’en aller / demeurer) montrent la solitude du poète face au temps qui l’abandonne.'),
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
        question('Combien de vers compte un sonnet ?', '14', ['12', '16'], 'Le sonnet se compose de deux quatrains et de deux tercets, soit quatorze vers.'),
        question('Comment appelle-t-on la répétition d’un même son consonne ?', 'Une allitération', ['Une assonance', 'Une anaphore'], 'L’allitération répète une consonne (« Pour qui sont ces serpents qui sifflent sur vos têtes ? ») ; l’assonance répète une voyelle.'),
        question('Comment appelle-t-on la répétition d’un mot en début de vers ou de phrase ?', 'Une anaphore', ['Une antithèse', 'Une litote'], 'L’anaphore crée un rythme insistant, souvent utilisé dans la poésie engagée.'),
        question('Dans « la terre est bleue comme une orange », quelle figure repère-t-on ?', 'Une comparaison surprenante', ['Une métaphore filée', 'Une hyperbole'], 'Ce vers de Paul Éluard utilise l’outil « comme » pour associer deux éléments inattendus : la poésie surréaliste aime ces rapprochements.'),
        question('Comment s’appellent des rimes disposées AABB ?', 'Des rimes plates (ou suivies)', ['Des rimes croisées', 'Des rimes embrassées'], 'AABB : plates ; ABAB : croisées ; ABBA : embrassées.'),
        question('Qu’est-ce qu’un poème en prose ?', 'Un texte poétique sans vers ni rimes obligatoires', ['Un roman très court', 'Une pièce de théâtre rimée'], 'Baudelaire (Petits poèmes en prose) ou Rimbaud ont montré que la poésie tient aux images et au rythme, pas seulement aux vers.'),
        question('Qu’est-ce qu’un oxymore ?', 'L’association de deux mots de sens opposés', ['Une exagération', 'Un mot qui imite un bruit'], '« Cette obscure clarté » (Corneille) réunit deux idées contraires dans un même groupe de mots.'),
        question('Qu’est-ce qu’une métaphore ?', 'Une image qui rapproche deux réalités sans outil de comparaison', ['Une comparaison avec « comme »', 'La répétition d’un son'], '« Le Poète est un albatros » serait une métaphore ; « est semblable à » en fait une comparaison.'),
        question('Combien de syllabes compte un décasyllabe ?', '10', ['8', '12'], 'Le décasyllabe (dix syllabes) est un vers ancien, utilisé notamment dans les chansons de geste et par Apollinaire.'),
      ]),
      words('fr-poesie-phrases', 'Commenter une image poétique', [
        ['Reconstitue une phrase d’analyse sur Baudelaire.', 'Le poète est comparé à un albatros.', 'Repérer le comparé (le poète) et le comparant (l’albatros) est la première étape de l’analyse d’une image.'],
        ['Reconstitue une phrase d’analyse sur Apollinaire.', 'La Seine symbolise la fuite du temps.', 'Un élément concret (le fleuve) devient le symbole d’une idée abstraite (le temps).'],
        ['Reconstitue une phrase d’analyse sur la forme.', 'L’absence de ponctuation libère le rythme.', 'Sans ponctuation, le lecteur choisit les pauses : le poème coule comme l’eau qu’il évoque.'],
        ['Reconstitue une phrase sur le rôle de la poésie.', 'La poésie renouvelle notre regard sur le monde.', 'C’est l’enjeu de l’entrée « Visions poétiques du monde » : le poète fait voir autrement ce qui nous entoure.'],
      ]),
    ], [
      tag('fr-poesie-reperer', 'Surligner le procédé poétique', [
        ['Le Poète [est semblable au] prince des nuées', 'Dans ce vers de Baudelaire (« L’Albatros »), touche les trois mots qui introduisent le comparant.', '« Est semblable au » introduit « prince des nuées », qui désigne l’albatros.'],
        ['Cette [obscure clarté] qui tombe des étoiles', 'Dans ce vers de Corneille (Le Cid), touche les deux mots dont les sens s’opposent.', 'L’obscurité est associée à la clarté dans le même groupe : c’est un oxymore.'],
        ['Les jours [s’en vont] je [demeure]', 'Chez Apollinaire (« Le Pont Mirabeau »), touche les mots qui expriment le départ et le fait de rester.', '« S’en vont » exprime la fuite des jours ; « demeure » marque l’immobilité du locuteur.', ['Les jours … je', 'vont … je', 'Les jours … demeure']],
      ]),
    ]),

  chapter(subject, 'fr-agir-cite', 'Agir dans la cité : individu et pouvoir', 'Individu et pouvoir',
    'Textes de témoignage et d’engagement du XXe siècle : écrire pour résister, se souvenir et défendre la liberté face à l’oppression.', [
      document('fr-agir-cite-textes', 'Lire des textes d’engagement', [
        {
          title: 'Un poème de la Résistance',
          source: 'Paul Éluard, « Liberté », Poésie et vérité 1942, première strophe.',
          text: 'Sur mes cahiers d’écolier<br>Sur mon pupitre et les arbres<br>Sur le sable sur la neige<br>J’écris ton nom',
          questions: [
            question('Quel procédé structure cette strophe ?', 'L’anaphore de « Sur »', ['L’alexandrin rimé', 'Le dialogue'], 'La reprise de « Sur » en début de vers crée un rythme de litanie ; elle revient tout au long du poème.'),
            question('Quel mot, révélé seulement à la fin du poème, est ce « nom » ?', 'Liberté', ['Paix', 'Amour'], 'Le poème retarde la révélation jusqu’au dernier vers : « Liberté ». Pendant l’Occupation, il est diffusé clandestinement et même largué par avion.'),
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
        question('Sous l’Occupation, comment les poètes résistants publient-ils souvent leurs textes ?', 'Clandestinement, parfois sous un pseudonyme', ['Dans les journaux officiels de Vichy', 'Uniquement après 1960'], 'Les Éditions de Minuit, fondées clandestinement en 1941-1942, publient par exemple Le Silence de la mer de Vercors (1942).'),
        question('Quel personnage de la tragédie grecque, repris par Anouilh en 1944, dit « non » au roi Créon ?', 'Antigone', ['Ulysse', 'Œdipe'], 'Antigone refuse d’obéir à une loi qu’elle juge injuste : elle incarne la révolte de l’individu face au pouvoir.'),
        question('Quel genre rassemble des textes qui racontent des faits vécus pour en garder la trace ?', 'Le témoignage', ['La fable', 'Le conte merveilleux'], 'Le témoignage engage la parole d’une personne qui a vécu les faits, par exemple Primo Levi dans Si c’est un homme.'),
        question('Qu’est-ce que la censure ?', 'Le contrôle ou l’interdiction d’œuvres par une autorité', ['Un genre poétique', 'Une récompense littéraire'], 'Les régimes autoritaires censurent les écrits critiques : les écrivains contournent la censure par l’allusion, l’apologue ou la clandestinité.'),
        question('Pourquoi un auteur choisit-il parfois un récit symbolique plutôt qu’un texte direct ?', 'Pour faire passer sa critique malgré la censure', ['Pour éviter d’avoir des lecteurs', 'Parce que la prose est interdite'], 'L’allégorie ou la fable masquent la cible réelle tout en permettant au lecteur de la reconnaître.'),
        question('Dans Les Châtiments, contre qui Victor Hugo écrit-il ?', 'Napoléon III', ['Louis XIV', 'Charles de Gaulle'], 'Hugo dénonce le coup d’État du 2 décembre 1851 et l’Empire autoritaire qui suit.'),
        question('Quelle phrase exprime un engagement ?', '« Je refuse de me taire devant l’injustice. »', ['« Il faisait beau ce matin-là. »', '« Le train part à huit heures. »'], 'Le verbe « refuser » et l’objet « injustice » expriment une prise de position morale.'),
      ]),
      order('fr-agir-cite-temps', 'Remettre l’histoire des textes dans l’ordre', [
        { title: 'Classe ces œuvres de la plus ancienne à la plus récente.', steps: ['Les Châtiments de Victor Hugo', 'Liberté de Paul Éluard', 'Antigone de Jean Anouilh'], explain: 'Les Châtiments datent de 1853 ; « Liberté » de 1942 ; Antigone est jouée en 1944, sous l’Occupation.' },
        { title: 'Ordonne le parcours d’un texte clandestin sous l’Occupation.', steps: ['Le poète écrit sous un pseudonyme', 'Un imprimeur clandestin tire le texte', 'Des résistants le font circuler', 'Le texte redonne courage aux lecteurs'], explain: 'La littérature clandestine dépend de toute une chaîne de personnes qui prennent des risques.' },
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
            question('Pourquoi le sous-titre parle-t-il d’un « Prométhée moderne » ?', 'Comme le titan qui vola le feu aux dieux, le savant défie les limites humaines', ['Parce que Frankenstein est un dieu grec', 'Parce que le roman se passe en Grèce'], 'Prométhée fut puni pour avoir donné le feu aux hommes : le mythe sert à interroger l’orgueil de la science.'),
            question('Quelle inquiétude ce récit exprime-t-il ?', 'La responsabilité du créateur envers sa création', ['La peur des voyages en mer', 'Le manque d’électricité'], 'Frankenstein abandonne sa créature : le roman pose la question, toujours actuelle, de la responsabilité scientifique.'),
          ],
        },
      ]),
      quiz('fr-progres-notions', 'Science-fiction et progrès', [
        question('Qu’est-ce qu’une dystopie ?', 'Un récit qui décrit une société imaginaire inquiétante', ['Une société parfaite et heureuse', 'Un traité de physique'], 'La dystopie est l’inverse de l’utopie : elle alerte le lecteur sur des dérives possibles (contrôle, surveillance, perte de liberté).'),
        question('Qu’est-ce qu’une utopie ?', 'Une société idéale imaginée', ['Un roman policier', 'Une catastrophe naturelle'], 'Le mot vient de Thomas More (1516) : un « lieu de nulle part » où tout serait parfait.'),
        question('Quel roman de George Orwell (1949) imagine une société de surveillance totale ?', '1984', ['Le Tour du monde en quatre-vingts jours', 'Candide'], 'Dans 1984, « Big Brother » surveille chaque citoyen : le roman alerte contre le totalitarisme.'),
        question('Sur quoi repose la vraisemblance d’un récit de science-fiction ?', 'Sur des connaissances scientifiques réelles ou plausibles', ['Sur la magie et les fées', 'Sur des dates historiques exactes'], 'La science-fiction extrapole à partir du savoir réel, à la différence du merveilleux qui admet la magie.'),
        question('Quelle attitude face au progrès un texte d’anticipation peut-il exprimer ?', 'Fascination ou inquiétude, parfois les deux', ['Uniquement l’enthousiasme', 'Uniquement l’ennui'], 'Le programme invite à étudier cette ambivalence : le progrès émerveille mais peut aussi menacer l’humain.'),
        question('Quel mot désigne un robot à l’apparence humaine ?', 'Un androïde', ['Un anachronisme', 'Un aphorisme'], 'Un androïde (du grec andros, homme) imite l’humain : il interroge les frontières entre l’homme et la machine.'),
        question('Quel préfixe signifie « à distance » dans « télescope » ou « téléphone » ?', 'télé-', ['micro-', 'auto-'], 'Télé- vient du grec et signifie « loin » ; micro- signifie « petit », auto- « soi-même ».'),
      ]),
      words('fr-progres-phrases', 'Formuler une réflexion', [
        ['Reconstitue une thèse sur le progrès.', 'Le progrès scientifique doit rester au service des humains.', 'Une thèse est une phrase affirmative claire, que l’on défend ensuite par des arguments et des exemples.'],
        ['Reconstitue une phrase d’analyse sur Frankenstein.', 'Le savant ne mesure pas les conséquences de sa découverte.', 'Le roman de Mary Shelley est souvent cité pour illustrer la responsabilité des scientifiques.'],
        ['Reconstitue une phrase d’analyse sur la dystopie.', 'La dystopie alerte le lecteur sur les dangers du futur.', 'En imaginant le pire, le récit dystopique pousse à réfléchir au présent.'],
        ['Reconstitue une phrase sur Jules Verne.', 'Jules Verne imagine des machines à partir des sciences de son temps.', 'L’anticipation part de connaissances réelles pour imaginer l’avenir.'],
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
        question('Combien de propositions dans « Elle ouvrit la porte, regarda dehors et sourit » ?', '3', ['1', '2'], 'Il y a trois verbes conjugués, donc trois propositions, reliées par juxtaposition (virgule) et coordination (« et »).'),
        question('Quelle est la fonction de « inquiet » dans « Le gardien semblait inquiet » ?', 'Attribut du sujet', ['COD', 'Complément du nom'], 'Après un verbe d’état (sembler), l’adjectif qui qualifie le sujet est attribut du sujet.'),
        question('Quelle est la fonction de « de la mer » dans « le bruit de la mer » ?', 'Complément du nom', ['Complément d’objet indirect', 'Complément circonstanciel de lieu'], 'Le groupe prépositionnel complète le nom « bruit » : c’est un complément du nom, supprimable dans le groupe nominal.'),
        question('Quelle est la nature de « lentement » ?', 'Un adverbe', ['Un adjectif', 'Un nom'], 'Les adverbes en -ment sont invariables et modifient souvent un verbe.'),
        question('Dans « Je lui parle », quelle est la fonction de « lui » ?', 'COI (complément d’objet indirect)', ['COD', 'Sujet'], 'On parle « à quelqu’un » : « lui » remplace un complément introduit par « à », donc un COI.'),
      ]),
      quiz('fr-grammaire-verbe', 'Temps, modes et voix', [
        question('Quelle est la valeur du présent dans « La Terre tourne autour du Soleil » ?', 'Présent de vérité générale', ['Présent de narration', 'Présent d’habitude'], 'Ce présent énonce un fait toujours vrai, indépendant du moment où l’on parle.'),
        question('Dans un récit au passé, quelle est la valeur habituelle de l’imparfait dans « La maison était grande et silencieuse » ?', 'La description, l’arrière-plan', ['Une action soudaine de premier plan', 'Un ordre'], 'L’imparfait pose le décor ; le passé simple fait avancer les actions principales.'),
        question('Quelle est la valeur du passé simple dans « Soudain, la porte claqua » ?', 'Une action brève de premier plan', ['Une habitude', 'Une description'], 'Le passé simple présente une action ponctuelle et achevée qui fait avancer le récit.'),
        question('À quel mode est « qu’il vienne » ?', 'Au subjonctif', ['À l’indicatif', 'À l’impératif'], 'Après « je souhaite », par exemple, le subjonctif présente le fait comme souhaité plutôt que constaté.'),
        question('Quelle est la valeur du conditionnel dans « Pourriez-vous m’aider ? » ?', 'La politesse', ['Le futur dans le passé', 'L’hypothèse irréelle'], 'Le conditionnel atténue la demande : c’est le conditionnel de politesse.'),
        question('Transforme à la voix passive : « Le jury récompense l’élève. »', 'L’élève est récompensé par le jury.', ['L’élève récompense le jury.', 'Le jury est récompensé par l’élève.'], 'À la voix passive, le COD devient sujet, le verbe se construit avec « être » au même temps, et l’ancien sujet devient complément d’agent.'),
        question('À quel temps est « il aura fini » ?', 'Futur antérieur', ['Plus-que-parfait', 'Passé composé'], 'Auxiliaire au futur (aura) + participe passé : futur antérieur, qui marque une action antérieure à une autre action future.'),
        question('Quel discours dans : Il déclara qu’il partirait le lendemain ?', 'Le discours indirect', ['Le discours direct', 'Le discours narrativisé sans verbe'], 'Pas de guillemets, une subordonnée introduite par « que » et des repères transformés (« le lendemain ») : c’est le discours indirect.'),
        question('Au discours indirect au passé, que devient « demain » ?', '« le lendemain »', ['« hier »', '« aujourd’hui »'], 'Les indicateurs de temps se transposent : demain → le lendemain, hier → la veille, aujourd’hui → ce jour-là.'),
      ]),
      words('fr-grammaire-construire', 'Transformer des phrases', [
        ['Mets à la voix passive : « Les enfants plantent un arbre. »', 'Un arbre est planté par les enfants.', 'Le COD « un arbre » devient sujet ; « planter » au présent passif donne « est planté » ; l’ancien sujet devient complément d’agent.'],
        ['Mets au discours indirect : Il dit : « Je suis prêt. »', 'Il dit qu’il est prêt.', 'Le verbe introducteur est au présent : le temps ne change pas, mais « je » devient « il ».'],
        ['Relie par une relative : « J’ai lu un roman. Ce roman parle de l’exil. »', 'J’ai lu un roman qui parle de l’exil.', 'Le pronom relatif sujet « qui » évite la répétition de « ce roman ».'],
        ['Relie en exprimant la cause : « Il est resté chez lui. Il était malade. »', 'Il est resté chez lui parce qu’il était malade.', '« Parce que » introduit une subordonnée circonstancielle de cause.'],
        ['Relie en exprimant la concession : « Il pleut. Nous sortons. »', 'Bien qu’il pleuve, nous sortons.', '« Bien que » est suivi du subjonctif : « il pleuve ».'],
      ]),
    ], [
      tag('fr-grammaire-delimiter', 'Délimiter les subordonnées', [
        ['Le récit [que tu m’as prêté] se termine en mer.', 'Touche tous les mots de la proposition subordonnée relative.', 'Le pronom relatif « que » reprend « récit ». Le verbe « se termine » appartient à la principale.'],
        ['Nous pensons [que le bateau entrera au port ce soir].', 'Touche tous les mots de la proposition subordonnée complétive.', 'Toute la proposition à partir de « que » est COD de « pensons ».', ['Nous pensons', 'le bateau', 'au port ce soir']],
        ['[Quand les lumières s’éteignent], la salle se tait.', 'Touche tous les mots de la proposition subordonnée de temps.', '« Quand » relie la première proposition à la principale « la salle se tait ».', ['les lumières', 'la salle se tait', 's’éteignent']],
        ['Il allume une lampe [pour que les passants voient le panneau].', 'Touche tous les mots de la proposition subordonnée de but.', '« Pour que » introduit l’objectif recherché, distinct de l’action principale.', ['Il allume une lampe', 'les passants', 'voient le panneau']],
      ]),
    ]),

  chapter(subject, 'fr-reecriture', 'Réécriture et orthographe', 'Réécriture et dictée',
    'Transformer un texte en changeant de personne, de nombre ou de temps, et s’entraîner aux pièges orthographiques de la dictée.', [
      words('fr-reecriture-transformer', 'Réécrire en changeant les marques', [
        ['Réécris au pluriel : « Elle est partie tôt et elle est revenue épuisée. »', 'Elles sont parties tôt et elles sont revenues épuisées.', 'Avec l’auxiliaire « être », le participe passé s’accorde avec le sujet : féminin pluriel ici. L’adjectif « épuisées » s’accorde aussi.'],
        ['Réécris au passé simple : « Il ouvre la lettre et pâlit. »', 'Il ouvrit la lettre et pâlit.', '« Ouvrir » au passé simple : il ouvrit. « Pâlir » a la même forme au présent et au passé simple à la 3e personne du singulier.'],
        ['Réécris à l’imparfait : « Nous voyons la mer et nous courons. »', 'Nous voyions la mer et nous courions.', 'À l’imparfait, « nous » se termine par -ions : voyions (avec y et i), courions.'],
        ['Réécris avec « nous » (deux garçons) : « Je me suis assis et j’ai attendu. »', 'Nous nous sommes assis et nous avons attendu.', 'Le pronom réfléchi change (me → nous), le participe « assis » s’accorde au masculin pluriel avec le sujet ; « attendu » avec avoir et sans COD placé avant reste invariable.'],
        ['Réécris au futur : « Tu prends ton sac et tu vas au stade. »', 'Tu prendras ton sac et tu iras au stade.', '« Aller » au futur a un radical irrégulier : tu iras.'],
        ['Réécris avec « ils » : « Il croit qu’il peut réussir. »', 'Ils croient qu’ils peuvent réussir.', '« Croire » et « pouvoir » changent de radical au pluriel : croient, peuvent.'],
      ]),
      lesson('fr-reecriture-dictee', 'Dictée à trous : accords et orthographe', 'pen', 'dictee', {
        accents: true,
        prompt: 'Écris le mot qui manque',
        items: [
          { text: 'Les lettres qu’elle a [écrites] sont restées sans réponse.', hint: 'participe passé de « écrire »', wrong: ['écrit', 'écrits', 'écrite'], explain: 'Avec « avoir », le participe s’accorde avec le COD placé avant : « qu’ » reprend « les lettres », féminin pluriel.' },
          { text: 'Ils se sont [lavé] les mains avant le repas.', hint: 'participe passé de « laver »', wrong: ['lavés', 'laver', 'lavées'], explain: 'Le COD « les mains » est placé après le verbe : le participe reste invariable. (Ils se sont lavés, sans COD, s’accorderait.)' },
          { text: 'Il faut que tu [sois] à l’heure demain.', hint: 'être, subjonctif présent', wrong: ['soit', 'sois-tu', 'es'], explain: '« Il faut que » impose le subjonctif ; à la 2e personne : que tu sois.' },
          { text: 'Quoi qu’il arrive, nous [resterons] unis.', hint: 'rester, futur', wrong: ['resteront', 'resterions', 'restrons'], explain: 'Le sujet « nous » commande la terminaison -ons ; le futur garde l’infinitif « rester » comme radical.' },
          { text: 'Les feuilles mortes se [ramassent] à la pelle.', hint: 'ramasser, présent', wrong: ['ramasse', 'ramassant', 'ramassés'], explain: 'Le sujet « les feuilles » est au pluriel : terminaison -ent.' },
          { text: 'Elle s’est [aperçue] de son erreur trop tard.', hint: 'participe passé de « s’apercevoir »', wrong: ['aperçu', 'aperçus', 'apercue'], explain: 'Dans « s’apercevoir de » au sens de « se rendre compte de », le participe s’accorde avec le sujet « elle ». Le ç garde le son [s] devant u.' },
          { text: 'Je ne sais pas [quel] chemin prendre.', hint: 'déterminant interrogatif', wrong: ['qu’elle', 'quelle', 'qu’el'], explain: '« Quel » s’accorde avec « chemin », masculin singulier. On ne peut pas le remplacer par « qu’il », donc ce n’est pas « qu’elle ».' },
          { text: 'Il a [dû] partir avant la fin.', hint: 'participe passé de « devoir »', wrong: ['du', 'dut', 'dûe'], explain: 'Le participe passé de « devoir » prend un accent circonflexe au masculin singulier pour le distinguer de l’article « du ».' },
        ],
      }),
      quiz('fr-reecriture-homophones', 'Homophones et accords', [
        question('Complète : « Il ___ trouvé la solution ».', 'a', ['à', 'as'], 'On peut dire « il avait trouvé » : c’est le verbe avoir, sans accent.'),
        question('Complète : « Ils ___ sont allés ce matin ».', 's’en', ['sans', 'c’en'], '« S’en » (se + en) accompagne le verbe « s’en aller » ; « sans » est une préposition qui marque l’absence.'),
        question('Complète : « ___ livres sont sur la table, ce sont les tiens ».', 'Ces', ['Ses', 'C’est'], '« Ces » est un déterminant démonstratif (on montre les livres) ; « ses » indiquerait la possession par « lui » ou « elle ».'),
        question('Quelle phrase est correcte ?', 'Quoique fatiguée, elle continua.', ['Quoi que fatiguée, elle continua.', 'Quoiques fatiguée, elle continua.'], '« Quoique » en un mot signifie « bien que » ; « quoi que » en deux mots signifie « quelle que soit la chose que ».'),
        question('Quelle forme convient : « Les robes ___ que j’ai vues » ?', 'bleues', ['bleu', 'bleus'], 'L’adjectif de couleur simple s’accorde avec le nom : des robes bleues. (Mais « bleu clair », composé, resterait invariable.)'),
        question('Complète : « Elle s’est ___ de partir ».', 'dépêchée', ['dépêché', 'dépêcher'], 'Verbe pronominal sans COD : le participe s’accorde avec le sujet « elle ».'),
        question('Quelle est la bonne forme : « Je ___ que tu viendras » ?', 'pense', ['pence', 'penses'], 'Avec « je », le verbe du 1er groupe se termine par -e au présent.'),
        question('Complète : « Les enfants ___ amusés toute la journée ».', 'se sont', ['ce sont', 'ses sont'], '« Se » est ici le pronom réfléchi du verbe « s’amuser ». On peut vérifier : « ils se sont amusés ».'),
      ]),
    ]),

  chapter(subject, 'fr-redaction', 'Rédaction : imagination et réflexion', 'Rédaction',
    'Méthode pour les deux sujets possibles du brevet : prolonger un récit (imagination) ou défendre une opinion argumentée (réflexion).', [
      order('fr-redaction-methode', 'Planifier sa rédaction', [
        { title: 'Ordonne les étapes avant d’écrire.', steps: ['Lire le sujet et souligner les consignes', 'Choisir entre imagination et réflexion', 'Faire un plan au brouillon', 'Rédiger le texte', 'Relire pour corriger l’orthographe'], explain: 'Garder au moins dix minutes pour relire : l’orthographe et la syntaxe comptent dans l’évaluation de l’écrit.' },
        { title: 'Ordonne un récit d’imagination.', steps: ['Situation initiale qui pose le cadre', 'Élément perturbateur', 'Péripéties', 'Dénouement'], explain: 'Le schéma narratif aide à construire un récit cohérent, qui respecte les données du texte de départ.' },
        { title: 'Ordonne un développement de réflexion.', steps: ['Introduction qui pose la question', 'Premier argument illustré', 'Second argument illustré', 'Conclusion qui répond clairement'], explain: 'Chaque argument est un paragraphe avec un exemple tiré de la lecture, de l’histoire ou de la vie quotidienne.' },
        { title: 'Applique cette méthode de relecture : sens, puis accords, puis ponctuation.', steps: ['Vérifier que le sujet est respecté', 'Contrôler les accords des verbes et des groupes nominaux', 'Vérifier la ponctuation'], explain: 'Une relecture en plusieurs passages permet de se concentrer sur un objectif à la fois.' },
      ]),
      quiz('fr-redaction-pieges', 'Réussir sa copie', [
        question('Un sujet d’imagination demande de « continuer le récit en gardant le point de vue du narrateur ». Que faut-il respecter ?', 'La même personne et les mêmes temps que le texte', ['Passer à la troisième personne', 'Écrire un poème en vers'], 'Le prolongement doit rester cohérent avec le texte source : narrateur, temps du récit et personnages.'),
        question('Qu’apporte un exemple dans une réflexion ?', 'Il illustre et rend concret l’argument', ['Il remplace l’argument', 'Il sert uniquement à allonger la copie'], 'L’exemple prouve l’argument ; il doit ensuite être expliqué.'),
        question('Quel connecteur introduit une conclusion ?', '« En définitive »', ['« Par exemple »', '« Tout d’abord »'], '« En définitive », « finalement », « ainsi » annoncent le bilan.'),
        question('Comment varier les reprises d’un personnage nommé Léa ?', 'Utiliser « la jeune fille », « elle », « l’adolescente »', ['Répéter « Léa » à chaque phrase', 'Ne jamais la nommer'], 'Les reprises nominales et pronominales évitent les répétitions et enrichissent le texte.'),
        question('Dans un récit au passé, quels temps choisir en priorité ?', 'L’imparfait et le passé simple', ['Le futur et le conditionnel', 'Le présent et le subjonctif'], 'Le passé simple fait avancer les actions, l’imparfait décrit : c’est le couple de base du récit au passé.'),
        question('Comment insérer un dialogue dans un récit ?', 'Avec des guillemets ou des tirets et des verbes de parole', ['Sans aucune ponctuation', 'En le mettant en majuscules'], 'Les guillemets ouvrent le dialogue, les tirets signalent les changements d’interlocuteur, et les verbes de parole (répliqua, murmura) précisent le ton.'),
        question('Que faut-il faire dans la conclusion d’une réflexion ?', 'Répondre clairement à la question posée', ['Introduire un argument entièrement nouveau', 'Recopier l’introduction'], 'La conclusion fait le bilan et peut ouvrir sur une question proche.'),
        question('Le sujet demande « Selon vous, la lecture rend-elle libre ? ». Quel type de sujet est-ce ?', 'Un sujet de réflexion', ['Un sujet d’imagination', 'Une question de grammaire'], 'La formule « selon vous » appelle une opinion argumentée.'),
      ]),
    ]),
];
