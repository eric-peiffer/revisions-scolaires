import { chapter, lesson, question } from './format.js';

const families = [
  ['jardin', 'jardinier', 'Le jardinier travaille dans un jardin.'],
  ['dent', 'dentiste', 'Le dentiste soigne les dents.'],
  ['lait', 'laiterie', 'À la laiterie, on travaille le lait.'],
  ['plume', 'plumage', 'Le plumage est l’ensemble des plumes d’un oiseau.'],
  ['mont', 'montagne', 'Un mont et une montagne sont tous deux des reliefs élevés.'],
  ['fleuri', 'fleuriste', 'Fleur est le mot que tu retrouves dans fleuri et fleuriste.'],
  ['chant', 'chanteur', 'Le chanteur chante un chant.'],
  ['école', 'écolier', 'Un écolier est un enfant qui va à l’école.'],
  ['cuisine', 'cuisinier', 'Le cuisinier prépare des repas dans une cuisine.'],
  ['colle', 'collage', 'On fait un collage en assemblant des choses avec de la colle.'],
  ['vent', 'venteux', 'Par temps venteux, beaucoup de vent souffle.'],
  ['nage', 'nageur', 'Un nageur est une personne qui nage.'],
  ['bouton', 'déboutonner', 'Déboutonner un manteau, c’est défaire ses boutons.'],
  ['chaussure', 'déchausser', 'Se déchausser, c’est enlever ses chaussures.'],
  ['neige', 'neigeux', 'Un temps neigeux, c’est un temps où il neige.'],
].map(([a, b, explain]) => ({ a, b, explain }));

const neighbours = [
  ['Le bébé est <b>joyeux</b>.', 'content', 'triste', 'fatigué', 'Content et joyeux expriment tous les deux de la joie.'],
  ['Le chien est <b>rapide</b>.', 'vite', 'lent', 'roux', 'Pour décrire ce chien, on peut dire qu’il est rapide ou qu’il court vite.', 'Il court …'],
  ['Cette histoire est <b>drôle</b>.', 'amusante', 'ennuyeuse', 'longue', 'Drôle et amusante veulent dire ici que l’histoire fait rire.'],
  ['Je vais <b>terminer</b> mon dessin.', 'finir', 'commencer', 'regarder', 'Finir le dessin, c’est faire ce qu’il reste pour qu’il soit terminé.'],
  ['Ce sac est <b>énorme</b>.', 'très grand', 'très petit', 'très léger', 'Énorme indique une très grande taille.'],
  ['Le chat est <b>tranquille</b>.', 'calme', 'agité', 'curieux', 'On peut dire « un chat calme » s’il reste tranquille.'],
  ['Lina a trouvé la bonne <b>réponse</b>.', 'solution', 'question', 'erreur', 'Dans une devinette, la réponse est la solution.'],
  ['La souris va <b>se cacher</b>.', 'se mettre à l’abri', 'se montrer', 'se laver', 'La souris veut se mettre en lieu sûr, sans être vue.'],
  ['Le livre est <b>abîmé</b>.', 'en mauvais état', 'tout neuf', 'bien rangé', 'Un livre abîmé est en mauvais état, par exemple si des pages sont déchirées.'],
  ['Omar est <b>surpris</b>.', 'étonné', 'affamé', 'pressé', 'Surpris et étonné disent qu’Omar ne s’y attendait pas.'],
  ['Le chiot est <b>minuscule</b>.', 'tout petit', 'très grand', 'tout noir', 'Minuscule décrit sa taille : il est tout petit.'],
  ['Elle a <b>choisi</b> son livre.', 'pris celui qu’elle voulait', 'rendu celui qu’elle avait', 'perdu celui qu’elle lisait', 'Choisir, c’est décider lequel on veut.'],
  ['Le jeu va <b>débuter</b>.', 'commencer', 's’arrêter', 'finir', 'Si le jeu débute, c’est qu’il commence.'],
  ['Le bruit est <b>faible</b>.', 'peu fort', 'très fort', 'très long', 'Un bruit faible ne s’entend pas beaucoup.'],
  ['Léo a <b>peur</b>.', 'est effrayé', 'est rassuré', 'est fier', 'Être effrayé, c’est avoir peur.', 'Léo …'],
].map(([text, right, first, second, explain, frame]) =>
  question(`« ${text} »<br>${frame ? `Complète sans changer le sens : « ${frame} »` : 'Quel mot ou groupe de mots garde le sens du mot en gras ?'}`,
    right, [first, second], explain));

const opposites = [
  ['Le panier était vide. Il est maintenant …', 'plein', 'léger', 'vide', 'Un panier plein contient quelque chose ; un panier vide ne contient rien.'],
  ['Il faisait froid hier. Aujourd’hui, il fait …', 'chaud', 'nuit', 'froid', 'Chaud est le contraire de froid.'],
  ['La porte était fermée. Elle est maintenant …', 'ouverte', 'lourde', 'fermée', 'Quand on n’a plus besoin de pousser la porte pour passer, elle peut être ouverte.'],
  ['Le sentier était large. Ici, il devient …', 'étroit', 'sableux', 'large', 'Un sentier étroit a moins de place sur les côtés.'],
  ['Ce bouillon était clair. Après avoir mixé les légumes, il est …', 'trouble', 'chaud', 'clair', 'Un liquide trouble n’est pas clair : on y voit mal à travers.'],
  ['Le linge était mouillé. Au soleil, il devient …', 'sec', 'coloré', 'mouillé', 'Le linge sec ne contient plus l’eau qui le mouillait.'],
  ['Le chien était loin. Il est maintenant tout …', 'près', 'seul', 'loin', 'Près est le contraire de loin.'],
  ['J’avais un crayon neuf. Il est maintenant …', 'usé', 'pointu', 'neuf', 'Un crayon usé a déjà beaucoup servi.'],
  ['Les élèves étaient assis. Ils sont maintenant …', 'debout', 'prêts', 'assis', 'Debout, on est sur ses pieds ; assis, on ne l’est pas.'],
  ['La lampe était allumée. Elle est maintenant …', 'éteinte', 'jaune', 'allumée', 'Une lampe éteinte ne donne plus de lumière.'],
  ['Léo était triste. Son cadeau le rend …', 'joyeux', 'grand', 'triste', 'Joyeux et triste décrivent des émotions opposées.'],
  ['Le sac était lourd. Une fois vidé, il paraît …', 'léger', 'solide', 'lourd', 'Un sac léger pèse peu.'],
  ['Le ballon montait. Il se met maintenant à …', 'descendre', 'tourner', 'monter', 'Monter, c’est aller vers le haut ; descendre, vers le bas.'],
  ['Les mains étaient sales. Après le lavage, elles sont …', 'propres', 'petites', 'sales', 'On lave ses mains pour les rendre propres.'],
  ['Ce bruit était fort. Maintenant, il est …', 'faible', 'aigu', 'fort', 'Un bruit faible a moins de force qu’un bruit fort.'],
].map(([text, right, first, second, explain]) =>
  question(`Choisis le mot de sens contraire pour compléter.<br>« ${text} »`, right, [first, second], explain));

const context = [
  ['L’« ampoule » de la lampe ne s’allume plus.', 'La partie qui éclaire', 'Une cloque sur le pied', 'Une graine', 'Les mots « lampe » et « s’allume » t’aident à trouver le bon sens.'],
  ['Après la marche, j’ai une « ampoule » au talon.', 'Une cloque sur le pied', 'La partie d’une lampe', 'Une chaussure percée', 'Ici, « marche » et « talon » indiquent le sens du mot.'],
  ['Le chien « aboie » quand la sonnette retentit.', 'Il pousse des cris de chien.', 'Il ouvre la porte.', 'Il fait tinter la sonnette.', 'Aboyer, c’est faire le cri du chien.'],
  ['Tu peux « feuilleter » cet album.', 'Tourner les pages pour les regarder', 'Coller des feuilles dans le livre', 'Copier chaque mot', 'Dans un album, feuilleter veut dire regarder les pages en les tournant.'],
  ['J’ai lu trois « pages » de ce livre.', 'Des côtés de feuilles dans le livre', 'Des feuilles d’arbre', 'Des images accrochées au mur', 'Les mots « lu » et « livre » montrent de quelles pages on parle.'],
  ['Le facteur sonne à ma « porte ».', 'L’endroit qui s’ouvre pour entrer', 'L’action de tenir quelque chose', 'Une fenêtre du toit', 'Le facteur sonne pour qu’on lui ouvre. Il s’agit du nom « porte ».'],
  ['Lila « porte » le panier de fleurs.', 'Elle tient le panier et le déplace.', 'Elle ouvre une porte.', 'Elle cueille des fleurs.', 'Ici, « porte » dit ce que Lila fait.'],
  ['Le matou se couche sur le tapis et ronronne. Que veut dire « matou » ?', 'Un chat', 'Un chien', 'Un lapin', 'Le ronronnement est l’indice qui te fait penser au chat.'],
  ['Pour la classe, Sami a choisi ses « affaires » : cahier, gomme et trousse.', 'Ses objets pour travailler', 'Les affaires d’un magasin', 'Son repas du midi', 'Les exemples après les deux-points donnent le sens du mot.'],
  ['Le « sommet » de la montagne est couvert de neige.', 'L’endroit le plus haut', 'Le pied de la montagne', 'Un trou dans la montagne', 'Le sommet est la pointe ou la partie la plus haute.'],
  ['Lina boit une « tasse » de chocolat.', 'La quantité de chocolat que contient une tasse', 'La poignée de la tasse', 'La tasse en porcelaine', 'Ici, « une tasse » indique une quantité : autant de chocolat qu’il en tient dans une tasse.'],
  ['Avant de sortir, je remonte la « fermeture » de mon manteau.', 'Ce qui sert à fermer le manteau', 'Le moment où un magasin ferme', 'La manche du manteau', 'Dans cette phrase, on remonte la fermeture pour fermer le manteau.'],
  ['Je grimpe sur la « branche » du pommier.', 'Une partie de l’arbre', 'Une prise électrique', 'Un chemin dans les champs', '« Pommier » indique que la branche fait partie d’un arbre.'],
  ['Le « bouton » de mon manteau est tombé.', 'La petite pièce qui ferme le manteau', 'Une fleur qui ne s’est pas ouverte', 'Un bouton sur la peau', 'Le mot « manteau » donne le sens ici.'],
  ['Au printemps, le « bouton » du rosier s’ouvre.', 'Une fleur qui ne s’était pas ouverte', 'Une pièce pour fermer un vêtement', 'Une touche sur un clavier', 'Sur un rosier, un bouton s’ouvre pour devenir une fleur.'],
].map(([text, right, first, second, explain]) =>
  question(`${text}<br>Quel sens convient ici ?`, right, [first, second], explain));

const dictionary = [
  ['abricot', 'banane', 'cerise', 'Abricot commence par a. A vient avant b et c.'],
  ['dauphin', 'lama', 'zèbre', 'D vient avant l et z dans l’alphabet.'],
  ['gomme', 'livre', 'trousse', 'G vient avant l et t dans l’alphabet.'],
  ['fenêtre', 'lampe', 'porte', 'On regarde la première lettre : f vient avant l et p.'],
  ['manteau', 'pantalon', 'robe', 'M vient avant p et r.'],
  ['cahier', 'ciel', 'cloche', 'Tous commencent par c. Compare la lettre suivante : a vient avant i et l.'],
  ['bateau', 'biche', 'bouche', 'Après b, le a de bateau vient avant i et o.'],
  ['poire', 'pomme', 'poule', 'Après po, i vient avant m et u.'],
  ['salade', 'sapin', 'savon', 'Après sa, l vient avant p et v.'],
  ['livre', 'loup', 'lune', 'Après l, i vient avant o et u.'],
  ['bagage', 'balai', 'banane', 'Après ba, g vient avant l et n.'],
  ['carotte', 'cartable', 'carton', 'Après car, o vient avant t.'],
  ['chanter', 'chapeau', 'chat', 'Après cha, n vient avant p et t.'],
  ['crayon', 'crevette', 'croco', 'Après cr, a vient avant e et o.'],
  ['tenir', 'tigre', 'tortue', 'Après t, e vient avant i et o.'],
].map(([right, first, second, explain]) =>
  question(`Quel mot vient en premier dans le dictionnaire : ${first}, ${right} ou ${second} ?`,
    right, [first, second], explain));

export default chapter('vocabulaire', 4, 'Jouer avec les mots', 'bulb', [
  lesson('vocabulaire-familles', 'Familles de mots', 'group', 'memory', { pairs: families, perGame: 5, prompt: 'Associe deux mots de la même famille.' }),
  lesson('vocabulaire-proches', 'Des mots de sens proche', 'chat', 'quiz', { questions: neighbours, count: 6 }),
  lesson('vocabulaire-contraires', 'Réemployer des contraires', 'review', 'quiz', { questions: opposites, count: 6 }),
  lesson('vocabulaire-contexte', 'Le sens du mot dans la phrase', 'eye', 'quiz', { questions: context, count: 6 }),
  lesson('vocabulaire-dictionnaire', 'Chercher dans l’ordre alphabétique', 'book', 'quiz', { questions: dictionary, count: 6 }),
]);
