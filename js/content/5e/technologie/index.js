import { chapter, lesson, question } from '../outils.js';

const uses = chapter('technologie', 'technologie-usages', 'Objets techniques, usages et impacts', 'Ch. 1', [
  lesson('technologie-usages-comparer', 'Comparer des solutions pour un même besoin', 'eye', 'doc', {
    docs: [
      {
        title: 'Pour aller au collège',
        text: 'Mila rejoint son collège à 2 km par une piste cyclable. Elle compare un vélo classique, un vélo à assistance électrique et le bus. Le vélo électrique possède une batterie ; le bus transporte plusieurs passagers et ses passages sont fixés à l’avance.',
        questions: [
          question('Quel besoin ces trois solutions peuvent-elles satisfaire ?', 'Se déplacer jusqu’au collège',
            ['Entreposer une batterie', 'Produire une piste cyclable'],
            'Le besoin exprime ce que souhaite l’utilisateur ; le véhicule est une des solutions possibles.'),
          question('Quelle contrainte est propre au vélo à assistance électrique dans cette comparaison ?', 'Recharger la batterie pour bénéficier de l’assistance',
            ['Trouver un endroit où ranger le vélo', 'Connaître l’heure des passages du bus'],
            'Les deux vélos doivent pouvoir être rangés, mais seul le vélo assisté dispose ici d’une batterie à recharger.'),
          question('Que faut-il comparer pour discuter de l’impact environnemental de ces solutions ?', 'La fabrication, l’utilisation, l’entretien et la fin de vie',
            ['Seulement la vitesse maximale des véhicules', 'Uniquement les kilomètres parcourus le premier jour'],
            'Un bilan tient compte du cycle de vie entier. Pour comparer convenablement, on étudie aussi le service rendu, par exemple un trajet par personne.'),
          question('Quelle mesure permet de comparer la durée réelle du trajet en bus et à vélo ?', 'Chronométrer chaque trajet depuis le départ jusqu’à l’arrivée, attente comprise',
            ['Lire uniquement la vitesse maximale du bus', 'Mesurer la taille des pneus du vélo'],
            'On choisit un critère mesurable et une procédure commune qui prend en compte l’usage entier.'),
        ],
      },
      {
        title: 'Un bracelet qui compte les pas',
        text: 'Un bracelet peut afficher le nombre de pas sans compte en ligne. L’application associée propose aussi, en option, d’enregistrer l’historique des pas et des positions sur un serveur distant.',
        questions: [
          question('Quelle donnée est nécessaire pour afficher uniquement un total de pas ?', 'Le nombre de pas détectés',
            ['Le mot de passe du réseau Wi-Fi du collège', 'L’ensemble des positions du propriétaire'],
            'Afficher un total localement ne nécessite pas de connaître où la personne se trouve ni d’envoyer ses données à distance.'),
          question('Si l’utilisateur a seulement besoin du total de pas, quel réglage limite les données collectées ?', 'Laisser l’historique de position désactivé',
            ['Élargir le partage de l’historique', 'Accepter l’enregistrement de la position en continu'],
            'On utilise les fonctions et les autorisations nécessaires à son usage. Les positions révèlent des lieux fréquentés.'),
          question('Le bracelet tombe en panne. Quel choix peut prolonger sa durée d’usage ?', 'Le faire réparer lorsque la panne le permet',
            ['Le remplacer systématiquement par le modèle le plus récent', 'Effacer les anciens pas en espérant réparer la panne matérielle'],
            'Une réparation prolonge l’usage de l’appareil et peut éviter la fabrication d’un appareil neuf.'),
        ],
      },
    ],
  }),
  lesson('technologie-usages-vie-objet', 'Situer une action dans le cycle de vie', 'review', 'sort', {
    prompt: 'À quelle étape de la vie de l’objet appartient chaque action ?',
    bins: [
      { id: 'fabrication', label: 'Fabrication' },
      { id: 'usage', label: 'Utilisation ou entretien' },
      { id: 'fin', label: 'Fin de vie' },
    ],
    items: [
      { bin: 'fabrication', label: 'Assembler les pièces du cadre d’un vélo neuf.', explain: 'L’assemblage fait partie des opérations de fabrication du vélo.' },
      { bin: 'fabrication', label: 'Mouler le boîtier neuf d’une télécommande.', explain: 'La mise en forme du plastique fabrique une pièce avant l’usage de l’objet.' },
      { bin: 'usage', label: 'Graisser la chaîne d’un vélo utilisé tous les jours.', explain: 'L’entretien limite l’usure et prolonge le service rendu.' },
      { bin: 'usage', label: 'Paramétrer la luminosité de sa lampe de bureau.', explain: 'Le réglage est fait par l’utilisateur pour adapter le fonctionnement à son besoin.' },
      { bin: 'fin', label: 'Trier les matières d’un appareil définitivement hors d’usage en centre de traitement.', explain: 'Le tri sépare les matériaux pour permettre, selon le cas, leur recyclage ou un traitement adapté.' },
      { bin: 'fin', label: 'Déposer une pile usagée dans un point de collecte.', explain: 'La collecte séparée dirige la pile vers une filière de traitement appropriée.' },
    ],
    perRound: 6,
  }),
], 'Les objets et les systèmes techniques : leurs usages et leurs interactions, services rendus, choix et effets sur l’environnement et les données personnelles.');

const systems = chapter('technologie', 'technologie-fonctionnement', 'Comprendre et paramétrer un système', 'Ch. 2', [
  lesson('technologie-fonctionnement-lampe', 'Étudier une lampe automatique', 'bulb', 'doc', {
    docs: [
      {
        title: 'Une lampe de couloir',
        text: 'Un capteur indique si une présence est détectée. Un autre indique si le couloir est sombre. La carte programmable commande la lampe seulement si les deux conditions sont réunies. Une alimentation électrique fournit l’énergie.',
        questions: [
          question('Quelle information entre dans la carte programmable ?', 'La présence détectée par le capteur',
            ['La lumière produite par la lampe', 'Le courant reçu par la lampe'],
            'Le capteur transmet une information d’entrée. La carte la traite avant d’envoyer sa commande.'),
          question('Quelle est la sortie visible du système pour l’usager ?', 'L’éclairage produit par la lampe',
            ['Le passage de l’usager devant le capteur', 'La mesure de luminosité reçue par la carte'],
            'La sortie se manifeste ici par la lumière produite après la commande de la carte.'),
          question('Si une personne arrive dans le couloir déjà bien éclairé, que doit faire la lampe ?', 'Rester éteinte',
            ['S’allumer systématiquement', 'S’allumer parce qu’une seule condition suffit'],
            'La règle utilise « et » : la présence et l’obscurité doivent être réunies.'),
          question('Quel élément apporte l’énergie nécessaire à l’éclairage ?', 'L’alimentation électrique',
            ['La mesure de luminosité', 'L’information « présence détectée »'],
            'Les informations servent à décider. L’alimentation fournit l’énergie qui permet de faire fonctionner la lampe.'),
        ],
      },
      {
        title: 'Réglage sur une maquette',
        text: 'La maquette affiche une mesure de luminosité de 0 à 100 : plus le nombre est faible, plus il fait sombre. En présence d’une personne, la lampe s’allume si la mesure est strictement inférieure au seuil réglé.',
        questions: [
          question('Une présence est détectée. La mesure vaut 30 et le seuil 40. Quel résultat faut-il observer ?', 'Lampe allumée',
            ['Lampe éteinte', 'Lampe allumée seulement si on abaisse le seuil à 20'],
            '30 est inférieur à 40. Avec une présence détectée, les deux conditions sont réunies.'),
          question('Avec une mesure de 40 et un seuil de 40, que doit faire la lampe ?', 'Rester éteinte, même avec une présence détectée',
            ['S’allumer si une présence est détectée', 'Clignoter tant que la mesure ne change pas'],
            '« Strictement inférieur » exclut l’égalité. Un test à la valeur limite permet de repérer une confusion entre <b>&lt;</b> et <b>≤</b>.'),
          question('Pour que la lampe reste éteinte à la mesure 30 malgré une présence, quel seuil peut-on essayer ?', '20', ['40', '60'],
            '30 n’est pas inférieur à 20 : ce nouveau réglage exclut l’allumage dans cette situation.'),
        ],
      },
    ],
  }),
  lesson('technologie-fonctionnement-flux', 'Entrée, traitement ou sortie ?', 'settings', 'sort', {
    prompt: 'Repère la fonction décrite : acquisition d’une information, traitement d’une décision ou action en sortie.',
    bins: [
      { id: 'entree', label: 'Acquérir (entrée)' },
      { id: 'traitement', label: 'Traiter' },
      { id: 'sortie', label: 'Agir en sortie' },
    ],
    items: [
      { bin: 'entree', label: 'Un bouton détecte l’appui de l’utilisateur.', explain: 'Le bouton transmet l’état « appuyé » ou « relâché » au système.' },
      { bin: 'entree', label: 'Une sonde relève la température.', explain: 'Elle fournit une mesure que le programme peut ensuite utiliser.' },
      { bin: 'traitement', label: 'La carte compare la température à la consigne.', explain: 'La carte utilise sa règle pour décider de la réponse à envoyer.' },
      { bin: 'traitement', label: 'Le programme vérifie si deux conditions sont vraies ensemble.', explain: 'Il traite les informations d’entrée en appliquant une règle logique.' },
      { bin: 'sortie', label: 'Un moteur déplace une barrière.', explain: 'Le moteur convertit l’énergie reçue en mouvement : c’est un actionneur.' },
      { bin: 'sortie', label: 'Un avertisseur émet un son.', explain: 'L’avertisseur exécute une commande et produit un signal audible.' },
    ],
    perRound: 6,
  }),
  lesson('technologie-fonctionnement-reseau', 'Suivre une mesure dans un réseau local', 'globe', 'doc', {
    docs: [
      {
        title: 'Voir les mesures de la serre en salle de classe',
        source: 'Schéma textuel d’un réseau local fictif.',
        text: '<p>La carte de la serre mesure la température. Elle est reliée par un câble à un commutateur. Le même commutateur est relié par câble à l’ordinateur de la salle et à une borne Wi-Fi. Une tablette se connecte à la borne sans fil.</p>',
        questions: [
          question('Par quel chemin la mesure arrive-t-elle à la tablette ?', 'Carte → commutateur → borne Wi-Fi → tablette',
            ['Carte → tablette → borne Wi-Fi → commutateur', 'Carte → ordinateur → tablette sans passer par la borne'],
            'La donnée circule d’abord sur les câbles, puis par la liaison sans fil entre la borne et la tablette.'),
          question('Quel composant relie les équipements raccordés par câble ?', 'Le commutateur',
            ['Le capteur de température', 'La tablette'],
            'Le commutateur relie plusieurs équipements par câble et transmet les données sur le réseau local.'),
          question('Quelle liaison disparaît si on coupe seulement le Wi-Fi de la tablette ?', 'La liaison entre la tablette et la borne',
            ['La liaison entre la carte de la serre et le commutateur', 'La liaison entre l’ordinateur et le commutateur'],
            'La carte et l’ordinateur sont encore reliés par câble au commutateur. Seule la liaison sans fil de la tablette est interrompue.'),
          question('Deux cartes transmettent des mesures depuis deux serres. Pourquoi le réseau doit-il distinguer ces deux équipements ?', 'Pour savoir qui envoie les données et à qui transmettre une demande',
            ['Pour que les deux serres aient la même température', 'Pour que toutes les liaisons deviennent sans fil'],
            'Un équipement est identifié sur le réseau. Cela permet d’adresser un message à l’équipement voulu.'),
        ],
      },
    ],
  }),
], 'Structure, fonctionnement, comportement : composants, entrées et sorties, information et énergie, paramétrage et réseau local.');

const creation = chapter('technologie', 'technologie-creation', 'Mini-projet : un arrosage automatique', 'Ch. 3', [
  lesson('technologie-creation-arrosage', 'Tester le programme du prototype', 'flask', 'doc', {
    docs: [
      {
        title: 'Mission : arroser un bac de plantes',
        text: 'Le bac doit être arrosé lorsque la terre est sèche. Le dispositif doit aussi empêcher la pompe de démarrer lorsque le réservoir est vide. En classe, on commence avec une maquette où deux interrupteurs simulent les capteurs et un voyant simule la pompe.',
        questions: [
          question('Quel besoin le dispositif doit-il satisfaire ?', 'Arroser le bac lorsque c’est nécessaire',
            ['Installer un voyant quelle que soit son utilité', 'Mesurer uniquement la taille du bac'],
            'Les composants choisis sont des solutions ; le service attendu consiste à arroser le bac quand la terre est sèche.'),
          question('Quel test vérifie l’exigence liée au réservoir vide ?', 'Simuler une terre sèche et un réservoir vide : le voyant doit rester éteint',
            ['Simuler une terre humide et un réservoir plein : le voyant doit être éteint', 'Simuler une terre sèche et un réservoir plein : le voyant doit s’allumer'],
            'Avec une terre sèche, le système autoriserait l’arrosage si le réservoir contenait de l’eau. Le réservoir vide doit bloquer cette commande.'),
          question('Que permet surtout la maquette à interrupteurs et voyant ?', 'Vérifier la logique de commande avant l’essai sur le système réel',
            ['Mesurer la quantité d’eau effectivement distribuée', 'Mesurer la croissance des plantes'],
            'On manipule les entrées et on observe la sortie simulée. La maquette ne mesure ni le débit ni les effets sur les plantes.'),
        ],
      },
      {
        title: 'La logique attendue',
        text: 'Régler le seuil d’humidité sur 35. Si la mesure est inférieure à ce seuil <b>et</b> que le réservoir contient de l’eau, allumer le voyant ; sinon, l’éteindre. Le programme réévalue régulièrement les entrées.',
        questions: [
          question('Réservoir plein, mesure 31 : quelle réponse doit donner le prototype ?', 'Voyant allumé',
            ['Voyant éteint', 'Voyant qui change d’état sans raison'],
            '31 est inférieur à 35 et le réservoir contient de l’eau : la condition combinée est vraie.'),
          question('Pourquoi réévaluer les entrées pendant le fonctionnement ?', 'Pour pouvoir couper l’arrosage quand la terre est assez humide ou le réservoir vide',
            ['Pour conserver la première décision pour toujours', 'Pour que les capteurs n’aient plus jamais à fournir de mesure'],
            'La répétition permet d’adapter la commande aux nouvelles valeurs relevées par les capteurs.'),
          question('On remarque que l’arrosage est autorisé trop souvent et que le capteur fonctionne. Quel réglage peut-on tester ?', 'Abaisser le seuil d’humidité, par exemple de 35 à 25',
            ['Augmenter le seuil d’humidité, par exemple de 35 à 50', 'Supprimer la condition sur le réservoir'],
            'Exiger une mesure inférieure à 25 réduit les situations qui déclenchent l’arrosage. On vérifie ensuite l’effet par des essais.'),
          question('Le voyant s’allume avec une mesure de 30 alors que le réservoir est vide. Quelle correction faut-il vérifier dans le programme ?',
            'Exiger la présence d’eau dans la même condition que la terre sèche',
            ['Déclencher l’arrosage dès que l’une des deux conditions est vraie', 'Remplacer la mesure d’humidité par le numéro de l’essai'],
            'Les deux conditions doivent être vraies ensemble. Après correction, on rejoue le test en échec et les autres cas.'),
        ],
      },
    ],
  }),
  lesson('technologie-creation-prototyper', 'Du besoin aux résultats de test', 'clipboard', 'order', {
    sequences: [
      {
        title: 'Préparer un premier essai de l’arrosage automatique',
        steps: ['Écrire le besoin et les exigences', 'Décrire une règle avec les entrées et la sortie', 'Programmer la règle sur la maquette', 'Actionner les interrupteurs et noter les réponses du voyant'],
        explain: 'Un prototype sert à confronter la solution aux exigences. On compare chaque résultat observé à un résultat attendu.',
      },
      {
        title: 'Mettre au point une maquette qui déclenche au mauvais seuil',
        steps: ['Reproduire le défaut avec une mesure et un seuil connus', 'Repérer la comparaison incorrecte dans le programme', 'Corriger la comparaison sur la maquette', 'Refaire le même essai et un essai à la valeur limite'],
        explain: 'On garde d’abord les mêmes entrées pour vérifier la correction, puis on teste aussi l’égalité pour contrôler le seuil.',
      },
    ],
  }),
], 'Création, conception, réalisation et innovation : mini-projet de maquette programmable, manipulation des entrées, réglage, essais et correction.');

export default [uses, systems, creation];
