// The cards that have a guide, in the order of the deck. `looks` marks the four details of each
// guide on the card: across and down, from 0 to 1. The words are in en.mjs and es.mjs.
export const guides = [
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
    id: 'the_tower',
    looks: [
      [0.3, 0.17],
      [0.7, 0.16],
      [0.82, 0.4],
      [0.36, 0.82],
    ],
    beside: ['death', 'the_star', 'the_hermit'],
  },
]
