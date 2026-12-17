import { chapter, document, order, question, quiz, sort, words } from './outils.js';

const subject = 'emc';

// Programme d'EMC de 3e applicable à la rentrée 2026 (BO n° 24 de 2024), « Faire vivre la démocratie » :
// les règles de la démocratie, la formation de l'opinion, l'engagement collectif.
// Banque de révision ludique, pas une simulation d'épreuve.
export default [
  chapter(subject, 'emc-regles', 'Les règles qui font vivre la démocratie', 'Règles de la démocratie',
    'Souveraineté du peuple, Constitution, séparation des pouvoirs, élections, État de droit et contrôle des lois.', [
      document('emc-regles-textes', 'Lire les textes fondateurs', [
        {
          title: 'La souveraineté du peuple',
          source: 'Constitution du 4 octobre 1958, articles 2 et 3 — extraits.',
          text: 'Son principe est : gouvernement du peuple, par le peuple et pour le peuple. […] La souveraineté nationale appartient au peuple qui l’exerce par ses représentants et par la voie du référendum. […] Sont électeurs, dans les conditions déterminées par la loi, tous les nationaux français majeurs des deux sexes, jouissant de leurs droits civils et politiques.',
          questions: [
            question('Qui détient le pouvoir en démocratie selon ce texte ?', 'Le peuple', ['Le président seul', 'Les juges'], 'La souveraineté appartient au peuple : c’est le fondement de la démocratie.'),
            question('Quels sont les deux moyens d’exercer la souveraineté cités ?', 'Élire des représentants et voter lors d’un référendum', ['Manifester et faire grève', 'Signer une pétition et écrire au maire'], 'La démocratie représentative passe par l’élection ; le référendum permet au peuple de décider directement.'),
            question('Quelles conditions sont énoncées ici pour voter aux élections nationales ?', 'Être de nationalité française, majeur et jouir de ses droits civils et politiques', ['Être propriétaire et âgé de 25 ans', 'Être un homme de plus de 21 ans'], 'Le suffrage est universel : femmes et hommes majeurs, sans condition de fortune. Les citoyens des autres États de l’UE résidant en France peuvent, sous conditions, y voter aux municipales et aux européennes.'),
          ],
        },
        {
          title: 'Séparer les pouvoirs',
          source: 'Déclaration des droits de l’homme et du citoyen de 1789, article 16.',
          text: 'Toute société dans laquelle la garantie des droits n’est pas assurée, ni la séparation des pouvoirs déterminée, n’a point de Constitution.',
          questions: [
            question('Quels sont les trois pouvoirs à séparer ?', 'Législatif, exécutif et judiciaire', ['Militaire, religieux et économique', 'Local, national et européen'], 'Faire la loi, l’appliquer et juger : confiés à des institutions différentes, ces pouvoirs se limitent mutuellement.'),
            question('Pourquoi séparer les pouvoirs ?', 'Pour éviter qu’une seule personne ou institution ne devienne toute-puissante', ['Pour ralentir volontairement l’État', 'Pour supprimer les élections'], 'Montesquieu l’expliquait : « il faut que, par la disposition des choses, le pouvoir arrête le pouvoir ».'),
            question('Qui exerce le pouvoir législatif en France ?', 'Le Parlement (Assemblée nationale et Sénat)', ['Le gouvernement', 'Les tribunaux'], 'Le Parlement vote les lois et contrôle l’action du gouvernement.'),
          ],
        },
        {
          title: 'Une motion de censure',
          source: 'Synthèse pédagogique écrite pour cette activité.',
          text: 'Le 4 décembre 2024, une majorité de députés vote une motion de censure contre le gouvernement de Michel Barnier, qui doit démissionner. C’est la première fois depuis 1962 qu’un gouvernement est renversé de cette manière sous la Ve République.',
          questions: [
            question('Quelle assemblée peut renverser le gouvernement en adoptant une motion de censure ?', 'L’Assemblée nationale', ['Le Sénat', 'Le Congrès du Parlement'], 'Seule l’Assemblée nationale peut renverser le gouvernement par une motion de censure.'),
            question('Quel contre-pouvoir le vote du 4 décembre 2024 illustre-t-il ?', 'Des députés peuvent contraindre le gouvernement à démissionner.', ['Le Sénat peut imposer au président de nommer un nouveau Premier ministre.', 'Le Conseil constitutionnel peut retirer leur mandat aux députés.'], 'La motion a obtenu la majorité des membres de l’Assemblée nationale. Le Premier ministre doit alors remettre au président la démission du gouvernement.'),
            question('Après la démission d’un gouvernement, qui nomme le nouveau Premier ministre ?', 'Le président de la République', ['Les députés par un vote', 'Le gouvernement sortant par décret'], 'La Constitution donne ce pouvoir au président. Les rapports de force à l’Assemblée comptent car celle-ci peut censurer le gouvernement nommé.'),
          ],
        },
      ]),
      quiz('emc-regles-quiz', 'Connaître les institutions', [
        question('Pour combien d’années le président de la République est-il élu ?', '5 ans', ['7 ans', '4 ans'], 'Le quinquennat a été adopté par référendum en 2000 et appliqué depuis 2002. Le président ne peut faire plus de deux mandats consécutifs.'),
        question('Combien de députés siègent à l’Assemblée nationale ?', '577', ['348', '100'], 'Les 577 députés sont élus pour cinq ans au suffrage universel direct.'),
        question('Un conseil municipal désigne des délégués qui voteront pour élire les sénateurs. Pourquoi parle-t-on de suffrage indirect ?', 'Les citoyens élisent des représentants, puis des grands électeurs comme ces délégués votent pour les sénateurs', ['Les citoyens comme ces délégués votent sur le même bulletin pour choisir les sénateurs', 'Les députés choisissent les sénateurs sans participation des collectivités'], 'Les sénateurs sont élus pour six ans par un collège de grands électeurs, composé notamment de parlementaires, d’élus locaux et de délégués des conseils municipaux. Le vote des citoyens aux municipales ne désigne pas directement les sénateurs.'),
        question('Quel est le rôle du Conseil constitutionnel ?', 'Vérifier que les lois respectent la Constitution', ['Voter le budget', 'Juger les crimes'], 'Il peut censurer une loi contraire à la Constitution. Depuis 2010, un justiciable peut le saisir indirectement par une question prioritaire de constitutionnalité (QPC).'),
        question('Que signifie « État de droit » ?', 'Tous, y compris l’État, sont soumis au droit et à des juges indépendants', ['L’État peut agir sans aucune règle', 'Seuls les citoyens doivent respecter la loi'], 'Dans un État de droit, les droits sont garantis et les décisions publiques peuvent être contestées devant la justice.'),
        question('Quelle est la devise de la République française ?', 'Liberté, Égalité, Fraternité', ['Travail, Famille, Patrie', 'Unité, Paix, Progrès'], 'Elle est inscrite à l’article 2 de la Constitution. « Travail, Famille, Patrie » était la devise du régime de Vichy.'),
        question('Que dit l’article 1 de la Constitution ?', 'La France est une République indivisible, laïque, démocratique et sociale', ['La France est une monarchie parlementaire', 'La France est une fédération de régions'], 'Ces quatre adjectifs résument les principes de la République.'),
        question('Il y a 100 bulletins valables pour des candidats, 5 blancs et 3 nuls. Combien compte-t-on de suffrages exprimés ?', '100', ['105', '108'], 'Les bulletins blancs sont décomptés séparément des nuls. Ni les blancs ni les nuls ne sont comptés comme suffrages exprimés.'),
        question('À quel âge l’inscription sur les listes électorales est-elle automatique ?', 'À 18 ans, après le recensement citoyen', ['À 16 ans', 'À 21 ans'], 'Le recensement à 16 ans permet l’inscription d’office à 18 ans ; il faut tout de même vérifier sa situation, par exemple après un déménagement.'),
        question('Dans une démocratie, pourquoi la majorité doit-elle respecter la minorité ?', 'Parce que les droits fondamentaux de chacun ne dépendent pas d’un vote', ['Parce que la minorité gouverne', 'Parce que la majorité n’a aucun pouvoir'], 'La majorité décide, mais elle ne peut supprimer les libertés de l’opposition : sinon on parle de « tyrannie de la majorité ».'),
      ]),
      order('emc-regles-loi', 'Suivre le parcours d’une loi', [
        { title: 'Ordonne le parcours d’une loi ordinaire, dans un cas où le Conseil constitutionnel est saisi avant la promulgation.', steps: ['Un projet ou une proposition de loi est déposé', 'L’Assemblée nationale et le Sénat examinent le texte, qui est adopté', 'Le Conseil constitutionnel contrôle le texte adopté', 'Le président promulgue la loi', 'La loi est publiée au Journal officiel'], explain: 'Le texte fait la navette entre les assemblées ; l’Assemblée nationale peut avoir le dernier mot. Le contrôle avant la promulgation suppose une saisine pour une loi ordinaire.' },
        { title: 'Ordonne le déroulement d’un vote dans un bureau de vote, lorsque tu prends sur place les bulletins et dois présenter une pièce d’identité.', steps: ['Prendre une enveloppe et au moins deux bulletins', 'Choisir dans l’isoloir le bulletin à placer dans l’enveloppe', 'Présenter sa pièce d’identité à la table de vote', 'Glisser l’enveloppe dans l’urne', 'Signer la liste d’émargement'], explain: 'Prendre plusieurs bulletins et passer dans l’isoloir préservent le secret du vote. L’identité est contrôlée à la table de vote ; la signature atteste que l’électeur a voté.' },
        { title: 'Ordonne les étapes de l’élection des délégués de classe.', steps: ['Les élèves volontaires déclarent leur candidature', 'Chaque candidat expose ses propositions à la classe', 'Les élèves votent à bulletin secret', 'Les voix sont dépouillées publiquement'], explain: 'L’élection des délégués applique au collège les règles d’une élection démocratique : candidature, campagne, vote secret, dépouillement transparent.' },
      ]),
    ]),

  chapter(subject, 'emc-opinion', 'Former son opinion et débattre', 'Opinion et débat',
    'Liberté d’expression et ses limites, pluralisme des médias, vérification de l’information, réseaux sociaux et débat argumenté.', [
      document('emc-opinion-docs', 'Analyser des situations', [
        {
          title: 'Une liberté précieuse… et encadrée',
          source: 'Déclaration des droits de l’homme et du citoyen de 1789, article 11.',
          text: 'La libre communication des pensées et des opinions est un des droits les plus précieux de l’Homme : tout Citoyen peut donc parler, écrire, imprimer librement, sauf à répondre de l’abus de cette liberté dans les cas déterminés par la Loi.',
          questions: [
            question('Quelle liberté cet article garantit-il ?', 'La liberté d’expression', ['La liberté de circulation', 'La liberté du commerce'], 'Parler, écrire et publier librement sont au cœur de la démocratie : sans elle, pas de débat public.'),
            question('Que signifie « répondre de l’abus de cette liberté » ?', 'Celui qui abuse de sa liberté peut être sanctionné selon la loi', ['Il faut répondre à tous les messages', 'La liberté d’expression est totale, sans limite'], 'La loi sanctionne par exemple la diffamation, l’injure, le harcèlement ou la provocation à la haine.'),
            question('Lequel de ces propos dépasse les limites de la liberté d’expression ?', 'Un message appelant à la haine contre un groupe en raison de sa religion', ['Une critique argumentée d’une décision du gouvernement', 'Un avis négatif sur un film'], 'Critiquer une idée ou un pouvoir est permis ; inciter à la haine contre des personnes est un délit.'),
          ],
        },
        {
          title: 'Une image virale',
          source: 'Situation d’entraînement écrite pour cette activité.',
          text: 'Une vidéo montrant un pont qui s’effondre circule sur un réseau social avec la légende « Ça vient d’arriver dans notre ville ! ». Elle a été partagée 50 000 fois en une heure. Une recherche d’image inversée montre qu’elle a été filmée il y a cinq ans dans un autre pays.',
          questions: [
            question('Que permet d’établir la recherche sur cette publication ?', 'La légende donne un lieu et une date qui ne correspondent pas aux images.', ['La vidéo est un montage créé de toutes pièces.', 'L’auteur a sciemment publié une fausse légende.'], 'La vidéo a été tournée ailleurs et plus tôt. Cela montre que la légende est trompeuse ; la recherche ne permet pas de savoir si son auteur le savait.'),
            question('Quelle démarche permet de vérifier si cette vidéo circulait avant aujourd’hui ?', 'Chercher des images extraites de la vidéo pour retrouver une publication antérieure.', ['Vérifier l’heure du partage de la vidéo par le compte qui la relaie aujourd’hui.', 'Consulter les messages d’alerte du jour publiés par la mairie.'], 'Une recherche d’image inversée peut retrouver une publication datée de la même scène. L’heure de partage du jour ne dit rien sur la date de tournage.'),
            question('Que faire avant de partager une information choquante ?', 'Vérifier la source et chercher si des médias fiables la confirment', ['La partager vite pour prévenir tout le monde', 'Ajouter un commentaire pour la rendre plus forte'], 'Partager sans vérifier, c’est risquer de propager une fausse information ou de provoquer une panique.'),
          ],
        },
        {
          title: 'Un débat au conseil de vie collégienne',
          source: 'Situation d’entraînement écrite pour cette activité.',
          text: 'Au conseil de vie collégienne, les élèves discutent de l’usage du téléphone portable au collège. Inès veut un espace autorisé à la pause méridienne ; Tom pense que cela réduirait les échanges entre élèves. Chacun prend la parole à son tour, donne des arguments et un exemple, puis le conseil vote une proposition à transmettre au chef d’établissement.',
          questions: [
            question('Quelles règles rendent ce débat démocratique ?', 'Prise de parole à tour de rôle, arguments et vote', ['Celui qui parle le plus fort gagne', 'Le délégué décide seul sans écouter'], 'Le débat argumenté permet d’exprimer des désaccords pacifiquement et d’aboutir à une décision collective.'),
            question('Quelle proposition justifie le refus du téléphone pendant la pause ?', 'Je m’y oppose parce que les téléphones risquent de réduire les échanges entre élèves.', ['Je suis contre les téléphones pendant la pause.', 'Le conseil a voté après avoir entendu les deux avis.'], 'Un argument donne une raison à l’appui d’une position. Un exemple ou un fait vérifiable peut ensuite renforcer cette raison.'),
            question('Le conseil de vie collégienne décide-t-il seul du règlement ?', 'Non, il fait des propositions ; le règlement est voté par le conseil d’administration', ['Oui, il remplace le conseil d’administration', 'Oui, chaque élève décide pour lui-même'], 'Le CVC est une instance de participation ; les décisions sur le règlement intérieur relèvent du conseil d’administration, où siègent aussi des représentants des élèves.'),
          ],
        },
      ]),
      quiz('emc-opinion-quiz', 'Médias et information', [
        question('Qu’est-ce que le pluralisme des médias ?', 'L’existence de médias variés exprimant des points de vue différents', ['Un seul média officiel contrôlé par l’État', 'L’interdiction des journaux d’opinion'], 'Le pluralisme permet aux citoyens de confronter des informations et de se forger leur propre opinion.'),
        question('Quelle situation illustre à la fois la liberté de la presse et ses limites fixées par la loi de 1881 ?', 'Un journal peut critiquer la mairie, mais peut être poursuivi pour une diffamation.', ['Une mairie peut exiger d’approuver tous les articles qui la concernent.', 'Un journal peut critiquer la mairie mais ne peut jamais publier un avis sur une décision politique.'], 'La loi du 29 juillet 1881 protège la liberté de publication et définit certaines infractions de presse, dont la diffamation et l’injure.'),
        question('Quelle autorité veille notamment au pluralisme à la télévision et à la radio en France ?', 'L’Arcom', ['La CNIL', 'Le Conseil constitutionnel'], 'L’Arcom régule l’audiovisuel et exerce aussi certaines missions en ligne. La CNIL veille notamment à la protection des données personnelles.'),
        question('Qu’est-ce qu’une « bulle de filtre » ?', 'Le fait que les algorithmes nous montrent surtout des contenus proches de nos goûts', ['Un logiciel antivirus', 'Une zone sans réseau'], 'En ne voyant que des avis semblables aux nôtres, on risque de croire que tout le monde pense comme nous.'),
        question('Qu’est-ce qu’un hypertrucage (« deepfake ») ?', 'Une vidéo ou un son truqués par l’intelligence artificielle', ['Un reportage vérifié', 'Une photo de vacances'], 'Ces montages imitent le visage ou la voix d’une personne réelle : il faut vérifier la source avant d’y croire.'),
        question('Que fait un journaliste avant de publier une information ?', 'Il recoupe ses sources', ['Il publie la première rumeur entendue', 'Il invente des témoignages'], 'Le recoupement consiste à vérifier une information auprès de plusieurs sources indépendantes : c’est la base de la déontologie journalistique.'),
        question('Quel titre annonce un éditorial plutôt qu’un compte rendu du conseil municipal ?', '« La ville doit donner la priorité à la piste cyclable »', ['« Le conseil approuve le projet par 18 voix contre 7 »', '« Le conseil reporte le vote sur la piste cyclable au mois prochain »'], 'L’éditorial défend une position et peut s’appuyer sur des faits. Les deux autres titres rapportent des décisions vérifiables.'),
        question('Un sondage indique que 52 % des 1 000 répondants soutiennent un projet. Que peut-on affirmer ?', '52 % des répondants ont déclaré soutenir le projet.', ['52 % de toute la population soutient exactement le projet.', 'Si un vote était organisé, le projet obtiendrait au moins 52 % des voix.'], 'Un sondage estime une opinion à un moment donné. Sa portée dépend notamment de la composition de l’échantillon et de la formulation des questions.'),
        question('Que signifie « complotisme » ?', 'Expliquer des événements par un prétendu complot caché, sans preuve', ['Vérifier soigneusement une source', 'Organiser une élection'], 'La pensée complotiste rejette les preuves contraires : l’esprit critique consiste à examiner les sources et les faits.'),
      ]),
      words('emc-opinion-argumenter', 'Formuler un argument', [
        ['Au conseil de vie collégienne, Tom vient de défendre l’interdiction du téléphone à la pause. Reconstitue la phrase par laquelle Inès marque son désaccord avec respect.', 'Je comprends ton point de vue, mais je ne suis pas d’accord.', 'Reconnaître l’avis de l’autre avant de le contester permet un débat apaisé. Il reste ensuite à donner une raison.', {
          extra: ['donc'],
          review: question('Tom affirme que le téléphone à la pause réduirait les échanges entre élèves. Quelle réponse d’Inès conteste son avis avec respect et avance un argument ?',
            'Je comprends ta crainte, mais un espace réservé laisserait le reste de la cour sans téléphone.',
            ['Tu dis n’importe quoi : tout le monde veut garder son téléphone.', 'Je comprends ta crainte, donc je retire ma proposition.'],
            'Inès reconnaît l’avis de Tom puis donne une raison qui le discute. Une attaque ne débat pas ; retirer sa proposition n’exprime plus de désaccord.'),
        }],
        ['Une capture d’écran prête au maire la phrase « La cantine fermera lundi ». Ni le site de la mairie ni le journal local n’en parlent. Reconstitue la conclusion prudente.', 'Cette citation reste à vérifier.', 'Une capture d’écran se fabrique ou se sort de son contexte facilement. Sans confirmation, l’information reste à vérifier : cela ne prouve pas encore qu’elle est fausse.', {
          extra: ['diffuser.'],
          review: question('Une capture d’écran prête au maire la phrase « La cantine fermera lundi ». Ni le site de la mairie ni le journal local n’en parlent. Que peut-on conclure à ce stade ?',
            'La citation n’est pas confirmée : il faut la vérifier avant de la diffuser.',
            ['Le maire a forcément tenu ces propos, puisque la capture les montre.', 'La capture a forcément été fabriquée par la personne qui l’a publiée.'],
            'L’absence de confirmation invite à vérifier, par exemple auprès de la mairie. Elle ne permet pas de décider si la citation est authentique ou fabriquée.'),
        }],
        ['Un site inconnu affirme que « 80 % des collégiens dorment moins de 6 heures », sans citer d’enquête. Reconstitue la première démarche de vérification.', 'Je cherche l’enquête qui a produit ce chiffre.', 'Un chiffre se vérifie à sa source : qui a mené l’enquête, quand, auprès de qui et de combien de personnes.', {
          extra: ['l’image', 'recopie'],
          review: question('Un site inconnu affirme que « 80 % des collégiens dorment moins de 6 heures », sans citer d’enquête. Quelle démarche permet le mieux de vérifier ce chiffre ?',
            'Retrouver l’enquête d’origine : qui l’a menée, quand et auprès de combien d’élèves.',
            ['Compter les partages et les mentions « j’aime » de la publication.', 'Demander à quelques amis combien d’heures ils dorment.'],
            'La popularité d’un message ne dit rien de sa fiabilité, et quelques témoignages ne forment pas un échantillon. Seule la source de l’enquête permet de juger le chiffre.'),
        }],
        ['Sous un article du journal du collège, un élève écrit : « Sur Internet, on peut tout dire. » Reconstitue la règle qui lui répond.', 'Chacun peut exprimer ses opinions dans les limites fixées par la loi.', 'La liberté d’expression est un droit fondamental, encadré pour protéger les autres : la loi sanctionne notamment l’injure, la diffamation et les menaces, en ligne comme ailleurs.', {
          extra: ['sans'],
          review: question('Sous un article du journal du collège, quel commentaire exerce la liberté d’expression sans en dépasser les limites ?',
            '« Cet article oublie l’avis des demi-pensionnaires ; je propose de les interroger. »',
            ['« L’auteur de cet article est un menteur et un voleur. »', '« Retrouvons l’auteur à la sortie pour lui faire comprendre. »'],
            'Critiquer un article est permis. Accuser quelqu’un sans preuve ou l’insulter peut relever de la diffamation ou de l’injure ; appeler à s’en prendre à lui est une menace.'),
        }],
      ]),
    ], [
      sort('emc-opinion-redaction', 'Au bureau de vérification', 'Le journal du collège prépare un article sur sa cantine. Classe chaque note du dossier fictif avant publication.',
        [['preuve', 'Fait documenté dans le dossier'], ['avis', 'Opinion assumée'], ['verifier', 'Affirmation à vérifier']], [
          ['Cantine du collège : le menu daté affiché au réfectoire annonce des lentilles le jeudi 12.', 'preuve', 'Le menu documente ce qui est annoncé ; il ne prouve pas ce qui a été servi.'],
          ['Cantine du collège : le compte rendu signé du conseil indique 8 voix pour le nouveau menu et 3 contre.', 'preuve', 'Le document identifié établit le résultat annoncé du vote.'],
          ['Cantine du collège : Yanis écrit que les plats sans viande lui paraissent plus savoureux.', 'avis', 'Yanis exprime un jugement de goût attribué à son auteur.'],
          ['Cantine du collège : un éditorial propose de consulter les élèves plus souvent sur les menus.', 'avis', 'C’est une proposition argumentable, pas un événement observé.'],
          ['Cantine du collège : un message anonyme annonce une fermeture vendredi, sans préciser sa source.', 'verifier', 'L’affirmation est vérifiable : demander une confirmation et consulter un avis officiel avant diffusion.'],
          ['Cantine du collège : une photo sans date est présentée comme preuve que les portions ont diminué cette semaine.', 'verifier', 'Il faut dater et situer la photo, puis comparer des portions mesurées dans des conditions comparables.'],
        ]),
    ]),

  chapter(subject, 'emc-engagement', 'S’engager collectivement', 'Engagement collectif',
    'Associations, syndicats, partis politiques, participation au collège, pétition, service civique et défense : les formes de l’engagement des citoyens.', [
      document('emc-engagement-docs', 'Analyser des formes d’engagement', [
        {
          title: 'La liberté d’association',
          source: 'Loi du 1er juillet 1901 relative au contrat d’association, article 1 ; article 2 bis pour le cas des mineurs.',
          text: 'L’association est la convention par laquelle deux ou plusieurs personnes mettent en commun, d’une façon permanente, leurs connaissances ou leur activité dans un but autre que de partager des bénéfices.',
          questions: [
            question('Selon l’article 1 de la loi de 1901, combien de personnes faut-il au minimum pour former une association ?', 'Deux', ['Trois', 'Sept'], 'La loi de 1901 fixe le minimum à deux. En Alsace-Moselle, un autre régime s’applique : il faut au moins sept membres pour inscrire une association de droit local.'),
            question('Qu’est-ce qui distingue une association d’une entreprise ?', 'Elle ne cherche pas à partager des bénéfices entre ses membres', ['Elle n’a pas le droit d’avoir d’argent', 'Elle doit être créée par l’État'], 'Une association peut avoir des ressources, mais elle poursuit un but sportif, culturel, solidaire… et non l’enrichissement de ses membres.'),
            question('Léa, 14 ans, veut participer à la création d’une association qui relève de la loi de 1901. Que lui faut-il ?', 'Un accord écrit préalable de son représentant légal', ['Une simple information de son représentant légal après la création', 'L’autorisation écrite de la mairie'], 'L’article 2 bis exige un accord écrit préalable avant 16 ans. Dès 16 ans, un mineur peut participer librement à la constitution d’une association.'),
          ],
        },
        {
          title: 'Le droit syndical',
          source: 'Préambule de la Constitution du 27 octobre 1946 — extraits.',
          text: 'Tout homme peut défendre ses droits et ses intérêts par l’action syndicale et adhérer au syndicat de son choix. […] Le droit de grève s’exerce dans le cadre des lois qui le réglementent.',
          questions: [
            question('À quoi sert un syndicat professionnel ?', 'À défendre les droits et intérêts liés à une profession.', ['À trancher les litiges individuels par des jugements.', 'À décider seul des règles qui s’appliquent à toutes les entreprises.'], 'Un syndicat peut par exemple représenter et défendre des salariés dans une négociation sur les salaires ou les conditions de travail.'),
            question('Le droit de grève est-il illimité ?', 'Non, il s’exerce dans le cadre des lois', ['Oui, sans aucune règle', 'Il est interdit en France'], 'Dans certains services publics, un préavis ou un service minimum peuvent être exigés.'),
            question('Quelle est la différence entre un syndicat et un parti politique ?', 'Le parti cherche à conquérir le pouvoir par les élections, le syndicat défend des intérêts professionnels', ['Il n’y en a aucune', 'Le syndicat présente un candidat à la présidentielle'], 'Les partis présentent des candidats et un programme ; les syndicats agissent dans le monde du travail.'),
          ],
        },
        {
          title: 'Une pétition citoyenne',
          source: 'Situation d’entraînement écrite pour cette activité.',
          text: 'Des habitants veulent une piste cyclable sécurisée entre le collège et la gare. Ils créent une association, recueillent des signatures, présentent un dossier au conseil municipal et organisent une réunion publique. Six mois plus tard, la commune inscrit le projet à son budget.',
          questions: [
            question('Pourquoi ces habitants s’engagent-ils collectivement plutôt que seuls ?', 'À plusieurs, leur demande a plus de poids et de visibilité', ['Parce que la loi interdit d’agir seul', 'Pour éviter de rencontrer les élus'], 'L’engagement collectif additionne les forces, les compétences et les voix pour faire avancer l’intérêt général.'),
            question('Quels moyens d’action légaux ont-ils utilisés ?', 'Une association, une pétition et une réunion publique', ['Le blocage violent de la mairie', 'Des menaces contre les élus'], 'En démocratie, on agit par des moyens pacifiques et légaux : débat, pétition, vote, manifestation déclarée.'),
            question('Qui prend finalement la décision ?', 'Le conseil municipal élu', ['L’association seule', 'Le préfet de région'], 'Les citoyens proposent et interpellent ; les élus, responsables devant les électeurs, décident.'),
          ],
        },
      ]),
      quiz('emc-engagement-quiz', 'Les formes de l’engagement', [
        question('Qu’est-ce que le service civique ?', 'Un engagement volontaire indemnisé de 6 à 12 mois au service de l’intérêt général', ['Un service militaire obligatoire', 'Un stage en entreprise'], 'Il est ouvert aux jeunes de 16 à 25 ans (30 ans pour les jeunes en situation de handicap), dans des associations ou des services publics.'),
        question('Qu’est-ce que la Journée défense et citoyenneté (JDC) ?', 'Une journée obligatoire qui présente les enjeux de la défense', ['Un défilé militaire du 14 juillet', 'Une élection'], 'Après le recensement des jeunes Français à 16 ans vient la convocation à la JDC, sauf exemption. Un justificatif de situation peut notamment être demandé pour s’inscrire à l’examen du permis entre 17 et 24 ans.'),
        question('Quel est le rôle d’un délégué de classe ?', 'Représenter les élèves et faire le lien avec l’équipe éducative', ['Punir les élèves', 'Remplacer le professeur principal'], 'Le délégué porte la parole de la classe, notamment au conseil de classe, et rend compte à ses camarades.'),
        question('Lequel de ces engagements est du bénévolat ?', 'Donner de son temps sans rémunération pour une cause ou une association', ['Accomplir une mission de service civique indemnisée', 'Occuper un emploi salarié dans une association'], 'Le bénévole n’est pas rémunéré. Le volontaire en service civique perçoit une indemnité ; un salarié d’association est payé pour son travail.'),
        question('Quel ensemble de signatures peut satisfaire les conditions de soutien d’une initiative citoyenne européenne ?', 'Au moins un million de soutiens, avec le seuil national atteint dans au moins sept États membres.', ['Un million de soutiens dans un seul État membre.', 'Le seuil national dans sept États membres, quel que soit le total des soutiens.'], 'Une initiative recevable est examinée par la Commission, qui explique la suite qu’elle compte donner. Le soutien ne l’oblige pas à proposer une loi.'),
        question('Quel engagement vise à exercer le pouvoir grâce aux élections ?', 'Militer dans un parti ou se présenter à une élection', ['Négocier les salaires au nom d’un syndicat', 'Entraîner bénévolement une équipe dans un club sportif'], 'Un parti propose un projet de société et présente des candidats pour gouverner. Un syndicat défend des intérêts professionnels ; une association sportive poursuit son propre but.'),
        question('Pourquoi le vote des citoyens aux élections ordinaires est-il appelé « devoir civique » ?', 'Voter permet de participer aux décisions démocratiques, même sans obligation légale.', ['S’abstenir entraîne une amende pour chaque électeur.', 'Voter oblige à choisir l’un des candidats.'], 'Aux élections ordinaires, un citoyen peut s’abstenir. Il peut aussi voter blanc pour participer sans choisir de candidat.'),
        question('Lequel est un exemple d’engagement au collège ?', 'Être éco-délégué ou membre du conseil de vie collégienne', ['Arriver à l’heure en cours', 'Faire ses devoirs seul chez soi'], 'Ces rôles permettent aux élèves de participer à des projets collectifs et à la vie de l’établissement.'),
        question('Qu’est-ce que l’intérêt général ?', 'Ce qui profite à l’ensemble de la société, au-delà des intérêts particuliers', ['L’intérêt d’une seule famille', 'Ce que réclame le groupe le plus nombreux, quel qu’en soit l’effet sur les autres'], 'L’engagement collectif cherche souvent à servir l’intérêt général : santé, environnement, solidarité… Il ne se réduit pas à la somme des demandes du groupe le plus nombreux.'),
      ]),
      order('emc-engagement-projet', 'Mener un projet collectif', [
        { title: 'Ordonne les étapes d’un projet solidaire au collège.', steps: ['Repérer le besoin auquel répondre', 'Préparer l’action avec une équipe et le collège', 'Réaliser l’action', 'Faire le bilan avec les participants'], explain: 'On part d’un besoin réel, on organise une réponse, puis on évalue ce qui a fonctionné.' },
        { title: 'Ordonne la création d’une association déclarée relevant de la loi de 1901.', steps: ['Réunir au moins deux membres fondateurs', 'Rédiger et adopter les statuts', 'Déclarer l’association auprès du greffe des associations', 'Faire publier la déclaration au Journal officiel des associations (JOAFE)'], explain: 'Une association de loi 1901 peut exister sans déclaration. Pour avoir la personnalité morale et la capacité juridique, elle doit être déclarée et rendue publique.' },
        { title: 'Ordonne les actions que les habitants peuvent mener pour remettre une pétition à leur commune.', steps: ['Rédiger clairement la demande', 'Présenter la demande aux personnes qui pourraient la soutenir', 'Recueillir les signatures des soutiens', 'Transmettre la pétition aux élus'], explain: 'La pétition permet d’interpeller les élus. Elle ne garantit pas que la demande sera inscrite à l’ordre du jour ni que le projet sera adopté.' },
      ]),
    ]),
];
