// Physique-chimie – Chapitre 6 : signaux et information, lumière et ombres, circuit électrique, conducteurs et isolants.
// Hand-written question banks; the shadow scene and the circuit are drawn in SVG.

/* ---------- 1. Signaux et information ---------- */
const SIGNAL_BINS = [
  { id: 'lum', label: 'Signal lumineux', icon: '🚦', desc: 'transmis par de la lumière' },
  { id: 'son', label: 'Signal sonore', icon: '🔊', desc: 'on l\'entend' },
  { id: 'radio', label: 'Signal radio', icon: '📡', desc: 'invisible et inaudible, capté par un appareil' },
];

const SIGNALS = [
  { label: 'Le feu tricolore', icon: '🚦', bin: 'lum', explain: 'On voit la couleur du feu : c\'est un signal <b>lumineux</b>. Vert : je passe ; rouge : je m\'arrête.' },
  { label: 'Le phare au bord de la mer', icon: '🗼', bin: 'lum', explain: 'Le phare envoie des éclats de lumière que les marins voient : signal <b>lumineux</b>.' },
  { label: 'Le clignotant d\'une voiture', icon: '🚘', bin: 'lum', explain: 'Il clignote pour dire « je vais tourner » : signal <b>lumineux</b>.' },
  { label: 'Un message en morse avec une lampe', icon: '🔦', bin: 'lum', explain: 'Des éclats courts et longs de lumière forment un code : signal <b>lumineux</b>.' },
  { label: 'Le panneau vert « Sortie de secours »', icon: '🚪', bin: 'lum', explain: 'Il est éclairé pour qu\'on le voie même dans la fumée : signal <b>lumineux</b>.' },
  { label: 'Le voyant rouge de veille de la télé', icon: '🔴', bin: 'lum', explain: 'Le petit voyant allumé informe que la télé est en veille : signal <b>lumineux</b>.' },
  { label: 'La sirène des pompiers', icon: '🚒', bin: 'son', explain: 'On l\'entend de loin : signal <b>sonore</b>.' },
  { label: 'La sonnerie de fin de cours', icon: '🔔', bin: 'son', explain: 'Elle annonce la récréation à nos oreilles : signal <b>sonore</b>.' },
  { label: 'Le sifflet de l\'arbitre', icon: '😗', bin: 'son', explain: 'Les joueurs l\'entendent et s\'arrêtent : signal <b>sonore</b>.' },
  { label: 'Le signal de l’alarme incendie qu’on entend dans le couloir', bin: 'son', explain: 'Le bruit strident dit « évacuez » : c’est un signal <b>sonore</b>, distinct d’un éventuel voyant lumineux.' },
  { label: 'La corne de brume d\'un bateau', icon: '🛳️', bin: 'son', explain: 'Dans le brouillard, on ne voit rien, mais on entend : signal <b>sonore</b>.' },
  { label: 'Le klaxon', icon: '📯', bin: 'son', explain: 'Il avertit les autres par un son : signal <b>sonore</b>.' },
  { label: 'La liaison entre un téléphone portable et l\'antenne-relais', icon: '📱', bin: 'radio', explain: 'Le portable communique avec l\'antenne-relais par des ondes : signal <b>radio</b>.' },
  { label: 'Le wifi de la box internet', icon: '📶', bin: 'radio', explain: 'Le wifi transporte les données par ondes : signal <b>radio</b>, invisible et silencieux.' },
  { label: 'Le signal transmis de l’émetteur jusqu’à l’antenne du poste de radio', icon: '📻', bin: 'radio', explain: 'L’antenne reçoit une onde <b>radio</b> ; c’est le haut-parleur qui produit ensuite un signal sonore.' },
  { label: 'La liaison entre deux talkies-walkies', icon: '📟', bin: 'radio', explain: 'La voix est envoyée par ondes d\'un appareil à l\'autre : signal <b>radio</b>.' },
  { label: 'Les signaux des satellites GPS', icon: '🛰️', bin: 'radio', explain: 'Les satellites envoient des ondes radio que le GPS capte, même à travers le vide de l\'espace : signal <b>radio</b>.' },
];

const SIGNAL_QUIZ = [
  { kind: 'mcq', prompt: 'Un phare envoie des éclats de lumière à un marin. Quel est l\'<b>émetteur</b> ?', choices: ['Le phare', 'L\'œil du marin', 'La mer', 'Le bateau'], answer: 0,
    explain: 'L\'<b>émetteur</b> envoie le signal : c\'est le phare. Le <b>récepteur</b> est l\'œil du marin.' },
  { kind: 'mcq', prompt: 'L\'arbitre siffle une faute. Quel est le <b>récepteur</b> du signal ?', choices: ['Les oreilles des joueurs', 'Le sifflet', 'Le ballon', 'Le terrain'], answer: 0,
    explain: 'Le sifflet émet le son ; les <b>oreilles</b> des joueurs le reçoivent.' },
  { kind: 'mcq', prompt: 'Le son peut-il se propager dans le vide de l\'espace ?', choices: ['Non, il lui faut de la matière (air, eau…)', 'Oui, comme la lumière', 'Oui, mais plus lentement', 'Seulement près de la Terre'], answer: 0,
    explain: 'Le son a besoin de <b>matière</b> pour voyager. Dans le vide, aucun son ne passe.' },
  { kind: 'mcq', prompt: 'Dans l\'espace, deux astronautes en sortie communiquent…', choices: ['par radio', 'en criant très fort', 'en sifflant', 'par le son de leurs pas'], answer: 0,
    explain: 'Le son ne traverse pas le vide, mais les <b>ondes radio</b> si : ils utilisent une radio dans leur casque.' },
  { kind: 'mcq', prompt: 'La télécommande de la télévision envoie une lumière invisible (infrarouge). Quel est le récepteur ?', choices: ['Le capteur de la télévision', 'La télécommande', 'L\'œil de l\'utilisateur', 'La pile'], answer: 0,
    explain: 'La télécommande est l\'<b>émetteur</b> ; le petit capteur de la télé est le <b>récepteur</b>.' },
  { kind: 'mcq', prompt: 'À quoi sert un signal ?', choices: ['À transmettre une information', 'À produire de l\'énergie', 'À faire du bruit pour rien', 'À éclairer une pièce'], answer: 0,
    explain: 'Un signal <b>transporte une information</b> d\'un émetteur vers un récepteur.' },
  { kind: 'mcq', prompt: 'Pour qu\'un message en morse soit compris, l\'émetteur et le récepteur doivent…', choices: ['connaître le même code', 'avoir la même taille', 'être dans la même pièce', 'utiliser la même couleur'], answer: 0,
    explain: 'Les signaux courts et longs ne veulent dire quelque chose que si les deux connaissent le même <b>code</b>.' },
  { kind: 'mcq', prompt: 'Pourquoi une ambulance utilise-t-elle à la fois une sirène et un gyrophare ?', choices: ['Pour être entendue et vue de tous', 'Parce que la sirène éclaire', 'Pour faire de la musique', 'Parce que le gyrophare fait du bruit'], answer: 0,
    explain: 'Le signal <b>sonore</b> s\'entend même au coin de la rue ; le signal <b>lumineux</b> se voit même si on porte un casque.' },
  { kind: 'mcq', prompt: 'Au feu rouge, quelle information reçoit le conducteur ?', choices: ['Il doit s\'arrêter', 'Il peut passer', 'Il doit klaxonner', 'Il doit accélérer'], answer: 0,
    explain: 'Au feu <b>rouge</b>, le conducteur doit s\'arrêter. Au jaune fixe, il doit aussi s\'arrêter, sauf si l\'arrêt ne peut plus se faire en sécurité.' },
  { kind: 'mcq', prompt: 'Dans un circuit de sonnette, on appuie sur un bouton pour faire passer le courant. Quel signal arrive à la sonnette ?', choices: ['Un signal électrique', 'Un signal lumineux', 'Un signal radio', 'Un signal sonore'], answer: 0,
    explain: 'La sonnette reçoit un <b>signal électrique</b> dans ses fils lorsqu\'on appuie. Elle émet ensuite un signal sonore.' },
  { kind: 'mcq', prompt: 'Lequel de ces signaux peut traverser le vide de l\'espace ?', choices: ['Un signal radio', 'Un signal sonore', 'Le son d\'une cloche', 'Le bruit d\'un moteur'], answer: 0,
    explain: 'Les <b>signaux radio</b> (et la lumière) traversent le vide : c\'est ainsi qu\'on communique avec les satellites.' },
];

/* ---------- 2. Lumière et ombres ---------- */
const SHADOW_SVG = `
  <polygon points="130,72 275,30 275,170 130,128" fill="#dfe6e9"/>
  <path d="M30 100 L275 30 M30 100 L275 170" stroke="#fdcb6e" stroke-width="3" stroke-dasharray="7 5"/>
  <path d="M30 100 L95 100" stroke="#fdcb6e" stroke-width="3"/><path d="M87 94 L97 100 L87 106" fill="none" stroke="#e17055" stroke-width="3"/>
  <circle cx="30" cy="100" r="15" fill="#ffeaa7" stroke="#e17055" stroke-width="3"/>
  <path d="M30 78 v-8 M30 122 v8 M8 100 h-6 M14 84 l-6 -6 M14 116 l-6 6" stroke="#e17055" stroke-width="3"/>
  <circle cx="135" cy="100" r="28" fill="#b2bec3" stroke="#2d3436" stroke-width="3"/>
  <path d="M135 72 A28 28 0 0 1 135 128 Z" fill="#2d3436" opacity=".8"/>
  <rect x="275" y="8" width="10" height="186" fill="#fff" stroke="#636e72" stroke-width="2"/>
  <rect x="275" y="30" width="10" height="140" fill="#2d3436"/>
`;

const SHADOW_QUIZ = [
  { kind: 'mcq', prompt: 'Lequel de ces objets est une <b>source primaire</b> de lumière (il produit sa propre lumière) ?', choices: ['Le Soleil', 'La Lune', 'Un miroir', 'Une feuille blanche'], answer: 0,
    explain: 'Le <b>Soleil</b> produit sa lumière. La Lune, le miroir et la feuille renvoient seulement la lumière qu\'ils reçoivent.' },
  { kind: 'mcq', prompt: 'La Lune brille la nuit. Est-ce une source primaire de lumière ?', choices: ['Non, c\'est un objet diffusant éclairé par le Soleil', 'Oui, elle produit sa lumière', 'Oui, mais seulement la nuit', 'Non, car elle est trop loin'], answer: 0,
    explain: 'La Lune ne produit pas de lumière : elle <b>diffuse</b> la lumière du Soleil, comme un mur éclairé.' },
  { kind: 'mcq', prompt: 'Dans le noir complet, je ne vois pas mon livre. Pourquoi ?', choices: ['Aucune lumière ne part du livre vers mes yeux', 'Mes yeux n\'envoient plus de rayons', 'Le livre a disparu', 'Le livre est trop lourd'], answer: 0,
    explain: 'Pour voir un objet, il faut que de la <b>lumière</b> venant de lui entre dans l\'œil. Le livre n\'est pas une source : sans lumière, il ne renvoie rien.' },
  { kind: 'mcq', prompt: 'Dans un milieu transparent et homogène, la lumière se propage…', choices: ['en ligne droite', 'en zigzag', 'en faisant des cercles', 'seulement vers le bas'], answer: 0,
    explain: 'La lumière se propage <b>en ligne droite</b> : c\'est pour ça qu\'on la dessine avec un rayon (un trait droit fléché).' },
  { kind: 'mcq', prompt: 'Comment représente-t-on le trajet de la lumière sur un schéma ?', choices: ['Par un trait droit avec une flèche (un rayon)', 'Par une ligne ondulée', 'Par un point', 'Par un cercle'], answer: 0,
    explain: 'Un <b>rayon lumineux</b> : un trait droit, avec une flèche dans le sens de la lumière, de la source vers l\'objet.' },
  { kind: 'mcq', prompt: 'La partie d\'un objet <b>non éclairée</b> par la source s\'appelle…', choices: ['l\'ombre propre', 'l\'ombre portée', 'la source', 'le rayon'], answer: 0,
    explain: 'L\'<b>ombre propre</b> est sur l\'objet lui-même, du côté opposé à la source.' },
  { kind: 'mcq', prompt: 'La zone sombre que l\'objet crée sur le sol ou sur un écran s\'appelle…', choices: ['l\'ombre portée', 'l\'ombre propre', 'la zone éclairée', 'la pénombre de la lampe'], answer: 0,
    explain: 'L\'objet bloque la lumière : derrière lui, sur l\'écran, se forme l\'<b>ombre portée</b>.' },
  { kind: 'mcq', prompt: 'À midi en été, le Soleil est haut dans le ciel. Mon ombre portée est…', choices: ['courte', 'très longue', 'inexistante', 'devant moi quand je regarde le Soleil'], answer: 0,
    explain: 'Plus la source est <b>haute</b>, plus l\'ombre portée est <b>courte</b>. Le soir, le Soleil est bas : les ombres s\'allongent.' },
  { kind: 'mcq', prompt: 'La lampe est à gauche de l\'objet. De quel côté se trouve l\'ombre portée ?', choices: ['À droite de l\'objet', 'À gauche de l\'objet', 'Au-dessus de la lampe', 'Partout autour'], answer: 0,
    explain: 'L\'ombre portée est toujours du côté <b>opposé à la source</b> de lumière.' },
  { kind: 'mcq', prompt: 'On rapproche la lampe de l\'objet (l\'écran ne bouge pas). L\'ombre portée sur l\'écran…', choices: ['grandit', 'rétrécit', 'ne change pas', 'disparaît'], answer: 0,
    explain: 'Plus la source est <b>proche</b> de l\'objet, plus celui-ci cache de lumière : l\'ombre portée <b>grandit</b> (c\'est le truc des ombres chinoises).' },
  { kind: 'mcq', prompt: 'Une vitre bien propre éclairée par une lampe…', choices: ['ne donne presque pas d\'ombre : elle est transparente', 'donne une ombre très noire', 'produit sa propre lumière', 'arrête toute la lumière'], answer: 0,
    explain: 'La vitre est <b>transparente</b> : la lumière la traverse. Seuls les objets <b>opaques</b> donnent une ombre bien noire.' },
  { kind: 'mcq', prompt: 'Lequel de ces objets est <b>opaque</b> ?', choices: ['Un livre', 'Une vitre', 'De l\'eau limpide', 'Une feuille de plastique transparent'], answer: 0,
    explain: 'Un objet <b>opaque</b> ne laisse pas passer la lumière : le livre.' },
  { kind: 'mcq', prompt: 'On voit le faisceau d\'une lampe de poche dans la fumée ou la poussière. Qu\'est-ce que cela montre ?', choices: ['Que la lumière se propage en ligne droite', 'Que la lumière tourne', 'Que la fumée produit de la lumière', 'Que la lumière est un gaz'], answer: 0,
    explain: 'La poussière diffuse un peu de lumière vers nos yeux et révèle un faisceau bien <b>droit</b>.' },
  { kind: 'mcq', prompt: 'Lequel de ces objets n\'est <b>pas</b> une source primaire de lumière ?', choices: ['Un écran de télévision éteint', 'Une bougie allumée', 'Une étoile', 'Une lampe allumée'], answer: 0,
    explain: 'Un écran <b>éteint</b> ne produit pas de lumière ; il ne fait que renvoyer celle de la pièce.' },
  { kind: 'mcq', prompt: 'Le soir, le Soleil est bas sur l\'horizon. Les ombres des arbres sont…', choices: ['très longues', 'très courtes', 'inexistantes', 'du côté du Soleil'], answer: 0,
    explain: 'Source <b>basse</b> → ombre portée <b>longue</b>, du côté opposé au Soleil.' },
  { kind: 'mcq', prompt: 'Comment la lumière va-t-elle de la lampe à mes yeux quand je regarde une pomme éclairée ?', choices: ['Lampe → pomme → œil', 'Œil → pomme → lampe', 'Œil → lampe → pomme', 'Pomme → lampe → œil'], answer: 0,
    explain: 'La lumière part de la <b>source</b> (lampe), éclaire la pomme qui la <b>diffuse</b>, puis elle entre dans l\'<b>œil</b>. L\'œil n\'envoie rien !' },
];

/* ---------- 3. Le circuit électrique ---------- */
const CIRCUIT_SVG = `
  <path d="M40 92 V60 H162 M198 60 H320 V112 M320 152 V210 H40 V152" fill="none" stroke="#2d3436" stroke-width="4" stroke-linejoin="round"/>
  <rect x="22" y="92" width="36" height="60" rx="6" fill="#fdcb6e" stroke="#2d3436" stroke-width="3"/>
  <rect x="34" y="86" width="12" height="7" fill="#636e72"/>
  <text x="64" y="104" font-size="16" font-weight="bold" fill="#d63031">+</text><text x="64" y="150" font-size="18" font-weight="bold" fill="#2d3436">−</text>
  <rect x="160" y="54" width="40" height="14" rx="3" fill="#b2bec3" stroke="#2d3436" stroke-width="2"/>
  <circle cx="180" cy="36" r="18" fill="#fff" stroke="#2d3436" stroke-width="3"/>
  <path d="M172 50 L176 32 Q180 26 184 32 L188 50" fill="none" stroke="#636e72" stroke-width="2"/>
  <circle cx="320" cy="112" r="5" fill="#2d3436"/><circle cx="320" cy="152" r="5" fill="#2d3436"/>
  <path d="M320 152 L346 120" stroke="#2d3436" stroke-width="5" stroke-linecap="round"/>
`;

const CIRCUIT_QUIZ = [
  { kind: 'mcq', prompt: 'Pour qu\'une lampe s\'allume, le circuit doit être…', choices: ['fermé : une boucle sans coupure', 'ouvert', 'coupé en deux', 'sans pile'], answer: 0,
    explain: 'Le courant ne circule que dans une <b>boucle fermée</b> : pile → fil → lampe → fil → retour à la pile.' },
  { kind: 'mcq', prompt: 'Dans un circuit à une seule boucle, l\'interrupteur est ouvert. La lampe est…', choices: ['éteinte, car le circuit est ouvert', 'allumée', 'allumée à moitié', 'cassée'], answer: 0,
    explain: 'Un interrupteur <b>ouvert</b> coupe la boucle : le courant ne passe plus, la lampe est éteinte.' },
  { kind: 'mcq', prompt: 'Dans un circuit simple, quel élément fournit l\'énergie électrique ?', choices: ['La pile (le générateur)', 'La lampe', 'L\'interrupteur', 'Le fil'], answer: 0,
    explain: 'La <b>pile</b> est le <b>générateur</b> : elle fournit l\'énergie électrique au circuit.' },
  { kind: 'mcq', prompt: 'Combien de bornes possède une pile ?', choices: ['Deux : une borne + et une borne −', 'Une seule', 'Trois', 'Aucune'], answer: 0,
    explain: 'Une pile a <b>deux bornes</b>, + et −. Il faut relier les deux pour fermer le circuit.' },
  { kind: 'mcq', prompt: 'On relie directement les deux bornes d\'une pile avec un simple fil, sans lampe. C\'est…', choices: ['un court-circuit : la pile chauffe, c\'est dangereux', 'un circuit normal et sans risque', 'une façon de recharger la pile', 'un circuit ouvert'], answer: 0,
    explain: 'C\'est un <b>court-circuit</b> : le fil et la pile chauffent, la pile s\'abîme, on peut se brûler. À ne jamais faire !' },
  { kind: 'mcq', prompt: 'Peut-on faire des expériences avec les prises électriques de la maison ?', choices: ['Non, jamais : le courant du secteur peut tuer', 'Oui, comme avec une pile', 'Oui, avec des gants en laine', 'Oui, si on a les mains mouillées'], answer: 0,
    explain: 'Le <b>secteur</b> (230 V) est très dangereux : risque d\'<b>électrocution</b>. On expérimente seulement avec des piles.' },
  { kind: 'mcq', prompt: 'Dans un circuit à une seule boucle, le filament de la lampe se casse. Que se passe-t-il ?', choices: ['Le courant ne passe plus : le circuit est ouvert', 'Le courant passe mieux', 'La pile se recharge', 'La lampe brille encore'], answer: 0,
    explain: 'Le filament cassé fait une <b>coupure</b> dans la boucle : le circuit est ouvert.' },
  { kind: 'mcq', prompt: 'Pourquoi les fils électriques sont-ils entourés de plastique ?', choices: ['Le plastique est isolant : il protège des contacts', 'Pour que le courant passe plus vite', 'Pour faire joli seulement', 'Parce que le plastique produit l\'électricité'], answer: 0,
    explain: 'Le cuivre à l\'intérieur est <b>conducteur</b>, la gaine en plastique est <b>isolante</b> : elle évite les courts-circuits et les électrocutions.' },
  { kind: 'mcq', prompt: 'Deux lampes sont branchées l\'une après l\'autre dans une seule boucle. On dévisse une lampe. L\'autre…', choices: ['s\'éteint aussi', 'brille plus fort', 'ne change pas', 'explose'], answer: 0,
    explain: 'Dans une seule boucle (en <b>série</b>), si on enlève une lampe, la boucle est ouverte : tout s\'éteint.' },
  { kind: 'mcq', prompt: 'On ferme l\'interrupteur d\'un circuit pile-lampe en bon état. La lampe…', choices: ['s\'allume', 'reste éteinte', 'clignote forcément', 'se met à tourner'], answer: 0,
    explain: 'Interrupteur <b>fermé</b> = la boucle est complète : le courant circule et la lampe s\'allume.' },
  { kind: 'mcq', prompt: 'Pourquoi ne faut-il jamais toucher un appareil électrique branché avec les mains mouillées ?', choices: ['L\'eau du robinet conduit le courant : risque d\'électrocution', 'L\'eau abîme seulement l\'appareil', 'Parce que l\'appareil serait glissant', 'Il n\'y a aucun danger'], answer: 0,
    explain: 'L\'eau du robinet contient des sels dissous qui la rendent <b>conductrice</b> : le courant pourrait traverser le corps.' },
  { kind: 'mcq', prompt: 'Dans une lampe de poche, à quoi sert le bouton ?', choices: ['C\'est un interrupteur : il ouvre ou ferme le circuit', 'C\'est une deuxième pile', 'Il produit la lumière', 'Il refroidit la lampe'], answer: 0,
    explain: 'Le bouton est un <b>interrupteur</b> : il permet de fermer la boucle (la lampe s\'allume) ou de l\'ouvrir (elle s\'éteint).' },
  { kind: 'mcq', prompt: 'Une pile, une lampe et deux fils : la lampe est reliée par ses deux bornes à la <b>même</b> borne de la pile. La lampe…', choices: ['reste éteinte : la boucle ne passe pas par les deux bornes de la pile', 'brille normalement', 'brille plus fort', 'fait un court-circuit'], answer: 0,
    explain: 'Pour fermer le circuit, il faut aller de la borne <b>+</b> à la borne <b>−</b> en passant par la lampe.' },
  { kind: 'mcq', prompt: 'Une pile plate de 4,5 V utilisée en classe est-elle dangereuse pour la peau ?', choices: ['Non, sa tension est faible, mais il ne faut pas la court-circuiter', 'Oui, elle électrocute', 'Oui, plus qu\'une prise', 'Non, et on peut la jeter à la poubelle'], answer: 0,
    explain: 'Une pile de <b>4,5 V</b> ne présente pas de danger d\'électrocution, contrairement au secteur (230 V). Mais un court-circuit la fait chauffer, et une pile usée se dépose dans un bac de collecte.' },
];

/* ---------- 4. Conducteurs et isolants ---------- */
const COND_BINS = [
  { id: 'cond', label: 'Conducteur', icon: '⚡', desc: 'laisse passer le courant ; la lampe peut s\'allumer' },
  { id: 'iso', label: 'Isolant', icon: '🚫', desc: 's\'oppose au passage du courant' },
];

const COND_ITEMS = [
  { label: 'Un clou en fer', icon: '🔩', bin: 'cond', explain: 'Le fer est un métal : <b>conducteur</b>. Tous les métaux laissent passer le courant.' },
  { label: 'Un trombone en métal', icon: '📎', bin: 'cond', explain: 'Il est en acier, un métal : <b>conducteur</b>.' },
  { label: 'Du papier d\'aluminium', icon: '🌯', bin: 'cond', explain: 'L\'aluminium est un métal : <b>conducteur</b>.' },
  { label: 'Un fil de cuivre', icon: '🧵', bin: 'cond', explain: 'Le cuivre est un excellent <b>conducteur</b> : c\'est lui qu\'on trouve dans les fils électriques.' },
  { label: 'Une pièce de monnaie', icon: '🪙', bin: 'cond', explain: 'Elle est en métal : <b>conducteur</b>.' },
  { label: 'Une clé en métal', icon: '🔑', bin: 'cond', explain: 'Métal = <b>conducteur</b>.' },
  { label: 'Une cuillère en inox', icon: '🥄', bin: 'cond', explain: 'L\'inox est un acier, donc un métal : <b>conducteur</b>.' },
  { label: 'Une bague en or', icon: '💍', bin: 'cond', explain: 'L\'or est un métal : <b>conducteur</b>.' },
  { label: 'Une règle en plastique', icon: '📏', bin: 'iso', explain: 'Le plastique ne laisse pas passer le courant : <b>isolant</b>.' },
  { label: 'Une gomme', icon: '🧽', bin: 'iso', explain: 'Le caoutchouc de la gomme est <b>isolant</b>.' },
  { label: 'Un bouchon en liège', icon: '🍾', bin: 'iso', explain: 'Le liège est <b>isolant</b>.' },
  { label: 'Un bâtonnet en bois sec', icon: '🪵', bin: 'iso', explain: 'Le bois sec est <b>isolant</b>.' },
  { label: 'Une bille en verre', icon: '🔮', bin: 'iso', explain: 'Le verre est <b>isolant</b>.' },
  { label: 'Un élastique', icon: '➰', bin: 'iso', explain: 'Le caoutchouc est <b>isolant</b> : on en met sur les manches d\'outils d\'électricien.' },
  { label: 'Une feuille de papier sèche', icon: '📄', bin: 'iso', explain: 'Le papier sec est <b>isolant</b>.' },
  { label: 'La gaine plastique d\'un fil électrique', icon: '🔌', bin: 'iso', explain: 'La gaine est là justement parce qu\'elle est <b>isolante</b> : elle protège des contacts.' },
  { label: 'Un morceau de tissu en laine sec', icon: '🧶', bin: 'iso', explain: 'La laine sèche est <b>isolante</b>.' },
];

const Q = (prompt, choices, explain) => ({ kind: 'mcq', prompt, choices, answer: 0, explain });

// Applications drawn from the former technology bank.
const DEVICE_DOCS = [
  {
    title: 'Une lampe qui réagit à l’obscurité',
    text: 'Une lampe de jardin mesure la luminosité avec un capteur. Sa carte programmable compare la valeur reçue à un seuil. Elle commande une LED : allumée si la mesure est inférieure à 30 lux, éteinte sinon.',
    questions: [
      Q('Quel composant fournit l’information sur la lumière ambiante ?', ['Le capteur de luminosité', 'La LED', 'La carte qui compare la mesure au seuil'],
        'Le capteur mesure ; la carte utilise la mesure ; la LED produit la lumière.'),
      Q('Que commande la carte pour une mesure de 30 ?', ['Éteindre la LED', 'Allumer la LED', 'Garder l’état précédent de la LED'],
        'La mesure doit être <b>strictement</b> inférieure à 30 pour allumer la LED. À 30, on exécute « sinon ».'),
      Q('Avec quelle modification la lampe s’allumerait-elle aussi pour une mesure de 35 ?', ['Allumer si la mesure est inférieure à 40', 'Allumer si la mesure est inférieure à 20', 'Allumer si la mesure vaut exactement 30'],
        '35 est inférieur à 40. Relever le seuil change les valeurs pour lesquelles la condition est vraie.'),
    ],
  },
  {
    title: 'Un distributeur de savon sans contact',
    text: 'Un capteur détecte une main devant le distributeur. La carte exécute le programme suivant : attendre une main, actionner la pompe pendant 1 seconde, attendre le retrait de la main, puis recommencer.',
    questions: [
      Q('Quelle pièce agit sur le savon ?', ['La pompe', 'Le capteur', 'La carte qui exécute le programme'],
        'La pompe met le savon en mouvement : c’est un <b>actionneur</b>. Le capteur fournit une information.'),
      Q('Pourquoi attendre que la main soit retirée ?', ['Pour éviter plusieurs doses de suite si la main reste en place', 'Pour que la pompe continue à tourner après la première seconde', 'Pour détecter si le réservoir est plein'],
        'Le retrait de la main est nécessaire avant une nouvelle détection. La pompe ne redémarre donc pas tant que la main reste là.'),
      Q('Quelle trace correspond à une utilisation normale ?', ['Main détectée → pompe active 1 s → pompe arrêtée, main retirée', 'Pompe active 1 s → main détectée → attente du retrait', 'Main détectée → attente du retrait → pompe active 1 s'],
        'Le programme déclenche la pompe dès qu’il détecte la main et attend le retrait après la dose.'),
    ],
  },
  {
    title: 'Un signal pour traverser',
    text: 'Dans cet exemple, un bouton transmet la demande d’un piéton. La carte attend la fin de la phase de circulation, puis commande un voyant et un haut-parleur.',
    questions: [
      Q('Quel élément signale qu’un piéton veut traverser ?', ['Le bouton', 'Le voyant', 'Le haut-parleur'], 'L’appui fournit une information à la carte.'),
      Q('Quel actionneur aide une personne qui ne voit pas le voyant ?', ['Le haut-parleur', 'Le bouton', 'La carte'], 'Le haut-parleur transforme l’énergie électrique en signal sonore.'),
      Q('Dans quel ordre l’information circule-t-elle ?', ['Bouton → carte → voyant et haut-parleur', 'Carte → bouton → haut-parleur', 'Voyant → haut-parleur → bouton'], 'L’entrée fournit l’information, la carte la traite, les actionneurs produisent les signaux.'),
    ],
  },
];

const DEVICE_EXTENSIONS = [
  {
    title: 'Réinvestissement : programmer l’arrosage d’une serre',
    text: 'En mode automatique, une carte lit un capteur d’humidité toutes les minutes. Si la terre est sèche, elle démarre une petite pompe pendant 2 secondes. En mode manuel, le jardinier doit utiliser un bouton pour démarrer la pompe.',
    questions: [
      Q('Quelle différence décrit les deux modes ?', ['En mode automatique, la mesure peut déclencher l’arrosage sans appui sur le bouton', 'En mode manuel, la terre sèche déclenche à elle seule l’arrosage', 'En mode automatique, la pompe démarre chaque minute même si la terre est humide'],
        'Le programme décide à partir du capteur en mode automatique. En mode manuel, c’est le jardinier qui donne l’ordre.'),
      Q('Comment vérifier que le programme laisse la pompe éteinte quand la terre est suffisamment humide ?', ['Mettre le capteur en terre humide et observer la pompe au moment d’une mesure', 'Débrancher le capteur et regarder seulement le niveau du réservoir', 'Utiliser le bouton du mode manuel et observer si la pompe démarre'],
        'Le test doit réellement faire lire au programme une situation de terre humide, sans commander la pompe à la main.'),
      Q('Pourquoi recommencer la mesure plusieurs fois au lieu de mesurer seulement au démarrage ?', ['Parce que l’humidité de la terre peut changer au cours du temps', 'Parce qu’un capteur ne peut transmettre une information qu’une seule fois', 'Parce que la pompe doit fonctionner à chaque mesure'],
        'Une répétition permet de réagir si la terre sèche plus tard, sans relancer le programme.'),
    ],
  },
  {
    title: 'Réinvestissement : transmettre des mesures par réseau',
    text: 'Une station météo scolaire mesure la température et envoie ses relevés par Wi-Fi à l’ordinateur de la classe. L’ordinateur enregistre une ligne par mesure reçue. On suppose que la station n’a pas de mémoire pour garder les messages perdus.',
    questions: [
      Q('Quel est le rôle du réseau Wi-Fi dans cette situation ?', ['Transporter les données de la station vers l’ordinateur', 'Mesurer la température à la place du capteur', 'Garder le tableau des données sans ordinateur'],
        'Le Wi-Fi est un moyen de communication entre appareils ; la mesure est faite par le capteur.'),
      Q('Lors d’une coupure du réseau, que manque-t-il dans le tableau ?', ['Les mesures qui n’ont pas pu arriver à l’ordinateur', 'Toutes les mesures enregistrées avant la coupure', 'Seulement le nom de la station, mais aucune mesure'],
        'L’ordinateur enregistre les données reçues. La station de l’exercice ne garde pas les messages perdus pour les renvoyer.'),
      Q('Quel ajout limiterait ce problème lors d’une prochaine coupure ?', ['Garder les mesures en mémoire sur la station et les envoyer après le retour du réseau', 'Régler l’ordinateur pour qu’il affiche le tableau dans une autre couleur', 'Effacer les anciennes lignes avant d’envoyer les nouvelles mesures'],
        'Stocker temporairement les données permet de les transmettre plus tard au lieu de les perdre.'),
    ],
  },
];

export default {
  id: 'pc-ch6',
  subject: 'pc',
  title: 'Chapitre 6 – Signaux, lumière et électricité',
  short: 'Ch. 6',
  lessons: [
    {
      id: 'pc6-signaux', title: 'Signaux et information', icon: 'clipboard', engine: 'mix', topic: 'Signaux et information',
      params: {
        parts: [
          { engine: 'sort', params: { bins: SIGNAL_BINS, items: SIGNALS, perRound: 6, prompt: 'Signal lumineux, sonore ou radio ? Range chaque carte !' } },
          { engine: 'quiz', params: { questions: SIGNAL_QUIZ, count: 4 } },
        ],
      },
    },
    {
      id: 'pc6-ombres', title: 'Lumière et ombres', icon: 'bulb', engine: 'mix', topic: 'Lumière et ombres',
      params: {
        parts: [
          { engine: 'diagram', params: {
            title: 'Légende l\'expérience d\'ombre',
            viewBox: '0 0 300 200',
            svg: SHADOW_SVG,
            spots: [
              { x: 30, y: 140, answer: 'Source de lumière' },
              { x: 118, y: 100, answer: 'Objet opaque' },
              { x: 154, y: 100, answer: 'Ombre propre' },
              { x: 280, y: 100, answer: 'Ombre portée' },
              { x: 280, y: 184, answer: 'Écran' },
              { x: 75, y: 70, answer: 'Rayon lumineux' },
            ],
            extraLabels: ['Objet transparent', 'Miroir'],
            explain: '<br>La lumière part de la <b>source</b> et se propage en ligne droite. L\'objet opaque l\'arrête : son côté non éclairé est l\'<b>ombre propre</b>, et la zone sombre derrière lui sur l\'écran est l\'<b>ombre portée</b>.',
          } },
          { engine: 'quiz', params: { questions: SHADOW_QUIZ, count: 6 } },
        ],
      },
    },
    {
      id: 'pc6-circuit', title: 'Le circuit électrique', icon: 'bolt', engine: 'mix', topic: 'Le circuit électrique',
      params: {
        parts: [
          { engine: 'diagram', params: {
            title: 'Légende ce circuit électrique',
            viewBox: '0 0 360 230',
            svg: CIRCUIT_SVG,
            spots: [
              { x: 40, y: 122, answer: 'Pile' },
              { x: 220, y: 28, answer: 'Lampe' },
              { x: 290, y: 132, answer: 'Interrupteur (ouvert)' },
              { x: 180, y: 210, answer: 'Fil de connexion' },
            ],
            extraLabels: ['Moteur', 'Interrupteur (fermé)'],
            explain: '<br>La <b>pile</b> fournit l\'énergie, les <b>fils</b> forment la boucle, la <b>lampe</b> s\'allume seulement si l\'<b>interrupteur</b> est fermé. Ici il est ouvert : la lampe est éteinte.',
          } },
          { engine: 'quiz', params: { questions: CIRCUIT_QUIZ, count: 6 } },
        ],
      },
    },
    {
      id: 'pc6-cond', title: 'Conducteur ou isolant ?', icon: 'bolt', engine: 'sort', topic: 'Conducteurs et isolants',
      params: { bins: COND_BINS, items: COND_ITEMS, perRound: 8, prompt: 'On place chaque objet dans un circuit pile-lampe. La lampe s\'allume-t-elle ? Range chaque carte !' },
    },
    {
      id: 'pc6-capteurs', title: 'Capteurs et actionneurs', icon: 'bolt', engine: 'mix', topic: 'Acquérir, traiter et transmettre une information',
      params: { parts: [
        { engine: 'doc', params: { docs: DEVICE_DOCS, count: 2 } },
        { engine: 'doc', params: { docs: DEVICE_EXTENSIONS, count: 1 } },
      ] },
    },
    {
      id: 'pc6-boss', title: 'Défi du chapitre', icon: 'trophy', engine: 'mix', topic: 'Signaux, lumière et électricité (révision)', boss: true,
      params: {
        parts: [
          { engine: 'sort', params: { bins: SIGNAL_BINS, items: SIGNALS, perRound: 4 } },
          { engine: 'quiz', params: { questions: [...SIGNAL_QUIZ, ...SHADOW_QUIZ], count: 3 } },
          { engine: 'quiz', params: { questions: CIRCUIT_QUIZ, count: 3 } },
          { engine: 'sort', params: { bins: COND_BINS, items: COND_ITEMS, perRound: 4 } },
        ],
      },
    },
  ],
};
