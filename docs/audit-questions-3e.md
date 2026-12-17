# Audit des questions de 3e

Base de travail : `dd2b21f` (master local). Les contenus sous `js/content/3e/` sont identiques à la publication `05c6db0`, dont la branche suit un historique distinct. Le périmètre couvre les douze matières publiées, y compris les activités complémentaires et l’EPS.

## Inventaire de la version publiée

Une unité est une question directe (Q), une question sur document (D), une phrase à manipuler (P), un extrait à baliser (B), une dictée ou lacune (L), une séquence (O), une carte de tri (T), une paire (M), un repère de carte (C), de schéma (S) ou de frise (F). Une séquence n’est comptée qu’une fois même lorsqu’elle donne plusieurs rappels « juste après ». Les quatre choix d’une question et les étiquettes leurres d’un schéma ne sont pas des items indépendants. G décompte les branches pédagogiques des générateurs mathématiques ; leurs tirages numériques ne sont pas recensés un à un.

| Matière — chapitre | Leçons hors défi | Unités sources (par activité) | Total | G |
|---|---:|---|---:|---:|
| Français — Se raconter | 4 | D9 Q9 P5 B3 | 26 | — |
| Français — Dénoncer | 3 | D9 Q9 O4 | 22 | — |
| Français — Poésie | 4 | D9 Q9 P4 B3 | 25 | — |
| Français — Individu et pouvoir | 3 | D9 Q8 O3 | 20 | — |
| Français — Progrès | 4 | D6 Q7 P4 T6 | 23 | — |
| Français — Grammaire | 4 | Q19 P5 B4 | 28 | — |
| Français — Réécriture | 3 | P6 L8 Q8 | 22 | — |
| Français — Rédaction | 2 | O4 Q8 | 12 | — |
| Maths — Nombres | 2 | Q6 D3 | 9 | — |
| Maths — Équations | 2 | Q6 O2 | 8 | — |
| Maths — Fonctions | 6 | Q5 D6 C8 O3 | 22 | 8 |
| Maths — Géométrie | 6 | Q6 D3 C5 T14 O3 | 31 | 11 |
| Maths — Données | 2 | Q5 D3 | 8 | — |
| Maths — Algorithmes | 3 | Q5 O2 | 7 | 5 |
| Histoire — Guerres totales | 3 | D9 Q10 F12 | 31 | — |
| Histoire — Monde depuis 1945 | 3 | D9 Q11 F12 | 32 | — |
| Histoire — République | 3 | D6 Q11 F11 | 28 | — |
| Géographie — Dynamiques territoriales | 9 | D22 Q9 P4 C13 S6 | 54 | — |
| Géographie — Aménagement | 6 | D13 Q9 O3 C6 S6 | 37 | — |
| Géographie — France et UE | 8 | D15 Q9 F9 C14 S6 | 53 | — |
| Histoire-Géographie — Méthodes | 2 | O3 Q7 | 10 | — |
| EMC — Règles de la démocratie | 3 | D9 Q10 O3 | 22 | — |
| EMC — Opinion et débat | 4 | D9 Q9 P4 T6 | 28 | — |
| EMC — Engagement collectif | 3 | D9 Q9 O3 | 21 | — |
| Anglais — Langages | 3 | D4 P5 Q6 | 15 | — |
| Anglais — École | 4 | D4 O3 P4 Q5 | 16 | — |
| Anglais — Voyages | 3 | D4 Q5 P4 | 13 | — |
| Anglais — Rencontres | 3 | D4 P4 Q5 | 13 | — |
| Espagnol — Langages | 3 | D4 P4 Q5 | 13 | — |
| Espagnol — École | 3 | D4 O3 P4 | 11 | — |
| Espagnol — Voyages | 3 | D4 O3 Q5 | 12 | — |
| Espagnol — Rencontres | 3 | D4 P4 Q5 | 13 | — |
| Physique-chimie — Matière | 4 | Q8 D7 P5 T6 | 26 | — |
| Physique-chimie — Mouvements | 3 | Q8 D6 O3 | 17 | — |
| Physique-chimie — Énergie | 3 | Q8 D7 O3 | 18 | — |
| Physique-chimie — Signaux | 4 | Q7 D6 P4 S3 | 20 | — |
| SVT — Génétique | 3 | Q8 D6 O3 | 17 | — |
| SVT — Évolution | 4 | Q7 D5 P4 M4 | 20 | — |
| SVT — Santé | 3 | Q8 D5 O3 | 16 | — |
| SVT — Planète | 4 | Q7 D5 P4 O2 | 18 | — |
| Technologie — Usages | 3 | Q8 D7 O3 | 18 | — |
| Technologie — Systèmes | 4 | Q8 D7 P4 S3 | 22 | — |
| Technologie — Projet | 3 | Q8 D6 O3 | 17 | — |
| Arts plastiques — Représentation | 3 | Q6 D3 M3 | 12 | — |
| Arts plastiques — Matérialité | 2 | Q6 O3 | 9 | — |
| Arts plastiques — Espace | 2 | Q5 P5 | 10 | — |
| Éducation musicale — Comparer | 3 | Q6 D3 P3 | 12 | — |
| Éducation musicale — Créer | 2 | Q5 O3 | 8 | — |
| Éducation musicale — Histoire des arts | 3 | Q3 D3 P4 | 10 | — |
| EPS — Performance | 2 | Q5 O2 | 7 | — |
| EPS — Déplacements | 3 | Q4 D3 O2 | 9 | — |
| EPS — Prestation | 2 | Q4 O2 | 6 | — |
| EPS — Affrontement | 3 | Q5 D3 T6 | 14 | — |
| **Total (53 chapitres)** | **180** | | **991** | **24** |

### Déduplication et modes

- **Défis :** 53 compositions de leçons existantes. La liste `parts` reprend 937 unités sources avec un nombre de tours adapté selon le moteur ; elle ne crée pas une nouvelle banque. Les 14 activités complémentaires (54 unités) peuvent entrer au contrôle sans entrer dans le défi.
- **Rappel et révision :** une erreur peut être reprise immédiatement en fin de leçon et persiste en Révisions sous forme d’instantané avec son énoncé, sa réponse et sa correction. Les défis alimentent aussi cette file. Pas de banque autonome.
- **Contrôle blanc :** échantillonne 170 leçons (955 unités sources et les 24 branches générées), sans les défis ni les 10 leçons d’EPS. Il conserve le document, la carte ou la figure quand l’item adapté les fournit ; son corrigé apparaît après la dernière question.
- **Adaptations inspectées par règle :** quiz et textes documentaires (support conservé), ordre (242 transitions possibles sur 74 séquences), frise (rappel de date), carte et schéma (lecture visuelle ponctuelle), tri (38 décisions sur carte), mémoire (association), construction (permutation de tuiles), balisage (forme à sélectionner), dictée (lacune), écoute Emma si les cinq clips sont disponibles (même réponse que dans le repli écrit) et trace (une cellule). Les 24 branches mathématiques ont été inspectées avec leurs bornes, signes et cas limites : 8 fonctions, 11 géométrie, 5 traces. Aucun échantillonnage ne garantit chaque permutation aléatoire.

## Corrections et suites par matière

Le compte des unités modifiées ci-dessous inclut les modifications du support textuel d’un dossier, partagées par ses questions. Il exclut les seules retouches de légende ou de consigne commune et les changements de règle d’adaptation. Les unités non modifiées ont été relues ; certaines sont conservées et les suites identifiées sont ci-dessous.

| Matière | Retouches / items relus | Exemples et suites |
|---|---:|---|
| Français | 44 / 178 | Un extrait de « Ma Bohème » ne suffit pas pour observer le sonnet entier : lecture du schéma de rimes du quatrain. En rédaction, une scène oblige à garder les limites du savoir du narrateur. Reste à reprendre les permutations de tuiles qui admettent plusieurs phrases et le traitement des apostrophes dans le balisage. |
| Mathématiques | 14 / 85, 13 / 24 branches touchées | « −30 % » expliquée par `100 % − 30 % = 70 %`, puis `70/100 = 0,7`. Distracteurs de lecture resserrés sur les axes ; schémas de triangles annoncés hors échelle. Le tri d’hypothèses est conservé : sans autre donnée, `AB = 5` et `AC = 7` ne fixent pas `BC`. Reste à faire porter plus de rappels sur la cause d’une erreur de trace, l’arrêt de boucle et l’interprétation du croisement des tarifs. |
| Histoire-Géographie | 60 / 245 | En méthode, le slogan sert à déduire une intention et trois paragraphes rédigés permettent de distinguer exemple et preuve. Contextes et dates clarifiés (Inde/Pakistan, CECA, Versailles) ; trois QCM cartographiques se suffisent à eux-mêmes. La frise autonome reste un rappel de dates ; les schémas n’ont pas tous de correction propre à chaque repère. |
| EMC | 28 / 71 | Le vote indirect est mis en scène par les délégués du conseil municipal. Une vidéo peut être trompeuse sans que l’intention soit établie. Conservé : décider comment traiter un fait, une affirmation non vérifiée ou un avis dans le dossier cantine. Reste à diversifier les sources concrètes et à éviter que la syntaxe suffise pour résoudre les phrases permutées. |
| Anglais | 0 / 57 | 57 unités relues ; les corrections localisées ci-dessous restent à appliquer dans `3e-oral`. |
| Espagnol | 0 / 49 | 49 unités relues ; les corrections localisées ci-dessous restent à appliquer dans `3e-oral`. |
| Physique-chimie | 32 / 81 | Le tri juge une **équation écrite** équilibrée ou à équilibrer, sans prétendre qu’une réaction détruit des atomes. Le prix de l’électricité est calculé avec puissance, temps et tarif. Reste à renouveler les valeurs du sonar et à écrire des distracteurs de fond pour les phrases à construire. |
| SVT | 37 / 71 | Les données sur les pinsons séparent survie, variation et héritabilité ; les taux rapportés à la population illustrent la protection collective. Les rapprochements mutation/dérive/sélection/flux restent pertinents. Reste à adapter les phrases à construire au contrôle, sans donner la notion via la seule syntaxe. |
| Technologie | 33 / 57 | L’arrosage en mode local est distingué du suivi Wi-Fi ; un seuil exact fait travailler le test logique. La validation du prototype tient compte d’un critère observable. Reste à détailler le feedback par repère du schéma et à remplacer les distracteurs générés par permutations dans les rappels. |
| Arts plastiques | 17 / 31 | Un collage déforme des proportions pour produire un effet ; le pavillon de Guernica sert à réfléchir au public atteint. Les définitions à remettre en ordre deviennent une association entre choix plastique et effet observé. L’interprétation exacte du noir et blanc reste une piste argumentée, non une intention unique à attribuer au peintre. |
| Éducation musicale | 17 / 30 | Le mot « répétitive » était donné dans la fiche de Reich ; on demande maintenant de transposer son procédé. Le repère sans son de l’accélération fournit des intervalles à interpréter. Reste à améliorer les distracteurs issus des tuiles pour les trois contours sonores ; leur construction en leçon est utile et conservée. |
| EPS | 10 / 36 | L’élève interprète des tours de 1 min 35 s et 2 min 25 s, au lieu de choisir « ne pas partir trop vite ». L’ordre d’un trajet s’appuie sur des connexions entre repères ; le diagnostic tactique du coach reste un tri utile. Les vérifications de sécurité et les signaux restent des rappels directs, hors contrôle. |
| **Total** | **292 / 991** | **24 branches relues ; 13 touchées** (5 fonctions, 7 géométrie, 1 trace). |

### Équivalents et anciens profils

- Les cinq tris de 3e gardent leur manipulation en leçon. Les 38 cartes adaptées reprennent désormais la situation ou le choix à faire, au lieu du générique « dans quelle catégorie ? » ; cela vaut pour le rappel, la révision et le contrôle lorsqu’il est proposé.
- Les deux anciens puzzles de définitions (arts, musique : 9 items) gardent leur identifiant et deviennent des associations entre situation et notion ou effet. Ils gardent deux tours en défi. Les autres rappels de vocabulaire restent utiles quand ils testent une distinction disciplinaire.
- Une ancienne révision contient son propre corrigé : aucun ancien champ de réponse n’est réutilisé avec un nouvel énoncé. Au rechargement, les instantanés de tri sans contexte, le faux corrigé des baisses et 13 anciens énoncés précisément identifiés sont écartés. Les autres anciens instantanés restent associés à leur énoncé initial ; leur mise à niveau n’est pas exhaustive. Les identifiants, étoiles, parties et XP sont conservés.

### Limites de ce lot

L’inventaire et la lecture pédagogique couvrent l’ensemble de la 3e publiée. Les retouches constituent une première passe : elles ne rendent pas tous les distracteurs générés plausibles, ne remplacent pas tous les « juste après » par des transferts et ne corrigent pas les 106 unités de langues dans `3e-oral`. L’effectif des défis à documents varie encore selon le nombre de questions du document tiré. Aucun jugement n’est porté sur les programmes absents de l’application.

### Finitions hors langues (base `bebaba9`)

Les chiffres ci-dessus décrivent le lot de revue initial. Les finitions ajoutent quatre questions de maths et conservent les identifiants de leçons.

- Les 56 constructions hors langues ont désormais un QCM écrit pour la notion évaluée, utilisé au rappel, en Révisions et au contrôle. Exemple : pour Mg²⁺, les choix distinguent perte d’électrons, gain d’électrons et gain de protons. En leçon, « Il gagne ou perd des électrons. » et « Il perd ou gagne des électrons. » sont équivalents ; la version avec « protons » reste fausse. Quand l’ordre fait partie de l’exercice, la consigne le précise (subordonnée concessive en tête, ordre et sujets conservés en réécriture).
- En balisage français, les formes élidées telles que « m’as » et « s’éteignent » se sélectionnent en une touche. Une frontière explicitement balisée peut toujours séparer le pronom du verbe. Les QCM de rappel portent sur les groupes de mots demandés.
- Les 24 repères des cinq schémas ont une correction propre. Par exemple, la sonde d’humidité acquiert une mesure, tandis que la carte la traite et donne l’ordre d’arrosage. Pour le sonar, la leçon distingue les deux pics et la barre qui mesure leur écart ; les exercices utilisent 0,32 s, 450 m et, sur le schéma, 0,40 s.
- En maths, les traces expliquent une erreur typique par branche ; le quiz fait identifier une ancienne valeur réutilisée et compter les tours d’une boucle. Le croisement des tarifs indique le même prix (28 €) pour une location de 4 h, et le point où le tarif le moins cher change.
- En EMC, débat du collège, capture non confirmée, chiffre sans enquête et commentaire en ligne donnent des décisions distinctes à justifier. Les sources de ces mises en situation sont fictives. Les trois contours musicaux gardent l’écoute et le repère sans son dans leurs QCM de rappel.

**Approfondissements hors de cette passe :** faire travailler les causes et conséquences au-delà du rappel de dates dans la frise autonome ; remplacer plus largement les questions d’ordre « juste après » par des transferts et reprendre les distracteurs faibles en dehors des activités ciblées ; revoir la durée des défis à documents (dépendante du tirage) au niveau du moteur. Les variantes sonar sont écrites à l’avance. Les révisions déjà enregistrées gardent leur question et leur corrigé d’origine. La revue des langues reste dans `3e-oral`.

## Anglais et espagnol — corrections à intégrer dans `3e-oral`

57 items d’anglais et 49 d’espagnol lus, dont les cinq clips Emma et leur repli écrit. Aucune modification des fichiers de langues dans ce lot. Les lignes ci-dessous sont celles de la publication `05c6db0` ; se repérer aussi par énoncé en cas de déplacement des activités.

**Anglais — `js/content/3e/anglais.js`**

- `34–36`, consigne « opposite » : supprimer « de part et d’autre de la rue ». Garder les cinq textes indexés par Emma et leurs replis alignés sur les enregistrements.
- `90–108` : « *too* se place souvent en fin de phrase » ; « *deaf* se prononce /def/, avec le son de *bed* et un *f* final » ; pour le *present perfect* avec *for/since*, expliciter une durée commencée dans le passé et encore en cours ; pour *easy*, expliquer `-y → -ier` sans rendre l’usage de *more* absolu.
- `139–157`, dossier sur la cantine : demander ce que les élèves ont souhaité et quelle solution la direction a acceptée (« Most pupils asked for smaller portions » / « The head teacher accepted the idea »). Le support ne dit pas que les portions ont effectivement changé ni qui a présenté les résultats. `172–176` : *carry* = transporter ; *can’t* = interdiction dans cette consigne, possibilité niée dans d’autres contextes.
- `192–205`, Windrush : « What did Britain need after the Second World War? », plutôt que supposer un accueil uniforme. Si le texte est étoffé, dissocier demande de main-d’œuvre et discriminations.
- `240–245`, Hugo : « What had Hugo never done before? » → « He had never tasted those sweets. » ; « He felt like part of the family by the end » pour la dernière question. « Those sweets » et « by the end » restent dans les limites du texte.

**Espagnol — `js/content/3e/espagnol.js`**

- `17–19`, article 3 : les autres langues sont également officielles dans leurs communautés autonomes **selon leurs statuts**. `26–36` : le pronom sujet peut être omis ici, mais sert parfois à insister ou opposer.
- `84–98`, emploi du temps : ajouter « A las once y cuarto » à la carte de la récréation ; titrer la suite comme une voie possible après l’ESO, le *Bachillerato*, parallèlement à la formation professionnelle. `107` : expliquer le *a* personnel dans « respetar a los demás ».
- `121–123` : « En Argentina a veces llaman “gallegos” a los españoles, aunque no sean de Galicia. » `141–149` : donner des horaires si la séquence teste l’ordre entre achat du billet et préparation de la valise, ou prendre une succession réellement dépendante (présentation au contrôle, contrôle, accès à la porte).
- `186–190` : écrire « Cada 24 de junio… » si la question porte sur une célébration annuelle. `203` : *esto* peut reprendre le propos précédent. `211–212` : pour « se hablan varias lenguas », identifier le passif pronominal et le sujet *varias lenguas* ; ne pas étendre l’accord à tous les emplois de *se*.

Pour les deux langues, contrôler les tuiles grammaticalement réversibles avant d’exclure des variantes en leçon et au contrôle. Vérifier le sens et l’audio après intégration dans `3e-oral`.
