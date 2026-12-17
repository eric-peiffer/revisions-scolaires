import { chapter, lesson, question } from '../outils.js';

const subject = 'histoire-geographie';

export default [
  chapter(subject, 'geo-population-developpement', 'Géo. — Question démographique et inégal développement', 'Population et développement', [
    lesson('geo-donnees-demographiques', 'Lire des données sur la population et les conditions de vie', 'chart', 'doc', {
      docs: [
        {
          title: 'Des populations qui évoluent différemment',
          source: 'Données fictives créées pour cette activité ; les deux territoires sont imaginaires.',
          text: '<p>En 2000, deux régions comptent chacune 1 million d’habitants.</p><ul><li>En 2025, Plaine-Est en compte 1,5 million.</li><li>En 2025, Val-du-Nord en compte 0,9 million.</li></ul>',
          questions: [
            question('Quelle évolution observe-t-on à Plaine-Est ?', 'La population augmente de 500 000 habitants', ['La population diminue de 500 000 habitants', 'La population augmente de 50 000 habitants'], 'La différence entre 1,5 et 1 million est de 0,5 million, soit 500 000 habitants supplémentaires.'),
            question('Peut-on déduire le nombre de naissances à Val-du-Nord ?', 'Non, le total ne distingue pas naissances, décès et migrations', ['Oui, il y a exactement 100 000 naissances', 'Oui, il n’y a eu aucune naissance'], 'Le nombre d’habitants dépend des naissances et des décès, mais aussi des arrivées et des départs.'),
            question('Quel besoin Plaine-Est peut-elle devoir anticiper ?', 'Davantage de logements et de services', ['Un recul certain du nombre de ménages', 'Une baisse automatique de la demande en eau'], 'Une population en hausse peut accroître la demande de logements et de services. Il faut regarder aussi l’âge et la répartition des habitants.'),
          ],
        },
        {
          title: 'Deux quartiers d’une même agglomération',
          source: 'Données fictives créées pour cette activité.',
          text: '<ul><li>Quartier du Centre : 95 foyers sur 100 ont l’eau courante ; le centre de soins est à 10 minutes à pied.</li><li>Quartier des Collines : 55 foyers sur 100 ont l’eau courante ; le centre de soins est à 50 minutes à pied.</li></ul>',
          questions: [
            question('Quelles inégalités apparaissent ici ?', 'L’accès à l’eau et aux soins varie selon le quartier', ['Seule la densité de population varie', 'L’ensemble des foyers a le même accès aux services'], 'L’accès à l’eau est moins répandu aux Collines et le trajet jusqu’au centre de soins y est plus long.'),
            question('À quelle échelle compare-t-on les inégalités ?', 'Entre quartiers d’une même agglomération', ['Entre continents', 'Entre États d’une même région du monde'], 'Les inégalités de développement existent au sein d’une ville, pas seulement entre pays.'),
          ],
        },
        {
          title: 'L’Inde et le Niger face à la croissance démographique',
          source: 'Synthèse pédagogique créée pour cette activité, d’après les tendances de l’ONU (World Population Prospects 2024).',
          text: 'Depuis le début du XXIe siècle, la population de l’Inde augmente, mais cette croissance ralentit. Au Niger, la population augmente plus vite en proportion et une grande part des habitants a moins de 15 ans. Dans une partie de l’Europe, la population vieillit et augmente peu ou diminue.',
          questions: [
            question('Que signifie « la croissance ralentit » dans le cas de l’Inde ?', 'Le nombre d’habitants continue d’augmenter, moins vite qu’avant', ['Le nombre d’habitants baisse forcément', 'La population est devenue plus jeune qu’au Niger'], 'Une hausse qui ralentit reste une hausse tant que le nombre d’habitants continue de progresser.'),
            question('Quel service doit s’adapter à la forte part de jeunes au Niger ?', 'Le système scolaire doit prévoir des places pour de nombreux enfants', ['Les maisons de retraite deviennent le seul service nécessaire', 'Les écoles sont assurées d’avoir moins d’élèves chaque année'], 'Une forte proportion de jeunes, associée à la hausse du nombre d’habitants, rend les besoins de scolarisation importants.'),
          ],
        },
      ],
    }),
    lesson('geo-indicateurs-population', 'Distinguer démographie et développement', 'grid', 'sort', {
      recallPrompt: 'Cet indicateur renseigne-t-il d’abord sur la population ou sur les conditions de vie ?',
      bins: [
        { id: 'population', label: 'Effectif, âge et évolution de la population' },
        { id: 'developpement', label: 'Conditions de vie et accès aux services' },
      ],
      items: [
        { label: 'Part des habitants âgés de 65 ans ou plus', bin: 'population', explain: 'La part des personnes âgées renseigne sur la structure par âge et aide à prévoir les besoins en services.' },
        { label: 'Nombre d’arrivées et de départs en un an', bin: 'population', explain: 'La différence entre les arrivées et les départs est le solde migratoire, qui contribue à l’évolution de la population.' },
        { label: 'Nombre de naissances et de décès en un an', bin: 'population', explain: 'La différence entre les naissances et les décès s’appelle le solde naturel.' },
        { label: 'Part des foyers raccordés à l’eau potable', bin: 'developpement', explain: 'Avoir de l’eau potable à domicile améliore la santé et les conditions de vie.' },
        { label: 'Part des enfants qui fréquentent l’école', bin: 'developpement', explain: 'La scolarisation est un indicateur d’accès à l’éducation, une dimension du développement.' },
        { label: 'Temps de trajet pour recevoir des soins', bin: 'developpement', explain: 'Mesurer le trajet jusqu’à un lieu de soins aide à comparer l’accès à ce service.' },
      ],
    }),
  ], 'Croissance, vieillissement, accès aux services et répartition de la richesse et de la pauvreté.'),

  chapter(subject, 'geo-ressources', 'Géo. — Des ressources limitées à gérer et à renouveler', 'Gérer les ressources', [
    lesson('geo-partage-ressources', 'Enquêter sur l’eau et l’alimentation', 'drop', 'doc', {
      docs: [
        {
          title: 'Un été sec dans une vallée',
          source: 'Scénario fictif créé pour cette activité.',
          text: 'En été, le débit de la rivière baisse. Dans la vallée, les communes y prélèvent de l’eau potable, des agriculteurs irriguent leurs parcelles et une centrale hydroélectrique utilise l’eau qui passe dans ses turbines. Un débit minimal est nécessaire à la vie des poissons.',
          questions: [
            question('Pourquoi ces usages peuvent-ils entrer en concurrence ?', 'Plusieurs acteurs dépendent d’un même débit qui baisse', ['L’eau de la rivière ne sert qu’à produire de l’électricité', 'Toute l’eau utilisée vient de sources différentes'], 'Quand le débit baisse, il faut répartir l’eau disponible entre les usages et maintenir un débit suffisant pour les milieux naturels.'),
            question('Quel choix réduit les prélèvements pour l’irrigation ?', 'Adapter les cultures à la sécheresse', ['Cultiver davantage de plantes très gourmandes en eau', 'Prélever plus d’eau pendant les fortes chaleurs'], 'Des cultures adaptées au climat permettent de réduire les besoins d’arrosage en période sèche.'),
            question('La centrale prélève-t-elle l’eau comme l’agriculture ?', 'Non : l’eau turbinée retourne généralement à la rivière', ['Oui : toute l’eau turbinée s’évapore', 'Non : une centrale fonctionne sans débit'], 'Une centrale hydroélectrique utilise le passage de l’eau. Le barrage peut toutefois modifier la répartition du débit dans l’espace et le temps.'),
          ],
        },
        {
          title: 'Une récolte abondante, des repas trop chers',
          source: 'Scénario fictif créé pour cette activité.',
          text: 'Une région récolte assez de céréales pour alimenter ses habitants. Après la fermeture d’un pont, certains villages sont mal desservis. Au marché, le prix des aliments monte : plusieurs familles n’ont plus les moyens d’acheter tout ce dont elles ont besoin.',
          questions: [
            question('Quel problème alimentaire ce cas illustre-t-il ?', 'Des difficultés d’accès à la nourriture malgré la production', ['Une disparition totale des récoltes', 'Un excès d’aliments dans chaque foyer'], 'La sécurité alimentaire suppose une nourriture disponible et accessible. Ici, transport et prix limitent l’accès.'),
            question('Quelle mesure répond directement au manque d’argent des familles, sans résoudre la coupure du pont ?', 'Aider ces familles à payer leurs achats alimentaires', ['Organiser une navette vers le marché', 'Réparer puis rouvrir le pont'], 'Une aide à l’achat répond au manque de moyens des familles. La navette ou la réouverture améliorent la desserte.'),
          ],
        },
      ],
    }),
    lesson('geo-gerer-ressources', 'Économiser l’eau, l’énergie et les aliments', 'grid', 'sort', {
      recallPrompt: 'Quel est l’effet direct recherché par cette mesure ?',
      bins: [
        { id: 'eau', label: 'Préserver directement l’eau douce' },
        { id: 'energie', label: 'Réduire l’usage d’énergies fossiles' },
        { id: 'aliments', label: 'Réduire les pertes d’aliments' },
      ],
      items: [
        { label: 'Réparer les fuites du réseau d’eau potable', bin: 'eau', explain: 'Moins d’eau disparaît avant d’atteindre les usagers : on peut donc prélever moins dans le milieu.' },
        { label: 'Limiter les pompages pour laisser une nappe se recharger', bin: 'eau', explain: 'L’eau souterraine se renouvelle lorsque l’eau s’infiltre, mais on peut l’épuiser en pompant plus vite qu’elle ne se recharge.' },
        { label: 'Isoler une école chauffée au gaz', bin: 'energie', explain: 'L’isolation réduit les pertes de chaleur et la quantité de gaz nécessaire pour chauffer l’école.' },
        { label: 'Remplacer une chaudière au fioul par du solaire thermique pour l’eau chaude', bin: 'energie', explain: 'Les capteurs solaires transforment le rayonnement du Soleil en chaleur et évitent de brûler du fioul pour cet usage.' },
        { label: 'Prévoir les portions de cantine d’après les repas réellement pris', bin: 'aliments', explain: 'Mieux prévoir la demande évite de préparer des aliments qui ne seront pas mangés.' },
        { label: 'Améliorer le stockage du grain pour qu’il reste consommable', bin: 'aliments', explain: 'Un stockage adapté protège les récoltes de l’humidité et des ravageurs avant leur consommation.' },
      ],
    }),
  ], 'Énergie, eau et alimentation : besoins, accès, partage et gestion durable.'),

  chapter(subject, 'geo-risques', 'Géo. — Prévenir les risques et s’adapter au changement global', 'Risques et changement global', [
    lesson('geo-aleas-vulnerabilites', 'Aléa, enjeux et vulnérabilité', 'grid', 'sort', {
      recallPrompt: 'Quel élément est mis en évidence : le phénomène possible, ce qui est exposé ou ce qui rend fragile ?',
      bins: [
        { id: 'alea', label: 'Aléa : phénomène possible' },
        { id: 'enjeux', label: 'Enjeux : personnes et biens exposés' },
        { id: 'vulnerabilite', label: 'Vulnérabilité : fragilité face au danger' },
      ],
      items: [
        { label: 'Débordement possible d’un fleuve', bin: 'alea', explain: 'Une crue susceptible de provoquer une inondation est un aléa. Le risque dépend aussi de ce qui se trouve sur la zone inondable.' },
        { label: 'Tempête pouvant atteindre un littoral', bin: 'alea', explain: 'Les vents et les fortes vagues possibles sont des aléas qui peuvent toucher les habitants du littoral.' },
        { label: 'Rejet toxique possible dans une usine chimique', bin: 'alea', explain: 'Un accident industriel peut constituer un aléa technologique, distinct des aléas liés à des phénomènes naturels.' },
        { label: '<strong>Habitants</strong> installés le long d’une rivière qui peut déborder', bin: 'enjeux', explain: 'Les habitants présents dans une zone menacée sont des enjeux humains.' },
        { label: '<strong>École</strong> située sur un littoral menacé par une submersion', bin: 'enjeux', explain: 'L’établissement et les personnes qui le fréquentent sont exposés si la mer déborde sur le littoral.' },
        { label: 'Maisons <strong>mal isolées</strong> pendant une canicule', bin: 'vulnerabilite', explain: 'L’isolation insuffisante rend plus difficile la protection des habitants contre les fortes chaleurs.' },
        { label: 'Aucune voie de secours hors de la zone inondable', bin: 'vulnerabilite', explain: 'Une évacuation difficile rend la population plus vulnérable en cas de crue.' },
      ],
    }),
    lesson('geo-adapter-territoires', 'Adapter les territoires et prévenir les accidents', 'file', 'doc', {
      docs: [
        {
          title: 'Préparer un littoral aux submersions',
          source: 'Scénario fictif créé pour cette activité.',
          text: 'Une commune littorale connaît déjà des submersions lors des tempêtes. La hausse du niveau des mers peut accentuer ce danger. La commune interdit de nouveaux logements dans certaines zones basses et restaure un marais côtier qui freine les vagues.',
          questions: [
            question('Que change l’interdiction de bâtir dans les zones les plus basses ?', 'Elle évite d’exposer de nouveaux habitants', ['Elle fait disparaître les tempêtes', 'Elle empêche la hausse du niveau des mers'], 'On peut réduire le risque en évitant d’ajouter des enjeux dans la zone menacée.'),
            question('Pourquoi restaurer le marais est-il une adaptation ?', 'Le marais aide le territoire à faire face aux vagues', ['Le marais fait baisser aussitôt la température mondiale', 'Le marais garantit que plus aucune tempête n’arrivera'], 'S’adapter, c’est réduire les effets d’un changement. Freiner les vagues limite les dégâts possibles sans supprimer leur cause.'),
          ],
        },
        {
          title: 'Un collège près d’un site industriel',
          source: 'Scénario fictif créé pour cette activité.',
          text: 'Un collège est situé près d’un site industriel où une fuite accidentelle pourrait libérer des gaz toxiques. Les services de secours préparent un dispositif d’alerte et le collège organise un exercice pour apprendre à s’abriter et à suivre les consignes officielles.',
          questions: [
            question('Dans cette situation, quel est l’aléa ?', 'Une fuite possible de gaz toxiques', ['Les élèves et les adultes présents au collège', 'L’exercice organisé au collège'], 'La fuite est le phénomène dangereux possible, lié à une installation industrielle. Les personnes sont les enjeux exposés ; l’exercice est une mesure de prévention.'),
            question('À quoi sert l’exercice au collège ?', 'À préparer la réponse sans attendre un accident', ['À supprimer la présence de produits sur le site', 'À garantir qu’un accident ne pourra jamais arriver'], 'Un exercice permet de se familiariser avec l’alerte et les consignes des autorités ; il réduit la fragilité des personnes exposées.'),
          ],
        },
        {
          title: 'Une ville où l’eau s’infiltre moins',
          source: 'Scénario fictif créé pour cette activité.',
          text: 'Une ville s’étend et remplace plusieurs prairies par des bâtiments et des parkings. Lors de fortes pluies, l’eau ruisselle plus vite vers les quartiers bas. La ville aménage des jardins et des bandes de sol perméables où l’eau peut s’infiltrer.',
          questions: [
            question('Quel élément aggrave le ruissellement ici ?', 'Le remplacement des prairies par des surfaces imperméables', ['Les jardins de pluie', 'La présence de bandes perméables'], 'Le bitume et les toits laissent peu d’eau entrer dans le sol. L’eau peut alors s’accumuler plus vite dans les zones basses.'),
            question('Pourquoi ce cas relève-t-il du changement global ?', 'La modification des sols par l’urbanisation change le fonctionnement du milieu', ['Toute inondation prouve à elle seule une hausse du niveau des mers', 'Le climat mondial est la seule cause possible du ruissellement'], 'Le changement global comprend aussi les transformations des milieux par les sociétés, comme l’urbanisation, en plus du changement climatique.'),
          ],
        },
      ],
    }),
  ], 'Changement climatique, adaptation, prévention et risques technologiques.'),
];
