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
  the_lover: 'El Enamorado',
  the_hermit: 'El Ermitaño',
  death: 'La Muerte',
  the_tower: 'La Torre',
  the_fool: 'El Loco',
  temperance: 'Templanza',
  the_star: 'La Estrella',
  the_moon: 'La Luna',
  the_sun: 'El Sol',
}

export const texts = {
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
}
