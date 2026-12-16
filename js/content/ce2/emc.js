import { chapter, quiz, sort } from './format.js';

const commonGood = quiz('bien-commun', 'Agir pour le bien commun', 'group', [
  ['Deux groupes veulent le même ballon. Quelle solution tient compte de chacun ?', ['Fixer des tours pour que les deux groupes jouent', 'Le cacher pour son groupe', 'Laisser jouer seulement le plus rapide'], 'Partager les tours permet aux deux groupes de jouer.'],
  ['Quel projet sert surtout l’ensemble de la classe ?', ['Ranger le matériel commun pour qu’il reste utilisable', 'Garder les bons feutres dans son sac', 'Faire passer ses amis toujours en premier'], 'Le matériel commun doit rester disponible pour tous.'],
  ['Une flaque fait glisser dans le couloir. Que faire ?', ['Éviter le danger et avertir un adulte', 'Saute dedans pour tester', 'Attendre que quelqu’un glisse'], 'Alerter sans se mettre en danger aide à protéger les autres.'],
  ['Une image surprenante circule. Avant de la partager, que faire ?', ['Chercher qui l’a publiée et dans quel contexte', 'La croire car elle est jolie', 'La partager pour vérifier ensuite'], 'Une image peut manquer de contexte : sa source, sa date et sa légende aident à comprendre.'],
  ['Un conseil d’élèves doit choisir un projet. Quelle démarche aide ?', ['Écouter plusieurs idées avant la décision', 'Empêcher les autres de parler', 'Décider d’avance et faire semblant d’écouter'], 'Chacun peut proposer des idées. La décision se prend ensuite selon la règle annoncée.'],
  ['Quel exemple montre que l’école est au service de l’éducation pour tous ?', ['Accueillir tous les élèves et rendre les activités accessibles', 'Réserver l’école à ceux qui savent déjà lire', 'Ne prêter les livres qu’aux meilleurs lecteurs'], 'L’école rend possible l’accès à l’éducation ; elle peut adapter les conditions d’apprentissage.'],
  ['Pourquoi une commune ouvre-t-elle une bibliothèque municipale ?', ['Pour proposer à la population un accès aux livres', 'Pour que seul le maire lise', 'Pour empêcher d’emprunter des ouvrages'], 'Une bibliothèque municipale est un service public : elle répond à un besoin collectif.'],
  ['Une association organise une collecte de manteaux. Quel but peut-elle poursuivre ?', ['Aider les personnes qui en ont besoin', 'Empêcher les gens de s’entraider', 'Donner tous les manteaux à son seul président'], 'Une association peut permettre à des personnes d’agir ensemble pour un besoin commun.'],
  ['La classe veut réduire le papier jeté. Quelle idée peut aider ?', ['Réutiliser le dos des feuilles comme brouillon', 'Imprimer plus pour remplir la corbeille', 'Jeter les feuilles encore blanches'], 'La réutilisation évite de prendre une nouvelle feuille pour chaque brouillon.'],
  ['L’équipe a voté à la majorité après discussion. Que faire de l’avis des autres ?', ['Respecter leur droit d’exprimer cet avis', 'Dire qu’il leur est interdit de parler', 'Effacer leurs propositions du compte rendu'], 'La majorité décide selon une règle, mais les personnes en désaccord restent libres de s’exprimer.'],
  ['Au conseil, veut-on toujours la même chose que l’ensemble du groupe ?', ['Non, mon intérêt et celui du groupe peuvent différer', 'Oui, dès que je le demande', 'Oui, si je parle le plus fort'], 'Un intérêt particulier concerne une personne ou un groupe ; l’intérêt général regarde la collectivité.'],
  ['Quel geste aide à maintenir le square agréable pour tous ?', ['Mettre les déchets dans le bac prévu', 'Laisser ses emballages sur un banc', 'Arracher les plantes sans raison'], 'Le square est un espace commun : l’utiliser avec soin aide ses autres usagers.'],
  ['Le groupe confie à Léa le rangement des jeux. Que veut dire être responsable ?', ['S’occuper de cette tâche et signaler un problème', 'Décider que plus personne ne peut jouer', 'Demander aux autres de cacher les jeux'], 'Une responsabilité est une tâche dont on prend soin et dont on peut rendre compte.'],
  ['Quelle information aide à comprendre une photo d’une inondation ?', ['Le lieu et la date de la prise de vue', 'Le nombre de couleurs seulement', 'Le prénom d’une personne qui a partagé l’image'], 'Le lieu et la date évitent de confondre deux événements.'],
  ['Que permet une élection de délégués ?', ['Choisir des élèves pour porter la parole de la classe', 'Donner à un élève tous les pouvoirs', 'Remplacer les règles de la classe'], 'Le délégué représente la classe ; il écoute et transmet les idées ou questions.'],
]);

const republic = quiz('elus', 'Comprendre le rôle du maire et du président', 'landmark', [
  ['Qui est le chef de l’État français ?', ['Le président de la République', 'Le maire de chaque commune', 'Le directeur ou la directrice d’école'], 'Le président de la République est le chef de l’État.'],
  ['Comment choisit-on le président de la République ?', ['Par une élection', 'Par tirage au sort', 'Par héritage'], 'Les électeurs français élisent le président de la République.'],
  ['Qui élit le maire ?', ['Le conseil municipal', 'Les enfants de la commune', 'Le président de la République'], 'Les électeurs élisent les conseillers municipaux, puis le conseil élit le maire.'],
  ['Le maire est-il un élu local ?', ['Oui, il est choisi par le conseil municipal', 'Non, il devient maire par héritage', 'Non, il est tiré au sort'], 'Il dirige la commune après son élection par le conseil municipal.'],
  ['Où déclarer une naissance en France ?', ['À la mairie de la commune de naissance', 'Au bureau de l’école', 'À la bibliothèque'], 'Le maire et ses adjoints exercent des missions d’état civil au nom de l’État.'],
  ['Qui fait entretenir les bâtiments d’une école publique élémentaire ?', ['La commune', 'Les élèves seuls', 'Le président en personne'], 'La commune a la charge des locaux de ses écoles publiques.'],
  ['Qui peut organiser l’entretien d’un jardin municipal ?', ['La commune', 'Le président de la République en personne', 'Seulement les visiteurs du jardin'], 'La commune s’occupe de ses espaces publics et peut organiser leur entretien.'],
  ['Parmi ces tâches, laquelle relève de l’état civil ?', ['Établir un acte de naissance', 'Distribuer les notes de l’école', 'Écrire la météo'], 'Un acte de naissance est un document officiel conservé par l’état civil.'],
  ['À quel niveau le maire exerce-t-il son mandat ?', ['Dans une commune', 'Dans tous les pays d’Europe', 'Dans toute la France comme chef de l’État'], 'Un maire exerce son mandat au niveau communal.'],
  ['Dans quel bâtiment peut-on rencontrer des services municipaux ?', ['À la mairie', 'Au palais de l’Élysée', 'Dans une gare étrangère'], 'La mairie accueille notamment les services municipaux. La commune désigne le territoire administré.'],
  ['Le conseil municipal décide de rénover la bibliothèque. Qui met cette décision en œuvre ?', ['Le maire, avec les services de la commune', 'Un élève élu délégué', 'N’importe quel touriste'], 'Le conseil municipal prend la décision ; le maire la fait appliquer.'],
  ['Pour quelle tâche le maire représente-t-il notamment l’État dans la commune ?', ['Pour enregistrer les actes d’état civil', 'Pour réserver une salle à ses amis', 'Pour donner les exercices de la classe'], 'L’état civil est une mission exercée au nom de l’État.'],
  ['Le président et le maire ont-ils le même rôle ?', ['Non, l’un est chef de l’État, l’autre dirige une commune', 'Oui, chacun dirige toute la France', 'Oui, chacun dirige seulement une classe'], 'Les responsabilités ne s’exercent pas au même niveau.'],
  ['Pour proposer plus d’arbres dans un parc municipal, à qui parler ?', ['À la mairie', 'Au conducteur du car scolaire', 'À une mairie au hasard dans un autre pays'], 'La commune peut examiner une proposition qui concerne son parc.'],
  ['Qu’est-ce qu’une élection permet ?', ['De choisir un représentant par un vote', 'De transmettre automatiquement une fonction à sa famille', 'De désigner le premier arrivé'], 'Le vote sert à choisir des représentants selon des règles.'],
]);

const motto = sort('devise', 'Relier liberté, égalité et fraternité', 'flag',
  'Quelle idée de la devise est la plus directement illustrée ?', ['Liberté', 'Égalité', 'Fraternité'], [
    ['Exprimer son avis sans insulter', 0, 'La liberté d’expression permet de donner son avis. Elle va avec le respect des autres.'],
    ['Appliquer la même règle du jeu à tous', 1, 'Les règles s’appliquent à tous, même si les joueurs n’ont pas tous la même façon de jouer.'],
    ['Aider un camarade qui a fait tomber son matériel', 2, 'S’entraider, c’est faire vivre la fraternité au quotidien.'],
    ['Choisir de participer ou non à un jeu', 0, 'Pouvoir choisir et pouvoir dire non illustrent la liberté. Le choix des autres compte aussi.'],
    ['Permettre à chaque enfant de prendre la parole au conseil', 1, 'Le même droit à la parole appartient à chacun.'],
    ['Accueillir et aider une élève arrivée en cours d’année', 2, 'Accueillir et soutenir quelqu’un illustrent la fraternité.'],
    ['Pouvoir proposer une idée différente', 0, 'La liberté permet d’exprimer une proposition différente dans le respect des autres.'],
    ['Donner à chaque votant le même nombre de voix', 1, 'Le vote illustre l’égalité quand chaque voix compte de la même façon.'],
    ['Préparer ensemble un colis pour des personnes isolées', 2, 'Agir solidairement en faveur d’autres personnes illustre la fraternité.'],
    ['Choisir un livre ou un autre pour la lecture libre', 0, 'Choisir permet d’exercer sa liberté parmi les possibilités communes.'],
    ['Refuser d’écarter un élève du jeu en raison de son origine', 1, 'L’égalité interdit de traiter moins bien quelqu’un à cause de son origine.'],
    ['Prendre le temps de consoler un camarade triste', 2, 'La fraternité inclut l’attention que l’on porte aux autres.'],
    ['Avoir le droit de penser autrement que son ami', 0, 'La liberté de penser protège le droit d’avoir une autre opinion.'],
    ['Permettre l’accès à la même activité en adaptant le matériel', 1, 'Viser l’égalité peut demander des aides différentes pour permettre à chacun de participer.'],
    ['Se relayer pour soutenir une personne qui a du mal', 2, 'Aider ensemble est un exemple de solidarité et de fraternité.'],
  ]);

export default [
  chapter('emc', 'ensemble', 'Apprendre ensemble et vivre ensemble', 'Vivre ensemble', 'group', [commonGood, republic, motto]),
];
