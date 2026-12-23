// The card guides in English. es.mjs has the same keys: the build fails if one is missing.
// Every text was written for this site. Don't paste from books, other sites or the app.
export const ui = {
  path: '/cards',
  crumb: 'Card guides',
  title: 'Tarot de Marseille Card Meanings, One by One | Codex Tarot',
  description:
    'Guides to the Tarot de Marseille cards: what each picture shows, what it says about love and work, and a question to take with you.',
  h1: 'The cards, one by one',
  intro:
    'Every guide starts with the picture. Look first, then read what the card can say about love, work and the question you brought.',
  eyes: 'What to look at',
  sides: 'Its light and its shadow',
  sidesNote:
    'We never read a card upside down. Each one has two sides, and your question decides which of them you are looking at.',
  light: 'In the light',
  shadow: 'In the shadow',
  asked: 'If this card answers you',
  beside: 'Beside another card',
  besideNote: 'A card changes with its neighbours. Lay two together and see what passes between them.',
  history: 'Where this picture first came from',
  ask: 'Ask your own question',
  samples: 'See three sample readings',
  more: 'Some other cards to look at',
  all: 'All the card guides',
  read: 'Read the guide',
}

export const names = {
  the_lover: 'The Lover',
  the_hermit: 'The Hermit',
  death: 'Death',
  the_tower: 'The Tower',
  the_fool: 'The Fool',
  temperance: 'Temperance',
  the_star: 'The Star',
  the_moon: 'The Moon',
  the_sun: 'The Sun',
}

export const texts = {
  the_lover: {
    path: '/cards/the-lovers',
    title: 'The Lovers Tarot Card Meaning: Love and Choice | Codex Tarot',
    description:
      'The Lovers in the Tarot de Marseille is one young man between two people. What the picture shows, and what it says about love, work and a yes or no.',
    h1: 'The Lover, and the two beside him',
    alt: 'The Lover, card six of the Tarot de Marseille: a young man between two people, with Cupid aiming an arrow above them',
    line: 'Love, and whose choice it is.',
    answer:
      'You are in the middle of something, and more than one hand is on you. The Lover is about love, and just as much about choosing: what you want, what others want for you, and how to tell the two apart.',
    looks: [
      {
        look: 'He looks one way. The arrow points the other.',
        say: 'His face is turned to the figure in the laurel wreath. The arrow comes down towards the one with the flowers. When your head and your heart disagree, this is what it looks like.',
      },
      {
        look: 'Hands everywhere, and it’s hard to say whose.',
        say: 'One rests on his shoulder, another opens at his chest, and more meet around his belt. Ask who has a hand in your decision, and whether you invited them.',
      },
      {
        look: 'Leaves on one head, flowers on the other.',
        say: 'Some people see a mother and a bride here. Others see duty and desire, or the past and the present. The card gives them no labels, so try your own.',
      },
      {
        look: 'His feet point both ways.',
        say: 'One shoe turns left and the other turns right. He hasn’t moved yet. You can stand here for a while, as long as you know that you are standing.',
      },
    ],
    light:
      'A choice made with your whole self. You want something, you say so, and you accept what it costs. Affection comes easily when nobody has to guess.',
    shadow:
      'Letting other people decide, then resenting them for it. Keeping two doors open until both rooms go cold. Picking what looks good from the outside.',
    asked: [
      {
        q: 'The Lover in love',
        a: 'It’s tempting to take this card as good news and stop there. Look at the group again. A third presence often has a say: a parent, an ex, an idea of how love should look. Name it, and see what is left between the two of you.',
      },
      {
        q: 'The Lover at work',
        a: 'Two offers, two loyalties, or a job you love with people who pull at you. The card asks what you would pick if nobody had to approve. Then it asks who really does have to.',
      },
      {
        q: 'The Lover for a yes or no',
        a: '“Yes, if the choice is yours.” If you are asking so that a card can choose for you, turn the question round. Ask what you already prefer, and what makes it hard to say.',
      },
    ],
    beside: [
      'A crowd, and a man on his own. Together they ask whether this decision needs more advice, or a quiet evening.',
      'The Lover is all touch, and the Moon is all guesswork. What do you know about this bond, and what have you filled in yourself?',
      'Two people again, and this time nobody stands between them. Together they ask what it would take to meet without an audience.',
    ],
    history: [
      'English calls this card The Lovers. The French title is L’Amoureux, in the singular: there is one lover here, and he is the young man in the middle. Painters of the time liked the story of Hercules choosing between Virtue and Vice, and some historians see it in this scene.',
      'In the well-known deck that Pamela Colman Smith drew in 1909, the card became Adam and Eve under an angel. The third person is gone, and much of the hesitation went too.',
    ],
    question: 'If nobody needed convincing, what would you choose?',
    act: 'Write down the answer before you write the reasons.',
  },
  the_hermit: {
    path: '/cards/the-hermit',
    title: 'The Hermit Tarot Card Meaning: Time and Light | Codex Tarot',
    description:
      'The Hermit in the Tarot de Marseille is about time, experience and useful solitude. What the picture shows, and what it says about love, work and a yes or no.',
    h1: 'The Hermit, and his small light',
    alt: 'The Hermit, card nine of the Tarot de Marseille: an old man in a blue cloak lifts a lantern and leans on a red stick',
    line: 'Time, and light for one step.',
    answer:
      'Slow down, and look closely at what you already know. The Hermit is about time, experience and a useful kind of solitude: stepping back far enough to see, with just enough light for the next step.',
    looks: [
      {
        look: 'He holds the lantern as high as his eyes.',
        say: 'The light is small, and he keeps it close. It was never meant for the whole road. It shows what is right in front of him, and he can walk with that.',
      },
      {
        look: 'His brow is creased, and his eyes are wide open.',
        say: 'He is watching something beyond the edge of the card. There is attention in that face, and some worry too. What have you been watching for a long time without mentioning it?',
      },
      {
        look: 'The stick is red, and it isn’t quite straight.',
        say: 'He puts his weight on it anyway, and it holds. Experience is like that. It has bends in it, and it carries you.',
      },
      {
        look: 'A blue cloak covers almost all of him.',
        say: 'Red, green and yellow show at the edges. Being quiet and being empty are different things. Some of what you know can stay under the cloak until somebody asks well.',
      },
    ],
    light:
      'Time taken on purpose. You think for yourself, you go back over the details, and you are good company because you don’t depend on any.',
    shadow:
      'Solitude that has turned into a hiding place. Advice given from so far away that it touches nobody. Waiting to be certain, when a lantern would do.',
    asked: [
      {
        q: 'The Hermit in love',
        a: 'Someone here needs room, and it may be you. Distance can be a form of care or a way of avoiding a conversation, so ask which one this is. If you are single, ask whether you are resting or hiding. The two look alike from the outside.',
      },
      {
        q: 'The Hermit at work',
        a: 'Trust what the years have taught you. This card suits careful checking, a word with someone who has done it before, and work without an audience. It has little to offer anyone in a rush to please.',
      },
      {
        q: 'The Hermit for a yes or no',
        a: '“Not yet.” There is something you still want to look at, and you probably know what it is. Go and look at it properly, then decide.',
      },
    ],
    beside: [
      'A man on his own, and a crowd. Whose voice do you hear when you finally get some quiet?',
      'Both cards leave a shelter, at very different speeds. Together they ask whether you walked out of this one, or it opened by itself.',
      'Two cards for the dark. The Moon lights everything a little, and the Hermit lights one thing well. Together they ask you to pick one worry and hold the lamp to it.',
    ],
    history: [
      'He used to carry an hourglass. In fifteenth-century Italy this card was called Time, or the Old Man, and the lantern took the place of the hourglass later. It is still a good way to read him: the light is what the years have left in his hand.',
      'In the well-known deck that Pamela Colman Smith drew in 1909, he stands on a snowy peak, with a star in his lantern. The Marseille Hermit stays down here on the ground, among the rest of us.',
    ],
    question: 'What do you already know about this, and haven’t admitted?',
    act: 'Give it ten minutes alone, with your phone in another room.',
  },
  death: {
    path: '/cards/death',
    title: 'Death Tarot Card Meaning: The Card With No Name | Codex Tarot',
    description:
      'The Death card in the Tarot de Marseille is about an ending that clears the ground. What the picture shows, and what it says about love, work and a yes or no.',
    h1: 'Death, the card with no name',
    alt: 'Card thirteen of the Tarot de Marseille, with no title: a skeleton works a scythe through black soil full of plants',
    line: 'An ending, and the ground it clears.',
    answer:
      'Something has run its course, and the clearing has begun. Card thirteen is about an ending you can already see, and the ground it leaves free. It is no announcement that somebody will die.',
    looks: [
      {
        look: 'A number, and no name.',
        say: 'Marseille decks traditionally leave this card without a title, so readers also call it the Nameless Arcanum. Before you pick a word for what is ending, notice that the card didn’t pick one either.',
      },
      {
        look: 'The soil is black, and full of plants.',
        say: 'They come up between the hands and the feet. One field holds what was cut and what is starting, so look for both in your own story.',
      },
      {
        look: 'The blade stays close to the ground.',
        say: 'This is field work, done row by row. Think of steady clearing more than of one great blow: a habit, a promise or a role that no longer feeds anyone.',
      },
      {
        look: 'A crowned head lies there with its eyes open.',
        say: 'The crown made no difference to the scythe. Rank, pride, the version of you that everybody admired: here they count the same as anything else that has finished growing.',
      },
    ],
    light:
      'An ending that makes room. You stop watering something that died a while ago, and the strength comes back to you. Relief is allowed here, even next to grief.',
    shadow:
      'Cutting for the sake of cutting. Or keeping a thing alive because nobody wants to be the one to say that it’s over. Anger can hold a scythe too.',
    asked: [
      {
        q: 'Death in love',
        a: 'Some part of how you love is finishing. It can be a whole relationship, or only the way the two of you have been doing it. Ask which, because each one calls for a different conversation. If it has already ended, look at what the ending leaves free.',
      },
      {
        q: 'Death at work',
        a: 'A role, a project or an ambition has given what it had to give. Look at what you still do out of habit. This card suits a clean handover better than a slammed door.',
      },
      {
        q: 'Death for a yes or no',
        a: '“Not in its present form.” Something has to be cleared away first. Ask what that is, and the card becomes far more useful than a yes or a no.',
      },
    ],
    beside: [
      'Look at how they walk: the same lean, the same stride to the right. One carries a bag and the other a scythe. What could you put down to walk lighter?',
      'The next card in the deck. After the clearing, somebody pours water with great patience. Together they ask you to leave the space empty for a while.',
      'One clears a field row by row, and the other opens all at once. Together they separate what broke by itself from what you still have to finish by hand.',
    ],
    history: [
      'The walking skeleton with a scythe became the Marseille design in the middle of the seventeenth century. Leaving out the name is a tradition of these decks, and nobody left a note to explain it. Be wary of anyone who is sure of the reason.',
      'In the well-known deck that Pamela Colman Smith drew in 1909, Death is a knight in armour on a white horse. The Marseille card has no horse and no rider. It shows a figure at work in a field.',
    ],
    question: 'What are you still watering that stopped growing a while ago?',
    act: 'Put a name to it on paper. Nothing has to be cut today.',
  },
  the_tower: {
    path: '/cards/the-tower',
    title: 'The Tower Tarot Card Meaning: What Opens Up | Codex Tarot',
    description:
      'The Tower in the Tarot de Marseille is about something closed that suddenly opens. What the picture shows, and what it says about love, work and a yes or no.',
    h1: 'The Tower, when the lid comes off',
    alt: 'The Tower, card sixteen of the Tarot de Marseille: the top of a tower tips open under a coloured plume while two people reach the ground',
    line: 'Something shut that suddenly comes open.',
    answer:
      'Something that was closed is suddenly open. The Tower is about the moment a structure can’t keep its shape any longer: a plan, a silence, a picture of yourself. It’s a shock, and it lets the air in.',
    looks: [
      {
        look: 'The top comes away in one piece.',
        say: 'It tips like a lid, battlements and all. Below it the walls are whole, down to the last brick. What opens here is the part that kept everything shut in.',
      },
      {
        look: 'A great plume meets the top of the tower.',
        say: 'You can see it striking from the sky, or bursting out from inside. When something breaks open in your life, the same question is worth asking: did it come from outside, or had it been building up within?',
      },
      {
        look: 'The air is full of coloured balls.',
        say: 'They hang there like confetti, in a clear sky. Next to the shock, look for what has been set loose: time, words, a bit of energy you had forgotten.',
      },
      {
        look: 'His hands reach the ground before he does.',
        say: 'He comes down head first, and the earth is right there, with plants growing around him. The fall may be shorter than it felt. Notice what you are already touching.',
      },
    ],
    light:
      'Relief. Somebody says the true thing, the pretending stops, and you find that you can live without the lid. There is less to defend afterwards.',
    shadow:
      'A shock you keep going back to. A row you start just to feel something move. Or the urge to put up the same walls again the very next morning.',
    asked: [
      {
        q: 'The Tower in love',
        a: 'Something between you is out in the open. It may be an argument, and it may just as well be a confession, or a laugh after months of politeness. Look at what was sealed before. If you are alone, the walls may be the ones you built after the last time.',
      },
      {
        q: 'The Tower at work',
        a: 'A structure is shifting: a team, a plan, the story you tell about your career. Ask what was holding it up, and what you would keep if you built it again. Make the practical things safe first.',
      },
      {
        q: 'The Tower for a yes or no',
        a: '“Not the way it’s planned.” Something has been left out of the plan, and it wants in. Ask what that is, then ask your question again.',
      },
    ],
    beside: [
      'One clears a field row by row, and the other opens all at once. Together they separate what you have to finish by hand from what broke by itself.',
      'The next card in the deck. After the walls, a woman kneels under the open sky with nothing to hide behind. What could simply stay open?',
      'Both cards leave a shelter, at very different speeds. Together they ask what you would have taken with you, had you walked out slowly with a lamp.',
    ],
    history: [
      'The name on the card is La Maison Dieu, the House of God. In old French that was also a hospice, a place that took in pilgrims and the poor. Before it had this name, card players called it Fire, Lightning or the House of the Devil.',
      'In the well-known deck that Pamela Colman Smith drew in 1909, two people plunge through a black sky from a burning tower. In Marseille the landscape is bright, and both of them have the ground within reach.',
    ],
    question: 'What have you kept shut that would be easier open?',
    act: 'Say one sentence of it out loud, even if you’re alone in the room.',
  },
}
