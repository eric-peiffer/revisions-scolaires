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
const anthemSheet = `<details class="doc">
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
  q('Que lit-on sur la façade ?', 'La devise de la France', ['Le règlement de l’école', 'Le titre d’un livre'],
    '« Liberté, Égalité, Fraternité » est la devise de la République française.', townHall),
  q('Qu’est-ce qu’une devise ?', 'Des mots qui rappellent des idées importantes', ['Une chanson sans paroles', 'Une liste de villes'],
    'Une devise est une courte phrase. Celle de la France rappelle trois valeurs.'),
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
  q('Filles et garçons peuvent-ils tous participer à la chorale ?', 'Oui, ils en ont le même droit', ['Non, seulement les filles', 'Non, seulement les garçons'],
    'L’égalité permet aux filles et aux garçons de choisir la chorale.'),
  q('Une élève arrive sans connaître personne. Quel geste montre de la fraternité ?', 'Lui proposer de jouer avec toi', ['Se moquer de sa timidité', 'Lui tourner le dos'],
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
  q('En France, est-on obligé d’avoir une religion ?', 'Non, chacun peut croire ou ne pas croire', ['Oui, tout le monde doit croire', 'Oui, une seule religion est possible'],
    'La liberté de conscience protège le choix de croire ou de ne pas croire.'),
  q('Une personne peut-elle changer de religion ?', 'Oui, elle est libre de changer de croyance', ['Non, elle doit garder la même', 'Non, ses camarades choisissent pour elle'],
    'La liberté de conscience permet aussi de changer de croyance.'),
  q('Ton ami ne veut pas dire s’il a une religion. Que faire ?', 'Respecter son choix', ['Lui poser la question sans arrêt', 'Inventer sa réponse'],
    'Chacun peut garder ses croyances pour lui.'),
  q('Deux enfants ont des croyances différentes. Peuvent-ils jouer ensemble ?', 'Oui, les croyances n’empêchent pas de jouer ensemble', ['Non, il faut croire la même chose', 'Non, ils doivent changer de croyance'],
    'On peut être amis et avoir des croyances différentes, ou n’en avoir aucune.'),
  q('Quel mot désigne le principe qui protège la liberté de conscience ?', 'Laïcité', ['Politesse', 'Gratuité'],
    'La laïcité protège le droit de croire ou de ne pas croire. Elle permet de vivre ensemble.'),
  q('À l’école publique, qui suit les règles communes ?', 'Tous les élèves, quelles que soient leurs croyances', ['Les élèves qui ont la même croyance', 'Les élèves sans religion seulement'],
    'L’école publique accueille tous les élèves avec les mêmes règles.'),
  q('Un camarade célèbre une fête que tu ne connais pas. Que peux-tu faire ?', 'L’écouter s’il veut t’en parler', ['Le forcer à changer de fête', 'Te moquer de lui'],
    'On peut découvrir des habitudes différentes sans se moquer ni être obligé de les suivre.'),
  q('Un groupe veut obliger Lou à croire comme lui. Est-ce permis ?', 'Non, on ne peut pas imposer une croyance', ['Oui, si le groupe est nombreux', 'Oui, dans la cour seulement'],
    'La liberté de conscience appartient à Lou comme à chacun.'),
  q('Une élève ne croit en aucun dieu. Comment l’accueillir à l’école ?', 'Comme chaque autre élève', ['En lui imposant une religion', 'En l’écartant de la classe'],
    'L’école publique accueille les enfants qu’ils aient une religion ou non.'),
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
  q('La République française impose-t-elle une religion à tout le monde ?', 'Non, elle protège la liberté de conscience', ['Oui, elle choisit une religion pour tous', 'Oui, elle change la religion obligatoire chaque année'],
    'La République est laïque : elle n’impose aucune religion et respecte la liberté de conscience.'),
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
  q('Quelle langue est la langue officielle de la République française ?', 'Le français', ['L’italien', 'L’anglais'],
    'Le français est la langue officielle. Cela n’empêche pas de parler d’autres langues.'),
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
  q('Dans le couplet, qui entend-on dans les campagnes ?', 'Des soldats', ['Des paysans', 'Des voyageurs'],
    'Le couplet dit : « Entendez-vous dans les campagnes / Mugir ces féroces soldats ? »'),
  q('À quelle époque La Marseillaise est-elle née ?', 'Pendant la Révolution française', ['Au Moyen Âge', 'À l’époque des premiers avions'],
    'La Marseillaise date de la Révolution française. C’est pour cela qu’on entend des mots d’une autre époque.'),
  q('Dans « Formez vos bataillons », que veut dire « bataillons » ?', 'Des groupes de soldats', ['Des groupes de chanteurs', 'Des équipes de joueurs'],
    'Le refrain parle de groupes de soldats parce que ce chant est né en temps de guerre.'),
  q('Quel mot est répété dans le refrain ?', 'Marchons', ['Chantons', 'Dansons'],
    'Dans le refrain, on entend « Marchons, marchons ! ».'),
  q('Que veut dire « sillons », le dernier mot du refrain ?', 'Des traces creusées dans la terre', ['Des chemins entre les villages', 'Des graines dans les champs'],
    'Un sillon est une longue trace creusée dans la terre, par exemple pour y semer des graines.'),
  q('Dans la chanson, comment s’appelle la partie qui revient ?', 'Le refrain', ['Le drapeau', 'Le premier couplet'],
    'Le refrain reprend les mêmes paroles après les couplets.'),
].map((item) => ({ ...item, visual: `${anthemSheet}${item.visual ?? ''}` }));

const lessons = [
  quiz('ce1-e3-devise', 'Liberté, Égalité, Fraternité', 'landmark', motto),
  quiz('ce1-e3-laicite', 'Libre de croire ou non', 'chat', conscience),
  quiz('ce1-e3-symboles', 'Le drapeau et La Marseillaise', 'flag', symbols),
];

const republicPairs = [
  ['Le drapeau français', 'Bleu, blanc, rouge', 'Sur le drapeau français, le bleu est près de la hampe.'],
  ['La Marseillaise', 'L’hymne national', 'La Marseillaise est l’hymne français.'],
  ['Marianne', 'Un personnage qui représente la République', 'On voit souvent le buste de Marianne à la mairie.'],
  ['La devise', 'Liberté, Égalité, Fraternité', 'Ces trois mots forment la devise de la République.'],
  ['Le 14 juillet', 'La fête nationale', 'La fête nationale française a lieu le 14 juillet.'],
  ['Un buste', 'Une statue de la tête et des épaules', 'Le buste de Marianne montre sa tête et ses épaules.'],
  ['Une mairie', 'Le bâtiment où travaille le maire', 'La mairie est un bâtiment de la commune.'],
  ['Une hampe', 'Le bâton qui porte un drapeau', 'On attache le drapeau à la hampe.'],
  ['Un refrain', 'Des paroles qui reviennent', 'On retrouve le refrain de La Marseillaise après les couplets.'],
  ['Un sillon', 'Une trace creusée dans la terre', 'On peut semer des graines dans un sillon.'],
  ['La liberté', 'Pouvoir choisir en respectant les règles', 'La liberté permet de faire des choix dans le respect des autres et de la loi.'],
  ['L’égalité', 'Les mêmes droits pour tous', 'La loi donne les mêmes droits à tous.'],
  ['La fraternité', 'S’entraider', 'L’entraide est une façon de vivre la fraternité.'],
  ['La liberté de conscience', 'Choisir de croire ou non', 'Chacun peut choisir de croire, de ne pas croire ou de changer d’avis.'],
  ['Une cérémonie', 'Un moment officiel pour se souvenir ou fêter', 'On peut chanter La Marseillaise lors d’une cérémonie officielle.'],
].map(([a, b, explain]) => ({ a, b, explain }));

export default {
  id: 'ce1-e3', subject: 'emc', title: 'Les principes et les symboles de la République', short: 'La République', icon: 'flag',
  lessons: [...lessons, {
    id: 'ce1-e3-paires', title: 'Retrouve les bonnes paires', topic: 'Principes et symboles de la République', icon: 'flag',
    engine: 'memory', params: { prompt: 'Associe chaque mot à sa définition.', pairs: republicPairs, perGame: 3 },
  }, challenge('ce1-e3-defi', 'Principes et symboles de la République', lessons)],
};
