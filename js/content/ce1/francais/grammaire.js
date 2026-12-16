import { chapter, lesson, question, silent } from './format.js';

const subjects = [
  ['[Le lapin] mange une carotte.', 'C’est le lapin qui mange.'],
  ['[Les oiseaux] chantent dans le jardin.', 'Ce sont les oiseaux qui chantent.'],
  ['[Mila] prépare un gâteau.', 'C’est Mila qui prépare le gâteau.'],
  ['Ce matin, [ma sœur] prend le train.', '« Ce matin » dit quand. C’est « ma sœur » qui prend le train.'],
  ['Dans la mare, [les grenouilles] sautent.', 'Le lieu est « dans la mare ». Le sujet de « sautent » est « les grenouilles ».'],
  ['[Il] regarde le ciel.', 'Le pronom « il » indique de qui on parle.'],
  ['[Nous] rangeons nos crayons.', '« Nous » est le sujet : nous faisons l’action de ranger.'],
  ['[Le petit chat] dort dans un panier.', 'Tout le groupe « le petit chat » indique qui dort.'],
  ['[Une voiture rouge] passe devant l’école.', 'C’est la voiture rouge qui passe. Sélectionne tout le groupe.'],
  ['[Vous] fermez la porte.', 'Qui ferme la porte ? Vous.'],
  ['Après la pluie, [le soleil] revient.', 'C’est « le soleil » qui revient. « Après la pluie » dit quand.'],
  ['[Les trois amis] jouent ensemble.', 'Ce sont les trois amis qui jouent.'],
  ['[Le grand chêne] perd ses feuilles.', '« Le grand chêne » est ce dont on parle dans la phrase.'],
  ['[Elles] dessinent des fleurs.', 'Le pronom « elles » est le sujet de « dessinent ».'],
  ['Chaque soir, [Tom et Lina] lisent.', 'Tom et Lina lisent tous les deux : ensemble, ils forment le sujet.'],
].map(([sentence, explain]) => ({ sentence, explain, ask: 'Touche tout le sujet du verbe.' }));

const verbs = [
  ['Mina [écoute] la radio.', '« Écoute » devient « écoutait » si on raconte la scène au passé.'],
  ['Les deux chiens [aboient] dehors.', 'Aujourd’hui ils aboient ; hier ils aboyaient. Le verbe change.'],
  ['Tu [portes] ton cartable.', '« Portes » dit ce que tu fais. Avec « nous », le verbe devient « portons ».'],
  ['Lina [est] dans la cuisine.', '« Est » est le verbe être. Au passé, on peut dire « Lina était dans la cuisine ».'],
  ['Nous [avons] de la chance.', '« Avons » est une forme du verbe avoir. Avec « vous » : « vous avez ».'],
  ['Ce matin, Noé [ouvre] ses volets.', 'Le mot « ouvre » change quand on dit « Hier, Noé ouvrait ses volets ».'],
  ['Dans le pré, les chevaux [galopent].', '« Galopent » dit ce que font les chevaux.'],
  ['Le vent [souffle] fort.', '« Souffle » dit ce que fait le vent. Au futur : « le vent soufflera ».'],
  ['Mon frère [lit] un album.', '« Lit » vient du verbe lire. Ici, ce n’est pas le nom d’un meuble !'],
  ['La danseuse [tourne] sur la scène.', '« Tourne » est le verbe tourner : il indique ce que fait la danseuse.'],
  ['Demain, le facteur [passera].', 'Le verbe « passera » indique ce que le facteur fera demain.'],
  ['Autrefois, le moulin [tournait].', '« Tournait » est une forme au passé du verbe tourner.'],
  ['Vous [jouez] aux cartes.', 'Le verbe est « jouez ». Avec « tu », on dit « tu joues ».'],
  ['Sami [range] ses billes.', '« Range » dit ce que fait Sami. On pourrait dire « Sami rangera ses billes demain ».'],
  ['Les feuilles [tombent] en automne.', '« Tombent » devient « tomberont » quand on passe au futur.'],
].map(([sentence, explain]) => ({ sentence, explain, ask: 'Touche le verbe.' }));

const classes = [
  ['[Le] poisson nage.', 'déterminant', '« Le » est placé devant le nom « poisson ».'],
  ['Maya prend [une] pomme.', 'déterminant', '« Une » accompagne le nom « pomme ».'],
  ['[Ces] roses parfument la pièce.', 'déterminant', '« Ces » est placé devant le nom « roses ».'],
  ['[Les] trains partent tôt.', 'déterminant', '« Les » est le déterminant pluriel de « trains ».'],
  ['[Mon] cartable est lourd.', 'déterminant', '« Mon » accompagne le nom « cartable ».'],
  ['Un [camion] passe.', 'nom commun', '« Camion » est un nom commun. Il désigne n’importe quel camion.'],
  ['La [boulangère] prépare le pain.', 'nom commun', '« Boulangère » est un nom commun qui indique le métier d’une personne.'],
  ['Le [chien] court.', 'nom commun', '« Chien » est le nom commun de cet animal. Son nom propre pourrait être « Médor ».'],
  ['Des [escargots] avancent.', 'nom commun', '« Escargots » est un nom commun. Il est précédé de « des ».'],
  ['Un [bateau] quitte le port.', 'nom commun', '« Bateau » est un nom commun qui désigne un objet qui flotte.'],
  ['Le vélo [rouge] avance.', 'adjectif', '« Rouge » précise la couleur du vélo.'],
  ['La [petite] poule picore.', 'adjectif', '« Petite » donne une précision sur la poule.'],
  ['Je prends les crayons [bleus].', 'adjectif', '« Bleus » indique la couleur des crayons.'],
  ['Lina croque une pomme [mûre].', 'adjectif', '« Mûre » donne une précision sur la pomme.'],
  ['Un arbre [immense] cache le soleil.', 'adjectif', '« Immense » dit que l’arbre est très grand.'],
  ['Mon amie [Inès] joue au ballon.', 'nom propre', '« Inès » est le prénom de mon amie, donc un nom propre.'],
  ['Le train arrive à [Lyon].', 'nom propre', '« Lyon » est le nom propre d’une ville.'],
  ['Le chien [Médor] dort près du feu.', 'nom propre', '« Chien » est un nom commun. « Médor » est le nom propre de ce chien.'],
  ['La ville de [Paris] a un grand musée.', 'nom propre', '« Ville » est un nom commun. « Paris » est le nom propre de cette ville.'],
  ['Mon frère [Sami] joue dans la cour.', 'nom propre', '« Sami » est un prénom. Il prend une majuscule, même au milieu de la phrase.'],
  ['[Nous] regardons le ciel.', 'pronom sujet', '« Nous » est un pronom personnel sujet : c’est nous qui regardons.'],
  ['Aujourd’hui, [elle] prépare le goûter.', 'pronom sujet', '« Elle » peut remplacer un nom comme « Jade » : c’est le pronom personnel sujet.'],
  ['Ce matin, [ils] prennent le car.', 'pronom sujet', '« Ils » peut remplacer « les enfants ». C’est le pronom personnel sujet de « prennent ».'],
  ['[Tu] ranges les pinceaux.', 'pronom sujet', '« Tu » indique à qui je parle. Ici, c’est le pronom personnel sujet de « ranges ».'],
  ['Dans le jardin, [vous] plantez des fleurs.', 'pronom sujet', 'Qui plante des fleurs ? « Vous », le pronom personnel sujet.'],
].map(([sentence, type, explain]) => {
  const asks = {
    déterminant: 'Touche le déterminant au début de la phrase.',
    'nom commun': 'Touche le nom commun dans le groupe sujet.',
    adjectif: 'Touche l’adjectif.',
    'nom propre': 'Touche le nom propre.',
    'pronom sujet': 'Touche le pronom personnel sujet.',
  };
  const ask = sentence.startsWith('Maya') ? 'Touche le déterminant qui accompagne « pomme ».' : asks[type];
  return { sentence, ask, explain };
});

const agreements = [
  ['Les … roulent.', 'petites voitures', 'petite voiture', 'petits voitures', '« Les » annonce le pluriel. « Voitures » est féminin : « petites » prend e et s.'],
  ['La … nage.', 'petite tortue', 'petit tortue', 'petites tortues', 'On dit « une tortue » : l’adjectif « petite » est au féminin singulier.'],
  ['Un … arrive.', 'grand chien', 'grande chien', 'grands chiens', '« Chien » est masculin singulier comme son adjectif « grand ».'],
  ['Des … traversent le ciel.', 'oiseaux blancs', 'oiseau blanc', 'oiseaux blanches', 'Des oiseaux : « oiseaux » est masculin pluriel, comme « blancs ».'],
  ['Une … est posée là.', 'chaise verte', 'chaise vert', 'chaises vertes', '« Une chaise » est féminin singulier. On écrit « verte ».'],
  ['Les … avancent.', 'chevaux noirs', 'cheval noir', 'chevaux noir', '« Cheval » devient « chevaux » au pluriel. « Noirs » s’accorde avec « chevaux ».'],
  ['Ce … est bien chaud.', 'manteau neuf', 'manteau neuve', 'manteaux neufs', '« Manteau » est masculin singulier. Écris « neuf ».'],
  ['Ces … poussent au bord du chemin.', 'grandes fleurs', 'grande fleur', 'grands fleurs', '« Fleurs » est féminin pluriel. « Grandes » reçoit les mêmes marques de genre et de nombre.'],
  ['Deux … brillent dans le ciel.', 'étoiles jaunes', 'étoile jaune', 'étoiles jaune', 'Deux étoiles : on écrit un s à la fin de « étoiles » et de « jaunes ».'],
  ['La … joue avec sa mère.', 'jeune chienne', 'jeune chien', 'jeunes chiennes', '« La » indique un seul animal au féminin : « chienne ».'],
  ['Les … tombent sur le chemin.', 'feuilles mortes', 'feuilles morts', 'feuille morte', 'On écrit « mortes » au féminin pluriel, comme « feuilles ».'],
  ['Un … s’ouvre.', 'gros colis', 'grosse colis', 'gros colises', '« Colis » est masculin. Même au singulier, il se termine par un s.'],
  ['Les … sont mûrs.', 'raisins noirs', 'raisin noir', 'raisins noires', '« Raisins » est masculin pluriel, donc « noirs » aussi.'],
  ['Les … ont de la place.', 'grands bateaux', 'grands bateau', 'grand bateaux', '« Bateaux » prend un x et « grands » un s au pluriel.'],
  ['Elle mange une …', 'pomme mûre.', 'pomme mûr.', 'pommes mûres.', '« Une pomme » est féminin singulier : écris « mûre ».'],
].map(([text, right, first, second, explain]) =>
  question(`Complète la phrase avec les bons accords.<br>« ${text} »`,
    silent(right), [silent(first), silent(second)], explain));

const subjectAgreements = [
  ['Les chats … sur le tapis.', 'dorment', 'dort', 'dormez', '« Les chats » se remplace par « ils » : ils dorment.'],
  ['La souris … vers son trou.', 'court', 'courent', 'courez', 'Il n’y a qu’une souris : elle court.'],
  ['Mes voisins … dans le jardin.', 'jardinent', 'jardine', 'jardines', '« Mes voisins » est au pluriel : ils jardinent.'],
  ['Nos deux chiens … près du portail.', 'aboient', 'aboie', 'aboies', 'Plusieurs chiens aboient. Le verbe porte la fin -ent.'],
  ['Vous … le train.', 'attendez', 'attend', 'attendent', 'Avec le sujet « vous », on écrit « attendez ».'],
  ['Ce livre … des dragons.', 'montre', 'montrent', 'montres', 'Le sujet est « ce livre », pas « des dragons ». Un seul livre montre des dragons.'],
  ['Les filles … leur dessin.', 'montrent', 'montre', 'montrez', '« Les filles » peut être remplacé par « elles » : elles montrent.'],
  ['Mon frère et ma sœur … leur goûter.', 'préparent', 'prépare', 'préparez', 'Le frère et la sœur forment un sujet pluriel : ils préparent.'],
  ['Tu … une histoire.', 'racontes', 'raconte', 'racontent', 'Avec « tu », on écrit « racontes » avec un s.'],
  ['Ce matin, papa … dans la cuisine.', 'chante', 'chantent', 'chantez', '« Ce matin » dit quand. Le sujet est « papa » : il chante.'],
  ['Dans le pré, les chevaux … très vite.', 'galopent', 'galope', 'galopes', 'Repère le sujet « les chevaux ». Il est au pluriel : « galopent ».'],
  ['Nous … la boîte de jeux.', 'ouvrons', 'ouvrez', 'ouvrent', 'Le sujet « nous » commande la forme « ouvrons ».'],
  ['Le bruit des trains … le bébé.', 'réveille', 'réveillent', 'réveilles', 'C’est « le bruit » qui réveille le bébé. « Des trains » précise quel bruit.'],
  ['Les carottes du jardin … dans la soupe.', 'cuisent', 'cuit', 'cuisez', 'Le sujet est le groupe « les carottes du jardin » : elles cuisent.'],
  ['Les pommes … encore dans le panier.', 'sont', 'est', 'êtes', 'Les pommes sont plusieurs : on écrit « elles sont ».'],
].map(([text, right, first, second, explain]) =>
  question(`Quel verbe s’accorde avec le sujet ?<br>« ${text} »`,
    silent(right), [silent(first), silent(second)], explain));

const complements = [
  ['Zoé dessine [un cerf-volant].', 'ce que Zoé dessine', 'C’est « un cerf-volant » que Zoé dessine.'],
  ['Les élèves regardent [un dessin animé].', 'ce que les élèves regardent', '« Un dessin animé » complète « regardent » : c’est ce qu’ils regardent.'],
  ['Le chien ronge [son os].', 'ce que le chien ronge', '« Son os » précise ce que le chien ronge.'],
  ['Mercredi, Lina répare [son vélo].', 'ce que Lina répare', 'Lina répare « son vélo ». « Mercredi » dit seulement quand.'],
  ['Dans la cuisine, Omar épluche [les pommes].', 'ce qu’Omar épluche', '« Les pommes » précise ce qu’Omar épluche.'],
  ['La boulangère prépare [des baguettes].', 'ce que la boulangère prépare', 'Ce sont les baguettes que la boulangère prépare.'],
  ['Mina boit [de la soupe].', 'ce que Mina boit', 'Mina boit « de la soupe ». Le groupe commence par « de ».'],
  ['Après l’école, Tom lit [un album].', 'ce que Tom lit', 'Le groupe « un album » indique ce que Tom lit.'],
  ['Dans la cour, Noé cherche [sa bille bleue].', 'ce que Noé cherche', 'On cherche sa bille bleue. « Dans la cour » indique le lieu.'],
  ['Papa ouvre [les volets].', 'ce que papa ouvre', '« Les volets » complète le verbe « ouvre ».'],
  ['Jade a cueilli [des fleurs jaunes].', 'ce que Jade a cueilli', 'Tout le groupe « des fleurs jaunes » dit ce que Jade a cueilli.'],
  ['Les hirondelles attrapent [des insectes].', 'ce que les hirondelles attrapent', '« Des insectes » dit ce qu’attrapent les hirondelles.'],
  ['Lina arrose [les plantes du balcon].', 'ce que Lina arrose', 'Lina arrose « les plantes du balcon ». Le balcon précise quelles plantes.'],
  ['Sami regarde [les nuages] par la fenêtre.', 'ce que Sami regarde', 'Sami regarde les nuages. « Par la fenêtre » explique comment il les voit.'],
  ['Une tortue mange [une feuille de salade].', 'ce que la tortue mange', 'La tortue mange « une feuille de salade » : ces mots complètent le verbe.'],
].map(([sentence, target, explain]) => ({ sentence, explain, ask: `Touche tout le groupe qui dit ${target}.` }));

export default chapter('grammaire', 5, 'Les mots dans la phrase', 'chapters', [
  lesson('grammaire-verbe', 'Repérer le verbe', 'target', 'tagger', { items: verbs, count: 6 }),
  lesson('grammaire-sujet', 'Repérer le groupe sujet', 'group', 'tagger', { items: subjects, count: 6 }),
  lesson('grammaire-complement', 'Repérer ce qui complète le verbe', 'target', 'tagger', { items: complements, count: 6 }),
  lesson('grammaire-natures', 'Noms, pronoms, déterminants et adjectifs', 'chapters', 'tagger', { items: classes, count: 6 }),
  lesson('grammaire-accords', 'Accorder le groupe du nom', 'pen', 'quiz', { questions: agreements, count: 6 }),
  lesson('grammaire-accord-verbe', 'Accorder le verbe avec le sujet', 'pen', 'quiz', { questions: subjectAgreements, count: 6 }),
]);
