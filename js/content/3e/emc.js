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
            question('Devant quelle assemblée le gouvernement est-il responsable ?', 'L’Assemblée nationale', ['Le Sénat', 'Le Conseil constitutionnel'], 'Les députés, élus au suffrage universel direct, peuvent renverser le gouvernement par une motion de censure.'),
            question('Que montre cet événement sur la démocratie ?', 'Le Parlement contrôle le gouvernement', ['Le gouvernement peut dissoudre le Sénat', 'Les élections sont annulées'], 'C’est un exemple concret d’équilibre entre les pouvoirs : l’exécutif doit conserver la confiance des représentants du peuple.'),
            question('Qui nomme le Premier ministre ?', 'Le président de la République', ['Le Sénat', 'Le Conseil d’État'], 'Le président nomme le Premier ministre, en tenant compte de la majorité à l’Assemblée nationale.'),
          ],
        },
      ]),
      quiz('emc-regles-quiz', 'Connaître les institutions', [
        question('Pour combien d’années le président de la République est-il élu ?', '5 ans', ['7 ans', '4 ans'], 'Le quinquennat a été adopté par référendum en 2000 et appliqué depuis 2002. Le président ne peut faire plus de deux mandats consécutifs.'),
        question('Combien de députés siègent à l’Assemblée nationale ?', '577', ['348', '100'], 'Les 577 députés sont élus pour cinq ans au suffrage universel direct.'),
        question('Comment les sénateurs sont-ils élus ?', 'Au suffrage universel indirect, par des grands électeurs', ['Directement par tous les citoyens', 'Par tirage au sort'], 'Les 348 sénateurs sont élus pour six ans par des élus locaux (conseillers municipaux, départementaux, régionaux, députés).'),
        question('Quel est le rôle du Conseil constitutionnel ?', 'Vérifier que les lois respectent la Constitution', ['Voter le budget', 'Juger les crimes'], 'Il peut censurer une loi contraire à la Constitution. Depuis 2010, un justiciable peut le saisir indirectement par une question prioritaire de constitutionnalité (QPC).'),
        question('Que signifie « État de droit » ?', 'Tous, y compris l’État, sont soumis au droit et à des juges indépendants', ['L’État peut agir sans aucune règle', 'Seuls les citoyens doivent respecter la loi'], 'Dans un État de droit, les droits sont garantis et les décisions publiques peuvent être contestées devant la justice.'),
        question('Quelle est la devise de la République française ?', 'Liberté, Égalité, Fraternité', ['Travail, Famille, Patrie', 'Unité, Paix, Progrès'], 'Elle est inscrite à l’article 2 de la Constitution. « Travail, Famille, Patrie » était la devise du régime de Vichy.'),
        question('Que dit l’article 1 de la Constitution ?', 'La France est une République indivisible, laïque, démocratique et sociale', ['La France est une monarchie parlementaire', 'La France est une fédération de régions'], 'Ces quatre adjectifs résument les principes de la République.'),
        question('Le vote blanc est-il compté dans les suffrages exprimés ?', 'Non, il est décompté à part', ['Oui, il compte comme une voix pour le sortant', 'Il est interdit en France'], 'Depuis 2014, les bulletins blancs sont comptés séparément des bulletins nuls, mais ils ne sont pas inclus dans les suffrages exprimés.'),
        question('À quel âge l’inscription sur les listes électorales est-elle automatique ?', 'À 18 ans, après le recensement citoyen', ['À 16 ans', 'À 21 ans'], 'Le recensement à 16 ans permet l’inscription d’office à 18 ans ; il faut tout de même vérifier sa situation, par exemple après un déménagement.'),
        question('Dans une démocratie, pourquoi la majorité doit-elle respecter la minorité ?', 'Parce que les droits fondamentaux de chacun ne dépendent pas d’un vote', ['Parce que la minorité gouverne', 'Parce que la majorité n’a aucun pouvoir'], 'La majorité décide, mais elle ne peut supprimer les libertés de l’opposition : sinon on parle de « tyrannie de la majorité ».'),
      ]),
      order('emc-regles-loi', 'Suivre le parcours d’une loi', [
        { title: 'Ordonne le parcours d’une loi.', steps: ['Un projet ou une proposition de loi est déposé', 'L’Assemblée nationale et le Sénat débattent et votent', 'Le Conseil constitutionnel peut être saisi', 'Le président promulgue la loi', 'La loi est publiée au Journal officiel'], explain: 'Le texte fait la « navette » entre les deux assemblées ; en cas de désaccord, l’Assemblée nationale peut avoir le dernier mot.' },
        { title: 'Ordonne le déroulement d’un vote dans un bureau de vote.', steps: ['Prendre les bulletins et une enveloppe', 'Passer dans l’isoloir', 'Présenter sa pièce d’identité à la table de vote', 'Glisser l’enveloppe dans l’urne', 'Signer la liste d’émargement'], explain: 'L’isoloir garantit le secret du vote ; l’identité est contrôlée devant l’urne et la signature prouve qu’on a voté une seule fois.' },
        { title: 'Ordonne les étapes de l’élection des délégués de classe.', steps: ['Les candidats se présentent', 'Ils exposent leurs propositions', 'Les élèves votent à bulletin secret', 'Les voix sont dépouillées publiquement'], explain: 'L’élection des délégués applique au collège les règles d’une élection démocratique : candidature, campagne, vote secret, dépouillement transparent.' },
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
            question('Quel est le problème de cette publication ?', 'L’image est réelle mais sortie de son contexte', ['Le pont n’a jamais existé', 'La vidéo est trop longue'], 'Une image authentique peut tromper si on change son lieu ou sa date : c’est une forme courante de désinformation.'),
            question('Quel outil a permis de vérifier l’origine de la vidéo ?', 'La recherche d’image inversée', ['Le nombre de partages', 'Le nombre de « likes »'], 'Le succès d’un contenu ne prouve rien : on vérifie la source, la date, le lieu, et on recoupe avec d’autres médias.'),
            question('Que faire avant de partager une information choquante ?', 'Vérifier la source et chercher si des médias fiables la confirment', ['La partager vite pour prévenir tout le monde', 'Ajouter un commentaire pour la rendre plus forte'], 'Partager sans vérifier, c’est risquer de propager une fausse information ou de provoquer une panique.'),
          ],
        },
        {
          title: 'Un débat au conseil de vie collégienne',
          source: 'Situation d’entraînement écrite pour cette activité.',
          text: 'Au conseil de vie collégienne, les élèves discutent de l’usage du téléphone portable au collège. Inès veut un espace autorisé à la pause méridienne ; Tom pense que cela réduirait les échanges entre élèves. Chacun prend la parole à son tour, donne des arguments et un exemple, puis le conseil vote une proposition à transmettre au chef d’établissement.',
          questions: [
            question('Quelles règles rendent ce débat démocratique ?', 'Prise de parole à tour de rôle, arguments et vote', ['Celui qui parle le plus fort gagne', 'Le délégué décide seul sans écouter'], 'Le débat argumenté permet d’exprimer des désaccords pacifiquement et d’aboutir à une décision collective.'),
            question('Qu’est-ce qui distingue un argument d’une simple opinion ?', 'L’argument justifie l’opinion par une raison et un exemple', ['L’argument est dit plus fort', 'Il n’y a aucune différence'], 'Dire « je suis pour » est une opinion ; expliquer pourquoi, preuve à l’appui, c’est argumenter.'),
            question('Le conseil de vie collégienne décide-t-il seul du règlement ?', 'Non, il fait des propositions ; le règlement est voté par le conseil d’administration', ['Oui, il remplace le conseil d’administration', 'Oui, chaque élève décide pour lui-même'], 'Le CVC est une instance de participation ; les décisions sur le règlement intérieur relèvent du conseil d’administration, où siègent aussi des représentants des élèves.'),
          ],
        },
      ]),
      quiz('emc-opinion-quiz', 'Médias et information', [
        question('Qu’est-ce que le pluralisme des médias ?', 'L’existence de médias variés exprimant des points de vue différents', ['Un seul média officiel contrôlé par l’État', 'L’interdiction des journaux d’opinion'], 'Le pluralisme permet aux citoyens de confronter des informations et de se forger leur propre opinion.'),
        question('Quelle loi de 1881 fonde la liberté de la presse en France ?', 'La loi du 29 juillet 1881', ['La loi de 1905', 'La loi de 1901'], 'Elle affirme que l’imprimerie et la librairie sont libres, tout en sanctionnant la diffamation et l’injure.'),
        question('Quelle autorité régule l’audiovisuel et le numérique en France ?', 'L’Arcom', ['Le Sénat', 'L’Assemblée nationale'], 'Créée en 2022, l’Arcom veille notamment au pluralisme et à la protection des mineurs à la télévision, à la radio et en ligne.'),
        question('Qu’est-ce qu’une « bulle de filtre » ?', 'Le fait que les algorithmes nous montrent surtout des contenus proches de nos goûts', ['Un logiciel antivirus', 'Une zone sans réseau'], 'En ne voyant que des avis semblables aux nôtres, on risque de croire que tout le monde pense comme nous.'),
        question('Qu’est-ce qu’un hypertrucage (« deepfake ») ?', 'Une vidéo ou un son truqués par l’intelligence artificielle', ['Un reportage vérifié', 'Une photo de vacances'], 'Ces montages imitent le visage ou la voix d’une personne réelle : il faut vérifier la source avant d’y croire.'),
        question('Que fait un journaliste avant de publier une information ?', 'Il recoupe ses sources', ['Il publie la première rumeur entendue', 'Il invente des témoignages'], 'Le recoupement consiste à vérifier une information auprès de plusieurs sources indépendantes : c’est la base de la déontologie journalistique.'),
        question('Comment distinguer un article d’information d’un article d’opinion ?', 'L’article d’information rapporte des faits ; l’éditorial défend un point de vue', ['Ils sont toujours identiques', 'L’article d’opinion ne contient jamais d’arguments'], 'Les deux sont légitimes dans un journal, mais il faut savoir les reconnaître pour bien lire.'),
        question('Qu’est-ce qu’un sondage d’opinion ?', 'Une enquête auprès d’un échantillon représentatif', ['Un vote officiel', 'Une loi'], 'Un sondage donne une estimation avec une marge d’erreur ; ce n’est pas le résultat d’une élection.'),
        question('Que signifie « complotisme » ?', 'Expliquer des événements par un prétendu complot caché, sans preuve', ['Vérifier soigneusement une source', 'Organiser une élection'], 'La pensée complotiste rejette les preuves contraires : l’esprit critique consiste à examiner les sources et les faits.'),
      ]),
      words('emc-opinion-argumenter', 'Formuler un argument', [
        ['Reconstitue une phrase pour exprimer son désaccord avec respect.', 'Je comprends ton point de vue, mais je ne suis pas d’accord.', 'Reconnaître l’avis de l’autre avant de le contester permet un débat apaisé.'],
        ['Reconstitue un argument appuyé sur un exemple.', 'Par exemple, cette vidéo avait été filmée dans un autre pays.', '« Par exemple » introduit un fait précis qui prouve l’argument.'],
        ['Reconstitue un conseil pour vérifier une information.', 'Je vérifie la source avant de partager une information.', 'Se demander qui a publié, quand et pourquoi est le premier réflexe face à une information.'],
        ['Reconstitue la définition de la liberté d’expression.', 'Chacun peut exprimer ses opinions dans les limites fixées par la loi.', 'La liberté d’expression est un droit fondamental, encadré pour protéger les autres.'],
      ]),
    ], [
      sort('emc-opinion-redaction', 'Au bureau de vérification', 'Le journal du collège prépare un article sur sa cantine. Classe chaque note du dossier fictif avant publication.',
        [['preuve', 'Fait documenté dans le dossier'], ['avis', 'Opinion assumée'], ['verifier', 'Affirmation à vérifier']], [
          ['Le menu daté affiché au réfectoire annonce des lentilles le jeudi 12.', 'preuve', 'Le menu permet de documenter ce qui est annoncé ; il ne prouve pas ce qui a été servi.'],
          ['Le compte rendu signé du conseil indique 8 voix pour le nouveau menu et 3 contre.', 'preuve', 'Le document identifié établit le résultat annoncé du vote.'],
          ['Yanis écrit : « À mon avis, les plats sans viande sont plus savoureux. »', 'avis', 'Yanis exprime un jugement de goût attribué à son auteur.'],
          ['L’éditorial affirme : « Le collège devrait consulter plus souvent les élèves. »', 'avis', 'C’est une proposition argumentable, pas un événement observé.'],
          ['Un message anonyme affirme que la cantine fermera vendredi, sans préciser sa source.', 'verifier', 'L’affirmation est vérifiable : demander une confirmation et consulter un avis officiel avant diffusion.'],
          ['Une photo sans date circule comme preuve que les portions ont diminué cette semaine.', 'verifier', 'Il faut dater et situer la photo, puis comparer des portions mesurées dans des conditions comparables.'],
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
            question('Combien de personnes faut-il au minimum pour créer une association ?', 'Deux', ['Dix', 'Cent'], 'La loi de 1901 rend la création d’une association très simple : deux personnes suffisent.'),
            question('Qu’est-ce qui distingue une association d’une entreprise ?', 'Elle ne cherche pas à partager des bénéfices entre ses membres', ['Elle n’a pas le droit d’avoir d’argent', 'Elle doit être créée par l’État'], 'Une association peut avoir des ressources, mais elle poursuit un but sportif, culturel, solidaire… et non l’enrichissement de ses membres.'),
            question('Un mineur de moins de 16 ans peut-il participer à la création d’une association ?', 'Oui, avec l’accord écrit préalable de son représentant légal', ['Non, il faut avoir 21 ans', 'Oui, dans tous les cas sans accord'], 'L’article 2 bis de la loi de 1901, modifié en 2017, exige cet accord avant 16 ans. Dès 16 ans, le mineur peut participer librement à la création et l’association en informe ses représentants légaux.'),
          ],
        },
        {
          title: 'Le droit syndical',
          source: 'Préambule de la Constitution du 27 octobre 1946 — extraits.',
          text: 'Tout homme peut défendre ses droits et ses intérêts par l’action syndicale et adhérer au syndicat de son choix. […] Le droit de grève s’exerce dans le cadre des lois qui le réglementent.',
          questions: [
            question('À quoi sert un syndicat ?', 'Défendre les droits et les intérêts des salariés', ['Gouverner le pays', 'Organiser les élections présidentielles'], 'Les syndicats négocient avec les employeurs et l’État sur les salaires, les conditions de travail ou les retraites.'),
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
        question('Qu’est-ce que le bénévolat ?', 'Donner de son temps gratuitement pour une cause ou une association', ['Travailler pour un salaire élevé', 'Payer une amende'], 'Plusieurs millions de bénévoles font vivre les associations sportives, culturelles et solidaires en France.'),
        question('Combien de signatures faut-il pour qu’une initiative citoyenne européenne soit examinée par la Commission ?', 'Un million', ['Mille', 'Cent millions'], 'Les signatures doivent venir d’au moins sept pays de l’UE : c’est un outil de démocratie participative à l’échelle européenne.'),
        question('Qu’est-ce qu’un engagement politique ?', 'Militer dans un parti ou se présenter à une élection', ['Acheter un journal', 'Regarder un débat à la télévision'], 'S’engager en politique, c’est agir pour proposer un projet de société et participer au pouvoir.'),
        question('Pourquoi dit-on que voter est un droit et un devoir civique ?', 'C’est un droit garanti, et y participer fait vivre la démocratie', ['Parce qu’on reçoit de l’argent en votant', 'Parce que le vote est réservé aux élus'], 'En France, le vote n’est pas obligatoire ; une forte abstention affaiblit pourtant la représentativité des élus.'),
        question('Lequel est un exemple d’engagement au collège ?', 'Être éco-délégué ou membre du conseil de vie collégienne', ['Arriver à l’heure en cours', 'Faire ses devoirs seul chez soi'], 'Ces rôles permettent aux élèves de participer à des projets collectifs et à la vie de l’établissement.'),
        question('Qu’est-ce que l’intérêt général ?', 'Ce qui profite à l’ensemble de la société, au-delà des intérêts particuliers', ['L’intérêt d’une seule famille', 'Le salaire d’un général'], 'L’engagement collectif cherche souvent à servir l’intérêt général : santé, environnement, solidarité…'),
      ]),
      order('emc-engagement-projet', 'Mener un projet collectif', [
        { title: 'Ordonne les étapes d’un projet solidaire au collège.', steps: ['Repérer le besoin auquel répondre', 'Préparer l’action avec une équipe et le collège', 'Réaliser l’action', 'Faire le bilan avec les participants'], explain: 'On part d’un besoin réel, on organise une réponse, puis on évalue ce qui a fonctionné.' },
        { title: 'Ordonne la création d’une association.', steps: ['Réunir au moins deux membres fondateurs', 'Rédiger les statuts', 'Déclarer l’association en préfecture', 'Recevoir la publication au Journal officiel'], explain: 'La déclaration donne à l’association la capacité juridique : elle peut alors ouvrir un compte, recevoir des subventions, agir en justice.' },
        { title: 'Ordonne le parcours d’une pétition adressée à une commune.', steps: ['Rédiger clairement la demande', 'Recueillir des signatures', 'Transmettre la pétition aux élus', 'Le conseil municipal examine et décide'], explain: 'La pétition permet d’interpeller les élus ; la décision revient aux représentants élus.' },
      ]),
    ]),
];
