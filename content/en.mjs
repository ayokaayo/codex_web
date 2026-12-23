// English text. es.mjs has the same keys: the build fails if one is missing.
export const lang = 'en'
export const locale = 'en_GB'
export const home = '/'

export const meta = {
  title: 'Tarot de Marseille Readings for Your Question | Codex Tarot',
  description:
    'Ask your question, draw your cards and get a Tarot de Marseille reading that makes sense. Try three sample readings. Free to start on Android, with no ads.',
  shareTitle: 'Your question. Your cards. A reading that makes sense.',
  shareAlt: 'The Hermit from the Tarot de Marseille holds up his lantern at night, under the moon',
  appDescription:
    'Tarot de Marseille readings written by AI for your own question, with one, three or five cards.',
}

export const nav = {
  label: 'Main',
  home: 'Codex Tarot home',
  cards: 'The cards',
  questions: 'Questions',
  pricing: 'Free and Pro',
  getApp: 'Get the app',
  language: 'Language: English',
}

export const hero = {
  title: ['Your question. Your cards.', 'A reading that makes sense.'],
  intro: 'Choose a question. He’ll light the way.',
  hermitAlt:
    'The Hermit from the Tarot de Marseille, holding up a lit lantern and pointing at the moon with his stick',
}

// What js/page.js draws
export const ui = {
  carousel: 'Sample questions',
  candles: 'One candle for each card',
  candle: 'One candle for one card',
  previous: 'Previous question',
  next: 'Next question',
  yourCards: 'Your cards',
  allThree: 'All three',
  askYours: 'Ask your own question',
  wheelTitle: 'Where your cards sit among all seventy‑eight',
  wheelTitleOne: 'Where your card sits among all seventy‑eight',
  wheelText:
    'Yours were always part of a circle. The Magician starts it, the World sits at its centre, and the four suits hold the edge. A question decides where you stand and what you can see from there.',
  wheelTextOne:
    'Yours was always part of a circle. The Magician starts it, the World sits at its centre, and the four suits hold the edge. A question decides where you stand and what you can see from there.',
  wheelLabel: 'All 78 cards in a circle around The World',
  open: 'Open the scroll',
  close: 'Roll it back up',
  loading: 'Loading the page',
  pause: 'Pause motion',
  play: 'Play motion',
}

export const wheelCue = 'Scroll once to lay out the cards.'

export const questions = {
  title: 'Fair questions',
  intro: 'What the cards can tell you, who writes the reading, and what is free.',
  items: [
    {
      q: 'Can the cards tell me what will happen?',
      a: [
        'No, and they can’t tell you what someone else feels. A reading looks at your side of things, and at what you can do from here.',
      ],
    },
    {
      q: 'Who writes the reading?',
      a: [
        'AI does, from a library of Tarot de Marseille texts. It is told never to predict or to judge. The 78 cards are shuffled at random.',
      ],
    },
    {
      q: 'What happens to my question?',
      a: [
        'It is sent to the AI to write your reading. We keep the text for 30 days, then it is deleted. <a href="/privacy">Read the privacy policy</a>',
      ],
    },
    {
      id: 'pricing',
      q: 'What is free, and what is Pro?',
      a: [
        'One-card readings are free, as many as you like. Each month you also get three 3-card readings and one 5-card reading, and a Card of the Day every Sunday. There are no ads.',
        'Pro is €4.99 a month for unlimited three and five-card readings, a Card of the Day every day, and Study mode for the cards on your own table. Cancel any time in Google Play. Prices vary by country.',
      ],
    },
  ],
}

export const closing = {
  title: 'What’s on your mind?',
  button: 'Get it on Google Play',
  note: 'Free to start on Android. No ads.',
  folkAlt: 'The two figures from the Sun card, looking at each other and then up at the star',
}

export const footer = {
  label: 'Footer',
  line: 'Another night, another question.',
  explore: 'Look around',
  samples: 'Sample readings',
  guides: 'Card guides',
  guidesPath: '/cards',
  privacyTitle: 'Your privacy',
  privacy: 'Privacy policy',
  deleteData: 'Delete your data',
  terms: 'Terms',
  hello: 'Say hello',
  languages: 'Languages',
  top: 'Back to the top',
  deck: 'Cards animated from the open deck',
  notice: ['For reflection and entertainment.', 'Not medical, legal or financial advice.'],
}

export const legal = {
  back: 'Back to home',
  privacy: {
    path: '/privacy',
    title: 'Privacy Policy',
    subtitle: 'What we collect, why, and who handles it',
    description:
      'What data the Codex Tarot app and website collect, what it is used for, who processes it and how long it is kept.',
  },
  terms: {
    path: '/terms',
    title: 'Terms of Service',
    subtitle: 'The agreement for using Codex Tarot',
    description:
      'The terms for using Codex Tarot: what the app does, free use and Codex Pro, cancellation and refunds.',
  },
  'delete-account': {
    path: '/delete-account',
    title: 'Delete Your Data',
    subtitle: 'How to remove what Codex Tarot stores about you',
    description:
      'How to ask for the data Codex Tarot holds about you to be deleted, and how to clear the data on your phone.',
  },
}

export const notFound = {
  title: 'There is no card here',
  text: 'This page doesn’t exist, or it has moved.',
}

// Sample readings, written in advance. They are never generated live.
export const readings = [
  {
    ask: 'Do they still think about me?',
    open: 'The cards can’t see into someone else’s mind. They can show you your side of this, and that is the side you can do something with.',
    cards: [
      {
        name: 'The Lover',
        pos: 'What was',
        see: 'Everyone here is reaching for someone',
        notes: [
          {
            look: 'One hand on a shoulder, one on a chest.',
            say: 'This card is about a bond, and about how hard it is to tell who is holding whom.',
          },
          {
            look: 'The arrow is aimed, and still on the string.',
            say: 'Not everything here was decided for you. Look at the part you chose yourself.',
          },
          {
            look: 'He turns his head to one side only.',
            say: 'There is another side to this story, and it stands just as close to him. Look at that one for a minute too.',
          },
        ],
      },
      {
        name: 'The Moon',
        pos: 'What is',
        see: 'Two dogs call out, and the moon doesn’t answer',
        notes: [
          {
            look: 'The moon shows only its profile.',
            say: 'What you see by this light is real, and it isn’t everything. Leave room for the side that is turned away.',
          },
          {
            look: 'They howl upwards, side by side.',
            say: 'Silence fills up with guesses. A guess repeated every night begins to sound like news.',
          },
          {
            look: 'Under the water, something is climbing.',
            say: 'An older feeling moves here too. Ask how much of this is about them, and how much was waiting before them.',
          },
        ],
      },
      {
        name: 'The Star',
        pos: 'What is forming',
        see: 'She pours out both jugs and keeps nothing back',
        notes: [
          {
            look: 'A small black bird waits by the tree.',
            say: 'Something is ready to be said and hasn’t taken off yet. It doesn’t need to be a long message.',
          },
          {
            look: 'The water goes back to the river.',
            say: 'This card gives without counting what returns. Something can be said openly here, before you know how it will be received.',
          },
          {
            look: 'One knee on the ground, she stays where she is.',
            say: 'You can be honest with someone without going after an answer.',
          },
        ],
      },
    ],
    rows: [
      { t: 'Not in the cards', d: 'Whether they think about you, or what they feel.' },
      {
        t: 'In the cards',
        d: 'A bond with many hands in it, a night of guessing, and one person in the open by the water.',
      },
      { t: 'In your hands', d: 'Separate what they told you from what you have imagined since.' },
    ],
    q: 'What would you tell them if you didn’t need an answer?',
    do: 'Write it down tonight. Decide tomorrow whether to send it.',
  },
  {
    ask: 'Should I leave my job?',
    open: 'The cards won’t decide this for you. They can lay out what speaks for going, what speaks for staying, and what to check first.',
    cards: [
      {
        name: 'The Hermit',
        pos: 'What was',
        see: 'He holds up a small light and looks back',
        notes: [
          {
            look: 'The lantern is half hidden by his cloak.',
            say: 'Name what this work has taught you before you weigh anything else. That part leaves with you.',
          },
          {
            look: 'He leans on his stick.',
            say: 'There is tiredness in this card. Being tired of the work and being finished with it are two different things.',
          },
          {
            look: 'The heavy cloak has a bright lining.',
            say: 'Some of what this work gave you doesn’t show from the outside. Count it too.',
          },
        ],
      },
      {
        name: 'The Chariot',
        pos: 'What is',
        see: 'Two horses, two directions, and no reins',
        notes: [
          {
            look: 'Their legs part, and their heads turn the same way.',
            say: 'Going and staying both pull here. Ask what the two of them want for you, because it is often the same thing.',
          },
          {
            look: 'A face on each shoulder.',
            say: 'One argues for leaving, the other for staying. Give each of them a fair hearing.',
          },
          {
            look: 'The wheels are set sideways.',
            say: 'This carriage can’t roll until someone turns them. Look for the one practical thing that has to change first.',
          },
        ],
      },
      {
        name: 'The Magician',
        pos: 'What is forming',
        see: 'Everything he needs is already on the table',
        notes: [
          {
            look: 'Cups, coins, a knife, an open bag.',
            say: 'A first step can be small enough to take while you still have the job.',
          },
          {
            look: 'His hands have started. His eyes are elsewhere.',
            say: 'He begins before he is certain. Beginning is not the same as leaving.',
          },
          {
            look: 'A small plant grows under the table.',
            say: 'Something has already started where nobody is looking. Give it a little room this week.',
          },
        ],
      },
    ],
    rows: [
      { t: 'For going', d: 'The force is there, and so are the tools.' },
      { t: 'For staying', d: 'There is something left to learn, and tiredness gives poor advice.' },
      { t: 'To check first', d: 'What you would need in place to leave without fear.' },
    ],
    q: 'What would you start this week if nobody had to know?',
    do: 'List what you already have for it. Pick the smallest thing on the list.',
  },
  {
    ask: 'What should I keep in mind today?',
    open: 'One question, one card. This is the kind of reading you can do every morning.',
    cards: [
      {
        name: 'Temperance',
        pos: 'Your ally for today',
        see: 'The water passes between the jugs, and none is spilled',
        notes: [
          {
            look: 'It flows almost sideways.',
            say: 'Two things that seem opposed can be mixed today, if you pour slowly.',
          },
          {
            look: 'The angel watches the pouring, and nothing else.',
            say: 'Give one thing your whole attention. The rest can wait its turn.',
          },
          {
            look: 'The dress is half blue, half red.',
            say: 'Nobody asks the two colours to agree. Both can be true of you today.',
          },
        ],
      },
    ],
    rows: [
      { t: 'Not in the card', d: 'How the day will turn out.' },
      { t: 'In the card', d: 'Patience that is busy, with both hands full.' },
      {
        t: 'In your hands',
        d: 'Notice where you are all one thing or all the other, and pour a little across.',
      },
    ],
    q: 'What could be done at half the speed today?',
    do: 'Pick one thing, and do only that until it’s finished.',
  },
]
