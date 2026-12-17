import { chapter, lesson, question } from './format.js';

const families = [
  ['jardin', 'jardinier', 'Le jardinier travaille dans un jardin. On retrouve « jardin » dans les deux mots.', 'jarre', 'potager'],
  ['dent', 'dentiste', 'Le dentiste soigne les dents. Les deux mots commencent par « dent ».', 'dedans', 'bouche'],
  ['lait', 'laiterie', 'À la laiterie, on travaille le lait. On retrouve « lait » dans le mot « laiterie ».', 'laiton', 'yaourt'],
  ['plume', 'plumage', 'Les deux mots commencent par « plum ». Le plumage est l’ensemble des plumes d’un oiseau.', 'pluie', 'aile'],
  ['mont', 'montagne', 'Les deux mots partagent « mont » et désignent des reliefs élevés.', 'montre', 'colline'],
  ['fleuri', 'fleuriste', 'Les deux mots contiennent « fleur » : un lieu fleuri a des fleurs, la fleuriste en vend.', 'fleuve', 'rose'],
  ['chant', 'chanteur', 'On retrouve « chant » dans « chanteur » : un chanteur interprète des chants.', 'chantier', 'musicien'],
  ['école', 'écolier', 'Les deux mots partagent « écol ». Un écolier est un enfant qui va à l’école.', 'écorce', 'cahier'],
  ['cuisine', 'cuisinier', 'Les deux mots partagent « cuisin ». Le cuisinier prépare des repas dans une cuisine.', 'cuisse', 'recette'],
  ['colle', 'collage', 'Les deux mots commencent par « coll ». On fait un collage en assemblant des choses avec de la colle.', 'collier', 'papier'],
  ['vent', 'venteux', 'On retrouve « vent » dans « venteux ». Par temps venteux, beaucoup de vent souffle.', 'vente', 'tempête'],
  ['nage', 'nageur', 'On retrouve « nage » dans « nageur » : un nageur est une personne qui nage.', 'nappe', 'bassin'],
  ['bouton', 'déboutonner', 'On retrouve « bouton » au milieu de « déboutonner ». Déboutonner un manteau, c’est défaire ses boutons.', 'boutique', 'manteau'],
  ['chaussure', 'déchausser', 'Les deux mots contiennent « chauss ». Se déchausser, c’est enlever ses chaussures.', 'chauffer', 'soulier'],
  ['neige', 'neigeux', 'On retrouve « neige » dans « neigeux ». Un temps neigeux, c’est un temps où il neige.', 'nageoire', 'verglas'],
].map(([a, b, explain, byLetters, byMeaning]) => ({
  a, b, aText: a, bText: b, explain,
  review: question(`Quel mot est de la même famille que « ${a} » ?`, b, [byLetters, byMeaning], explain),
}));

const neighbours = [
  ['Le bébé est <b>joyeux</b>.', 'content', 'triste', 'fatigué', 'Content et joyeux expriment tous les deux de la joie.'],
  ['Le chien est <b>rapide</b>.', 'vite', 'longtemps', 'loin', '« Rapide » dit à quelle vitesse il court. « Loin » indique une distance et « longtemps » une durée.', 'Il court …'],
  ['Cette histoire est <b>drôle</b>.', 'amusante', 'ennuyeuse', 'longue', 'Drôle et amusante veulent dire ici que l’histoire fait rire.'],
  ['Je vais <b>terminer</b> mon dessin.', 'finir', 'commencer', 'regarder', 'Finir le dessin, c’est faire ce qu’il reste pour qu’il soit terminé.'],
  ['Ce sac est <b>énorme</b>.', 'très grand', 'très petit', 'très léger', 'Énorme indique une très grande taille.'],
  ['Le chat est <b>tranquille</b>.', 'calme', 'agité', 'curieux', 'On peut dire « un chat calme » s’il reste tranquille.'],
  ['Lina a trouvé la bonne <b>réponse</b> à la devinette.', 'solution', 'question', 'piste', 'Une piste aide à chercher ; la solution est la réponse finalement trouvée.'],
  ['Le chat approche. La souris va <b>se cacher</b> derrière une pierre.', 'se mettre hors de vue', 'regarder de plus près', 'rester immobile', 'Se cacher, c’est faire en sorte que l’on ne te voie pas. Rester immobile ne suffit pas toujours.'],
  ['Le livre est <b>abîmé</b>.', 'en mauvais état', 'tout neuf', 'bien rangé', 'Un livre abîmé est en mauvais état, par exemple si des pages sont déchirées.'],
  ['Omar est <b>surpris</b>.', 'étonné', 'affamé', 'pressé', 'Surpris et étonné disent qu’Omar ne s’y attendait pas.'],
  ['Le chiot est <b>minuscule</b>.', 'tout petit', 'très grand', 'tout noir', 'Minuscule décrit sa taille : il est tout petit.'],
  ['Elle a <b>choisi</b> son livre.', 'pris celui qu’elle voulait', 'rendu celui qu’elle avait', 'perdu celui qu’elle lisait', 'Choisir, c’est décider lequel on veut.'],
  ['Le jeu va <b>débuter</b> dès que tous les élèves seront là.', 'commencer', 'reprendre', 'continuer', 'Débuter, c’est commencer. Reprendre ou continuer suppose que le jeu a déjà commencé.'],
  ['Le bruit est <b>faible</b>.', 'peu fort', 'très court', 'très aigu', 'Faible dit qu’on entend peu le bruit. Il peut durer longtemps ou être aigu quand même.'],
  ['Léo a <b>peur</b>.', 'est effrayé', 'est rassuré', 'est fier', 'Être effrayé, c’est avoir peur.', 'Léo …'],
].map(([text, right, first, second, explain, frame]) =>
  question(`« ${text} »<br>${frame ? `Complète sans changer le sens : « ${frame} »` : 'Quel mot ou groupe de mots garde le sens du mot en gras ?'}`,
    right, [first, second], explain));

const opposites = [
  ['Le panier était vide. Il est maintenant …', 'plein', 'léger', 'grand', '« Vide » et « plein » parlent du contenu. « Léger » parle du poids, « grand » de la taille.'],
  ['Il faisait froid hier. Aujourd’hui, il fait …', 'chaud', 'humide', 'du vent', 'Chaud s’oppose à froid : les deux mots parlent de température.'],
  ['La porte était fermée. Elle est maintenant …', 'ouverte', 'entrebâillée', 'déverrouillée', '« Ouverte » est le contraire de « fermée ». « Entrebâillée » signifie seulement un peu ouverte. Une porte déverrouillée peut rester fermée.'],
  ['Le sentier était large. Ici, il devient …', 'étroit', 'court', 'raide', 'Un sentier étroit n’est pas large. Il peut être long ou plat quand même.'],
  ['Ce bouillon était clair : on voyait à travers. Après avoir mixé les légumes, il est …', 'trouble', 'foncé', 'épais', '« Trouble » s’oppose ici à « clair » : on y voit mal à travers. La couleur et l’épaisseur sont d’autres propriétés.'],
  ['Le linge était mouillé. Au soleil, il devient …', 'sec', 'chaud', 'humide', '« Humide » veut dire qu’il reste un peu d’eau. Le contraire de « mouillé » est « sec ».'],
  ['Le chien était loin. Il est maintenant tout …', 'près', 'devant', 'derrière', '« Près » est le contraire de « loin » : cela dit la distance. « Devant » et « derrière » disent de quel côté.'],
  ['J’avais un crayon neuf. Il est maintenant …', 'usé', 'pointu', 'taillé', '« Neuf » veut dire « qui n’a pas encore servi ». Un crayon usé a déjà beaucoup servi.'],
  ['Les élèves étaient assis. Ils sont maintenant …', 'debout', 'immobiles', 'accroupis', '« Debout » s’oppose à « assis ». Accroupis, les élèves plient les jambes ; immobiles, ils peuvent être assis ou debout.'],
  ['La lampe était allumée. Elle est maintenant …', 'éteinte', 'déplacée', 'plus faible', 'Une lampe éteinte ne donne plus du tout de lumière. Si elle est plus faible, elle éclaire encore.'],
  ['Léo était triste. Son cadeau le rend …', 'joyeux', 'surpris', 'curieux', 'Joyeux et triste décrivent des émotions opposées. On peut être surpris par une bonne ou une mauvaise nouvelle.'],
  ['Le sac était lourd. Une fois vidé, il paraît …', 'léger', 'moins grand', 'souple', '« Lourd » et « léger » disent combien le sac pèse.'],
  ['Le ballon montait. Il se met maintenant à …', 'descendre', 's’arrêter', 'avancer', 'Monter, c’est aller vers le haut ; descendre, vers le bas. S’arrêter ne donne pas une direction opposée.'],
  ['Les mains étaient sales. Après le lavage, elles sont …', 'propres', 'mouillées', 'sèches', '« Propres » s’oppose à « sales ». Des mains propres peuvent être sèches ou mouillées.'],
  ['Ce bruit était fort. Maintenant, il est …', 'faible', 'aigu', 'plus court', 'Un bruit faible s’entend moins qu’un bruit fort. La hauteur du son et sa durée peuvent rester les mêmes.'],
].map(([text, right, first, second, explain]) =>
  question(`Choisis le mot de sens contraire pour compléter.<br>« ${text} »`, right, [first, second], explain));

const context = [
  ['L’« ampoule » de la lampe ne s’allume plus.', 'La partie qui éclaire', 'Une cloque sur le pied', 'Une graine', 'Les mots « lampe » et « s’allume » t’aident à trouver le bon sens.'],
  ['Après la marche, j’ai une « ampoule » au talon.', 'Une cloque sur le pied', 'La partie d’une lampe', 'Une chaussure percée', 'Ici, « marche » et « talon » indiquent le sens du mot.'],
  ['De l’autre côté du mur, un animal « aboie » deux fois, puis se tait.', 'Il pousse des cris de chien.', 'Il fait un ronronnement.', 'Il remue dans les feuilles.', '« Se tait » indique que le bruit vient de l’animal. Aboyer désigne le cri du chien.'],
  ['Tu peux « feuilleter » cet album.', 'Tourner les pages pour les regarder', 'Coller des feuilles dans le livre', 'Copier chaque mot', 'Dans un album, feuilleter veut dire regarder les pages en les tournant.'],
  ['Nina lit la « page » de gauche, puis tourne la feuille pour continuer.', 'Un côté d’une feuille du livre', 'Les deux côtés de la feuille ensemble', 'Le texte entier du livre', 'On peut lire une autre page au dos de la même feuille : chaque côté est une page.'],
  ['Le facteur sonne à ma « porte ».', 'L’endroit qui s’ouvre pour entrer', 'L’action de tenir quelque chose', 'Une fenêtre du toit', 'Le facteur sonne pour qu’on lui ouvre. Il s’agit du nom « porte ».'],
  ['Lila « porte » le panier de fleurs.', 'Elle tient le panier et le déplace.', 'Elle ouvre une porte.', 'Elle cueille des fleurs.', 'Ici, « porte » dit ce que Lila fait.'],
  ['Le matou se couche sur le tapis et ronronne. Que veut dire « matou » ?', 'Un chat', 'Un chien', 'Un lapin', 'Le ronronnement est l’indice qui te fait penser au chat.'],
  ['Pour la classe, Sami a choisi ses « affaires » : cahier, gomme et trousse.', 'Ses objets pour travailler', 'Les affaires d’un magasin', 'Son repas du midi', 'Les exemples après les deux-points donnent le sens du mot.'],
  ['Lou accroche les boules du sapin sans escabeau. Pour poser l’étoile au « sommet », elle monte sur l’escabeau et tend le bras.', 'L’endroit le plus haut du sapin', 'Le milieu des branches', 'L’endroit où le tronc sort de terre', 'Lou atteint les branches sans escabeau. Pour poser l’étoile, elle doit grimper et tendre le bras : elle la place au-dessus des branches, à la pointe du sapin.'],
  ['Lina boit une « tasse » de chocolat.', 'La quantité de chocolat que contient une tasse', 'La poignée de la tasse', 'La tasse en porcelaine', 'Ici, « une tasse » indique une quantité : autant de chocolat qu’il en tient dans une tasse.'],
  ['Avant de sortir, je remonte la « fermeture » de mon manteau.', 'Ce qui sert à fermer le manteau', 'Le moment où un magasin ferme', 'La manche du manteau', 'Dans cette phrase, on remonte la fermeture pour fermer le manteau.'],
  ['La « branche » de mes lunettes s’est tordue quand j’ai mis les lunettes dans mon sac.', 'Une tige qui tient les lunettes derrière l’oreille', 'Un morceau de bois coincé dans les lunettes', 'La partie transparente devant l’œil', 'Ici, « branche » désigne une pièce des lunettes. Comme une branche d’arbre, elle part de l’objet principal.'],
  ['Le « bouton » de mon manteau est tombé.', 'La petite pièce qui ferme le manteau', 'Une fleur qui ne s’est pas ouverte', 'Un bouton sur la peau', 'Le mot « manteau » donne le sens ici.'],
  ['Au printemps, le « bouton » du rosier s’ouvre.', 'Une fleur qui ne s’était pas ouverte', 'Une pièce pour fermer un vêtement', 'Une touche sur un clavier', 'Sur un rosier, un bouton s’ouvre pour devenir une fleur.'],
].map(([text, right, first, second, explain]) =>
  question(`${text}<br>Quel sens convient ici ?`, right, [first, second], explain));

const dictionary = [
  ['abricot', 'banane', 'cerise', 'Abricot commence par a. A vient avant b et c.'],
  ['dauphin', 'lama', 'zèbre', 'D vient avant l et z dans l’alphabet.'],
  ['trousse', 'gomme', 'livre', 'T vient après g et l dans l’alphabet.', 'en dernier'],
  ['feuille', 'fête', 'fenêtre', 'Les mots commencent par fe au classement. Ensuite, n puis t puis u : « feuille » vient en dernier.', 'en dernier'],
  ['marteau', 'manteau', 'marché', 'Après ma, r vient après n. Entre « marché » et « marteau », t vient après c.', 'en dernier'],
  ['cahier', 'ciel', 'cloche', 'Tous commencent par c. Compare la lettre suivante : a vient avant i et l.'],
  ['bateau', 'biche', 'bouche', 'Après b, le a de bateau vient avant i et o.'],
  ['poire', 'pomme', 'poule', 'Après po, i vient avant m et u.'],
  ['salade', 'sapin', 'savon', 'Après sa, l vient avant p et v.'],
  ['lune', 'livre', 'loup', 'Après l, u vient après i et o.', 'en dernier'],
  ['bagage', 'balai', 'banane', 'Après ba, g vient avant l et n.'],
  ['carton', 'cartable', 'carotte', '« Carotte » vient avant les mots en cart-. Après cart, o vient après a.', 'en dernier'],
  ['chanter', 'chapeau', 'chat', 'Après cha, n vient avant p et t.'],
  ['crevette', 'crayon', 'croco', 'Après cr, e se place entre a et o.', 'entre les deux autres'],
  ['tigre', 'tenir', 'tortue', 'Après t, i se place entre e et o.', 'entre les deux autres'],
].map(([right, first, second, explain, position = 'en premier'], index) =>
  question(`Quel mot vient ${position} dans le dictionnaire : ${[right, first, second].map((_, i, words) => words[(i + index) % words.length]).join(', ')} ?`,
    right, [first, second], explain));

export default chapter('vocabulaire', 4, 'Jouer avec les mots', 'bulb', [
  lesson('vocabulaire-familles', 'Familles de mots', 'group', 'memory', { pairs: families, perGame: 5, prompt: 'Associe deux mots de la même famille.' }),
  lesson('vocabulaire-proches', 'Des mots de sens proche', 'chat', 'quiz', { questions: neighbours, count: 6 }),
  lesson('vocabulaire-contraires', 'Réemployer des contraires', 'review', 'quiz', { questions: opposites, count: 6 }),
  lesson('vocabulaire-contexte', 'Le sens du mot dans la phrase', 'eye', 'quiz', { questions: context, count: 6 }),
  lesson('vocabulaire-dictionnaire', 'Chercher dans l’ordre alphabétique', 'book', 'quiz', { questions: dictionary, count: 6 }),
]);
