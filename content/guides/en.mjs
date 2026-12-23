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
  the_fool: 'The Fool',
  the_magician: 'The Magician',
  the_high_priestess: 'The High Priestess',
  the_empress: 'The Empress',
  the_emperor: 'The Emperor',
  the_pope: 'The Pope',
  the_lover: 'The Lover',
  the_chariot: 'The Chariot',
  justice: 'Justice',
  the_hermit: 'The Hermit',
  the_wheel_of_fortune: 'The Wheel of Fortune',
  strength: 'Strength',
  the_hanged_man: 'The Hanged Man',
  death: 'Death',
  temperance: 'Temperance',
  the_devil: 'The Devil',
  the_tower: 'The Tower',
  the_star: 'The Star',
  the_moon: 'The Moon',
  the_sun: 'The Sun',
  judgement: 'Judgement',
  the_world: 'The World',
}

export const texts = {
  the_fool: {
    path: '/cards/the-fool',
    title: 'The Fool Tarot Card Meaning: Setting Off Light | Codex Tarot',
    description:
      'The Fool in the Tarot de Marseille has a name and no number. What the picture shows, and what it says about love, work and a yes or no.',
    h1: 'The Fool, already on the road',
    alt: 'The Fool, the card without a number in the Tarot de Marseille: a man in a jester’s cap and bells walks with a bundle on a pole while an animal paws at his leg',
    line: 'A small bag, and an open road.',
    answer:
      'You are moving, and the plan hasn’t caught up yet. The Fool is about leaving, wandering and travelling light. The card asks what you truly need to carry, and leaves the destination to you.',
    looks: [
      {
        look: 'His card has a name and an empty box.',
        say: 'Every other card in this row of the deck has a number. His place was left blank, so he can walk in anywhere: before the first card, after the last, or into the middle of your week.',
      },
      {
        look: 'Everything he owns hangs behind his head.',
        say: 'The bundle is small, and he can’t see it from where he is. Most of us carry something like that. When did you last open yours and look?',
      },
      {
        look: 'An animal has its paws on his bare leg.',
        say: 'His clothes are torn there, and he doesn’t turn round. It could be chasing him off, warning him, or asking to come along. Something is pulling at you too. Which of the three is it?',
      },
      {
        look: 'The red stick touches the ground before he does.',
        say: 'He looks up and ahead, and lets the stick feel for the way. It’s a fair method for a road nobody has described to you: test one patch of ground, then step.',
      },
    ],
    light:
      'Freedom with its shoes on. You go before every detail is settled, you ask the simple question, and you don’t mind looking a little odd on the way.',
    shadow:
      'Leaving as a habit. A new start each time the last one becomes real. Or laughing things off until nobody, you included, knows what you mean.',
    asked: [
      {
        q: 'The Fool in love',
        a: 'Someone is light on their feet here. That can feel like fresh air, or like a coat that is never taken off. Ask whether you are walking the same way for now, and whether that is enough for both of you.',
      },
      {
        q: 'The Fool at work',
        a: 'You may be the one without a proper title, or the one who wants to go. Use it. People outside the ranking can ask what nobody else dares to. Check only what is in the bag: savings, skills, one good contact.',
      },
      {
        q: 'The Fool for a yes or no',
        a: '“Yes, if you can travel light.” The step is possible. The full map isn’t available. If you need the map first, that is worth knowing too.',
      },
    ],
    beside: [
      'They share a stride. The Fool walks through the field, and Death stays to work it. Are you leaving something, or finishing it?',
      'Two walkers with sticks. One tests the ground ahead, the other lights it. Together they ask how much you want to know before you go.',
      'The card with no number, next to the highest one. One is always arriving, the other dances where she is. What would tell you that you had got there?',
    ],
    history: [
      'The earliest painted Fools, in fifteenth-century Milan, are ragged men with feathers in their hair, outcasts more than jesters. The cap and bells came later. The Marseille card kept both: an entertainer from the waist up, and a man with torn breeches below.',
      'In the game of tarot he has always stood outside the ranking, and he still does. In the 1909 deck drawn by Pamela Colman Smith he is a young dreamer at the edge of a cliff. The Marseille Fool has solid ground under both shoes.',
    ],
    question: 'What could you leave behind and still be yourself?',
    act: 'Take one thing out of your bag today, a real one if you like.',
  },
  the_magician: {
    path: '/cards/the-magician',
    title: 'The Magician Tarot Card Meaning: How to Begin | Codex Tarot',
    description:
      'The Magician in the Tarot de Marseille is a street conjurer at his table. What the picture shows, and what it says about love, work and a yes or no.',
    h1: 'The Magician, before the trick begins',
    alt: 'The Magician, card one of the Tarot de Marseille: a young man in a wide hat stands at a table of cups, dice and knives with a small wand in his hand',
    line: 'Everything on the table, nothing decided yet.',
    answer:
      'You have more to work with than you think, and it’s time to pick something up. The Magician is about beginnings, skill and nerve: the moment before the first move, with every tool in reach.',
    looks: [
      {
        look: 'His hands are here, and his eyes are elsewhere.',
        say: 'A conjurer looks away so that you will too. It’s part of the craft. It’s also what we do when we would like nobody to notice how unsure we are.',
      },
      {
        look: 'Cups, dice, a knife out of its sheath.',
        say: 'The bag is open and its contents are spread out. Nothing here is grand, and nothing is missing either. Make the same list for your own situation, with the small things included.',
      },
      {
        look: 'You can count three legs on the table.',
        say: 'The fourth must be somewhere outside the frame. He starts anyway. Many good beginnings have a leg you can’t see yet, and it helps to know which one.',
      },
      {
        look: 'The wand is no longer than his hand.',
        say: 'It does very little by itself. It tells everybody where to look. Before you ask for a bigger tool, ask what you would point at with this one.',
      },
    ],
    light:
      'A quick start and light hands. You try things, you learn by touching them, and people enjoy watching you discover what you can do.',
    shadow:
      'A talker with an empty bag. Ten beginnings and no second act. Or a trick that works so well that you can’t admit how it’s done.',
    asked: [
      {
        q: 'The Magician in love',
        a: 'There is charm in the air, and it’s fun. Enjoy the show, then look at the hands. Is somebody showing you who they are, or what they do well? If the performer is you, try one evening without the act.',
      },
      {
        q: 'The Magician at work',
        a: 'This card likes a first version, a pilot, a phone call made today. Lay out what you have before you ask for more. Then finish one piece of it, because the table is already full of things half begun.',
      },
      {
        q: 'The Magician for a yes or no',
        a: '“Yes, begin.” It says yes to the first move and has little to say about the tenth. Choose a start small enough to make this week.',
      },
    ],
    beside: [
      'One has unpacked his bag, and the other has just shouldered his. Do you need to set up here, or to get going?',
      'He has his tools out before he knows the trick. She has read the book and hasn’t said a word. Together they ask whether it’s time to try or time to study.',
      'They wear almost the same hat. Under one there are quick fingers, under the other a steady grip. Which of the two does this need from you?',
    ],
    history: [
      'Le Bateleur was a performer who set up his table in the street, with cups, dice and a crowd that watched its pockets. In the card game he was the lowest of the trumps, and any other could beat him. His Italian name, Il Bagatto, probably comes from a word for a trifle.',
      'He became a magus centuries later. In Pamela Colman Smith’s deck of 1909 he stands in robes, one arm raised to heaven, with a cup, a sword, a coin and a staff in front of him. In Marseille he is still working for his supper.',
    ],
    question: 'What could you start with what is already on the table?',
    act: 'Pick the smallest tool you have and use it before tonight.',
  },
  the_high_priestess: {
    path: '/cards/the-high-priestess',
    title: 'The High Priestess Tarot Card Meaning: Quiet Knowing | Codex Tarot',
    description:
      'The High Priestess is the Popess in the Tarot de Marseille. What the picture shows, and what it says about love, work, secrets and a yes or no.',
    h1: 'The High Priestess, and her open book',
    alt: 'The High Priestess, card two of the Tarot de Marseille: a woman in a papal tiara sits before a veil with an open book on her lap and looks to the side',
    line: 'What you know and haven’t said.',
    answer:
      'Something is ready to be known, and not quite ready to be told. The High Priestess is about study, silence and patience: letting a thing grow under cover until it can stand the daylight.',
    looks: [
      {
        look: 'The book is open, and she isn’t reading it.',
        say: 'Her eyes have gone to the side. Perhaps she knows the page by heart, or somebody has just come in. Knowing a thing and looking at it are two separate moments.',
      },
      {
        look: 'A veil hangs right behind her head.',
        say: 'It closes off whatever is at her back. You can take it as a secret, or simply as a door kept shut so that she can work. Does your own silence hide something, or protect it?',
      },
      {
        look: 'Her crown is too tall for the picture.',
        say: 'The tip slips past the upper line of the frame. She sits very still, and yet she doesn’t quite fit. Quiet people are often larger than the space they are given.',
      },
      {
        look: 'Both of her hands stay on the book.',
        say: 'She holds it low and tilted, where we can see that there is writing but can’t read a word. She isn’t denying that she knows. She lets you see that you would have to ask.',
      },
    ],
    light:
      'Deep patience. You study, you listen, you let an idea ripen, and when you finally speak, it’s worth the wait. Others trust you with things because they stay with you.',
    shadow:
      'Silence used as a wall. Research that never ends because an ending would have to be shown. Knowing exactly what is wrong and telling everybody except the person concerned.',
    asked: [
      {
        q: 'The High Priestess in love',
        a: 'There is something unsaid, and it isn’t always a bad thing. It may be a feeling that needs more time, or a question that has waited too long already. Tell the other person that the book exists, even if you don’t read it aloud.',
      },
      {
        q: 'The High Priestess at work',
        a: 'Read the contract. Learn the subject before you give an opinion on it. This card favours preparation, archives and work done out of sight, and it asks when you mean to show somebody the first page.',
      },
      {
        q: 'The High Priestess for a yes or no',
        a: '“You know already.” Notice the answer that came to you while you were still asking. If nothing came, there is a page you haven’t read yet.',
      },
    ],
    beside: [
      'She has read the book, and he has the tools on the table. Together they ask what your knowledge would look like if you put it to use.',
      'The same tiara, twice. He speaks to the people in front of him, and she keeps her page to herself. What would you teach, and what would you rather keep?',
      'Two cards that don’t explain themselves. She knows and stays silent, while the Moon makes noise in the dark. Is this a secret, or only a worry?',
    ],
    history: [
      'The French name is La Papesse, the Popess. In fifteenth-century Italy a woman in papal robes was a familiar way to paint the Church itself, though people have long linked her with the legend of a woman who became pope. No document settles it.',
      'She became the High Priestess in 1781, when a French writer who believed that the cards came from Egypt gave her a new title. Pamela Colman Smith’s 1909 card added two pillars and a moon at her feet. The open book is the older idea.',
    ],
    question: 'What have you understood that you haven’t told anyone?',
    act: 'Write it on a page and close the book on it for one night.',
  },
  the_empress: {
    path: '/cards/the-empress',
    title: 'The Empress Tarot Card Meaning: Giving Things Life | Codex Tarot',
    description:
      'The Empress in the Tarot de Marseille looks straight at you. What the picture shows, and what it says about love, work, creativity and a yes or no.',
    h1: 'The Empress, who looks right at you',
    alt: 'The Empress, card three of the Tarot de Marseille: a crowned woman faces us, with a golden eagle on the shield in her arm and a long sceptre on her shoulder',
    line: 'Ideas that want to be made.',
    answer:
      'Something in you wants to come out and take shape. The Empress is about creating: ideas, warmth, words, growth, sometimes faster than anybody planned. She is less concerned with whether it’s perfect than with whether it’s alive.',
    looks: [
      {
        look: 'She looks out of the card, straight at you.',
        say: 'Many figures in this deck look to one side. She meets your eyes, and there is no severity in it. If you came to talk about something you want to make, you already have her attention.',
      },
      {
        look: 'She holds the eagle the way you hold a child.',
        say: 'It’s the badge of an empire, and her arm goes round it. She has power and keeps it close and warm. Think of something you are proud of, and of how you carry it.',
      },
      {
        look: 'The sceptre leans on her like a garden tool.',
        say: 'The globe with its cross rests by her shoulder, and the other end is down in her lap. Authority doesn’t tire her, because she isn’t holding it up for anyone to see.',
      },
      {
        look: 'Behind her there is a throne, or a pair of wings.',
        say: 'The drawing lets you see both. She is seated and settled, and she looks as if she could rise at any moment. Good ideas often feel like that just before you say them.',
      },
    ],
    light:
      'Abundance that is shared. You say yes to an idea, you feed it, you let it be a little wild. People around you begin to make things too.',
    shadow:
      'Starting so much that nothing gets enough water. Charm that wants applause. Or looking after everybody’s garden while your own dries up.',
    asked: [
      {
        q: 'The Empress in love',
        a: 'Affection wants to be expressed here, in words, food, touch and plans. Say the nice thing out loud. If one of you gives all the warmth, ask what the other finds hard about receiving it, or about giving it back.',
      },
      {
        q: 'The Empress at work',
        a: 'It’s a good moment for drafts, pitches and anything that needs imagination. Make three versions instead of polishing one. Then let somebody patient help you choose, since choosing is where this card gets bored.',
      },
      {
        q: 'The Empress for a yes or no',
        a: '“Yes, let it grow.” She is generous with her yes. Ask as well who will look after it in three months’ time.',
      },
    ],
    beside: [
      'The same eagle on both shields. She has hers in her arms, and he has put his on the ground. Where does this need warmth, and where does it need a fence?',
      'One keeps the page to herself, and the other can’t wait to tell you. Is your idea still ripening, or is it overdue?',
      'Two women who give. The Empress gives shape, and the Star simply pours. Are you making something, or letting something go?',
    ],
    history: [
      'The oldest Empress we know was painted in the early 1440s for the Duke of Milan. She already has her crown, her sceptre and an eagle on her shield, which was the sign of the Holy Roman Empire. After the French Revolution one printer took all of that away and called her Grandmother.',
      'In the 1909 deck by Pamela Colman Smith she rests on cushions beside a field of ripe wheat, and the eagle has given way to the sign of Venus. In Marseille she still holds the empire, and only one small plant grows at her feet.',
    ],
    question: 'What wants to be made, even if it comes out crooked?',
    act: 'Give it twenty minutes today, and don’t tidy it afterwards.',
  },
  the_emperor: {
    path: '/cards/the-emperor',
    title: 'The Emperor Tarot Card Meaning: Holding Your Ground | Codex Tarot',
    description:
      'The Emperor in the Tarot de Marseille is about order, limits and a steady hand. What the picture shows, and what it says about love, work and a yes or no.',
    h1: 'The Emperor, at ease with his weight',
    alt: 'The Emperor, card four of the Tarot de Marseille: a bearded man in profile leans on his throne with crossed legs, a sceptre in his hand and an eagle shield on the ground',
    line: 'Solid ground, and who looks after it.',
    answer:
      'This wants a clear frame and somebody willing to hold it. The Emperor is about order, limits and responsibility: what you can rely on, what you will answer for, and how much of it you grip too tightly.',
    looks: [
      {
        look: 'He shows you only one side of his face.',
        say: 'He has his eyes on something ahead, and he lets you look at him while he does. Some people are easy to rely on and hard to read. Which side do you show when you are in charge?',
      },
      {
        look: 'He isn’t quite sitting, and isn’t standing either.',
        say: 'He leans back on the throne with his feet on the grass. He could get up in a second. Authority that has to stay in its chair is usually less sure of itself.',
      },
      {
        look: 'One leg is crossed over the other.',
        say: 'In old pictures a man of rank could sit this way, and so could a judge. It looks relaxed, and it also takes balance. Look at what keeps your own calm in place.',
      },
      {
        look: 'The shield is on the ground, within reach.',
        say: 'Nobody is attacking, so he has put it down. It still faces outwards. You can lower your guard and know exactly where you left it.',
      },
    ],
    light:
      'A steady hand. You keep your word, you say where the limits are, and people can relax because they know what to expect from you.',
    shadow:
      'Control for its own sake. Rules that have outlived their reasons. Or waiting for a strong person to come and sort it out, when the chair has been yours for years.',
    asked: [
      {
        q: 'The Emperor in love',
        a: 'Somebody here offers safety, and probably shows love by repairing things. It counts. Ask whether there is room to be unsure in this house, too. If you are single, ask what you would no longer negotiate.',
      },
      {
        q: 'The Emperor at work',
        a: 'Agree on who decides, by when, and with what money. This card is fond of contracts, budgets and clear roles. If nobody is steering, you might have to. If everybody is, somebody has to stop.',
      },
      {
        q: 'The Emperor for a yes or no',
        a: '“Yes, on clear terms.” Say what the terms are before you begin, and put them in writing if other people are involved.',
      },
    ],
    beside: [
      'One eagle between two people. She keeps it near her heart, and he keeps it by his foot. What needs your affection here, and what needs a decision?',
      'One looks after the land, and the other after the meaning. Do you need a rule, or a reason to follow it?',
      'He has found his place, and the other has just set out from his. Together they ask whether you want to build here or move on.',
    ],
    history: [
      'For most of the life of this card there was a real Holy Roman Emperor somewhere in Europe, and players knew whose eagle that was. In Bologna in 1725 a papal official had the Emperor taken out of the deck, along with the Empress, the Popess and the Pope. Four Moorish kings took their places.',
      'Pamela Colman Smith turned him to face us in 1909, in armour, on a stone throne among bare mountains. The older Emperor sits outdoors with grass at his feet, and he seems to enjoy it.',
    ],
    question: 'What are you willing to be responsible for here?',
    act: 'Name one limit in a single sentence, without an apology.',
  },
  the_pope: {
    path: '/cards/the-hierophant',
    title: 'The Hierophant Tarot Card Meaning: The Pope | Codex Tarot',
    description:
      'The Hierophant is the Pope in the Tarot de Marseille: teaching, trust and advice. What the picture shows, and what it says about love, work and a yes or no.',
    h1: 'The Pope, also called the Hierophant',
    alt: 'The Pope, card five of the Tarot de Marseille: an old man in a tiara raises his hand in blessing over two small figures seen from behind',
    line: 'Good advice, and who it comes from.',
    answer:
      'Somebody has something to teach, and somebody has to decide whether to listen. The Pope, or Hierophant, is about advice, tradition and trust: what is handed down to you, and what you hand on.',
    looks: [
      {
        look: 'He blesses with one hand and looks elsewhere.',
        say: 'Two people are in front of him, and his eyes go past them. He may be thinking of something larger, or he may have done this many times today. Good advice is also a matter of attention.',
      },
      {
        look: 'There is a cross on the back of each glove.',
        say: 'He speaks for something bigger than himself, and he wears its sign. It’s fair to ask anyone who advises you: whose words are these, and what do you say when the gloves are off?',
      },
      {
        look: 'One hand below goes up, the other goes down.',
        say: 'The two listeners have heard the same sentence. One reaches up for it, and the other seems to let it fall. You have probably done both with the same piece of advice.',
      },
      {
        look: 'We see the listeners only from behind.',
        say: 'They have no faces, so there is room for yours. Stand where they stand for a moment. What did you come to hear, and from whom?',
      },
    ],
    light:
      'Knowledge passed on with kindness. You explain without looking down on anyone, and you can still sit in the front row and learn.',
    shadow:
      'A sermon where a question was needed. Doing the right thing because somebody is watching. Looking for permission from people who will never give it.',
    asked: [
      {
        q: 'The Pope in love',
        a: 'Promises, families and the way things are done all have a chair at this table. Which of those customs would you choose for yourselves? A conversation with somebody you both trust may help more than another one at midnight.',
      },
      {
        q: 'The Pope at work',
        a: 'Find the person who has done this before and ask them well. If that person is you, teach it. The card is good for training, mentors and clear explanations, and less good for anything that must break the rules by Friday.',
      },
      {
        q: 'The Pope for a yes or no',
        a: '“Yes, if you still believe in it.” The usual answer is close at hand. Check that it’s yours before you repeat it.',
      },
    ],
    beside: [
      'One tiara reads in silence, and the other speaks to a room. Together they ask whether you need to understand this first or tell somebody about it.',
      'Advice from above, and then a crowd with its hands on you. Whose approval are you really waiting for?',
      'Two old men who know a great deal. One has listeners and pillars, the other has a lamp and nobody. Who would you rather ask?',
    ],
    history: [
      'He is Le Pape in every Marseille deck, and he caused trouble. Catholics could find it disrespectful to play cards with the Pope, and Protestants had no wish to hold him. In Besançon the printers put Jupiter in his place, and in Flanders they chose Bacchus.',
      'The name Hierophant, a priest of the ancient Greek mysteries, came from French occultists. The English deck of 1909 by Pamela Colman Smith made it famous, with the Pope facing us between two grey pillars. The two listeners are there in both.',
    ],
    question: 'Whose advice are you following, and did you choose it?',
    act: 'Thank one good teacher today, in your head or in a message.',
  },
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
  the_chariot: {
    path: '/cards/the-chariot',
    title: 'The Chariot Tarot Card Meaning: Moving Forward | Codex Tarot',
    description:
      'The Chariot in the Tarot de Marseille has a proud driver and no reins. What the picture shows, and what it says about love, work and a yes or no.',
    h1: 'The Chariot, driven without any reins',
    alt: 'The Chariot, card seven of the Tarot de Marseille: a crowned driver stands under a canopy behind two blue horses, with a face on each shoulder',
    line: 'You are moving. Who is steering?',
    answer:
      'There is energy to go forward, and people can see it. The Chariot is about drive, success and direction: how good it feels to move, and whether you chose the road or were simply carried along it.',
    looks: [
      {
        look: 'There are no reins anywhere in the picture.',
        say: 'One hand has the sceptre and the other rests at his belt. Either he trusts the horses completely, or he hasn’t noticed. When things go well, it’s hard to tell those two apart.',
      },
      {
        look: 'The horses step apart and look the same way.',
        say: 'Their legs would tear the cart in two, and their eyes agree. Parts of you can pull in different directions and still want the same thing. Look for what they are both looking at.',
      },
      {
        look: 'He has a face on each of his shoulders.',
        say: 'One looks up and the other looks out. They might be old moods, or voices from home. Even the person at the front of a parade doesn’t travel alone.',
      },
      {
        look: 'Curtains above, and four posts around him.',
        say: 'It’s a fine place to be seen from, and also a small room. Success can be both. Can you still climb down when you want to talk to someone?',
      },
    ],
    light:
      'Confidence that carries other people along. You know what you want this year, you go and get it, and you wave on the way past.',
    shadow:
      'Speed instead of direction. Winning an argument you no longer care about. Or a splendid front, with somebody rather lonely standing behind it.',
    asked: [
      {
        q: 'The Chariot in love',
        a: 'Somebody is making a move, and it’s flattering. Ask whether there is room for two in that chariot, and whether the other person was asked where they would like to go. If you are waiting at the side of the road, wave.',
      },
      {
        q: 'The Chariot at work',
        a: 'Take the trip, the promotion, the launch. The wind is behind you. Write down why you wanted it before you set out, because applause is loud and reasons are quiet.',
      },
      {
        q: 'The Chariot for a yes or no',
        a: '“Yes, go.” It’s one of the clearest answers in the deck about moving. It leaves the direction to you, so say the destination out loud first.',
      },
    ],
    beside: [
      'One leans on his throne, and the other has put a throne on wheels. Is this the time to settle something or to set it rolling?',
      'The next card in the deck. After the parade comes a woman with a pair of scales, who asks what it cost. What would you tell her?',
      'He has nothing in his hands to steer with, and she has a lion’s mouth in hers. Together they ask how you treat the force that carries you.',
    ],
    history: [
      'Italian cities of the fifteenth century loved a parade. Decorated floats rolled past with virtues, heroes and captives on board, and they were called triumphs, which is also where the word trump comes from. This card is one of those floats. On some early cards the rider is a woman.',
      'The letters on the front belong to whoever made the cards, so they change from one deck to the next. In Pamela Colman Smith’s version of 1909 the horses became two sphinxes, one black and one white. There are no reins there either.',
    ],
    question: 'Where would you go if nobody were watching the parade?',
    act: 'Tell one person the destination, in fewer than ten words.',
  },
  justice: {
    path: '/cards/justice',
    title: 'Justice Tarot Card Meaning: Honesty and Balance | Codex Tarot',
    description:
      'Justice in the Tarot de Marseille looks you in the eye, her scales slightly off. What the picture shows, and what it says about love, work and a yes or no.',
    h1: 'Justice, who looks you in the eye',
    alt: 'Justice, card eight of the Tarot de Marseille: a crowned woman faces us with an upright sword in one hand and a pair of scales in the other',
    line: 'An honest look, and then a decision.',
    answer:
      'It’s time to look at things as they are and decide. Justice is about balance, honesty and consequences: what is fair, what you owe, and what you are ready to cut because it no longer holds.',
    looks: [
      {
        look: 'Nothing covers her eyes. They are on you.',
        say: 'You may expect a blindfold, and there isn’t one. She judges by looking. It’s an uncomfortable gaze only for as long as you hope to be seen as something else.',
      },
      {
        look: 'The scales don’t hang perfectly level.',
        say: 'One side is a little lower, and she doesn’t seem worried by it. Real balance is full of small corrections. Being fair doesn’t have to mean giving everybody exactly half.',
      },
      {
        look: 'The sword stands straight up, close to her side.',
        say: 'She isn’t swinging it. It’s there so that a decision can be made and then kept. First she weighs, then she cuts, and the order matters.',
      },
      {
        look: 'A thick braid lies around her neck.',
        say: 'It could be a jewel, her own hair, or a rope. Whoever judges wears the rule as well. Before you apply yours to somebody else, try it on.',
      },
    ],
    light:
      'Clear eyes and clean hands. You say what happened, your own part included, and you decide without cruelty. Afterwards everybody can sleep.',
    shadow:
      'Keeping score. Perfection that lets nobody pass, yourself least of all. Or a cold verdict on something that called for an embrace.',
    asked: [
      {
        q: 'Justice in love',
        a: 'Look at what each of you gives and what each of you gets, and do it together. The sums won’t come out equal, and they needn’t. What hurts is usually a thing that one person has counted for years without telling the other.',
      },
      {
        q: 'Justice at work',
        a: 'Contracts, pay, credit for work done: put them on the table and be exact. This card likes facts and dates. If you made a mistake, correcting it early is the cheapest way.',
      },
      {
        q: 'Justice for a yes or no',
        a: '“What do the facts say?” List them on two sides of a page, and leave the feelings for later. One of the two sides will be heavier, and you will see it.',
      },
    ],
    beside: [
      'Movement, then measure. He wants to know how fast, and she wants to know at what price. Which of them have you been avoiding?',
      'She sits upright and he hangs upside down, and both of them are calm. Have you judged this from every side, including his?',
      'Hands everywhere, and then a sword that keeps its distance. If you had to be fair to all of them, yourself among them, what would you decide?',
    ],
    history: [
      'Together with Strength and Temperance she is one of three old virtues in the deck. The place they hold in the order has moved about. An Italian list from around 1500 puts Justice almost at the very end, next to the Judgement and the World, where the final accounts are settled.',
      'In Marseille she is number eight. English occultists swapped her with Strength to suit their star signs, and in the 1909 deck by Pamela Colman Smith she is number eleven. If two books disagree about her number, this is why.',
    ],
    question: 'What would you decide if you had to explain it kindly?',
    act: 'Write down your own part in it first, in one line.',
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
  the_wheel_of_fortune: {
    path: '/cards/wheel-of-fortune',
    title: 'Wheel of Fortune Tarot Card Meaning: Up and Down | Codex Tarot',
    description:
      'The Wheel of Fortune in the Tarot de Marseille has a handle and nobody turning it. What the picture shows, and what it says about love, work and a yes or no.',
    h1: 'The Wheel of Fortune, and its handle',
    alt: 'The Wheel of Fortune, card ten of the Tarot de Marseille: one creature goes down a wheel, one climbs up, and a crowned one sits on top with a sword, above water',
    line: 'What goes round, and what you hold.',
    answer:
      'Something is turning, up or down, and you are closer to the middle of it than you would like. The Wheel is about cycles and changes of luck, and about the place from which you can watch them without getting dizzy.',
    looks: [
      {
        look: 'There is a handle, and nobody is turning it.',
        say: 'It sticks out on the right, at a good height for a hand. The card doesn’t say whose. Perhaps this is luck. Perhaps it’s a habit that you set going yourself, a long time ago.',
      },
      {
        look: 'The one on top has a crown and a sword.',
        say: 'The seat is a plank laid across the highest point. From up there it feels permanent. Whoever holds that place seems to know better, and keeps the sword out.',
      },
      {
        look: 'One is going down while the other climbs up.',
        say: 'The one on the way down looks at us, head first and quite calm. The one on the way up looks only at the top. Which of the two have you been lately?',
      },
      {
        look: 'The whole machine stands on moving water.',
        say: 'Heavy beams, a solid frame, and under them only waves. You can build things well and still not control what they float on. That isn’t a reason to stop building.',
      },
    ],
    light:
      'A sense of timing. You take the good stretch without thinking that you have earned it for ever, and you go through the bad one knowing that it has another side.',
    shadow:
      'The same row, the same type of person, the same Monday. Blaming luck for a pattern. Or holding on so tightly at the top that you can’t enjoy the view.',
    asked: [
      {
        q: 'The Wheel of Fortune in love',
        a: 'You may recognise this moment, because you have been here before. The people change and the scene repeats. Find the line that you always say in it, and try another one. If things are simply changing, let them turn before you judge them.',
      },
      {
        q: 'The Wheel of Fortune at work',
        a: 'Markets, seasons and bosses go round. Save something when you are up, and make calls when you are down. If the same problem comes back every six months, look for the handle.',
      },
      {
        q: 'The Wheel of Fortune for a yes or no',
        a: '“It’s still turning.” The answer today might differ from the answer next month. Ask what part of this depends on you, and put your question about that.',
      },
    ],
    beside: [
      'The card before this one in the deck. An old man has seen many wheels turn, and he holds up a lamp. What does your experience say about this one?',
      'The next card in the deck. After three animals on a wheel, a woman takes one gently by the mouth. What could you take hold of here?',
      'Two circles. On one of them everybody climbs or falls, and in the middle of the other somebody dances. How would you get to the centre?',
    ],
    history: [
      'The Wheel is much older than the cards. Medieval artists painted it in books and churches, with four people around it who say in Latin: I shall reign, I reign, I have reigned, I have no kingdom. The earliest tarot cards, made in Milan around 1450, still show human figures on it.',
      'After about 1500 the people turned into animals, which says something about ambition. In Pamela Colman Smith’s 1909 version the wheel floats among clouds, with four winged creatures reading in the corners. The handle is gone.',
    ],
    question: 'What keeps coming round, and where is your hand in it?',
    act: 'Think of the last time this happened, and note what you did.',
  },
  strength: {
    path: '/cards/strength',
    title: 'Strength Tarot Card Meaning: A Calm Hand | Codex Tarot',
    description:
      'Strength in the Tarot de Marseille is a woman with her hands in a lion’s mouth. What the picture shows, and what it says about love, work and a yes or no.',
    h1: 'Strength, with her hands on the lion',
    alt: 'Strength, card eleven of the Tarot de Marseille: a woman in a wide hat calmly holds the mouth of a lion that leans against her',
    line: 'A lion, and a very calm hand.',
    answer:
      'There is something powerful here, and it doesn’t need to be beaten. Strength is about the way you handle your own force: anger, desire, courage, hunger. You can hold it without crushing it, and without letting go.',
    looks: [
      {
        look: 'Her fingers are right in the lion’s mouth.',
        say: 'We can’t tell whether she is opening it or closing it. She may be helping the lion to roar, or asking it to wait. Both are ways of being strong, on different days.',
      },
      {
        look: 'She isn’t looking at what her hands do.',
        say: 'Her head is turned away, quite at ease. You can only do that with something you know well. Which of your own lions could you handle with your eyes elsewhere?',
      },
      {
        look: 'The lion leans against her skirt.',
        say: 'It’s big, and it stays. Nothing ties it to her. It might be the closest thing to trust in the whole deck, and it was surely not built in one afternoon.',
      },
      {
        look: 'One bare foot shows below her skirt.',
        say: 'All that fine cloth, and her toes are on the earth. Before you deal with something that has teeth, feel where you are standing.',
      },
    ],
    light:
      'Courage with soft hands. You can be angry without breaking things and afraid without running. What you feel becomes something you can use.',
    shadow:
      'Forcing yourself, and calling it discipline. Swallowing a roar until it turns into a headache. Or poking the lion because you miss the noise.',
    asked: [
      {
        q: 'Strength in love',
        a: 'Desire, jealousy and temper are all in the room, and that isn’t a problem in itself. Say what the lion wants before it says so for you. With somebody else’s lion, go slowly, and don’t take on an animal that bites.',
      },
      {
        q: 'Strength at work',
        a: 'You have more energy for this than you admit. Give it one task instead of five. In a tense meeting, the person with the lowest voice is often the one holding the lion.',
      },
      {
        q: 'Strength for a yes or no',
        a: '“Yes, without forcing it.” If it only works when you push with all your weight, wait. If it feels alive and a little frightening, you are probably close.',
      },
    ],
    beside: [
      'Almost the same hat, ten numbers later. He plays with small objects, and she has a living thing in her hands. What has become serious since you started?',
      'Luck turns by itself, and she takes hold of what is in front of her. Together they separate what happens to you from what you do with it.',
      'The next card in the deck. First hands that hold a lion, then hands that nobody can see. Does this need your effort, or a pause?',
    ],
    history: [
      'The virtue of Fortitude had two pictures in fifteenth-century Italy: a woman with a broken column, and somebody with a lion. A card painted for the Duke of Milan around 1440 already shows a woman opening a lion’s jaws. That is the one which travelled to France and stayed.',
      'In Marseille she is number eleven. English occultists exchanged her number with that of Justice, so in the 1909 deck drawn by Pamela Colman Smith she is number eight, with a chain of flowers and a figure of eight floating over her head. The hat brim here has a similar curve.',
    ],
    question: 'What would your anger say if you let it speak softly?',
    act: 'Put both feet on the floor and breathe out before you answer.',
  },
  the_hanged_man: {
    path: '/cards/the-hanged-man',
    title: 'The Hanged Man Tarot Card Meaning: A Real Pause | Codex Tarot',
    description:
      'The Hanged Man in the Tarot de Marseille is about a pause and a new angle. What the picture shows, and what it says about love, work and a yes or no.',
    h1: 'The Hanged Man, and his calm face',
    alt: 'The Hanged Man, card twelve of the Tarot de Marseille: a young man hangs by one foot between two trees, hands behind his back, with a calm face',
    line: 'A pause, and another way to look.',
    answer:
      'You can’t move this forward right now, and there may be something to see from here. The Hanged Man is about a pause, whether you chose it or not, and about looking at the same life the other way up.',
    looks: [
      {
        look: 'His face is calm, and his eyes are open.',
        say: 'He could be in pain, and he doesn’t look it. He seems to be thinking. Turn the card round for a moment, and he looks almost like somebody waiting for a friend.',
      },
      {
        look: 'Only one of his feet is tied.',
        say: 'The other leg is free, and he has folded it behind the first one as if he were dancing. Even when you are stuck, some part of you isn’t. What could that part do?',
      },
      {
        look: 'You can’t see what his hands are doing.',
        say: 'They are behind his back. They may be tied, or he may have put them there himself. It’s a good question to ask of any pause: are you being kept from acting, or are you choosing not to?',
      },
      {
        look: 'The branches were cut, and the cuts are red.',
        say: 'Both trees have lost all of their arms, and the wood still looks alive. Something was given up to make this space. It’s worth remembering what it was.',
      },
    ],
    light:
      'Rest that changes how you see. You stop pushing, you listen, you let other people go first, and the answer turns up while you aren’t chasing it.',
    shadow:
      'Waiting as a way of life. Suffering that you quietly show to everybody. Or giving up things that nobody asked you for, and then sending the bill.',
    asked: [
      {
        q: 'The Hanged Man in love',
        a: 'Nothing is happening, and it feels like an answer. It may only be a pause. Ask what you see now that you couldn’t see while you were chasing. If you have been hanging there for somebody for a long time, look up: it’s one knot.',
      },
      {
        q: 'The Hanged Man at work',
        a: 'A reply doesn’t come, a project is on hold. Use the time to look at it from the client’s side, or the opposite side. Don’t offer another sacrifice just to feel busy.',
      },
      {
        q: 'The Hanged Man for a yes or no',
        a: '“Not now.” It isn’t a refusal. The question itself may look different after a week, so turn it upside down and see whether you still want to ask it.',
      },
    ],
    beside: [
      'She holds on, and he lets himself hang. Two kinds of courage. Which one is harder for you at the moment?',
      'The next card in the deck. After the pause, the field is cleared. What has become ripe while you were waiting?',
      'Turn one of them round and compare the legs. It’s nearly the same pose, tied by one foot or dancing on one foot. How far is it from here to there?',
    ],
    history: [
      'In fifteenth-century Italy this card was called the Traitor. Cities had men who betrayed them painted on public walls, hanging by one foot, for everyone to see. Some of the early cards put bags of money in his hands, perhaps for Judas.',
      'The French card dropped the accusation and called him simply Le Pendu, the Hanged Man. Pamela Colman Smith gave him a halo in 1909. In Marseille he has no halo and no crime, only a good jacket with its buttons done up.',
    ],
    question: 'What can you see from here that you missed before?',
    act: 'Leave one thing unanswered until tomorrow, on purpose.',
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
  temperance: {
    path: '/cards/temperance',
    title: 'Temperance Tarot Card Meaning: Mixing With Care | Codex Tarot',
    description:
      'Temperance in the Tarot de Marseille is an angel who pours water between two jugs. What the picture shows, and what it says about love, work and a yes or no.',
    h1: 'Temperance, and the water that flows sideways',
    alt: 'Temperance, card fourteen of the Tarot de Marseille: a winged woman with a red flower on her brow pours water from one jug to another',
    line: 'Two things, slowly becoming one mixture.',
    answer:
      'Go gently, and let the two things meet. Temperance is about mixing, healing and finding the right measure: a little of this, a little of that, tasted often, until it becomes something you can live with.',
    looks: [
      {
        look: 'The water flows almost sideways between the jugs.',
        say: 'Real water wouldn’t do that. In her hands it does, and none of it is spilled. Some things that sound impossible on paper work quite well when somebody does them with patience.',
      },
      {
        look: 'A red flower grows just above her forehead.',
        say: 'It has five round petals, and it sits where a thought would be. She isn’t only being careful. Something in her head is in bloom while her hands do the slow work.',
      },
      {
        look: 'Her dress is half blue and half red.',
        say: 'The two colours meet down the middle, and neither has won. If you are trying to become only one of two things, look at how well she wears both.',
      },
      {
        look: 'She has wings, and stands on the ground.',
        say: 'They are folded behind her as if she had just come in. Whatever help looks like in your life, it may be this ordinary: somebody who arrives, stays, and pours.',
      },
    ],
    light:
      'Kindness in small doses. You find the tone that lets people talk to each other, you recover at your own speed, and you know when something is enough.',
    shadow:
      'Lukewarm everything. Smoothing over a quarrel that needed to happen. Or pouring the same water back and forth for months and calling it progress.',
    asked: [
      {
        q: 'Temperance in love',
        a: 'Two people learn each other’s temperature here. It’s slow, and it goes well. After a hurt, small gestures do more than a great speech. Watch only that one jug isn’t always the one that pours.',
      },
      {
        q: 'Temperance at work',
        a: 'Bring the two departments, or your two careers, to the same table. The card likes tests, adjustments and steady hours. You don’t have to choose this month, so mix a little and taste it.',
      },
      {
        q: 'Temperance for a yes or no',
        a: '“Yes, little by little.” Take a tenth of the step and see how it feels. If that goes down well, take the next tenth.',
      },
    ],
    beside: [
      'The card before this one in the deck. First the clearing, then the water. Have you given the ground some time to drink?',
      'Both of them have two jugs. One keeps the water going between them, and the other gives it all away. Do you need to recover, or to be generous?',
      'One measures with scales and a sword, the other with her wrists. Together they ask whether this needs a ruling or a conversation.',
    ],
    history: [
      'Temperance was a virtue long before she was a card, and the picture was easy to understand. Wine was usually drunk mixed with water, and a person of good sense knew how much. In early Italian cards she is a woman with two jugs and no wings. The wings came later, on the way to Marseille.',
      'In the 1909 deck drawn by Pamela Colman Smith the angel has one foot on land and one in a pool, with a path leading to a bright light. The Marseille angel offers no path. She is busy with what is in her hands.',
    ],
    question: 'What two parts of you could share the same glass?',
    act: 'Do one thing today at half the speed you usually would.',
  },
  the_devil: {
    path: '/cards/the-devil',
    title: 'The Devil Tarot Card Meaning: What Has a Hold on You | Codex Tarot',
    description:
      'The Devil in the Tarot de Marseille is about desire, attachment and loose ropes. What the picture shows, and what it says about love, work and a yes or no.',
    h1: 'The Devil, and the very loose rope',
    alt: 'The Devil, card fifteen of the Tarot de Marseille: a winged figure with a torch puts out its tongue above two small horned figures tied by a loose rope',
    line: 'What you want, and what holds you.',
    answer:
      'Something has a hold on you, and part of you enjoys it. The Devil is about desire, attachment and the deals we make with ourselves. It’s a card with a lot of energy in it, and it’s no sign that evil is on its way.',
    looks: [
      {
        look: 'It puts its tongue out at whoever is looking.',
        say: 'It’s hard to stay solemn in front of that face. Shame likes a serious audience. Whatever you hardly dare to look at may lose some of its size if you allow yourself to laugh.',
      },
      {
        look: 'The ropes around their necks are quite loose.',
        say: 'Either of them could slip out. Their hands are behind their backs, and nobody holds the other end. So the interesting question isn’t who tied them. It’s what they get from staying.',
      },
      {
        look: 'It holds up a torch in one hand.',
        say: 'It’s dark down here, and this is the only light. Desire shows you things about yourself that good behaviour never will. You can look at them without obeying.',
      },
      {
        look: 'Both of the ropes go through the same ring.',
        say: 'Each one is tied to the same place, and so they are tied to each other. Some bonds are made of what two people don’t say to anyone else. Who shares your ring?',
      },
    ],
    light:
      'Honest appetite. You admit what you want, money, touch, recognition, and it stops running you from behind the curtain. A great deal of creative force lives here.',
    shadow:
      'One more time, and then never again. A bond that feeds on jealousy, or a deal that costs a bit more every month. Pretending that you have no choice, because having one would be work.',
    asked: [
      {
        q: 'The Devil in love',
        a: 'Attraction is strong, and it can be wonderful. Ask what happens when it’s switched off for a week: do you miss the person, or only the pull? If you are afraid to leave or to say no, talk to somebody you trust about it, outside the rope.',
      },
      {
        q: 'The Devil at work',
        a: 'Good money, a big name, a brilliant boss who calls at eleven at night. Something keeps you there. Work out its price in hours of sleep. The card is also good for ambition, as long as you say out loud that you have some.',
      },
      {
        q: 'The Devil for a yes or no',
        a: '“You want it to be yes.” That is useful information, and it isn’t an answer yet. Ask what you would have to hide if you said yes, and from whom.',
      },
    ],
    beside: [
      'Three figures again, with somebody above them. One card has an arrow, and the other has a rope. Is this love, or something that feels a lot like it?',
      'Two pairs, and in both of them each one wears something round the neck. In the Sun they touch each other. In the Devil they are only tied. What would bring you from here to there?',
      'The card before this one in the deck. She measures every drop, and it lights a torch. How much of this is enough for you?',
    ],
    history: [
      'No hand-painted Devil from the fifteenth century has survived. The most complete of those decks has lost both its Devil and its Tower. The first ones we can see are printed, and they look more mischievous than frightening. In Marseille the horns seem to be part of a hat.',
      'In Pamela Colman Smith’s deck of 1909 the two figures became a man and a woman in chains, like Adam and Eve after everything went wrong. Their chains are loose as well. It’s the one detail that the two decks clearly agree on.',
    ],
    question: 'What do you get from the thing you complain about?',
    act: 'Say it to yourself plainly once, without a sermon after it.',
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
  the_star: {
    path: '/cards/the-star',
    title: 'The Star Tarot Card Meaning: Hope and Openness | Codex Tarot',
    description:
      'The Star in the Tarot de Marseille kneels under the open sky and pours. What the picture shows, and what it says about love, work, hope and a yes or no.',
    h1: 'The Star, with nothing left to hide',
    alt: 'The Star, card seventeen of the Tarot de Marseille: a naked woman kneels by a river and pours water from two jugs under eight stars',
    line: 'Hope, and water given without counting.',
    answer:
      'You can put your guard down here. The Star is about hope, openness and giving what you have: a quiet stretch after something hard, when you find your place again and stop pretending to be someone else.',
    looks: [
      {
        look: 'She empties both jugs and keeps nothing back.',
        say: 'One stream goes into the river, which has plenty of water already. She doesn’t seem to mind. Some gifts aren’t meant to be efficient. They are how you find out that you have enough.',
      },
      {
        look: 'She wears nothing, and nobody is staring.',
        say: 'There is no shame in this picture and no show either. She is simply busy. Think of a place where you could be seen exactly as you are, and of how your shoulders would feel there.',
      },
      {
        look: 'One knee is down on the edge of the water.',
        say: 'She has chosen this spot and made herself low. You could call it rest, or respect. After a long time of standing up for yourself, kneeling somewhere good is a relief.',
      },
      {
        look: 'A small black bird has found a tree.',
        say: 'It’s the only dark thing in the picture, and it’s about to sing, or to leave. Even the clearest night has one thing in it you hadn’t planned. You can leave it there.',
      },
    ],
    light:
      'Trust that doesn’t need proof first. You give your time or your talent because it’s there, and you sleep well. Others grow calmer when they are near you.',
    shadow:
      'Pouring until you are empty, and calling it love. Wishing on a star instead of making the call. Showing everything to someone who hasn’t earned it.',
    asked: [
      {
        q: 'The Star in love',
        a: 'It’s safe to be simple here. Say what you feel before you have made it clever. After a break or a bad year, the card speaks of softness that comes back. Choose somebody who notices that you are giving.',
      },
      {
        q: 'The Star at work',
        a: 'Share what you know and don’t guard it. Work that is useful to others will suit you now, and so will a place near water, a garden or a window. Do write down your price, since you might forget to mention it.',
      },
      {
        q: 'The Star for a yes or no',
        a: '“Yes, with an open hand.” Do it because you want to give it. If you would only do it to get something back, think about that first.',
      },
    ],
    beside: [
      'The card before this one in the deck. Walls first, and then a sky without any. What don’t you have to rebuild?',
      'Four jugs between them. Temperance saves the water, and the Star lets it go. Which of them have you been for the people around you?',
      'The next card in the deck. The same sky, and a different feeling: here somebody trusts it, and there two dogs howl at it. What has changed, the night or you?',
    ],
    history: [
      'The earliest Stars have no kneeling woman. On the Italian cards of the fifteenth century somebody reaches up to take a star by hand, or astronomers point at one. A sheet of uncut cards from about 1500 has the first figure we know who kneels and pours from two jars.',
      'It’s one of the few cards that hardly changed on their way into the English deck of 1909. Pamela Colman Smith kept the woman, the two jugs, the eight stars and the bird in the tree.',
    ],
    question: 'Where can you be seen without having to explain yourself?',
    act: 'Give something small away today, and don’t mention it.',
  },
  the_moon: {
    path: '/cards/the-moon',
    title: 'The Moon Tarot Card Meaning: Fears and Intuition | Codex Tarot',
    description:
      'The Moon in the Tarot de Marseille is about doubt, dreams and what you half see. What the picture shows, and what it says about love, work and a yes or no.',
    h1: 'The Moon, and everything it half shows',
    alt: 'The Moon, card eighteen of the Tarot de Marseille: two dogs howl under a moon in profile while a crayfish lies in a pool below',
    line: 'What you half see in the dark.',
    answer:
      'You can feel something, and you can’t see it clearly yet. The Moon is about intuition, doubt, dreams and old fears. What you sense may well be real. Its size is hard to judge in this light.',
    looks: [
      {
        look: 'Something with claws lies still in the pool.',
        say: 'It’s right in the middle, and the dogs haven’t noticed it. The thing that worries you on the surface may not be the one that moves underneath. This one is old, and it’s in no hurry.',
      },
      {
        look: 'Two dogs make all of the noise.',
        say: 'They might be friends, or about to fight. They howl because the light is strange. Listen to your own alarm in the same way: it’s honest, and it doesn’t explain a thing.',
      },
      {
        look: 'The moon turns its face to one side.',
        say: 'It’s awake, and it isn’t looking at anybody below. You may be reading a great deal into a silence that has nothing to do with you.',
      },
      {
        look: 'Two towers stand there, and nobody is in sight.',
        say: 'They mark a way through, and they don’t tell you what is behind. Other people have built here before you. You aren’t the first to cross this at night.',
      },
    ],
    light:
      'A fine ear for what isn’t said. You notice moods, you remember dreams, you let yourself not know for a while. Many good songs come from here.',
    shadow:
      'Writing a whole novel from one unanswered message. Going back to an old fear because it’s familiar. Letting others guess what is wrong, night after night.',
    asked: [
      {
        q: 'The Moon in love',
        a: 'You are filling in gaps. Some of what you feel comes from this person, and some of it from the last one, or from home. Ask one simple question in daylight, and believe the answer until you have a reason not to.',
      },
      {
        q: 'The Moon at work',
        a: 'The information is incomplete, and everybody senses it. Don’t sign tonight. Ask for the figures in writing. If your work is creative, stay a little longer, because this is where the odd, good ideas live.',
      },
      {
        q: 'The Moon for a yes or no',
        a: '“You can’t see enough yet.” Wait for the light to change, or go and find a lamp. Ask yourself what the fear would say if it had to be brief.',
      },
    ],
    beside: [
      'The card before this one in the deck. The same night, first with trust and then with doubt. What did you know a while ago that you have stopped believing?',
      'The next card in the deck. Night, then morning. What do you expect to look smaller when the sun is up?',
      'Many shadows, and one small lamp. He can’t light up the whole landscape either, so he chooses. Where would you point it first?',
    ],
    history: [
      'Fifteenth-century painters had other ideas for this card. Some showed astronomers at work with their instruments, and the most famous Milanese deck has a woman who holds the crescent in her hand, probably the goddess Diana. The dogs, the towers and the crayfish came with the French cards.',
      'Nobody has a convincing explanation for the coloured drops. In Pamela Colman Smith’s version of 1909 a path runs from the pool to the mountains, between the two towers. In Marseille you have to find the way yourself.',
    ],
    question: 'What are you sure of here, and what have you imagined?',
    act: 'Make two short lists, and look at them again after breakfast.',
  },
  the_sun: {
    path: '/cards/the-sun',
    title: 'The Sun Tarot Card Meaning: Warmth and Company | Codex Tarot',
    description:
      'The Sun in the Tarot de Marseille shines on two people who reach for each other. What the picture shows, and what it says about love, work and a yes or no.',
    h1: 'The Sun, and the two who share it',
    alt: 'The Sun, card nineteen of the Tarot de Marseille: under a large sun with a face, two young figures touch each other in front of a low wall',
    line: 'Warmth, and somebody to share it with.',
    answer:
      'Things are clearer here, and you don’t have to be alone with them. The Sun is about warmth, trust and doing something together: being seen in full daylight by somebody, and finding that it feels good.',
    looks: [
      {
        look: 'Each of them has a hand on the other.',
        say: 'One touches a chest and the other a neck. It could be comfort, help or the start of a game. Support doesn’t always announce itself. Sometimes it’s only a hand that stays.',
      },
      {
        look: 'The sun looks straight ahead, at everybody.',
        say: 'The Moon before it showed us only a profile. This face hides nothing, and it has no favourites. What would you say today if you were sure of being met like that?',
      },
      {
        look: 'Behind them there is a low wall.',
        say: 'It’s finished, and it comes up to the hip. They have a border at their backs and the open in front of them. Where did somebody build a small wall so that you could play?',
      },
      {
        look: 'Some of the rays are straight, some are wavy.',
        say: 'One kind of light cuts, and the other moves like warmth over a road. Telling the truth can be done in both ways. The person in front of you will feel the difference.',
      },
    ],
    light:
      'Open affection. You help and let yourself be helped, you say the good thing while the person is still in the room, and you build with somebody else.',
    shadow:
      'Smiling because it’s expected. A brightness that leaves no room for anyone’s bad day. Or waiting for a big warm father of a person to say that you did well.',
    asked: [
      {
        q: 'The Sun in love',
        a: 'It’s a card for being friends as well as lovers. Look at who reaches for whom, and enjoy it. If you are on your own, warmth may come first from a friend, a brother, a neighbour. Let it count.',
      },
      {
        q: 'The Sun at work',
        a: 'Find a partner. What is heavy for one of you is quite light for two. Share the credit early and in public, and be clear about who does what behind the wall.',
      },
      {
        q: 'The Sun for a yes or no',
        a: '“Yes, and not alone.” The answer is warm. It gets better if you tell somebody about it and let them help.',
      },
    ],
    beside: [
      'The card before this one in the deck. After a night of howling, two people stand in the light. What would you like to ask, now that you can see a face?',
      'The crowd is gone, and two are left. Love had an arrow there, and here it has a hand. Which of them would help you more?',
      'The next card in the deck. First two people warm each other, then something calls them by name. What have you become ready for in good company?',
    ],
    history: [
      'The Sun has had more pictures than almost any other card. In Milan a small child flies along with it in his hands. In a deck painted in the middle of the fifteenth century a woman spins thread beneath it. The two figures by the wall settled into the Marseille cards later, and many people see the Twins, Castor and Pollux.',
      'Another old pattern has a child on a horse, and the 1909 deck by Pamela Colman Smith took that one. There the child rides alone. In Marseille there have always been two.',
    ],
    question: 'Who would you like to stand next to in this?',
    act: 'Send that person one warm sentence, with no reason given.',
  },
  judgement: {
    path: '/cards/judgement',
    title: 'Judgement Tarot Card Meaning: Hearing a Call | Codex Tarot',
    description:
      'Judgement in the Tarot de Marseille is about a call you can’t unhear. What the picture shows, and what it says about love, work and a yes or no.',
    h1: 'Judgement, and the sound of a trumpet',
    alt: 'Judgement, card twenty of the Tarot de Marseille: an angel blows a trumpet from the clouds while three people rise or pray below',
    line: 'A call, and somebody who gets up.',
    answer:
      'Something is calling you, and you have heard it. Judgement is about waking up: a wish that won’t be quiet, a truth that is finally out, a new start in front of witnesses. In spite of its name, nobody is being condemned here.',
    looks: [
      {
        look: 'The one in the middle has their back to us.',
        say: 'We don’t see the face, only somebody blue getting up. We can’t know what this person feels, and that seems fair. When you change, others often see your back first.',
      },
      {
        look: 'Two people are there with their hands together.',
        say: 'They could be praying, welcoming, or only holding their breath. Somebody gets up more easily when others make room. Who stands beside your open box?',
      },
      {
        look: 'The trumpet comes down almost to their heads.',
        say: 'It isn’t a whisper. Calls in real life are rarely so clear, but you know the kind: the third time a subject comes up in one week, or a job advert that makes you sit down.',
      },
      {
        look: 'The angel looks out at us while it plays.',
        say: 'Those wide eyes are not on the three below. The music may be for them, and the look is for you. Which part of this did you feel in your stomach?',
      },
    ],
    light:
      'A yes that comes from deep down. You recognise what you are here to do next, you tell the people it concerns, and the old box is suddenly too small.',
    shadow:
      'Waiting for a louder trumpet. Judging everything you have done until you can’t get up. Or announcing a rebirth every spring and going back to bed.',
    asked: [
      {
        q: 'Judgement in love',
        a: 'Something wants to be said in front of the other person: a decision, an apology, a wish for a child, a wish to try again. Or it’s an old love that wakes up. Ask whether you are being called, or only remembered.',
      },
      {
        q: 'Judgement at work',
        a: 'You may be hearing about your real work. It could be a public moment, a result, or a wish you had at nineteen. Take one visible step, and let the people around you see it.',
      },
      {
        q: 'Judgement for a yes or no',
        a: '“Yes, you heard it.” If your whole body sat up when you asked, that is your answer. If it stayed lying down, ask what would get it to its feet.',
      },
    ],
    beside: [
      'The card before this one in the deck. Two people by a wall become three around an open grave. What has the warmth made possible?',
      'One card puts heads and hands into the soil, and the other lets people climb out of it. What has been under the ground long enough?',
      'The next card in the deck, and the last number. First you get up, and then you dance. What would be the first step after standing?',
    ],
    history: [
      'In fifteenth-century Italy players called this card the Angel. One of the oldest versions has a banner with the words “Rise to judgement” in Latin, and everybody who saw it knew the scene: the last day, when the dead would leave their graves.',
      'The name changed in France. The person in the middle has the shaved crown of a monk or a priest, which may be a small joke about who else gets judged. In Pamela Colman Smith’s deck of 1909 whole families rise from the water, with their arms wide open.',
    ],
    question: 'What have you been called to do that you keep postponing?',
    act: 'Stand up, really, and say it once while you are standing.',
  },
  the_world: {
    path: '/cards/the-world',
    title: 'The World Tarot Card Meaning: Arriving, and Dancing | Codex Tarot',
    description:
      'The World in the Tarot de Marseille dances inside a wreath, with four witnesses. What the picture shows, and what it says about love, work and a yes or no.',
    h1: 'The World, dancing inside her own wreath',
    alt: 'The World, card twenty-one of the Tarot de Marseille: a woman dances in an oval wreath, with an angel, an eagle, a lion and a horse-like animal in the corners',
    line: 'Everything in place, and still moving.',
    answer:
      'Something has come full circle, and you may enjoy it. The World is about completion, recognition and finding your place: the parts have come together, and in the middle there is still room to move.',
    looks: [
      {
        look: 'She has arrived, and she is still dancing.',
        say: 'One foot is on the ground and the other is tucked behind it. She doesn’t stand on a podium. Finishing something well leaves you like this: steady, and quite ready to move.',
      },
      {
        look: 'The wreath goes all the way round her.',
        say: 'It gives her a space of her own, tied with a ribbon at the top and at the bottom. It could be a crown, a doorway or an egg. Does what surrounds you hold you up, or hold you in?',
      },
      {
        look: 'Four witnesses, and one without a halo.',
        say: 'The angel, the eagle and the lion each have one. The animal at the lower left does without, and it’s in the picture all the same. The most ordinary part of your life belongs in here too.',
      },
      {
        look: 'She carries a small wand, and carries it lightly.',
        say: 'The Magician had one on his very first day. Twenty cards later it’s still a simple stick, and nobody is looking at it. The person has changed, and that is the whole trick.',
      },
    ],
    light:
      'Being where you belong. Head, heart, hands and body pull in the same direction, and the world answers. You can take a compliment.',
    shadow:
      'A perfect circle with nobody else in it. Putting off the ending, because you don’t know who you are without the work. Or turning round and round in a comfortable place.',
    asked: [
      {
        q: 'The World in love',
        a: 'Two complete people make a better pair than two halves. The card speaks of a bond with space in it, where everyone may dance. If you are single, you lack nothing. Say yes to company because it’s good.',
      },
      {
        q: 'The World at work',
        a: 'Finish it, sign it, show it. Something has reached its full size and may now travel: another country, a larger audience. Celebrate it properly, with cake, before you open the next file.',
      },
      {
        q: 'The World for a yes or no',
        a: '“Yes, fully.” There is hardly a wider yes in the deck. Check that you are asking about something you want, and not about something you would merely be admired for.',
      },
    ],
    beside: [
      'The end of the row, and the one who belongs to no row. He could walk through her wreath like a gate. What do you want to begin, now that this is whole?',
      'One circle turns people upside down, and the other keeps its dancer safe. Do you want to win on the wheel, or step into the middle?',
      'The first number and the last, each with a small wand. He is about to show something, and she is simply there. What do you no longer have to prove?',
    ],
    history: [
      'The first World cards show a world, quite literally: a landscape or a city inside a circle. Later, French cards placed a figure in an almond-shaped frame between an angel, an eagle, a lion and an ox. In churches that was the place of Christ, with the signs of the four evangelists around him.',
      'On some of the older cards the figure in the middle is a man. By the end of the seventeenth century she was a dancer with a scarf, and Pamela Colman Smith kept her that way in 1909, with a wand in each hand.',
    ],
    question: 'What is already complete that you haven’t celebrated yet?',
    act: 'Put on one song and stay in the room until it ends.',
  },
}
