import { chapter, lesson, question } from '../outils.js';

const subject = 'emc';

export default [
  chapter(subject, 'emc-egalite', 'Agir pour l’égalité femmes-hommes et contre les discriminations', 'Égalité et discriminations', [
    lesson('emc-egalite-en-action', 'Repérer les inégalités et savoir réagir', 'file', 'doc', {
      docs: [
        {
          title: 'Une inscription refusée',
          source: 'Scénario fictif créé pour cette activité.',
          text: 'Un club de robotique du collège annonce que tous les élèves peuvent s’inscrire. Il reste des places, mais on refuse l’inscription de Lina parce que « la robotique est une affaire de garçons ».',
          questions: [
            question('Quel est le critère utilisé pour écarter Lina ?', 'Son sexe', ['Son âge', 'Son niveau en robotique'], 'Le refus se fonde sur le fait que Lina est une fille et non sur une règle d’inscription commune.'),
            question('En quoi la phrase sur la robotique exprime-t-elle un stéréotype ?', 'Elle présente l’activité comme réservée aux garçons, sans regarder les goûts de chacun.', ['Elle décrit un problème d’accès lié au nombre de places disponibles.', 'Elle explique un critère d’inscription fondé sur l’expérience en robotique.'], 'Un stéréotype est une idée toute faite sur un groupe. Les goûts et les aptitudes en robotique ne dépendent pas du fait d’être une fille ou un garçon.'),
            question('Quelle démarche un témoin peut-il proposer ?', 'Écouter Lina et demander l’aide d’un adulte du collège avec elle', ['Décider à sa place et publier son nom en ligne', 'Lui conseiller de renoncer parce qu’il serait trop tard'], 'Écouter la personne et vérifier les règles avec un adulte permet de signaler la situation et de demander un accès égal au club.'),
          ],
        },
        {
          title: 'L’égalité reconnue par les textes',
          source: 'Synthèse pédagogique créée pour cette activité, d’après l’ordonnance du 21 avril 1944 et le Préambule de la Constitution de 1946.',
          text: 'En France, l’ordonnance du 21 avril 1944 donne aux femmes le droit de voter et d’être élues dans les mêmes conditions que les hommes. En 1946, le Préambule de la Constitution affirme que la loi garantit aux femmes des droits égaux à ceux des hommes dans tous les domaines.',
          questions: [
            question('Quel droit, en plus de celui de voter, l’ordonnance reconnaît-elle aux femmes ?', 'Le droit d’être élues', ['Le droit d’être dispensées de toute élection', 'Le droit de réserver les élections aux femmes'], 'Le droit d’être élue permet de se présenter à une élection et, si l’on remporte le scrutin, d’exercer un mandat.'),
            question('L’égalité dans la loi prouve-t-elle que les inégalités ont disparu dans les faits ?', 'Non, il faut aussi observer les situations réelles', ['Oui, dès le jour de la publication d’un texte', 'Oui, dès que les femmes peuvent voter'], 'L’égalité en droit est essentielle. Elle n’efface pas à elle seule les inégalités d’accès aux responsabilités ou les écarts de rémunération.'),
            question('Quelle décision appliquerait ce principe d’égalité pour une élection de délégués ?', 'Accepter les candidatures de toutes et tous selon les mêmes règles', ['Interdire les candidatures des filles', 'Laisser voter seulement les élèves qui se présentent'], 'La participation au vote et l’accès à une candidature doivent respecter les mêmes conditions quel que soit le sexe de l’élève.'),
          ],
        },
        {
          title: 'Faire valoir ses droits',
          source: 'Scénario fictif créé pour cette activité, d’après les missions du Défenseur des droits.',
          text: 'Une famille pense qu’une résidence a refusé son dossier uniquement en raison de son origine supposée. Elle garde les courriels échangés, écrit les faits dans l’ordre et contacte le Défenseur des droits.',
          questions: [
            question('Quel courriel appuierait directement le soupçon de la famille ?', '« Nous ne louons pas aux familles de votre origine. »', ['« Il manque un justificatif à votre dossier. »', '« Le logement a déjà été attribué. »'], 'Le premier courriel relie explicitement le refus à l’origine, un critère interdit. Les autres avancent des raisons administratives qui ne prouvent pas à elles seules une discrimination.'),
            question('Qu’est-ce que le Défenseur des droits peut faire dans ce cas ?', 'Examiner le signalement et accompagner la défense des droits', ['Attribuer automatiquement le logement à la famille', 'Remplacer un tribunal et prononcer une condamnation pénale'], 'Le Défenseur des droits est une autorité indépendante qui peut notamment enquêter sur des discriminations et recommander des solutions.'),
          ],
        },
      ],
    }),
    lesson('emc-prejuges-discriminations', 'Distinguer stéréotype, discrimination et action pour l’égalité', 'grid', 'sort', {
      recallPrompt: 'Cette situation exprime-t-elle une idée toute faite, refuse-t-elle un accès pour un motif interdit ou favorise-t-elle l’égalité ?',
      bins: [
        { id: 'stereotype', label: 'Stéréotype exprimé sans refus d’accès' },
        { id: 'discrimination', label: 'Refus fondé sur un critère interdit' },
        { id: 'egalite', label: 'Mesure pour l’égalité' },
      ],
      items: [
        { label: '« Les garçons n’aiment jamais lire. »', bin: 'stereotype', explain: 'Cette phrase généralise à tous les garçons un goût qui varie d’une personne à l’autre.' },
        { label: '« Les personnes âgées sont toutes incapables d’apprendre le numérique. »', bin: 'stereotype', explain: 'Cette idée toute faite confond l’âge et la capacité individuelle à apprendre.' },
        { label: 'Refuser une location en raison de l’origine supposée du candidat', bin: 'discrimination', explain: 'Refuser l’accès à un logement pour un motif lié à l’origine, réelle ou supposée, est interdit.' },
        { label: 'Refuser d’embaucher une candidate parce qu’elle est enceinte', bin: 'discrimination', explain: 'La grossesse est un critère protégé. Une employeuse ou un employeur doit examiner les compétences pertinentes pour le poste.' },
        { label: 'Exclure un élève d’une sortie scolaire uniquement en raison de son handicap', bin: 'discrimination', explain: 'Le handicap ne doit pas servir de motif d’exclusion. Le collège doit rechercher des aménagements pour permettre la participation.' },
        { label: 'Aménager l’entrée de la bibliothèque pour les personnes en fauteuil roulant', bin: 'egalite', explain: 'Une entrée accessible permet à davantage de personnes d’accéder au même service.' },
        { label: 'Proposer les mêmes activités d’orientation à tous les élèves', bin: 'egalite', explain: 'Présenter tous les métiers à tous les élèves aide chacun à choisir selon ses intérêts plutôt que selon un stéréotype.' },
      ],
    }),
  ], 'Égalité en droit et dans les faits, stéréotypes, critères de discrimination et actions concrètes.'),

  chapter(subject, 'emc-solidarite', 'La solidarité et ses échelles', 'La solidarité', [
    lesson('emc-organiser-solidarite', 'Comprendre comment la solidarité s’organise', 'file', 'doc', {
      docs: [
        {
          title: 'Partager les coûts des soins',
          source: 'Synthèse pédagogique créée pour cette activité sur l’Assurance maladie en France.',
          text: 'En France, l’Assurance maladie prend en charge tout ou partie de nombreux soins selon des règles communes. Son financement repose notamment sur des cotisations et des impôts. Une personne peut en bénéficier même si, cette année, ses dépenses de santé dépassent ce qu’elle a contribué à financer.',
          questions: [
            question('Pourquoi parle-t-on de solidarité ?', 'Les contributions de tous aident à couvrir les besoins de soins de chacun', ['Chacun ne peut dépenser que sa propre contribution', 'La prise en charge est réservée aux personnes qui ne tombent jamais malades'], 'Les ressources sont mises en commun, ce qui répartit le coût des soins et rend leur accès moins dépendant de l’argent disponible au moment de se soigner.'),
            question('Qu’est-ce qui distingue ce système d’une collecte ponctuelle ?', 'Il est organisé durablement par des règles communes', ['Il redémarre seulement après une catastrophe', 'Il dépend uniquement des dons spontanés'], 'La protection sociale est une solidarité organisée dans la durée, avec des règles de financement et de prise en charge.'),
            question('Une personne peu malade cette année contribue aussi au financement des soins. Qui peut bénéficier de sa contribution ?', 'Les personnes qui ont besoin de soins, selon les règles communes.', ['Seulement elle, quand elle aura dépensé sa propre contribution.', 'Seulement ses proches, si elle les a choisis.'], 'Les contributions sont mises en commun, au lieu de constituer une épargne personnelle. Cette entraide organisée est une façon de faire vivre la fraternité.'),
          ],
        },
        {
          title: 'Après les inondations',
          source: 'Scénario fictif créé pour cette activité, inspiré du fonctionnement du mécanisme de protection civile de l’Union européenne.',
          text: 'De fortes inondations touchent un pays européen. Dans une commune, la mairie ouvre un gymnase aux personnes évacuées et une association distribue des repas. Le pays demande à l’Union européenne de coordonner l’envoi de pompes proposées par des pays participants.',
          questions: [
            question('Quelle action relève de la solidarité dans la commune ?', 'Ouvrir un gymnase aux personnes évacuées', ['Coordonner les offres de pompes entre pays', 'Organiser le transport international du matériel'], 'La mairie répond à un besoin immédiat des habitants de la commune : se mettre à l’abri.'),
            question('Quel rôle joue l’Union européenne dans ce scénario ?', 'Elle coordonne l’aide proposée par les pays participants', ['Elle ferme le gymnase municipal', 'Elle décide seule qui a le droit de recevoir un repas'], 'La coordination facilite l’envoi des ressources disponibles là où des renforts ont été demandés.'),
            question('Que montre la présence d’une mairie et d’une association ?', 'Des acteurs publics et associatifs peuvent agir ensemble', ['Seuls les États peuvent pratiquer la solidarité', 'Une association doit remplacer la mairie pour intervenir'], 'La solidarité peut prendre plusieurs formes : les acteurs publics organisent des services, tandis que des associations peuvent mobiliser des bénévoles et apporter une aide complémentaire.'),
          ],
        },
      ],
    }),
    lesson('emc-echelles-solidaires', 'Trier les actions du collège au monde', 'globe', 'sort', {
      recallPrompt: 'À quelle échelle cette aide est-elle organisée ? Regarde qui la coordonne plutôt que le lieu où elle arrive.',
      bins: [
        { id: 'locale', label: 'Collège, commune ou quartier' },
        { id: 'nationale', label: 'Échelle nationale' },
        { id: 'europeenne', label: 'Coopération européenne' },
        { id: 'internationale', label: 'Coopération mondiale' },
      ],
      items: [
        { label: 'Des élèves organisent le prêt de matériel entre classes de leur collège', bin: 'locale', explain: 'Le projet répond aux besoins dans un seul établissement : c’est une action solidaire de proximité.' },
        { label: 'Le centre communal d’action sociale aide des habitants à faire leurs démarches', bin: 'locale', explain: 'Le centre communal d’action sociale, ou CCAS, apporte un soutien de proximité aux personnes de sa commune.' },
        { label: 'La Sécurité sociale organise le versement de prestations familiales dans tout le pays', bin: 'nationale', explain: 'Il s’agit d’un dispositif de solidarité organisé selon des règles communes à l’échelle de la France.' },
        { label: 'L’État attribue des bourses de collège selon les revenus des familles', bin: 'nationale', explain: 'Les bourses de collège contribuent aux frais de scolarité selon des critères fixés à l’échelle nationale.' },
        { label: 'L’Union européenne coordonne l’envoi de matériel à un pays hors de l’UE après une catastrophe', bin: 'europeenne', explain: 'La destination est hors de l’UE, mais la coordination repose ici sur un dispositif européen.' },
        { label: 'Des jeunes de plusieurs pays travaillent dans le cadre du Corps européen de solidarité', bin: 'europeenne', explain: 'Ce programme de l’Union européenne permet aux jeunes qui remplissent les conditions de s’engager dans des projets solidaires.' },
        { label: 'Le Programme alimentaire mondial de l’ONU fournit une aide alimentaire dans plusieurs régions du monde', bin: 'internationale', explain: 'Un organisme des Nations unies peut intervenir dans différents pays et mobiliser une aide au-delà d’un seul continent.' },
        { label: 'Des associations de plusieurs continents réunissent des dons pour les victimes d’un séisme', bin: 'internationale', explain: 'Un même besoin mobilise ici des organisations qui coopèrent dans plusieurs régions du monde.' },
      ],
    }),
  ], 'Entraide, protection sociale et engagement aux échelles locale, nationale, européenne et mondiale.'),
];
