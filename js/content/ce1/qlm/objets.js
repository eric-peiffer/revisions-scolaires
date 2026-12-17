import { chapitre, dessin, quiz } from './outils.js';
import { mcq } from '../../../engines/util.js';

const circuit = dessin('Une pile en bas et une lampe en haut. À droite, un espace coupe le fil.', `
  <rect x="32" y="12" width="206" height="96" rx="8" fill="#eaf4fb"/>
  <g stroke="#203247" stroke-width="4" fill="none" stroke-linecap="round">
    <path d="M119 28H64v63h52m35-63h55v25m0 14v24h-52"/>
    <circle cx="135" cy="28" r="15"/><path d="m125 18 20 20m0-20-20 20"/>
  </g>
  <rect x="116" y="80" width="38" height="22" rx="4" fill="#29724e"/>
  <g fill="#203247"><circle cx="206" cy="53" r="4"/><circle cx="206" cy="67" r="4"/></g>
`);

const fonctions = quiz('ce1-q-objets-usages', 'À quoi ça sert ?', 'settings', 'Fonctions et matériaux des objets', [
  ['Deux taille-crayons ont le même trou. Lequel taillera un crayon ?', ['Celui qui a encore sa lame', 'Celui dont on a retiré la lame', 'Les deux, car les trous sont de la même taille'], 'Le trou place le crayon. La lame enlève du bois et de la mine pour refaire la pointe.'],
  ['Le zéro de la règle est effacé. Comment s’en servir pour comparer deux rubans ?', ['Placer le début des deux rubans sur le même trait et comparer leurs deux bouts', 'Poser les rubans à des endroits différents et regarder seulement leurs bouts', 'Regarder le nombre de traits dessinés sur les rubans'], 'En commençant au même trait, on voit lequel des deux arrive le plus loin.'],
  ['Deux toiles ont la même forme pour faire un parapluie. Quel essai aide à choisir celle qui protège de la pluie ?', ['Verser autant d’eau sur chaque toile et regarder laquelle reste sèche dessous', 'Mettre les toiles côte à côte et choisir la plus claire', 'Verser plus d’eau sur une toile et comparer les gouttes'], 'Une toile qui reste sèche dessous ne laisse pas passer l’eau pendant l’essai.'],
  ['Deux lames de ciseaux ne bougent plus l’une par rapport à l’autre. Quelle partie vérifier ?', ['L’attache qui permet aux lames de pivoter', 'La pointe des lames', 'La couleur des anneaux'], 'L’attache est l’axe autour duquel les lames tournent quand on serre les poignées.'],
  ['Tu veux détacher tes feuilles après la lecture, sans les percer. Quel objet choisir ?', ['Un trombone', 'Une agrafeuse', 'Une perforatrice avec une ficelle'], 'Le trombone serre les feuilles sans les trouer. On peut le retirer facilement.'],
  ['Une roue de valise ne tourne plus. Quel effet peux-tu remarquer en tirant la valise ?', ['Elle roule moins facilement quand la roue bloquée touche le sol', 'Elle roule mieux parce qu’une roue ne tourne plus', 'Elle roule pareil même si toutes les roues se bloquent'], 'Une roue bloquée glisse et frotte au lieu de rouler.'],
  ['La loupe ne montre qu’une partie de la feuille. À quoi la garder pour cette observation ?', ['À comparer la forme de deux petites nervures', 'À voir toute la silhouette d’un seul coup', 'À mesurer la masse de la feuille'], 'La loupe grossit les détails d’une petite zone. Pour voir la silhouette entière, regarde la feuille sans loupe.'],
  ['La fenêtre doit laisser entrer de la lumière et permettre de voir le jardin nettement. Quel matériau convient le mieux ?', ['Une vitre transparente', 'Un verre dépoli qui laisse passer la lumière', 'Une plaque de bois'], 'On voit à travers une vitre transparente. Le verre dépoli laisse entrer la lumière sans montrer une image nette.'],
  ['Tu veux rincer des fruits puis laisser l’eau s’écouler sans faire tomber les fruits. Quel récipient choisir ?', ['Une passoire dont les trous sont plus petits que les fruits', 'Un bol sans trou', 'Une grille dont les trous sont plus grands que les fruits'], 'Les trous laissent passer l’eau et retiennent les fruits parce qu’ils sont plus petits qu’eux.'],
  ['L’éponge est gorgée d’eau et n’absorbe presque plus. Comment la rendre de nouveau utile ?', ['La presser dans l’évier avant de la réutiliser', 'La tremper dans davantage d’eau', 'La poser telle quelle sur la flaque'], 'En pressant l’éponge, on chasse l’eau de ses petits trous. Ils peuvent accueillir de nouveau de l’eau.'],
  ['Une poignée du sac est déchirée. Quelle réparation rend au sac son usage pour le porter ?', ['Fixer solidement les deux bouts d’une nouvelle poignée', 'Recoudre seulement la poche du sac', 'Installer une poignée accrochée par un seul bout'], 'Une poignée doit tenir aux deux bouts quand on soulève le sac.'],
  ['Tu compares deux pommes sur une balance à plateaux. Le plateau de la pomme rouge descend. Que lis-tu ?', ['La pomme rouge est plus lourde', 'La pomme rouge est plus légère', 'Les pommes pèsent autant'], 'Le plateau le plus chargé descend. Des plateaux à la même hauteur indiqueraient des masses égales.'],
  ['Le curseur monte, mais les deux côtés du manteau restent séparés. Quelle partie vérifier ?', ['Les dents qui doivent s’accrocher', 'Les boutons du poignet', 'La doublure au bas du manteau'], 'En remontant, le curseur fait s’emboîter les dents. Des dents manquantes ou mal placées peuvent empêcher la fermeture.'],
  ['Une cuillère pour remuer une soupe chaude a un manche en bois. Quel avantage a le bois ici ?', ['Il transmet moins vite la chaleur vers la main que le métal', 'Il rend la soupe moins chaude', 'Il fait chauffer la main plus vite que le métal'], 'Le bois transmet moins vite la chaleur que le métal. Le manche sert à garder la main loin de la soupe.'],
  ['En plein jour, tu veux prévenir par un bruit une personne qui ne te regarde pas. Quelle partie du vélo sert à cela ?', ['La sonnette', 'Le feu avant', 'Le réflecteur arrière'], 'La sonnette fait un bruit. Les feux et réflecteurs servent à être vu.'],
]);

const electricite = quiz('ce1-q-objets-circuit', 'Allume la lampe !', 'bolt', 'Le circuit électrique et la sécurité', [
  ['Dans une lampe de poche à pile, quelle pièce fournit de l’énergie ?', ['La pile', 'L’ampoule', 'L’interrupteur'], 'La pile fournit l’énergie. L’ampoule éclaire et l’interrupteur commande le circuit.'],
  ['Un des deux fils du montage est trop court pour atteindre sa borne. Quel changement garde le même circuit ?', ['Mettre un fil plus long entre les mêmes points', 'Attacher les deux fils à la borne la plus proche', 'Mettre le fil sur la table à côté de la borne'], 'Les fils assurent le contact entre les points du circuit. La longueur n’a pas besoin d’être la même.'],
  ['Suis le trajet depuis la pile vers la lampe des deux côtés. À quel endroit faut-il compléter la boucle ?', ['Entre les deux points à droite', 'Dans la pile en bas', 'Au centre de la lampe'], 'Le trait s’arrête aux deux points à droite. Si ces points sont reliés, la boucle peut se fermer.', circuit],
  ['Une pile et une lampe fonctionnent. On branche un fil entre leurs deux supports, puis le deuxième fil en sens inverse. Pourquoi faut-il ces deux liens ?', ['Pour former une boucle complète en passant par la lampe', 'Pour éclairer même si une borne n’est pas branchée', 'Pour qu’une seule borne fournisse tout le courant'], 'On doit pouvoir suivre un chemin continu entre les deux bornes de la pile, en passant par la lampe.'],
  ['La lampe est reliée à la pile et l’interrupteur est ouvert. Qu’a changé l’interrupteur dans le montage ?', ['Il a séparé deux contacts de la boucle', 'Il a rapproché deux contacts de la boucle', 'Il a remplacé une des bornes de la pile'], 'Ouvert, l’interrupteur sépare ses contacts : la boucle est coupée.'],
  ['Dans un montage correct, on ferme l’interrupteur. Quel trajet devient possible ?', ['Un tour complet qui passe par la pile et la lampe', 'Un aller jusqu’à la lampe sans retour vers la pile', 'Un tour qui s’arrête à l’interrupteur fermé'], 'Les contacts de l’interrupteur se touchent. La boucle est complète et la lampe s’allume.'],
  ['La lampe s’éteint juste quand un fil se détache. Quel essai vérifie que le fil était la cause ?', ['Rebrancher le fil au même endroit et garder la même pile', 'Changer la pile et laisser le fil détaché', 'Changer la lampe et la pile en rebranchant le fil'], 'On rétablit seulement le contact perdu. Si la lampe se rallume, le fil détaché expliquait la panne.'],
  ['À quelles parties de la pile relier la lampe dans un montage scolaire ?', ['Aux deux bornes différentes', 'Deux fois à la même borne', 'Seulement à l’étiquette'], 'La boucle passe par une borne de la pile et revient à l’autre borne.'],
  ['Deux montages fermés sont identiques, sauf leur pile. Une pile est neuve, l’autre déchargée. Lequel s’allume ?', ['Celui avec la pile neuve', 'Celui avec la pile déchargée', 'Les deux, car les circuits sont fermés'], 'Dans ce montage, la pile déchargée n’alimente plus la lampe.'],
  ['La petite lampe du kit de classe ne s’allume pas. Quel matériel peut-on essayer avec l’adulte ?', ['Une autre pile adaptée au kit', 'Une pile prise au hasard', 'Une prise du mur à la place de la pile'], 'En classe, on garde le matériel prévu pour le montage. Une prise du mur ne remplace jamais une pile.'],
  ['Un câble branché ne marche plus et sa gaine est coupée. Que faire avant tout ?', ['Ne pas y toucher et avertir un adulte', 'Essayer de remettre la gaine en place', 'Continuer à l’utiliser s’il marche encore par moments'], 'La gaine protège les parties électriques. Quand elle est abîmée, ne touche pas au câble et préviens un adulte.'],
  ['Le trombone a servi à une expérience avec une petite pile. La même expérience peut-elle se faire près des trous d’une prise ?', ['Non, on ne met aucun objet dans une prise', 'Oui, si l’interrupteur de la pièce est éteint', 'Oui, si on prend un trombone plus petit'], 'Une prise murale est dangereuse. On ne la teste jamais avec les objets de classe.'],
  ['Tu veux allumer et éteindre la même lampe sans détacher les fils. Quelle pièce ajouter ?', ['Un interrupteur qui coupe ou rétablit le contact', 'Une deuxième pile toujours branchée', 'Un fil toujours attaché aux mêmes points'], 'L’interrupteur ouvre ou ferme la boucle sans avoir à refaire les branchements.'],
  ['La boucle est fermée et la pile est neuve. La lampe brille avec une autre ampoule mais pas avec la première. Quelle pièce semble en panne ?', ['La première ampoule', 'La pile', 'L’interrupteur'], 'La pile et le montage restent les mêmes. Seule l’ampoule a changé.'],
  ['Les deux fils touchent le métal de la lampe, mais l’un ne fait qu’effleurer sa borne. Que constater si le contact est mauvais ?', ['La lampe peut s’éteindre ou clignoter quand le contact se coupe', 'Elle doit rester allumée tant que les fils se voient', 'Elle doit briller davantage à chaque coupure'], 'Le courant ne passe que lorsque les contacts ferment la boucle. Une coupure, même brève, peut éteindre la lampe.'],
]);

const numerique = quiz('ce1-q-objets-numerique', 'Utiliser un ordinateur', 'file', 'Premiers gestes numériques', [
  ['Tu veux afficher ton dessin en plus grand sans l’imprimer ni changer le fichier. Quelle commande chercher ?', ['Le zoom d’affichage', 'La commande pour imprimer', 'La commande pour renommer le dessin'], 'Le zoom d’affichage agrandit ce que tu vois à l’écran sans modifier le dessin.'],
  ['Tu viens de taper une lettre de trop et le curseur est juste après. Quelle touche retire cette lettre ?', ['Retour arrière', 'Entrée', 'Espace'], 'Retour arrière efface le caractère placé juste avant le curseur.'],
  ['Le pointeur est sur l’icône du crayon dans le logiciel de dessin. Que faire pour choisir ce nouvel outil ?', ['Cliquer sur l’icône', 'Laisser seulement le pointeur dessus', 'Cliquer dans la zone de dessin'], 'Placer le pointeur désigne l’outil. Le clic sur l’icône le sélectionne.'],
  ['On lit « lechat ». Où placer le curseur avant d’ajouter Espace ?', ['Entre « le » et « chat »', 'Juste avant le mot « lechat »', 'Juste après le mot « lechat »'], 'L’espace apparaît exactement là où se trouve le curseur.'],
  ['Le texte a deux espaces entre « le » et « chat ». Le curseur est juste après le deuxième espace. Que faire ?', ['Appuyer une fois sur Retour arrière', 'Appuyer deux fois sur Retour arrière', 'Appuyer de nouveau sur Espace'], 'Retour arrière efface un caractère à gauche. Un seul appui enlève l’espace de trop.'],
  ['On veut commencer une nouvelle ligne dans un texte. Quelle touche utiliser ?', ['Entrée', 'Espace', 'Échap'], 'Dans un texte, Entrée permet d’aller à la ligne.'],
  ['Le document a trois pages, mais tu veux la page deux sur papier. Que choisir avant d’imprimer ?', ['La page deux seule', 'Toutes les pages', 'Deux copies du document'], 'Le numéro de page indique laquelle imprimer. Le nombre de copies indique combien de fois l’imprimer.'],
  ['Tu viens de tracer une ligne de travers et n’as rien fait après. Quel outil retire seulement le dernier tracé ?', ['Annuler', 'Effacer tout le dessin', 'Changer de couleur'], 'Annuler revient au dessin tel qu’il était juste avant la dernière action.'],
  ['Ton dessin était déjà enregistré. Tu viens d’ajouter un arbre. Que faire pour le retrouver avec l’arbre demain ?', ['Enregistrer de nouveau avant de fermer', 'Fermer aussitôt sans enregistrer', 'Rouvrir l’ancienne version sans enregistrer'], 'La version déjà enregistrée ne contient pas forcément l’arbre. Enregistre les modifications.'],
  ['Les photos de la sortie sont dans le dossier « Classe ». Comment les ranger avec le texte sans déplacer les autres fichiers ?', ['Créer un dossier « Sortie » et y mettre les photos et le texte', 'Renommer tout le dossier « Classe » en « Sortie »', 'Donner le nom « Sortie » à une seule photo'], 'Un dossier peut regrouper plusieurs fichiers liés au même sujet. Les autres restent à leur place.'],
  ['Tu as deux textes de sortie, un sur le parc et un sur la médiathèque. Quels noms aident à les retrouver ?', ['Sortie au parc et Sortie à la médiathèque', 'Sortie finale et Sortie copie', 'Texte un et Texte deux'], 'Les noms indiquent le lieu de chaque sortie. On peut choisir le bon texte sans tout ouvrir.'],
  ['Ton casque est branché, mais le son sort encore des haut-parleurs. Que vérifier avec l’adulte ?', ['Que le casque est choisi pour la sortie du son', 'Que le micro est assez fort', 'Que l’écran est assez lumineux'], 'La sortie du son doit être dirigée vers le casque. Le micro sert à capter le son.'],
  ['Un message inconnu s’affiche et te demande ton prénom. Que faire ?', ['Appeler un adulte de confiance', 'Écrire ton prénom tout de suite', 'Donner le nom d’un camarade'], 'Demande de l’aide avant de donner des informations sur quelqu’un.'],
  ['Avant de partager la photo d’un camarade, que faire ?', ['Demander l’autorisation avec un adulte', 'L’envoyer sans lui dire', 'L’envoyer si le fichier est petit'], 'Il faut respecter la personne et vérifier que le partage est autorisé.'],
  ['Sur une tablette, l’icône que tu cherches est hors de la partie visible d’une liste. Quel geste permet de la retrouver ?', ['Faire glisser la liste du doigt', 'Toucher une autre icône', 'Presser la même zone deux fois'], 'Faire glisser fait défiler la liste. Une fois la bonne icône visible, tu peux la toucher pour l’ouvrir.'],
]);

const tools = [
  ['📏 Règle graduée', 'Trouver la largeur d’une feuille', 'Aligne le zéro sur un bord, puis lis le nombre au bord opposé.',
    'Tu veux vérifier que l’ouverture de l’enveloppe est assez large pour le petit côté de ta feuille. Quelles mesures comparer ?', ['La largeur de la feuille et celle de l’ouverture', 'La largeur de la feuille et le poids de l’enveloppe', 'Le poids de la feuille et la largeur de l’enveloppe'],
    'Les deux largeurs sont des longueurs. Mesure-les avec la règle, puis compare les nombres dans la même unité.'],
  ['✂️ Ciseaux', 'Suivre un trait courbe sur du papier', 'Tu peux tourner le papier tout en refermant les deux lames par petits coups.',
    'Tu dois découper un rond proprement. Comment suivre le trait ?', ['Faire tourner la feuille et fermer les ciseaux par petits coups', 'Plier la feuille en deux et couper le long du pli', 'Avancer les ciseaux fermés sur le trait']],
  ['☂️ Parapluie', 'Faire s’écouler la pluie sur les côtés', 'La toile tendue arrête les gouttes et les guide vers les bords.',
    'La toile est bien tendue, mais de l’eau goutte au milieu sur ta main. Quelle partie vérifier ?', ['La toile au-dessus de ta main', 'Le manche, sous ta main', 'Le bouton qui maintient le parapluie fermé'],
    'Une toile en bon état guide la pluie vers les bords. Une petite déchirure laisse passer l’eau au-dessous.'],
  ['💡 Lampe', 'Éclairer une page dans la pénombre', 'Quand la lumière atteint la page, les mots deviennent plus faciles à voir.',
    'Tu vois bien la table, mais ta main fait de l’ombre sur les mots. Que déplacer ?', ['La lampe, pour que la main ne bloque plus la lumière', 'La chaise, en gardant la lampe et la main au même endroit', 'Le câble, sans déplacer la lampe'],
    'En changeant la place de la lampe, on peut éclairer la page sans que la main se trouve sur le trajet de la lumière.'],
  ['🧽 Éponge', 'Retirer les gouttes restées sur une table', 'L’eau entre dans les petits trous de l’éponge.',
    'Pour comparer ce qu’absorbent deux éponges sèches, que dois-tu garder pareil au départ ?', ['La quantité d’eau à retirer', 'La couleur des éponges', 'Leur nom sur les étiquettes'],
    'Avec la même quantité d’eau au départ, on peut comparer combien il en reste après avoir utilisé chaque éponge.'],
  ['🔍 Loupe', 'Observer les nervures fines d’une feuille', 'La loupe fait paraître les détails plus grands.',
    'Les nervures grossies sont floues. Quel essai aide à les rendre nettes ?', ['Rapprocher ou éloigner un peu la loupe', 'Retourner la feuille, sans ajuster la loupe', 'Mettre une deuxième feuille sous la première'],
    'La distance entre la loupe et la feuille change la netteté. Ajuste-la jusqu’à distinguer les contours.'],
  ['⚖️ Balance', 'Trouver laquelle de deux pommes pèse le plus', 'Un plateau qui s’abaisse indique ce qui pèse le plus lourd.',
    'Les deux plateaux sont à la même hauteur, une pomme de chaque côté. Que lis-tu ?', ['Les deux pommes pèsent autant', 'La plus grosse pèse forcément plus', 'La plus rouge pèse forcément plus'],
    'La balance est en équilibre : les pommes ont la même masse, même si elles n’ont pas la même taille ou la même couleur.'],
  ['⏳ Sablier', 'Donner le même temps à deux joueurs', 'On retourne le sablier plein en haut pour relancer la même durée.',
    'Comment rendre la durée du deuxième tour égale à celle du premier ?', ['Attendre la fin du sable, puis retourner le même sablier', 'Retourner le sablier avant la fin du premier tour', 'Prendre un sablier qui se vide plus vite pour le deuxième tour']],
  ['⌨️ Clavier', 'Écrire un titre sous un dessin à l’écran', 'Les caractères saisis s’ajoutent là où le curseur clignote.',
    'Le curseur clignote au milieu du premier mot. Que faire pour écrire à la fin du titre ?', ['Placer le curseur après le dernier mot, puis taper', 'Taper directement sans déplacer le curseur', 'Placer le curseur au début du titre et taper']],
  ['🖨️ Imprimante', 'Obtenir une copie papier d’un dessin', 'L’imprimante reporte le dessin numérique sur du papier.',
    'Tu veux donner des dessins papier à deux personnes. Comment t’y prendre ?', ['Imprimer deux copies du même dessin', 'Imprimer une copie et augmenter le zoom à l’écran', 'Enregistrer deux dessins sans imprimer']],
  ['🎧 Casque', 'Réserver le son à la personne qui écoute', 'Les écouteurs envoient le son près de tes oreilles.',
    'Le son dans ton casque est trop fort. Quel réglage faut-il baisser ?', ['Le volume de sortie', 'La luminosité de l’écran', 'Le niveau du micro'],
    'Le volume de sortie règle le son envoyé aux écouteurs. Le micro sert à enregistrer un son.'],
  ['🖱️ Souris', 'Pointer un bouton à l’écran et le choisir', 'Le mouvement déplace le pointeur ; le clic valide le choix.',
    'Le pointeur est entre deux boutons. Dans quel ordre utiliser la souris ?', ['Viser le bon bouton, puis cliquer', 'Cliquer, puis viser le bon bouton', 'Viser le bon bouton, puis bouger sans cliquer']],
  ['📎 Trombone', 'Pincer des feuilles sans les percer', 'On peut retirer le trombone pour séparer les feuilles sans les abîmer.',
    'Le trombone tient deux feuilles mais glisse sur un gros paquet. Que peux-tu essayer sans trouer les feuilles ?', ['Un trombone plus grand', 'Une agrafe qui traverse les feuilles', 'Une perforatrice et une ficelle']],
  ['🛞 Roue', 'Déplacer une charge sans la traîner', 'Quand la roue tourne, elle roule sur le sol au lieu de frotter comme un objet qu’on traîne.',
    'Un chariot a une roue qui frotte sur son cadre. Quel essai montre l’intérêt d’une roue qui tourne librement ?', ['Pousser le même chariot chargé avec la roue libre, puis quand elle frotte', 'Comparer deux chariots avec des charges différentes', 'Comparer la couleur de deux roues'],
    'Avec le même chariot et la même charge, seule la façon dont la roue tourne change. On peut comparer l’effort nécessaire.'],
  ['🌡️ Thermomètre', 'Comparer deux températures', 'On attend que l’indication se stabilise avant de lire la température.',
    'Tu utilises un seul thermomètre pour deux récipients. Quand lire le deuxième résultat ?', ['Quand l’indication s’est stabilisée dans la deuxième eau', 'Avant de plonger le thermomètre dans la deuxième eau', 'Dès le contact, même si le nombre change encore']],
].map(([a, b, explain, prompt, [answer, ...wrong], reviewExplain = explain]) => ({
  a, aText: a, b, bText: b, explain,
  review: mcq('Fonctions et matériaux des objets', prompt, answer, wrong, reviewExplain),
}));

export default chapitre('ce1-q-objets', 'Les objets autour de nous', 'Les objets', 'settings', [fonctions, electricite, numerique], [{
  id: 'ce1-q-objets-paires', title: 'Rassemble objet et usage', icon: 'settings',
  topic: 'Fonctions et matériaux des objets', engine: 'memory',
  params: { prompt: 'Associe chaque objet à son usage.', pairs: tools, perGame: 3 },
}]);
