import { chapitre, dessin, quiz } from './outils.js';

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
  ['Quel objet permet de tailler un crayon ?', ['Un taille-crayon', 'Une gomme', 'Une règle'], 'La lame du taille-crayon retire un peu de bois et de mine.'],
  ['Quel objet mesure la longueur d’un cahier ?', ['Une règle graduée', 'Une balance', 'Une montre'], 'Les graduations de la règle indiquent des longueurs.'],
  ['Pourquoi un parapluie a-t-il une toile qui ne laisse pas passer l’eau ?', ['Pour rester au sec', 'Pour peser la pluie', 'Pour faire couler l’eau sur la tête'], 'La toile arrête la pluie et l’eau s’écoule sur les côtés.'],
  ['Quel objet permet de découper une feuille ?', ['Des ciseaux', 'Une agrafeuse', 'Un compas'], 'Les deux lames des ciseaux coupent le papier.'],
  ['Quel objet sert à tenir plusieurs feuilles ensemble ?', ['Un trombone', 'Une craie', 'Une loupe'], 'Le trombone pince les feuilles sans les trouer.'],
  ['Que font les roues d’une valise ?', ['Elles aident à la faire rouler', 'Elles mesurent sa taille', 'Elles ferment le tissu'], 'Avec ses roues, la valise roule au lieu de frotter contre le sol.'],
  ['Avec quoi voir les détails d’une feuille de plante ?', ['Une loupe', 'Un sablier', 'Une pince à linge'], 'La loupe fait paraître plus grands les petits détails.'],
  ['Que choisit-on pour couvrir une fenêtre en laissant passer la lumière ?', ['Une vitre transparente', 'Une planche épaisse', 'Un tissu noir'], 'Une vitre transparente laisse passer la lumière et permet de voir dehors.'],
  ['Pour garder de l’eau, quel récipient choisir ?', ['Un bol sans trou', 'Une passoire', 'Un panier ajouré'], 'L’eau peut s’échapper par les trous de la passoire et du panier.'],
  ['Pourquoi une éponge est-elle utile pour essuyer de l’eau ?', ['Elle peut absorber l’eau', 'Elle est transparente', 'Elle repousse toute l’eau'], 'L’eau entre dans les petits trous de l’éponge.'],
  ['À quoi servent les poignées d’un sac ?', ['À le porter', 'À compter ses objets', 'À le rendre invisible'], 'Les poignées donnent une prise pour soulever le sac.'],
  ['Avec quel objet comparer le poids de deux pommes ?', ['Une balance', 'Un sablier', 'Un thermomètre'], 'La balance sert à mesurer ou à comparer ce que pèsent les objets.'],
  ['Que permet une fermeture à glissière sur un manteau ?', ['L’ouvrir et le fermer', 'L’allonger', 'Changer sa couleur'], 'La glissière accroche ou sépare les petites dents.'],
  ['À quoi sert le manche d’une cuillère ?', ['À la tenir', 'À creuser le bol', 'À peser la soupe'], 'Le manche est la partie que tu prends dans la main.'],
  ['Avec quel objet peut-on signaler sa présence à vélo ?', ['Une sonnette', 'Une selle', 'Une pédale'], 'La sonnette fait un bruit qui peut prévenir les autres.'],
]);

const electricite = quiz('ce1-q-objets-circuit', 'Allume la lampe !', 'bolt', 'Le circuit électrique et la sécurité', [
  ['Qu’est-ce qui donne de l’énergie à une lampe de poche ?', ['Une pile', 'Une règle', 'Un morceau de papier'], 'La pile peut fournir l’énergie pour allumer la lampe.'],
  ['À quoi servent les fils dans un circuit simple ?', ['À relier les éléments', 'À fabriquer des piles', 'À colorier la lumière'], 'Les fils permettent de relier la pile et la lampe.'],
  ['Le fil est coupé à droite. La lampe peut-elle s’allumer ?', ['Non, le circuit est ouvert', 'Oui, dès que le fil est long', 'Oui, même sans boucle'], 'Le courant ne peut pas circuler : la boucle est interrompue.', circuit],
  ['Pile et lampe fonctionnent. Dans quel circuit la lampe s’allume-t-elle ?', ['Dans un circuit fermé', 'Dans un circuit coupé', 'Dans un circuit sans pile'], 'La pile et la lampe doivent être reliées par une boucle complète.'],
  ['Que fait un interrupteur ouvert dans un circuit ?', ['Il coupe le passage du courant', 'Il change la couleur des fils', 'Il mesure la lampe'], 'Ouvrir l’interrupteur coupe la boucle : la lampe s’éteint.'],
  ['Que se passe-t-il quand on ferme l’interrupteur d’un circuit bien monté ?', ['La lampe s’allume', 'La pile disparaît', 'Le fil se coupe'], 'En fermant l’interrupteur, on complète la boucle.'],
  ['Un fil se détache dans un montage allumé. Que fait la lampe ?', ['Elle s’éteint', 'Elle éclaire plus fort', 'Elle reste allumée sans fil'], 'Le fil détaché ouvre le circuit.'],
  ['À quelles parties de la pile relier la lampe dans un montage scolaire ?', ['Aux deux bornes différentes', 'Deux fois à la même borne', 'Seulement à l’étiquette'], 'La boucle passe par une borne de la pile et revient à l’autre borne.'],
  ['Deux montages fermés sont identiques, sauf leur pile. Une pile est neuve, l’autre déchargée. Lequel s’allume ?', ['Celui avec la pile neuve', 'Celui avec la pile déchargée', 'Les deux, car les circuits sont fermés'], 'Dans ce montage, la pile déchargée n’alimente plus la lampe.'],
  ['Que peut-on utiliser à l’école pour un circuit simple ?', ['Une petite pile prévue pour le montage', 'Une prise murale', 'Un câble de lampe abîmé'], 'Avec l’adulte, on utilise le matériel à piles prévu pour la classe.'],
  ['Tu vois un câble électrique abîmé. Que fais-tu ?', ['Tu préviens un adulte', 'Tu touches les fils', 'Tu le mouilles'], 'Laisse le câble en place et préviens un adulte.'],
  ['Que peux-tu mettre dans une prise murale pour jouer ?', ['Rien', 'Un trombone', 'Du papier'], 'Une prise murale peut être dangereuse. On n’y met pas d’objet.'],
  ['Quel objet ouvre ou ferme le circuit quand tu appuies dessus ?', ['Un interrupteur', 'Un fil seul', 'Une vitre'], 'L’interrupteur commande le passage du courant.'],
  ['Dans un montage fermé qui fonctionne, on retire la pile. Que voit-on ?', ['La lampe s’éteint', 'La lampe reste allumée', 'Les fils deviennent des piles'], 'Sans pile, ce montage n’a plus de source d’énergie.'],
  ['La lampe d’un montage ne brille pas. Que peux-tu vérifier avec l’adulte ?', ['Que les fils forment une boucle', 'Que les fils ont la même couleur', 'Que l’ampoule est au-dessus de la pile'], 'Un fil mal relié peut laisser le circuit ouvert.'],
]);

const numerique = quiz('ce1-q-objets-numerique', 'Utiliser un ordinateur', 'file', 'Premiers gestes numériques', [
  ['Sur un ordinateur, où voit-on les images ?', ['Sur l’écran', 'Sous la souris', 'Sur le câble'], 'L’écran affiche du texte et des images.'],
  ['Quel outil sert à taper des lettres ?', ['Le clavier', 'Le haut-parleur', 'La souris'], 'Les touches du clavier permettent d’écrire.'],
  ['Quel objet permet de déplacer la flèche à l’écran ?', ['La souris', 'L’imprimante', 'Le casque'], 'En bougeant la souris, tu peux déplacer le pointeur.'],
  ['Que fait la touche espace dans un texte ?', ['Elle sépare deux mots', 'Elle met une majuscule', 'Elle efface un mot'], 'La touche espace ajoute un blanc entre les mots.'],
  ['Tu as oublié un espace entre « le » et « chat ». Que faire ?', ['Placer le curseur entre les mots et presser Espace', 'Appuyer sur Espace tout au début', 'Éteindre l’écran'], 'Le curseur indique l’endroit où l’espace sera ajouté.'],
  ['On veut commencer une nouvelle ligne dans un texte. Quelle touche utiliser ?', ['Entrée', 'Espace', 'Échap'], 'Dans un texte, Entrée permet d’aller à la ligne.'],
  ['Quel outil permet de voir le texte sur du papier ?', ['Une imprimante', 'Un clavier', 'Un casque'], 'Une imprimante reproduit un texte ou une image sur le papier.'],
  ['À quoi sert un logiciel de dessin ?', ['À dessiner à l’écran', 'À tailler un crayon', 'À coller une feuille'], 'Un logiciel de dessin propose des outils comme un crayon ou des couleurs.'],
  ['Tu veux retrouver ton dessin demain. Que faire avant de fermer ?', ['L’enregistrer', 'Couper le son', 'Déplacer la souris'], 'Enregistrer permet de garder ton travail dans un fichier.'],
  ['Où peut-on ranger plusieurs fichiers ?', ['Dans un dossier', 'Dans la touche Entrée', 'Derrière le pointeur'], 'Un dossier permet de regrouper des fichiers.'],
  ['Quel nom aide à retrouver un texte sur la sortie au parc ?', ['Sortie au parc', 'Fichier sans titre', 'Brouillon mystère'], 'Un nom qui décrit le contenu aide à retrouver le bon fichier.'],
  ['Quel objet sert à écouter un son sans gêner la classe ?', ['Un casque', 'Une souris', 'Une webcam'], 'Le casque envoie le son directement à tes oreilles.'],
  ['Un message inconnu s’affiche et te demande ton prénom. Que faire ?', ['Appeler un adulte de confiance', 'Écrire ton prénom tout de suite', 'Donner le nom d’un camarade'], 'Demande de l’aide avant de donner des informations sur quelqu’un.'],
  ['Avant de partager la photo d’un camarade, que faire ?', ['Demander l’autorisation avec un adulte', 'L’envoyer sans lui dire', 'L’envoyer si le fichier est petit'], 'Il faut respecter la personne et vérifier que le partage est autorisé.'],
  ['Sur une tablette, comment ouvrir une activité ?', ['Toucher son icône', 'Souffler sur l’écran', 'Cacher l’écran'], 'L’écran tactile réagit quand tu touches une icône.'],
]);

const tools = [
  ['📏 Règle', 'Mesurer une longueur'], ['✂️ Ciseaux', 'Découper le papier'],
  ['☂️ Parapluie', 'Rester au sec'], ['💡 Lampe', 'Éclairer'],
  ['🧽 Éponge', 'Absorber de l’eau'], ['🔍 Loupe', 'Grossir les détails'],
  ['⚖️ Balance', 'Peser des fruits'], ['⏳ Sablier', 'Mesurer une durée'],
  ['⌨️ Clavier', 'Taper un texte'], ['🖨️ Imprimante', 'Imprimer un dessin'],
  ['🎧 Casque', 'Écouter sans gêner'], ['🖱️ Souris', 'Déplacer la flèche à l’écran'],
  ['📎 Trombone', 'Tenir des feuilles ensemble'], ['🛞 Roue', 'Rouler'],
  ['🌡️ Thermomètre', 'Mesurer la température'],
].map(([a, b]) => ({ a, b, explain: `Objet : ${a}. Usage : ${b.toLowerCase()}.` }));

export default chapitre('ce1-q-objets', 'Les objets autour de nous', 'Les objets', 'settings', [fonctions, electricite, numerique], [{
  id: 'ce1-q-objets-paires', title: 'Rassemble objet et usage', icon: 'settings',
  topic: 'Fonctions et matériaux des objets', engine: 'memory',
  params: { prompt: 'Associe chaque objet à son usage.', pairs: tools, perGame: 3 },
}]);
