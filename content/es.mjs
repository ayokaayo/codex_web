// Textos en español. Mismas claves que en.mjs: la compilación falla si falta alguna.
export const lang = 'es'
export const locale = 'es_ES'
export const home = '/es'

export const meta = {
  title: 'Lecturas de Tarot de Marsella para tu pregunta | Codex Tarot',
  description:
    'Haz tu pregunta, saca tus cartas y recibe una lectura de Tarot de Marsella que tiene sentido. Prueba tres lecturas de ejemplo. Empieza gratis en Android, sin anuncios.',
  shareTitle: 'Tu pregunta. Tus cartas. Una lectura con sentido.',
  shareAlt: 'El Ermitaño del Tarot de Marsella levanta su farol de noche, bajo la luna',
  appDescription:
    'Lecturas de Tarot de Marsella escritas por IA para tu propia pregunta, con una, tres o cinco cartas.',
}

export const nav = {
  label: 'Principal',
  home: 'Inicio de Codex Tarot',
  cards: 'Las cartas',
  questions: 'Preguntas',
  pricing: 'Gratis y Pro',
  getApp: 'Descargar la app',
  language: 'Idioma: español',
}

export const hero = {
  title: ['Tu pregunta. Tus cartas.', 'Una lectura con sentido.'],
  intro: 'Elige una pregunta. Él te alumbra.',
  hermitAlt:
    'El Ermitaño del Tarot de Marsella, con un farol encendido en alto, señala la luna con su bastón',
}

// Lo que dibuja js/page.js
export const ui = {
  carousel: 'Preguntas de ejemplo',
  candles: 'Una vela por cada carta',
  candle: 'Una vela para una carta',
  previous: 'Pregunta anterior',
  next: 'Pregunta siguiente',
  yourCards: 'Tus cartas',
  allThree: 'Las tres juntas',
  askYours: 'Haz tu propia pregunta',
  wheelTitle: 'El lugar de tus cartas entre las setenta y ocho',
  wheelTitleOne: 'El lugar de tu carta entre las setenta y ocho',
  wheelText:
    'Las tuyas siempre fueron parte de un círculo. El Mago lo empieza, El Mundo ocupa el centro y los cuatro palos sostienen el borde. Una pregunta decide dónde te sitúas y qué puedes ver desde ahí.',
  wheelTextOne:
    'La tuya siempre fue parte de un círculo. El Mago lo empieza, El Mundo ocupa el centro y los cuatro palos sostienen el borde. Una pregunta decide dónde te sitúas y qué puedes ver desde ahí.',
  wheelLabel: 'Las 78 cartas en círculo alrededor de El Mundo',
  open: 'Abrir el pergamino',
  close: 'Volver a enrollarlo',
  loading: 'Cargando la página',
  pause: 'Pausar el movimiento',
  play: 'Reanudar el movimiento',
}

export const wheelCue = 'Desliza una vez para repartir las cartas.'

export const questions = {
  title: 'Dudas razonables',
  intro: 'Qué pueden decirte las cartas, quién escribe la lectura y qué es gratis.',
  items: [
    {
      q: '¿Las cartas pueden decirme qué va a pasar?',
      a: [
        'No, y tampoco qué siente otra persona. Una lectura mira tu lado de las cosas y lo que puedes hacer desde aquí.',
      ],
    },
    {
      q: '¿Quién escribe la lectura?',
      a: [
        'Una IA, a partir de una biblioteca de textos sobre el Tarot de Marsella. Tiene la instrucción de no predecir ni juzgar. Las 78 cartas se barajan al azar.',
      ],
    },
    {
      q: '¿Qué pasa con mi pregunta?',
      a: [
        'Se envía a la IA para escribir tu lectura. Guardamos el texto 30 días y después se elimina. <a href="/es/privacy">Lee la política de privacidad</a>',
      ],
    },
    {
      id: 'pricing',
      q: '¿Qué es gratis y qué incluye Pro?',
      a: [
        'Las lecturas de una carta son gratis, todas las que quieras. Cada mes tienes además tres lecturas de tres cartas y una de cinco, y una carta del día cada domingo. No hay anuncios.',
        'Pro cuesta 4,99 € al mes: lecturas de tres y cinco cartas sin límite, una carta del día todos los días y el modo Estudio para las cartas de tu propia mesa. Puedes cancelar cuando quieras en Google Play. El precio varía según el país.',
      ],
    },
  ],
}

export const closing = {
  title: '¿Qué tienes en mente?',
  button: 'Disponible en Google Play',
  note: 'Empieza gratis en Android. Sin anuncios.',
  folkAlt: 'Las dos figuras de la carta de El Sol se miran y luego levantan la vista hacia la estrella',
}

export const footer = {
  label: 'Pie de página',
  line: 'Otra noche, otra pregunta.',
  explore: 'Explora',
  samples: 'Lecturas de ejemplo',
  guides: 'Guías de las cartas',
  guidesPath: '/es/cartas',
  privacyTitle: 'Tu privacidad',
  privacy: 'Política de privacidad',
  deleteData: 'Eliminar tus datos',
  terms: 'Términos del servicio',
  hello: 'Escríbenos',
  languages: 'Idiomas',
  top: 'Volver arriba',
  deck: 'Cartas animadas a partir de la baraja abierta',
  notice: ['Para la reflexión y el entretenimiento.', 'No es consejo médico, legal ni financiero.'],
}

export const legal = {
  back: 'Volver al inicio',
  privacy: {
    path: '/es/privacy',
    title: 'Política de privacidad',
    subtitle: 'Qué recogemos, por qué y quién lo trata',
    description:
      'Qué datos recogen la app y el sitio web de Codex Tarot, para qué se usan, quién los trata y cuánto tiempo se guardan.',
  },
  terms: {
    path: '/es/terms',
    title: 'Términos del servicio',
    subtitle: 'El acuerdo para usar Codex Tarot',
    description:
      'Las condiciones para usar Codex Tarot: qué hace la app, uso gratuito y Codex Pro, cancelación y reembolsos.',
  },
  'delete-account': {
    path: '/es/delete-account',
    title: 'Eliminar tus datos',
    subtitle: 'Cómo borrar lo que Codex Tarot guarda sobre ti',
    description:
      'Cómo pedir que se elimine lo que Codex Tarot guarda sobre ti, y cómo borrar los datos de tu teléfono.',
  },
}

export const notFound = {
  title: 'Aquí no hay ninguna carta',
  text: 'Esta página no existe o ha cambiado de sitio.',
}

// Lecturas de ejemplo, escritas de antemano. x e y sitúan cada detalle en la carta, de 0 a 1.
export const readings = [
  {
    ask: '¿Todavía piensa en mí?',
    open: 'Las cartas no pueden ver dentro de la mente de otra persona. Pueden mostrarte tu lado de esta historia, que es el lado con el que puedes hacer algo.',
    cards: [
      {
        name: 'El Enamorado',
        pos: 'Lo que fue',
        see: 'Aquí cada cual busca a alguien',
        notes: [
          {
            look: 'Una mano en un hombro, otra en un pecho.',
            say: 'Esta carta habla de un vínculo, y de lo difícil que es saber quién sostiene a quién.',
          },
          {
            look: 'La flecha apunta y sigue en la cuerda.',
            say: 'No todo aquí se decidió por ti. Mira la parte que elegiste tú.',
          },
          {
            look: 'Él gira la cabeza hacia un solo lado.',
            say: 'Esta historia tiene otro lado, y está igual de cerca de él. Dedícale también un minuto.',
          },
        ],
      },
      {
        name: 'La Luna',
        pos: 'Lo que es',
        see: 'Dos perros llaman, y la luna no contesta',
        notes: [
          {
            look: 'La luna solo enseña su perfil.',
            say: 'Lo que ves con esta luz es real, y no es todo. Deja sitio para el lado que no se muestra.',
          },
          {
            look: 'Aúllan hacia arriba, uno junto al otro.',
            say: 'El silencio se llena de suposiciones. Una suposición repetida cada noche empieza a sonar a noticia.',
          },
          {
            look: 'Bajo el agua, algo está subiendo.',
            say: 'Aquí también se mueve un sentimiento más antiguo. Pregúntate cuánto de esto tiene que ver con esa persona y cuánto ya esperaba antes.',
          },
        ],
      },
      {
        name: 'La Estrella',
        pos: 'Lo que se forma',
        see: 'Vacía las dos jarras y no se guarda nada',
        notes: [
          {
            look: 'Un pajarito negro espera junto al árbol.',
            say: 'Hay algo listo para decirse que aún no ha echado a volar. No hace falta un mensaje largo.',
          },
          {
            look: 'El agua regresa al río.',
            say: 'Esta carta da sin contar lo que vuelve. Aquí se puede decir algo con franqueza, antes de saber cómo se va a recibir.',
          },
          {
            look: 'Con una rodilla en tierra, no se mueve de su sitio.',
            say: 'Puedes hablar con sinceridad sin ir detrás de una respuesta.',
          },
        ],
      },
    ],
    rows: [
      { t: 'No está en las cartas', d: 'Si piensa en ti, o lo que siente.' },
      {
        t: 'Está en las cartas',
        d: 'Un vínculo con muchas manos, una noche de suposiciones y alguien a cielo abierto junto al agua.',
      },
      { t: 'Está en tus manos', d: 'Separar lo que te dijo de lo que tú has imaginado.' },
    ],
    q: '¿Qué le dirías si no necesitaras una respuesta?',
    do: 'Escríbelo esta noche. Decide mañana si lo envías.',
  },
  {
    ask: '¿Debería dejar mi trabajo?',
    open: 'Las cartas no lo decidirán por ti. Pueden mostrarte qué habla a favor de irte, qué habla a favor de quedarte y qué conviene mirar primero.',
    cards: [
      {
        name: 'El Ermitaño',
        pos: 'Lo que fue',
        see: 'Levanta una luz pequeña y mira atrás',
        notes: [
          {
            look: 'La capa oculta la mitad del farol.',
            say: 'Pon nombre a lo que este trabajo te ha enseñado antes de sopesar nada más. Esa parte se va contigo.',
          },
          {
            look: 'Se apoya en su bastón.',
            say: 'Hay cansancio en esta carta. El cansancio de un trabajo y el final de ese trabajo son dos cosas distintas.',
          },
          {
            look: 'La pesada capa tiene un forro luminoso.',
            say: 'Parte de lo que este trabajo te ha dado no se ve desde fuera. Cuéntala también.',
          },
        ],
      },
      {
        name: 'El Carro',
        pos: 'Lo que es',
        see: 'Dos caballos, dos rumbos y ninguna rienda',
        notes: [
          {
            look: 'Sus patas se separan y sus cabezas miran al mismo lado.',
            say: 'Aquí tiran tanto irse como quedarse. Pregúntate qué quieren los dos para ti, porque a menudo es lo mismo.',
          },
          {
            look: 'Un rostro en cada hombro.',
            say: 'Uno defiende irse y el otro quedarse. Escucha a los dos con la misma atención.',
          },
          {
            look: 'Las ruedas están puestas de lado.',
            say: 'Este carro no puede rodar hasta que alguien las gire. Busca la única cosa práctica que tiene que cambiar primero.',
          },
        ],
      },
      {
        name: 'El Mago',
        pos: 'Lo que se forma',
        see: 'Todo lo que necesita ya está en la mesa',
        notes: [
          {
            look: 'Vasos, monedas, un cuchillo, una bolsa abierta.',
            say: 'Un primer paso puede ser tan pequeño que quepa mientras aún tienes el trabajo.',
          },
          {
            look: 'Sus manos ya han empezado. Sus ojos están en otra parte.',
            say: 'Empieza antes de estar seguro. Empezar no es lo mismo que irse.',
          },
          {
            look: 'Una planta pequeña crece bajo la mesa.',
            say: 'Algo ha empezado ya donde nadie mira. Dale un poco de espacio esta semana.',
          },
        ],
      },
    ],
    rows: [
      { t: 'A favor de irte', d: 'La fuerza y las herramientas están ahí.' },
      { t: 'A favor de quedarte', d: 'Queda algo por aprender, y el cansancio es mal consejero.' },
      { t: 'Para mirar primero', d: 'Qué necesitarías tener listo para irte sin miedo.' },
    ],
    q: '¿Qué empezarías esta semana si nadie tuviera que saberlo?',
    do: 'Haz una lista de lo que ya tienes para ello. Elige lo más pequeño de la lista.',
  },
  {
    ask: '¿En qué debo fijarme hoy?',
    open: 'Una pregunta, una carta. Es el tipo de lectura que puedes hacer cada mañana.',
    cards: [
      {
        name: 'Templanza',
        pos: 'Tu aliada para hoy',
        see: 'El agua pasa de una jarra a otra sin derramarse',
        notes: [
          {
            look: 'Fluye casi de lado.',
            say: 'Dos cosas que parecen opuestas se pueden mezclar hoy, si viertes despacio.',
          },
          {
            look: 'El ángel mira cómo cae el agua, y nada más.',
            say: 'Dale a una sola cosa toda tu atención. Las demás pueden esperar su turno.',
          },
          {
            look: 'El vestido es mitad azul, mitad rojo.',
            say: 'Nadie les pide a los dos colores que se pongan de acuerdo. Hoy ambos pueden hablar de ti.',
          },
        ],
      },
    ],
    rows: [
      { t: 'No está en la carta', d: 'Cómo va a salir el día.' },
      { t: 'Está en la carta', d: 'Una paciencia ocupada, con las dos manos llenas.' },
      {
        t: 'Está en tus manos',
        d: 'Notar dónde eres todo una cosa o todo la otra, y verter un poco hacia el otro lado.',
      },
    ],
    q: '¿Qué se podría hacer hoy a la mitad de velocidad?',
    do: 'Elige una cosa y haz solo esa hasta terminarla.',
  },
]
