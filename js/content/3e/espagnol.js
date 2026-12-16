// 3e Spanish, LVB: towards A2, written activities only (BO n° 31 du 30/07/2020, annexe 3).
// Four common cultural themes: languages, school and society, travel and migration, meeting other cultures.
import { chapter, document, lesson, question, quiz, words } from './outils.js';

const subject = 'espagnol';

const es = (text) => `<span lang="es">${text}</span>`;

export default [
  chapter(subject, 'es-lenguajes', 'Las lenguas de España', 'Langages',
    'Espagnol LVB (cible A2), activités écrites : compréhension de l’écrit et production de phrases. À l’oral : présente en trois phrases les langues que tu parles ou entends autour de toi.', [
      document('es-lenguajes-lectura', 'Lire et comprendre', [{
        title: 'Un mensaje de Iker',
        source: 'Message fictif ; d’après la Constitution espagnole de 1978, article 3.',
        text: es(`
          Me llamo Iker y vivo en Bilbao, en el País Vasco. En mi instituto estudio en castellano y en euskera.
          Mi amiga Laia vive en Barcelona y habla catalán con su familia. Según la Constitución, el castellano es
          la lengua oficial de todo el Estado, y otras lenguas también son oficiales en sus comunidades autónomas.
          Por eso, en la estación de Bilbao, los carteles están en dos lenguas.
        `),
        questions: [
          question('¿Dónde vive Iker?', 'En Bilbao', ['En Barcelona', 'En Madrid'],
            '« Vivo en Bilbao » : « vivo » = j’habite. Barcelone est la ville de son amie Laia.'),
          question('¿Qué lenguas usa Iker en el instituto?', 'El castellano y el euskera', ['El catalán y el castellano', 'Solo el euskera'],
            '« Estudio en castellano y en euskera » : il étudie dans les deux langues. Le catalan est la langue de Laia.'),
          question('Que dit la Constitution espagnole sur les langues ?', 'Le castillan est officiel partout, d’autres langues dans leur région',
            ['Seul le castillan est autorisé', 'Chaque région choisit une seule langue'],
            '« Todo el Estado » = tout le pays ; « en sus comunidades autónomas » = dans leurs régions autonomes. Plusieurs langues sont donc co-officielles.'),
          question('¿Por qué los carteles de la estación están en dos lenguas?', 'Porque dos lenguas son oficiales allí',
            ['Porque hay muchos turistas', 'Porque Iker los escribió'],
            '« Por eso » (c’est pourquoi) relie le bilinguisme des panneaux à la phrase précédente sur les langues officielles.'),
        ],
      }]),
      words('es-lenguajes-frases', 'Construire des phrases', [
        ['Traduis : Je parle français et espagnol.', 'Hablo francés y español.',
          'Le pronom « yo » est inutile : la terminaison -o de « hablo » indique déjà « je ». Les noms de langues n’ont pas de majuscule.'],
        ['Traduis : Laia parle catalan avec sa famille.', 'Laia habla catalán con su familia.',
          'Troisième personne du singulier : « habla ». « Su » = son, sa, ses.'],
        ['Traduis : Dans mon établissement, j’étudie deux langues.', 'En mi instituto estudio dos lenguas.',
          'En Espagne, « el instituto » accueille les élèves du secondaire, collège compris.'],
        ['Traduis : Les panneaux sont en deux langues.', 'Los carteles están en dos lenguas.',
          '« Estar en » indique ici dans quelle langue un texte se présente ; « cartel » = panneau, affiche.'],
      ]),
      quiz('es-lenguajes-gramatica', 'Grammaire et vocabulaire', [
        question('Complète : Laia ___ en Barcelona. (vivir)', 'vive', ['vivo', 'viven'],
          'Verbe en -ir, troisième personne du singulier : « vive ». « Vivo » = je vis, « viven » = ils vivent.'),
        question('Complète : Me ___ mucho los idiomas.', 'gustan', ['gusta', 'gusto'],
          '« Gustar » s’accorde avec ce qui plaît : « los idiomas » est pluriel, donc « gustan ».'),
        question('Quelle langue est co-officielle en Galice ?', 'El gallego', ['El euskera', 'El catalán'],
          'Le galicien (« gallego ») est parlé en Galice, l’euskera au Pays basque, le catalan notamment en Catalogne.'),
        question('Complète : ¿Cuántas lenguas ___ tú?', 'hablas', ['habla', 'hablo'],
          'Avec « tú », la terminaison du présent des verbes en -ar est -as.'),
        question('Que signifie « según » ?', 'Selon', ['Ensuite', 'Pourtant'],
          '« Según la Constitución » = selon la Constitution. Ensuite se dit « después », pourtant « sin embargo ».'),
      ]),
    ]),

  chapter(subject, 'es-escuela-sociedad', 'Un día en el instituto', 'École et société',
    'Espagnol LVB (cible A2), activités écrites : comprendre un témoignage, ordonner un emploi du temps, écrire des phrases. À l’oral : compare ta journée de collège avec celle de Carmen.', [
      document('es-escuela-sociedad-lectura', 'Lire et comprendre', [{
        title: 'El horario de Carmen',
        source: 'Témoignage fictif ; organisation de l’ESO d’après le ministère espagnol de l’Éducation.',
        text: es(`
          Soy Carmen, tengo catorce años y estudio tercero de ESO en un instituto de Sevilla. La ESO es la Educación
          Secundaria Obligatoria: dura cuatro cursos, normalmente de los doce a los dieciséis años. Las clases empiezan
          a las ocho y cuarto. A las once y cuarto tenemos media hora de recreo. Terminamos a las tres menos cuarto y
          como en casa con mi familia. Por la tarde voy a un taller de teatro. En mi instituto no llevamos uniforme,
          pero en el colegio de mi primo, sí.
        `),
        questions: [
          question('¿En qué curso está Carmen?', 'En tercero de ESO', ['En primero de ESO', 'En bachillerato'],
            '« Estudio tercero de ESO » : elle est en troisième année de l’ESO, comme un élève de 3e en France.'),
          question('¿Cuántos cursos dura la ESO?', 'Cuatro', ['Tres', 'Seis'],
            '« Dura cuatro cursos » : l’ESO dure quatre années, de 12 à 16 ans environ.'),
          question('¿Dónde come Carmen?', 'En casa con su familia', ['En el comedor del instituto', 'En el taller de teatro'],
            '« Como en casa » : ici « como » vient du verbe « comer » (manger), et non de « como » (comme).'),
          question('¿Llevan uniforme en el instituto de Carmen?', 'No, pero su primo sí', ['Sí, todos los días', 'Solo los viernes'],
            '« No llevamos uniforme, pero… sí » : « pero » oppose son établissement à celui de son cousin.'),
        ],
      }]),
      lesson('es-escuela-sociedad-orden', 'Remettre dans l’ordre', 'chapters', 'order', {
        sequences: [
          {
            title: 'Remets dans l’ordre la journée de Carmen',
            steps: ['Las clases empiezan a las ocho y cuarto.', 'Tenemos media hora de recreo.',
              'Terminamos a las tres menos cuarto.', 'Como en casa con mi familia.', 'Por la tarde voy al taller de teatro.'],
            explain: 'Les heures guident l’ordre : 8 h 15, 11 h 15, 14 h 45, puis le repas et l’après-midi. « Menos cuarto » = moins le quart.',
          },
          {
            title: 'Remets dans l’ordre un message au conseil des élèves',
            steps: ['Hola a todos:', 'Os escribo para proponer un huerto escolar.',
              'Podríamos cultivar verduras para el comedor.', '¿Qué os parece?', 'Un saludo, Carmen'],
            explain: 'Un message suit un ordre : salutation, objet (« para proponer »), argument, question aux lecteurs, formule finale.',
          },
          {
            title: 'Remets dans l’ordre les étapes de la scolarité en Espagne',
            steps: ['Educación Primaria', 'Primero de ESO', 'Cuarto de ESO', 'Bachillerato'],
            explain: 'Après le primaire viennent les quatre années obligatoires de l’ESO, puis le « bachillerato », qui correspond au lycée.',
          },
        ],
      }),
      words('es-escuela-sociedad-frases', 'Construire des phrases', [
        ['Traduis : Les cours commencent à huit heures.', 'Las clases empiezan a las ocho.',
          '« Empezar » diphtongue : le e du radical devient ie (« empiezan »). Pour l’heure : « a las » + nombre.'],
        ['Traduis : Je ne porte pas d’uniforme.', 'No llevo uniforme.',
          'La négation « no » se place devant le verbe ; on omet ici l’article devant « uniforme ».'],
        ['Traduis : Il faut respecter les autres.', 'Hay que respetar a los demás.',
          '« Hay que » + infinitif exprime une obligation générale. Devant un complément de personne, on ajoute « a ».'],
        ['Traduis : Ma matière préférée est l’histoire.', 'Mi asignatura favorita es la historia.',
          '« Asignatura » = matière scolaire. L’adjectif « favorita » s’accorde avec ce nom féminin.'],
      ]),
    ]),

  chapter(subject, 'es-viajes-migraciones', 'De Galicia a Buenos Aires', 'Voyages et migrations',
    'Espagnol LVB (cible A2), activités écrites : lire une lettre, raconter au passé (pretérito indefinido). À l’oral : raconte en quatre phrases un voyage que tu as fait.', [
      document('es-viajes-migraciones-lectura', 'Lire et comprendre', [{
        title: 'Carta de Manuel',
        source: 'Lettre fictive ; d’après l’histoire de l’émigration galicienne vers l’Argentine au début du XXe siècle.',
        text: es(`
          Buenos Aires, 10 de marzo de 1912.<br>Querida madre:<br>
          Salí de Vigo a finales de enero y llegué al puerto hace dos semanas, después de casi un mes en barco.
          Ahora trabajo en una panadería. Aquí hay muchos gallegos; los argentinos llaman «gallegos» a todos los españoles.
          Echo de menos el mar de casa y tus empanadas. El año que viene voy a mandarte dinero.<br>
          Un abrazo muy fuerte,<br>Manuel
        `),
        questions: [
          question('¿Cuándo llegó Manuel a Buenos Aires?', 'Dos semanas antes de escribir la carta',
            ['El 10 de marzo de 1912', 'Hace un año'],
            '« Hace dos semanas » = il y a deux semaines, par rapport à la date de la lettre (10 mars).'),
          question('¿Cómo viajó Manuel?', 'En barco', ['En avión', 'En tren'],
            '« Después de casi un mes en barco » : en 1912, on traversait l’Atlantique en bateau.'),
          question('¿Dónde trabaja ahora?', 'En una panadería', ['En el puerto', 'En un barco'],
            '« Panadería » = boulangerie, formé sur « pan » (pain).'),
          question('¿Qué echa de menos Manuel?', 'El mar y las empanadas de su madre', ['Su trabajo en Vigo', 'El barco'],
            '« Echar de menos » = regretter l’absence de quelque chose : la mer et les empanadas de sa mère lui manquent.'),
        ],
      }]),
      lesson('es-viajes-migraciones-orden', 'Remettre dans l’ordre', 'chapters', 'order', {
        sequences: [
          {
            title: 'Remets dans l’ordre le parcours de Manuel',
            steps: ['Manuel sale de Vigo.', 'Viaja casi un mes en barco.', 'Llega al puerto de Buenos Aires.',
              'Encuentra trabajo en una panadería.', 'Escribe una carta a su madre.'],
            explain: 'La lettre raconte au passé : départ fin janvier, presque un mois de traversée, arrivée fin février, travail, puis écriture de la lettre en mars.',
          },
          {
            title: 'Remets dans l’ordre les étapes d’un voyage en avion',
            steps: ['Compro el billete por internet.', 'Hago la maleta.', 'Facturo la maleta en el aeropuerto.', 'Subo al avión.'],
            explain: 'On achète le billet, on prépare la valise, on l’enregistre (« facturar ») puis on embarque (« subir al avión »).',
          },
          {
            title: 'Remets dans l’ordre les parties d’une lettre',
            steps: ['Buenos Aires, 10 de marzo de 1912', 'Querida madre:', 'Llegué al puerto hace dos semanas.', 'Un abrazo muy fuerte,', 'Manuel'],
            explain: 'Une lettre commence par le lieu et la date, puis la formule d’appel suivie de deux-points, le message, la formule finale et la signature.',
          },
        ],
      }),
      quiz('es-viajes-migraciones-gramatica', 'Raconter au passé', [
        question('Complète : Manuel ___ a Buenos Aires en 1912. (llegar)', 'llegó', ['llegué', 'llega'],
          'Action passée et terminée, troisième personne : pretérito indefinido « llegó ». « Llegué » = je suis arrivé.'),
        question('Complète : Ayer (yo) ___ una carta a mi abuela. (escribir)', 'escribí', ['escribió', 'escribo'],
          '« Ayer » (hier) appelle le passé. Verbes en -ir, « yo » : terminaison -í accentuée.'),
        question('Que signifie « echar de menos » ?', 'Ressentir le manque de quelqu’un ou de quelque chose', ['Jeter quelque chose', 'Manquer un train'],
          'C’est une expression figée : « te echo de menos » = tu me manques. Manquer un train se dit « perder el tren ».'),
        question('Que signifie « hace dos semanas » ?', 'Il y a deux semaines', ['Dans deux semaines', 'Pendant deux semaines'],
          '« Hace » + durée renvoie au passé, comme « il y a ». Dans deux semaines se dit « dentro de dos semanas ».'),
        question('Complète : El año que viene ___ a visitar Argentina.', 'voy', ['fui', 'iba'],
          'Futur proche : « ir a » + infinitif, avec « voy » au présent. « Fui » et « iba » renvoient au passé.'),
      ]),
    ]),

  chapter(subject, 'es-encuentros', 'El Inti Raymi en Cusco', 'Rencontres avec d’autres cultures',
    'Espagnol LVB (cible A2), activités écrites : comprendre un récit de découverte, exprimer un souhait poli. À l’oral : présente une fête que tu connais en trois phrases.', [
      document('es-encuentros-lectura', 'Lire et comprendre', [{
        title: 'Mi viaje a la Fiesta del Sol',
        source: 'Blog fictif inspiré de l’Inti Raymi, fête célébrée chaque 24 juin à Cusco (Pérou).',
        text: es(`
          El 24 de junio estuve en Cusco, en Perú, para el Inti Raymi, la Fiesta del Sol. Es una celebración de origen inca:
          honra al sol, Inti, en torno al solsticio de invierno del hemisferio sur. Cientos de actores con trajes de colores
          representan la ceremonia en Sacsayhuamán, cerca de la ciudad. Mi amiga peruana Rosa me explicó algunas palabras
          en quechua, como «inti», que significa sol. ¡Fue una experiencia inolvidable!
        `),
        questions: [
          question('¿Qué celebra el Inti Raymi?', 'El sol', ['La luna', 'La cosecha del maíz'],
            '« Fiesta del Sol » et « honra al sol » : la fête rend hommage au soleil, appelé Inti.'),
          question('¿Cuándo se celebra?', 'El 24 de junio', ['El 24 de diciembre', 'El 1 de enero'],
            'La date est donnée dès la première phrase : « El 24 de junio ».'),
          question('Pourquoi le mois de juin correspond-il à l’hiver à Cusco ?', 'Cusco est dans l’hémisphère Sud',
            ['Cusco est très au nord', 'Les Incas avaient un autre calendrier'],
            '« Hemisferio sur » : dans l’hémisphère Sud, les saisons sont inversées par rapport à la France.'),
          question('¿Qué significa «inti» en quechua?', 'Sol', ['Fiesta', 'Amiga'],
            'Rosa l’explique : « inti, que significa sol ». Le quechua est une langue des Andes encore parlée au Pérou.'),
        ],
      }]),
      words('es-encuentros-frases', 'Construire des phrases', [
        ['Traduis : C’était une expérience inoubliable.', 'Fue una experiencia inolvidable.',
          'Pour juger un événement passé et terminé, on emploie « fue », passé simple de « ser ».'],
        ['Traduis : Mon amie m’a expliqué la fête.', 'Mi amiga me explicó la fiesta.',
          'Le pronom « me » se place devant le verbe conjugué ; « explicó » est au pretérito indefinido.'],
        ['Traduis : J’aimerais goûter un plat péruvien.', 'Me gustaría probar un plato peruano.',
          '« Me gustaría » (conditionnel de « gustar ») exprime un souhait poli ; « probar » = goûter.'],
        ['Traduis : Qu’est-ce que cela signifie ?', '¿Qué significa esto?',
          'La question s’ouvre avec « ¿ » et se ferme avec « ? ». « Esto » désigne une chose qu’on montre.'],
      ]),
      quiz('es-encuentros-gramatica', 'Grammaire et culture', [
        question('Pour remercier ta famille d’accueil, tu écris :', 'Gracias por todo, me he sentido como en casa.',
          ['Gracias para todo, estoy como mi casa.', 'De nada por todo.'],
          '« Gracias por » introduit la raison du remerciement ; « como en casa » = comme chez soi. « De nada » répond à un merci.'),
        question('Complète : A Rosa le ___ bailar.', 'gusta', ['gustan', 'gusto'],
          'Avec un infinitif (« bailar »), « gustar » reste au singulier : « le gusta ».'),
        question('Complète : En Perú se ___ varias lenguas.', 'hablan', ['habla', 'hablamos'],
          'Tournure avec « se » : le verbe s’accorde avec « varias lenguas », pluriel, donc « hablan ».'),
        question('Quelle réaction montre une curiosité respectueuse ?', '¿Me puedes explicar el significado?',
          ['¡Qué raro es esto!', 'No quiero verlo.'],
          'Demander le sens (« el significado ») d’une tradition montre de l’intérêt sans juger.'),
        question('Qu’est-ce que le quechua ?', 'Une langue des Andes parlée aujourd’hui encore', ['Un dialecte de l’espagnol', 'Une danse inca'],
          'Le quechua existait avant l’arrivée des Espagnols ; il reste parlé au Pérou et dans d’autres pays andins.'),
      ]),
    ]),
];
