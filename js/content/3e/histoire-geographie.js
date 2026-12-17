import { chapter, document, lesson, order, question, quiz, words } from './outils.js';
import { amenager, dynamiques, franceUE } from './geographie.js';

const subject = 'histoire-geographie';

const frise = (id, title, from, to, step, events) => lesson(id, title, 'clock', 'frise', { from, to, step, events });

// Programme d'histoire-géographie de 3e (BO n° 31 du 30 juillet 2020, annexe 3) : trois thèmes
// d'histoire, trois thèmes de géographie, et les méthodes travaillées pour le brevet (analyse de
// documents, développement construit, repères). Banque de révision ludique, pas une simulation d'épreuve.
export default [
  chapter(subject, 'hist-guerres-totales', 'L’Europe, un théâtre majeur des guerres totales (1914-1945)', 'Guerres totales',
    'Première Guerre mondiale et violence de masse, régimes totalitaires de l’entre-deux-guerres, Seconde Guerre mondiale et génocides, la France défaite et occupée : Vichy, collaboration, Résistance.', [
      document('hist-guerres-totales-docs', 'Analyser des documents de guerre', [
        {
          title: 'Dans la tranchée',
          source: 'Texte d’entraînement écrit pour cette activité, inspiré de lettres de soldats français de 1916.',
          text: 'Verdun, mars 1916. Ma chère maman, voilà six jours que nous tenons ce trou d’obus. Les marmites tombent jour et nuit ; on ne peut ni dormir ni se relever. Hier, la moitié de la section a été ensevelie. Ne t’inquiète pas : on dit que nous serons relevés bientôt.',
          questions: [
            question('Quel passage montre le plus directement la violence de masse subie par les soldats ?', '« La moitié de la section a été ensevelie. »', ['« Voilà six jours que nous tenons ce trou d’obus. »', '« On dit que nous serons relevés bientôt. »'], 'L’ensevelissement d’une partie de la section montre l’ampleur des pertes possibles en une seule journée.'),
            question('Quelle arme explique les « marmites » et les trous décrits dans la lettre ?', 'L’artillerie (les obus)', ['Les mitrailleuses', 'Les fusils'], 'Les soldats appellent « marmites » les gros obus. Le bombardement creuse des trous et peut ensevelir des soldats.'),
            question('Que peut-on déduire de « Ne t’inquiète pas » malgré les dangers décrits ?', 'Le soldat cherche peut-être à ménager sa mère.', ['La lettre prouve que le service de censure lui a dicté cette phrase.', 'La phrase confirme que la relève a déjà eu lieu.'], 'La lettre laisse supposer qu’il veut rassurer sa mère. Le contrôle postal existait, mais rien dans ce texte ne permet de savoir s’il explique cette phrase.'),
          ],
        },
        {
          title: 'Les lois de Nuremberg',
          source: 'Loi pour la protection du sang et de l’honneur allemands, 15 septembre 1935, article 1 — traduction.',
          text: 'Les mariages entre Juifs et ressortissants de sang allemand ou apparenté sont interdits. Les mariages célébrés malgré cette interdiction sont nuls.',
          questions: [
            question('Quelle idéologie inspire ce texte ?', 'L’antisémitisme et le racisme nazis', ['Le communisme stalinien', 'Le libéralisme démocratique'], 'Les nazis classent les êtres humains en « races » hiérarchisées et excluent les Juifs de la communauté nationale.'),
            question('Que montre cette loi sur le régime nazi ?', 'L’État totalitaire contrôle jusqu’à la vie privée', ['Le régime protège l’égalité des citoyens', 'Le régime n’intervient pas dans la famille'], 'Un régime totalitaire prétend encadrer tous les aspects de la vie, y compris le mariage, au service de son idéologie.'),
            question('Qui est au pouvoir en Allemagne en 1935 ?', 'Adolf Hitler, chancelier depuis 1933', ['Staline', 'Mussolini'], 'Hitler devient chancelier le 30 janvier 1933, puis supprime en quelques mois les libertés et les partis d’opposition.'),
          ],
        },
        {
          title: 'Deux choix en juin 1940',
          source: 'D’après le discours du maréchal Pétain du 17 juin 1940 et l’appel du général de Gaulle du 18 juin 1940 sur la BBC.',
          text: 'Le 17 juin, Pétain annonce : « C’est le cœur serré que je vous dis aujourd’hui qu’il faut cesser le combat. » Le lendemain, depuis Londres, de Gaulle répond : « Quoi qu’il arrive, la flamme de la résistance française ne doit pas s’éteindre et ne s’éteindra pas. »',
          questions: [
            question('Quelle est la position de Pétain ?', 'Arrêter les combats et demander l’armistice', ['Poursuivre la guerre depuis l’Angleterre', 'Déclarer la guerre au Royaume-Uni'], 'Pétain demande l’armistice, signé le 22 juin 1940 : la France est en partie occupée.'),
            question('Quelle est la position de De Gaulle ?', 'Continuer la lutte aux côtés des Britanniques', ['Collaborer avec l’Allemagne', 'Rester neutre'], 'Depuis Londres, de Gaulle refuse la défaite et fonde la France libre.'),
            question('Que devient le régime installé à Vichy après le 10 juillet 1940 ?', 'Un régime autoritaire qui collabore avec l’Allemagne nazie', ['Une démocratie parlementaire', 'Un gouvernement en exil à Londres'], 'Les pleins pouvoirs votés à Pétain mettent fin à la IIIe République. Vichy collabore, participe aux persécutions et à la déportation des Juifs.'),
          ],
        },
      ]),
      quiz('hist-guerres-totales-quiz', 'Connaître le cours', [
        question('En 1915, quel peuple est victime d’un génocide perpétré par l’Empire ottoman ?', 'Les Arméniens', ['Les Grecs de Crète', 'Les Polonais'], 'À partir de 1915, les autorités ottomanes déportent et massacrent les Arméniens.'),
        question('Quelle bataille, déclenchée par une offensive allemande en février 1916, se poursuit jusqu’en décembre ?', 'Verdun', ['La Somme', 'La Marne'], 'Verdun dure de février à décembre 1916 et fait plus de 300 000 morts. La bataille de la Somme commence en juillet 1916 par une offensive franco-britannique.'),
        question('Quel régime naît en Russie de la révolution d’octobre 1917 ?', 'Un régime communiste dirigé par les bolcheviks', ['Une monarchie constitutionnelle', 'Une république démocratique pluraliste'], 'Lénine et les bolcheviks prennent le pouvoir ; l’URSS est créée en 1922. Staline y impose ensuite un régime totalitaire.'),
        question('Quels sont les points communs des régimes totalitaires ?', 'Parti unique, culte du chef, terreur et propagande', ['Élections libres et presse indépendante', 'Séparation des pouvoirs et liberté d’opinion'], 'L’URSS de Staline et l’Allemagne d’Hitler veulent encadrer la société entière et créer un « homme nouveau ».'),
        question('En France, quelle coalition gagne les élections de 1936 ?', 'Le Front populaire', ['Le Conseil national de la Résistance', 'L’Union nationale de 1914'], 'Le Front populaire (Léon Blum) défend la démocratie face aux ligues et obtient les congés payés et la semaine de 40 heures.'),
        question('Que caractérise une « guerre d’anéantissement » (1939-1945) ?', 'La volonté de détruire l’ennemi, y compris les civils', ['Une guerre sans victimes civiles', 'Une guerre limitée aux mers'], 'Bombardements de villes, massacres, génocides : les civils représentent la majorité des morts.'),
        question('Quel bilan correspond précisément à la Shoah ?', 'Environ 6 millions de Juifs assassinés', ['L’ensemble des soldats morts au combat en Europe', 'L’ensemble des civils morts pendant la Seconde Guerre mondiale'], 'La Shoah est le génocide des Juifs d’Europe : environ 6 millions sont assassinés, notamment lors de fusillades de masse et dans les centres de mise à mort. Le régime nazi et ses alliés ont aussi commis un génocide contre les Roms et les Sinti.'),
        question('Que se passe-t-il les 16 et 17 juillet 1942 à Paris ?', 'La rafle du Vél’ d’Hiv, menée par la police française', ['La libération de Paris', 'L’appel du 18 juin'], 'Plus de 13 000 Juifs, dont environ 4 000 enfants, sont arrêtés à la demande des nazis par la police française, puis déportés.'),
        question('Qui unifie la Résistance intérieure en 1943 au sein du CNR ?', 'Jean Moulin', ['Philippe Pétain', 'Pierre Laval'], 'Envoyé par de Gaulle, Jean Moulin crée le Conseil national de la Résistance en mai 1943 ; il est arrêté en juin et meurt sous la torture.'),
        question('Quelles villes japonaises sont frappées par une bombe atomique en août 1945 ?', 'Hiroshima et Nagasaki', ['Tokyo et Osaka', 'Kobe et Yokohama'], 'Les bombardements des 6 et 9 août et l’entrée en guerre de l’URSS contre le Japon précèdent l’annonce de la capitulation en août. L’acte de capitulation est signé le 2 septembre 1945.'),
      ]),
      frise('hist-guerres-totales-frise', 'Placer les repères 1914-1945', 1910, 1950, 5, [
        { label: 'Début de la Première Guerre mondiale', year: 1914, explain: 'L’Autriche-Hongrie déclare la guerre à la Serbie le 28 juillet. Le conflit s’étend dès le début du mois d’août, notamment à la France.' },
        { label: 'Bataille de Verdun', year: 1916, explain: 'Elle dure de février à décembre 1916.' },
        { label: 'Révolutions russes', year: 1917, explain: 'En février le tsar abdique ; en octobre les bolcheviks prennent le pouvoir.' },
        { label: 'Armistice de la Grande Guerre (11 novembre)', year: 1918, explain: 'Les combats cessent sur le front occidental.' },
        { label: 'Traité de Versailles', year: 1919, explain: 'Le traité impose des pertes territoriales à l’Allemagne. L’article 231 pose sa responsabilité et celle de ses alliés pour les dommages, ce qui fonde les réparations.' },
        { label: 'Hitler nommé chancelier', year: 1933, explain: 'Le 30 janvier 1933 ; la dictature nazie s’installe en quelques mois.' },
        { label: 'Victoire du Front populaire', year: 1936, explain: 'Léon Blum devient président du Conseil.' },
        { label: 'Début de la Seconde Guerre mondiale', year: 1939, explain: 'L’Allemagne envahit la Pologne le 1er septembre 1939.' },
        { label: 'Appel du 18 juin et régime de Vichy', year: 1940, explain: 'De Gaulle appelle à résister ; Pétain reçoit les pleins pouvoirs le 10 juillet.' },
        { label: 'Victoire soviétique à Stalingrad', year: 1943, explain: 'La capitulation allemande du 2 février 1943 marque un tournant de la guerre.' },
        { label: 'Débarquement en Normandie et libération de Paris', year: 1944, explain: 'Le 6 juin 1944 en Normandie ; Paris est libéré le 25 août.' },
        { label: 'Capitulation de l’Allemagne (8 mai)', year: 1945, explain: 'La guerre s’achève en Europe ; le Japon capitule en septembre.' },
      ]),
    ]),

  chapter(subject, 'hist-monde-1945', 'Le monde depuis 1945', 'Le monde depuis 1945',
    'Indépendances et nouveaux États, un monde bipolaire au temps de la guerre froide, affirmation du projet européen, enjeux et conflits dans le monde après 1989.', [
      document('hist-monde-1945-docs', 'Analyser des documents', [
        {
          title: 'Le rideau de fer',
          source: 'Winston Churchill, discours de Fulton (États-Unis), 5 mars 1946 — traduction.',
          text: 'De Stettin dans la Baltique à Trieste dans l’Adriatique, un rideau de fer est descendu à travers le continent. Derrière cette ligne se trouvent toutes les capitales des anciens États d’Europe centrale et orientale.',
          questions: [
            question('Que désigne le « rideau de fer » ?', 'La coupure de l’Europe entre bloc occidental et bloc soviétique', ['Une fortification construite par la France', 'La frontière entre l’Allemagne et la France'], 'L’expression de Churchill résume la division de l’Europe en deux camps opposés après 1945.'),
            question('Qui contrôle les pays situés « derrière cette ligne » ?', 'L’URSS', ['Les États-Unis', 'Le Royaume-Uni'], 'L’Armée rouge occupe l’Europe de l’Est et l’URSS y impose des régimes communistes, les « démocraties populaires ».'),
            question('Pourquoi parle-t-on de « guerre froide » malgré des crises comme celle de Cuba ?', 'Les deux superpuissances rivalisent sans se faire directement la guerre.', ['Les superpuissances cessent toute compétition militaire après 1945.', 'La rivalité se limite aux guerres menées en Europe.'], 'La crainte d’une escalade nucléaire contribue à éviter une guerre directe. La rivalité passe aussi par des conflits indirects et la propagande.'),
          ],
        },
        {
          title: 'L’Europe par des réalisations concrètes',
          source: 'Déclaration de Robert Schuman, ministre français des Affaires étrangères, 9 mai 1950.',
          text: 'L’Europe ne se fera pas d’un coup, ni dans une construction d’ensemble : elle se fera par des réalisations concrètes créant d’abord une solidarité de fait. […] Le gouvernement français propose de placer l’ensemble de la production franco-allemande de charbon et d’acier sous une Haute Autorité commune.',
          questions: [
            question('Quels pays Schuman veut-il d’abord rapprocher ?', 'La France et l’Allemagne (de l’Ouest)', ['Le Royaume-Uni et les États-Unis', 'L’URSS et la Pologne'], 'Après trois guerres en soixante-dix ans, la réconciliation franco-allemande est au cœur du projet européen.'),
            question('Quelle organisation est instituée en 1951 par le traité qui donne suite à cette proposition ?', 'La CECA (Communauté européenne du charbon et de l’acier)', ['L’OTAN', 'L’ONU'], 'Le traité de la CECA entre en vigueur en 1952 et réunit six pays : France, RFA, Italie, Belgique, Pays-Bas, Luxembourg.'),
            question('Pourquoi Schuman propose-t-il de mettre en commun le charbon et l’acier ?', 'Il mise sur la gestion commune de ressources stratégiques pour prévenir une nouvelle guerre franco-allemande.', ['Il veut que chaque pays contrôle seul ses industries stratégiques.', 'Il propose d’arrêter de produire ces ressources dans les deux pays.'], 'Le charbon et l’acier sont essentiels à l’industrie, notamment militaire. Schuman veut créer une « solidarité de fait » par leur gestion commune.'),
          ],
        },
        {
          title: 'L’Inde indépendante',
          source: 'Synthèse pédagogique écrite pour cette activité.',
          text: 'En août 1947, l’Inde britannique est partagée en deux États indépendants, l’Inde et le Pakistan. Gandhi a pris part à la lutte pour l’indépendance en défendant la non-violence. Le partage provoque d’immenses déplacements de population et des violences meurtrières.',
          questions: [
            question('Quelle puissance coloniale quitte l’Inde en 1947 ?', 'Le Royaume-Uni', ['La France', 'Le Portugal'], 'La partition met fin à la domination britannique sur la plus grande partie du sous-continent.'),
            question('Quelle méthode de lutte Gandhi défend-il ?', 'La non-violence et la désobéissance civile', ['La guerre totale', 'Le terrorisme'], 'Boycotts, marches et refus d’obéir aux lois injustes : Gandhi fait pression sans prendre les armes.'),
            question('Quelle difficulté accompagne la naissance des nouveaux États ?', 'Des violences et des déplacements de population', ['Aucune, le partage est pacifique', 'Le retour immédiat des colons'], 'La partition entre Inde et Pakistan entraîne des millions de réfugiés : construire un nouvel État est difficile.'),
          ],
        },
      ]),
      quiz('hist-monde-1945-quiz', 'Connaître le cours', [
        question('Quelle organisation est créée en 1945 pour maintenir la paix ?', 'L’ONU', ['L’OTAN', 'L’Union européenne'], 'La Charte des Nations unies est signée à San Francisco en juin 1945.'),
        question('Comment s’appelle l’aide économique américaine à l’Europe proposée en 1947 ?', 'Le plan Marshall', ['Le pacte de Varsovie', 'La doctrine Jdanov'], 'Les États-Unis aident à reconstruire l’Europe de l’Ouest et à la protéger de l’influence communiste.'),
        question('Qu’est-ce que le blocus de Berlin (1948-1949) ?', 'Les Soviétiques coupent les accès terrestres à Berlin-Ouest', ['Les Occidentaux ferment leurs secteurs de Berlin à tout ravitaillement.', 'Les autorités est-allemandes construisent le mur de Berlin.'], 'Les Occidentaux répondent par un pont aérien. La crise accélère la division, et deux États allemands sont créés en 1949. Le mur de Berlin n’est construit qu’en 1961.'),
        question('Quelle alliance militaire réunit les pays occidentaux en 1949 ?', 'L’OTAN', ['Le pacte de Varsovie', 'Le Conseil de l’Europe'], 'L’Organisation du traité de l’Atlantique Nord unit les États-Unis, le Canada et des pays d’Europe de l’Ouest. Le pacte de Varsovie lui répond en 1955.'),
        question('Que se passe-t-il en octobre 1962 à Cuba ?', 'Une crise liée à l’installation de missiles soviétiques', ['L’indépendance de Cuba vis-à-vis de l’Espagne', 'La chute du mur de Berlin'], 'Le monde frôle la guerre nucléaire ; Khrouchtchev finit par retirer les missiles.'),
        question('Quand l’Algérie devient-elle indépendante ?', '1962', ['1945', '1990'], 'Après une guerre commencée en 1954, les accords d’Évian (mars 1962) conduisent à l’indépendance en juillet 1962.'),
        question('Quel traité de 1957 crée la Communauté économique européenne ?', 'Le traité de Rome', ['Le traité de Versailles', 'Le traité de Maastricht'], 'La CEE (six pays) crée un marché commun entre ses membres.'),
        question('Quel événement de novembre 1989 symbolise la fin de la guerre froide ?', 'La chute du mur de Berlin', ['La construction du mur', 'La crise de Cuba'], 'Le 9 novembre 1989, le mur s’ouvre ; l’Allemagne est réunifiée en 1990 et l’URSS disparaît en décembre 1991.'),
        question('Quel traité signé en 1992 crée l’Union européenne et prévoit une monnaie unique ?', 'Le traité de Maastricht', ['Le traité de Rome', 'L’accord de Schengen'], 'Entré en vigueur en 1993, il instaure aussi la citoyenneté européenne. Les billets et les pièces en euros circulent à partir de 2002.'),
        question('Quel événement de 2001 précède l’intervention militaire en Afghanistan ?', 'Les attentats du 11 septembre aux États-Unis', ['La chute de l’URSS', 'La crise de Suez'], 'Les attentats du 11 septembre, commis par Al-Qaïda, sont suivis par l’intervention militaire dirigée par les États-Unis en Afghanistan.'),
        question('Quel événement montre que la fin de la guerre froide n’a pas mis fin aux violences de masse ?', 'Le génocide des Tutsi au Rwanda en 1994', ['La réunification de l’Allemagne en 1990', 'Le passage aux billets et pièces en euros en 2002'], 'En 1994, les Tutsi sont la cible d’un génocide au Rwanda. De nombreux Hutu qui s’y opposent sont aussi assassinés.'),
      ]),
      frise('hist-monde-1945-frise', 'Placer les repères depuis 1945', 1940, 2010, 10, [
        { label: 'Création de l’ONU', year: 1945, explain: 'Charte signée à San Francisco en juin 1945.' },
        { label: 'Indépendance de l’Inde', year: 1947, explain: 'L’Inde fête son indépendance le 15 août ; le Pakistan la célèbre le 14 août.' },
        { label: 'Blocus de Berlin', year: 1948, explain: 'Juin 1948 à mai 1949 : première grande crise de la guerre froide.' },
        { label: 'Déclaration Schuman', year: 1950, explain: 'Le 9 mai 1950, acte fondateur de la construction européenne.' },
        { label: 'Traités de Rome', year: 1957, explain: 'Création de la CEE par six pays.' },
        { label: 'Construction du mur de Berlin', year: 1961, explain: 'Le 13 août 1961, pour stopper la fuite des Allemands de l’Est.' },
        { label: 'Crise des missiles de Cuba', year: 1962, explain: 'Octobre 1962, au bord de la guerre nucléaire.' },
        { label: 'Chute du mur de Berlin', year: 1989, explain: 'Le 9 novembre 1989.' },
        { label: 'Disparition de l’URSS', year: 1991, explain: 'Décembre 1991 : fin du monde bipolaire.' },
        { label: 'Traité de Maastricht', year: 1992, explain: 'Il crée l’Union européenne.' },
        { label: 'Attentats du 11 septembre', year: 2001, explain: 'Contre le World Trade Center et le Pentagone.' },
        { label: 'Mise en circulation des pièces et billets en euros', year: 2002, explain: 'Le 1er janvier 2002 dans douze pays.' },
      ]),
    ]),

  chapter(subject, 'hist-republique', 'Françaises et Français dans une République repensée', 'La République repensée',
    '1944-1947 : refonder la République ; la Ve République, de la République gaullienne à l’alternance et à la cohabitation ; femmes et hommes dans la société des années 1950 aux années 1980.', [
      document('hist-republique-docs', 'Analyser des documents', [
        {
          title: 'Le Préambule de 1946',
          source: 'Préambule de la Constitution du 27 octobre 1946 (IVe République) — extraits.',
          text: 'La loi garantit à la femme, dans tous les domaines, des droits égaux à ceux de l’homme. […] Chacun a le devoir de travailler et le droit d’obtenir un emploi. […] Elle [la Nation] garantit à tous, notamment à l’enfant, à la mère et aux vieux travailleurs, la protection de la santé, la sécurité matérielle, le repos et les loisirs.',
          questions: [
            question('Quel passage illustre le droit à la protection sociale ?', '« la protection de la santé, la sécurité matérielle, le repos et les loisirs »', ['« Chacun a le devoir de travailler »', '« des droits égaux à ceux de l’homme »'], 'Le Préambule affirme ici des droits économiques et sociaux. Le Préambule de 1958 reconnaît les principes de celui de 1946, qui font partie du bloc de constitutionnalité.'),
            question('Quelle institution créée en 1945 met en œuvre « la protection de la santé » ?', 'La Sécurité sociale', ['Le Conseil constitutionnel', 'L’OTAN'], 'Les ordonnances d’octobre 1945 créent la Sécurité sociale, inspirée du programme du Conseil national de la Résistance.'),
            question('Quel droit les femmes viennent-elles d’exercer pour la première fois en 1945 ?', 'Le droit de vote', ['Le droit de travailler', 'Le droit d’aller à l’école'], 'L’ordonnance du 21 avril 1944 accorde aux femmes le droit de vote et d’éligibilité ; elles votent pour la première fois aux municipales d’avril 1945.'),
          ],
        },
        {
          title: 'Simone Veil à l’Assemblée',
          source: 'Discours de Simone Veil, ministre de la Santé, devant l’Assemblée nationale, 26 novembre 1974 — extrait.',
          text: 'Je voudrais tout d’abord vous faire partager une conviction de femme — je m’excuse de le faire devant cette Assemblée presque exclusivement composée d’hommes : aucune femme ne recourt de gaieté de cœur à l’avortement.',
          questions: [
            question('Quelle loi Simone Veil défend-elle ?', 'La loi autorisant sous conditions l’interruption volontaire de grossesse (IVG)', ['La loi autorisant la contraception', 'La loi abaissant la majorité à 18 ans'], 'Promulguée le 17 janvier 1975, la loi Veil dépénalise certaines IVG sous conditions, d’abord pour cinq ans.'),
            question('Que révèle la remarque sur une Assemblée « presque exclusivement composée d’hommes » ?', 'Les femmes restent très peu représentées à l’Assemblée nationale.', ['Les femmes peuvent voter mais ne peuvent pas se présenter.', 'Les femmes siègent à l’Assemblée en proportion de leur part dans la population.'], 'Les femmes ont déjà le droit de voter et de se présenter. Leur sous-représentation persiste : une révision constitutionnelle en 1999, puis la loi de 2000, visent à favoriser l’égal accès aux mandats.'),
            question('Sous quel président de la République cette loi est-elle adoptée ?', 'Valéry Giscard d’Estaing', ['Charles de Gaulle', 'François Mitterrand'], 'Élu en 1974, Giscard d’Estaing engage des réformes de société, comme la majorité à 18 ans.'),
          ],
        },
      ]),
      quiz('hist-republique-quiz', 'Connaître le cours', [
        question('Quel gouvernement dirige la France à la Libération ?', 'Le GPRF dirigé par de Gaulle', ['Le régime de Vichy', 'Le Front populaire'], 'Le Gouvernement provisoire de la République française (1944-1946) rétablit la République et applique le programme du CNR.'),
        question('Pourquoi l’État nationalise-t-il des entreprises comme Renault ou les houillères en 1945-1946 ?', 'Pour reconstruire le pays et contrôler les secteurs clés', ['Pour les vendre à l’étranger', 'Pour les fermer définitivement'], 'L’État devient acteur de l’économie : énergie (EDF-GDF), banques, transports. Renault est nationalisé pour collaboration.'),
        question('En quelle année la Ve République est-elle fondée ?', '1958', ['1946', '1968'], 'La Constitution est approuvée par référendum le 28 septembre 1958 et promulguée le 4 octobre.'),
        question('Quelle réforme de 1962 renforce la légitimité électorale du président ?', 'Son élection au suffrage universel direct', ['Son élection au suffrage universel indirect', 'La réduction de son mandat de sept à cinq ans'], 'Après le référendum de 1962, les électeurs votent directement pour le président, pour la première fois en 1965. Le quinquennat est adopté en 2000.'),
        question('Que se passe-t-il en mai 1968 ?', 'Une crise étudiante et sociale avec une grève générale', ['L’indépendance de l’Algérie', 'La fin de la Seconde Guerre mondiale'], 'Étudiants et ouvriers contestent la société et le pouvoir gaulliste ; de Gaulle démissionne en 1969 après un référendum perdu.'),
        question('Que signifie « alternance » en 1981 ?', 'La gauche arrive au pouvoir après la droite', ['Un président de gauche doit gouverner avec une majorité parlementaire de droite.', 'Un nouveau président du même camp succède au président sortant.'], 'L’élection de François Mitterrand fait passer le pouvoir de la droite à la gauche. En 1986, un président de gauche et un gouvernement de droite incarnent une cohabitation.'),
        question('Quelle mesure est adoptée en 1981 à l’initiative de Robert Badinter ?', 'L’abolition de la peine de mort', ['Le vote des femmes', 'La création de l’euro'], 'La loi du 9 octobre 1981 abolit la peine de mort en France.'),
        question('Qu’est-ce que la cohabitation, comme en 1986 ?', 'Un président et un Premier ministre de bords politiques opposés', ['Deux présidents en même temps', 'L’union de tous les partis'], 'En 1986, la droite gagne les législatives : Mitterrand nomme Jacques Chirac Premier ministre.'),
        question('En 1974, à quel âge la majorité est-elle abaissée ?', '18 ans', ['16 ans', '21 ans'], 'La loi de 1974 abaisse la majorité civile et électorale de 21 à 18 ans.'),
        question('Comment appelle-t-on la forte croissance économique de 1945 au milieu des années 1970 ?', 'Les Trente Glorieuses', ['La Belle Époque', 'La Grande Dépression'], 'Expression de l’économiste Jean Fourastié : hausse du niveau de vie, exode rural, consommation de masse, puis crise après 1973.'),
        question('Quelle loi de 1965 permet aux femmes mariées de travailler et d’ouvrir un compte sans l’accord de leur mari ?', 'La réforme des régimes matrimoniaux', ['La loi Veil', 'La loi sur la parité'], 'La loi du 13 juillet 1965 marque une étape vers l’autonomie juridique des femmes.'),
      ]),
      frise('hist-republique-frise', 'Placer les repères 1944-1986', 1940, 1990, 5, [
        { label: 'Droit de vote des femmes (ordonnance)', year: 1944, explain: 'Ordonnance du 21 avril 1944 ; premier vote en avril 1945.' },
        { label: 'Création de la Sécurité sociale', year: 1945, explain: 'Ordonnances d’octobre 1945.' },
        { label: 'Constitution de la IVe République', year: 1946, explain: 'Approuvée par référendum le 13 octobre et promulguée le 27 octobre 1946.' },
        { label: 'Naissance de la Ve République', year: 1958, explain: 'Constitution du 4 octobre 1958.' },
        { label: 'Élection du président au suffrage universel direct (référendum)', year: 1962, explain: 'Première élection directe en 1965.' },
        { label: 'Loi autorisant les femmes mariées à travailler sans l’accord du mari', year: 1965, explain: 'Réforme des régimes matrimoniaux.' },
        { label: 'Mai 68', year: 1968, explain: 'Crise étudiante et sociale.' },
        { label: 'Majorité à 18 ans', year: 1974, explain: 'Sous Valéry Giscard d’Estaing.' },
        { label: 'Loi Veil sur l’IVG', year: 1975, explain: 'Promulguée le 17 janvier 1975.' },
        { label: 'Alternance et abolition de la peine de mort', year: 1981, explain: 'Élection de François Mitterrand en mai ; abolition en octobre.' },
        { label: 'Première cohabitation', year: 1986, explain: 'Mitterrand président, Chirac Premier ministre.' },
      ]),
    ]),

  chapter(subject, 'geo-dynamiques', 'Dynamiques territoriales de la France contemporaine', 'Dynamiques territoriales',
    'Les aires urbaines, une nouvelle géographie d’une France mondialisée ; les espaces productifs et leurs évolutions ; les espaces de faible densité et leurs atouts.', [
      document('geo-dynamiques-docs', 'Analyser des documents', [
        {
          title: 'Une France urbaine',
          source: 'D’après l’INSEE, zonage en aires d’attraction des villes (2020).',
          text: 'Selon le zonage de l’Insee publié en 2020, 93 % de la population vit dans l’aire d’attraction d’une ville. Celle-ci associe un pôle d’emplois et une couronne : au moins 15 % des actifs occupés de chaque commune de la couronne travaillent dans le pôle. L’aire d’attraction de Paris regroupe environ 13 millions d’habitants.',
          questions: [
            question('Quelles populations le chiffre de 93 % inclut-il ?', 'Les habitants des pôles et ceux de leurs couronnes', ['Seulement les habitants des pôles', 'Seulement les personnes qui travaillent dans un pôle'], 'L’Insee classe des communes entières, notamment à partir des déplacements domicile-travail. Le chiffre de 93 % porte sur leurs habitants, pas uniquement sur les travailleurs.'),
            question('Qu’est-ce que la périurbanisation ?', 'L’extension des espaces habités autour des villes, dans d’anciennes zones rurales', ['Le retour de tous les habitants au centre-ville', 'La construction de gratte-ciel au centre'], 'Recherche d’un logement plus grand et moins cher : beaucoup de ménages s’installent en périphérie, ce qui allonge les trajets domicile-travail.'),
            question('Quelle conséquence la périurbanisation a-t-elle sur les déplacements ?', 'Elle multiplie les mobilités pendulaires, souvent en voiture', ['Elle supprime les embouteillages', 'Elle rend les transports inutiles'], 'Les « navetteurs » font l’aller-retour quotidien entre domicile et travail, ce qui pose des questions d’environnement et de coût.'),
          ],
        },
        {
          title: 'Un espace productif mondialisé : Toulouse',
          source: 'Synthèse pédagogique écrite pour cette activité.',
          text: 'Autour de Toulouse, l’aéronautique et le spatial emploient des dizaines de milliers de personnes. Airbus y assemble des avions dont les pièces arrivent d’usines situées en France, en Allemagne, en Espagne et au Royaume-Uni. Universités, laboratoires et entreprises sous-traitantes forment un pôle de compétitivité.',
          questions: [
            question('Pourquoi cet espace productif est-il dit « mondialisé » ?', 'Il dépend d’échanges et de clients dans le monde entier', ['Il ne vend qu’à la ville de Toulouse', 'Il fonctionne sans transport'], 'Les pièces viennent de plusieurs pays et les avions sont vendus à des compagnies du monde entier.'),
            question('Quel est l’intérêt de rapprocher universités, laboratoires et entreprises ?', 'Favoriser l’innovation grâce aux échanges', ['Réduire le nombre d’étudiants', 'Éviter toute recherche'], 'Un pôle de compétitivité ou une technopole (comme Sophia Antipolis) associe recherche, formation et production.'),
            question('Quel secteur regroupe le plus d’emplois en France ?', 'Le secteur tertiaire (services)', ['Le secteur primaire', 'Le secteur secondaire'], 'Le secteur tertiaire regroupe les services marchands et non marchands, dont le commerce, les transports, la santé et l’enseignement.'),
          ],
        },
        {
          title: 'Revivre au village',
          source: 'Situation d’entraînement écrite pour cette activité.',
          text: 'Dans une commune de 12 habitants par km² du Massif central, l’école menaçait de fermer. Depuis l’arrivée de la fibre optique, plusieurs familles se sont installées pour télétravailler. Un tiers-lieu a ouvert, et les gîtes accueillent des randonneurs une grande partie de l’année.',
          questions: [
            question('Quel type d’espace est décrit ?', 'Un espace de faible densité', ['Une métropole', 'Une zone industrialo-portuaire'], 'Peu d’habitants au km², éloignement des grandes villes : ces espaces couvrent une large part du territoire, notamment la « diagonale des faibles densités ».'),
            question('Quel aménagement rend possible l’installation de télétravailleurs ?', 'La fibre optique (Internet à très haut débit)', ['Une autoroute à huit voies', 'Un aéroport international'], 'L’accès au numérique est un enjeu majeur d’égalité entre territoires.'),
            question('Quels atouts de cet espace sont mis en valeur ?', 'Le cadre de vie, le tourisme vert et le télétravail', ['Les grandes usines et les gratte-ciel', 'La forte densité de population'], 'Les espaces de faible densité ne sont pas seulement en déclin : certains attirent de nouveaux habitants et développent de nouvelles activités.'),
          ],
        },
      ]),
      quiz('geo-dynamiques-quiz', 'Connaître le cours', [
        question('Qu’est-ce que la métropolisation ?', 'La concentration des populations, activités et pouvoirs dans les grandes villes', ['La disparition des villes', 'La construction de villages neufs'], 'Les métropoles concentrent sièges sociaux, universités, emplois qualifiés et connexions internationales.'),
        question('Comment appelle-t-on les communes urbanisées en continuité avec la ville-centre, autour d’elle ?', 'La banlieue', ['La couronne périurbaine', 'La ville-centre'], 'La banlieue prolonge le bâti de la ville-centre. La couronne périurbaine est liée au pôle notamment par les déplacements domicile-travail, même quand le bâti n’est pas continu.'),
        question('Qu’est-ce que la gentrification ?', 'L’installation de ménages aisés dans des quartiers populaires rénovés', ['L’arrivée d’usines dans un quartier', 'Le départ de tous les habitants'], 'Les prix augmentent et les habitants modestes peuvent être repoussés plus loin.'),
        question('Qu’est-ce qu’une ZIP ?', 'Une zone industrialo-portuaire', ['Une zone interdite aux piétons', 'Un parc naturel protégé'], 'Fos-sur-Mer (Marseille) ou Le Havre associent port et industries lourdes : raffineries, chimie, sidérurgie.'),
        question('Quel aménagement montre la spécialisation touristique d’un espace de montagne ?', 'Des remontées mécaniques et des hébergements de vacances', ['Des silos raccordés à une ligne de fret', 'Un atelier de montage et ses entrepôts logistiques'], 'La station de ski combine un accès aux pistes et une capacité d’accueil. Les autres aménagements correspondent plutôt à des fonctions agricoles ou industrielles.'),
        question('Que désigne la « diagonale des faibles densités » ?', 'Une bande peu peuplée allant du nord-est au sud-ouest de la France', ['La côte méditerranéenne', 'L’autoroute Paris-Lyon'], 'Elle s’étend en gros de la Meuse aux Landes, en passant par le Massif central.'),
        question('Comment appelle-t-on les nouveaux habitants des campagnes venus des villes ?', 'Des néoruraux', ['Des frontaliers', 'Des sédentaires'], 'Retraités, télétravailleurs ou jeunes familles redonnent vie à certains espaces ruraux.'),
        question('Quel choix relève d’une logique agricole productiviste dans une plaine céréalière comme la Beauce ?', 'Mécaniser et utiliser des intrants pour augmenter les volumes et les rendements', ['Diversifier les parcelles pour réduire la dépendance aux intrants', 'Conserver les prairies pour privilégier un élevage extensif'], 'Le modèle productiviste recherche des volumes et des rendements élevés. L’agriculture française comprend aussi d’autres modèles de production.'),
        question('Qu’est-ce qu’une friche industrielle ?', 'Un ancien site industriel abandonné', ['Une usine neuve', 'Une zone agricole'], 'La désindustrialisation laisse des friches, parfois reconverties en logements, musées ou parcs.'),
      ]),
      words('geo-dynamiques-phrases', 'Rédiger des phrases de géographe', [
        ['Reconstitue la phrase qui commence par « La plupart des Français » et décrit où ils vivent.', 'La plupart des Français vivent dans les aires d’attraction des villes.',
          'En France, les pôles urbains et leurs couronnes rassemblent la majorité de la population.',
          { review: question('Une grande partie des Français vit dans l’aire d’attraction d’une ville. Que comprend cette aire ?', 'Le pôle urbain et les communes de sa couronne.', ['Seulement la commune la plus peuplée.', 'Seulement les communes où la construction est continue avec celle du pôle.']) }],
        ['Reconstitue la phrase qui associe l’assemblage à Toulouse et la vente à l’échelle mondiale.', 'Toulouse assemble des avions destinés au marché mondial.',
          'Le pôle toulousain est relié à des clients à l’échelle mondiale.',
          { review: question('Des avions assemblés à Toulouse sont livrés à des compagnies dans plusieurs continents. Qu’illustre cet exemple ?', 'L’intégration d’un pôle de production à des échanges mondiaux.', ['Une production réservée au marché toulousain.', 'Un simple déplacement quotidien de travailleurs entre Toulouse et sa couronne.']) }],
        ['Reconstitue une phrase sur l’attractivité de certaines campagnes.', 'Certains espaces ruraux attirent de nouveaux habitants.',
          'Les espaces de faible densité ont des atouts : cadre de vie, tourisme, prix du logement.',
          { review: question('Des familles s’installent dans une commune rurale où les logements sont moins chers. Qu’illustre cet exemple ?', 'Des espaces de faible densité peuvent être attractifs pour de nouveaux habitants.', ['La commune n’est plus rurale dès qu’elle gagne des habitants.', 'Une commune rurale ne peut gagner des habitants que par les naissances.']) }],
        ['Reconstitue la définition des navettes domicile-travail, du point de départ à l’arrivée le matin.', 'Les navettes domicile-travail relient le logement au lieu d’emploi.',
          'Une couronne périurbaine est liée à son pôle, entre autres, par ces déplacements.',
          { review: question('Quel trajet est une navette domicile-travail ?', 'Le trajet habituel de la maison au bureau.', ['Le déménagement vers une autre commune.', 'Le transport de marchandises entre un entrepôt et un magasin.']) }],
      ]),
      ...dynamiques,
    ]),

  chapter(subject, 'geo-amenager', 'Pourquoi et comment aménager le territoire ?', 'Aménager le territoire',
    'Aménager pour répondre aux inégalités croissantes entre territoires français, à toutes les échelles ; les territoires ultramarins, une problématique spécifique.', [
      document('geo-amenager-docs', 'Analyser des documents', [
        {
          title: 'Revitaliser une petite ville',
          source: 'Situation d’entraînement écrite pour cette activité, inspirée du programme national « Petites villes de demain » (lancé en 2020).',
          text: 'Une petite ville de 6 000 habitants voit ses commerces fermer et sa population vieillir. Avec l’aide de l’État, de la région et de l’intercommunalité, la commune rénove sa place centrale, ouvre une maison de santé et un espace France Services pour accompagner les démarches administratives.',
          questions: [
            question('Quel est l’objectif de ces aménagements ?', 'Réduire les inégalités d’accès aux services et rendre la ville attractive', ['Faire partir les habitants vers la métropole', 'Construire un aéroport'], 'Aménager, c’est agir sur un territoire pour mieux répondre aux besoins des habitants et réduire les écarts entre territoires.'),
            question('Quels acteurs publics coopèrent dans le projet décrit ?', 'La commune, l’intercommunalité, la région et l’État', ['La commune, le département, la région et l’Union européenne', 'L’intercommunalité, le département et l’État'], 'Repère les quatre acteurs cités : la commune conduit le projet avec l’appui de l’intercommunalité, de la région et de l’État.'),
            question('Pourquoi ouvrir une maison de santé ?', 'Pour lutter contre les déserts médicaux', ['Pour remplacer l’école', 'Pour accueillir des touristes'], 'Le manque de médecins dans certains territoires est une inégalité forte que les politiques d’aménagement cherchent à corriger.'),
          ],
        },
        {
          title: 'Mayotte, un territoire ultramarin vulnérable',
          source: 'Synthèse pédagogique écrite pour cette activité.',
          text: 'Mayotte, devenue département en 2011, est le département français où le niveau de vie est le plus bas. Une grande partie de la population vit dans des logements précaires. Le 14 décembre 2024, le cyclone Chido a ravagé l’île, détruisant habitations, réseaux d’eau et d’électricité.',
          questions: [
            question('Quel statut Mayotte a-t-elle au sein de la France ?', 'Un territoire d’outre-mer exerçant les compétences de département et de région', ['Une collectivité d’outre-mer de même statut que la Polynésie française', 'Un territoire français sans collectivité locale permanente'], 'Mayotte est l’un des cinq DROM. Depuis le 1er janvier 2026, son Département-Région est une collectivité unique.'),
            question('Quels défis spécifiques ce document montre-t-il ?', 'Des retards de développement et une forte exposition aux risques naturels', ['Une population trop riche', 'Un manque de soleil'], 'Éloignement, insularité, pauvreté et risques cycloniques rendent l’aménagement des territoires ultramarins particulièrement complexe.'),
            question('Pourquoi l’Union européenne aide-t-elle aussi Mayotte ?', 'C’est une région ultrapériphérique (RUP) de l’Union européenne', ['Parce que Mayotte est en Europe continentale', 'Parce que Mayotte utilise une autre monnaie'], 'Les DROM font partie de l’UE en tant que RUP et reçoivent des fonds européens (FEDER, notamment).'),
          ],
        },
      ]),
      quiz('geo-amenager-quiz', 'Connaître le cours', [
        question('Quelle décision est un aménagement destiné à réduire une inégalité d’accès aux soins ?', 'Installer une maison de santé dans une commune mal desservie', ['Recenser les praticiens d’un territoire sans prévoir de changement', 'Ouvrir un service spécialisé à proximité de plusieurs hôpitaux déjà équipés'], 'L’aménagement organise ou transforme l’espace. Ici, implanter le service dans une commune mal desservie vise à rapprocher les soins de ses habitants.'),
        question('Quel organisme créé en 1963 a longtemps piloté l’aménagement en France ?', 'La DATAR', ['L’ONU', 'La BCE'], 'Elle a notamment aménagé le littoral du Languedoc et soutenu les métropoles d’équilibre ; ses missions relèvent aujourd’hui de l’Agence nationale de la cohésion des territoires.'),
        question('Combien de régions compte la France métropolitaine depuis 2016 ?', '13', ['22', '101'], 'La réforme territoriale a fusionné des régions : 13 en métropole, 18 en comptant celles d’outre-mer.'),
        question('Quelle première ligne à grande vitesse (TGV) est inaugurée en 1981 ?', 'Paris-Lyon', ['Paris-Brest', 'Lille-Strasbourg'], 'Le TGV rapproche les métropoles mais peut aussi accentuer l’effet tunnel pour les territoires traversés sans gare.'),
        question('Que désigne une « zone blanche » ?', 'Un territoire sans couverture en téléphonie mobile ou en Internet', ['Une zone enneigée', 'Une zone interdite à la construction'], 'Réduire la fracture numérique est un objectif majeur des politiques d’aménagement.'),
        question('Qu’est-ce qui explique l’étendue de la zone économique exclusive (ZEE) française ?', 'La présence de territoires ultramarins dans plusieurs océans', ['La longueur des côtes françaises en Europe à elle seule', 'La présence de navires français sur toutes les grandes routes maritimes'], 'La France dispose de droits sur les ressources marines au large de ses côtes. L’essentiel de sa ZEE se situe autour des territoires ultramarins.'),
        question('Quelle activité spatiale est implantée en Guyane ?', 'Le Centre spatial guyanais de Kourou', ['La station spatiale internationale', 'Un centre de lancement en Antarctique'], 'Sa proximité avec l’équateur facilite les lancements de fusées européennes.'),
        question('Que signifie la « continuité territoriale » pour l’outre-mer ?', 'Des aides pour réduire les effets de l’éloignement, comme le coût des transports', ['L’interdiction de voyager', 'La construction d’un pont vers la métropole'], 'L’État aide par exemple les habitants à financer des billets d’avion vers l’Hexagone.'),
        question('Quel est le rôle d’une intercommunalité ?', 'Regrouper des communes pour gérer ensemble des services', ['Remplacer l’État', 'Voter les lois'], 'Transports, déchets, développement économique : les communes coopèrent à l’échelle d’un bassin de vie.'),
      ]),
      order('geo-amenager-projet', 'Suivre un projet d’aménagement', [
        { title: 'Ordonne les étapes d’un projet d’aménagement.', steps: ['Constater un besoin', 'Consulter les habitants et les acteurs', 'Décider et financer le projet', 'Réaliser les travaux', 'Évaluer les effets'], explain: 'Un projet d’aménagement se prépare : diagnostic, concertation, décision, réalisation puis bilan.' },
        { title: 'Classe les périmètres habituels d’intervention, du plus local au plus large.', steps: ['La commune', 'L’intercommunalité', 'Le département', 'La région', 'L’État', 'L’Union européenne'], explain: 'Ces acteurs interviennent à différentes échelles. Ce classement des périmètres n’est pas une hiérarchie de pouvoir entre collectivités.' },
        { title: 'Ordonne ces étapes d’un conflit d’aménagement.', steps: ['Un projet d’autoroute est annoncé', 'Des riverains s’inquiètent pour l’environnement', 'Une enquête publique recueille les avis', 'Les autorités modifient ou confirment le projet'], explain: 'Les projets d’aménagement suscitent des débats : l’enquête publique permet d’exprimer les avis avant la décision.' },
      ]),
      ...amenager,
    ]),

  chapter(subject, 'geo-france-ue', 'La France et l’Union européenne', 'France et UE',
    'L’Union européenne, un nouveau territoire de référence et d’appartenance ; la France et l’Europe dans le monde.', [
      document('geo-france-ue-docs', 'Analyser des documents', [
        {
          title: 'Un tramway entre deux pays',
          source: 'Synthèse pédagogique écrite pour cette activité.',
          text: 'Depuis 2017, le tramway de Strasbourg franchit le Rhin et dessert la ville allemande de Kehl. Chaque jour, des habitants traversent la frontière pour travailler, étudier ou faire leurs courses, sans contrôle systématique et en payant en euros des deux côtés.',
          questions: [
            question('Quel dispositif européen prévoit l’absence de contrôles aux frontières intérieures entre pays participants ?', 'L’espace Schengen', ['La zone euro', 'Le programme Interreg'], 'Schengen permet en principe de se déplacer sans contrôle aux frontières intérieures. Des contrôles temporaires peuvent cependant être rétablis. L’euro est une monnaie, et Interreg soutient des projets de coopération.'),
            question('Comment appelle-t-on une personne qui vit dans un pays et travaille dans le pays voisin ?', 'Un travailleur frontalier', ['Un réfugié', 'Un touriste'], 'Les régions transfrontalières, comme l’Eurodistrict Strasbourg-Ortenau, organisent cette coopération.'),
            question('Que montre ce tramway sur l’Union européenne ?', 'Elle devient un territoire de vie quotidienne pour les habitants', ['Les frontières sont totalement fermées', 'La France et l’Allemagne sont en conflit'], 'Monnaie commune, libre circulation, programmes Interreg : l’UE devient un territoire de référence et d’appartenance.'),
          ],
        },
        {
          title: 'Les atouts de la France dans le monde',
          source: 'Synthèse pédagogique écrite pour cette activité.',
          text: 'La France est l’un des cinq membres permanents du Conseil de sécurité de l’ONU, avec un droit de veto. Elle possède l’arme nucléaire, des bases militaires à l’étranger et un vaste domaine maritime grâce à ses territoires ultramarins. La langue française est parlée par plus de 300 millions de personnes dans le monde.',
          questions: [
            question('Quel atout diplomatique la France possède-t-elle ?', 'Un siège permanent avec droit de veto au Conseil de sécurité de l’ONU', ['La présidence permanente de l’UE', 'Le contrôle de l’OTAN'], 'Seuls cinq pays (États-Unis, Russie, Chine, Royaume-Uni, France) ont ce statut.'),
            question('Comment appelle-t-on l’influence par la culture et la langue ?', 'Le rayonnement culturel, ou « soft power »', ['La puissance militaire', 'La politique agricole'], 'La francophonie, la gastronomie, le cinéma, la mode ou le patrimoine renforcent l’attractivité de la France.'),
            question('Pourquoi la France agit-elle souvent avec ses partenaires européens ?', 'L’Union européenne pèse davantage dans le monde que chaque pays seul', ['Parce qu’elle n’a aucune armée', 'Parce que l’ONU l’oblige'], 'Avec environ 450 millions d’habitants, l’UE est une puissance commerciale majeure ; la France y joue un rôle moteur.'),
          ],
        },
      ]),
      quiz('geo-france-ue-quiz', 'Connaître le cours', [
        question('Combien d’États membres compte l’Union européenne depuis le départ du Royaume-Uni en 2020 ?', '27', ['28', '15'], 'Le Brexit est effectif le 31 janvier 2020 : l’UE passe de 28 à 27 membres.'),
        question('Dans quelle ville se trouve le siège principal de la Commission européenne ?', 'À Bruxelles', ['À Strasbourg', 'À Francfort'], 'La Commission propose les textes législatifs européens et veille à l’application du droit de l’Union. Strasbourg accueille les plénières ordinaires du Parlement ; la Banque centrale européenne siège à Francfort.'),
        question('Comment les députés européens sont-ils désignés ?', 'Au suffrage universel direct par les citoyens', ['Nommés par la Commission', 'Tirés au sort'], 'Depuis 1979, les citoyens européens élisent le Parlement européen tous les cinq ans ; les dernières élections ont eu lieu en 2024.'),
        question('Où se trouve la Banque centrale européenne ?', 'À Francfort', ['À Luxembourg', 'À Rome'], 'La BCE gère l’euro, monnaie commune d’une vingtaine de pays de l’UE.'),
        question('Le tracé de la mégalopole européenne inclut le sud de l’Angleterre après le Brexit. Pourquoi ?', 'Le tracé suit un ensemble de fortes concentrations urbaines et de villes reliées entre elles', ['Le tracé reprend les frontières des pays membres avant le Brexit', 'Le tracé correspond à la zone où les échanges se font en euros'], 'Les géographes représentent ce cœur urbain et économique, du sud de l’Angleterre à l’Italie du Nord, par un tracé indicatif. Les liens entre les villes ne s’arrêtent pas aux frontières de l’UE.'),
        question('Quel programme européen finance les séjours d’études à l’étranger ?', 'Erasmus+', ['La PAC', 'Schengen'], 'Créé en 1987, Erasmus a permis à des millions de jeunes d’étudier dans un autre pays européen.'),
        question('Quelle politique européenne soutient les agriculteurs depuis 1962 ?', 'La politique agricole commune (PAC)', ['La politique de défense commune', 'Le pacte de Varsovie'], 'La PAC reste l’un des premiers postes du budget européen ; la France en est un grand bénéficiaire.'),
        question('Quel exemple montre que plusieurs pays européens participent à une même production industrielle ?', 'Des ailes fabriquées au Royaume-Uni sont montées sur des avions assemblés en France.', ['Des voyageurs français utilisent un tramway pour faire leurs courses en Allemagne.', 'Des étudiants européens passent un semestre dans une université espagnole.'], 'La chaîne Airbus relie des sites industriels spécialisés, par exemple la fabrication d’ailes à Broughton et l’assemblage final à Toulouse.'),
        question('Pourquoi l’UE reste-t-elle un territoire inégal ?', 'Les écarts de richesse entre régions restent importants', ['Tous les pays ont le même niveau de vie', 'Il n’y a aucune frontière en Europe'], 'La politique de cohésion (fonds FEDER) aide les régions les moins développées à rattraper leur retard.'),
      ]),
      frise('geo-france-ue-frise', 'Placer les étapes de la construction européenne', 1950, 2030, 10, [
        { label: 'Signature du traité instituant la CECA', year: 1951, explain: 'France, RFA, Italie, Belgique, Pays-Bas et Luxembourg signent le traité. Il entre en vigueur en 1952.' },
        { label: 'Traités de Rome (CEE)', year: 1957, explain: 'Création du marché commun.' },
        { label: 'Entrée du Royaume-Uni, de l’Irlande et du Danemark', year: 1973, explain: 'L’Europe passe à neuf.' },
        { label: 'Première élection du Parlement européen au suffrage universel', year: 1979, explain: 'Simone Veil en devient la présidente.' },
        { label: 'Entrée de l’Espagne et du Portugal', year: 1986, explain: 'L’Europe passe à douze.' },
        { label: 'Signature du traité de Maastricht', year: 1992, explain: 'Le traité est signé en 1992 ; son entrée en vigueur en 1993 crée l’Union européenne.' },
        { label: 'Élargissement à dix pays, surtout d’Europe centrale et orientale', year: 2004, explain: 'Le plus grand élargissement de l’histoire de l’UE.' },
        { label: 'Entrée de la Croatie', year: 2013, explain: 'L’UE atteint 28 membres.' },
        { label: 'Sortie du Royaume-Uni (Brexit)', year: 2020, explain: 'Le 31 janvier 2020 : l’UE compte 27 membres.' },
      ]),
      ...franceUE,
    ]),

  chapter(subject, 'hg-methodes', 'Méthodes pour l’histoire-géographie au brevet', 'Méthodes HG',
    'Analyser un document, rédiger un développement construit, maîtriser les repères et le vocabulaire.', [
      order('hg-methodes-etapes', 'Les étapes des exercices', [
        { title: 'Au brouillon, relie un indice de cette affiche à l’objectif de son auteur : en 1917, l’État français diffuse une affiche portant le slogan « Souscrivez à l’emprunt national ». Ordonne les étapes.', steps: ['Identifier la source : une affiche diffusée par l’État français en 1917', 'Relever l’appel du slogan à souscrire à l’emprunt', 'Relier l’emprunt au besoin de financer l’effort de guerre', 'Conclure sur le point de vue : l’État cherche à convaincre les épargnants'], explain: 'Le slogan est un indice sur l’intention de l’auteur. Il ne prouve pas que tous les Français ont effectivement souscrit.' },
        { title: 'Ordonne un développement construit.', steps: ['Introduire en situant le sujet dans le temps et l’espace', 'Développer une première idée avec un exemple', 'Développer une deuxième idée avec un exemple', 'Conclure en répondant à la question'], explain: 'Un développement construit est un texte organisé en paragraphes, avec connecteurs, dates, lieux et vocabulaire précis.' },
        { title: 'Prépare un croquis en construisant la légende avant de dessiner.', steps: ['Lire le sujet et choisir les informations', 'Organiser les informations et leurs figurés dans la légende', 'Reporter les figurés sur le fond de carte'], explain: 'La légende organisée guide le croquis : chaque figuré doit avoir un sens expliqué. N’oublie pas le titre et les noms de lieux utiles.' },
      ]),
      quiz('hg-methodes-quiz', 'Vocabulaire et méthode', [
        question('Quelle source utiliser pour étudier comment un soldat de 1916 décrit la guerre à un proche ?', 'Une lettre qu’un soldat a envoyée à sa famille en 1916', ['Un manuel récent qui résume la bataille de Verdun', 'Un article contemporain de la bataille qui en annonce les résultats officiels'], 'La lettre renseigne directement sur ce que ce soldat a écrit à ses proches. Un communiqué d’époque serait une source directe sur ce que les autorités annonçaient, pas sur la correspondance du soldat.'),
        question('Pourquoi faut-il toujours regarder l’auteur d’un document ?', 'Pour comprendre son point de vue et ses intentions', ['Pour recopier son nom en entier', 'Parce que seul le titre compte'], 'Un ministre, un résistant ou un journal de propagande n’ont pas le même regard : la critique du document en dépend.'),
        question('Quel passage explique, avec un fait précis, comment la guerre de 1914-1918 mobilise l’arrière ?', 'Les usines fournissent le front en armes : des ouvrières fabriquent notamment des obus. La production civile est ainsi mise au service de la guerre.', ['En 1916, les troupes françaises et allemandes s’affrontent à Verdun. L’artillerie y fait de très nombreuses victimes.', 'La guerre touche les civils et les militaires. De nombreux efforts sont déployés et les conséquences sont importantes.'], 'Le premier passage nomme des acteurs, donne un exemple et le relie au sujet. Verdun illustre surtout la violence du front ; le dernier passage ne donne pas de fait précis.'),
        question('Que représente un figuré ponctuel sur une carte ?', 'Un lieu précis comme une ville ou un port', ['Une région entière', 'Un flux de marchandises'], 'Point pour un lieu, surface (aplat) pour un espace, flèche pour un flux ou une relation.'),
        question('Quel connecteur convient pour exprimer une conséquence dans un développement ?', '« C’est pourquoi »', ['« Pourtant »', '« Par exemple »'], '« C’est pourquoi », « donc », « ainsi » expriment la conséquence ; « pourtant » marque l’opposition.'),
        question('Qu’est-ce qu’un document iconographique ?', 'Une image : affiche, photographie, caricature, tableau', ['Un tableau de statistiques', 'Un texte de loi'], 'Pour une image, on décrit les plans, les couleurs, le texte éventuel, puis on interprète le message.'),
        question('Qu’est-ce qu’une affiche de propagande ?', 'Une image destinée à influencer l’opinion au service d’un pouvoir', ['Une photographie neutre', 'Un plan de ville'], 'Couleurs fortes, slogans, symboles : on analyse comment elle cherche à convaincre et qui en est l’auteur.'),
      ]),
    ]),
];
