import { chapitre, dessin, quiz, tri } from './outils.js';
import { mcq } from '../../../engines/util.js';

const plante = dessin('Une plante. La flèche désigne les prolongements clairs sous la terre.', `
  <rect x="36" y="77" width="198" height="37" rx="8" fill="#795548"/>
  <path d="M136 82V25" stroke="#21703e" stroke-width="6"/>
  <path d="M136 58Q104 56 98 37Q125 35 136 58M137 46Q160 20 175 28Q170 47 137 46" fill="#43a056"/>
  <path d="M136 79v10l-18 17m18-17l16 16m-16-16v22" fill="none" stroke="#ffe0a6" stroke-width="3"/>
  <path d="M195 98h-31m8-6l-8 6 8 6" fill="none" stroke="#fff" stroke-width="3"/>
`);

const vivant = tri('ce1-q-vivant-tri', 'Vivant ou non vivant ?', 'leaf', 'Reconnaître le vivant',
  'Un objet peut bouger ou changer sans être vivant. Trie les cartes.', ['Être vivant', 'Non vivant'], [
    ['Un escargot immobile dans sa coquille', 0, 'Un animal peut rester immobile et être vivant. Cet escargot pourra ressortir et se nourrir.',
      'Un escargot reste immobile dans sa coquille. Que peux-tu en déduire ?', ['Il peut être vivant même sans bouger', 'Il est forcément mort puisqu’il ne bouge pas', 'Seule sa coquille est vivante']],
    ['Un caillou de plus en plus rond dans la rivière', 1, 'Le courant fait rouler le caillou. En heurtant d’autres pierres, il s’use et s’arrondit.',
      'Un caillou devient plus rond dans une rivière. Est-ce une croissance ?', ['Non, le caillou s’use en roulant', 'Oui, il pousse et change de forme', 'Oui, il se nourrit d’eau']],
    ['Un chêne sans feuilles en hiver', 0, 'Un chêne peut être vivant sans feuilles. Ses bourgeons s’ouvrent au printemps.',
      'Qu’observer au printemps pour vérifier qu’un chêne sans feuilles est vivant ?', ['Des feuilles qui sortent de ses bourgeons', 'Des feuilles mortes tombées à son pied', 'Son ombre qui change de place']],
    ['Un robot qui évite les obstacles', 1, 'Ce robot bouge grâce à son moteur. Il ne se nourrit pas et ne grandit pas comme un être vivant.',
      'Un robot évite une chaise. Pourquoi cela ne suffit-il pas pour le dire vivant ?', ['Une machine peut aussi bouger et réagir', 'Tout ce qui réagit est vivant', 'Un être vivant ne peut pas éviter un obstacle']],
    ['Un coquillage vide sur la plage', 1, 'La coquille a été fabriquée par un animal. Une fois vide, elle ne grandit plus.',
      'Pourquoi un coquillage vide a-t-il la forme d’un abri ?', ['Un animal a formé cette coquille en grandissant', 'La coquille vide grandit encore toute seule', 'Un coquillage est toujours un caillou creusé']],
    ['Un bonhomme de neige qui rapetisse', 1, 'Il rapetisse parce que la neige fond. Ce changement n’est pas une croissance.',
      'Le bonhomme de neige rapetisse au soleil. Pourquoi ?', ['Une partie de la neige se change en eau liquide', 'Le bonhomme grandit moins vite au soleil', 'Le bonhomme a besoin de boire']],
    ['Un bulbe de tulipe en repos', 0, 'Dans le bulbe en repos, la tulipe est vivante. Une pousse peut en sortir quand les conditions lui conviennent.',
      'Quelle observation montre qu’un bulbe est resté vivant ?', ['Une pousse sort du bulbe', 'Le bulbe roule quand on incline la table', 'De la terre reste collée au bulbe']],
    ['Une feuille de papier fabriquée avec du bois', 1, 'Le bois vient d’un arbre. Le papier qui en est fait ne pousse pas.',
      'Le papier vient du bois. Pourquoi une feuille de papier ne grandit-elle pas ?', ['La feuille de papier est fabriquée, elle ne vit pas', 'Tout ce qui vient d’un arbre grandit', 'Le papier pousse seulement si on l’arrose']],
    ['Un champignon qui pousse sur une bûche', 0, 'Le champignon est vivant. Il se nourrit de matière présente dans le bois et grandit.',
      'Quel indice montre que le champignon sur une bûche est vivant ?', ['Il grandit de jour en jour', 'Sa couleur ressemble à celle de la bûche', 'Il ne se déplace pas']],
    ['Un nuage poussé par le vent', 1, 'Le vent fait avancer ce nuage de gouttes d’eau ou de glace.',
      'Un nuage se déplace. Pourquoi le mouvement ne prouve-t-il pas qu’il est vivant ?', ['Le vent déplace aussi des choses non vivantes', 'Seuls les animaux se déplacent', 'Une chose non vivante ne peut jamais bouger']],
    ['Un haricot sec qui pourra germer', 0, 'Cette graine est vivante, même au repos. Avec de bonnes conditions, une première racine en sortira.',
      'Un haricot sec et un caillou se ressemblent. Quelle observation permet de les distinguer ?', ['Une racine sort du haricot placé dans de bonnes conditions', 'Ils tombent tous les deux si on les lâche', 'Le caillou reste sur la table sans rouler']],
    ['Un chat en peluche qui ronronne avec des piles', 1, 'Le bruit vient d’un mécanisme. Le jouet ne se nourrit pas et ne grandit pas.',
      'Deux chats ronronnent. Quel autre indice montre que l’un d’eux est un animal vivant ?', ['Il mange et grandit', 'Il fait un bruit quand on le touche', 'Il a la forme d’un chat']],
    ['Un œuf de poule dans lequel un poussin se développe', 0, 'Le poussin est déjà vivant avant de sortir : il se développe dans l’œuf.',
      'Le poussin peut-il grandir avant de sortir de l’œuf ?', ['Oui, il se développe déjà dans l’œuf', 'Non, il commence à grandir en cassant la coquille', 'Non, il grandit seulement quand il mange dehors']],
    ['Une plume tombée et sèche', 1, 'La plume a poussé sur l’oiseau. Une fois tombée, elle ne pousse plus.',
      'Une plume bouge au vent. Quel indice indique qu’elle vient d’un animal ?', ['On retrouve des plumes semblables sur un oiseau', 'Elle se déplace toute seule au vent', 'Elle change de couleur quand elle est mouillée']],
    ['Une mousse qui gagne de la place sur un mur', 0, 'Cette mousse est une petite plante. Elle pousse sur le mur, qui lui sert de support.',
      'Quel relevé aide à montrer que la mousse a grandi sur le mur ?', ['Deux vues du même mur montrant que la mousse couvre une zone plus grande', 'Deux vues du même mur sous des lumières différentes', 'Une vue de la mousse et une vue d’un autre mur']],
  ].map(([label, bin, explain, prompt, [answer, ...wrong]]) => [
    label, bin, explain, mcq('Reconnaître le vivant', prompt, answer, wrong, explain),
  ]));

const grandir = quiz('ce1-q-vivant-grandir', 'Grandir et se nourrir', 'leaf', 'Besoins, croissance et milieux', [
  ['Que montre la flèche ?', ['Les racines', 'Les feuilles', 'La tige'], 'Les racines fixent la plante au sol. Elles y prennent de l’eau.', plante],
  ['Quelle partie porte les feuilles ?', ['La tige', 'La graine', 'La racine'], 'La tige soutient les feuilles.'],
  ['Deux plantes pareilles reçoivent la même lumière. Seule celle qu’on n’arrose pas se flétrit. Qu’est-ce que cet essai montre ?', ['La plante a besoin d’eau', 'La plante a besoin de moins de lumière', 'La plante se flétrit dès qu’on l’arrose'], 'L’arrosage est la seule différence. La plante qui manque d’eau se flétrit.'],
  ['Une plante arrosée reste pâle au fond du placard. Que changer d’abord pour tester le rôle de la lumière ?', ['La mettre près d’une fenêtre et garder le même arrosage', 'La laisser au placard et l’arroser davantage', 'La placer à la fenêtre et arrêter de l’arroser'], 'On change seulement la lumière reçue. Si on change aussi l’arrosage, on ne saura pas ce qui a eu un effet.'],
  ['Une petite racine sort du haricot. Que fait la graine ?', ['Elle germe', 'Elle fleurit', 'Elle se dessèche'], 'Germer, c’est commencer à donner une nouvelle plante.'],
  ['On suit le même têtard pendant plusieurs semaines. Quel changement annonce qu’il devient une grenouille ?', ['Des pattes apparaissent', 'Sa queue devient une nageoire de poisson', 'Il grandit sans jamais changer de forme'], 'La forme du têtard change : des pattes apparaissent, puis sa queue raccourcit.'],
  ['Un bourdon plonge sa trompe au fond d’une fleur. Qu’y prélève-t-il ?', ['Du nectar', 'Une graine sèche', 'De l’eau prise dans les racines'], 'Le nectar est un liquide sucré produit par la fleur. Le bourdon le boit avec sa trompe.'],
  ['Un lapin peut manger de l’herbe et des feuilles de trèfle. Quel menu ressemble le plus à celui du lapin ?', ['De la luzerne et du foin', 'Des vers et des limaces', 'Des graines et des insectes'], 'La luzerne et le foin viennent de plantes. Le lapin se nourrit de végétaux.'],
  ['On trouve de petits os et des poils dans une pelote rejetée par une chouette. Quel repas laisse ces traces ?', ['Une souris', 'Un oiseau couvert de plumes', 'Des graines'], 'La souris a des os et des poils. La chouette peut rejeter les parties qu’elle ne digère pas.'],
  ['Dans un étang, des plantes poussent sous l’eau. Quel animal y trouve un milieu où vivre en permanence ?', ['Un poisson rouge', 'Une hirondelle', 'Un lézard des murailles'], 'Le poisson rouge vit dans l’eau douce. L’hirondelle peut survoler l’étang, mais elle ne vit pas sous l’eau.'],
  ['Où chercher d’abord des vers de terre après plusieurs jours sans pluie ?', ['Sous les feuilles mortes, là où le sol reste humide', 'Sur le dessus d’un sol sec et dur', 'Entre les pierres sèches d’un mur'], 'Les vers de terre vivent dans le sol. Les feuilles mortes gardent plus longtemps l’humidité.'],
  ['La coccinelle attrape un puceron sur une tige. Qui est la proie ?', ['Le puceron', 'La coccinelle', 'La plante'], 'La proie est l’animal que l’autre capture pour se nourrir. Ici, la coccinelle mange le puceron.'],
  ['Sur quatre graines de haricot semées le même jour, trois ont une racine visible. Que noter dans ton carnet ?', ['Trois graines ont germé ; la quatrième, pas encore', 'Les quatre graines ont germé parce qu’elles sont semées', 'Une seule graine a germé'], 'Une racine visible indique le début de la germination du haricot. Semer une graine ne garantit pas qu’elle germe.'],
  ['Que peut donner un pépin de pomme s’il germe et grandit ?', ['Un pommier', 'Une pomme déjà mûre', 'Un haricot'], 'Le pépin est une graine. Il peut donner un jeune pommier.'],
  ['Pour tester l’effet de l’eau sur la germination, quel essai choisir ?', ['Même sorte de graines, même lieu : coton humide ou sec', 'Même sorte de graines, cotons humides : fenêtre ou placard', 'Deux sortes de graines, une au chaud avec de l’eau et l’autre au frais sans eau'], 'On change seulement la présence d’eau. Les autres conditions restent les mêmes.'],
]);

const sante = quiz('ce1-q-vivant-sante', 'Prendre soin de son corps', 'heart', 'Croissance, alimentation et hygiène', [
  ['Que vérifie-t-on avant de comparer deux mesures de taille ?', ['La personne est debout, sans chaussures, les deux fois', 'La personne porte le même pull les deux fois', 'La personne reste assise la deuxième fois'], 'Les chaussures ou la position changent la hauteur mesurée. Garde la même façon de mesurer.'],
  ['La dent qui a remplacé une dent de lait tombe après un choc. Peut-on attendre qu’une autre pousse à sa place ?', ['Non, cette dent définitive ne sera pas remplacée naturellement', 'Oui, une nouvelle dent de lait va pousser', 'Oui, une autre dent définitive repoussera toujours'], 'Une dent définitive ne repousse pas. Après un choc, il faut prévenir un adulte pour obtenir rapidement des soins.'],
  ['Tu rapproches ta main de ton épaule sans bouger ton poignet. Quelle articulation as-tu pliée ?', ['Le coude', 'L’épaule', 'Le poignet'], 'Le coude permet de replier l’avant-bras vers le haut du bras.'],
  ['Tu lèves la pointe du pied en gardant la jambe immobile. Quelle articulation bouge ?', ['La cheville', 'Le genou', 'La hanche'], 'La cheville permet de bouger le pied par rapport à la jambe.'],
  ['Pour remplir ta gourde chaque jour, quelle boisson désaltère sans apporter de sucre ?', ['De l’eau', 'Du jus de pomme', 'De l’eau avec du sirop'], 'L’eau désaltère sans sucre. Même sans sucre ajouté, le jus contient le sucre du fruit.'],
  ['Dans l’assiette, il y a du riz et des carottes. Quel aliment ajouter pour avoir aussi des légumes secs ?', ['Des lentilles', 'Des haricots verts', 'Des pommes de terre'], 'Les lentilles sont des graines sèches. Les haricots verts sont des légumes récoltés avec leur cosse encore verte.'],
  ['On veut varier les fruits au goûter. Après la pomme d’hier, quel choix ajoute une autre sorte de fruit entier ?', ['Une poire', 'Une pomme d’une autre couleur', 'Du jus de pomme'], 'Une poire est un autre fruit. Une pomme rouge ou verte reste une pomme, et le jus n’est pas un fruit entier.'],
  ['Tu viens de jouer dehors. Tes mains ont l’air propres et le repas commence. Que faire ?', ['Les laver avant de manger', 'Les laver seulement si tu vois de la terre', 'Les laver après le repas seulement'], 'On ne voit pas tous les microbes. Se laver les mains avant le repas aide à éviter de les porter à la bouche.'],
  ['Après les paumes, quelles parties des mains faut-il aussi frotter au savon ?', ['Entre les doigts et sur le dos des mains', 'Seulement le bout des pouces', 'Seulement les poignets'], 'Le savon doit passer sur toutes les faces des mains, entre les doigts et au bout des doigts, avant le rinçage.'],
  ['Tu n’as pas de mouchoir et tu vas tousser puis toucher la poignée. Où tousser ?', ['Dans le pli du coude', 'Dans la paume de la main', 'Face à la poignée'], 'Le pli du coude retient une partie des gouttelettes sans salir la main qui touchera la poignée.'],
  ['Pourquoi passer la brosse sur les dents du fond, même si elles ne se voient pas quand tu souris ?', ['Des dépôts peuvent aussi s’y accumuler', 'Elles n’ont besoin que d’un rinçage', 'Seules les dents de devant risquent des caries'], 'Les dents du fond servent à mâcher et peuvent aussi avoir des caries. Brosse leurs faces avec du dentifrice.'],
  ['Lina doit se lever à la même heure demain et elle a du mal à se réveiller. Quel changement lui laisse plus de temps pour dormir ?', ['Se coucher un peu plus tôt', 'Garder l’heure du coucher et avancer son réveil', 'Se coucher plus tard sans changer le réveil'], 'Si le réveil ne change pas, se coucher plus tôt laisse plus de temps pour dormir.'],
  ['Juste après une course, le cœur bat plus vite qu’au repos. Quelle comparaison le montre ?', ['Compter ses battements avant et juste après la course pendant la même durée', 'Compter ses battements deux fois avant la course', 'Compter plus longtemps après la course qu’avant'], 'Il faut comparer pour la même durée. Le cœur bat plus vite après un effort.'],
  ['Lina mesure 120 cm en octobre et 124 cm en juin. De combien a-t-elle grandi entre les deux mesures ?', ['De 4 cm', 'De 24 cm', 'De 124 cm'], '124 cm est la taille finale. Pour connaître l’augmentation, compare avec le départ : de 120 à 124, il y a 4 cm.'],
  ['Sur la courbe de taille de Lina, les points montent entre septembre et juin. Que peut-on lire sur une courbe de taille ?', ['Sa taille à différents moments', 'Son poids au mois de juin', 'La date de sa prochaine poussée de croissance'], 'La courbe relie des tailles déjà mesurées à des dates. Elle ne montre ni le poids ni la date d’une prochaine poussée.'],
]);

export default chapitre('ce1-q-vivant', 'Les êtres vivants et la santé', 'Le vivant', 'leaf', [vivant, grandir, sante]);
