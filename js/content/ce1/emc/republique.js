import { soundExample } from '../../../sound-example.js';
import { challenge, question as q, quiz } from './outils.js';

const flag = `<svg width="160" height="90" viewBox="0 0 160 90" role="img" aria-label="Trois bandes verticales : bleue à gauche, blanche au milieu, rouge à droite">
  <rect x="20" y="9" width="120" height="72" fill="#fff"/>
  <path d="M20 9h40v72H20z" fill="#1b4298"/>
  <path d="M100 9h40v72h-40z" fill="#d52d42"/>
  <rect x="20" y="9" width="120" height="72" fill="none" stroke="#262930"/>
</svg>`;

const townHall = `<svg width="240" height="110" viewBox="0 0 240 110" role="img" aria-label="Sur la façade d’une mairie, on lit : Liberté, Égalité, Fraternité">
  <path d="M30 46 120 9l90 37" fill="#a7564c" stroke="#58332b" stroke-width="2"/>
  <rect x="30" y="46" width="180" height="61" fill="#f3d9ac" stroke="#58332b" stroke-width="2"/>
  <rect x="108" y="75" width="24" height="32" fill="#80574a"/>
  <path d="M50 75h25v18H50zm115 0h25v18h-25z" fill="#6ba6bc"/>
  <text x="120" y="63" text-anchor="middle" fill="#3c261b" font-size="12" font-family="sans-serif">Liberté · Égalité · Fraternité</text>
</svg>`;

// Lyrics: https://www.elysee.fr/la-presidence/la-marseillaise-de-rouget-de-lisle
const anthemSheet = `<details class="doc" data-no-read>
  <summary>Lire les paroles de La Marseillaise</summary>
  <div class="doc-text">
    <p>Ce chant est né pendant la Révolution française, en temps de guerre.</p>
    <p><b>Premier couplet</b><br>
      Allons enfants de la Patrie,<br>
      Le jour de gloire est arrivé !<br>
      Contre nous de la tyrannie,<br>
      L’étendard sanglant est levé, <i>(à répéter)</i><br>
      Entendez-vous dans les campagnes<br>
      Mugir ces féroces soldats ?<br>
      Ils viennent jusque dans vos bras<br>
      Égorger vos fils, vos compagnes !</p>
    <p><b>Refrain</b><br>
      Aux armes, citoyens,<br>
      Formez vos bataillons,<br>
      Marchons, marchons !<br>
      Qu’un sang impur<br>
      Abreuve nos sillons !</p>
    <dl>
      <dt><b>Patrie</b></dt><dd>Le pays auquel on se sent lié. Ici, la France.</dd>
      <dt><b>Gloire</b></dt><dd>Un grand honneur. Ici, celui qu’on espère gagner.</dd>
      <dt><b>Bataillons</b></dt><dd>Des groupes de soldats.</dd>
      <dt><b>Sillons</b></dt><dd>De longues traces creusées dans la terre des champs.</dd>
    </dl>
  </div>
</details>`;

const anthemOpening = soundExample(
  [[294, 0.39], [294, 0.11], [392, 0.44], [392, 0.44], [440, 0.44], [440, 0.44], [587, 0.62], [494, 0.16], [392, 0.55]],
  'Le chant commence par « Allons enfants de la Patrie ».'
);

const motto = [
  q('Observe l’inscription. Quel mot rappelle que chacun doit avoir les mêmes droits ?', 'Égalité', ['Liberté', 'Fraternité'],
    'L’égalité rappelle que nous avons les mêmes droits. Ces trois mots forment la devise de la République française.', townHall),
  q('La classe veut une devise pour rappeler qu’on apprend en s’aidant. Quelle phrase choisir ?', 'Ensemble, on apprend mieux.', ['La classe ouvre à huit heures.', 'N’oubliez pas vos livres.'],
    'Une devise est une courte phrase qui rappelle une idée importante pour un groupe. Les deux autres phrases donnent des informations ou des consignes.'),
  q('Complète : « Liberté, …, Fraternité ».', 'Égalité', ['Amitié', 'Sérénité'],
    'Le deuxième mot de la devise est Égalité.'),
  q('Quel mot vient après « Liberté, Égalité » ?', 'Fraternité', ['Solidité', 'Vitesse'],
    'Le dernier mot de la devise est Fraternité.'),
  q('Quel mot ouvre la devise française ?', 'Liberté', ['Tranquillité', 'Générosité'],
    'La devise commence par « Liberté ».'),
  q('Tu peux choisir ton jeu sans gêner les autres. Quel mot cela rappelle-t-il ?', 'Liberté', ['Égalité', 'Fraternité'],
    'La liberté permet de faire des choix dans le respect des autres.'),
  q('La même règle de jeu vaut pour chaque joueur. Quel mot cela rappelle-t-il ?', 'Égalité', ['Liberté', 'Fraternité'],
    'L’égalité, c’est par exemple avoir les mêmes droits et suivre les mêmes règles.'),
  q('Tu aides un élève à ramasser ses affaires tombées. Quel mot cela rappelle-t-il ?', 'Fraternité', ['Liberté', 'Égalité'],
    'La fraternité, c’est faire attention aux autres et se montrer solidaire.'),
  q('Un élève dit qu’il préfère un autre jeu, sans insulter personne. Quelle liberté utilise-t-il ?', 'Dire ce qu’il pense', ['Faire taire les autres', 'Obliger les autres à être d’accord'],
    'La liberté d’expression permet de dire son avis sans insulter ni menacer les autres.'),
  q('L’école ouvre une chorale pour les CE1. Quelle annonce respecte l’égalité entre filles et garçons ?', 'Tous les CE1 peuvent s’inscrire pour chanter.', ['Les filles chantent, les garçons préparent la salle.', 'Les garçons chantent, les filles distribuent les textes.'],
    'Les filles et les garçons ont le même droit de s’inscrire pour chanter.'),
  q('Les équipes de jeu sont déjà faites quand une élève arrive. Quel geste montre de la fraternité ?', 'Lui proposer une place dans une équipe', ['Lui montrer le terrain puis retourner jouer', 'Lui dire de revenir quand elle connaîtra les joueurs'],
    'Inviter une personne à participer peut l’aider à se sentir accueillie.'),
  q('Tout le monde a le droit de parler. Pourquoi la classe demande-t-elle d’attendre son tour ?', 'Pour que chacun puisse être entendu', ['Pour que le plus bruyant gagne', 'Pour que seuls les plus grands parlent'],
    'Une règle de parole protège la liberté de chacun de dire une idée.'),
  q('Tom ne voit pas bien les petites lettres. Que faire pour qu’il puisse lire comme les autres ?', 'Lui donner le texte en lettres plus grandes', ['Lui retirer son texte', 'Lui demander de ne pas lire'],
    'L’égalité, c’est aussi aider chacun à accéder à la même activité quand il en a besoin.'),
  q('Quelle phrase parle de solidarité ?', 'On apporte ensemble des livres à une classe qui en manque.', ['On garde tous les livres qu’on n’utilise plus.', 'On ferme la boîte pour que personne ne lise.'],
    'Donner un coup de main à des personnes qui en ont besoin, c’est être solidaire.'),
  q('Quel bâtiment de la commune porte souvent la devise au-dessus de son entrée ?', 'La mairie', ['Une boulangerie', 'Une pharmacie'],
    'La devise se trouve souvent sur la façade de la mairie ou de l’école.'),
];

const conscience = [
  q('Sam dit : « Je n’ai pas de religion. » Une amie lui dit qu’il doit en choisir une. Pourquoi peut-il refuser ?', 'Il est libre de croire ou de ne pas croire.', ['Il doit attendre d’être adulte pour choisir.', 'Il peut refuser seulement si ses amis sont d’accord.'],
    'La liberté de conscience protège le choix de croire ou de ne pas croire, même si d’autres font un autre choix.'),
  q('Mina change de croyance. Qui doit en décider ?', 'Mina elle-même', ['Ses amis, en votant', 'Sa maîtresse, en choisissant pour elle'],
    'La liberté de conscience permet de changer de croyance. On ne décide pas à la place de Mina.'),
  q('Ton ami ne veut pas dire s’il a une religion. Que faire ?', 'Respecter son choix', ['Lui poser la question sans arrêt', 'Inventer sa réponse'],
    'Chacun peut garder ses croyances pour lui.'),
  q('Deux enfants ont des croyances différentes. Peuvent-ils jouer ensemble ?', 'Oui, les croyances n’empêchent pas de jouer ensemble', ['Non, il faut croire la même chose', 'Non, ils doivent changer de croyance'],
    'On peut être amis et avoir des croyances différentes, ou n’en avoir aucune.'),
  q('À l’école publique, quelle décision respecte la laïcité ?', 'Accueillir les enfants avec ou sans religion dans la même classe', ['Faire une classe pour chaque croyance', 'Demander aux familles sans religion d’en choisir une'],
    'La laïcité protège la liberté de croire ou non. À l’école publique, les élèves apprennent ensemble quelles que soient leurs croyances.'),
  q('À l’école publique, qui suit les règles communes ?', 'Tous les élèves, quelles que soient leurs croyances', ['Les élèves qui ont la même croyance', 'Les élèves sans religion seulement'],
    'L’école publique accueille tous les élèves avec les mêmes règles.'),
  q('Un camarade célèbre une fête que tu ne connais pas. Que peux-tu faire ?', 'L’écouter s’il veut t’en parler', ['Le forcer à changer de fête', 'Te moquer de lui'],
    'On peut découvrir des habitudes différentes sans se moquer ni être obligé de les suivre.'),
  q('Un groupe veut obliger Lou à croire comme lui. Est-ce permis ?', 'Non, on ne peut pas imposer une croyance', ['Oui, si le groupe est nombreux', 'Oui, dans la cour seulement'],
    'La liberté de conscience appartient à Lou comme à chacun.'),
  q('Pour participer à une sortie de l’école publique, faut-il dire si on a une religion ?', 'Non, les mêmes règles de participation valent pour tous.', ['Oui, pour répartir les élèves par croyance.', 'Oui, sauf si l’élève n’a pas de religion.'],
    'Les croyances sont personnelles et ne déterminent pas le droit de participer à la sortie.'),
  q('Éli et Sam ne sont pas d’accord sur une croyance. Que peuvent-ils faire ?', 'Garder chacun leur idée et se respecter', ['S’insulter pour gagner', 'Choisir une idée obligatoire pour tous'],
    'On peut ne pas être d’accord et continuer à se respecter.'),
  q('À quoi sert la charte de la laïcité à l’école ?', 'À expliquer comment vivre ensemble avec des croyances différentes', ['À choisir une religion pour la classe', 'À faire une liste des fêtes de famille'],
    'Cette charte rappelle les règles communes et la liberté de conscience à l’école.'),
  q('À l’école publique, est-ce à l’enseignant de choisir ce que les enfants doivent croire ?', 'Non, il ne leur impose pas de croyance', ['Oui, il choisit la religion de la classe', 'Oui, quand les élèves le demandent'],
    'L’école enseigne des connaissances. Elle laisse chacun libre de ses croyances.'),
  q('Un élève est mis à l’écart à cause de sa religion. Est-ce juste ?', 'Non, il mérite le même respect', ['Oui, s’il est le seul à y croire', 'Oui, si cela se passe à la récréation'],
    'Avoir une religion différente ou ne pas en avoir ne justifie jamais d’écarter un élève.'),
  q('Peut-on étudier une fête religieuse en classe sans la pratiquer ?', 'Oui, pour apprendre à connaître des traditions', ['Non, l’étudier oblige à la pratiquer', 'Non, on ne peut rien apprendre sur les fêtes'],
    'On peut apprendre ce qu’est une fête sans être obligé de la célébrer.'),
  q('La mairie prépare une commémoration ouverte à tous. Quelle règle respecte la liberté de conscience ?', 'Personne n’a besoin de partager une croyance pour y assister.', ['Chaque famille doit annoncer sa croyance en entrant.', 'Chaque personne doit suivre la religion de la majorité.'],
    'La République est laïque : la mairie peut accueillir tous les habitants sans leur imposer une croyance.'),
];

const symbols = [
  q('Quel pays ce drapeau représente-t-il ?', 'La France', ['La Belgique', 'L’Italie'],
    'Les trois bandes bleu, blanc, rouge sont celles du drapeau français.', flag),
  q('Dans quel ordre sont les couleurs du drapeau français, en partant du mât ?', 'Bleu, blanc, rouge', ['Rouge, bleu, blanc', 'Vert, blanc, rouge'],
    'Le bleu est près du mât, le blanc au milieu et le rouge au bout.'),
  q('Quel symbole peut flotter sur le toit d’une mairie ?', 'Le drapeau français', ['La devise écrite sur le mur', 'La Marseillaise'],
    'Le drapeau représente la France. On le voit sur des bâtiments publics comme la mairie.'),
  q('À la mairie, tu vois un buste de Marianne. Que représente-t-elle ?', 'La République française', ['La directrice de l’école', 'Une reine qui gouverne la France'],
    'Marianne est une figure qui représente la République. Un buste montre sa tête et ses épaules.'),
  q('Une famille parle italien à la maison. Dans quelle langue la mairie écrit-elle ses documents officiels ?', 'En français', ['En italien pour toutes les familles', 'Dans une langue officielle différente pour chaque famille'],
    'Le français est la langue officielle. Chacun peut parler d’autres langues en famille.'),
  q(`${anthemOpening}Quel hymne commence ainsi ?`, 'La Marseillaise', ['L’Ode à la joie', 'Au clair de la lune'],
    'La Marseillaise est l’hymne national français.'),
  q('Qu’est-ce qu’un hymne national ?', 'Un chant qui représente un pays', ['Un bâtiment public', 'Une règle du jeu'],
    'Un hymne national est un chant qui représente un pays, comme son drapeau le fait en image.'),
  q('Lors d’une cérémonie en France, on entend l’hymne national. Comment s’appelle-t-il ?', 'La Marseillaise', ['La Parisienne', 'La Lyonnaise'],
    'La Marseillaise est l’hymne qu’on peut entendre lors des cérémonies officielles.'),
  q('Complète le début du premier couplet : « Allons enfants de la … ».', 'Patrie', ['Mairie', 'Prairie'],
    'Le premier couplet commence par « Allons enfants de la Patrie ».'),
  q('Dans « Le jour de gloire est arrivé », que veut dire « gloire » ?', 'Un grand honneur', ['Un jour de fête', 'Un moment de repos'],
    'Ici, la gloire est le grand honneur que les personnes espèrent gagner.'),
  q('Lis : « Entendez-vous dans les campagnes / Mugir ces féroces soldats ? » Quels mots font penser à une menace ?', '« Ces féroces soldats »', ['« Dans les campagnes »', '« Entendez-vous »'],
    '« Féroces » dit que ces soldats sont redoutés. Le chant est né en temps de guerre.'),
  q('À quelle époque La Marseillaise est-elle née ?', 'Pendant la Révolution française', ['Au Moyen Âge', 'À l’époque des premiers avions'],
    'La Marseillaise date de la Révolution française. C’est pour cela qu’on entend des mots d’une autre époque.'),
  q('Dans « Formez vos bataillons », que veut dire « bataillons » ?', 'Des groupes de soldats', ['Des groupes de chanteurs', 'Des équipes de joueurs'],
    'Le refrain parle de groupes de soldats parce que ce chant est né en temps de guerre.'),
  q('Quel mot est répété dans le refrain ?', 'Marchons', ['Chantons', 'Dansons'],
    'Dans le refrain, on entend « Marchons, marchons ! ».'),
  q('Que veut dire « sillons », le dernier mot du refrain ?', 'Des traces creusées dans la terre', ['Des chemins entre les villages', 'Des graines dans les champs'],
    'Un sillon est une longue trace creusée dans la terre, par exemple pour y semer des graines.'),
  q('Après un autre couplet, quelles paroles reprennent les chanteurs de La Marseillaise ?', '« Aux armes, citoyens ! »', ['« Allons enfants de la Patrie »', '« Le jour de gloire est arrivé ! »'],
    '« Aux armes, citoyens ! » commence le refrain. Les deux autres extraits viennent du premier couplet, qui ne revient pas après les autres.'),
].map((item) => ({ ...item, explain: `${item.explain}${anthemSheet}` }));

const lessons = [
  quiz('ce1-e3-devise', 'Liberté, Égalité, Fraternité', 'landmark', motto),
  quiz('ce1-e3-laicite', 'Libre de croire ou non', 'chat', conscience),
  quiz('ce1-e3-symboles', 'Le drapeau et La Marseillaise', 'flag', symbols),
];

const republicPairs = [
  ['Le drapeau français', 'Bleu, blanc, rouge', 'Sur le drapeau français, le bleu est près de la hampe.',
    q('Tu dessines le drapeau français. La bande du milieu est blanche et celle du bout rouge. Quelle couleur manque près du mât ?', 'Bleu', ['Rouge', 'Vert'], 'De la hampe vers le bout, les bandes sont bleue, blanche et rouge.')],
  ['La Marseillaise', 'L’hymne national', 'La Marseillaise est l’hymne français.',
    q('Lors de la remise des médailles, quel chant peut représenter la France ?', 'La Marseillaise', ['L’Ode à la joie', 'Au clair de la lune'], 'La Marseillaise est l’hymne national français. L’Ode à la joie est l’hymne européen.')],
  ['Marianne', 'Un personnage qui représente la République', 'On voit souvent le buste de Marianne à la mairie.',
    q('Le buste de Marianne reste à la mairie, même quand le maire change. Pourquoi ?', 'Marianne représente la République, quel que soit le maire.', ['Marianne est le prénom de chaque maire.', 'Marianne représente la personne qui vient d’être élue.'], 'Marianne est un symbole de la République. Elle ne représente pas un maire en particulier.')],
  ['La devise', 'Liberté, Égalité, Fraternité', 'Ces trois mots forment la devise de la République.',
    q('Quel mot de la devise défend le droit de dire ce que tu penses sans insulter les autres ?', 'Liberté', ['Égalité', 'Fraternité'], 'Tu utilises ta liberté d’expression pour donner ton avis en respectant les autres.')],
  ['Le 14 juillet', 'La fête nationale', 'La fête nationale française a lieu le 14 juillet.',
    q('La mairie prépare le calendrier. À quelle date doit-elle écrire « fête nationale » ?', '14 juillet', ['1er mai', '11 novembre'], 'Le 14 juillet est la fête nationale. Le 1er mai et le 11 novembre sont aussi des jours fériés, avec d’autres significations.')],
  ['Un buste', 'Une statue de la tête et des épaules', 'Le buste de Marianne montre sa tête et ses épaules.',
    q('Quel dessin choisir pour représenter un buste de Marianne ?', 'Une statue de sa tête et de ses épaules', ['Une statue de sa tête à ses pieds', 'Une pièce avec son visage gravé'], 'Un buste représente la tête et le haut du corps. Ce n’est ni une statue entière ni une image sur une pièce.')],
  ['Une mairie', 'Le bâtiment où travaille le maire', 'La mairie est un bâtiment de la commune.',
    q('Tu cherches le bâtiment de la commune où travaille le maire. Quel panneau suivre ?', 'Mairie', ['École', 'Bibliothèque municipale'], 'Le bureau du maire se trouve à la mairie. L’école et la bibliothèque ont d’autres usages.')],
  ['Une hampe', 'Le bâton qui porte un drapeau', 'On attache le drapeau à la hampe.',
    q('On a le tissu du drapeau, mais rien pour le tenir debout. Qu’est-ce qui manque ?', 'La hampe', ['Le bandeau blanc', 'Le blason'], 'La hampe est le bâton qui permet de porter le drapeau. Les couleurs font partie du tissu.')],
  ['Un refrain', 'Des paroles qui reviennent', 'On retrouve le refrain de La Marseillaise après les couplets.',
    q('Tu entends « Aux armes, citoyens ! » après le premier couplet, puis après le deuxième. Qu’est-ce qui te permet de reconnaître le refrain ?', 'Les mêmes paroles reviennent.', ['Les paroles sont toujours nouvelles.', 'C’est la première phrase du premier couplet.'], 'Le refrain est la partie que l’on redit après les couplets.')],
  ['Un sillon', 'Une trace creusée dans la terre', 'On peut semer des graines dans un sillon.',
    q('Le jardinier creuse une ligne dans la terre pour y mettre des graines. Quel mot du refrain nomme cette ligne ?', 'Sillon', ['Étendard', 'Bataillon'], 'Un sillon est un petit creux allongé dans la terre. Un étendard est un drapeau et un bataillon est un groupe de soldats.')],
  ['La liberté', 'Pouvoir choisir en respectant les règles', 'La liberté permet de faire des choix dans le respect des autres et de la loi.',
    q('Tu es libre de choisir un livre au coin lecture. Quelle règle protège aussi la liberté des autres lecteurs ?', 'Attendre que le livre soit rendu s’il est déjà emprunté', ['Prendre le livre dans les mains de celui qui lit', 'Garder ton livre préféré toute l’année'], 'Ta liberté de choisir ne retire pas aux autres la possibilité de lire. On attend son tour.')],
  ['L’égalité', 'Les mêmes droits pour tous', 'La loi donne les mêmes droits à tous.',
    q('Il y a un seul jeu de cartes. Quelle règle donne le même droit de jouer à tous ?', 'Changer de joueurs à chaque partie', ['Faire jouer les mêmes élèves à chaque partie', 'Changer de joueurs seulement si les gagnants le veulent'], 'En organisant des tours, tous les élèves peuvent accéder au même jeu.')],
  ['La fraternité', 'S’entraider', 'L’entraide est une façon de vivre la fraternité.',
    q('Milo a du mal à transporter sa boîte de jeux. Quel geste montre de la fraternité ?', 'Lui demander s’il veut que tu l’aides à porter la boîte', ['Lui montrer où poser la boîte puis partir', 'Lui demander de porter aussi tes affaires'], 'La fraternité se montre en proposant un coup de main à quelqu’un qui en a besoin.')],
  ['La liberté de conscience', 'Choisir de croire ou non', 'Chacun peut choisir de croire, de ne pas croire ou de changer d’avis.',
    q('Yanis ne veut pas parler de sa religion. Quelle réponse respecte sa liberté de conscience ?', 'Tu peux garder tes croyances pour toi.', ['Tu dois le dire au chef du groupe.', 'On va décider ce que tu crois.'], 'Chacun est libre de ses croyances et peut les garder pour soi.')],
  ['Une cérémonie', 'Un moment officiel pour se souvenir ou fêter', 'On peut chanter La Marseillaise lors d’une cérémonie officielle.',
    q('À quel moment La Marseillaise peut-elle servir à rendre un hommage officiel ?', 'Lors d’un rassemblement devant le monument aux morts', ['Lors d’une répétition seule à la maison', 'Lors d’une partie d’un jeu de mémoire'], 'La commune peut organiser une cérémonie au monument aux morts. L’hymne peut faire partie de cet hommage.')],
].map(([a, b, explain, review]) => ({ a, b, aText: a, bText: b, explain, review }));

export default {
  id: 'ce1-e3', subject: 'emc', title: 'Les principes et les symboles de la République', short: 'La République', icon: 'flag',
  lessons: [...lessons, {
    id: 'ce1-e3-paires', title: 'Retrouve les bonnes paires', topic: 'Principes et symboles de la République', icon: 'flag',
    engine: 'memory', params: { prompt: 'Associe chaque mot à sa définition.', pairs: republicPairs, perGame: 3 },
  }, challenge('ce1-e3-defi', 'Principes et symboles de la République', lessons)],
};
