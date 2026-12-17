// Cycle 3: la matérialité de la production plastique et la sensibilité aux constituants de l’œuvre.
import { mcq } from '../../../engines/util.js';

const effectsTopic = 'Matières, lumière, couleurs et effets';
const marksTopic = 'Outils, gestes et traces';
const worksTopic = 'Comprendre les matériaux d’une œuvre';
const effectQuestion = (prompt, correct, wrong, explain, visual) =>
  mcq(effectsTopic, prompt, correct, wrong, explain, { visual });
const workQuestion = (prompt, correct, wrong, explain) =>
  mcq(worksTopic, prompt, correct, wrong, explain);

const color = `<svg viewBox="0 0 240 96" width="240" style="max-width:100%;height:auto" role="img" aria-label="Deux carrés gris identiques, l’un sur un fond presque noir et l’autre sur un fond blanc.">
  <rect x="3" y="3" width="234" height="90" rx="4" fill="#ddd"/>
  <rect x="9" y="9" width="108" height="78" fill="#222"/>
  <rect x="123" y="9" width="108" height="78" fill="white"/>
  <path d="M45 30h36v36H45zM159 30h36v36h-36z" fill="#888"/>
</svg>`;

const layers = `<svg viewBox="0 0 240 105" width="240" style="max-width:100%;height:auto" role="img" aria-label="Le même trait sombre se trouve dans deux zones. Dans A, on le voit à travers une tache claire. Dans B, la tache le cache là où elle le recouvre.">
  <rect width="240" height="105" fill="#ece7df"/>
  <rect x="7" y="7" width="107" height="72" fill="white"/>
  <rect x="126" y="7" width="107" height="72" fill="white"/>
  <path d="M15 66L105 20M134 66L224 20" fill="none" stroke="#382732" stroke-width="5"/>
  <ellipse cx="60" cy="43" rx="33" ry="30" fill="#edb02e" opacity=".45"/>
  <ellipse cx="179" cy="43" rx="33" ry="30" fill="#edb02e"/>
  <text x="54" y="98" fill="#382732">A</text><text x="173" y="98" fill="#382732">B</text>
</svg>`;

const effects = [
  effectQuestion('Les deux carrés sont du même gris. Qu’est-ce qui peut faire paraître l’un plus clair ?', 'Le contraste avec son fond', ['Un mélange de couleurs à l’intérieur du carré', 'Une différence d’épaisseur entre les deux carrés'], 'Le même gris ressort différemment sur un fond sombre et un fond clair. Les couleurs voisines influencent ce que l’on perçoit.', color),
  effectQuestion('Tu veux colorer une ombre sur un dessin sans effacer ses traits. Quel résultat faut-il reproduire ?', 'A : la couleur recouvre le trait, qui reste lisible', ['B : la couleur masque le trait à l’endroit où elle le recouvre', 'A ou B : il suffit de distinguer le trait de chaque côté de la tache'], 'Dans A, la couleur est assez transparente pour laisser voir le trait. Dans B, elle le masque : elle est opaque.', layers),
  effectQuestion('Tu veux que le papier participe à la couleur d’une aquarelle. Quel essai aide le plus ?', 'Étaler une aquarelle diluée sur le papier', ['Poser une couche épaisse de gouache opaque', 'Coller un papier coloré opaque par-dessus'], 'L’aquarelle diluée laisse voir la clarté du papier à travers la couleur.'),
  effectQuestion('Tu compares deux tissus : sur lequel la même peinture traverse-t-elle le moins ? Quel essai peut le montrer ?', 'Poser autant de peinture sur chaque chute et comparer l’envers après le même délai', ['Diluer la peinture sur une chute seulement et comparer l’envers', 'Mettre autant de peinture sur chaque chute et comparer seulement la face peinte'], 'Comparer l’envers montre la peinture qui a traversé. Garder la même quantité et le même délai permet d’isoler l’effet du tissu.'),
  effectQuestion('Comment éclairer un relief pour mieux faire ressortir ses creux et ses bosses ?', 'Éclairer de côté, presque parallèlement à la surface', ['Éclairer de face avec une lumière uniforme', 'Éclairer uniquement le mur derrière le relief'], 'La lumière rasante fait apparaître des ombres qui dessinent les creux et les bosses.'),
  effectQuestion('Dans une installation, quel matériau renvoie une image reconnaissable quand on passe devant ?', 'Un miroir lisse', ['Un carton mat sombre', 'Un papier calque'], 'Une surface miroir renvoie la lumière de manière ordonnée : on peut s’y reconnaître.'),
  effectQuestion('Tu veux faire passer la lumière d’une lampe à travers un écran sans distinguer l’ampoule. Quel support essayer ?', 'Un papier calque', ['Une vitre transparente', 'Un carton opaque'], 'Le calque est translucide : il laisse passer de la lumière mais brouille les formes derrière lui.'),
  effectQuestion('Quel essai montre qu’une même couleur peut changer d’aspect par son état de surface ?', 'Comparer deux peintures rouges, l’une mate et l’autre brillante, sous la même lampe', ['Comparer du rouge avec du bleu sur deux feuilles mates', 'Comparer deux rouges brillants sous des lampes différentes'], 'Garder couleur et éclairage permet d’observer l’effet propre de la surface mate ou brillante.'),
  effectQuestion('Pour que la terre d’une sculpture semble rugueuse, quelle opération garde de petites aspérités ?', 'Tapoter la terre humide avec une toile grossière', ['Lisser la terre avec un outil plat', 'Polir toute la surface'], 'Le tissage grossier imprime de petites bosses et de petits creux dans la terre.'),
  effectQuestion('Pour transformer une flaque d’encre imprévue en un ciel d’orage, que faire ?', 'Observer ses contours et les prolonger en nuages', ['Éliminer la flaque avant d’étudier sa forme', 'Découper le papier ailleurs pour ne pas y toucher'], 'Un accident peut devenir un point de départ. Le contour de la flaque peut guider le geste suivant.'),
  effectQuestion('Comment obtenir à la gouache plusieurs bleus de plus en plus clairs ?', 'Mélanger le bleu à des doses croissantes de blanc', ['Changer seulement la taille de la feuille', 'Mélanger le bleu à des doses croissantes de jaune'], 'La <b>valeur</b>, c’est le degré de clair ou de foncé. Ici le blanc éclaircit le bleu sans changer de famille de couleur.'),
  effectQuestion('Tu veux garder la veinure du bois visible dans une œuvre. Quel essai convient ?', 'Poser une teinte transparente sur le bois', ['Recouvrir le bois de plusieurs couches opaques', 'Coller du papier épais au-dessus du veinage'], 'Une teinte transparente colore la surface tout en laissant voir les lignes naturelles du matériau.'),
  effectQuestion('Un collage roule et se déforme sous ses éléments lourds. Quel support résiste mieux au poids ?', 'Un carton rigide', ['Du papier de soie', 'Une feuille fine humidifiée'], 'Le carton rigide se plie moins sous le poids. On choisit aussi le support pour ses propriétés physiques.'),
  effectQuestion('Trois carrés de même taille pendent devant une fenêtre. Tu veux que l’un s’agite même quand l’air bouge à peine. Quel essai faire en premier ?', 'Le carré de papier de soie', ['Le carré de carton ondulé', 'Le carré de feutrine épaisse'], 'Le papier de soie est plus léger et se plie plus facilement que les deux autres supports : un faible courant d’air suffit à le déformer.'),
  effectQuestion('Comment le grain du papier peut-il apparaître avec un crayon sec ?', 'En frottant légèrement la mine couchée', ['En remplissant toute la surface à l’encre épaisse', 'En collant une bande de plastique lisse sur le dessin'], 'Avec un frottement léger, le graphite se dépose surtout sur les bosses. Les creux restent plus clairs.'),
];

const marks = {
  prompt: 'Comment la trace est-elle faite ? Par dépôt direct, par retrait de matière ou par empreinte ?',
  questionPrompt: 'Quel geste produit la trace ?',
  bins: [
    { id: 'add', label: 'Déposer sans reporter une forme', desc: 'L’outil ou la main apporte la matière directement.' },
    { id: 'remove', label: 'Retirer de la matière', desc: 'On enlève une partie de la surface.' },
    { id: 'transfer', label: 'Reporter par empreinte', desc: 'On reproduit une forme, une image ou un relief par contact.' },
  ],
  items: [
    { label: 'Passer une brosse trempée dans la gouache sur la feuille.', bin: 'add', explain: 'La brosse prend la peinture dans le pot et la dépose sur le support.' },
    { label: 'Enlever le pastel noir avec une pointe pour retrouver le fond jaune.', bin: 'remove', explain: 'Le tracé apparaît là où la couche supérieure a été grattée.' },
    { label: 'Presser une feuille d’arbre encrée sur du papier.', bin: 'transfer', explain: 'Le contact transfère l’encre déjà présente sur la feuille d’arbre et révèle ses nervures.' },
    { label: 'Projeter de fines gouttes colorées à partir d’un pinceau chargé.', bin: 'add', explain: 'Le geste projette la matière de l’outil sur le support ; les gouttes deviennent des traces.' },
    { label: 'Creuser un sillon dans une plaque de linoléum à la gouge.', bin: 'remove', explain: 'La gouge arrache un copeau de matière pour laisser un creux.' },
    { label: 'Appuyer une corde tressée dans de la terre molle sans en enlever.', bin: 'transfer', explain: 'Même sans encre, la forme de la tresse laisse son empreinte dans le support déformé.' },
    { label: 'Éponger des flaques d’encre humide pour retrouver des zones claires.', bin: 'remove', explain: 'L’éponge reprend une partie de l’encre déjà posée sur le papier.' },
    { label: 'Fixer des fils au bord d’une image pour épaissir ses contours.', bin: 'add', explain: 'Les fils sont des éléments supplémentaires. Ils changent l’aspect et l’épaisseur de l’image.' },
    { label: 'Plaquer une feuille propre sur une plaque déjà peinte et la soulever.', bin: 'transfer', explain: 'La peinture passe de la plaque au papier par contact. Le tirage obtenu ainsi s’appelle un monotype.' },
    { label: 'Percer une ligne de trous en emportant de petits disques de papier.', bin: 'remove', explain: 'En enlevant les disques, on trace une ligne avec des vides.' },
    { label: 'Étaler au couteau des touches épaisses de peinture, comme du beurre sur du pain.', bin: 'add', explain: 'Le couteau pose une couche qui peut faire saillie : c’est un empâtement.' },
    { label: 'Enfoncer une coquille dans de la cire molle puis soulever la coquille.', bin: 'transfer', explain: 'La cire garde en creux le relief que la coquille a marqué par contact.' },
    { label: 'Poncer le bois peint pour faire réapparaître son grain.', bin: 'remove', explain: 'Le ponçage enlève une partie de la couche de peinture qui masquait le bois.' },
    { label: 'Faire couler de l’encre depuis une pipette jusqu’à la feuille.', bin: 'add', explain: 'La pipette apporte la matière et le mouvement de l’encre sur la feuille produit des traces.' },
    { label: 'Encrer une planche gravée puis appliquer le papier dessus pour un tirage.', bin: 'transfer', explain: 'Quand le papier touche la planche, il prend l’encre des zones qui le touchent : c’est l’impression.' },
  ],
  perRound: 5,
};

const works = [
  {
    title: 'Les parois de la grotte de Lascaux',
    // https://archeologie.culture.gouv.fr/lascaux/fr/la-matiere-premiere
    // https://archeologie.culture.gouv.fr/lascaux/fr/le-support
    source: 'Ministère de la Culture — La grotte de Lascaux, « La matière première » et « Le support » (description adaptée).',
    text: 'À Lascaux, des artistes du Paléolithique ont représenté des animaux sur les parois d’une grotte : c’est de l’art pariétal. Le relief de la roche suggère parfois une partie du corps de l’animal. On voit surtout du noir, du brun, du rouge et du jaune. Des analyses ont identifié de l’hématite pour des rouges et de la goethite pour des jaunes : ce sont des minéraux.',
    questions: [
      workQuestion('Quel est le support des figures originales ?', 'La surface rocheuse de la grotte', ['L’hématite rouge', 'Le pigment noir'], 'Le support reçoit la trace : ici la paroi. Le pigment est la matière qui donne sa couleur à la trace.'),
      workQuestion('Que désigne le mot « palette » quand on parle du noir, du brun, du rouge et du jaune à Lascaux ?', 'L’ensemble des couleurs surtout utilisées', ['Le contour sculpté des animaux', 'Le mur qui porte les figures'], 'Une palette peut être l’ensemble des couleurs d’une œuvre, sans désigner un objet que l’on tient en main.'),
      workQuestion('Quelle conclusion l’analyse de l’hématite permet-elle ?', 'On a pu identifier un matériau qui a servi à produire des rouges', ['On connaît le rôle exact de chaque animal représenté', 'Toutes les figures ont été réalisées par une seule personne'], 'Les analyses éclairent la fabrication des couleurs. Elles ne suffisent pas à répondre aux questions sur le sens des images ou leurs auteurs.'),
      workQuestion('Quelle comparaison expérimentale aide à comprendre l’effet du support ?', 'Faire le même tracé sur une surface lisse puis sur une surface bosselée', ['Changer la couleur et le sujet en gardant la même surface', 'Recopier deux animaux différents avec deux outils différents'], 'Garde le geste et la couleur. Tu vois mieux alors ce que la texture du support change dans le tracé.'),
      workQuestion('Quel essai reprend le rôle que le relief de la roche joue dans certaines figures ?', 'Prolonger une bosse d’un trait pour en faire le dos d’un animal', ['Copier un animal sur une feuille lisse puis l’épingler sur une bosse', 'Remplir les creux avant de tracer un animal sur la surface aplanie'], 'Ici, la bosse sert directement à représenter le dos. La forme du support participe au dessin.'),
    ],
  },
  {
    title: 'Les vitraux de Conques, Pierre Soulages',
    // https://musee-soulages-rodez.fr/collections/cartons-des-vitraux-de-conques/
    // https://www.tourisme-conques.fr/fr/conques/vitraux-de-soulages
    source: 'Musée Soulages Rodez et Office de tourisme Conques-Marcillac — dossiers sur les vitraux (description adaptée).',
    text: 'Pour l’abbatiale de Conques, Pierre Soulages choisit un verre qui laisse passer la lumière mais ne permet pas de voir nettement dehors. Des lignes métalliques séparent les pièces de verre. Pour préparer le tracé, Soulages et le maître-verrier essaient des bandes noires déplaçables sur des cartons de la taille des futures fenêtres.',
    questions: [
      workQuestion('Que change ce verre par rapport à une vitre transparente ?', 'Il diffuse la lumière et rend le dehors difficile à distinguer', ['Il laisse lire plus nettement les détails à l’extérieur', 'Il bloque toute lumière comme un panneau de bois'], 'Un verre translucide éclaire l’intérieur sans montrer nettement ce qui se trouve de l’autre côté.'),
      workQuestion('Pourquoi utiliser des bandes déplaçables sur les cartons ?', 'Pour essayer plusieurs tracés avant de fabriquer', ['Pour reproduire la transparence du verre sur le mur', 'Pour que les fenêtres deviennent plus petites'], 'Déplacer les bandes permet de retoucher les lignes sans refaire tout le carton.'),
      workQuestion('Pourquoi préparer les cartons à la taille des fenêtres ?', 'Pour vérifier comment chaque tracé s’insère dans sa future ouverture', ['Pour tester la quantité de lumière qui traversera le carton', 'Pour pouvoir poser le carton par-dessus le verre terminé'], 'Le carton grandeur nature fonctionne comme un patron : on travaille avec les vraies dimensions.'),
      workQuestion('Qu’est-ce qui peut faire varier l’aspect lumineux des vitraux au fil de la journée ?', 'La lumière extérieure qui traverse le verre', ['Le changement de taille des bandes de métal', 'Le remplacement quotidien des cartons'], 'La lumière du jour change. La matière des vitraux reste en place, mais son effet visible peut varier.'),
      workQuestion('Quelle expérience se rapproche du choix de Soulages pour la lumière ?', 'Placer un écran translucide devant une fenêtre et regarder la lumière depuis l’intérieur', ['Mettre une plaque opaque devant la fenêtre pour fermer le passage de la lumière', 'Remplacer la fenêtre par une vitre transparente pour mieux lire le paysage'], 'L’expérience teste le passage d’une lumière diffuse sans montrer nettement l’extérieur.'),
    ],
  },
  {
    title: 'Trois traces noires',
    source: 'Carnet d’essais original de Loupio.',
    text: 'Sur trois morceaux du même papier, une élève fait une bande noire. A : elle passe un pinceau sec presque sans eau ; le papier reste visible entre les marques. B : elle étale une couche opaque régulière qui cache le papier. C : elle garde une couche épaisse et passe un peigne dans la peinture fraîche ; des sillons restent quand elle sèche.',
    questions: [
      workQuestion('Dans quel essai le geste crée-t-il un relief qu’on pourrait sentir ?', 'L’essai C', ['L’essai A', 'L’essai B'], 'Le peigne déplace la peinture épaisse et laisse des creux et des bosses jusque dans la peinture sèche.'),
      workQuestion('Quel essai produit le noir le plus uniforme d’après la description ?', 'L’essai B', ['L’essai A', 'L’essai C'], 'La couche régulière et couvrante cache le papier partout. On appelle <b>aplat</b> une zone de couleur uniforme.'),
      workQuestion('Tu veux rendre la trace A plus continue sans changer de papier ni de couleur. Quel changement tester ?', 'Charger davantage le pinceau et refaire la bande d’un seul geste', ['Passer un peigne dans la bande fraîche', 'Essuyer un peu plus le pinceau avant le passage'], 'Un pinceau moins sec peut couvrir davantage le papier. Le peigne ou un pinceau encore plus sec risquent de conserver des interruptions.'),
      workQuestion('Pourquoi prendre des morceaux du même papier ?', 'Pour comparer les traces sans changer de support', ['Pour obtenir forcément la même trace dans les trois essais', 'Pour pouvoir passer le même outil dans les trois essais'], 'Garder le papier identique aide à comparer les gestes et les couches sans mélanger leurs effets avec ceux du support.'),
      workQuestion('Quelle donnée ajouter au carnet pour pouvoir refaire l’essai C ?', 'L’épaisseur de la couche et le sens du passage du peigne', ['La couleur de la table sous la feuille', 'La date du premier dessin au pinceau sec'], 'On peut reproduire les sillons plus précisément si l’on sait quelle épaisseur peigner et dans quel sens tirer l’outil.'),
    ],
  },
];

export default {
  id: '6e-arts-materialite', subject: 'arts-plastiques', title: 'Matières, couleurs et gestes', short: 'Arts 3',
  detail: 'Garde la même peinture. Change seulement l’outil ou seulement le support. Présente les deux traces côte à côte et explique l’effet produit par ce changement.',
  lessons: [
    { id: '6e-arts-materialite-effets', title: 'Choisir la matière pour son effet', icon: 'shapes', engine: 'quiz', topic: effectsTopic,
      params: { questions: effects, count: 6 } },
    { id: '6e-arts-materialite-traces', title: 'Quels gestes laissent quelles traces ?', icon: 'pen', engine: 'sort', topic: marksTopic, params: marks },
    { id: '6e-arts-materialite-oeuvres', title: 'Lire les matériaux des œuvres', icon: 'eye', engine: 'doc', topic: worksTopic,
      params: { docs: works, count: 1 } },
    { id: '6e-arts-materialite-defi', title: 'Défi du chapitre', icon: 'trophy', engine: 'mix', boss: true, topic: 'Matérialité des œuvres',
      params: { parts: [
        { engine: 'quiz', params: { questions: effects, count: 4, topic: effectsTopic } },
        { engine: 'sort', params: { ...marks, perRound: 3, topic: marksTopic } },
        { engine: 'doc', params: { docs: works, count: 1, topic: worksTopic } },
      ] } },
  ],
};
