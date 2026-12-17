# Audit des questions de 5e

Base de lecture : `dd2b21f`, tête locale de `master` au départ. Le commit publié `05c6db0` a un historique séparé ; les deux arbres ne diffèrent que par `service-worker.js`. Aucune modification du service worker.

## Périmètre et comptage

**580 items rédigés inspectés, 55 chapitres, 12 matières.** Une séquence entière, une carte, une paire ou un repère compte pour un item ; dans un document, chaque question notée compte séparément. Les **55 défis** réemploient les banques des **120 leçons ordinaires ou ateliers** : pas de deuxième comptage. Pas de banque de contrôle blanc séparée. **551 items sources** alimentent le contrôle ; les 29 des ateliers facultatifs restent accessibles en leçon et en rappel. Le contrôle tire jusqu’à 20 questions, réparties par matière sélectionnée ; il ne garantit pas une question de chaque chapitre.

| Matière (items ; familles) | Chapitres : nombre exact par famille |
|---|---|
| Français (84 ; 5) | Héroïnes et héros 4 doc + 4 tri ; Poésie 4 + 4 ; Théâtre 4 + 4 ; Plaire et instruire 4 + 4 ; Lecture 4 + 4 ; Écriture 4 quiz + 3 ordres ; Oral 4 quiz + 4 tris ; Vocabulaire 4 + 4 ; Orthographe 5 repérages + 4 quiz ; Grammaire 6 repérages + 6 quiz. |
| Maths (104 ; 4) | Nombres 12 quiz + 10 tris ; Géométrie 12 + 10 ; Données 12 doc + 10 tris ; Proportionnalité 11 quiz + 10 tris ; Algorithmique 12 quiz + 5 ordres. |
| Histoire-géographie (76 ; 3) | Chrétientés et islam 7 frises + 6 doc ; Occident féodal 9 tris + 4 doc ; Europe moderne 7 frises + 6 doc ; Population et développement 7 doc + 6 tris ; Ressources 5 + 6 ; Risques 6 + 7. |
| EMC (29 ; 2) | Égalité et discriminations 8 doc + 7 tris ; Solidarité 6 + 8. |
| Anglais (40 ; 3) | Portraits, École et loisirs, Réel et imaginaire, Langues et histoires, Royaume-Uni : 3 doc + 3 phrases chacun ; Quotidien : 3 doc + 3 phrases + 4 écoutes (mêmes 4 supports en lecture si nécessaires). |
| Espagnol (36 ; 2) | Portraits, Quotidien, École et loisirs, Réel et imaginaire, Langues et histoires, Mexique : 3 doc + 3 phrases chacun. |
| Physique-chimie (41 ; 4) | Matière 7 doc + 6 tris ; Mouvements 6 quiz + 2 ordres ; Énergie 6 quiz + 6 tris ; Signaux 6 quiz + 2 ordres. |
| SVT (32 ; 4) | Planète 8 doc + 6 tris ; Vivant 7 quiz + 2 ordres ; Corps et santé 7 doc + 2 ordres. |
| Technologie (39 ; 3) | Usages 7 doc + 6 tris ; Fonctionnement 11 doc + 6 tris ; Création 7 doc + 2 ordres. |
| Arts plastiques (33 ; 5) | Représentation 4 quiz + 3 doc + 3 paires* ; Matière 4 quiz + 3 doc + 6 tris* ; Espace 4 quiz + 3 doc + 3 repères de schéma*. |
| Éducation musicale (33 ; 4) | Écoute 4 quiz + 3 doc + 3 constructions sonores* ; Création 4 quiz + 3 doc + 3 constructions rythmiques* ; Scène 4 quiz + 3 doc + 6 tris*. |
| EPS (33 ; 4) | Performance 4 quiz + 4 tris ; Déplacements 4 quiz + 2 ordres ; Prestation 4 quiz + 3 doc + 2 ordres* ; Opposition 4 quiz + 3 doc + 3 repères de schéma*. |

\* Atelier hors contrôle et hors défi. Les autres banques sont partagées entre leçon, défi, contrôle et rappel. Pour le comptage des familles, une vidéo ou un son joint à un quiz reste un quiz. Un événement de frise est un item.

## Adaptations examinées

Les dix familles de leçon ont été examinées, dont **huit avec transformation pour le rappel ou le contrôle**. Aucun générateur de nouvelles données pédagogiques en 5e. Les moteurs tirent des items écrits, mélangent des choix ou déterminent une variante de présentation ; les permutations n’ont pas été lues une à une.

| Famille | Sources | Règle et cas vérifiés |
|---|---:|---|
| Quiz | 134 | Question réutilisée avec son support ; calcul sur les relatifs, réponses numériques, unité, correction et distracteurs. Le quiz de remplacement des écoutes n’est pas recompté. |
| Documents | 187 | Titre, document, source et question restent ensemble ; tirage document puis question. Le poids différent des documents de deux ou trois questions conserve leur représentation ; aucun tirage uniforme par item n’est promis. |
| Tri | 157 | La carte est évaluée sur la notion nommée dans la consigne, même hors leçon. Chaque bac juste est unique ; une opposition binaire peut être pertinente (proportionnalité, lecture, métaphore). Les tris où plusieurs éléments coexistent indiquent ce qui doit être jugé. |
| Ordre | 22 | Avant, une transition aléatoire pouvait répéter le titre, perdre le visuel ou interroger une étape déjà maîtrisée. Une adaptation rédigée par séquence vérifie un choix ou une conséquence ; la remise en ordre intégrale reste jouable. |
| Repérage dans la phrase | 11 | Les crochets du modèle ne s’affichent pas ; réponses complètes, confusions de fonction ou de limites de groupe proposées à la place de segments tirés mécaniquement. Le geste de sélection des mots reste celui de la leçon. |
| Frise | 14 | Les dates distractrices viennent des autres événements et sont dédoublonnées ; les deux plages sont positives et les dates présentes sont distinctes. Les espacements touchables sont bornés par le moteur. Le QCM de date est conservé comme rappel des repères historiques ; il ne mesure pas la lecture d’un axe. |
| Construction | 42 | Avant, les permutations pouvaient se résoudre par la majuscule, la ponctuation ou une phrase manifestement impossible. En langues, deux confusions ciblées par phrase ; en musique, deux motifs concurrents. Le jeu par tuiles et la correction de production restent en leçon. |
| Mémoire | 3 | L’adaptation de rappel garde le dessin et la description accessible ; la carte est associée à un cadrage ou un effet de hors-champ. Une erreur de mémoire seule peut encore générer un rappel. |
| Schéma | 6 | Le rappel conserve le dessin, le repère actif et une indication de position ; l’élève distingue un emplacement d’exposition ou l’état d’un trajet, et non le numéro du repère. |
| Écoute | 4 | Enregistrements Emma inchangés ; écoute seule en leçon si disponible, avec repère écrit sur demande ; transcription dans l’adaptation de contrôle/rappel. La question isolée ne suppose plus que les quatre clips ont le même locuteur. |

Les questions en attente sont des copies entières. Au chargement, seules les copies 5e obsolètes identifiées sont retirées : aucune ancienne réponse n’est réassociée à une nouvelle consigne. Les identifiants, étoiles, autres niveaux et statistiques restent en place.

## Constats et décisions par matière

| Matière | Avant → après ; exemple | Reste identifié |
|---|---|---|
| Français | « Quel est le type de “Pourquoi… ?” » → écrire la question directe avec inversion. Au théâtre, choisir une mise en voix de Jourdain. Conserver les distinctions métaphore/comparaison et parole/indication scénique, qui servent à lire ou jouer. | La préparation de l’oral et de l’écriture reste évaluée à l’écrit ; production libre hors écran. |
| Maths | Identifier une « donnée de départ » déjà nommée → produire la formule du périmètre. « Quel type de figure ? » → déterminer les dimensions de la paroi à partir du tour et de la hauteur. Garder les tris qui demandent un calcul, un contre-exemple ou une comparaison de rapports. | La lecture du repère et les blocs sont vérifiés sur les figures existantes, sans rendre le contrôle manipulable. |
| Histoire-géographie | Date maintenue comme repère historique ; en histoire, distinguer vassalité et redevance, relier les routes de l’argent à plusieurs continents. En géographie, identifier l’aléa au sein d’un cas et distinguer coût, transport et desserte. | Charles Quint/Soliman, contraste mondial de pauvreté et étude de cas énergétique restent à approfondir ; les banques et les couvertures existantes ont été conservées. |
| EMC | Identifier le courriel qui étaye un soupçon, plutôt que définir abstraitement le rôle d’une preuve ; classer l’aide par son organisateur même si le bénéficiaire est hors UE. | Les exemples ne constituent pas une qualification juridique exhaustive. |
| Anglais | Proposer *must bring* face à *must to bring* et *can bring* ; identifier les quatre nations, avec confusion Irlande/Irlande du Nord. Maintenir les relevés simples lorsque l’élève doit comprendre une locution A2. | Quatre clips seulement ; le contrôle écrit ne mesure pas l’écoute ou la production A2. |
| Espagnol | *En verano, llueve* ne se résout plus par le seul déplacement des deux signes de ponctuation ; la correction explique le temps impersonnel. L’autoportrait représente la personne, pas seulement le visage. | Pas d’écoute notée ou de production libre mesurée par ce parcours LVB. |
| Physique-chimie | Appliquer une durée mesurée à la bonne portion de trajet ; identifier la sortie du convertisseur, distinguer signal et message. Le volume de l’eau, distinct de celui de la boîte, est explicite. | Les protocoles demeurent des préparations aux mesures réelles en classe. |
| SVT | Remplacer le « tube avec de l’eau seule » par un véritable témoin amidon + eau ; comparer les deux mesures à l’effort sans généraliser à partir d’un essai. | La revue porte sur les notions et les modèles scolaires représentés. |
| Technologie | Identifier la commande de la carte, distincte de l’effet visible ; faire agir la règle d’arrosage sur un réservoir vide et à la valeur limite. | Le réseau de la serre reste un schéma textuel ; pas de pilotage d’un prototype. |
| Arts plastiques | Choisir le placement de l’éclairage à partir de l’ombre recherchée, comparer deux surfaces de même forme. Le rappel porte aussi sur le dessin original. | Les œuvres restent abordées par description et les gestes se font en atelier. |
| Éducation musicale | Comprendre l’effet des silences avant un appel, déplacer un accent, reconnaître un ostinato à partir de notes. Les alternatives écrites des sons sont distinctes de la correction. | La voie sans son reste volontairement accessible et n’évalue pas l’écoute seule. Pas de comparaison d’enregistrements instrumentaux complets. |
| EPS | Appliquer la règle du saut aux deux traces, comparer les proportions de passes, retrouver un repère de trajet et un signal commun. | Orientation décrite par situations ; une carte de parcours à croquis reste une amélioration possible. Pratique motrice en classe. |

Reste transversal : les contrôles ne reproduisent pas les gestes de placement ou de production. La revue n’est pas une revalidation des éditions des extraits ou des programmes officiels ; elle porte sur les banques et leurs usages dans l’application.
