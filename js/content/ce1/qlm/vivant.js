import { chapitre, dessin, quiz, tri } from './outils.js';

const plante = dessin('Une plante. La flèche désigne les petites branches sous la terre.', `
  <rect x="36" y="77" width="198" height="37" rx="8" fill="#795548"/>
  <path d="M136 82V25" stroke="#21703e" stroke-width="6"/>
  <path d="M136 58Q104 56 98 37Q125 35 136 58M137 46Q160 20 175 28Q170 47 137 46" fill="#43a056"/>
  <path d="M136 79v10l-18 17m18-17l16 16m-16-16v22" fill="none" stroke="#ffe0a6" stroke-width="3"/>
  <path d="M195 98h-31m8-6l-8 6 8 6" fill="none" stroke="#fff" stroke-width="3"/>
`);

const vivant = tri('ce1-q-vivant-tri', 'Vivant ou non vivant ?', 'leaf', 'Reconnaître le vivant',
  'Quels êtres sont vivants ?', ['Être vivant', 'Non vivant'], [
    ['Un escargot', 0, 'Un escargot est un animal. Il se nourrit et grandit.'],
    ['Un caillou', 1, 'Un caillou ne se nourrit pas et ne grandit pas comme un animal.'],
    ['Un chêne', 0, 'Même s’il ne se déplace pas, le chêne grandit : c’est un arbre vivant.'],
    ['Une voiture', 1, 'Une voiture peut rouler, mais c’est une machine.'],
    ['Un poisson rouge', 0, 'Un poisson est un animal qui vit dans l’eau.'],
    ['Un bonhomme de neige', 1, 'Il peut fondre, mais il n’a jamais été vivant.'],
    ['Un enfant', 0, 'Un enfant respire, se nourrit et grandit.'],
    ['Un bouquet dessiné', 1, 'Un dessin de bouquet représente des fleurs. Le dessin ne vit pas.'],
    ['Un champignon qui pousse', 0, 'Un champignon grandit : c’est un être vivant.'],
    ['Un nuage', 1, 'Un nuage se déplace, mais il est fait de gouttes d’eau ou de glace.'],
    ['Un haricot qui germe', 0, 'Une jeune plante commence à pousser.'],
    ['Un chat en peluche', 1, 'La peluche ressemble à un chat. Elle ne respire pas.'],
    ['Une fourmi', 0, 'Une fourmi est un animal, même si elle est toute petite.'],
    ['Une plume tombée et sèche', 1, 'La plume vient d’un être vivant, mais elle ne vit pas toute seule.'],
    ['Une mousse qui pousse sur un mur', 0, 'Cette mousse est une petite plante qui pousse sur le mur.'],
  ]);

const grandir = quiz('ce1-q-vivant-grandir', 'Grandir et se nourrir', 'leaf', 'Besoins, croissance et milieux', [
  ['Que montre la flèche ?', ['Les racines', 'Les feuilles', 'La tige'], 'Les racines fixent la plante au sol. Elles y prennent de l’eau.', plante],
  ['Quelle partie porte les feuilles ?', ['La tige', 'La graine', 'La racine'], 'La tige soutient les feuilles.'],
  ['Que donne-t-on à une plante en pot qui manque d’eau ?', ['De l’eau', 'Du sel', 'Du sirop'], 'La plante a besoin d’eau pour pousser.'],
  ['Où placer une plante verte qui a besoin de lumière ?', ['Près d’une fenêtre', 'Dans un carton fermé', 'Dans un placard fermé'], 'La lumière aide la plante verte à se nourrir et à grandir.'],
  ['Une petite racine sort du haricot. Que fait la graine ?', ['Elle germe', 'Elle fleurit', 'Elle se dessèche'], 'Germer, c’est commencer à donner une nouvelle plante.'],
  ['Que devient un têtard de grenouille en grandissant ?', ['Une grenouille', 'Un poisson', 'Un escargot'], 'Le têtard grandit et se transforme : des pattes apparaissent.'],
  ['De quoi sort un poussin ?', ['D’un œuf', 'D’une graine', 'D’une coquille d’escargot'], 'Le poussin se développe dans un œuf de poule.'],
  ['Que fait le bourdon sur une fleur ?', ['Il y cherche de la nourriture', 'Il y plante une graine', 'Il y creuse un tunnel'], 'Il peut récolter le nectar et le pollen de la fleur.'],
  ['Que peut manger un lapin dans un pré ?', ['De l’herbe', 'Des cailloux', 'Du sable'], 'Le lapin mange des végétaux. L’herbe en fait partie.'],
  ['Que chasse une chouette ?', ['Une souris', 'Un gland', 'Une marguerite'], 'La chouette peut se nourrir de petits animaux comme les souris.'],
  ['Où un poisson rouge peut-il vivre ?', ['Dans de l’eau douce', 'Sur une branche sèche', 'Sous un tas de feuilles sèches'], 'Un poisson rouge vit dans l’eau douce.'],
  ['Où peut-on observer des vers de terre ?', ['Dans la terre humide', 'Dans la neige fraîche', 'Sur un mur en verre'], 'Les vers de terre creusent des galeries dans le sol.'],
  ['Puceron puis coccinelle : qui mange qui ?', ['La coccinelle mange le puceron', 'Le puceron mange la coccinelle', 'Ils se mangent toujours entre eux'], 'Certaines coccinelles chassent les pucerons pour se nourrir.'],
  ['Que peut donner un pépin de pomme s’il germe et grandit ?', ['Un pommier', 'Une pomme déjà mûre', 'Un haricot'], 'Le pépin est une graine. Il peut donner un jeune pommier.'],
  ['Pour comparer deux graines avec et sans eau, que garde-t-on pareil ?', ['Le lieu et la chaleur', 'Rien du tout', 'Seulement le nom des pots'], 'On change seulement l’eau pour voir son effet sur les graines.'],
]);

const sante = quiz('ce1-q-vivant-sante', 'Prendre soin de son corps', 'heart', 'Croissance, alimentation et hygiène', [
  ['Quel outil mesure ta taille quand tu te tiens debout ?', ['Une toise', 'Une balance', 'Un thermomètre'], 'La toise mesure du sol jusqu’au haut de ta tête.'],
  ['Une dent de lait tombe. Qu’est-ce qui peut prendre sa place ?', ['Une dent définitive', 'Un os du bras', 'Une nouvelle dent de lait'], 'Les dents définitives remplacent les dents de lait.'],
  ['Quelle partie plie ton bras ?', ['Le coude', 'Le genou', 'La cheville'], 'Le coude est l’articulation au milieu du bras.'],
  ['Qu’est-ce qui relie le pied à la jambe ?', ['La cheville', 'Le coude', 'Le poignet'], 'La cheville est une articulation. Elle permet de bouger le pied.'],
  ['Tu as soif après un jeu. Que boire ?', ['De l’eau', 'Du sirop pur', 'De l’huile'], 'L’eau est la boisson à choisir quand on a soif.'],
  ['Quel repas contient un féculent, un légume et un légume sec ?', ['Riz, carottes et lentilles', 'Pâtes, brocoli et carottes', 'Riz, lentilles et pois chiches'], 'Le riz est un féculent, la carotte est un légume et les lentilles sont des légumes secs.'],
  ['Lequel est un fruit ?', ['Une poire', 'Une pomme de terre', 'Un morceau de pain'], 'La poire est un fruit. Le pain est fabriqué avec de la farine.'],
  ['Quand te laver les mains, juste avant le déjeuner ou seulement le soir ?', ['Avant le déjeuner', 'Seulement le soir', 'Seulement quand elles sentent mauvais'], 'On lave ses mains avant de manger, même si elles ont l’air propres.'],
  ['Avec quoi bien se laver les mains ?', ['De l’eau et du savon', 'De l’eau et du sucre', 'Un mouchoir sec'], 'On frotte les mains avec de l’eau et du savon, puis on rince.'],
  ['Où tousser si tu n’as pas de mouchoir ?', ['Dans le pli du coude', 'Dans la main d’un ami', 'Vers l’assiette'], 'Le pli du coude aide à limiter les gouttelettes autour de toi.'],
  ['Avec quoi se brosser les dents ?', ['Une brosse et du dentifrice', 'Un peigne et du savon', 'Une serviette seule'], 'La brosse et le dentifrice aident à nettoyer tes dents.'],
  ['Quelle habitude aide à être en forme le matin ?', ['Dormir assez', 'Jouer toute la nuit', 'Se coucher de plus en plus tard'], 'Le sommeil permet au corps de se reposer.'],
  ['Quel jeu fait bouger tout ton corps ?', ['Sauter à la corde', 'Regarder un dessin animé', 'Rester assis pour lire'], 'Sauter fait travailler tes muscles et ton cœur.'],
  ['Lina mesure 120 cm puis 124 cm. Que montrent ces mesures ?', ['Elle a grandi', 'Elle a rétréci', 'Elle a le même âge'], 'Sa taille a augmenté : 124 cm, c’est plus que 120 cm.'],
  ['Tes dents te font mal. À qui en parler ?', ['À un adulte qui peut t’aider', 'À personne', 'Seulement à ta peluche'], 'Un adulte peut t’aider et demander l’avis d’un dentiste.'],
]);

export default chapitre('ce1-q-vivant', 'Les êtres vivants et la santé', 'Le vivant', 'leaf', [vivant, grandir, sante]);
