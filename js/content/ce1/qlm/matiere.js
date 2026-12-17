import { chapitre, dessin, quiz, tri } from './outils.js';
import { mcq } from '../../../engines/util.js';

const vases = dessin('Deux récipients : le premier est étroit, le second large. L’eau arrive plus haut dans le premier.', `
  <g fill="#4fc3f7"><path d="M37 50h53l-5 47H43Z"/><path d="M145 73h92l-7 24h-78Z"/></g>
  <g fill="none" stroke="#1c516c" stroke-width="4" stroke-linejoin="round">
    <path d="M34 22l9 76h42l9-76"/><path d="M135 44l17 54h78l17-54"/>
  </g>
`);

const etats = tri('ce1-q-matiere-etats', 'Solide ou liquide ?', 'drop', 'Solides et liquides',
  'Pense à ce que la matière fait quand on la pose ou qu’on la verse.', ['Solide', 'Liquide'], [
    ['Un glaçon posé dans une soucoupe, avant qu’il fonde', 0, 'Il garde ses coins et reste en un morceau. À ce moment-là, l’eau est solide.',
      'Le glaçon glisse dans la soucoupe. Quel indice montre qu’il est encore solide ?', ['Il garde ses coins', 'Il change de place', 'Il est froid au toucher']],
    ['Le contenu transparent qui s’étale quand on incline le flacon', 1, 'En inclinant le flacon, son contenu coule et prend la forme de la partie qu’il occupe.',
      'Quel essai montre comment ce liquide prend la forme du récipient ?', ['Incliner la bouteille et regarder son contenu se déplacer', 'Comparer deux bouchons', 'Regarder seulement la couleur du contenu']],
    ['Une bille qui roule', 0, 'Même si elle roule et se déplace, la bille reste ronde.',
      'Que fait la bille si tu la fais rouler d’une boîte carrée à un bol rond ?', ['Elle garde sa forme', 'Elle prend la forme du bol', 'Elle s’étale sur le fond du bol']],
    ['Une gomme souple', 0, 'On peut la plier, mais quand on la pose, elle ne coule pas et n’épouse pas le fond.',
      'Une gomme souple se plie dans ta main. Quelle observation permet de la distinguer d’un liquide ?', ['Posée, elle ne s’étale pas au fond de la boîte', 'Elle peut changer de forme quand on la plie', 'Elle peut être de la même couleur qu’un liquide']],
    ['Du lait versé dans un bol', 1, 'Le lait coule et s’étale au fond du bol. Il n’arrive pas en un morceau.',
      'Avant et après avoir versé le lait, qu’est-ce qui a changé ?', ['La forme de la portion de lait', 'Son état : il est devenu solide', 'Sa matière : il est devenu de l’eau']],
    ['L’eau d’une flaque qui s’étend', 1, 'L’eau coule dans les creux du sol et s’étale.',
      'Pourquoi le contour d’une flaque peut-il changer quand on y verse encore de l’eau ?', ['L’eau s’étale et remplit les autres creux', 'La flaque garde toujours son premier contour', 'L’eau devient solide au bord de la flaque']],
    ['Un flocon de neige encore intact', 0, 'Un flocon est formé de cristaux de glace solides qui gardent leur forme tant qu’ils ne fondent pas.',
      'Une loupe montre des branches sur un flocon qui n’a pas fondu. Quel est son état ?', ['Solide : les cristaux de glace gardent leur forme', 'Liquide : il est fait d’eau', 'Liquide : il tombe du ciel comme la pluie']],
    ['De l’huile dans une bouteille inclinée', 1, 'L’huile coule vers le bas de la bouteille et prend la forme de la partie qu’elle occupe.',
      'Tu redresses la bouteille d’huile. Que fait l’huile ?', ['Elle coule vers le fond', 'Elle garde la forme qu’elle avait dans la bouteille inclinée', 'Elle colle en un seul bloc à la paroi']],
    ['Un bouchon qui flotte sur l’eau', 0, 'Le bouchon est entouré d’eau, mais il garde son propre contour.',
      'Le bouchon et l’eau changent-ils tous deux de forme dans un récipient plus large ?', ['Non : l’eau s’étale, le bouchon garde sa forme', 'Oui : dans ce récipient, le bouchon et l’eau s’étalent', 'Non : le bouchon s’étale, l’eau garde sa forme']],
    ['Un morceau de pâte à modeler au repos', 0, 'La pâte peut s’écraser quand on appuie, mais elle ne coule pas et garde sa forme une fois posée.',
      'Après avoir roulé la pâte à modeler en boule, tu la poses dans un plat. Que fait-elle ?', ['Elle garde la forme donnée', 'Elle s’étale dans tout le plat', 'Elle reprend forcément sa forme d’avant']],
    ['Du sirop qui coule lentement de la cuillère', 1, 'Même lentement, le sirop coule et prend la forme du fond du verre.',
      'Le sirop coule moins vite que l’eau. Quel indice reste vrai pour les deux ?', ['Ils s’étalent au fond du verre', 'Ils gardent la forme de la cuillère', 'Ils s’arrêtent toujours au bord de la cuillère']],
    ['Le jus qui a traversé une passoire', 1, 'Le liquide passe par les petits trous. Les morceaux assez gros restent dans la passoire.',
      'Tu verses du jus avec des morceaux de pomme dans une passoire fine. Que peut-elle retenir ?', ['Les morceaux les plus gros', 'Tout le jus', 'Le jus seulement sans les morceaux']],
    ['Un seul grain de sable', 0, 'Le tas se verse, mais chaque grain de sable garde sa forme : chaque grain est solide.',
      'Du sable se verse comme de l’eau. Quel essai aide à les distinguer ?', ['Observer à la loupe si on voit des grains aux contours fixes', 'Changer de récipient et regarder si le contenu descend', 'Se demander seulement si on peut en verser']],
    ['Des gouttes de rosée qui se rejoignent sur une feuille', 1, 'Les petites gouttes se rejoignent et forment une plus grosse goutte d’eau liquide.',
      'Deux gouttes de rosée se touchent. Quel comportement montre qu’elles sont liquides ?', ['Elles peuvent se réunir en une nouvelle goutte', 'Elles restent toujours deux morceaux séparés', 'Elles peuvent tomber si on secoue la feuille']],
    ['Un élastique posé après avoir été étiré', 0, 'Une fois relâché, l’élastique reprend sa forme. Il ne s’écoule pas au fond du récipient.',
      'Quand tu relâches un élastique puis le poses dans une boîte, que constates-tu ?', ['Il reprend sa forme sans épouser la boîte', 'Il s’étale tout seul au fond de la boîte', 'Il reste étiré tant qu’il est dans une boîte']],
  ].map(([label, bin, explain, prompt, [answer, ...wrong]]) => [
    label, bin, explain, mcq('Solides et liquides', prompt, answer, wrong, explain),
  ]));

const eau = quiz('ce1-q-matiere-eau', 'De l’eau à la glace', 'flask', 'Fusion et solidification', [
  ['Sur une assiette, il y a un reste de glaçon entouré d’eau. Qu’observe-t-on ?', ['De l’eau solide et de l’eau liquide au même moment', 'Seulement de l’eau liquide', 'Seulement de l’eau solide'], 'La partie qui reste en bloc est solide ; la partie qui s’étale est liquide.'],
  ['On veut garder de l’eau sous forme de glace pendant la nuit. Où la placer ?', ['Dans le congélateur', 'Dans le réfrigérateur réglé pour les aliments frais', 'Sur le plan de travail'], 'Le congélateur est assez froid pour garder la glace solide. Dans le réfrigérateur, il fait frais, mais la glace peut fondre.'],
  ['Deux glaçons de même taille sont posés sur des assiettes identiques, l’un dans une pièce chauffée, l’autre dehors dans le froid. Au bout de cinq minutes, lequel devrait avoir le plus fondu ?', ['Celui dans la pièce chauffée', 'Celui dehors dans le froid', 'Les deux autant parce qu’ils ont la même taille'], 'Dans la pièce plus chaude, le glaçon se réchauffe plus vite. Les tailles identiques permettent de comparer l’effet du lieu.'],
  ['Une poignée de neige propre laissée sur la table devient une petite flaque. Que montre cette observation ?', ['La neige est de l’eau à l’état solide', 'La neige reste solide quand elle fond', 'La neige et l’eau sont deux matières différentes'], 'En fondant, les cristaux de neige deviennent de l’eau liquide.'],
  ['Deux glaçons restent soudés après qu’on a mis une goutte d’eau entre eux et qu’on les a replacés au congélateur. Pourquoi ?', ['La goutte a gelé entre les deux', 'Les deux glaçons ont fondu entièrement', 'La goutte est restée liquide entre les deux'], 'L’eau à l’état liquide s’est logée entre les deux glaçons, puis a gelé. Elle les relie.'],
  ['Un glaçon en étoile est démoulé et posé dans un bol rond. Que voit-on avant qu’il fonde ?', ['Il garde sa forme d’étoile', 'Il prend tout de suite la forme du bol', 'Il devient rond dès qu’on le démoule'], 'L’eau liquide a épousé le moule. Une fois solide, la glace garde cette forme tant qu’elle reste entière.'],
  ['On veut comparer un glaçon au soleil et un à l’ombre. Lesquels choisir ?', ['Deux glaçons de même taille', 'Un tout petit et un très gros', 'Un glaçon et un caillou'], 'Deux glaçons de même taille permettent de mieux comparer l’effet du lieu.'],
  ['Une flaque est liquide le soir et dure le matin après une nuit très froide. À quel passage d’un état à l’autre as-tu assisté ?', ['Liquide vers solide', 'Solide vers liquide', 'Liquide vers liquide'], 'L’eau de la flaque a gelé en refroidissant : c’est une solidification.'],
  ['Un glaçon fond dans ta main qui se refroidit. Qu’est-ce qui réchauffe la glace ?', ['La main, plus chaude que la glace', 'La glace se réchauffe toute seule', 'La main, parce qu’elle est plus froide que la glace'], 'Ta main cède de la chaleur à la glace. C’est pourquoi elle se refroidit tandis que la glace se réchauffe.'],
  ['Sans en perdre, on verse la même eau dans le vase large. Qu’est-ce qui reste pareil ?', ['La quantité d’eau', 'La hauteur de l’eau', 'La forme prise par l’eau'], 'Le récipient change, mais on n’a ni ajouté ni retiré d’eau.', vases],
  ['De l’eau est dans une bouteille couchée. Que fait sa surface au repos ?', ['Elle reste horizontale', 'Elle suit le bouchon', 'Elle devient pointue'], 'Au repos, la surface libre de l’eau reste à plat.'],
  ['Deux échantillons sont très froids : l’un coule quand on le penche, l’autre reste en bloc. Lequel est solide ?', ['Celui qui reste en bloc', 'Celui qui coule', 'Les deux, puisqu’ils sont froids'], 'Le froid seul ne dit pas si l’eau a gelé. L’eau liquide peut couler ; la glace garde sa forme.'],
  ['Zoé casse un glaçon en morceaux. Est-ce une fusion ?', ['Non, les morceaux sont encore solides', 'Oui, transformer un gros morceau en petits suffit', 'Oui, dès que le glaçon perd sa forme de cube'], 'Une fusion a lieu quand la glace devient liquide. La casser change sa taille, pas son état.'],
  ['Quel essai compare l’effet du froid sur deux mêmes portions d’eau ?', ['Un bac au congélateur et le même bac sur la table', 'Un bac au congélateur aujourd’hui et un autre au congélateur demain', 'Un bac d’eau au congélateur et un bac de glaçons sur la table'], 'Les deux portions commencent dans le même état. On change seulement l’endroit, donc la température.'],
  ['Le thermomètre du congélateur indique moins dix degrés et celui de la classe vingt degrés. Où l’eau peut-elle geler ?', ['Au congélateur', 'Dans la classe', 'Dans les deux lieux'], 'La température du congélateur est sous zéro degré. L’eau pure peut y geler ; vingt degrés, c’est trop chaud.'],
]);

const air = quiz('ce1-q-matiere-air', 'L’air est là !', 'eye', 'Présence et effets de l’air', [
  ['Un gobelet fermé paraît vide. Vaut-il mieux dire qu’il est sans liquide ou qu’il ne contient rien du tout ?', ['Il est sans liquide, mais il contient de l’air', 'Il ne contient rien, puisque rien ne se voit', 'Il ne contient de l’air que lorsqu’on l’ouvre'], 'L’air est invisible dans le gobelet, mais il y prend de la place.'],
  ['Tu souffles de nouveau dans un ballon à moitié gonflé. Qu’est-ce qui montre que l’air prend de la place ?', ['Le ballon devient plus gros', 'Le nœud du ballon change de forme', 'Le ballon reste de la même couleur'], 'En ajoutant de l’air, on occupe plus de place dans le ballon.'],
  ['Les feuilles bougent dehors. Quel autre indice montre qu’il y a du vent plutôt qu’une personne qui secoue l’arbre ?', ['Plusieurs rubans suspendus près de l’arbre se tendent dans la même direction', 'Une seule branche est cassée', 'Des feuilles sont déjà tombées par terre'], 'Le même mouvement des rubans et des feuilles signale que l’air autour d’eux bouge.'],
  ['On ne voit rien dans un sac fermé. Quel essai donne un indice qu’il est gonflé d’air ?', ['Le presser près de la joue en ouvrant un petit côté', 'Le regarder sans l’ouvrir', 'Le secouer pour chercher le bruit d’un objet dur'], 'En pressant le sac ouvert près de la joue, on peut sentir l’air qui en sort.'],
  ['Tu veux pousser une boule de papier vers la droite sans la toucher. D’où souffler ?', ['De sa gauche', 'De sa droite', 'De juste au-dessus'], 'L’air de ton souffle pousse la boule dans le sens où tu souffles.'],
  ['Un ballon est bien noué mais rétrécit par un petit trou. Quel essai vérifie le rôle du trou ?', ['Gonfler le ballon puis couvrir le trou pour voir s’il se dégonfle moins vite', 'Défaire le nœud et laisser le trou ouvert', 'Le gonfler davantage sans couvrir le trou'], 'En couvrant le trou, tu empêches l’air de s’en échapper.'],
  ['Une manche à air se tend vers la droite. Dans quel sens l’air la pousse-t-il ?', ['Vers la droite', 'Vers la gauche', 'Vers le sol'], 'L’air entre par la grande ouverture et tend la manche dans le sens où il se déplace.'],
  ['La pompe gonfle la chambre à air seulement quand elle est bien branchée. Où va l’air si on pompe sans la brancher ?', ['Il sort dans l’air autour de nous', 'Il entre quand même dans la chambre', 'Il reste forcément enfermé dans la pompe'], 'L’air poussé s’échappe par l’embout s’il ne rejoint pas la chambre à air.'],
  ['On plonge un verre à l’envers, bien droit, dans l’eau. Pourquoi ne se remplit-il pas ?', ['Le verre contient de l’air piégé', 'L’eau ne touche pas l’ouverture', 'Le verre est déjà plein d’eau'], 'L’air piégé dans le verre prend de la place : l’eau ne peut pas le remplir.'],
  ['Un verre retourné dans l’eau piège de l’air. On l’incline : que contiennent les bulles ?', ['De l’air qui sort du verre', 'De l’air qui entre dans le verre', 'De l’eau qui sort du verre'], 'L’air s’échappe par l’ouverture du verre et remonte en bulles.'],
  ['Un ventilateur souffle sur un ruban. Tu places un carton entre les deux sans changer la vitesse du ventilateur. Que cherches-tu à vérifier ?', ['Si le carton gêne le passage de l’air jusqu’au ruban', 'Si le carton change la direction du ruban quand le ventilateur est éteint', 'Si la vitesse de départ suffit à expliquer le mouvement du ruban'], 'Si le ruban bouge moins derrière le carton, le carton a gêné le passage de l’air.'],
  ['Près d’une fenêtre ouverte, tu vois le rideau bouger. Est-ce que tu vois l’air lui-même ?', ['Non, je vois son effet sur le rideau', 'Oui, parce que le rideau se soulève', 'Oui, je vois un trou sans air devant la fenêtre'], 'L’air propre ne se voit pas. Le mouvement d’un objet léger permet de repérer ses effets.'],
  ['Quand le vent s’arrête, quel changement peut-on voir sur la voile d’un bateau ?', ['Elle retombe au lieu de rester gonflée', 'Elle se gonfle davantage', 'Elle reste tendue par le vent'], 'Sans air en mouvement pour la pousser, la voile peut retomber.'],
  ['Un verre est retourné dans l’eau. Que devient l’espace occupé par l’air lorsque des bulles s’échappent ?', ['L’eau remplit une partie de cet espace', 'L’air qui sort reste sous le verre', 'Le verre reste forcément vide d’eau'], 'Lorsque de l’air s’échappe, l’eau peut entrer dans le verre et occuper la place libérée.'],
  ['Que comparer pour tester l’effet d’un éventail sur un ruban ?', ['Le ruban avec puis sans éventail en marche', 'Deux rubans de couleur, sans éventail', 'Deux éventails sans ruban'], 'Avec le même ruban, on peut comparer l’effet de l’air quand l’éventail bouge ou reste immobile.'],
]);

export default chapitre('ce1-q-matiere', 'L’eau, l’air et la matière', 'La matière', 'drop', [etats, eau, air]);
