# Vérification du contenu de 6e — 2026-2027

Ce rapport décrit l’instantané `a6786d1`. Pour les textes applicables, les limites et les corrections adoptées depuis, voir l’[audit sur sources primaires](audit-programmes-6e.md) et le [plan actuel](programme-6e.md).

## Méthode

Audit du 16 décembre 2026, base `a6786d1`. Six relectures indépendantes en
lecture seule : mathématiques (50 leçons), physique-chimie (37), SVT (25),
histoire-géographie-EMC (51), français (32), anglais (25). Elles incluent les
banques, générateurs, documents, cartes et défis. Les signalements retenus
ont été recoupés avec les données et, selon le cas, la source ou le calcul.
Les 220 identifiants de leçon sont identiques à ceux de la base.

## Textes applicables

- **Mathématiques et français** : [BO 2025, art. 3](https://www.education.gouv.fr/bo/2025/Hebdo16/MENE2504620A),
  en 6e depuis 2025. Extraits indexés des annexes
  [mathématiques](https://www.education.gouv.fr/sites/default/files/programme-de-math-matiques-pour-le-cycle-3-439827.pdf)
  et [français](https://www.education.gouv.fr/sites/default/files/programme-de-fran-ais-pour-le-cycle-3-439824.pdf),
  recoupés avec les [ressources maths d'Éduscol](https://eduscol.education.gouv.fr/5712/ressources-d-accompagnement-du-programme-de-mathematiques-au-cycle-3)
  et la [synthèse de l'inspection de Bordeaux](https://ent2d.ac-bordeaux.fr/disciplines/mathematiques/le-nouveau-programme-de-mathematiques-en-sixieme-ce-qui-disparait-et-ce-qui-apparait/).
- **Sciences** : [BO 2023](https://www.education.gouv.fr/bo/2023/Hebdo25/MENE2314101A)
  et [extraits de son annexe](https://www.education.gouv.fr/sites/default/files/ensel101_annexe_okok.pdf).
  [Éduscol](https://eduscol.education.gouv.fr/6878/ressources-d-accompagnement-du-programme-de-sciences-et-technologie-au-cycle-3)
  indique que le texte de 2023 s'applique encore à la 6e en 2026-2027.
  La colonne 6e limite le calcul à la vitesse d'un mouvement uniforme et
  demande notamment la mesure de volume de gaz et l'interprétation des saisons.
  Les phases de la Lune sont indiquées dans la colonne **cours moyen**.
- **Histoire-géographie** : [BO 2020](https://www.education.gouv.fr/bo/20/Hebdo31/MENE2018714A.htm)
  et [Éduscol, cycle 3](https://eduscol.education.gouv.fr/4791/ressources-d-accompagnement-du-programme-d-histoire-et-geographie-au-cycle-3).
  Le [programme de 2026, art. 3](https://www.education.gouv.fr/bo/2026/Hebdo22/MENE2608631A)
  ne s'applique à la 6e qu'en 2027-2028. Les trois thèmes d'histoire et les
  quatre de géographie sont présents.
- **EMC** : [BO 2024](https://www.education.gouv.fr/bo/2024/Hebdo24/MENE2413934A),
  applicable en 6e en 2026-2027 ; les trois séquences correspondent au
  [livret Éduscol de 6e](https://eduscol.education.gouv.fr/sites/default/files/document/2026-livretaccompagnement-emc-6e-131133.pdf).
- **Anglais** : [BO 2025, art. 4](https://www.education.gouv.fr/bo/2025/Hebdo22/MENE2504621A)
  et [annexe 3 indexée](https://www.education.gouv.fr/sites/default/files/annexe-3-programme-d-anglais-pour-les-classes-de-coll-ge-440358.pdf).
  Les cinq axes culturels sont présents. Cible : A1+ en LVA, A1 en LVB bilangue.

Les pages HTML permettent de vérifier les calendriers ; les extraits indexés
et quelques transcriptions permettent de vérifier des attendus précis. Les
annexes PDF n'ont pas toutes pu être parcourues intégralement : la comparaison
ligne par ligne entre programme et révisions n'est pas établie.

## Citations vérifiées

| Texte | Comparaison et décision |
|---|---|
| [Constitution, art. 1 et 3](https://www.legifrance.gouv.fr/loda/id/JORFTEXT000000571356) | Art. 1 conservé. Art. 3 : phrase sur le suffrage rétablie avec son sujet et ses coupures signalées ([emc1.js](../js/content/6e/hgemc/emc1.js#L131)). |
| [Loi de 1905, art. 1 et 2](https://www.legifrance.gouv.fr/codes/section_lc/JORFTEXT000000508749/LEGISCTA000006085396) | Extraits conformes ; la coupure de l'art. 1 est marquée ([emc2.js](../js/content/6e/hgemc/emc2.js#L91)). |
| [DDHC, art. 10 et 11](https://www.legifrance.gouv.fr/loda/id/JORFTEXT000000697056) | Mots conformes ; capitalisation ramenée à celle de Légifrance ([emc2.js](../js/content/6e/hgemc/emc2.js#L13), [emc3.js](../js/content/6e/hgemc/emc3.js#L142)). |
| [Code civil, art. 9](https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000006419288) | Première phrase conforme, conservée ([emc3.js](../js/content/6e/hgemc/emc3.js#L68)). |
| [Charte de la laïcité à l'École](https://www.education.gouv.fr/bo/13/Hebdo33/MENE1322761C.htm#chapitre-ancre8) | Art. 6 et 7 résumés avec « d'après ». Art. 14 transcrit mot pour mot. « Très visible » écarté car ce n'est pas le critère du texte ([emc2.js](../js/content/6e/hgemc/emc2.js#L145)). |
| [La Fontaine, *La Cigale et la Fourmi*, Bernardin-Béchet, 1874](https://fr.wikisource.org/wiki/Fables_de_La_Fontaine_%28%C3%A9d._1874%29/La_Cigale_et_la_Fourmi) | Édition nommée ; minuscule et deux-points rétablis. La scène du corbeau est une adaptation de *Le Corbeau et le Renard*. |
| [Hugo, *Les Contemplations*, éd. Nelson, p. 253](https://fr.wikisource.org/wiki/Les_Contemplations/%C2%AB_Demain,_d%C3%A8s_l%E2%80%99aube,_%C3%A0_l%E2%80%99heure_o%C3%B9_blanchit_la_campagne_%C2%BB) | Les quatre vers concordent. |
| [Verlaine, *Poèmes saturniens*, Lemerre, 1866, p. 57–58](https://fr.wikisource.org/wiki/Po%C3%A8mes_saturniens_%281866%29/Chanson_d%E2%80%99automne) | Les six vers concordent. La question cite « sanglots » sans prêter au texte une autre formulation. |
| [Molière, *Les Fourberies de Scapin*, II, 7, éd. Louandre](https://fr.wikisource.org/wiki/Les_Fourberies_de_Scapin/%C3%89dition_Louandre,_1910/Acte_II) | Les cinq répliques correspondent avec *alloit* et *songeoit* modernisés. Orthographe modernisée signalée ; Scapin est le valet de Léandre ([francais/ch6.js](../js/content/6e/francais/ch6.js#L167)). |
| [Perrault, *Cendrillon*, éd. 1902](https://fr.wikisource.org/wiki/Contes_de_Perrault_%28%C3%A9d._1902%29/Cendrillon_ou_la_petite_Pantoufle_de_verre) ; [Grimm, *Hänsel und Grethel*, éd. 1857](https://de.wikisource.org/wiki/H%C3%A4nsel_und_Grethel_%281857%29) | Les résumés rétablissent le second bal et les matériaux de la maison ([francais/ch6.js](../js/content/6e/francais/ch6.js#L252)). |

## Corrections appliquées

- **EMC, vie privée** ([emc3.js](../js/content/6e/hgemc/emc3.js#L59)) :
  la loi de 2023 prévoyait l'accord d'un titulaire de l'autorité parentale pour
  les moins de 15 ans, mais le décret d'entrée en vigueur n'a pas été publié.
  La loi suivante, promulguée en août 2026, ne contient pas l'interdiction
  générale initialement votée : l'article 1 a été censuré.
  Sources : [loi de 2023, art. 4 et 7](https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000047799533),
  [bilan du Sénat, décembre 2026](https://www.senat.fr/rap/r26-231/r26-231_mono.html),
  [loi de 2026](https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000054743001),
  [décision n° 2026-911 DC](https://www.conseil-constitutionnel.fr/decision/2026/2026911DC.htm).
- **Anglais, phrases à construire** : quatre variantes déjà acceptées par
  le moteur ne pouvaient pas être assemblées avec les tuiles. Ponctuation
  retirée pour les deux permutations d'adjectifs ([unité 1](../js/content/6e/anglais/ch1.js#L199)),
  contractions ajoutées aux tuiles ([unité 3](../js/content/6e/anglais/ch3.js#L170),
  [unité 5](../js/content/6e/anglais/ch5.js#L127)).
- **Mathématiques** : inégalité du polygone vérifiée en dixièmes entiers,
  comparaisons de proportionnalité sans fausse égalité arrondie, cadrage des
  dimensions, probabilité et consignes rendues univoques. Ajouts : fractions
  à dénominateurs différents et encadrement, cercle circonscrit, patron du
  cube, échelle graphique, balance, suite et fréquence.
  Les divisions par `0,1`, `0,01` et `0,001` sortent du tirage : l'annexe demande
  la multiplication par ces nombres et la division par leurs inverses.
  Voir [ch. 2](../js/content/6e/maths/ch2.js#L140),
  [ch. 6](../js/content/6e/maths/ch6.js#L96),
  [ch. 7](../js/content/6e/maths/ch7.js#L50),
  [ch. 8](../js/content/6e/maths/ch8.js#L13) et
  [ch. 9](../js/content/6e/maths/ch9.js#L61).
- **Physique-chimie** : distinction masse/volume, déplacement de liquide
  par un gaz, vaporisation, filtration, urgence et antipoison, vitesse
  uniforme, énergie nucléaire et de pesanteur, courant porteur d'information.
  Sources : [annexe 2023](https://www.education.gouv.fr/sites/default/files/ensel101_annexe_okok.pdf),
  [BIPM](https://www.bipm.org/fr/measurement-units/si-base-units),
  [Centres antipoison](https://centres-antipoison.net/),
  [Code de la route](https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000006842178).
  Voir [ch. 1](../js/content/6e/physique-chimie/ch1.js#L165),
  [ch. 3](../js/content/6e/physique-chimie/ch3.js#L80) et
  [ch. 4](../js/content/6e/physique-chimie/ch4.js#L86).
- **SVT** : serpents rattachés aux tétrapodes par ascendance, lecture d'un
  arbre et indices fossiles, exemple de données alimentaires, reconstitution
  de l'expérience de Pasteur, distinction observation/interprétation,
  reproduction humaine, saisons et risques. Sources :
  [Éduscol, biodiversité passée](https://eduscol.education.gouv.fr/sites/default/files/document/ra23c3scteetudebiodiversitepasseepdf-106926.pdf),
  [Institut Pasteur](https://www.pasteur.fr/fr/institut-pasteur/notre-histoire/deuxieme-epoque-1862-1877),
  [INRAE, blé](https://www.inrae.fr/actualites/selection-du-ble-pratique),
  [Assurance maladie, puberté](https://www.ameli.fr/assure/sante/themes/puberte/informations-conseils-regles),
  [NASA](https://science.nasa.gov/solar-system/planets/) et
  [Géorisques](https://www.georisques.gouv.fr/minformer-sur-un-risque/seisme).
- **Histoire-géographie** : documents antiques désambiguïsés, notamment
  [Caracalla, notice du papyrus](https://www.unesco.org/en/memory-world/constitutio-antoniniana),
  [Pline, *Lettres* X, 96](https://droitromain.univ-grenoble-alpes.fr/Francogallica/Proces_Chretiens_fran.html)
  et [*Livre des Han postérieurs*, ch. 88](https://depts.washington.edu/silkroad/texts/hhshu/hou_han_shu.html#sec12).
  Chiffres : Tokyo et urbanisation selon l'[ONU 2025](https://www.un.org/en/desa/WUP-2025),
  densités 2023 par km² de terres selon la [Banque mondiale](https://data.worldbank.org/indicator/EN.POP.DNST?locations=1W),
  transport maritime en volume selon la [CNUCED](https://unctad.org/topic/transport-and-trade-logistics/review-of-maritime-transport),
  niveau marin entre 1901 et 2018 selon le [GIEC](https://www.ipcc.ch/report/ar6/wg1/chapter/summary-for-policymakers/).
  Les données de Lagos, Majorque et d'Amazonie dont l'année ou le périmètre
  manquaient ont été retirées ou remplacées par une formulation qualitative.
- **Langues** : français, « donc » classé comme adverbe selon
  [Éduscol, *Terminologie grammaticale*](https://eduscol.education.gouv.fr/media/67998/download?attachment) ;
  antécédent, fonctions, accords, temps et lecture explicités. En anglais,
  questions à réponses multiples plausibles reformulées et repères
  contextualisés (voir [Cambridge](https://dictionary.cambridge.org/dictionary/english/good-night),
  [Royal Household](https://www.royal.uk/union-jack),
  [National Park Service](https://www.nps.gov/stli/learn/historyculture/index.htm),
  [GOV.UK](https://www.gov.uk/bank-holidays)).

## Arbitrages et points restant à vérifier

- **Mathématiques** : « coefficient de proportionnalité » conservé en appui
  du retour à l'unité ; le discours sur une grandeur quotient est hors
  périmètre. Les rappels sur les quadrilatères servent la symétrie.
  Les patrons et les échelles graphiques sont exercés en lecture ; le recueil
  et le filtrage de données et la production autonome de programmes restent
  à étoffer.
- **Sciences** : la simulation ne valide pas les manipulations du programme
  (microscope, montage électrique, conversion d'énergie, pollinisation).
  Le remplacement des pictogrammes redessinés par les
  [visuels réglementaires ECHA](https://echa.europa.eu/fr/regulations/clp/clp-pictograms)
  et la place de la distillation détaillée restent à vérifier. Les phases de
  la Lune ne constituent pas une lacune de la colonne 6e du BO 2023.
- **Histoire-géographie** : rangs portuaires récents et répartition
  continentale des populations non contrôlés exhaustivement ; schémas de
  cartes non validés sur un vrai écran mobile.
- **Français** : les adaptations de mythes varient selon les éditions ; la
  progression de lecture, l'oral et l'écriture longue ne sont pas validés par
  ces exercices. Les cinq entrées littéraires sont représentées.
- **Anglais** : ancrage culturel à renforcer en unités 1 et 5 ;
  interaction, médiation et production orale libre non couvertes. La dictée
  tolère les minuscules : le réglage de la casse dépend du moteur de saisie.

## Vérification automatique

`tests/content.test.mjs` contrôle désormais les indices entiers de réponse,
les variantes effectivement assemblables et recalcule les réponses de
proportionnalité et de calcul sur les fractions à partir des données
affichées. Il vérifie aussi
un cas déterministe de triangle plat, le cadrage de la plus grande pile de
cubes et le domaine de division du glisse-nombre. Les contrôles automatiques
ne valident ni la traduction ni l'exhaustivité du programme.

Résultat final : `node tests/content.test.mjs`, `node tests/migration.test.mjs`,
`node tests/haptics.test.mjs` et `./tests/run-dom.sh` passent. Le parcours
jsdom a terminé les 220 leçons avec zéro erreur console et sans modifier la
progression réelle.

Le site **publié** a affiché les six onglets et le badge « MODE TEST » dans
OpenChamber avec `?test=1`. Ce contrôle ne porte pas sur le nouveau contenu
de cette branche.
