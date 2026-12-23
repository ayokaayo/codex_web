// Las guías de las cartas en español. Mismas claves que en.mjs: la compilación falla si falta alguna.
// Todos los textos se han escrito para este sitio. No copies de libros, de otras webs ni de la app.
export const ui = {
  path: '/es/cartas',
  crumb: 'Guías de las cartas',
  title: 'Significado de las cartas del Tarot de Marsella | Codex Tarot',
  description:
    'Guías de las cartas del Tarot de Marsella: qué muestra cada dibujo, qué dice sobre el amor y el trabajo, y una pregunta para llevarte contigo.',
  h1: 'Las cartas, una a una',
  intro:
    'Cada guía empieza por el dibujo. Mira primero, y lee después lo que la carta puede decir sobre el amor, el trabajo y la pregunta que traes.',
  eyes: 'En qué fijarse',
  sides: 'Su luz y su sombra',
  sidesNote:
    'Nunca leemos una carta del revés. Cada una tiene dos lados, y tu pregunta decide cuál de los dos estás mirando.',
  light: 'A plena luz',
  shadow: 'En la sombra',
  asked: 'Si te responde esta carta',
  beside: 'Al lado de otra carta',
  besideNote: 'Una carta cambia según sus vecinas. Pon dos juntas y mira qué pasa entre ellas.',
  history: 'De dónde viene el dibujo de esta carta',
  ask: 'Haz tu propia pregunta',
  samples: 'Ver tres lecturas de ejemplo',
  more: 'Otras cartas que también puedes mirar',
  all: 'Todas las guías de cartas',
  read: 'Leer la guía',
}

export const names = {
  the_fool: 'El Loco',
  the_magician: 'El Mago',
  the_high_priestess: 'La Papisa',
  the_empress: 'La Emperatriz',
  the_emperor: 'El Emperador',
  the_pope: 'El Papa',
  the_lover: 'El Enamorado',
  the_chariot: 'El Carro',
  justice: 'La Justicia',
  the_hermit: 'El Ermitaño',
  the_wheel_of_fortune: 'La Rueda de la Fortuna',
  strength: 'La Fuerza',
  the_hanged_man: 'El Colgado',
  death: 'La Muerte',
  temperance: 'Templanza',
  the_devil: 'El Diablo',
  the_tower: 'La Torre',
  the_star: 'La Estrella',
  the_moon: 'La Luna',
  the_sun: 'El Sol',
  judgement: 'El Juicio',
  the_world: 'El Mundo',
}

export const texts = {
  the_fool: {
    path: '/es/cartas/el-loco',
    title: 'El Loco en el tarot: significado y salir ligero | Codex Tarot',
    description:
      'El Loco del Tarot de Marsella tiene nombre y no tiene número. Qué muestra el dibujo y qué dice sobre el amor, el trabajo y un sí o no.',
    h1: 'El Loco, que ya está en camino',
    alt: 'El Loco, la carta sin número del Tarot de Marsella: un hombre con gorro de bufón y cascabeles camina con un hatillo al hombro mientras un animal le toca la pierna',
    line: 'Poco equipaje, y todo el camino.',
    answer:
      'Te estás moviendo, y el plan todavía no te ha alcanzado. El Loco habla de irse, de vagar y de viajar con poco peso. La carta pregunta qué necesitas llevar de verdad, y te deja a ti el destino.',
    looks: [
      {
        look: 'Su carta tiene un nombre y una casilla vacía.',
        say: 'Todas las demás cartas de esta fila llevan número. Su sitio quedó en blanco, así que puede entrar por donde quiera: antes de la primera, después de la última o en mitad de tu semana.',
      },
      {
        look: 'Todo lo que tiene le cuelga detrás de la cabeza.',
        say: 'El hatillo es pequeño, y desde donde está no puede verlo. Casi todo el mundo carga con algo así. ¿Cuándo abriste el tuyo por última vez para mirar dentro?',
      },
      {
        look: 'Un animal le ha puesto las patas en la pierna.',
        say: 'Ahí lleva la ropa rota, y no se da la vuelta. Puede que lo esté echando, que lo avise o que quiera ir con él. De ti también tira algo. ¿Cuál de las tres cosas es?',
      },
      {
        look: 'El bastón rojo toca el suelo antes que él.',
        say: 'Mira hacia arriba y hacia delante, y deja que el bastón tantee. No es mal método para un camino que nadie te ha descrito: prueba un trozo de suelo y luego da el paso.',
      },
    ],
    light:
      'Libertad con los zapatos puestos. Te vas antes de tener cada detalle resuelto, haces la pregunta sencilla y no te importa llamar un poco la atención por el camino.',
    shadow:
      'Irse por costumbre. Un comienzo nuevo cada vez que el anterior se vuelve real. O tomárselo todo a broma hasta que nadie sabe qué quieres decir, y tú tampoco.',
    asked: [
      {
        q: 'El Loco en el amor',
        a: 'Alguien va aquí con el pie ligero. Puede sentirse como aire fresco, o como un abrigo que nunca se quita. Pregúntate si por ahora vais en la misma dirección, y si eso os basta a los dos.',
      },
      {
        q: 'El Loco en el trabajo',
        a: 'Quizá eres quien no tiene un cargo claro, o quien tiene ganas de irse. Aprovéchalo. Desde fuera de la jerarquía se puede preguntar lo que nadie más se atreve. Revisa solo lo que llevas en la bolsa: ahorros, oficio, un buen contacto.',
      },
      {
        q: 'El Loco para un sí o no',
        a: '«Sí, si puedes ir con poco peso». El paso es posible. El mapa completo no está disponible. Si antes necesitas el mapa, también conviene saberlo.',
      },
    ],
    beside: [
      'Andan al mismo paso. El Loco cruza el campo, y La Muerte se queda a trabajarlo. ¿Te estás yendo de algo, o lo estás terminando?',
      'Dos caminantes con bastón. Uno tantea el suelo y el otro lo ilumina. Juntos preguntan cuánto quieres saber antes de salir.',
      'La carta sin número, al lado del número más alto. Uno siempre está llegando, y la otra baila donde está. ¿En qué notarías que ya has llegado?',
    ],
    history: [
      'Los primeros Locos pintados, en el Milán del siglo XV, son hombres harapientos con plumas en el pelo, más marginados que bufones. El gorro y los cascabeles llegaron después. La carta de Marsella se quedó con las dos cosas: de cintura para arriba, un cómico; de cintura para abajo, un hombre con las calzas rotas.',
      'En el juego del tarot siempre ha estado fuera de la jerarquía, y ahí sigue. En la baraja que Pamela Colman Smith dibujó en 1909 es un joven soñador al borde de un precipicio. El Loco de Marsella tiene tierra firme bajo los dos zapatos.',
    ],
    question: '¿Qué podrías dejar atrás sin dejar de ser tú?',
    act: 'Saca hoy una cosa de tu bolsa, de la de verdad si quieres.',
  },
  the_magician: {
    path: '/es/cartas/el-mago',
    title: 'El Mago en el tarot: significado y cómo empezar | Codex Tarot',
    description:
      'El Mago del Tarot de Marsella es un ilusionista de calle ante su mesa. Qué muestra el dibujo y qué dice sobre el amor, el trabajo y un sí o no.',
    h1: 'El Mago, antes de empezar el truco',
    alt: 'El Mago, carta uno del Tarot de Marsella: un joven con sombrero ancho ante una mesa con cubiletes, dados y cuchillos, con una varita pequeña en la mano',
    line: 'Todo en la mesa, nada decidido todavía.',
    answer:
      'Tienes más con lo que trabajar de lo que crees, y es hora de usar algo. El Mago habla de comienzos, de maña y de atrevimiento: el momento antes del primer gesto, con todas las herramientas al alcance.',
    looks: [
      {
        look: 'Sus manos están aquí, y sus ojos en otra parte.',
        say: 'Un ilusionista mira a otro lado para que tú también lo hagas. Es parte del oficio. También es lo que hacemos cuando preferimos que nadie note nuestras dudas.',
      },
      {
        look: 'Cubiletes, dados y un cuchillo fuera de su funda.',
        say: 'La bolsa está abierta, y su contenido, a la vista. No hay nada grandioso, y tampoco falta nada. Haz la misma lista con tu situación, incluidas las cosas pequeñas.',
      },
      {
        look: 'A la mesa solo se le ven tres patas.',
        say: 'La cuarta estará fuera del marco. Él empieza igual. A muchos buenos comienzos les falta una pata que todavía no ves, y ayuda saber cuál es.',
      },
      {
        look: 'La varita no es más larga que su mano.',
        say: 'Por sí sola hace muy poco. Le dice a todo el mundo dónde mirar. Antes de pedir una herramienta más grande, pregúntate qué señalarías con esta.',
      },
    ],
    light:
      'Arranque rápido y manos ligeras. Pruebas, aprendes tocando las cosas, y da gusto ver cómo descubres lo que sabes hacer.',
    shadow:
      'Mucha labia y la bolsa vacía. Diez comienzos y ningún segundo acto. O un truco que funciona tan bien que ya no puedes contar cómo se hace.',
    asked: [
      {
        q: 'El Mago en el amor',
        a: 'Hay encanto en el aire, y es divertido. Disfruta del espectáculo, y luego mira las manos. ¿Te están enseñando quién es, o lo que se le da bien? Si quien actúa eres tú, prueba una noche sin número.',
      },
      {
        q: 'El Mago en el trabajo',
        a: 'A esta carta le gusta una primera versión, una prueba, una llamada hecha hoy. Pon en la mesa lo que tienes antes de pedir más. Después termina una parte, porque la mesa ya está llena de cosas a medias.',
      },
      {
        q: 'El Mago para un sí o no',
        a: '«Sí, empieza». Dice que sí al primer movimiento, y del décimo tiene poco que contar. Elige un comienzo tan pequeño que quepa en esta semana.',
      },
    ],
    beside: [
      'Uno ya ha vaciado la bolsa, y el otro acaba de echársela al hombro. ¿Te toca montar la mesa aquí, o ponerte en marcha?',
      'Él saca las herramientas antes de saberse el truco. Ella ha leído el libro y no ha dicho ni una palabra. Juntos preguntan si es hora de probar o de estudiar.',
      'Llevan casi el mismo sombrero. Debajo de uno hay dedos rápidos, y debajo del otro, manos firmes. ¿Cuál de los dos necesita esto de ti?',
    ],
    history: [
      'Le Bateleur era un artista que montaba su mesa en la calle, con cubiletes, dados y un público que se vigilaba los bolsillos. En el juego de cartas era el triunfo más bajo, y cualquier otro podía ganarle. Su nombre italiano, Il Bagatto, viene probablemente de una palabra que significa nadería.',
      'Se convirtió en un gran mago siglos más tarde. En la baraja de Pamela Colman Smith, de 1909, lleva túnica y levanta un brazo al cielo, con una copa, una espada, una moneda y un bastón delante. En Marsella sigue trabajando para ganarse la cena.',
    ],
    question: '¿Qué podrías empezar con lo que ya hay en la mesa?',
    act: 'Elige tu herramienta más pequeña y úsala antes de esta noche.',
  },
  the_high_priestess: {
    path: '/es/cartas/la-sacerdotisa',
    title: 'La Sacerdotisa en el tarot: la Papisa de Marsella | Codex Tarot',
    description:
      'La Sacerdotisa es La Papisa en el Tarot de Marsella. Qué muestra el dibujo y qué dice sobre el amor, el trabajo, los secretos y un sí o no.',
    h1: 'La Papisa, y su libro abierto',
    alt: 'La Papisa, carta dos del Tarot de Marsella: una mujer con tiara, sentada ante un velo, tiene un libro abierto en el regazo y mira hacia un lado',
    line: 'Lo que sabes y no has dicho.',
    answer:
      'Hay algo a punto de saberse, y todavía no a punto de contarse. La Papisa, también llamada La Sacerdotisa, habla de estudio, de silencio y de paciencia: dejar que algo crezca a cubierto hasta que aguante la luz del día.',
    looks: [
      {
        look: 'El libro está abierto, y ella no lo lee.',
        say: 'Los ojos se le han ido a un lado. Quizá se sabe la página de memoria, o acaba de entrar alguien. Saber una cosa y mirarla son dos momentos distintos.',
      },
      {
        look: 'Un velo cuelga justo detrás de su cabeza.',
        say: 'Cierra lo que tiene a la espalda. Puedes verlo como un secreto, o como una puerta que se cierra para poder trabajar. Tu silencio, ¿esconde algo o lo protege?',
      },
      {
        look: 'Su corona es demasiado alta para el dibujo.',
        say: 'La punta se sale por la línea de arriba. Está muy quieta, y aun así no cabe del todo. La gente callada suele ser más grande que el sitio que le dan.',
      },
      {
        look: 'Tiene las dos manos puestas en el libro.',
        say: 'Lo sostiene bajo e inclinado, de modo que vemos que hay algo escrito y no podemos leer ni una palabra. No niega que lo sabe. Te deja ver que tendrías que preguntar.',
      },
    ],
    light:
      'Paciencia profunda. Estudias, escuchas, dejas madurar una idea, y cuando por fin hablas ha valido la pena esperar. Te confían cosas porque contigo se quedan.',
    shadow:
      'El silencio usado como muro. Una investigación que nunca acaba, porque al acabar habría que enseñarla. Saber muy bien qué falla y contárselo a todo el mundo menos a quien le toca.',
    asked: [
      {
        q: 'La Papisa en el amor',
        a: 'Hay algo sin decir, y no siempre es malo. Puede ser un sentimiento que necesita más tiempo, o una pregunta que ya ha esperado demasiado. Dile a la otra persona que el libro existe, aunque no se lo leas en voz alta.',
      },
      {
        q: 'La Papisa en el trabajo',
        a: 'Lee el contrato. Aprende sobre el tema antes de opinar. A esta carta le van bien la preparación, los archivos y el trabajo que no se ve, y pregunta cuándo piensas enseñarle a alguien la primera página.',
      },
      {
        q: 'La Papisa para un sí o no',
        a: '«Ya lo sabes». Fíjate en la respuesta que te llegó mientras todavía preguntabas. Si no llegó ninguna, hay una página que aún no has leído.',
      },
    ],
    beside: [
      'Ella ha leído el libro, y él tiene las herramientas en la mesa. Juntos preguntan qué aspecto tendría lo que sabes si lo pusieras en práctica.',
      'La misma tiara, dos veces. Él habla a quienes tiene delante, y ella se guarda la página. ¿Qué enseñarías tú, y qué prefieres guardar?',
      'Dos cartas que no se explican. Ella sabe y calla, y en La Luna todo es ruido en la oscuridad. ¿Esto es un secreto, o solo una preocupación?',
    ],
    history: [
      'El nombre francés es La Papesse, la papisa. En la Italia del siglo XV, una mujer con ropas de papa era una forma habitual de pintar a la propia Iglesia, aunque hace mucho que se la relaciona con la leyenda de una mujer que llegó a ser papa. Ningún documento lo resuelve.',
      'Pasó a ser la Sacerdotisa en 1781, cuando un escritor francés, convencido de que las cartas venían de Egipto, le dio un título nuevo. La carta de Pamela Colman Smith, de 1909, le añadió dos columnas y una luna a los pies. El libro abierto es la idea más antigua.',
    ],
    question: '¿Qué has entendido que no le has contado a nadie?',
    act: 'Escríbelo en una página y cierra el cuaderno por una noche.',
  },
  the_empress: {
    path: '/es/cartas/la-emperatriz',
    title: 'La Emperatriz en el tarot: significado y creación | Codex Tarot',
    description:
      'La Emperatriz del Tarot de Marsella te mira de frente. Qué muestra el dibujo y qué dice sobre el amor, el trabajo, la creatividad y un sí o no.',
    h1: 'La Emperatriz, que te mira de frente',
    alt: 'La Emperatriz, carta tres del Tarot de Marsella: una mujer coronada nos mira, con un águila dorada en el escudo que abraza y un cetro largo apoyado en el hombro',
    line: 'Ideas que tienen ganas de existir.',
    answer:
      'Algo dentro de ti quiere salir y tomar forma. La Emperatriz habla de crear: ideas, calor, palabras, cosas que crecen, a veces más deprisa de lo previsto. Más que la perfección, le importa que esté vivo.',
    looks: [
      {
        look: 'Mira fuera de la carta, directamente hacia ti.',
        say: 'Muchas figuras de esta baraja miran a un lado. Ella te sostiene la mirada, y no hay dureza en ella. Si venías a hablar de algo que quieres hacer, ya tienes su atención.',
      },
      {
        look: 'Sujeta el águila como se sujeta a un niño.',
        say: 'Es el emblema de un imperio, y ella lo rodea con el brazo. Tiene poder y lo lleva cerca, al calor. Piensa en algo de lo que te enorgulleces, y en cómo lo llevas.',
      },
      {
        look: 'El cetro se apoya en ella como una herramienta.',
        say: 'El globo con su cruz descansa junto al hombro, y el otro extremo, en su regazo. La autoridad no la cansa, porque no la levanta para que la vea nadie.',
      },
      {
        look: 'Detrás de ella hay un trono, o unas alas.',
        say: 'El dibujo permite ver las dos cosas. Está sentada y a gusto, y parece que podría levantarse en cualquier momento. Las buenas ideas suelen sentirse así justo antes de decirlas.',
      },
    ],
    light:
      'Abundancia que se comparte. Le dices que sí a una idea, la alimentas, le permites ser un poco salvaje. A tu alrededor, otras personas también se ponen a hacer cosas.',
    shadow:
      'Empezar tanto que nada recibe suficiente agua. Un encanto que busca aplausos. O cuidar el jardín de todo el mundo mientras el tuyo se seca.',
    asked: [
      {
        q: 'La Emperatriz en el amor',
        a: 'Aquí el cariño quiere salir: en palabras, en comida, en caricias, en planes. Di en voz alta eso tan bonito que piensas. Si todo el calor lo pone una sola persona, preguntaos qué le cuesta a la otra: recibirlo, o devolverlo.',
      },
      {
        q: 'La Emperatriz en el trabajo',
        a: 'Es buen momento para borradores, propuestas y todo lo que pida imaginación. Haz tres versiones en vez de pulir una. Después deja que alguien con paciencia te ayude a elegir, porque al elegir esta carta se aburre.',
      },
      {
        q: 'La Emperatriz para un sí o no',
        a: '«Sí, déjalo crecer». Es generosa con su sí. Pregúntate también quién lo va a cuidar dentro de tres meses.',
      },
    ],
    beside: [
      'La misma águila en los dos escudos. Ella la tiene en brazos, y él la ha dejado en el suelo. ¿Dónde hace falta calor, y dónde hace falta una valla?',
      'Una se guarda la página, y la otra está deseando contártelo. ¿Tu idea aún madura, o ya se retrasa?',
      'Dos mujeres que dan. La Emperatriz da forma, y La Estrella vierte sin más. ¿Estás haciendo algo, o dejándolo ir?',
    ],
    history: [
      'La Emperatriz más antigua que conocemos se pintó a principios de la década de 1440 para el duque de Milán. Ya tiene la corona, el cetro y un águila en el escudo, que era el signo del Sacro Imperio. Después de la Revolución francesa, un impresor le quitó todo eso y la llamó la Abuela.',
      'En la baraja de 1909 de Pamela Colman Smith descansa entre cojines junto a un campo de trigo maduro, y el águila ha dejado su sitio al signo de Venus. En Marsella todavía sostiene el imperio, y a sus pies crece una sola planta pequeña.',
    ],
    question: '¿Qué quiere existir, aunque te salga torcido?',
    act: 'Dedícale hoy veinte minutos, y no lo ordenes después.',
  },
  the_emperor: {
    path: '/es/cartas/el-emperador',
    title: 'El Emperador en el tarot: significado y límites | Codex Tarot',
    description:
      'El Emperador del Tarot de Marsella habla de orden, límites y pulso firme. Qué muestra el dibujo y qué dice sobre el amor, el trabajo y un sí o no.',
    h1: 'El Emperador, a gusto con su peso',
    alt: 'El Emperador, carta cuatro del Tarot de Marsella: un hombre con barba, de perfil, se apoya en el trono con las piernas cruzadas, el cetro en la mano y el escudo del águila en el suelo',
    line: 'Suelo firme, y quién lo está cuidando.',
    answer:
      'Esto pide un marco claro y alguien dispuesto a sostenerlo. El Emperador habla de orden, de límites y de responsabilidad: en qué puedes confiar, de qué vas a responder y qué parte aprietas demasiado.',
    looks: [
      {
        look: 'Solo te enseña un lado de la cara.',
        say: 'Tiene los ojos puestos en algo que está más adelante, y mientras tanto se deja mirar. En algunas personas es fácil apoyarse y difícil leerlas. ¿Qué lado enseñas tú cuando mandas?',
      },
      {
        look: 'No está del todo sentado, y tampoco de pie.',
        say: 'Se recuesta en el trono con los pies en la hierba. Podría levantarse en un segundo. La autoridad que no puede dejar su silla suele estar menos segura de sí misma.',
      },
      {
        look: 'Tiene una pierna cruzada por encima de la otra.',
        say: 'En los cuadros antiguos podía sentarse así un hombre de rango, y también un juez. Parece relajado, y además pide equilibrio. Mira qué es lo que sostiene tu propia calma.',
      },
      {
        look: 'El escudo está en el suelo, a su alcance.',
        say: 'Nadie ataca, así que lo ha dejado. Aun así, mira hacia fuera. Puedes bajar la guardia y saber exactamente dónde la has puesto.',
      },
    ],
    light:
      'Un pulso firme. Cumples tu palabra, dices dónde están los límites, y la gente se relaja porque sabe qué esperar de ti.',
    shadow:
      'El control por el control. Normas que han vivido más que sus motivos. O esperar a que venga alguien fuerte a arreglarlo, cuando la silla es tuya desde hace años.',
    asked: [
      {
        q: 'El Emperador en el amor',
        a: 'Alguien ofrece seguridad, y seguramente demuestra el cariño arreglando cosas. Cuenta. Pregúntate si en esta casa también hay sitio para la duda. Si no tienes pareja, piensa qué es lo que ya no negociarías.',
      },
      {
        q: 'El Emperador en el trabajo',
        a: 'Acordad quién decide, para cuándo y con qué dinero. A esta carta le gustan los contratos, los presupuestos y los papeles claros. Si no hay nadie al timón, quizá te toque a ti. Si está todo el mundo, alguien tiene que soltarlo.',
      },
      {
        q: 'El Emperador para un sí o no',
        a: '«Sí, con condiciones claras». Di cuáles son antes de empezar, y ponlas por escrito si hay más gente implicada.',
      },
    ],
    beside: [
      'Una sola águila para dos personas. Ella la lleva cerca del corazón, y él, junto al pie. ¿Qué necesita aquí tu cariño, y qué necesita una decisión?',
      'Uno cuida del territorio, y el otro, del sentido. ¿Te hace falta una norma, o un motivo para seguirla?',
      'Él ha encontrado su sitio, y el otro acaba de salir del suyo. Juntos preguntan si quieres construir aquí o seguir adelante.',
    ],
    history: [
      'Durante casi toda la vida de esta carta hubo un emperador de verdad en algún lugar de Europa, y quien jugaba sabía de quién era esa águila. En Bolonia, en 1725, un enviado del papa hizo retirar de la baraja al Emperador, junto con la Emperatriz, la Papisa y el Papa. Cuatro reyes moros ocuparon su lugar.',
      'Pamela Colman Smith lo puso de frente en 1909, con armadura, en un trono de piedra entre montañas peladas. El Emperador más antiguo está al aire libre, con hierba a los pies, y parece que lo disfruta.',
    ],
    question: '¿De qué quieres hacerte responsable en todo esto?',
    act: 'Di un límite en una sola frase, sin pedir perdón.',
  },
  the_pope: {
    path: '/es/cartas/el-papa',
    title: 'El Papa en el tarot: el Hierofante, significado | Codex Tarot',
    description:
      'El Papa, Hierofante o Sumo Sacerdote del Tarot de Marsella: enseñar, confiar, aconsejar. Qué muestra y qué dice sobre el amor, el trabajo y un sí o no.',
    h1: 'El Papa, también llamado el Hierofante',
    alt: 'El Papa, carta cinco del Tarot de Marsella: un anciano con tiara levanta la mano para bendecir a dos figuras pequeñas que vemos de espaldas',
    line: 'Un buen consejo, y de quién viene.',
    answer:
      'Alguien tiene algo que enseñar, y alguien tiene que decidir si escucha. El Papa, llamado también Hierofante o Sumo Sacerdote, habla de consejo, tradición y confianza: lo que te han transmitido, y lo que transmites tú.',
    looks: [
      {
        look: 'Bendice con una mano y mira a otro lado.',
        say: 'Tiene a dos personas delante, y su mirada pasa de largo. Puede que piense en algo más grande, o que hoy lo haya hecho ya muchas veces. Un buen consejo también es cuestión de atención.',
      },
      {
        look: 'Lleva una cruz en el dorso de cada guante.',
        say: 'Habla en nombre de algo mayor que él, y lleva puesto su signo. Es justo preguntarle a quien te aconseja: ¿de quién son estas palabras, y qué dices cuando te quitas los guantes?',
      },
      {
        look: 'Abajo, una mano sube y la otra baja.',
        say: 'Las dos personas han oído la misma frase. Una se estira hacia ella, y la otra parece dejarla caer. Seguramente has hecho las dos cosas con el mismo consejo.',
      },
      {
        look: 'A quienes escuchan solo los vemos por detrás.',
        say: 'No tienen cara, así que hay sitio para la tuya. Ponte un momento donde están. ¿Qué has venido a oír, y de quién?',
      },
    ],
    light:
      'Conocimiento que se pasa con cariño. Explicas sin mirar a nadie por encima del hombro, y todavía sabes sentarte en primera fila a aprender.',
    shadow:
      'Un sermón donde hacía falta una pregunta. Hacer lo correcto porque hay alguien mirando. Buscar el permiso de quien nunca te lo va a dar.',
    asked: [
      {
        q: 'El Papa en el amor',
        a: 'Las promesas, las familias y las costumbres también se sientan a esta mesa. ¿Cuáles de esas costumbres elegiríais por vuestra cuenta? Hablar con alguien en quien confiáis puede ayudar más que otra conversación a medianoche.',
      },
      {
        q: 'El Papa en el trabajo',
        a: 'Busca a quien ya lo ha hecho y pregúntale bien. Si esa persona eres tú, enséñalo. Es buena carta para formarse, para tener mentores y para explicar con claridad, y no tan buena para lo que tenga que romper las normas antes del viernes.',
      },
      {
        q: 'El Papa para un sí o no',
        a: '«Sí, si todavía crees en ello». La respuesta de siempre está a mano. Comprueba que es la tuya antes de repetirla.',
      },
    ],
    beside: [
      'Una tiara lee en silencio, y la otra habla ante una sala. Juntas preguntan si primero necesitas entenderlo o contárselo a alguien.',
      'Un consejo desde arriba, y después un grupo que te pone las manos encima. ¿De quién esperas en realidad la aprobación?',
      'Dos ancianos que saben mucho. Uno tiene público y columnas, y el otro, un farol y a nadie. ¿A cuál de los dos preferirías preguntar?',
    ],
    history: [
      'En todas las barajas de Marsella es Le Pape, y dio problemas. A la gente católica podía parecerle una falta de respeto jugar a las cartas con el papa, y la protestante no quería tenerlo en la mano. En Besanzón los impresores pusieron a Júpiter en su lugar, y en Flandes eligieron a Baco.',
      'El nombre de Hierofante, un sacerdote de los antiguos misterios griegos, viene de los ocultistas franceses. La baraja inglesa de 1909, de Pamela Colman Smith, lo hizo famoso, con el Papa de frente entre dos columnas grises. Las dos figuras que escuchan están en las dos.',
    ],
    question: '¿De quién es el consejo que sigues, y lo elegiste tú?',
    act: 'Da hoy las gracias a alguien que te enseñó bien, aunque sea en silencio.',
  },
  the_lover: {
    path: '/es/cartas/los-enamorados',
    title: 'Los Enamorados en el tarot: significado y elección | Codex Tarot',
    description:
      'Los Enamorados en el Tarot de Marsella es un joven entre dos personas. Qué muestra el dibujo y qué dice sobre el amor, el trabajo y un sí o no.',
    h1: 'El Enamorado, y quienes tiene al lado',
    alt: 'El Enamorado, carta seis del Tarot de Marsella: un joven entre dos personas, con Cupido apuntando una flecha sobre ellos',
    line: 'El amor, y quién lo está eligiendo.',
    answer:
      'Estás en medio de algo, y sientes más de una mano encima. El Enamorado habla de amor, y también de elegir: qué quieres tú, qué quieren otros para ti y cómo distinguir una cosa de la otra.',
    looks: [
      {
        look: 'Mira hacia un lado. La flecha apunta al otro.',
        say: 'Tiene la cara vuelta hacia la figura con corona de laurel. La flecha baja hacia la que lleva flores. Cuando la cabeza y el corazón no se ponen de acuerdo, se ve así.',
      },
      {
        look: 'Hay manos por todas partes, y cuesta saber de quién son.',
        say: 'Una descansa en su hombro, otra se abre ante su pecho y varias se juntan a la altura del cinturón. Pregúntate quién ha metido mano en tu decisión, y si se lo habías pedido.',
      },
      {
        look: 'Hojas en una cabeza, flores en la otra.',
        say: 'Hay quien ve aquí a una madre y a una novia. Hay quien ve el deber y el deseo, o el pasado y el presente. La carta no les pone etiquetas, así que prueba con las tuyas.',
      },
      {
        look: 'Sus pies apuntan a los dos lados.',
        say: 'Un zapato mira a la izquierda y el otro a la derecha. Todavía no se ha movido. Puedes quedarte aquí un rato, siempre que sepas que te has parado.',
      },
    ],
    light:
      'Una elección hecha con todo tu ser. Quieres algo, lo dices y aceptas lo que cuesta. El cariño sale solo cuando nadie tiene que adivinar.',
    shadow:
      'Dejar que decidan otros y guardarles rencor después. Mantener dos puertas abiertas hasta que se enfrían las dos habitaciones. Elegir lo que queda bien desde fuera.',
    asked: [
      {
        q: 'El Enamorado en el amor',
        a: 'Es tentador tomar esta carta como una buena noticia y no mirar más. Vuelve a mirar el grupo. A menudo opina una tercera presencia: la familia, un ex, una idea de cómo debería ser el amor. Ponle nombre y mira qué queda entre vosotros dos.',
      },
      {
        q: 'El Enamorado en el trabajo',
        a: 'Dos ofertas, dos lealtades, o un trabajo que te encanta con gente que tira de ti. La carta pregunta qué elegirías si nadie tuviera que aprobarlo. Después pregunta quién tiene que aprobarlo de verdad.',
      },
      {
        q: 'El Enamorado para un sí o no',
        a: '«Sí, si la elección es tuya». Si preguntas para que una carta elija por ti, dale la vuelta a la pregunta. Pregúntate qué prefieres ya, y por qué cuesta tanto decirlo.',
      },
    ],
    beside: [
      'Un grupo, y un hombre a solas. Juntas preguntan si esta decisión necesita más consejos o una noche tranquila.',
      'El Enamorado es todo contacto, y La Luna es todo suposición. ¿Qué sabes de este vínculo, y qué has rellenado tú?',
      'Otra vez dos personas, y ahora no hay nadie entre ellas. Juntas preguntan qué haría falta para encontrarse sin público.',
    ],
    history: [
      'En muchas barajas esta carta se llama Los Enamorados. El título francés es L’Amoureux, en singular: aquí hay un solo enamorado, y es el joven del centro. A los pintores de la época les gustaba la historia de Hércules, que elige entre la Virtud y el Vicio, y algunos historiadores la ven en esta escena.',
      'En la conocida baraja que Pamela Colman Smith dibujó en 1909, la carta pasó a ser Adán y Eva bajo un ángel. La tercera persona desapareció, y con ella buena parte de la duda.',
    ],
    question: 'Si no tuvieras que convencer a nadie, ¿qué elegirías?',
    act: 'Escribe la respuesta antes de escribir los motivos.',
  },
  the_chariot: {
    path: '/es/cartas/el-carro',
    title: 'El Carro en el tarot: significado y seguir adelante | Codex Tarot',
    description:
      'El Carro del Tarot de Marsella lleva a un conductor orgulloso y ninguna rienda. Qué muestra el dibujo y qué dice sobre el amor, el trabajo y un sí o no.',
    h1: 'El Carro, que avanza sin riendas',
    alt: 'El Carro, carta siete del Tarot de Marsella: un conductor coronado va de pie bajo un dosel, detrás de dos caballos azules, con una cara en cada hombro',
    line: 'Te estás moviendo. ¿Quién lleva el rumbo?',
    answer:
      'Hay energía para avanzar, y se te nota. El Carro habla de impulso, de éxito y de dirección: lo bien que sienta moverse, y si has elegido el camino o te has dejado llevar por él.',
    looks: [
      {
        look: 'No hay riendas en ninguna parte del dibujo.',
        say: 'Una mano lleva el cetro y la otra descansa junto al cinturón. O se fía por completo de los caballos, o no se ha dado cuenta. Cuando todo va bien, cuesta distinguir una cosa de la otra.',
      },
      {
        look: 'Los caballos se separan y miran al mismo lado.',
        say: 'Sus patas partirían el carro en dos, y sus ojos están de acuerdo. Puede que partes de ti tiren hacia lados distintos y quieran lo mismo. Busca qué es lo que miran las dos.',
      },
      {
        look: 'Lleva una cara en cada uno de los hombros.',
        say: 'Una mira hacia arriba y la otra hacia fuera. Pueden ser viejos estados de ánimo, o voces de casa. Ni siquiera quien va al frente del desfile viaja sin compañía.',
      },
      {
        look: 'Cortinas por arriba, y cuatro postes alrededor.',
        say: 'Es un sitio estupendo para que te vean, y también un cuarto pequeño. El éxito puede ser las dos cosas. ¿Todavía puedes bajar cuando quieres hablar con alguien?',
      },
    ],
    light:
      'Una confianza que arrastra a los demás. Sabes lo que quieres este año, vas a por ello y saludas al pasar.',
    shadow:
      'Velocidad en lugar de rumbo. Ganar una discusión que ya no te importa. O una fachada espléndida, con alguien bastante solo detrás.',
    asked: [
      {
        q: 'El Carro en el amor',
        a: 'Alguien está dando el paso, y halaga. Pregúntate si en ese carro caben dos, y si a la otra persona le han preguntado adónde quiere ir. Si esperas al borde del camino, haz una señal.',
      },
      {
        q: 'El Carro en el trabajo',
        a: 'Acepta el viaje, el ascenso, el lanzamiento. Tienes el viento a favor. Antes de salir, escribe por qué lo querías, porque los aplausos hacen mucho ruido y los motivos muy poco.',
      },
      {
        q: 'El Carro para un sí o no',
        a: '«Sí, adelante». Es una de las respuestas más claras de la baraja cuando se trata de moverse. El rumbo te lo deja a ti, así que primero di el destino en voz alta.',
      },
    ],
    beside: [
      'Uno se recuesta en su trono, y el otro le ha puesto ruedas. ¿Es momento de asentar algo, o de echarlo a rodar?',
      'La carta siguiente de la baraja. Después del desfile viene una mujer con una balanza, y pregunta cuánto ha costado. ¿Qué le dirías?',
      'Él no tiene nada en las manos para guiar, y ella tiene la boca de un león. Juntos preguntan cómo tratas a la fuerza que te lleva.',
    ],
    history: [
      'A las ciudades italianas del siglo XV les encantaban los desfiles. Pasaban carrozas adornadas con virtudes, héroes y cautivos, y se llamaban triunfos, el mismo nombre que recibieron estas cartas en el juego. Esta es una de aquellas carrozas. En algunas cartas antiguas, quien va subida es una mujer.',
      'Las letras de delante son de quien fabricaba las cartas, así que cambian de una baraja a otra. En la versión de Pamela Colman Smith, de 1909, los caballos pasaron a ser dos esfinges, una negra y otra blanca. Allí tampoco hay riendas.',
    ],
    question: '¿Adónde irías si nadie estuviera mirando el desfile?',
    act: 'Dile a alguien tu destino, en menos de diez palabras.',
  },
  justice: {
    path: '/es/cartas/la-justicia',
    title: 'La Justicia en el tarot: significado y equilibrio | Codex Tarot',
    description:
      'La Justicia del Tarot de Marsella te mira a los ojos, con la balanza algo torcida. Qué muestra el dibujo y qué dice sobre el amor, el trabajo y un sí o no.',
    h1: 'La Justicia, que te mira a los ojos',
    alt: 'La Justicia, carta ocho del Tarot de Marsella: una mujer coronada nos mira de frente con una espada recta en una mano y una balanza en la otra',
    line: 'Una mirada honesta, y después una decisión.',
    answer:
      'Es hora de mirar las cosas como son y decidir. La Justicia habla de equilibrio, de honestidad y de consecuencias: qué es justo, qué debes y qué te has decidido a cortar porque ya no se sostiene.',
    looks: [
      {
        look: 'Nada le tapa los ojos. Te mira a ti.',
        say: 'Quizá esperabas una venda, y no la hay. Ella juzga mirando. Es una mirada incómoda solo mientras esperas que te vea como otra cosa.',
      },
      {
        look: 'La balanza no está del todo nivelada.',
        say: 'Un lado cae un poco más, y a ella no parece preocuparle. El equilibrio de verdad está lleno de pequeñas correcciones. Hacer justicia no siempre es dar a cada cual la mitad exacta.',
      },
      {
        look: 'La espada está recta, muy cerca de su costado.',
        say: 'No la blande. Está ahí para que se pueda tomar una decisión y mantenerla. Primero pesa y después corta, y el orden importa.',
      },
      {
        look: 'Una trenza gruesa le rodea el cuello.',
        say: 'Puede ser una joya, su propio pelo o una cuerda. Quien juzga también lleva puesta la norma. Antes de aplicarle la tuya a alguien, pruébatela.',
      },
    ],
    light:
      'Mirada clara y manos limpias. Dices lo que pasó, incluida tu parte, y decides sin crueldad. Después todo el mundo puede dormir.',
    shadow:
      'Llevar la cuenta de todo. Una perfección que no aprueba a nadie, y menos a ti. O una sentencia fría para algo que pedía un abrazo.',
    asked: [
      {
        q: 'La Justicia en el amor',
        a: 'Mirad qué da y qué recibe cada parte, y hacedlo a la vez. Las cuentas no saldrán iguales, ni falta que hace. Lo que suele doler es algo que una persona lleva años contando sin decírselo a la otra.',
      },
      {
        q: 'La Justicia en el trabajo',
        a: 'Contratos, sueldo, reconocimiento por lo hecho: ponlo en la mesa con exactitud. A esta carta le gustan los datos y las fechas. Si te has equivocado, corregirlo pronto es lo más barato.',
      },
      {
        q: 'La Justicia para un sí o no',
        a: '«¿Qué dicen los hechos?». Ponlos en dos columnas y deja los sentimientos para después. Una de las dos pesará más, y lo verás.',
      },
    ],
    beside: [
      'Movimiento, y luego medida. Él quiere saber a qué velocidad, y ella quiere saber a qué precio. ¿A cuál de los dos has estado evitando?',
      'Ella está sentada muy recta, él cuelga cabeza abajo, y hay calma en las dos caras. ¿Has juzgado esto desde todos los lados, también desde el suyo?',
      'Manos por todas partes, y después una espada que guarda las distancias. Si tuvieras que hacer justicia a todo el grupo, y también contigo, ¿qué decidirías?',
    ],
    history: [
      'Con La Fuerza y Templanza, es una de las tres virtudes antiguas de la baraja. Su lugar en el orden ha ido cambiando. Una lista italiana de alrededor de 1500 la pone casi al final de todo, junto al Juicio y al Mundo, donde se saldan las últimas cuentas.',
      'En Marsella es el número ocho. Los ocultistas ingleses la cambiaron por La Fuerza para que cuadrara con sus signos del zodiaco, y en la baraja de 1909 de Pamela Colman Smith es el número once. Si dos libros no coinciden en su número, es por eso.',
    ],
    question: '¿Qué decidirías si tuvieras que explicarlo con cariño?',
    act: 'Escribe primero tu propia parte en esto, en una línea.',
  },
  the_hermit: {
    path: '/es/cartas/el-ermitano',
    title: 'El Ermitaño en el tarot: significado, tiempo y luz | Codex Tarot',
    description:
      'El Ermitaño en el Tarot de Marsella habla de tiempo, experiencia y soledad útil. Qué muestra el dibujo y qué dice sobre el amor, el trabajo y un sí o no.',
    h1: 'El Ermitaño, y su luz pequeña',
    alt: 'El Ermitaño, carta nueve del Tarot de Marsella: un anciano con capa azul levanta un farol y se apoya en un bastón rojo',
    line: 'Tiempo, y luz para dar un paso.',
    answer:
      'Ve más despacio y mira de cerca lo que ya sabes. El Ermitaño habla de tiempo, de experiencia y de una soledad que sirve: apartarse lo justo para ver, con la luz que hace falta para el siguiente paso.',
    looks: [
      {
        look: 'Sostiene el farol a la altura de los ojos.',
        say: 'La luz es pequeña, y la lleva cerca. Nunca fue para todo el camino. Le muestra lo que tiene justo delante, y con eso puede andar.',
      },
      {
        look: 'Tiene la frente arrugada y los ojos muy abiertos.',
        say: 'Observa algo que está más allá del borde de la carta. En esa cara hay atención, y también algo de preocupación. ¿Qué llevas mucho tiempo observando sin decir nada?',
      },
      {
        look: 'El bastón es rojo, y no está del todo recto.',
        say: 'Aun así carga su peso en él, y aguanta. La experiencia es así. Tiene curvas, y te sostiene.',
      },
      {
        look: 'Una capa azul lo cubre casi por completo.',
        say: 'Por los bordes asoman el rojo, el verde y el amarillo. Guardar silencio no es estar vacío. Parte de lo que sabes puede quedarse bajo la capa hasta que alguien pregunte bien.',
      },
    ],
    light:
      'Tiempo tomado a propósito. Piensas por tu cuenta, repasas los detalles y das buena compañía porque no dependes de ninguna.',
    shadow:
      'Una soledad que se ha vuelto escondite. Consejos dados desde tan lejos que no tocan a nadie. Esperar a tener certeza cuando bastaría con un farol.',
    asked: [
      {
        q: 'El Ermitaño en el amor',
        a: 'Alguien necesita espacio aquí, y puede que seas tú. La distancia puede ser una forma de cuidar o una manera de evitar una conversación, así que pregúntate cuál de las dos es. Si no tienes pareja, pregúntate si descansas o te escondes. Desde fuera se parecen mucho.',
      },
      {
        q: 'El Ermitaño en el trabajo',
        a: 'Confía en lo que te han enseñado los años. A esta carta le van bien las revisiones con calma, hablar con quien ya lo ha hecho y trabajar sin público. Tiene poco que ofrecer a quien va con prisa por agradar.',
      },
      {
        q: 'El Ermitaño para un sí o no',
        a: '«Todavía no». Hay algo que aún quieres mirar, y seguramente sabes qué es. Ve y míralo bien. Después decide.',
      },
    ],
    beside: [
      'Un hombre a solas, y un grupo. ¿De quién es la voz que oyes cuando por fin hay silencio?',
      'Las dos cartas dejan un refugio, a velocidades muy distintas. Juntas preguntan si de este saliste andando o se abrió solo.',
      'Dos cartas para la oscuridad. La Luna lo ilumina todo un poco, y El Ermitaño ilumina bien una sola cosa. Juntas te piden que elijas una preocupación y le acerques el farol.',
    ],
    history: [
      'Antes llevaba un reloj de arena. En la Italia del siglo XV esta carta se llamaba el Tiempo, o el Viejo, y el farol ocupó más tarde el lugar del reloj. Sigue siendo una buena forma de leerlo: la luz es lo que los años le han dejado en la mano.',
      'En la conocida baraja que Pamela Colman Smith dibujó en 1909, está de pie en una cumbre nevada, con una estrella en el farol. El Ermitaño de Marsella se queda aquí abajo, en el suelo, con los demás.',
    ],
    question: '¿Qué sabes ya de esto que todavía no has admitido?',
    act: 'Dedícale diez minutos a solas, con el móvil en otra habitación.',
  },
  the_wheel_of_fortune: {
    path: '/es/cartas/la-rueda-de-la-fortuna',
    title: 'La Rueda de la Fortuna en el tarot: significado | Codex Tarot',
    description:
      'La Rueda de la Fortuna del Tarot de Marsella tiene una manivela y nadie que la gire. Qué muestra y qué dice sobre el amor, el trabajo y un sí o no.',
    h1: 'La Rueda de la Fortuna, y su manivela',
    alt: 'La Rueda de la Fortuna, carta diez del Tarot de Marsella: una criatura baja por la rueda, otra sube y otra, coronada, está arriba con una espada, sobre el agua',
    line: 'Lo que da vueltas, y lo que sujetas.',
    answer:
      'Algo está girando, hacia arriba o hacia abajo, y te pilla más en medio de lo que querrías. La Rueda habla de ciclos y de cambios de suerte, y del lugar desde el que se pueden mirar sin marearse.',
    looks: [
      {
        look: 'Hay una manivela, y nadie la está girando.',
        say: 'Sale por la derecha, a buena altura para una mano. La carta no dice de quién. Quizá sea la suerte. Quizá sea una costumbre que pusiste en marcha tú, hace mucho tiempo.',
      },
      {
        look: 'Quien está arriba tiene corona y espada.',
        say: 'Su asiento es una tabla puesta en el punto más alto. Desde ahí parece que va a durar siempre. Quien ocupa ese sitio debe de saber que no, porque no guarda la espada.',
      },
      {
        look: 'Hay quien baja mientras otra criatura sube.',
        say: 'La que va hacia abajo nos mira, de cabeza y bastante tranquila. La que sube solo mira a lo alto. ¿Cuál de las dos has sido últimamente?',
      },
      {
        look: 'Todo el aparato se apoya en agua que se mueve.',
        say: 'Vigas pesadas, un buen armazón, y debajo solo olas. Se puede construir bien y no controlar aquello sobre lo que flota. No es motivo para dejar de construir.',
      },
    ],
    light:
      'Sentido del momento. Aprovechas la buena racha sin creer que te la has ganado para siempre, y pasas la mala sabiendo que tiene otro lado.',
    shadow:
      'La misma bronca, el mismo tipo de persona, el mismo lunes. Echarle a la suerte la culpa de una costumbre. O agarrarte tan fuerte arriba que no disfrutas de las vistas.',
    asked: [
      {
        q: 'La Rueda de la Fortuna en el amor',
        a: 'Puede que este momento te suene, porque ya has estado aquí. Cambian las personas y se repite la escena. Busca la frase que siempre dices en ella y prueba con otra. Si solo están cambiando las cosas, deja que giren antes de juzgarlas.',
      },
      {
        q: 'La Rueda de la Fortuna en el trabajo',
        a: 'Los mercados, las temporadas y los jefes dan vueltas. Ahorra algo cuando estés arriba y haz llamadas cuando estés abajo. Si el mismo problema vuelve cada seis meses, busca la manivela.',
      },
      {
        q: 'La Rueda de la Fortuna para un sí o no',
        a: '«Todavía está girando». La respuesta de hoy puede no ser la del mes que viene. Pregúntate qué parte depende de ti, y haz tu pregunta sobre esa parte.',
      },
    ],
    beside: [
      'La carta anterior de la baraja. Un anciano ha visto girar muchas ruedas, y levanta un farol. ¿Qué dice tu experiencia sobre esta?',
      'La carta siguiente de la baraja. Después de tres animales en una rueda, una mujer toma a uno por la boca, con suavidad. ¿Qué podrías tomar tú en las manos?',
      'Dos círculos. En uno se sube o se cae, y en el centro del otro alguien baila. ¿Cómo llegarías hasta el centro?',
    ],
    history: [
      'La rueda es mucho más antigua que las cartas. En la Edad Media se pintaba en libros e iglesias, con cuatro personas alrededor que dicen en latín: reinaré, reino, he reinado, no tengo reino. Las primeras cartas de tarot, hechas en Milán hacia 1450, todavía llevan figuras humanas.',
      'A partir de 1500, más o menos, las personas se volvieron animales, y eso dice algo de la ambición. En la versión de Pamela Colman Smith, de 1909, la rueda flota entre nubes, con cuatro criaturas aladas que leen en las esquinas. La manivela ha desaparecido.',
    ],
    question: '¿Qué vuelve una y otra vez, y dónde está tu mano?',
    act: 'Piensa en la última vez que pasó, y apunta qué hiciste.',
  },
  strength: {
    path: '/es/cartas/la-fuerza',
    title: 'La Fuerza en el tarot: significado y mano tranquila | Codex Tarot',
    description:
      'La Fuerza del Tarot de Marsella es una mujer con las manos en la boca de un león. Qué muestra el dibujo y qué dice sobre el amor, el trabajo y un sí o no.',
    h1: 'La Fuerza, con las manos en el león',
    alt: 'La Fuerza, carta once del Tarot de Marsella: una mujer con sombrero ancho sujeta con calma la boca de un león que se apoya en ella',
    line: 'Un león, y una mano muy tranquila.',
    answer:
      'Aquí hay algo poderoso, y no hace falta vencerlo. La Fuerza habla de cómo tratas tu propia energía: la rabia, el deseo, el valor, el hambre. Puedes sostenerla sin aplastarla y sin soltarla.',
    looks: [
      {
        look: 'Tiene los dedos dentro de la boca del león.',
        say: 'No se sabe si la abre o la cierra. Puede que lo ayude a rugir, o que le pida que espere. Las dos son formas de ser fuerte, según el día.',
      },
      {
        look: 'No mira lo que hacen sus manos.',
        say: 'Tiene la cabeza vuelta hacia otro lado, tan a gusto. Eso solo se puede hacer con algo que conoces bien. ¿A cuál de tus leones podrías tocar sin mirarlo?',
      },
      {
        look: 'El león se apoya en su falda.',
        say: 'Es grande, y se queda. Nada lo ata a ella. Quizá sea lo más parecido a la confianza que hay en toda la baraja, y seguro que no se hizo en una tarde.',
      },
      {
        look: 'Debajo de la falda asoma un pie descalzo.',
        say: 'Tanta tela elegante, y los dedos en la tierra. Antes de tratar con algo que tiene dientes, nota dónde estás pisando.',
      },
    ],
    light:
      'Valor con manos suaves. Puedes enfadarte sin romper nada y tener miedo sin salir corriendo. Lo que sientes se convierte en algo que te sirve.',
    shadow:
      'Forzarte y llamarlo disciplina. Tragarte un rugido hasta que se vuelve dolor de cabeza. O pinchar al león porque echas de menos el ruido.',
    asked: [
      {
        q: 'La Fuerza en el amor',
        a: 'El deseo, los celos y el genio están todos en la habitación, y eso no es un problema en sí. Di lo que quiere el león antes de que lo diga él. Con el león de otra persona, ve despacio, y no te quedes con un animal que muerde.',
      },
      {
        q: 'La Fuerza en el trabajo',
        a: 'Tienes más energía para esto de la que reconoces. Dale una tarea en vez de cinco. En una reunión tensa, quien habla más bajo suele ser quien sujeta al león.',
      },
      {
        q: 'La Fuerza para un sí o no',
        a: '«Sí, sin forzarlo». Si solo funciona cuando empujas con todo tu peso, espera. Si se siente vivo y da un poco de miedo, seguramente estás cerca.',
      },
    ],
    beside: [
      'Casi el mismo sombrero, diez números después. Él juega con objetos pequeños, y ella tiene algo vivo entre las manos. ¿Qué se ha vuelto serio desde que empezaste?',
      'La suerte gira sola, y ella toma lo que tiene delante. Juntas separan lo que te pasa de lo que haces con ello.',
      'La carta siguiente de la baraja. Primero unas manos que sujetan un león, y después unas manos que nadie ve. ¿Esto necesita tu esfuerzo, o una pausa?',
    ],
    history: [
      'En la Italia del siglo XV, la virtud de la fortaleza tenía dos imágenes: una mujer con una columna rota, y alguien con un león. Una carta pintada para el duque de Milán hacia 1440 ya muestra a una mujer que le abre la boca a un león. Esa es la que viajó a Francia y se quedó.',
      'En Marsella es el número once. Los ocultistas ingleses cambiaron su número por el de La Justicia, así que en la baraja de 1909 que dibujó Pamela Colman Smith es el ocho, con una cadena de flores y un ocho tumbado sobre la cabeza. El ala de este sombrero tiene una curva parecida.',
    ],
    question: '¿Qué diría tu rabia si la dejaras hablar bajito?',
    act: 'Pon los dos pies en el suelo y suelta el aire antes de contestar.',
  },
  the_hanged_man: {
    path: '/es/cartas/el-colgado',
    title: 'El Colgado en el tarot: significado de la pausa | Codex Tarot',
    description:
      'El Colgado del Tarot de Marsella habla de una pausa y de mirar al revés. Qué muestra el dibujo y qué dice sobre el amor, el trabajo y un sí o no.',
    h1: 'El Colgado, y su cara de calma',
    alt: 'El Colgado, carta doce del Tarot de Marsella: un joven cuelga de un pie entre dos árboles, con las manos a la espalda y la cara tranquila',
    line: 'Una pausa, y otra forma de mirar.',
    answer:
      'Ahora mismo no puedes hacer avanzar esto, y quizá haya algo que ver desde aquí. El Colgado habla de una pausa, elegida o no, y de mirar la misma vida desde el otro lado.',
    looks: [
      {
        look: 'Tiene la cara tranquila y los ojos abiertos.',
        say: 'Podría estar sufriendo, y no lo parece. Más bien está pensando. Dale la vuelta a la carta un momento, y casi parece alguien que espera a una amistad.',
      },
      {
        look: 'Solo tiene atado uno de los dos pies.',
        say: 'La otra pierna está libre, y la ha doblado detrás de la primera como si bailara. Incluso cuando te quedas sin salida, hay una parte de ti que no lo está. ¿Qué podría hacer esa parte?',
      },
      {
        look: 'No se ve qué hacen sus manos.',
        say: 'Las tiene a la espalda. Puede que estén atadas, o que las haya puesto ahí él mismo. Es una buena pregunta para cualquier pausa: ¿algo te impide actuar, o eliges no hacerlo?',
      },
      {
        look: 'Las ramas están cortadas, y los cortes son rojos.',
        say: 'Los dos árboles han perdido todos los brazos, y la madera todavía parece viva. Para hacer este hueco se renunció a algo. Vale la pena recordar a qué.',
      },
    ],
    light:
      'Un descanso que cambia tu forma de ver. Dejas de empujar, escuchas, dejas pasar a otras personas, y la respuesta aparece cuando no vas detrás de ella.',
    shadow:
      'Esperar como forma de vida. Un sufrimiento que enseñas a todo el mundo sin decir nada. O renunciar a cosas que nadie te pidió, y después pasar la factura.',
    asked: [
      {
        q: 'El Colgado en el amor',
        a: 'No pasa nada, y parece una respuesta. Puede que solo sea una pausa. Pregúntate qué ves ahora que no podías ver mientras ibas detrás. Si llevas mucho tiempo colgando por alguien, mira hacia arriba: es un solo nudo.',
      },
      {
        q: 'El Colgado en el trabajo',
        a: 'Una respuesta no llega, un proyecto está parado. Usa el tiempo para mirarlo desde el lado del cliente, o desde el contrario. No ofrezcas otro sacrificio solo para sentir que haces algo.',
      },
      {
        q: 'El Colgado para un sí o no',
        a: '«Ahora no». No es un rechazo. La propia pregunta puede verse distinta dentro de una semana, así que dale la vuelta y mira si todavía quieres hacerla.',
      },
    ],
    beside: [
      'Ella sujeta, y él se deja colgar. Son dos clases de valor. ¿Cuál te cuesta más en este momento?',
      'La carta siguiente de la baraja. Después de la pausa se despeja el campo. ¿Qué ha madurado mientras esperabas?',
      'Dale la vuelta a una de las dos y compara las piernas. Es casi la misma postura: atado por un pie, o bailando sobre uno. ¿Cuánto hay de aquí hasta allí?',
    ],
    history: [
      'En la Italia del siglo XV esta carta se llamaba el Traidor. Las ciudades mandaban pintar en los muros a los hombres que las habían traicionado, colgados de un pie, para que los viera todo el mundo. Algunas de las primeras cartas le ponen bolsas de dinero en las manos, quizá por Judas.',
      'La carta francesa retiró la acusación y lo llamó Le Pendu, el Colgado, sin más. Pamela Colman Smith le puso una aureola en 1909. En Marsella no tiene aureola ni delito, solo una buena chaqueta con todos los botones abrochados.',
    ],
    question: '¿Qué ves desde aquí que antes se te escapaba?',
    act: 'Deja una cosa sin contestar hasta mañana, a propósito.',
  },
  death: {
    path: '/es/cartas/la-muerte',
    title: 'La Muerte en el tarot: el arcano sin nombre | Codex Tarot',
    description:
      'La Muerte, el arcano sin nombre del Tarot de Marsella, habla de un final que despeja el terreno. Qué muestra y qué dice sobre el amor, el trabajo y un sí o no.',
    h1: 'La Muerte, la carta sin nombre',
    alt: 'Carta trece del Tarot de Marsella, sin título: un esqueleto pasa la guadaña por una tierra negra llena de plantas',
    line: 'Un final, y el sitio que deja libre.',
    answer:
      'Algo ha llegado a su término, y ya se está despejando el terreno. La carta trece habla de un final que ya se ve, y del espacio que deja libre. No es el anuncio de que alguien vaya a morir.',
    looks: [
      {
        look: 'Un número, y ningún nombre.',
        say: 'Por tradición, las barajas de Marsella dejan esta carta sin título, y por eso también se la llama el Arcano sin Nombre. Antes de elegir una palabra para lo que termina, fíjate en que la carta tampoco la eligió.',
      },
      {
        look: 'La tierra es negra, y está llena de vida.',
        say: 'Entre las manos y los pies brotan plantas. El mismo campo guarda lo que se ha cortado y lo que empieza, así que busca las dos cosas en tu historia.',
      },
      {
        look: 'La hoja pasa muy cerca del suelo.',
        say: 'Es trabajo de campo, surco a surco. Piensa en una limpieza constante más que en un gran golpe: una costumbre, una promesa o un papel que ya no alimenta a nadie.',
      },
      {
        look: 'Hay una cabeza con corona, y tiene los ojos abiertos.',
        say: 'A la guadaña la corona le dio igual. El rango, el orgullo, la versión de ti que todo el mundo admiraba: aquí cuentan lo mismo que cualquier otra cosa que ha dejado de crecer.',
      },
    ],
    light:
      'Un final que hace sitio. Dejas de regar algo que murió hace tiempo, y la fuerza vuelve a ti. Aquí cabe el alivio, incluso al lado de la pena.',
    shadow:
      'Cortar por cortar. O mantener algo con vida porque nadie quiere ser quien diga que se acabó. La rabia también sabe sujetar una guadaña.',
    asked: [
      {
        q: 'La Muerte en el amor',
        a: 'Se termina una parte de tu forma de querer. Puede ser toda una relación, o solo la manera en que la habéis llevado hasta ahora. Pregúntate cuál de las dos, porque cada una pide una conversación distinta. Si ya terminó, mira qué deja libre ese final.',
      },
      {
        q: 'La Muerte en el trabajo',
        a: 'Un puesto, un proyecto o una ambición ha dado lo que tenía que dar. Fíjate en lo que sigues haciendo por costumbre. A esta carta le va mejor un buen relevo que un portazo.',
      },
      {
        q: 'La Muerte para un sí o no',
        a: '«Tal como está, no». Antes hay algo que despejar. Pregúntate qué es, y la carta te servirá mucho más que un sí o un no.',
      },
    ],
    beside: [
      'Mira cómo andan: la misma inclinación, el mismo paso hacia la derecha. Una lleva un hatillo y la otra una guadaña. ¿Qué podrías soltar para andar con menos peso?',
      'La carta siguiente de la baraja. Después de despejar, alguien vierte agua con mucha paciencia. Juntas te piden que dejes el hueco vacío durante un tiempo.',
      'Una despeja el campo surco a surco, y la otra se abre de golpe. Juntas separan lo que se rompió solo de lo que aún tienes que terminar a mano.',
    ],
    history: [
      'El esqueleto que camina con su guadaña pasó a ser el dibujo de Marsella a mediados del siglo XVII. Omitir el nombre es una tradición de estas barajas, y nadie dejó una nota para explicarlo. Desconfía de quien esté muy seguro del motivo.',
      'En la conocida baraja que Pamela Colman Smith dibujó en 1909, la Muerte es un caballero con armadura sobre un caballo blanco. En la carta de Marsella no hay caballo ni jinete. Hay una figura que trabaja en un campo.',
    ],
    question: '¿Qué sigues regando que dejó de crecer hace tiempo?',
    act: 'Ponle nombre en un papel. Hoy no hace falta cortar nada.',
  },
  temperance: {
    path: '/es/cartas/la-templanza',
    title: 'La Templanza en el tarot: significado y mezcla | Codex Tarot',
    description:
      'Templanza, en el Tarot de Marsella, es un ángel que pasa agua de una jarra a otra. Qué muestra el dibujo y qué dice sobre el amor, el trabajo y un sí o no.',
    h1: 'Templanza, y el agua que corre de lado',
    alt: 'Templanza, carta catorce del Tarot de Marsella: una mujer con alas y una flor roja en la frente vierte agua de una jarra a otra',
    line: 'Dos cosas que se mezclan muy despacio.',
    answer:
      'Ve con suavidad y deja que las dos cosas se encuentren. Templanza habla de mezclar, de curar y de encontrar la medida: un poco de esto, un poco de aquello, probando a menudo, hasta dar con algo con lo que puedas vivir.',
    looks: [
      {
        look: 'El agua pasa casi de lado entre las jarras.',
        say: 'El agua de verdad no haría eso. En sus manos sí, y no se derrama ni una gota. Hay cosas que sobre el papel parecen imposibles y funcionan bien cuando alguien las hace con paciencia.',
      },
      {
        look: 'Una flor roja le crece encima de la frente.',
        say: 'Tiene cinco pétalos redondos y está donde estaría un pensamiento. No solo tiene cuidado. Algo florece en su cabeza mientras las manos hacen el trabajo lento.',
      },
      {
        look: 'Su vestido es mitad azul y mitad rojo.',
        say: 'Los dos colores se juntan en el centro, y no ha ganado ninguno. Si intentas ser solo una de dos cosas, mira lo bien que le sientan las dos.',
      },
      {
        look: 'Tiene alas, y pisa la tierra.',
        say: 'Las lleva plegadas, como si acabara de entrar. La ayuda, en tu vida, quizá tenga un aspecto así de normal: alguien que llega, se queda y sirve agua.',
      },
    ],
    light:
      'Cariño en pequeñas dosis. Das con el tono que permite que la gente se hable, te recuperas a tu ritmo y sabes cuándo es suficiente.',
    shadow:
      'Todo tibio. Quitarle hierro a una discusión que hacía falta. O pasar la misma agua de un lado a otro durante meses y llamarlo avanzar.',
    asked: [
      {
        q: 'Templanza en el amor',
        a: 'Dos personas aprenden aquí la temperatura de la otra. Es lento, y va bien. Después de una herida, los gestos pequeños hacen más que un gran discurso. Vigila solo que no sea siempre la misma jarra la que vierte.',
      },
      {
        q: 'Templanza en el trabajo',
        a: 'Sienta a la misma mesa a los dos departamentos, o a tus dos profesiones. A la carta le gustan las pruebas, los ajustes y las horas constantes. No tienes que elegir este mes, así que mezcla un poco y prueba.',
      },
      {
        q: 'Templanza para un sí o no',
        a: '«Sí, poco a poco». Da la décima parte del paso y mira cómo te sienta. Si te sienta bien, da la siguiente.',
      },
    ],
    beside: [
      'La carta anterior de la baraja. Primero se despeja, y después llega el agua. ¿Le has dado tiempo a la tierra para beber?',
      'Las dos tienen dos jarras. Una mantiene el agua entre ellas, y la otra la entrega toda. ¿Necesitas recuperarte, o dar a manos llenas?',
      'Una mide con balanza y espada, y la otra, con las muñecas. Juntas preguntan si esto necesita una sentencia o una conversación.',
    ],
    history: [
      'La templanza fue una virtud mucho antes de ser una carta, y el dibujo se entendía sin explicación. El vino solía beberse mezclado con agua, y una persona sensata sabía cuánta. En las primeras cartas italianas es una mujer con dos jarras y sin alas. Las alas llegaron después, camino de Marsella.',
      'En la baraja de 1909 que dibujó Pamela Colman Smith, el ángel tiene un pie en tierra y otro en un estanque, con un camino que lleva a una luz intensa. El ángel de Marsella no ofrece ningún camino. Está a lo que tiene entre manos.',
    ],
    question: '¿Qué dos partes de ti podrían beber del mismo vaso?',
    act: 'Haz hoy una cosa a la mitad de tu velocidad normal.',
  },
  the_devil: {
    path: '/es/cartas/el-diablo',
    title: 'El Diablo en el tarot: significado de lo que te ata | Codex Tarot',
    description:
      'El Diablo del Tarot de Marsella habla de deseo, apego y cuerdas flojas. Qué muestra el dibujo y qué dice sobre el amor, el trabajo y un sí o no.',
    h1: 'El Diablo, y la cuerda muy floja',
    alt: 'El Diablo, carta quince del Tarot de Marsella: una figura alada con una antorcha saca la lengua sobre dos figuras pequeñas con cuernos, atadas por una cuerda floja',
    line: 'Lo que quieres, y lo que te ata.',
    answer:
      'Algo te ha atrapado, y una parte de ti lo disfruta. El Diablo habla de deseo, de apego y de los tratos que hacemos con nosotros mismos. Es una carta con mucha energía, y no anuncia que se acerque ningún mal.',
    looks: [
      {
        look: 'Le saca la lengua a cualquiera que lo mire.',
        say: 'Cuesta mantener la solemnidad delante de esa cara. A la vergüenza le gusta un público serio. Eso que casi no te atreves a mirar puede perder tamaño si te permites una risa.',
      },
      {
        look: 'Las cuerdas del cuello están bastante flojas.',
        say: 'Cualquiera de los dos podría quitársela. Tienen las manos a la espalda, y nadie sujeta el otro extremo. Así que lo interesante no es quién los ató, sino qué ganan quedándose.',
      },
      {
        look: 'Con una mano sostiene en alto una antorcha.',
        say: 'Aquí abajo está oscuro, y esa es la única luz. El deseo te enseña cosas de ti que la buena conducta no te enseñará nunca. Puedes mirarlas sin obedecer.',
      },
      {
        look: 'Las dos cuerdas pasan por la misma anilla.',
        say: 'Están atados al mismo sitio y, por tanto, el uno al otro. Hay vínculos hechos de lo que dos personas no le cuentan a nadie más. ¿Quién comparte tu anilla?',
      },
    ],
    light:
      'Apetito sincero. Admites lo que quieres, dinero, piel, reconocimiento, y deja de mandar en ti desde detrás de la cortina. Aquí vive mucha fuerza creativa.',
    shadow:
      'Una vez más, y luego nunca más. Un vínculo que se alimenta de celos, o un trato que cada mes sale un poco más caro. Fingir que no tienes elección, porque tenerla daría trabajo.',
    asked: [
      {
        q: 'El Diablo en el amor',
        a: 'La atracción es fuerte, y puede ser maravillosa. Pregúntate qué pasa si se apaga una semana: ¿echas de menos a la persona, o solo el tirón? Si te da miedo irte o decir que no, háblalo con alguien de confianza que esté fuera de la cuerda.',
      },
      {
        q: 'El Diablo en el trabajo',
        a: 'Buen dinero, un gran nombre, una jefa brillante que llama a las once de la noche. Algo te retiene ahí. Calcula su precio en horas de sueño. La carta también es buena para la ambición, siempre que digas en voz alta que la tienes.',
      },
      {
        q: 'El Diablo para un sí o no',
        a: '«Quieres que sea que sí». Es una información útil, y todavía no es una respuesta. Pregúntate qué tendrías que ocultar si dijeras que sí, y a quién.',
      },
    ],
    beside: [
      'Otra vez tres figuras, con alguien por encima. En una carta hay una flecha, y en la otra, una cuerda. ¿Esto es amor, o algo que se le parece mucho?',
      'Dos parejas, y todos llevan algo al cuello. En El Sol se tocan. En El Diablo solo están atados. ¿Qué te llevaría de aquí hasta allí?',
      'La carta anterior de la baraja. Una mide cada gota, y el otro enciende una antorcha. ¿Cuánto de esto es suficiente para ti?',
    ],
    history: [
      'No se conserva ningún Diablo pintado a mano del siglo XV. A la más completa de aquellas barajas le faltan el Diablo y la Torre. Los primeros que podemos ver son impresos, y parecen más traviesos que temibles. En Marsella, los cuernos parecen formar parte de un gorro.',
      'En la baraja de Pamela Colman Smith, de 1909, las dos figuras pasaron a ser un hombre y una mujer encadenados, como Adán y Eva después de que todo saliera mal. Sus cadenas también están flojas. Es el detalle en el que las dos barajas están claramente de acuerdo.',
    ],
    question: '¿Qué ganas con eso de lo que tanto te quejas?',
    act: 'Dítelo una vez con claridad, sin sermón después.',
  },
  the_tower: {
    path: '/es/cartas/la-torre',
    title: 'La Torre en el tarot: significado de lo que se abre | Codex Tarot',
    description:
      'La Torre en el Tarot de Marsella habla de algo cerrado que se abre de pronto. Qué muestra el dibujo y qué dice sobre el amor, el trabajo y un sí o no.',
    h1: 'La Torre, cuando salta la tapa',
    alt: 'La Torre, carta dieciséis del Tarot de Marsella: la parte alta de una torre se abre bajo un penacho de colores mientras dos personas llegan al suelo',
    line: 'Algo cerrado que se abre de golpe.',
    answer:
      'Algo que estaba cerrado se ha abierto de repente. La Torre habla del momento en que una estructura ya no puede mantener su forma: un plan, un silencio, una imagen de ti. Es una sacudida, y deja entrar el aire.',
    looks: [
      {
        look: 'La parte de arriba se suelta de una pieza.',
        say: 'Se inclina como una tapa, con almenas y todo. Debajo, los muros siguen enteros hasta el último ladrillo. Lo que se abre aquí es la parte que lo mantenía todo encerrado.',
      },
      {
        look: 'Un gran penacho toca lo alto de la torre.',
        say: 'Puedes verlo caer del cielo, o salir de golpe desde dentro. Cuando algo se rompe en tu vida, vale la pena hacerse la misma pregunta: ¿vino de fuera, o llevaba tiempo acumulándose dentro?',
      },
      {
        look: 'El aire está lleno de bolas de colores.',
        say: 'Flotan como confeti, en un cielo limpio. Junto a la sacudida, busca lo que ha quedado suelto: tiempo, palabras, una energía que habías olvidado.',
      },
      {
        look: 'Sus manos llegan al suelo antes que él.',
        say: 'Baja de cabeza, y la tierra está ahí mismo, con plantas alrededor. Quizá la caída sea más corta de lo que parecía. Fíjate en lo que ya estás tocando.',
      },
    ],
    light:
      'Alivio. Alguien dice la verdad, se acaba el fingir y descubres que puedes vivir sin la tapa. Después queda menos que defender.',
    shadow:
      'Una sacudida a la que vuelves una y otra vez. Una bronca que empiezas solo para sentir que algo se mueve. O las ganas de levantar los mismos muros a la mañana siguiente.',
    asked: [
      {
        q: 'La Torre en el amor',
        a: 'Algo entre vosotros ha salido a la luz. Puede ser una discusión, y también una confesión, o una risa después de meses de buenos modales. Mira qué estaba sellado antes. Si no tienes pareja, quizá los muros sean los que levantaste después de la última vez.',
      },
      {
        q: 'La Torre en el trabajo',
        a: 'Se mueve una estructura: un equipo, un plan, la historia que cuentas sobre tu carrera. Pregúntate qué la sostenía y qué conservarías si la construyeras de nuevo. Pon primero a salvo lo práctico.',
      },
      {
        q: 'La Torre para un sí o no',
        a: '«Así como está planeado, no». Algo se quedó fuera del plan, y quiere entrar. Pregúntate qué es, y vuelve a hacer tu pregunta.',
      },
    ],
    beside: [
      'Una despeja el campo surco a surco, y la otra se abre de golpe. Juntas separan lo que tienes que terminar a mano de lo que se rompió solo.',
      'La carta siguiente de la baraja. Después de los muros, una mujer se arrodilla a cielo abierto, sin nada que la oculte. ¿Qué podría quedarse abierto sin más?',
      'Las dos cartas dejan un refugio, a velocidades muy distintas. Juntas preguntan qué te habrías llevado si hubieras salido despacio, con un farol.',
    ],
    history: [
      'El nombre que lleva la carta es La Maison Dieu, la Casa de Dios. En francés antiguo era también un hospicio, un lugar que acogía a peregrinos y a pobres. Antes de llamarse así, los jugadores la llamaban el Fuego, el Rayo o la Casa del Diablo.',
      'En la conocida baraja que Pamela Colman Smith dibujó en 1909, dos personas se precipitan por un cielo negro desde una torre en llamas. En Marsella el paisaje es luminoso, y las dos tienen el suelo al alcance de la mano.',
    ],
    question: '¿Qué has mantenido cerrado que estaría mejor abierto?',
    act: 'Di una frase en voz alta, aunque no haya nadie más en la habitación.',
  },
  the_star: {
    path: '/es/cartas/la-estrella',
    title: 'La Estrella en el tarot: significado y esperanza | Codex Tarot',
    description:
      'La Estrella del Tarot de Marsella se arrodilla a cielo abierto y vierte agua. Qué muestra y qué dice sobre el amor, el trabajo, la esperanza y un sí o no.',
    h1: 'La Estrella, sin nada que esconder ya',
    alt: 'La Estrella, carta diecisiete del Tarot de Marsella: una mujer desnuda, arrodillada junto a un río, vierte agua de dos jarras bajo ocho estrellas',
    line: 'Esperanza, y agua dada sin contarla.',
    answer:
      'Aquí puedes bajar la guardia. La Estrella habla de esperanza, de apertura y de dar lo que tienes: una temporada tranquila después de algo difícil, en la que vuelves a encontrar tu sitio y dejas de fingir.',
    looks: [
      {
        look: 'Vacía las dos jarras y no se guarda nada.',
        say: 'Un chorro cae en el río, que ya tiene agua de sobra. No parece importarle. Hay regalos que no pretenden ser eficientes. Sirven para descubrir que tienes suficiente.',
      },
      {
        look: 'No lleva nada puesto, y nadie la mira.',
        say: 'En este dibujo no hay vergüenza, ni tampoco exhibición. Está ocupada, sin más. Piensa en un lugar donde podrían verte tal como eres, y en cómo se te quedarían allí los hombros.',
      },
      {
        look: 'Tiene una rodilla en tierra, al borde del agua.',
        say: 'Ha elegido este sitio y se ha hecho pequeña. Puedes llamarlo descanso, o respeto. Después de mucho tiempo aguantando de pie, arrodillarse en un buen lugar alivia.',
      },
      {
        look: 'Un pájaro negro ha encontrado un árbol.',
        say: 'Es lo único oscuro del dibujo, y está a punto de cantar, o de irse. Hasta la noche más clara trae algo que no tenías previsto. Puedes dejarlo ahí.',
      },
    ],
    light:
      'Confianza que no pide pruebas antes. Das tu tiempo o tu talento porque lo tienes, y duermes bien. A tu lado, la gente se calma.',
    shadow:
      'Verter hasta quedarte sin nada, y llamarlo amor. Pedirle un deseo a una estrella en vez de hacer la llamada. Enseñárselo todo a quien no se lo ha ganado.',
    asked: [
      {
        q: 'La Estrella en el amor',
        a: 'Aquí puedes ser simple sin peligro. Di lo que sientes antes de haberlo hecho ingenioso. Después de una ruptura o de un mal año, la carta habla de una ternura que vuelve. Elige a alguien que note que estás dando.',
      },
      {
        q: 'La Estrella en el trabajo',
        a: 'Comparte lo que sabes, sin guardártelo. Te va bien ahora un trabajo útil para otras personas, y también un sitio cerca del agua, de un jardín o de una ventana. Eso sí, apunta tu precio, porque se te podría olvidar decirlo.',
      },
      {
        q: 'La Estrella para un sí o no',
        a: '«Sí, con la mano abierta». Hazlo porque quieres darlo. Si solo lo harías para recibir algo a cambio, piensa primero en eso.',
      },
    ],
    beside: [
      'La carta anterior de la baraja. Primero muros, y después un cielo sin ninguno. ¿Qué es lo que no hace falta que reconstruyas?',
      'Cuatro jarras entre las dos. Templanza conserva el agua, y La Estrella la suelta. ¿Cuál de las dos has sido para la gente que te rodea?',
      'La carta siguiente de la baraja. El mismo cielo y otra sensación: aquí alguien confía en él, y allí dos perros le aúllan. ¿Qué ha cambiado, la noche o tú?',
    ],
    history: [
      'Las primeras Estrellas no tienen a ninguna mujer arrodillada. En las cartas italianas del siglo XV alguien estira el brazo para alcanzar una estrella con la mano, o unos astrónomos la señalan. En un pliego de cartas sin cortar, de alrededor de 1500, está la primera figura que conocemos que se arrodilla y vierte agua de dos jarras.',
      'Es una de las pocas cartas que casi no cambiaron de camino a la baraja inglesa de 1909. Pamela Colman Smith conservó a la mujer, las dos jarras, las ocho estrellas y el pájaro en el árbol.',
    ],
    question: '¿Dónde pueden verte sin que tengas que dar explicaciones?',
    act: 'Regala hoy algo pequeño, y no se lo cuentes a nadie.',
  },
  the_moon: {
    path: '/es/cartas/la-luna',
    title: 'La Luna en el tarot: significado, miedos e intuición | Codex Tarot',
    description:
      'La Luna del Tarot de Marsella habla de dudas, sueños y lo que se ve a medias. Qué muestra el dibujo y qué dice sobre el amor, el trabajo y un sí o no.',
    h1: 'La Luna, y todo lo que enseña a medias',
    alt: 'La Luna, carta dieciocho del Tarot de Marsella: dos perros aúllan bajo una luna de perfil mientras un cangrejo descansa en el agua de un estanque',
    line: 'Lo que ves a medias de noche.',
    answer:
      'Notas algo y todavía no lo ves con claridad. La Luna habla de intuición, de dudas, de sueños y de miedos antiguos. Lo que percibes puede ser real. Con esta luz, cuesta calcular su tamaño.',
    looks: [
      {
        look: 'Algo con pinzas está quieto en el estanque.',
        say: 'Está justo en el centro, y los perros no se han enterado. Lo que te preocupa en la superficie quizá no sea lo que se mueve debajo. Esto es antiguo, y no tiene ninguna prisa.',
      },
      {
        look: 'Todo el ruido lo hacen los dos perros.',
        say: 'Puede que sean amigos, o que estén a punto de pelearse. Aúllan porque la luz es extraña. Escucha igual tu propia alarma: es sincera, y no explica nada.',
      },
      {
        look: 'La luna vuelve la cara hacia un lado.',
        say: 'Está despierta, y no mira a nadie de abajo. Puede que estés leyendo mucho en un silencio que no tiene nada que ver contigo.',
      },
      {
        look: 'Hay dos torres, y no se ve a nadie.',
        say: 'Marcan un paso, y no te dicen qué hay detrás. Alguien ha construido aquí antes que tú. No eres la primera persona que cruza esto de noche.',
      },
    ],
    light:
      'Buen oído para lo que no se dice. Notas los ambientes, recuerdas los sueños, te permites no saber durante un tiempo. De aquí salen muchas buenas canciones.',
    shadow:
      'Escribir una novela entera a partir de un mensaje sin respuesta. Volver a un miedo antiguo porque lo conoces. Dejar que los demás adivinen qué te pasa, noche tras noche.',
    asked: [
      {
        q: 'La Luna en el amor',
        a: 'Estás rellenando huecos. Parte de lo que sientes viene de esta persona, y parte, de la anterior o de casa. Haz una pregunta sencilla a la luz del día, y cree la respuesta mientras no tengas un motivo para no hacerlo.',
      },
      {
        q: 'La Luna en el trabajo',
        a: 'Falta información, y todo el mundo lo nota. No firmes esta noche. Pide las cifras por escrito. Si tu trabajo es creativo, quédate un poco más, porque aquí viven las ideas raras y buenas.',
      },
      {
        q: 'La Luna para un sí o no',
        a: '«Todavía no ves lo suficiente». Espera a que cambie la luz, o ve a buscar un farol. Pregúntate qué diría el miedo si tuviera que ser breve.',
      },
    ],
    beside: [
      'La carta anterior de la baraja. La misma noche, primero con confianza y después con dudas. ¿Qué sabías hace un tiempo que has dejado de creer?',
      'La carta siguiente de la baraja. La noche, y después la mañana. ¿Qué crees que parecerá más pequeño cuando salga el sol?',
      'Muchas sombras, y un farol pequeño. Él tampoco puede iluminar todo el paisaje, así que elige. ¿Hacia dónde lo apuntarías primero?',
    ],
    history: [
      'Los pintores del siglo XV tenían otras ideas para esta carta. Unos mostraban a astrónomos con sus instrumentos, y en la baraja milanesa más famosa hay una mujer con la luna creciente en la mano, probablemente la diosa Diana. Los perros, las torres y el cangrejo llegaron con las cartas francesas.',
      'Nadie tiene una explicación convincente para las gotas de colores. En la versión de Pamela Colman Smith, de 1909, un sendero va del estanque a las montañas, entre las dos torres. En Marsella tienes que encontrar tú el camino.',
    ],
    question: '¿De qué tienes certeza aquí, y qué has imaginado?',
    act: 'Haz dos listas cortas, y vuelve a mirarlas después de desayunar.',
  },
  the_sun: {
    path: '/es/cartas/el-sol',
    title: 'El Sol en el tarot: significado, calor y compañía | Codex Tarot',
    description:
      'El Sol del Tarot de Marsella brilla sobre dos personas que se buscan con las manos. Qué muestra y qué dice sobre el amor, el trabajo y un sí o no.',
    h1: 'El Sol, y las dos personas que lo comparten',
    alt: 'El Sol, carta diecinueve del Tarot de Marsella: bajo un gran sol con cara, dos figuras jóvenes se tocan delante de un muro bajo',
    line: 'Calor, y alguien con quien compartirlo.',
    answer:
      'Aquí las cosas se ven más claras, y no tienes que estar a solas con ellas. El Sol habla de calor, de confianza y de hacer algo en compañía: que alguien te vea a plena luz del día, y descubrir que sienta bien.',
    looks: [
      {
        look: 'Cada figura tiene una mano sobre la otra.',
        say: 'Una toca un pecho, y la otra, un cuello. Puede ser consuelo, ayuda o el principio de un juego. El apoyo no siempre se anuncia. A veces es solo una mano que se queda.',
      },
      {
        look: 'El sol mira de frente, a todo el mundo.',
        say: 'La Luna, antes, solo nos enseñaba el perfil. Esta cara no esconde nada, y no tiene favoritos. ¿Qué dirías hoy si supieras que te van a recibir así?',
      },
      {
        look: 'Detrás hay un muro, y es bajo.',
        say: 'Está terminado, y les llega a la cadera. Tienen un límite a la espalda y todo lo abierto delante. ¿Dónde levantó alguien un muro pequeño para que tú pudieras jugar?',
      },
      {
        look: 'Unos rayos son rectos y otros son ondulados.',
        say: 'Una clase de luz corta, y la otra se mueve como el calor sobre una carretera. La verdad se puede decir de las dos maneras. Quien tengas delante notará la diferencia.',
      },
    ],
    light:
      'Cariño a la vista. Ayudas y te dejas ayudar, dices lo bueno mientras la persona sigue en la habitación, y construyes con alguien más.',
    shadow:
      'Sonreír porque es lo que se espera. Un brillo que no deja sitio para el mal día de nadie. O esperar a que alguien grande y cálido te diga que lo has hecho bien.',
    asked: [
      {
        q: 'El Sol en el amor',
        a: 'Es una carta para quererse también como amigos. Fíjate en quién busca a quién, y disfrútalo. Si no tienes pareja, puede que el calor llegue antes de una amistad, de un hermano, de una vecina. Déjalo contar.',
      },
      {
        q: 'El Sol en el trabajo',
        a: 'Busca con quién hacerlo. Lo que pesa para una persona es bastante ligero para dos. Reparte el mérito pronto y en público, y dejad claro quién hace qué detrás del muro.',
      },
      {
        q: 'El Sol para un sí o no',
        a: '«Sí, y en compañía». La respuesta es cálida. Mejora si se lo cuentas a alguien y dejas que te ayude.',
      },
    ],
    beside: [
      'La carta anterior de la baraja. Después de una noche de aullidos, dos personas a la luz. ¿Qué te gustaría preguntar, ahora que ves una cara?',
      'El grupo se ha ido, y quedan dos. Allí el amor llevaba una flecha, y aquí tiene una mano. ¿Cuál de las dos te ayudaría más?',
      'La carta siguiente de la baraja. Primero dos personas se dan calor, y después algo las llama por su nombre. ¿Para qué te has ido preparando en buena compañía?',
    ],
    history: [
      'Pocas cartas han tenido tantos dibujos distintos como El Sol. En Milán lo lleva en las manos un niño que vuela. En una baraja pintada a mediados del siglo XV, una mujer hila debajo de él. Las dos figuras junto al muro se asentaron más tarde en las cartas de Marsella, y mucha gente ve en ellas a los gemelos Cástor y Pólux.',
      'Otro modelo antiguo lleva un niño a caballo, y ese fue el que eligió la baraja de 1909 de Pamela Colman Smith. Allí el niño cabalga solo. En Marsella siempre han sido dos.',
    ],
    question: '¿Al lado de quién te gustaría estar en todo esto?',
    act: 'Mándale a esa persona una frase cálida, sin explicar el motivo.',
  },
  judgement: {
    path: '/es/cartas/el-juicio',
    title: 'El Juicio en el tarot: significado de la llamada | Codex Tarot',
    description:
      'El Juicio del Tarot de Marsella habla de una llamada que ya has oído. Qué muestra el dibujo y qué dice sobre el amor, el trabajo y un sí o no.',
    h1: 'El Juicio, y el sonido de una trompeta',
    alt: 'El Juicio, carta veinte del Tarot de Marsella: un ángel toca la trompeta desde las nubes mientras abajo tres personas se levantan o rezan',
    line: 'Una llamada, y alguien que se levanta.',
    answer:
      'Algo te llama, y ya lo has oído. El Juicio habla de despertar: un deseo que no se calla, una verdad que por fin ha salido, un comienzo delante de testigos. A pesar del nombre, aquí no se condena a nadie.',
    looks: [
      {
        look: 'La figura del centro nos da la espalda.',
        say: 'No le vemos la cara, solo un cuerpo azul que se levanta. No podemos saber qué siente, y parece justo. Cuando cambias, los demás suelen ver primero tu espalda.',
      },
      {
        look: 'Dos personas la acompañan con las manos juntas.',
        say: 'Puede que recen, que den la bienvenida o que contengan la respiración. Cuesta menos levantarse cuando te hacen sitio. ¿Quién está junto a tu caja abierta?',
      },
      {
        look: 'La trompeta baja casi hasta sus cabezas.',
        say: 'No es un susurro. En la vida real las llamadas rara vez son tan claras, pero conoces la sensación: un tema que sale por tercera vez en una semana, o un anuncio de trabajo que te hace sentarte.',
      },
      {
        look: 'El ángel nos mira mientras toca.',
        say: 'Esos ojos tan abiertos no están puestos en los tres de abajo. La música puede ser para ellos, y la mirada es para ti. ¿Qué parte de esto has notado en el estómago?',
      },
    ],
    light:
      'Un sí que sale de muy hondo. Reconoces lo que te toca hacer ahora, se lo dices a quien le importa, y de pronto la caja de antes se queda pequeña.',
    shadow:
      'Esperar una trompeta más fuerte. Juzgar todo lo que has hecho hasta que no puedes levantarte. O anunciar un renacimiento cada primavera y volver a la cama.',
    asked: [
      {
        q: 'El Juicio en el amor',
        a: 'Algo quiere decirse delante de la otra persona: una decisión, una disculpa, el deseo de tener hijos, el deseo de volver a intentarlo. O es un amor antiguo que se despierta. Pregúntate si te llaman, o solo te recuerdan.',
      },
      {
        q: 'El Juicio en el trabajo',
        a: 'Quizá estés oyendo hablar de tu verdadero trabajo. Puede ser un momento público, un resultado o un deseo que tenías con diecinueve años. Da un paso que se vea, y deja que lo vea la gente que te rodea.',
      },
      {
        q: 'El Juicio para un sí o no',
        a: '«Sí, lo has oído». Si al preguntar se te incorporó el cuerpo entero, esa es tu respuesta. Si se quedó tumbado, pregúntate qué haría falta para levantarlo.',
      },
    ],
    beside: [
      'La carta anterior de la baraja. Dos personas junto a un muro pasan a ser tres alrededor de una tumba abierta. ¿Qué ha hecho posible el calor?',
      'Una carta deja cabezas y manos en la tierra, y en la otra la gente sale de ella. ¿Qué lleva ya bastante tiempo enterrado?',
      'La carta siguiente, y el último número de la baraja. Primero te levantas, y después bailas. ¿Cuál sería el primer paso una vez de pie?',
    ],
    history: [
      'En la Italia del siglo XV, quienes jugaban llamaban a esta carta el Ángel. Una de las versiones más antiguas lleva una banda con las palabras «Levantaos para el juicio» en latín, y cualquiera reconocía la escena: el último día, cuando los muertos saldrían de sus tumbas.',
      'El nombre cambió en Francia. La figura del centro lleva la coronilla afeitada de un monje o un cura, y quizá sea una pequeña broma sobre a quién más se juzga. En la baraja de Pamela Colman Smith, de 1909, familias enteras se alzan del agua con los brazos abiertos.',
    ],
    question: '¿Qué llamada has oído y sigues dejando para luego?',
    act: 'Levántate, de verdad, y dilo una vez mientras estás de pie.',
  },
  the_world: {
    path: '/es/cartas/el-mundo',
    title: 'El Mundo en el tarot: significado, llegar y bailar | Codex Tarot',
    description:
      'El Mundo del Tarot de Marsella baila dentro de una corona, con cuatro testigos. Qué muestra el dibujo y qué dice sobre el amor, el trabajo y un sí o no.',
    h1: 'El Mundo, que baila en su corona',
    alt: 'El Mundo, carta veintiuno del Tarot de Marsella: una mujer baila en una corona ovalada, con un ángel, un águila, un león y un animal parecido a un caballo en las esquinas',
    line: 'Todo en su sitio, y todavía bailando.',
    answer:
      'Algo ha cerrado el círculo, y puedes disfrutarlo. El Mundo habla de completar, de reconocimiento y de encontrar tu lugar: las partes se han juntado, y en el centro todavía queda espacio para moverse.',
    looks: [
      {
        look: 'Ha llegado, y todavía está bailando.',
        say: 'Tiene un pie en el suelo y el otro recogido detrás. No está subida a ningún podio. Terminar algo bien te deja así: con equilibrio, y con ganas de moverte.',
      },
      {
        look: 'La corona de hojas la rodea por completo.',
        say: 'Le da un espacio propio, atado con una cinta arriba y otra abajo. Puede ser una corona, una puerta o un huevo. Lo que te rodea, ¿te sostiene o te encierra?',
      },
      {
        look: 'Cuatro testigos, y uno sin aureola.',
        say: 'El ángel, el águila y el león llevan la suya. El animal de abajo a la izquierda se las arregla sin ella, y está en el dibujo igualmente. La parte más corriente de tu vida también cabe aquí.',
      },
      {
        look: 'Lleva una varita, y la lleva sin apretar.',
        say: 'El Mago ya tenía una el primer día. Veinte cartas después sigue siendo un palito sencillo, y nadie lo mira. Lo que ha cambiado es la persona, y ese es todo el truco.',
      },
    ],
    light:
      'Estar donde te corresponde. Cabeza, corazón, manos y cuerpo tiran hacia el mismo lado, y el mundo contesta. Sabes aceptar un cumplido.',
    shadow:
      'Un círculo perfecto sin nadie más dentro. Retrasar el final porque no sabes quién eres sin la tarea. O dar vueltas y más vueltas en un sitio cómodo.',
    asked: [
      {
        q: 'El Mundo en el amor',
        a: 'Dos personas completas hacen mejor pareja que dos mitades. La carta habla de un vínculo con espacio dentro, en el que todo el mundo puede bailar. Si no tienes pareja, no te falta nada. Di que sí a la compañía porque es buena.',
      },
      {
        q: 'El Mundo en el trabajo',
        a: 'Termínalo, fírmalo, enséñalo. Algo ha alcanzado su tamaño y ya puede viajar: otro país, un público más grande. Celébralo como es debido, con tarta, antes de abrir el siguiente archivo.',
      },
      {
        q: 'El Mundo para un sí o no',
        a: '«Sí, del todo». No hay casi ningún sí más amplio en la baraja. Comprueba que preguntas por algo que quieres, y no por algo que solo te daría admiración.',
      },
    ],
    beside: [
      'El final de la fila, y alguien que no está en ninguna. Podría cruzar esta corona como si fuera una puerta. ¿Qué quieres empezar, ahora que esto está completo?',
      'Un círculo pone a la gente cabeza abajo, y el otro protege a quien baila. ¿Quieres ganar en la rueda, o pasar al centro?',
      'El primer número y el último, cada cual con su varita. Él está a punto de enseñar algo, y ella está, sin más. ¿Qué es lo que ya no tienes que demostrar?',
    ],
    history: [
      'Las primeras cartas del Mundo muestran un mundo de verdad: un paisaje o una ciudad dentro de un círculo. Más tarde, las cartas francesas pusieron una figura en un marco con forma de almendra, entre un ángel, un águila, un león y un buey. En las iglesias, ese era el lugar de Cristo, rodeado por los signos de los cuatro evangelistas.',
      'En algunas de las cartas más antiguas, la figura del centro es un hombre. A finales del siglo XVII ya era una bailarina con un velo, y así la dejó Pamela Colman Smith en 1909, con una varita en cada mano.',
    ],
    question: '¿Qué está ya completo y todavía no has celebrado?',
    act: 'Pon una canción y quédate en la habitación hasta que acabe.',
  },
}
