import { chapter, lesson, question, silent } from './format.js';

const sentences = [
  ['dire ce que boit le chat', 'Le chat boit du lait.', 'Commence par « Le chat ». Dis ensuite ce qu’il fait.'],
  ['dire ce que porte la petite fille', 'La petite fille porte son sac.', '« Petite » décrit la fille. Place ces mots ensemble.'],
  ['dire ce que font les oiseaux dans le jardin', 'Les oiseaux chantent dans le jardin.', 'Après « les oiseaux », dis ce qu’ils font, puis où.'],
  ['dire ce que Lou montre', 'Lou montre son dessin.', 'D’abord Lou, puis ce qu’elle fait : elle montre son dessin.'],
  ['dire ce que fait le poisson et où', 'Un poisson nage dans la mare.', 'La phrase dit de qui on parle, ce qu’il fait et où.'],
  ['dire ce que le vent fait aux feuilles', 'Le vent soulève les feuilles.', 'Le vent fait l’action : « soulève » vient après lui.'],
  ['dire ce que les enfants écoutent', 'Les enfants écoutent une histoire.', 'Mets « les enfants » en premier, puis ce qu’ils écoutent.'],
  ['dire ce que Sami répare', 'Sami répare son vélo rouge.', 'Dans « son vélo rouge », rouge décrit le vélo.'],
  ['dire où le renard se cache', 'Le renard se cache derrière un arbre.', '« Se cache » reste ensemble. Ensuite, dis où.'],
  ['dire ce que Mina prépare pour le goûter', 'Mina prépare des biscuits au chocolat.', 'Les mots « au chocolat » précisent de quels biscuits il s’agit.'],
  ['dire ce qu’Adam enfile', 'Adam enfile son bonnet bleu.', 'Commence par Adam. Termine par « son bonnet bleu ».'],
  ['dire qui la poule protège', 'La poule protège ses poussins.', '« La poule » protège ; « ses poussins » sont protégés.'],
  ['dire ce que le jardinier arrose', 'Le jardinier arrose les roses.', 'Le mot « arrose » indique ce que fait le jardinier.'],
  ['dire ce que Nina ouvre', 'Nina ouvre sa boîte à musique.', '« Sa boîte à musique » forme un tout.'],
  ['dire où le train entre', 'Le train entre dans la gare.', 'Place le lieu « dans la gare » après « entre ».'],
].map(([goal, answer, explain]) => ({ prompt: `Remets les mots en ordre pour ${goal}.`, answer, explain }));

const stories = [
  ['Le goûter de Lila', 'Lila tartine une tranche de pain.', 'Elle pose la tartine sur son assiette.', 'Elle mange la tartine.', 'Il faut faire la tartine avant de la poser, puis la manger.'],
  ['Le dessin de Noé', 'Noé dessine un soleil au crayon.', 'Il colorie le soleil en jaune.', 'Il accroche le dessin terminé.', 'Le soleil est dessiné avant d’être colorié. Le dessin terminé peut être accroché.'],
  ['Les graines de Maya', 'Maya creuse un trou.', 'Elle dépose une graine dans le trou.', 'Elle recouvre la graine de terre.', 'Maya prépare le trou, y met la graine, puis la recouvre.'],
  ['Une lettre pour Mamie', 'Ali écrit un petit mot pour Mamie.', 'Il le glisse dans une enveloppe et écrit l’adresse dessus.', 'Devant la boîte aux lettres, Ali vérifie l’adresse et poste l’enveloppe.', 'Dans « il le glisse », « le » reprend le mot déjà écrit. Ali peut vérifier l’adresse une fois qu’elle est écrite.'],
  ['Le puzzle de Nina', 'Nina vide la boîte du puzzle.', 'Elle assemble toutes les pièces.', 'Elle montre le puzzle terminé.', 'Les pièces doivent être sorties puis assemblées.'],
  ['Le gâteau de Jade', 'Jade verse la pâte dans le moule.', 'Un adulte fait cuire le gâteau.', 'Jade partage le gâteau cuit.', 'On ne peut partager le gâteau cuit qu’après la cuisson.'],
  ['Le ballon de Tom', 'Le ballon de Tom dévale la pente et disparaît.', 'Sous le banc tout en bas, Tom aperçoit son ballon.', 'Il le ramasse et remonte jusqu’à ses amis.', '« Tout en bas » reprend la pente. « Il le ramasse » vient après le moment où Tom voit son ballon.'],
  ['Une cabane en papier', 'Inès dessine une porte sur du papier.', 'Elle découpe la porte dessinée.', 'Elle colle la porte sur la cabane.', 'Il faut une porte dessinée puis découpée pour la coller.'],
  ['Le livre de Sami', 'Sami choisit un livre à la bibliothèque.', 'Il lit le livre chez lui.', 'Il rend le livre lu.', 'Sami choisit le livre, le lit, puis le rend.'],
  ['Le bracelet de Zoé', 'Zoé choisit des perles.', 'Elle enfile les perles sur un fil.', 'Elle ferme le bracelet.', 'Zoé doit choisir les perles avant de les enfiler et de fermer le bracelet.'],
  ['Le doudou égaré', 'Mina cherche son doudou gris dans sa chambre.', 'Sous le lit, elle voit dépasser une longue oreille grise.', 'Elle tire sur l’oreille et serre le doudou dans ses bras.', 'Le mot « grise » rappelle le doudou gris. Mina voit d’abord l’oreille, puis elle peut tirer dessus.'],
  ['Le vélo de Yanis', 'Yanis remarque que son pneu est à plat.', 'Il gonfle le pneu avec une pompe.', 'Il part avec son vélo réparé.', 'Le pneu doit être gonflé avant de partir.'],
  ['La tour de Rose', 'Rose empile ses cubes pour faire une tour.', 'Tout en haut, le dernier cube se met à pencher.', 'La tour s’écroule et Rose ramasse les cubes.', '« Tout en haut » suppose que la tour est déjà construite. Elle penche avant de tomber, et Rose ramasse les cubes après.'],
  ['Le sandwich de Lou', 'Lou ouvre un petit pain.', 'Elle met du fromage dedans.', 'Elle referme le pain sur le fromage.', 'On ouvre le pain, on le garnit, puis on le referme.'],
  ['La soupe d’Omar', 'Omar lave les légumes.', 'Un adulte fait cuire les légumes lavés.', 'Omar goûte la soupe chaude.', 'Le texte suit la préparation du début jusqu’au moment où Omar goûte.'],
].map(([title, first, second, third, explain]) =>
  ({ title: `Remets le récit dans l’ordre : « ${title} ».`, steps: [first, second, third], explain }));

const editing = [
  ['Corrige la majuscule au début.', '« le chien dort. »', 'Le chien dort.', 'le Chien dort.', 'le chien Dort.', 'La majuscule est au premier mot : « Le ».'],
  ['Ajoute le point qui manque.', '« La pluie tombe »', 'La pluie tombe.', 'La. pluie tombe', 'La pluie. tombe', 'On met un point à la fin de la phrase, après « tombe ».'],
  ['Ajoute le point pour marquer la question.', '« Où est mon sac »', 'Où est mon sac ?', 'Où est mon sac.', 'Où est mon sac !', 'Le signe « ? » termine une question.'],
  ['Sépare les mots collés.', '« Lechat dort. »', 'Le chat dort.', 'Lech at dort.', 'Lechat dort.', '« Le » et « chat » sont deux mots : sépare-les par un espace.'],
  ['Trouve la copie sans erreur.', '« Sami va au parc avec son frère. »', 'Sami va au parc avec son frère.', 'Sami va au parc avec mon frère.', 'Sami va au parc avec son père.', 'Relis mot par mot. « Son frère » doit rester tel quel : « mon » change de qui l’on parle et « père » change la personne.'],
  ['Garde la phrase qui dit la même chose sans répéter le prénom.', '« Lila arrive. Lila chante. »', 'Lila arrive. Elle chante.', 'Lila arrive. Il chante.', 'Elle arrive. Sami chante.', '« Elle » peut remplacer Lila dans la deuxième phrase.'],
  ['Ajoute le mot qui manque pour dire où Ali mange.', '« Ali mange … la cantine. »', 'Ali mange à la cantine.', 'Ali mange et la cantine.', 'Ali mange de la cantine.', '« À la cantine » dit où Ali mange.'],
  ['Trouve la phrase sans mot répété par erreur.', '« Maya prend son son vélo. »', 'Maya prend son vélo.', 'Maya prend prend son vélo.', 'Maya son son vélo.', 'Une seule fois « son » suffit. Relis les autres mots aussi.'],
  ['Remets le point entre les deux phrases.', '« Léo court Lina marche. »', 'Léo court. Lina marche.', 'Léo. court Lina marche.', 'Léo court Lina. marche.', 'La première idée se termine après « court ».'],
  ['Ajoute la majuscule après le point.', '« Tom sourit. il est content. »', 'Tom sourit. Il est content.', 'Tom sourit. il Est content.', 'Tom sourit. il est Content.', 'Après un point, la nouvelle phrase commence par une majuscule.'],
  ['Vérifie l’accent en recopiant les deux petits mots.', '« Il a rendez-vous à midi. »', 'Il a rendez-vous à midi.', 'Il à rendez-vous à midi.', 'Il a rendez-vous a midi.', '« Il a » vient du verbe avoir. Dans « à midi », le mot « à » indique l’heure et s’écrit avec un accent.'],
  ['Choisis la phrase qui dit que Zoé ne joue pas.', '« Zoé joue. »', 'Zoé ne joue pas.', 'Zoé ne pas joue.', 'Zoé ne joue.', 'Dans cette phrase, encadre « joue » avec « ne » et « pas ».'],
  ['Ajoute un mot pour éviter une répétition.', '« Le vélo roule. Le vélo est rouge. »', 'Le vélo roule. Il est rouge.', 'Le vélo roule. Elle est rouge.', 'Le vélo roule. Ils est rouge.', '« Il » remplace « le vélo », au singulier.'],
  ['Choisis la phrase qui précise la couleur de la fleur.', '« Mina cueille une fleur. »', 'Mina cueille une fleur jaune.', 'Mina cueille vite une fleur.', 'Mina cueille une fleur dehors.', '« Jaune » ajoute une couleur à la description de la fleur.'],
  ['Ajoute un point d’exclamation à la fin de la phrase.', '« Oh, quel énorme lapin »', 'Oh, quel énorme lapin !', 'Oh, quel énorme lapin ?', 'Oh, quel énorme lapin.', 'Le point d’exclamation « ! » marque la surprise.'],
].map(([ask, text, right, first, second, explain]) =>
  question(`${ask}<br>${silent(text)}`, silent(right), [silent(first), silent(second)], explain));

const sentenceTypes = [
  ['Dis à Adam ce que fait le chat et où, sans lui donner de consigne.', 'Le chat dort sur le canapé.', 'Le chat dort-il sur le canapé ?', 'Laisse le chat dormir sur le canapé.', 'La phrase déclarative dit ce qui se passe. « Dort-il » pose une question ; « Laisse » donne une consigne.'],
  ['Réponds par une phrase entière : que lit Sami ?', 'Sami lit un livre sur les planètes.', 'Quel livre lit Sami ?', 'Sami, lis un livre sur les planètes.', 'Une phrase déclarative donne l’information demandée. La virgule dans « Sami, lis » montre qu’on s’adresse à Sami pour lui donner une consigne.'],
  ['Annonce aux parents quand les enfants arriveront.', 'Les enfants arriveront demain.', 'Les enfants arriveront-ils demain ?', 'Les enfants, arrivez demain.', '« Arriveront » annonce ce qui va se passer ; « arrivez » demande aux enfants de le faire.'],
  ['Tu ne retrouves pas tes lunettes. Demande à quel endroit elles sont.', 'Où sont mes lunettes ?', 'As-tu vu mes lunettes ?', 'Cherche mes lunettes.', '« Où » demande un lieu. À « As-tu vu mes lunettes ? », on peut simplement répondre oui ou non.'],
  ['Invite ton ami à jouer en lui laissant répondre oui ou non.', 'Est-ce que tu veux jouer ?', 'À quoi veux-tu jouer ?', 'Viens jouer avec moi.', '« Est-ce que… ? » permet de répondre oui ou non. « À quoi… ? » demande de nommer un jeu.'],
  ['Demande le jour de la semaine, sans proposer toi-même de jour.', 'Quel jour sommes-nous ?', 'Sommes-nous lundi ?', 'Dis-moi si nous sommes lundi.', '« Quel jour » demande de nommer le jour. Les autres phrases proposent déjà lundi.'],
  ['Écris une consigne pour que ton camarade range son cahier.', 'Range ton cahier dans le sac.', 'Tu ranges ton cahier dans le sac.', 'As-tu rangé ton cahier dans le sac ?', 'À l’impératif, on s’adresse directement à quelqu’un : « Range… ». On ne met pas « tu » devant le verbe.'],
  ['Dans une recette, dis à plusieurs personnes ce qu’elles doivent faire avec la cuillère.', 'Mélangez la pâte avec une cuillère.', 'Vous mélangez la pâte avec une cuillère.', 'La pâte se mélange avec une cuillère.', '« Mélangez » sans « vous » donne directement la consigne aux lecteurs de la recette.'],
  ['Demande à ton camarade d’écouter jusqu’au dernier mot.', 'Écoute bien la fin de l’histoire !', 'Comme la fin de cette histoire est belle !', 'Tu as bien écouté la fin de l’histoire !', 'Les trois phrases finissent par « ! », mais seule la première donne une consigne. On le reconnaît à « Écoute ».'],
].map(([ask, right, first, second, explain]) =>
  question(ask, silent(right), [silent(first), silent(second)], explain));

const sentenceForms = [
  ['Dis le contraire de « Le chien court. »', 'Le chien ne court pas.', 'Le chien ne pas court.', 'Le chien ne marche pas.', '« Ne » et « pas » entourent le verbe « court ». Garde le verbe pour dire exactement le contraire.'],
  ['Réécris « Éva ouvre la boîte. » à la forme négative.', 'Éva n’ouvre pas la boîte.', 'Éva ne ouvre pas la boîte.', 'Éva n’ouvre la boîte pas.', 'Devant « ouvre », « ne » devient « n’ ». Place « pas » juste après le verbe.'],
  ['Écris une consigne qui interdit de parler trop fort, avec « ne » et « pas ».', 'Ne parle pas trop fort.', 'Ne pas parle trop fort.', 'Ne parle pas du tout.', '« Ne » et « pas » entourent « parle ». « Pas du tout » interdit de parler, même à voix basse.'],
  ['Lina découvre un château immense. Fais entendre combien sa taille l’étonne.', 'Comme ce château est grand !', 'Regarde comme ce château est grand !', 'Pourquoi ce château est-il si grand ?', '« Comme ce château est grand ! » exprime directement l’étonnement. « Regarde » donne une consigne ; « pourquoi » demande une raison.'],
  ['Tu parles à quelqu’un qui voit déjà l’image. Dis-lui ton admiration sans lui donner de consigne.', 'Quelle belle image !', 'Regarde cette belle image !', 'Où as-tu trouvé cette belle image ?', '« Quelle belle image ! » exprime à elle seule l’admiration. Dans la dernière phrase, on attend une réponse sur le lieu.'],
  ['Tu viens de réussir. Écris une réplique qui fait entendre ta propre joie.', 'Oh, j’ai réussi !', 'Oh, tu as réussi !', 'Oh non, j’ai raté !', '« J’ai » indique que la réussite est la tienne. Avec « j’ai réussi », « Oh » et « ! » aident à faire entendre la joie.'],
].map(([ask, right, first, second, explain]) =>
  question(ask, silent(right), [silent(first), silent(second)], explain));

const continuations = [
  ['Il pleut très fort. Rose ouvre son parapluie avant de partir à l’école.', 'Elle marche jusqu’à l’école sans se mouiller.', 'Devant l’école, elle ouvre son parapluie pour la première fois.', 'Elle laisse son parapluie à la maison parce qu’il ne pleut pas.', 'Le parapluie est déjà ouvert et la pluie a commencé. La suite doit garder ces deux informations.'],
  ['Le ballon roule sous le banc. Adam ne peut pas le prendre avec la main, mais il aperçoit une branche par terre.', 'Il utilise une branche pour ramener le ballon.', 'Il tend la main et attrape le ballon du premier coup.', 'Il se sert du ballon pour tirer la branche vers lui.', 'La branche peut atteindre le ballon là où la main d’Adam ne passe pas.'],
  ['Près de la porte, Léa entend miauler. Elle ouvre la porte pour laisser entrer l’animal.', 'Le chat entre dans la maison.', 'Le chat sort de la maison.', 'Le chiot entre dans la maison.', '« Miauler » indique un chat et « laisser entrer » indique le sens dans lequel il se déplace.'],
  ['Sami veut écrire à sa tante, qui habite loin. Il prend une feuille et un crayon.', 'Il écrit : « Chère tante, comment vas-tu ? »', 'Il écrit : « Cher oncle, comment vas-tu ? »', 'Il lit à sa tante la lettre qu’elle vient de lui donner.', 'Le début annonce que Sami va écrire à sa tante. La formule « Chère tante » s’adresse à elle.'],
  ['Le vélo de Lila a un pneu à plat. Elle emprunte une pompe. Elle veut rouler avant le goûter.', 'Elle gonfle le pneu.', 'Elle rend la pompe sans l’utiliser et part avec le pneu à plat.', 'Elle ouvre la valve pour vider le pneu.', 'Le pneu manque d’air. Pour pouvoir rouler, Lila doit en ajouter avec la pompe.'],
  ['Il gèle dehors. Nina a déjà mis son écharpe. Avant de sortir, elle cherche son bonnet.', 'Elle le retrouve sur la chaise de l’entrée.', 'Elle retrouve son écharpe sur la chaise et la met.', 'Elle rentre de promenade et enlève son bonnet.', '« Le » reprend « son bonnet ». Nina porte déjà son écharpe et n’est pas encore sortie.'],
  ['Le jus a coulé sur la table. Tom prend une éponge pour que la table soit sèche avant le repas.', 'Il essuie le jus avec l’éponge.', 'Il essuie ses mains mais laisse le jus sur la table.', 'Il attend la fin du repas pour essuyer la table.', 'Il faut essuyer la table, et le faire avant le repas. Les autres suites oublient l’un de ces détails.'],
  ['Jade veut faire un collier. Ses perles sont enfin sur le fil. Le collier est assez long.', 'Elle noue les deux bouts du fil.', 'Elle commence à enfiler la première perle.', 'Elle retire toutes les perles pour rallonger le collier.', 'Les perles sont déjà enfilées et la longueur convient. Il reste à fermer le collier.'],
  ['Les élèves viennent de semer une graine dans un pot. Ils touchent la terre : elle est toute sèche.', 'Ils ajoutent un peu d’eau dans le pot.', 'Ils attendent que la terre sèche avant d’arroser.', 'Ils versent toute l’eau d’un seau pour noyer la graine.', 'La terre est déjà sèche. Un peu d’eau l’humidifie sans recouvrir la graine d’eau.'],
  ['La classe arrive à la bibliothèque pour emprunter des livres. Chaque enfant a droit à un livre.', 'Ils choisissent un livre chacun.', 'Ils rendent chacun le livre qu’ils viennent d’emprunter.', 'Ils choisissent trois livres par enfant.', 'Ils sont venus emprunter et chacun peut choisir un seul livre.'],
  ['Les enfants veulent rester au sec. Ils voient des nuages noirs et sont encore loin de l’abri. Il ne pleut pas encore.', 'Ils se pressent avant que la pluie commence.', 'Ils quittent l’abri pour se mettre en route.', 'Ils attendent que la pluie commence pour accélérer.', 'Ils ne sont pas encore à l’abri et la pluie menace. Se presser maintenant répond à leur but.'],
  ['Mina verse des graines dans la mangeoire du jardin. Elle s’éloigne pour ne pas effrayer les oiseaux.', 'Des mésanges arrivent et picorent les graines.', 'Mina reste collée à la mangeoire pour attirer les mésanges.', 'Les mésanges trouvent la mangeoire vide.', 'Mina a rempli la mangeoire et s’est éloignée : les oiseaux peuvent venir manger.'],
  ['Omar s’aperçoit que sa bille a disparu. Il voit quelque chose briller sous le tapis, près de ses pieds.', 'Il soulève le tapis et retrouve sa bille.', 'Il soulève le tapis mais regarde sous le canapé à la place.', 'Il cache sa bille sous le tapis pour la retrouver plus tard.', 'Le reflet attire son regard sous le tapis. La suite raconte comment il y retrouve la bille déjà perdue.'],
  ['Le train ralentit. Zoé regarde par la fenêtre et reconnaît sa gare. Elle attrape sa valise.', 'Quand le train s’arrête, Zoé descend avec sa valise.', 'Zoé descend avec sa valise avant que le train s’arrête.', 'Quand le train repart, Zoé reconnaît sa gare pour la première fois.', 'Zoé reconnaît déjà sa gare. Elle attend que le train s’arrête pour descendre.'],
  ['Yanis pose une boîte vide près de la table. Il veut y ranger ses cartes pour ne pas les perdre.', 'Il rassemble ses cartes et les met dans la boîte.', 'Il sort toutes ses cartes de la boîte pour les ranger.', 'Il range la boîte vide et laisse les cartes éparpillées.', 'La boîte est encore vide et « y » veut dire « dans la boîte ». Yanis doit donc y mettre les cartes.'],
].map(([text, right, first, second, explain]) =>
  question(`Choisis la suite qui tient compte des détails du début.<br>« ${text} »`, right, [first, second],
    `${explain}<br><b>Sur ton cahier :</b> ajoute deux phrases à cette suite. Garde le même personnage, raconte les actions dans l’ordre et vérifie la majuscule et le signe de fin de chaque phrase.`));

export default chapter('ecrire', 3, 'Écrire et relire', 'pen', [
  lesson('ecrire-phrase', 'Remettre les mots en ordre', 'pen', 'builder', { items: sentences, count: 6 }),
  lesson('ecrire-recit', 'Organiser un petit récit', 'chapters', 'order', { sequences: stories, count: 3 }),
  lesson('ecrire-relecture', 'Copier et relire avec soin', 'eye', 'quiz', { questions: editing, count: 6 }),
  lesson('ecrire-types-phrases', 'Types et formes de phrases', 'chat', 'quiz', { questions: [...sentenceTypes, ...sentenceForms], count: 6 }),
  lesson('ecrire-suite', 'Continuer une histoire', 'pen', 'quiz', { questions: continuations, count: 5 }),
]);
