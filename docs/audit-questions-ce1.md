# Revue des questions du CE1

Base de la revue : `dd2b21f`. La version publiée `05c6db0` contient les mêmes fichiers de contenu ; son diff est limité au service worker généré. Périmètre : 5 matières actives, 26 chapitres, 114 leçons et 26 défis. Les matières sans parcours CE1 n’ont pas de banque à relire.

Les défis reprennent les banques de leurs leçons : une question partagée est relue une fois, puis vérifiée dans ses modes d’utilisation. Le contrôle échantillonne les leçons hors défi ; les erreurs en leçon, en défi ou en contrôle peuvent alimenter la liste de révision. On compte les entrées écrites à la main, puis, séparément, les familles de génération et les adaptations qui changent la tâche. Tirer une question au hasard ou mélanger ses choix ne crée pas une nouvelle famille.

Les 10 banques de tri ou de paires du CE1 proposent 161 rappels autonomes, partagés entre révision et contrôle. Les moteurs acceptent ces questions facultatives sans modifier la règle du jeu.

## Français

| Chapitre | Entrées d’origine relues | Révision et contrôle | Reprises au défi |
|---|---:|---|---:|
| Décoder et lire à voix haute | 75 | 15 découpages aussi joués en sélection ; les mêmes phrases ne sont comptées qu’une fois | 75 |
| Comprendre des textes et écouter | 75 | 45 questions sur 15 documents, 15 écoutes avec rappel écrit, 15 indices à sélectionner adaptés en QCM | 60 |
| Écrire et relire | 75 | 15 phrases en tuiles et 15 récits adaptés en QCM ; deux relances possibles par récit | 75 |
| Jouer avec les mots | 75 | 15 paires jouées en mémoire et reprises dans des tâches de parenté lexicale | 75 |
| Les mots dans la phrase | 100 | 70 sélections adaptées en QCM, 30 QCM d’accord | 100 |
| Écrire les verbes et les mots | 96 | 18 formes du passé composé aussi jouées en tuiles ; 15 dictées adaptées en QCM | 96 |

**496 entrées distinctes, aucune famille de génération d’items ni entrée restante.** Les banques de défi ou les variantes de manipulation dérivent du même contenu.

- **Lecture et écriture.** Les étiquettes de ton et de type cèdent la place à des choix de lecture, de formulation ou de transformation. Les suites de récit opposent des réponses qui reprennent le même décor mais contredisent un détail.
- **Compréhension et vocabulaire.** Les réponses proches obligent à relier des indices. Pour déduire le sens de « sommet », Lou atteint les boules sans escabeau mais doit grimper et tendre le bras pour poser l’étoile. Les nouvelles reprises des paires font distinguer parenté lexicale, ressemblance des lettres et proximité de sens.
- **Grammaire et conjugaison.** Les rappels opposent le groupe sujet entier à un fragment ou à un complément. Les terminaisons s’exercent en changeant le sujet, au lieu de découper une forme déjà donnée. Reconnaître le sujet ou le verbe conjugué reste une étape utile à l’accord.
- **Limite.** La prosodie et l’écriture libre s’exercent sans notation automatique. Le rappel écrit d’une écoute vérifie la compréhension du texte ; l’écoute en leçon évalue l’oral.

## Mathématiques

| Chapitre | Banques | Gabarits générés | Items écrits à la main | Exercices distincts relus | Retouchés | Variantes contrôle / défi |
|---|---:|---:|---:|---:|---:|---:|
| Les nombres jusqu’à 1 000 | 4 | 9 | 3 | 144 | 58 | 144 / 144 |
| Les calculs et les opérations | 6 | 18 | 0 | 401 | 39 | 401 / 386 |
| Résoudre des problèmes | 6 | 14 | 0 | 123 | 43 | 123 / 108 |
| Les fractions d’un tout | 5 | 8 | 2 | 232 | 95 | 232 / 208 |
| Longueurs et masses | 4 | 5 | 20 | 111 | 30 | 111 / 86 |
| Les euros et les centimes | 4 | 7 | 0 | 103 | 79 | 103 / 88 |
| Heures, dates et durées | 4 | 9 | 3 | 126 | 105 | 164 / 107 |
| Solides, figures et déplacements | 5 | 7 | 18 | 130 | 78 | 130 / 114 |
| Tableaux et diagrammes | 4 | 10 | 0 | 84 | 66 | 102 / 66 |
| **Total** | **42** | **87** | **46** | **1 454** | **593** | **1 510 / 1 307** |

Un gabarit transforme des paramètres (nombres, figures ou jours) en variantes d’un même exercice. Un changement d’opération, de type de problème ou de procédure compte séparément. Ainsi, compter des rangées de jetons sur un dessin et calculer un produit sans dessin sont deux gabarits. Le seul changement de données, de mise en forme ou de sens de rotation n’est pas recompté. Les 46 items écrits à la main ont leur propre énoncé et corrigé ; en mesures, ils comprennent 15 estimations de longueur, 2 questions de conversion ou de comparaison de longueurs et 3 questions sur les masses. Les 1 454 exercices distincts se répartissent en 46 items écrits et 1 408 instances générées par les 87 gabarits, dont les règles et les cas limites ont été vérifiés. Le contrôle distingue les visuels et peut poser plusieurs questions de succession pour une même séquence. Aucune banque mathématique ne reste à relire.

Deux leçons appellent une règle `generate` à chaque manche. La droite des nombres tire dans 24 tracés préconstruits (pas de 1, 5, 10 ou 100 ; repères dont 0 et 1 000). Le ruban combine cinq départs de 0 à 4 avec cinq longueurs de 2 à 6 : les 25 couples sont vérifiés, y compris le cas où l’arrivée à 10 impose de proposer les deux distracteurs en deçà.

- **Nombres et calcul.** Les comparaisons entre écritures remplacent les égalités à l’identique. L’élève calcule pour trier les expressions ; en révision et contrôle, il saisit leur résultat. Les corrigés des soustractions posées expliquent les échanges, y compris quand il faut prendre une centaine avant de prendre une dizaine.
- **Problèmes et fractions.** On distingue les boîtes entièrement remplies du reste ; le corrigé du partage décrit la distribution une bille par boîte à chaque tour. Les distracteurs sur les fractions opposent notamment la confusion entre numérateur et dénominateur, ou entre deux morceaux et deux moitiés : pour conserver ce tri, il faut constater l’égalité des parts.
- **Mesures et monnaie.** L’unité devient le résultat d’une estimation, les masses couvrent aussi l’égalité et un corrigé de règle sortant de son échelle a été rectifié. À la caisse, le contrôle demande combien de pièces de 1 € il manque : il évalue la composition du prix sans prétendre reproduire la manipulation.
- **Temps, géométrie et données.** Passer à demain après le dernier jour d’un mois ou reculer avant l’heure ronde entraîne une démarche. Les solides se distinguent par leurs propriétés plutôt que leur seul nom. Pour les figures et le carré à compléter, les descriptions destinées au lecteur d’écran donnent les observations du dessin (suite de longueurs ou extrémités sur le quadrillage) ; l’élève en déduit la réponse. Les catégories à comparer changent de place dans les tableaux et certains diagrammes se lisent de deux en deux.
- **Limite.** L’écran corrige la réponse, sans vérifier le tracé ni la pose d’une opération sur le cahier. En contrôle, une question sur l’ordre vérifie une succession locale ; l’atelier vérifie toute la suite.

## Questionner le monde

| Chapitre | Entrées d’origine relues | Adaptation revue | Reprises au défi |
|---|---:|---|---:|
| Les êtres vivants et la santé | 45 | 15 cartes de tri avec rappel d’observation autonome | 45 |
| L’eau, l’air et la matière | 45 | 15 cartes de tri adaptées à une situation qui renseigne sur l’état de la matière | 45 |
| Les objets autour de nous | 60 | 15 paires objet–usage adaptées à une tâche ou un essai | 45 |
| Le temps qui passe | 47 | 16 suites, soit 42 relances de succession possibles | 47 |
| L’espace et les modes de vie | 61 | 15 lieux à pointer en leçon et à identifier sur le plan en rappel | 46 |

**258 entrées d’origine distinctes, dont 216 retravaillées et 42 conservées en l’état.** Aucune famille de nouveaux scénarios générés ni entrée restante. Les trois banques de tri ou de paires, l’ordre et le plan ont chacun leur adaptation de révision et de contrôle. Le nombre de questions distinctes de révision et contrôle passe de 279 à 284 : les relances des 16 séquences passent de 37 à 42 (pour le chapitre Temps, 68 à 73). Les autres chapitres gardent leur volume de questions.

- **Vivant et santé.** Comparer des plantes à arrosage différent, distinguer ce qu’on a semé de ce qui a effectivement germé, ou rechercher les os et poils qui renseignent sur la proie. Le tri d’un organisme vivant reste utile ; en rappel, la réponse s’appuie sur un indice ou un changement observé.
- **Matière.** Un glaçon restant dans une flaque illustre la coexistence des deux états. Casser la glace et la faire fondre deviennent deux opérations à distinguer. L’état d’un matériau se déduit de son comportement ; le choix de classement n’est pas une étiquette à reconnaître par son nom.
- **Objets.** Associer un outil à son usage reste le but du jeu de paires. Le rappel demande, par exemple, comment utiliser une loupe pour obtenir une image nette, ou quoi vérifier si le casque est branché mais que les haut-parleurs fonctionnent encore.
- **Temps et espace.** Le calendrier sert à déplacer un rendez-vous. Pour un souvenir de rentrée, on distingue le témoin qui y était d’une personne qui a seulement visité les lieux. Le plan du quartier conserve ses repères et leur accès clavier ; en rappel, la position et le symbole servent à identifier le lieu. Comparer deux trajets permet de dire ce que les schémas montrent, et pourquoi ils ne donnent pas la durée.
- **Limite.** La lecture à voix haute de la consigne ne décrit pas automatiquement les SVG. Le rappel sur le plan conserve le repère étoilé et son indice ; une relance d’ordre vérifie une succession, pas la séquence complète.

## Enseignement moral et civique

| Chapitre | Entrées d’origine relues | Adaptation revue | Reste |
|---|---:|---|---:|
| Comprendre et respecter les autres | 47 questions et 15 cartes | 15 extraits à interpréter en révision et contrôle ; le défi reprend les 47 questions | 0 |
| Les règles de la vie ensemble | 32 questions et 16 cartes | 16 situations d’usage des biens en révision et contrôle ; le tri est aussi repris dans le défi | 0 |
| Les principes et les symboles de la République | 46 questions et 15 paires | 15 rappels contextualisés en révision et contrôle ; le défi reprend les 46 questions | 0 |

**171 entrées d’origine, aucune famille de génération de situations.** Trois banques de manipulation et leurs 46 adaptations : deux tris et un jeu de paires. Chaque adaptation est commune à la révision et au contrôle. Dans le jeu, la rétroaction explique le choix de boîte ou l’association ; une erreur enregistre la question autonome, avec sa réponse et son explication.

- **Émotions et respect.** « Je suis fier » donnait l’émotion dans la consigne. L’élève repère désormais la parole qui montre la fierté après un effort. Le tri d’émotions reste utile : identifier ce qu’une personne *exprime* dans ses mots ne revient pas à lui attribuer une émotion certaine à partir d’un geste. Les cartes qui répétaient le nom de la boîte font plutôt interpréter « avoir le cœur lourd », « avoir la trouille » ou « ne plus oser avancer ». Pour le harcèlement, on repère la répétition et le corrigé rappelle qu’on peut demander de l’aide dès la première fois.
- **Règles collectives.** Ranger des objets dans « pour une personne » ou « pour le groupe » entraîne la distinction dans le jeu. En contrôle et en révision, l’élève décide comment s’en servir : demander au propriétaire ou suivre une règle d’usage commun. Le feu vert avec une voiture qui approche et la lampe qui s’allume malgré son fil abîmé opposent deux indices réellement concurrents.
- **Principes et symboles.** Lire une inscription à la mairie sert à relier l’égalité aux droits. Apparier « Marianne » et sa définition reste utile en mémoire ; en contrôle, le buste qui reste quand le maire change distingue le symbole de la personne élue. Les paroles intégrales de La Marseillaise restent accessibles après la réponse ; elles ne donnent plus le corrigé avant une question de rappel. L’extrait sonore conserve son repère écrit.
- **Exception justifiée.** Quelques rappels courts restent adaptés (identifier le drapeau, retenir « 112 », retrouver la date de la fête nationale). Une question de sécurité simple peut évaluer le premier geste à acquérir, surtout si les variantes font distinguer deux conduites plausibles.

## Anglais

| Chapitre | Entrées relues | Groupes de variantes | Reste |
|---|---:|---:|---:|
| Bonjour, c’est moi ! | 80 | 27 | 0 |
| Dans ma classe | 71 | 23 | 0 |
| Jouer et chanter | 50 | 19 | 0 |

**201 répliques distinctes, 69 groupes de variantes, aucune réplique générée au hasard.** Pour chacun des 11 ateliers, les répliques, choix et explications ont été relus en leçon et défi avec audio et transcription, puis dans le rappel écrit de révision/contrôle (audio disponible au toucher). En leçon et en défi, le tirage prend d’abord une réplique dans chaque groupe distinct disponible ; le contrôle choisit parmi les répliques. Ces deux règles changent le tirage, pas le contenu évalué.

- **L’enfant.** « My friend is happy » ne renseigne pas sur l’état de la personne qui parle. Le visage à associer doit désormais correspondre à la phrase, en distinguant notamment *happy*, *sad*, *tired* et *angry*. Les questions sur le prénom, l’âge et la famille restent des tâches de compréhension, avec des contrastes du même thème.
- **La classe.** Lever la main, s’asseoir, ouvrir ou montrer le livre demandent de comprendre la consigne et de choisir le geste. Le contexte de l’échange précise le sens de « Here you are » : tendre un objet, plutôt que remercier ou répondre « de rien ».
- **L’univers enfantin.** L’extrait « Out came the sun and dried up all the rain » mentionne aussi la pluie ; demander ce que le début décrit discrimine les deux réponses. « Up above the world so high » permet de comprendre la position, sans supposer que la réplique prononce le mot *star*. L’élève peut mimer un mouvement, choisir où poser la main ou illustrer un extrait. Les 201 clips Emma d’origine restent associés aux mêmes répliques.

## Profils existants

Une fiche déjà enregistrée contient sa consigne, ses choix, sa réponse et son explication. Elle reste cohérente et se révise avec son propre corrigé. Les nouvelles questions alimentent les prochaines fiches ; l’historique n’est pas régénéré. Le test DOM recharge un ancien profil CE1, répond à une fiche archivée et contrôle la conservation des étoiles et la mise à jour des XP.

## Vérification

Tests de contenu, d’audio, de migration et de régression CE2 exécutés. Sous `?test=1` dans jsdom : 114 leçons et 26 défis joués, correction en leçon et dans la révision, contrôle blanc terminé avec correction différée et nouvelle fiche, ancien profil rechargé, clé du profil réel intacte. Rendu et écoute sur appareil réel non vérifiés.
