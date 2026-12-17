import { chapter, lesson, question } from '../outils.js';

const subject = 'histoire-geographie';

export default [
  chapter(subject, 'hist-chretientes-islam', 'Hist. — Chrétientés et islam (VIe–XIIIe siècles)', 'Chrétientés et islam', [
    lesson('hist-reperes-mediterraneens', 'Empires et repères en Méditerranée', 'clock', 'frise', {
      from: 500,
      to: 1300,
      step: 100,
      events: [
        { year: 537, label: 'Inauguration de Sainte-Sophie sous Justinien', explain: 'Justinien fait reconstruire cette église à Constantinople, capitale de l’Empire byzantin.' },
        { year: 622, label: 'Hégire : départ de Muhammad vers Médine', explain: 'Muhammad quitte La Mecque et s’installe à Médine. L’Hégire marque le début de l’ère du calendrier musulman.' },
        { year: 750, label: 'Début du califat abbasside', explain: 'Les Abbassides succèdent aux Omeyyades à la tête du califat et fondent Bagdad en 762.' },
        { year: 800, label: 'Couronnement impérial de Charlemagne', explain: 'Le pape couronne Charlemagne à Rome : un empire chrétien se forme en Occident.' },
        { year: 1054, label: 'Rupture entre Rome et Constantinople', explain: 'Cette date sert de repère pour un éloignement progressif entre les Églises catholique et orthodoxe.' },
        { year: 1099, label: 'Prise de Jérusalem par les croisés', explain: 'La première croisade aboutit à la prise de Jérusalem et à la création d’États latins d’Orient.' },
        { year: 1258, label: 'Prise de Bagdad par les Mongols', explain: 'La conquête de Bagdad met fin au califat abbasside installé dans la ville.' },
      ],
    }),
    lesson('hist-echanges-mediterraneens', 'Des mondes en contact', 'file', 'doc', {
      docs: [
        {
          title: 'La chapelle palatine de Palerme',
          source: 'Description pédagogique créée pour cette activité, d’après la chapelle palatine de Palerme (XIIe siècle).',
          text: 'En Sicile, les rois normands font décorer une chapelle chrétienne. Des mosaïques de style byzantin couvrent ses murs. Son plafond en bois peint rappelle l’art des palais du monde islamique.',
          questions: [
            question('Quel élément du décor rapproche cette chapelle des palais du monde islamique ?', 'Le plafond en bois peint', ['Les mosaïques de style byzantin', 'La fonction de chapelle chrétienne'], 'Le plafond reprend des formes utilisées dans les palais du monde islamique. Les mosaïques s’inscrivent, elles, dans une tradition byzantine.'),
            question('Que montre la chapelle sur la Sicile du XIIe siècle ?', 'Des traditions artistiques de plusieurs mondes s’y rencontrent', ['Les rois normands interdisent les arts venus d’ailleurs', 'Palerme est la capitale de l’Empire byzantin'], 'Les Normands font travailler des artisans qui utilisent plusieurs traditions. Les échanges ne concernent pas seulement les marchandises.'),
          ],
        },
        {
          title: 'Les marchands de Venise en Orient',
          source: 'Synthèse pédagogique créée pour cette activité, d’après les privilèges commerciaux accordés à Venise par Byzance à la fin du XIe siècle.',
          text: 'Des marchands vénitiens naviguent vers Constantinople. L’empereur byzantin leur accorde des privilèges : ils peuvent notamment commercer dans certains ports sans payer les taxes habituelles.',
          questions: [
            question('Quel avantage favorise le commerce des Vénitiens ?', 'Ils sont dispensés de certaines taxes', ['Ils n’ont plus besoin de navires', 'Ils gouvernent tous les ports byzantins'], 'La dispense de taxes réduit le coût du commerce pour les marchands vénitiens.'),
            question('Pourquoi ces privilèges peuvent-ils rendre les marchandises des Vénitiens plus compétitives ?', 'Ils réduisent le coût des échanges pour ces marchands.', ['Ils imposent davantage de taxes aux Vénitiens.', 'Ils réservent les ports byzantins au commerce terrestre.'], 'En payant moins de taxes, les marchands vénitiens peuvent vendre moins cher ou réaliser un meilleur bénéfice.'),
          ],
        },
        {
          title: 'Bagdad, une capitale abbasside',
          source: 'Synthèse pédagogique créée pour cette activité, d’après des faits historiques sur Bagdad sous les Abbassides.',
          text: 'Le calife abbasside al-Mansur fait fonder Bagdad en 762 près du Tigre pour y installer sa capitale. Des marchands circulent sur les routes et les fleuves de la région. Dans la ville, des savants traduisent en arabe des textes grecs et persans.',
          questions: [
            question('Quel indice montre que Bagdad est un centre politique ?', 'Le calife y fixe sa capitale', ['Des textes y sont traduits', 'Des marchands traversent la région'], 'Le calife dirige le califat : en installant sa capitale à Bagdad, il fait de la ville un siège du pouvoir.'),
            question('Quel exemple d’échange culturel ce texte présente-t-il ?', 'Des textes anciens deviennent accessibles en arabe', ['Tous les marchands abandonnent leur langue', 'Les savants cessent d’étudier les textes grecs'], 'Les traductions permettent aux savants de lire, transmettre et discuter des connaissances venues de différentes régions.'),
          ],
        },
      ],
    }),
  ], 'Byzance, l’Empire carolingien et les mondes de l’islam : repères, affrontements et échanges.'),

  chapter(subject, 'hist-occident-feodal', 'Hist. — Société, Église et pouvoir politique dans l’Occident féodal (XIe–XVe siècles)', 'L’Occident féodal', [
    lesson('hist-campagnes-villes-rois', 'Campagnes, villes et pouvoir royal', 'grid', 'sort', {
      recallPrompt: 'Quel aspect de l’Occident féodal cet exemple permet-il surtout d’étudier ?',
      bins: [
        { id: 'seigneurie', label: 'Vie dans la seigneurie' },
        { id: 'ville', label: 'Essor des villes' },
        { id: 'royaume', label: 'Renforcement du pouvoir royal' },
      ],
      items: [
        { label: 'Cultiver la terre tenue du seigneur et lui verser le cens', bin: 'seigneurie', explain: 'Le cens est une redevance que des paysans versent au seigneur pour la terre qu’ils exploitent.' },
        { label: 'Utiliser le moulin du seigneur contre paiement', bin: 'seigneurie', explain: 'Le seigneur peut imposer l’usage de son moulin et prélever une part des grains moulus.' },
        { label: 'Défricher une forêt pour étendre les cultures du village', bin: 'seigneurie', explain: 'Des défrichements agrandissent les terres cultivées ; des communautés paysannes et des seigneurs y participent.' },
        { label: 'Attirer des marchands de loin lors des foires de Champagne', bin: 'ville', explain: 'Les foires favorisent le développement des villes en reliant les circuits commerciaux européens.' },
        { label: 'Regrouper les artisans d’un métier dans une cité', bin: 'ville', explain: 'Les artisans de métiers comme le tissage s’organisent dans des villes qui se développent avec le commerce.' },
        { label: 'Les habitants obtiennent des droits dans une charte de commune', bin: 'ville', explain: 'Une charte peut permettre à une ville de gérer certaines affaires tout en restant liée à son seigneur ou au roi.' },
        { label: 'Philippe Auguste confirme son autorité après Bouvines (1214)', bin: 'royaume', explain: 'Cette victoire militaire renforce le prestige du roi capétien et consolide des conquêtes face à ses adversaires.' },
        { label: 'Le souverain envoie des baillis pour administrer ses terres', bin: 'royaume', explain: 'Les baillis représentent le roi dans certaines régions. Ils rendent notamment la justice en son nom.' },
        { label: 'Charles VII pérennise la taille au XVe siècle', bin: 'royaume', explain: 'La taille, un impôt royal qui devient permanent, aide à financer des troupes au service du roi.' },
      ],
    }),
    lesson('hist-eglise-medievale', 'La place de l’Église dans la société', 'file', 'doc', {
      docs: [
        {
          title: 'Une paroisse de village',
          source: 'Situation pédagogique fictive, inspirée de la vie des paroisses de l’Occident médiéval.',
          text: 'Les habitants d’un village se rassemblent à l’église pour la messe. Le prêtre baptise les enfants et préside aux funérailles. Des récoltes servent à payer la dîme, un prélèvement au profit de l’Église.',
          questions: [
            question('Quels moments de la vie le prêtre accompagne-t-il ici ?', 'L’entrée dans la communauté chrétienne et les funérailles', ['L’apprentissage d’un métier et le paiement du cens', 'Le départ des soldats et le couronnement du roi'], 'Le baptême fait entrer l’enfant dans la communauté des chrétiens et les funérailles accompagnent le défunt.'),
            question('Quel indice montre que l’Église a aussi un rôle économique ?', 'La dîme prélevée sur les récoltes', ['La présence de familles au baptême', 'L’organisation de la messe'], 'Le prélèvement d’une partie des récoltes apporte des ressources à l’Église.'),
          ],
        },
        {
          title: 'Le temps des moines',
          source: 'Description pédagogique créée pour cette activité, inspirée de la règle de saint Benoît (chapitre 48).',
          text: 'Dans une abbaye qui suit la règle de saint Benoît, les moines vivent en communauté. Ils se retrouvent pour prier à des heures fixées. Ils consacrent aussi une partie de leur journée au travail et à la lecture.',
          questions: [
            question('Une abbaye organise le temps des moines selon une règle. Un seigneur accorde un fief à un chevalier qui lui promet fidélité et aide militaire. Quel lien unit le seigneur et le chevalier ?', 'Un lien de vassalité', ['Une redevance due par un paysan', 'L’obéissance à une règle monastique'], 'Le vassal promet fidélité et services à son seigneur, qui lui concède ici un fief. Ce lien ne se confond pas avec la vie selon une règle monastique.'),
            question('Pourquoi ces moines appartiennent-ils au clergé régulier ?', 'Parce qu’ils suivent une règle religieuse', ['Parce qu’ils collectent l’impôt royal régulièrement', 'Parce qu’ils gouvernent tous les villages voisins'], 'On dit « régulier » à cause de la règle suivie par cette communauté ; le prêtre de paroisse vit, lui, parmi les habitants.'),
          ],
        },
      ],
    }),
  ], 'Seigneurs, paysans et Église ; développement des villes ; affirmation de l’État monarchique en France.'),

  chapter(subject, 'hist-europe-moderne', 'Hist. — Transformations de l’Europe et ouverture sur le monde (XVIe–XVIIe siècles)', 'L’Europe moderne', [
    lesson('hist-reperes-modernes', 'Des voyages océaniques à Louis XIV', 'clock', 'frise', {
      from: 1450,
      to: 1700,
      step: 50,
      events: [
        { year: 1492, label: 'Arrivée de Christophe Colomb dans les Caraïbes', explain: 'Parti pour atteindre l’Asie par l’ouest, Colomb atteint des îles déjà habitées. Son voyage ouvre une phase de conquêtes européennes.' },
        { year: 1517, label: 'Diffusion des 95 thèses de Martin Luther', explain: 'Luther critique notamment la vente des indulgences. Ses prises de position lancent une réforme qui donne naissance à des Églises protestantes.' },
        { year: 1522, label: 'Fin du premier tour du monde par voie maritime', explain: 'Partie sous le commandement de Magellan, l’expédition se termine avec le retour du navire commandé par Elcano.' },
        { year: 1543, label: 'Publication du grand ouvrage de Copernic', explain: 'Copernic propose de placer le Soleil et non la Terre au centre de son modèle du monde.' },
        { year: 1598, label: 'Édit de Nantes', explain: 'Henri IV accorde aux protestants des droits et un culte autorisé dans certains lieux, après des décennies de guerres de religion.' },
        { year: 1661, label: 'Début du gouvernement personnel de Louis XIV', explain: 'Après la mort de Mazarin, Louis XIV décide de gouverner sans principal ministre et dirige lui-même ses conseils.' },
        { year: 1685, label: 'Révocation de l’édit de Nantes', explain: 'Louis XIV supprime les droits accordés par l’édit de Nantes et interdit le culte protestant.' },
      ],
    }),
    lesson('hist-savoirs-colonisation', 'Mettre en relation savoirs et sociétés', 'file', 'doc', {
      docs: [
        {
          title: 'L’imprimerie et les humanistes',
          source: 'Synthèse pédagogique créée pour cette activité, d’après la publication du Nouveau Testament grec d’Érasme (1516).',
          text: 'Érasme compare des manuscrits anciens pour publier un texte grec du Nouveau Testament, accompagné d’une traduction latine. Grâce à l’imprimerie, des exemplaires peuvent circuler dans plusieurs villes d’Europe.',
          questions: [
            question('Quelle démarche de l’humaniste Érasme ce texte présente-t-il ?', 'Comparer des sources anciennes pour mieux comprendre un texte', ['Recopier un seul manuscrit sans le vérifier', 'Étudier uniquement des récits de voyage'], 'Les humanistes relisent les textes anciens dans leur langue et comparent les manuscrits pour mieux les comprendre.'),
            question('Quel rôle joue l’imprimerie dans cet exemple ?', 'Elle multiplie les exemplaires qui peuvent circuler', ['Elle rend les manuscrits plus rares', 'Elle remplace l’apprentissage du grec'], 'La production de nombreux exemplaires facilite la circulation des idées et des débats.'),
          ],
        },
        {
          title: 'L’argent de Potosí',
          source: 'Synthèse pédagogique créée pour cette activité, à partir de faits historiques sur Potosí au XVIe siècle.',
          text: 'À Potosí, dans les Andes, les Espagnols exploitent de grandes mines d’argent. Le pouvoir colonial oblige des communautés autochtones à fournir des travailleurs. De l’argent américain traverse l’Atlantique vers l’Europe et du métal américain gagne aussi l’Asie par le Pacifique.',
          questions: [
            question('Quelle conséquence de la colonisation est visible pour les habitants des Andes ?', 'Des communautés doivent fournir une main-d’œuvre contrainte', ['Les communautés reçoivent toutes les mines', 'Le travail dans les mines devient interdit'], 'Le pouvoir colonial impose du travail aux populations autochtones pour exploiter les mines.'),
            question('Pourquoi cet exemple illustre-t-il l’ouverture sur le monde ?', 'L’argent extrait en Amérique circule vers d’autres continents', ['Les mines n’approvisionnent que les villages voisins', 'La production se déroule entièrement en Europe'], 'L’argent américain s’insère dans des circuits commerciaux à l’échelle de plusieurs continents.'),
          ],
        },
        {
          title: 'La Renaissance à Fontainebleau',
          source: 'Description pédagogique créée pour cette activité, d’après la galerie François Ier au château de Fontainebleau.',
          text: 'Au XVIe siècle, François Ier fait aménager une galerie dans son château de Fontainebleau. Des artistes italiens, dont Rosso Fiorentino, y associent peintures et reliefs en stuc. Le décor s’inspire notamment de la mythologie de l’Antiquité.',
          questions: [
            question('Quel indice montre l’intérêt de la Renaissance pour l’Antiquité ?', 'Des références à la mythologie antique', ['La présence d’une galerie dans un château', 'L’usage d’une pièce pour circuler'], 'Les artistes de la Renaissance reprennent des sujets de l’Antiquité et les réinterprètent dans leurs œuvres.'),
            question('En quoi François Ier est-il ici un mécène ?', 'Il commande des œuvres et soutient le travail d’artistes', ['Il peint toute la galerie lui-même', 'Il interdit l’installation d’artistes venus d’ailleurs'], 'Un mécène aide des artistes ou des savants. François Ier commande un décor de prestige à des artistes venus d’Italie.'),
          ],
        },
      ],
    }),
  ], 'Grandes navigations et colonisation, humanisme et réformes religieuses, pouvoir royal d’Henri IV à Louis XIV.'),
];
