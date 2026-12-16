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
  ['Une lettre pour Mamie', 'Ali écrit un petit mot.', 'Il glisse le mot dans une enveloppe.', 'Il poste l’enveloppe.', 'Le mot est écrit avant d’être mis dans l’enveloppe.'],
  ['Le puzzle de Nina', 'Nina vide la boîte du puzzle.', 'Elle assemble toutes les pièces.', 'Elle montre le puzzle terminé.', 'Les pièces doivent être sorties puis assemblées.'],
  ['Le gâteau de Jade', 'Jade verse la pâte dans le moule.', 'Un adulte fait cuire le gâteau.', 'Jade partage le gâteau cuit.', 'On ne peut partager le gâteau cuit qu’après la cuisson.'],
  ['Le ballon de Tom', 'Tom cherche son ballon dans le jardin.', 'Il trouve le ballon sous un banc.', 'Il revient jouer avec le ballon.', 'Tom le cherche, le trouve, puis peut jouer.'],
  ['Une cabane en papier', 'Inès dessine une porte sur du papier.', 'Elle découpe la porte dessinée.', 'Elle colle la porte sur la cabane.', 'Il faut une porte dessinée puis découpée pour la coller.'],
  ['Le livre de Sami', 'Sami choisit un livre à la bibliothèque.', 'Il lit le livre chez lui.', 'Il rend le livre lu.', 'Sami choisit le livre, le lit, puis le rend.'],
  ['Le bracelet de Zoé', 'Zoé choisit des perles.', 'Elle enfile les perles sur un fil.', 'Elle ferme le bracelet.', 'Zoé doit choisir les perles avant de les enfiler et de fermer le bracelet.'],
  ['Le doudou égaré', 'Mina perd son doudou.', 'Elle le retrouve sous le lit.', 'Elle serre le doudou dans ses bras.', 'On retrouve le doudou après l’avoir perdu.'],
  ['Le vélo de Yanis', 'Yanis remarque que son pneu est à plat.', 'Il gonfle le pneu avec une pompe.', 'Il part avec son vélo réparé.', 'Le pneu doit être gonflé avant de partir.'],
  ['La tour de Rose', 'Rose sort des cubes de leur boîte.', 'Elle empile les cubes pour faire une tour.', 'La tour tombe.', 'La tour ne peut tomber qu’après sa construction.'],
  ['Le sandwich de Lou', 'Lou ouvre un petit pain.', 'Elle met du fromage dedans.', 'Elle referme le pain sur le fromage.', 'On ouvre le pain, on le garnit, puis on le referme.'],
  ['La soupe d’Omar', 'Omar lave les légumes.', 'Un adulte fait cuire les légumes lavés.', 'Omar goûte la soupe chaude.', 'Le texte suit la préparation du début jusqu’au moment où Omar goûte.'],
].map(([title, first, second, third, explain]) =>
  ({ title: `Remets le récit dans l’ordre : « ${title} ».`, steps: [first, second, third], explain }));

const editing = [
  ['Corrige la majuscule au début.', '« le chien dort. »', 'Le chien dort.', 'le Chien dort.', 'le chien Dort.', 'La majuscule est au premier mot : « Le ».'],
  ['Ajoute le point qui manque.', '« La pluie tombe »', 'La pluie tombe.', 'La. pluie tombe', 'La pluie. tombe', 'On met un point à la fin de la phrase, après « tombe ».'],
  ['Ajoute le point pour marquer la question.', '« Où est mon sac »', 'Où est mon sac ?', 'Où est mon sac.', 'Où est mon sac !', 'Le signe « ? » termine une question.'],
  ['Sépare les mots collés.', '« Lechat dort. »', 'Le chat dort.', 'Lech at dort.', 'Lechat dort.', '« Le » et « chat » sont deux mots : sépare-les par un espace.'],
  ['Trouve la copie sans erreur.', '« Sami va au parc. »', 'Sami va au parc.', 'Sami au va parc.', 'Sami va parc.', 'Vérifie chaque mot dans l’ordre : Sami, va, au, parc.'],
  ['Garde la phrase qui dit la même chose sans répéter le prénom.', '« Lila arrive. Lila chante. »', 'Lila arrive. Elle chante.', 'Lila arrive. Il chante.', 'Elle arrive. Sami chante.', '« Elle » peut remplacer Lila dans la deuxième phrase.'],
  ['Ajoute le mot qui manque pour dire où Ali mange.', '« Ali mange … la cantine. »', 'Ali mange à la cantine.', 'Ali mange et la cantine.', 'Ali mange de la cantine.', '« À la cantine » dit où Ali mange.'],
  ['Trouve la phrase sans mot répété par erreur.', '« Maya prend son son vélo. »', 'Maya prend son vélo.', 'Maya prend prend son vélo.', 'Maya son son vélo.', 'Une seule fois « son » suffit. Relis les autres mots aussi.'],
  ['Remets le point entre les deux phrases.', '« Léo court Lina marche. »', 'Léo court. Lina marche.', 'Léo. court Lina marche.', 'Léo court Lina. marche.', 'La première idée se termine après « court ».'],
  ['Ajoute la majuscule après le point.', '« Tom sourit. il est content. »', 'Tom sourit. Il est content.', 'Tom sourit. il Est content.', 'Tom sourit. il est Content.', 'Après un point, la nouvelle phrase commence par une majuscule.'],
  ['Garde bien l’accent en copiant.', '« Il mange à midi. »', 'Il mange à midi.', 'Il mange a midi.', 'Il mange â midi.', 'Dans « à midi », copie le petit trait penché sur le a.'],
  ['Choisis la phrase qui dit que Zoé ne joue pas.', '« Zoé joue. »', 'Zoé ne joue pas.', 'Zoé ne pas joue.', 'Zoé ne joue.', 'Dans cette phrase, encadre « joue » avec « ne » et « pas ».'],
  ['Ajoute un mot pour éviter une répétition.', '« Le vélo roule. Le vélo est rouge. »', 'Le vélo roule. Il est rouge.', 'Le vélo roule. Elle est rouge.', 'Le vélo roule. Ils est rouge.', '« Il » remplace « le vélo », au singulier.'],
  ['Choisis la phrase qui précise la couleur de la fleur.', '« Mina cueille une fleur. »', 'Mina cueille une fleur jaune.', 'Mina cueille vite une fleur.', 'Mina cueille une fleur dehors.', '« Jaune » ajoute une couleur à la description de la fleur.'],
  ['Ajoute un point d’exclamation à la fin de la phrase.', '« Oh, quel énorme lapin »', 'Oh, quel énorme lapin !', 'Oh, quel énorme lapin ?', 'Oh, quel énorme lapin.', 'Le point d’exclamation « ! » marque la surprise.'],
].map(([ask, text, right, first, second, explain]) =>
  question(`${ask}<br>${silent(text)}`, silent(right), [silent(first), silent(second)], explain));

const sentenceTypes = [
  ['déclarative', 'Le chat dort sur le canapé.', 'Cette phrase donne une information. Elle est déclarative.'],
  ['déclarative', 'Sami lit un livre sur les planètes.', 'On dit ce que fait Sami. La phrase est déclarative.'],
  ['déclarative', 'Les enfants arriveront demain.', 'La phrase annonce une nouvelle. C’est une phrase déclarative.'],
  ['interrogative', 'Où sont mes lunettes ?', 'Cette phrase pose une question sur le lieu. Elle est interrogative.'],
  ['interrogative', 'Est-ce que tu veux jouer ?', 'On attend une réponse. Le point d’interrogation « ? » termine la phrase.'],
  ['interrogative', 'Quel jour sommes-nous ?', 'Cette phrase demande le jour. Elle est interrogative.'],
  ['impérative', 'Range ton cahier dans le sac.', 'Cette phrase dit ce qu’il faut faire. Elle est impérative, même si elle finit par un point.'],
  ['impérative', 'Mélangez la pâte avec une cuillère.', 'Cette phrase donne une consigne. Elle est impérative.'],
  ['impérative', 'Écoute bien la fin de l’histoire !', 'On demande d’écouter. Le point d’exclamation ne change pas le type de phrase : elle est impérative.'],
].map(([type, text, explain]) =>
  question(`Quel est le type de cette phrase ?<br>${silent(`« ${text} »`)}`, type,
    ['déclarative', 'interrogative', 'impérative'].filter((other) => other !== type), explain));

const sentenceForms = [
  ['le chien', 'négative', 'Le chien ne court pas.', 'Le chien court.', 'Le chien court vite.', '« Ne » et « pas » entourent le verbe « court ».'],
  ['la boîte d’Éva', 'négative', 'Éva n’ouvre pas la boîte.', 'Éva ouvre la boîte.', 'Ouvre la boîte, Éva.', 'Devant « ouvre », « ne » devient « n’ ». Avec « pas », il marque la négation.'],
  ['la consigne pour parler', 'négative', 'Ne parle pas trop fort.', 'Parle doucement.', 'Parle devant la classe.', '« Ne … pas » marque la négation même dans une phrase qui donne une consigne.'],
  ['le château', 'exclamative', 'Comme ce château est grand !', 'Ce château est grand.', 'Ce château est-il grand ?', 'La forme exclamative fait entendre l’étonnement, avec « comme » et le signe « ! ».'],
  ['l’image', 'exclamative', 'Quelle belle image !', 'Où est cette belle image ?', 'Je regarde cette belle image.', 'Ici, « quelle » et le point d’exclamation marquent l’admiration.'],
  ['la réussite', 'exclamative', 'Oh, j’ai réussi !', 'J’ai réussi.', 'Ai-je réussi ?', 'Le début « Oh » et le point d’exclamation font entendre la joie.'],
].map(([theme, form, right, first, second, explain]) =>
  question(`Parmi les phrases sur ${theme}, laquelle est à la forme ${form} ?`,
    silent(right), [silent(first), silent(second)], explain));

const continuations = [
  ['Il pleut très fort. Rose ouvre son parapluie.', 'Elle marche jusqu’à l’école sans se mouiller.', 'Elle met ses pieds dans le sable chaud.', 'Elle ferme le livre de cuisine.', 'Garde Rose dans la scène et montre à quoi sert son parapluie.'],
  ['Le ballon roule sous le banc. Adam ne peut pas le prendre avec la main.', 'Il utilise une branche pour ramener le ballon.', 'Il gonfle un autre ballon pendant la fête de l’école.', 'Il pose une pomme sur la table.', 'Cette suite résout le problème d’Adam.'],
  ['Près de la porte, Léa entend miauler. Elle ouvre la porte.', 'Le chat entre dans la maison.', 'La poule pond un œuf dans le jardin.', 'Le train s’arrête à la gare.', 'Le miaulement annonce un chat. Reprends cet indice dans la suite.'],
  ['Sami veut écrire à sa tante. Il prend une feuille et un crayon.', 'Il écrit : « Chère tante, comment vas-tu ? »', 'Il ouvre le portail pour le chien.', 'Il cherche une cuillère pour la soupe.', 'Enchaîne avec l’action que Sami prépare : écrire.'],
  ['Le vélo de Lila a un pneu à plat. Elle trouve une pompe.', 'Elle gonfle le pneu.', 'Elle gonfle une bulle avec du savon.', 'Elle donne une graine à un oiseau.', 'Reprends le vélo et la pompe pour continuer l’histoire.'],
  ['Il gèle dehors. Avant de sortir, Nina cherche son bonnet.', 'Elle le retrouve sur la chaise de l’entrée.', 'Son père fait une tarte dans la cuisine.', 'Son poisson nage dans le bocal.', '« Le » reprend le bonnet. Nina peut le mettre pour sortir.'],
  ['Le jus a coulé sur la table. Tom prend une éponge.', 'Il essuie le jus avec l’éponge.', 'Il ouvre la fenêtre avec la clé.', 'Il arrose une plante derrière la porte.', 'L’éponge est là pour résoudre le problème du jus renversé.'],
  ['Jade veut faire un collier. Ses perles sont enfin sur le fil.', 'Elle noue les deux bouts du fil.', 'Elle offre le fil vide à sa sœur.', 'Elle monte dans le car avec son sac.', 'Les perles sont déjà enfilées. Il reste à fermer le collier.'],
  ['Les élèves plantent une graine. La terre est sèche.', 'Ils ajoutent un peu d’eau dans le pot.', 'Ils cherchent la recette d’un gâteau.', 'Ils gonflent un ballon pour la cour.', 'La terre sèche est l’indice : il faut arroser la graine.'],
  ['La classe arrive à la bibliothèque. Tous les enfants chuchotent.', 'Ils choisissent un livre chacun.', 'Ils plongent dans le grand bassin.', 'Ils ramassent des pommes sous un arbre.', 'La suite reste à la bibliothèque et parle des livres.'],
  ['Les enfants voient des nuages noirs. Ils sont encore loin de l’abri.', 'Ils se pressent avant que la pluie commence.', 'Ils sortent leurs lunettes de nage pour lire.', 'Ils allument les bougies du gâteau.', 'Les nuages noirs annoncent la pluie. Les enfants veulent rester au sec.'],
  ['Mina apporte une réserve de graines à la mangeoire. Elle s’éloigne un peu.', 'Des mésanges arrivent et picorent les graines.', 'Les poissons du lac poussent une pierre.', 'Les élèves ouvrent leurs cahiers en classe.', 'La mangeoire et les graines appellent la suite avec les oiseaux.'],
  ['Omar s’aperçoit que sa bille a disparu. Il voit quelque chose briller sous le tapis.', 'Il soulève le tapis et retrouve sa bille.', 'Il ferme le rideau et arrose la cour.', 'Il tend une pomme à son frère.', 'Ce qui brille peut être la bille. C’est la suite qui répond au début.'],
  ['Le train ralentit. Zoé regarde par la fenêtre et reconnaît sa gare.', 'Quand le train s’arrête, Zoé descend avec sa valise.', 'Quand le ballon tombe, Zoé retourne dans la cour.', 'Quand le four sonne, Zoé sort les biscuits.', 'Continue avec le train et l’arrivée à la gare.'],
  ['Yanis pose une boîte vide près de la table. Il veut y ranger ses cartes.', 'Il rassemble ses cartes et les met dans la boîte.', 'Il ouvre le robinet pour remplir une bassine.', 'Il tire le rideau pour voir la rue.', 'Le groupe « dans la boîte » reprend le lieu choisi par Yanis.'],
].map(([text, right, first, second, explain]) =>
  question(`Choisis la suite qui va avec le début.<br>« ${text} »`, right, [first, second],
    `${explain}<br><b>Sur ton cahier :</b> ajoute deux phrases à cette suite. Garde le même personnage, raconte les actions dans l’ordre et vérifie la majuscule et le signe de fin de chaque phrase.`));

export default chapter('ecrire', 3, 'Écrire et relire', 'pen', [
  lesson('ecrire-phrase', 'Remettre les mots en ordre', 'pen', 'builder', { items: sentences, count: 6 }),
  lesson('ecrire-recit', 'Organiser un petit récit', 'chapters', 'order', { sequences: stories, count: 3 }),
  lesson('ecrire-relecture', 'Copier et relire avec soin', 'eye', 'quiz', { questions: editing, count: 6 }),
  lesson('ecrire-types-phrases', 'Types et formes de phrases', 'chat', 'quiz', { questions: [...sentenceTypes, ...sentenceForms], count: 6 }),
  lesson('ecrire-suite', 'Continuer une histoire', 'pen', 'quiz', { questions: continuations, count: 5 }),
]);
