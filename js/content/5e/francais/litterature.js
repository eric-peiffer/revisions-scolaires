import { chapter, lesson, question } from '../outils.js';

const heroes = chapter('francais', 'fr-heros', 'Devenir héroïne/héros : destins romanesques', 'Héroïnes et héros', [
  lesson('fr-heros-lecture', 'Des personnages à l’épreuve', 'file', 'doc', {
    count: 2,
    docs: [
      {
        title: 'Alice franchit un seuil',
        source: 'Lewis Carroll, Les Aventures d’Alice au pays des merveilles (1865), chap. I — passage reformulé.',
        text: 'Alice s’ennuie près de sa sœur. Un Lapin Blanc passe en courant. Lorsqu’il sort une montre de sa poche, Alice se lève et le suit jusque dans son terrier. Elle n’a pas pensé à la manière dont elle en ressortirait.',
        questions: [
          question('Quel détail décide Alice à suivre le lapin ?', 'Il tire une montre de sa poche.',
            ['Il court devant elle.', 'Il se cache sous un arbre.', 'Il appelle Alice par son nom.'],
            'Le lapin qui court n’a d’abord rien d’exceptionnel. La montre et la poche lui donnent des habitudes humaines qui éveillent la curiosité d’Alice.'),
          question('Que révèle la façon dont Alice entre dans le terrier ?', 'Elle suit le lapin sans réfléchir à son retour.',
            ['Elle suit le lapin après avoir repéré une sortie.', 'Elle hésite à entrer parce qu’elle pense à sa sœur.'],
            'La dernière phrase précise qu’Alice n’a pas pensé à sa sortie. Sa curiosité l’emporte sur sa prudence.'),
        ],
      },
      {
        title: 'De l’adversaire à l’allié',
        source: 'Alexandre Dumas, Les Trois Mousquetaires (1844), chap. V — passage reformulé.',
        text: 'D’Artagnan a rendez-vous avec Athos, Porthos et Aramis : il doit se battre en duel contre chacun d’eux. Mais les gardes du cardinal arrivent pour empêcher le duel et arrêter les mousquetaires. D’Artagnan décide de se ranger du côté de ceux qu’il devait affronter.',
        questions: [
          question('Qu’est-ce qui provoque le retournement de situation ?', 'L’arrivée des gardes du cardinal',
            ['Une excuse de D’Artagnan avant le rendez-vous', 'Le départ des trois mousquetaires', 'Une invitation du roi'],
            'L’arrivée des gardes crée une menace commune. Les adversaires du duel peuvent dès lors devenir des alliés.'),
          question('Que révèle surtout le choix de D’Artagnan ?', 'Il accepte de prendre parti et de s’exposer.',
            ['Il refuse de se mêler de la situation.', 'Il obéit aux ordres des gardes.', 'Il s’en remet au hasard.'],
            'Son geste a un coût possible : il choisit de soutenir les mousquetaires alors qu’il pourrait rester à l’écart.'),
        ],
      },
    ],
  }),
  lesson('fr-heros-indices', 'Portrait, acte ou jugement ?', 'chapters', 'sort', {
    recallPrompt: 'Qu’apprend-on sur le personnage dans cet extrait : son apparence, son action ou l’avis d’un témoin ?',
    bins: [
      { id: 'portrait', label: 'Détail du portrait' },
      { id: 'acte', label: 'Acte du personnage' },
      { id: 'jugement', label: 'Jugement d’un témoin' },
    ],
    items: [
      { label: 'Une cicatrice coupait son sourcil.', bin: 'portrait', explain: 'Ce détail physique permet de se représenter le personnage.' },
      { label: 'Elle refusa d’abandonner son compagnon.', bin: 'acte', explain: 'Son refus est une décision qui peut changer le cours de l’histoire.' },
      { label: 'À mes yeux, elle était la plus brave de tous.', bin: 'jugement', explain: '« À mes yeux » signale le point de vue du témoin : il évalue le courage du personnage.' },
      { label: 'Il confia sa carte à la nouvelle venue.', bin: 'acte', explain: 'Le verbe « confia » indique ce que le personnage fait ; ce geste peut montrer sa confiance.' },
    ],
  }),
]);

const poetry = chapter('francais', 'fr-poesie', 'Voyager en poésie : « Du monde entier au cœur du monde »', 'Voyage en poésie', [
  lesson('fr-poesie-lecture', 'Voyages et paysages en vers', 'file', 'doc', {
    count: 2,
    docs: [
      {
        title: 'Le voyage et le retour',
        source: 'Joachim du Bellay, Les Regrets, sonnet XXXI (1558), premier quatrain — graphie modernisée.',
        text: 'Heureux qui, comme Ulysse, a fait un beau voyage,<br>Ou comme cestuy-là qui conquit la toison,<br>Et puis est retourné, plein d’usage et raison,<br>Vivre entre ses parents le reste de son âge !<br><small>cestuy-là : celui-là · usage : expérience</small>',
        questions: [
          question('Quel moment succède au voyage dans ce quatrain ?', 'Le retour auprès des siens',
            ['Un nouveau départ en mer', 'La rencontre avec Ulysse', 'La découverte de la toison au foyer'],
            '« Et puis est retourné » marque la suite du voyage ; « vivre entre ses parents » évoque le retour auprès des siens.'),
          question('Quels mots forment les rimes embrassées (ABBA) ?', 'voyage / toison / raison / âge',
            ['voyage / toison / raison / parents', 'Ulysse / toison / raison / âge', 'voyage / toison / usage / âge'],
            'Regarde le dernier mot de chaque vers. Les sons de « voyage » et « âge » entourent ceux de « toison » et « raison ».'),
        ],
      },
      {
        title: 'Un paysage à traverser',
        source: 'Victor Hugo, Les Contemplations, « Demain, dès l’aube… » (1856), deuxième strophe.',
        text: 'Je marcherai les yeux fixés sur mes pensées,<br>Sans rien voir au dehors, sans entendre aucun bruit,<br>Seul, inconnu, le dos courbé, les mains croisées,<br>Triste, et le jour pour moi sera comme la nuit.',
        questions: [
          question('Qu’est-ce qui occupe l’attention du « je » pendant sa marche ?', 'Ses pensées',
            ['Les bruits des environs', 'Les personnes qu’il croise', 'La beauté du lever du soleil'],
            '« Les yeux fixés sur mes pensées » exprime une attention tournée vers lui-même. « Sans rien voir » et « sans entendre » le confirment.'),
          question('Quel effet produit la comparaison du jour avec la nuit ?', 'Elle fait sentir que la tristesse assombrit le jour.',
            ['Elle décrit l’obscurité réelle du paysage.', 'Elle indique que le marcheur a attendu la nuit pour partir.'],
            'Le mot « comme » rapproche le jour de la nuit. « Pour moi » montre que cette obscurité traduit le ressenti de celui qui parle.'),
        ],
      },
    ],
  }),
  lesson('fr-poesie-images', 'Des images pour faire voyager', 'chapters', 'sort', {
    recallPrompt: 'Le rapprochement se fait-il avec un mot de comparaison ou directement, par une métaphore ?',
    bins: [
      { id: 'comparaison', label: 'Comparaison' },
      { id: 'metaphore', label: 'Métaphore' },
    ],
    items: [
      { label: 'Les voiles luisaient telles des ailes.', bin: 'comparaison', explain: '« Telles » rapproche explicitement les voiles et les ailes par leur forme ou leur éclat.' },
      { label: 'Les dunes étaient une mer immobile.', bin: 'metaphore', explain: 'Le texte assimile directement les dunes à une mer dont les vagues seraient immobiles.' },
      { label: 'La route ondulait comme un ruban.', bin: 'comparaison', explain: '« Comme » rapproche les courbes de la route de celles d’un ruban.' },
      { label: 'Ce sentier est un fil d’argent dans la lande.', bin: 'metaphore', explain: 'Le sentier est présenté comme un fil par l’image : aucun mot de comparaison ne relie les deux.' },
    ],
  }),
]);

const theater = chapter('francais', 'fr-theatre', 'Expérimenter et jouer au théâtre : la société sens dessus dessous', 'Théâtre et société', [
  lesson('fr-theatre-lecture', 'Les rôles à l’envers', 'file', 'doc', {
    count: 2,
    docs: [
      {
        title: 'Une leçon inattendue',
        source: 'Molière, Le Bourgeois gentilhomme (1670), acte II, scène 4 — extrait.',
        text: 'MONSIEUR JOURDAIN. — Quoi ! quand je dis : « Nicole, apportez-moi mes pantoufles, et me donnez mon bonnet de nuit », c’est de la prose ?<br>LE MAÎTRE DE PHILOSOPHIE. — Oui, Monsieur.<br>MONSIEUR JOURDAIN. — Par ma foi ! il y a plus de quarante ans que je dis de la prose, sans que j’en susse rien […].',
        questions: [
          question('Qu’est-ce qui crée le comique de la scène ?', 'Jourdain s’émerveille de faire quelque chose de tout à fait ordinaire.',
            ['Le maître de philosophie ne sait pas répondre.', 'Nicole refuse de parler à Jourdain.', 'Jourdain invente un mot que personne ne comprend.'],
            'La demande de pantoufles est banale. Le décalage entre cet exemple et l’émerveillement de Jourdain rend sa découverte comique.'),
          question('Comment un comédien peut-il faire entendre la surprise de Jourdain ?', 'Marquer une pause après « Quoi ! », puis poser la question d’un ton étonné.',
            ['Dire toute la réplique d’un ton assuré, comme si Jourdain connaissait déjà la réponse.', 'Parler sur le ton d’un ordre au maître de philosophie.'],
            '« Quoi ! » et la question montrent que Jourdain vient de découvrir quelque chose. Une pause peut souligner ce changement.'),
        ],
      },
      {
        title: 'Changer de place',
        source: 'Marivaux, L’Île des esclaves (1725), début de la pièce — passage reformulé.',
        text: 'Après le naufrage, Trivelin accueille les arrivants sur l’île. Iphicrate, qui commandait à son valet Arlequin, doit changer de place et de nom avec lui. L’échange est imposé pour amener les maîtres à comprendre comment ils traitaient ceux qui les servaient.',
        questions: [
          question('Qu’est-ce qui est renversé par la règle de l’île ?', 'La relation d’autorité entre maître et valet',
            ['L’ordre des événements du naufrage', 'La relation entre l’auteur et les spectateurs', 'La façon de construire un navire'],
            'Celui qui donnait les ordres perd sa position habituelle. Le changement de nom rend visible cet échange de rôles.'),
          question('À quoi sert cette expérience pour Iphicrate ?', 'À éprouver la situation de celui à qui il commandait',
            ['À apprendre à gouverner l’île', 'À conserver son ancienne autorité', 'À se faire passer pour Trivelin'],
            'La situation renversée fait éprouver au maître les effets de son comportement depuis la place du valet.'),
        ],
      },
    ],
  }),
  lesson('fr-theatre-jeu', 'À dire ou à jouer ?', 'chapters', 'sort', {
    recallPrompt: 'Sur scène, le personnage doit-il prononcer ce passage ou le jouer sans le dire ?',
    bins: [
      { id: 'replique', label: 'Réplique' },
      { id: 'didascalie', label: 'Didascalie' },
    ],
    items: [
      { label: 'LISETTE. — À mon tour de poser les questions !', bin: 'replique', explain: 'Le nom indique qui parle. Les mots après le tiret sont destinés à être prononcés.' },
      { label: '<i>Lisette s’installe dans le fauteuil de sa maîtresse.</i>', bin: 'didascalie', explain: 'Cette indication guide le jeu de scène ; le fauteuil peut matérialiser le changement de pouvoir.' },
      { label: 'LE VALET. — Vous voilà bien pressé de m’obéir !', bin: 'replique', explain: 'Le valet adresse des paroles au personnage en face de lui ; le ton peut faire entendre son ironie.' },
      { label: '<i>Après un silence, il recule d’un pas.</i>', bin: 'didascalie', explain: 'Le silence et le déplacement sont des indications de mise en scène.' },
    ],
  }),
]);

const tales = chapter('francais', 'fr-recits', 'Imaginer, sentir, raisonner : des histoires pour plaire et instruire', 'Plaire et instruire', [
  lesson('fr-recits-lecture', 'Une histoire qui fait réfléchir', 'file', 'doc', {
    count: 2,
    docs: [
      {
        title: 'Une discussion inégale',
        source: 'Jean de La Fontaine, Fables, « Le Loup et l’Agneau » (1668) — premier vers, puis passage reformulé.',
        text: '« La raison du plus fort est toujours la meilleure. »<br>Un loup accuse un agneau de troubler son eau. L’agneau répond qu’il boit en aval : l’eau coule du loup vers l’agneau. Le loup cherche alors d’autres motifs d’accusation, puis emporte l’agneau.',
        questions: [
          question('Quel fait permet à l’agneau de répondre à la première accusation ?', 'L’eau suit un sens qui l’empêche de troubler celle du loup.',
            ['L’eau ne coule pas dans le ruisseau.', 'Le loup est lui aussi placé en aval de l’agneau.', 'L’agneau n’a pas soif.'],
            '« En aval » signifie plus bas dans le sens du courant. L’eau troublée par l’agneau ne peut donc pas remonter vers le loup.'),
          question('Que révèle le dénouement sur les accusations du loup ?', 'Le loup cherche un prétexte plutôt que de répondre à l’argument de l’agneau.',
            ['Elles prouvent que l’agneau ment.', 'Elles établissent les règles d’un procès équitable.', 'Elles permettent au loup de reconnaître son erreur.'],
            'Le loup change d’accusation dès qu’on lui répond. Il impose sa force alors que l’agneau a donné une réponse logique.'),
        ],
      },
      {
        title: 'Un ami dans le malheur',
        source: 'Voltaire, Jeannot et Colin (1764), dénouement — passage reformulé.',
        text: 'Enrichi, Jeannot s’était détourné de son ancien ami Colin. Quand la fortune de sa famille disparaît, des personnes qu’il croyait proches lui ferment leur porte. Colin, lui, retrouve Jeannot et lui propose de l’aider.',
        questions: [
          question('Quel contraste éclaire le comportement de Colin ?', 'Il aide Jeannot quand d’autres lui tournent le dos.',
            ['Il s’enrichit au moment où Jeannot s’enrichit.', 'Il réclame un avantage avant d’aider Jeannot.', 'Il imite ceux qui ferment leur porte.'],
            'Le récit oppose l’aide de Colin au refus des autres. Son geste révèle une amitié qui ne dépend pas de la richesse.'),
          question('Quelle réflexion peut-on tirer de ce dénouement ?', 'Les actes dans le malheur peuvent révéler la solidité d’une amitié.',
            ['Une grande fortune garantit une amitié durable.', 'Il faut toujours oublier ses anciens amis.', 'Un ami véritable ne connaît jamais de difficulté.'],
            'Observe qui reste auprès de Jeannot quand sa situation change : c’est de cette opposition que se dégage la leçon.'),
        ],
      },
    ],
  }),
  lesson('fr-recits-lecon', 'Du récit à la leçon', 'chapters', 'sort', {
    recallPrompt: 'Cette phrase raconte-t-elle un événement précis ou propose-t-elle une leçon valable au-delà du récit ?',
    bins: [
      { id: 'recit', label: 'Épisode raconté' },
      { id: 'lecon', label: 'Leçon générale' },
    ],
    items: [
      { label: 'Le corbeau ouvrit le bec et laissa tomber son fromage.', bin: 'recit', explain: 'La phrase raconte une action située dans l’histoire du Corbeau et du Renard.' },
      { label: 'Méfie-toi des compliments intéressés.', bin: 'lecon', explain: 'Ce conseil peut s’appliquer dans d’autres situations : c’est une leçon qu’on peut tirer de la fable.' },
      { label: 'Le lion fut pris dans un filet.', bin: 'recit', explain: 'Ce fait survient à un personnage précis dans Le Lion et le Rat.' },
      { label: 'Même les plus forts peuvent avoir besoin des plus petits.', bin: 'lecon', explain: 'La phrase généralise ce que raconte Le Lion et le Rat : le rat peut aider le lion.' },
    ],
  }),
]);

export default [heroes, poetry, theater, tales];
