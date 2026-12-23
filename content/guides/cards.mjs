// The cards that have a guide, in the order of the deck. `looks` marks the four details of each
// guide on the card: across and down, from 0 to 1. The words are in en.mjs and es.mjs.
export const guides = [
  {
    id: 'the_fool',
    looks: [
      [0.4, 0.05],
      [0.2, 0.26],
      [0.18, 0.63],
      [0.62, 0.86],
    ],
    beside: ['death', 'the_hermit', 'the_world'],
  },
  {
    id: 'the_magician',
    looks: [
      [0.45, 0.17],
      [0.38, 0.57],
      [0.3, 0.78],
      [0.86, 0.2],
    ],
    beside: ['the_fool', 'the_high_priestess', 'strength'],
  },
  {
    id: 'the_high_priestess',
    looks: [
      [0.5, 0.2],
      [0.8, 0.22],
      [0.58, 0.07],
      [0.38, 0.58],
    ],
    beside: ['the_magician', 'the_pope', 'the_moon'],
  },
  {
    id: 'the_empress',
    looks: [
      [0.52, 0.19],
      [0.24, 0.5],
      [0.8, 0.24],
      [0.25, 0.2],
    ],
    beside: ['the_emperor', 'the_high_priestess', 'the_star'],
  },
  {
    id: 'the_emperor',
    looks: [
      [0.52, 0.15],
      [0.75, 0.5],
      [0.4, 0.76],
      [0.75, 0.72],
    ],
    beside: ['the_empress', 'the_pope', 'the_chariot'],
  },
  {
    id: 'the_pope',
    looks: [
      [0.53, 0.22],
      [0.44, 0.45],
      [0.6, 0.83],
      [0.28, 0.64],
    ],
    beside: ['the_high_priestess', 'the_lover', 'the_hermit'],
  },
  {
    id: 'the_lover',
    looks: [
      [0.56, 0.385],
      [0.45, 0.57],
      [0.27, 0.44],
      [0.57, 0.88],
    ],
    beside: ['the_hermit', 'the_moon', 'the_sun'],
  },
  {
    id: 'the_chariot',
    looks: [
      [0.55, 0.44],
      [0.5, 0.64],
      [0.5, 0.25],
      [0.5, 0.09],
    ],
    beside: ['the_emperor', 'justice', 'strength'],
  },
  {
    id: 'justice',
    looks: [
      [0.5, 0.19],
      [0.58, 0.55],
      [0.15, 0.48],
      [0.5, 0.31],
    ],
    beside: ['the_chariot', 'the_hanged_man', 'the_lover'],
  },
  {
    id: 'the_hermit',
    looks: [
      [0.17, 0.2],
      [0.43, 0.17],
      [0.24, 0.6],
      [0.72, 0.42],
    ],
    beside: ['the_lover', 'the_tower', 'the_moon'],
  },
  {
    id: 'the_wheel_of_fortune',
    looks: [
      [0.78, 0.49],
      [0.5, 0.16],
      [0.2, 0.55],
      [0.55, 0.86],
    ],
    beside: ['the_hermit', 'strength', 'the_world'],
  },
  {
    id: 'strength',
    looks: [
      [0.72, 0.5],
      [0.5, 0.15],
      [0.66, 0.59],
      [0.45, 0.89],
    ],
    beside: ['the_magician', 'the_wheel_of_fortune', 'the_hanged_man'],
  },
  {
    id: 'the_hanged_man',
    looks: [
      [0.52, 0.85],
      [0.48, 0.17],
      [0.5, 0.68],
      [0.2, 0.37],
    ],
    beside: ['strength', 'death', 'the_world'],
  },
  {
    id: 'death',
    looks: [
      [0.5, 0.05],
      [0.36, 0.76],
      [0.44, 0.88],
      [0.84, 0.89],
    ],
    beside: ['the_fool', 'temperance', 'the_tower'],
  },
  {
    id: 'temperance',
    looks: [
      [0.5, 0.43],
      [0.38, 0.14],
      [0.55, 0.6],
      [0.24, 0.24],
    ],
    beside: ['death', 'the_star', 'justice'],
  },
  {
    id: 'the_devil',
    looks: [
      [0.46, 0.15],
      [0.12, 0.54],
      [0.84, 0.18],
      [0.5, 0.88],
    ],
    beside: ['the_lover', 'the_sun', 'temperance'],
  },
  {
    id: 'the_tower',
    looks: [
      [0.3, 0.17],
      [0.7, 0.16],
      [0.82, 0.4],
      [0.36, 0.82],
    ],
    beside: ['death', 'the_star', 'the_hermit'],
  },
  {
    id: 'the_star',
    looks: [
      [0.35, 0.76],
      [0.5, 0.48],
      [0.66, 0.82],
      [0.17, 0.46],
    ],
    beside: ['the_tower', 'temperance', 'the_moon'],
  },
  {
    id: 'the_moon',
    looks: [
      [0.48, 0.78],
      [0.5, 0.42],
      [0.5, 0.14],
      [0.16, 0.42],
    ],
    beside: ['the_star', 'the_sun', 'the_hermit'],
  },
  {
    id: 'the_sun',
    looks: [
      [0.55, 0.63],
      [0.5, 0.23],
      [0.2, 0.76],
      [0.72, 0.2],
    ],
    beside: ['the_moon', 'the_lover', 'judgement'],
  },
  {
    id: 'judgement',
    looks: [
      [0.57, 0.76],
      [0.28, 0.73],
      [0.5, 0.55],
      [0.42, 0.23],
    ],
    beside: ['the_sun', 'death', 'the_world'],
  },
  {
    id: 'the_world',
    looks: [
      [0.46, 0.62],
      [0.5, 0.21],
      [0.22, 0.84],
      [0.86, 0.45],
    ],
    beside: ['the_fool', 'the_wheel_of_fortune', 'the_magician'],
  },
]
