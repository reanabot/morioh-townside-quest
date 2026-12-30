/**
 * ============================================================
 *  EVERYTHING PERSONAL LIVES IN THIS ONE FILE.
 *  Change names, questions, messages, memories and photos here.
 *
 *  Photos / artwork: put an image address between the quotes of any
 *  `photo: ""` or `art: ""`. While it is empty, the game shows a
 *  clearly labelled "add later" frame instead.
 *  `mapImage: ""` uses the built-in town map; put an address to swap it.
 * ============================================================
 */
export const content = {
  gameTitle: "PROJECT MORIOH",
  subtitle: "A DIAMOND IS UNBREAKABLE SIDE STORY",
  town: "Morioh",
  player: "Yoyo",
  author: "Reana",
  mapImage: "",

  cast: {
    player: { name: "Yoyo", role: "The Protagonist", art: "" },
    mender: { name: "Josuke Higashikata", role: "Stand User · Crazy Diamond", art: "" },
    examiner: { name: "Yukako Yamagishi", role: "Stand User · Love Deluxe · Chief Interrogator", art: "" },
    artist: { name: "Rohan Kishibe", role: "Manga Artist · Stand User · Heaven’s Door", art: "" },
    ghost: { name: "Koichi Hirose", role: "Josuke’s friend · the voice of reason", art: "" },
    keeper: { name: "Shigekiyo Yangu (Shigechi)", role: "Stand User · Harvest", art: "" },
    stranger: { name: "Okuyasu Nijimura", role: "Stand User · The Hand", art: "" },
  },

  intro: {
    episode: "MORIOH, 1999 — AN UNUSUAL CASE",
    title: "THE BOYFRIEND INVESTIGATION",
    text: "A strange Stand phenomenon has scattered fragments of a relationship across Morioh. Josuke recruits Yoyo to help investigate. Yukako has one question: does he actually know Reana, or is he all talk? Rohan is already reaching for Heaven’s Door.",
  },

  restore: {
    intro: "OI, YOYO! Crazy Diamond can fix almost anything — but it can’t put a memory back together unless you find the pieces first. Help me restore these clues. And try not to break anything else, alright?",
    puzzles: [
      { id: "frame", object: "Cracked photo frame", emoji: "🖼️", title: "The First Date: Din Tai Fung", photo: "", message: "The first date clue leads back to Din Tai Fung. A small detail that became part of the story." },
      { id: "ticket", object: "Torn ticket stub", emoji: "🎟️", title: "A Morioh Detour", photo: "", message: "A recovered clue from the investigation. Add the real memory or photo here when you are ready." },
      { id: "mug", object: "Shattered mug", emoji: "☕", title: "The Little Things", photo: "", message: "Not every important memory is a big event. Add one of your ordinary favourite moments here." },
    ],
    finalMemory: { title: "The Memory That Stayed", photo: "", message: "Some memories are stronger than any Stand. Add your favourite photo and the story behind it here." },
  },

  exam: {
    intro: "SO YOU THINK YOU KNOW YOYO? THEN PROVE IT. I, YUKAKO YAMAGISHI, WILL BE THE JUDGE. ONE WRONG ANSWER AND THIS INTERROGATION GETS PERSONAL.",
    questions: [
      { q: "Where did your first date take place?", options: ["Din Tai Fung", "A cinema", "A beach", "A museum"], answer: 0, right: "Hmph. You remembered the beginning. Good.", wrong: "YOU FORGOT THE FIRST DATE?! Even Love Deluxe is speechless." },
      { q: "What is Yoyo's ongoing side quest?", options: ["Learning to use chopsticks", "Building a spaceship", "Training dolphins", "Collecting 400 spoons"], answer: 0, right: "Correct. The chopstick training arc is still ongoing.", wrong: "THE CHOPSTICKS. THE CHOPSTICKS. Keep up." },
      { q: "Which three anime/manga worlds are among Yoyo's favourites?", options: ["Bleach, Vinland Saga and JoJo", "Pokemon, Doraemon and Beyblade", "One Piece, Naruto and Haikyuu", "Death Note, Spy x Family and Blue Lock"], answer: 0, right: "Correct. Rohan has already started taking notes.", wrong: "A serious error. You need to know your own interests, Yoyo." },
      { q: "Which Stand belongs to Rohan Kishibe?", options: ["Heaven's Door", "Crazy Diamond", "The Hand", "Harvest"], answer: 0, right: "Correct. Rohan is already writing that down.", wrong: "Rohan is judging you from across the street." },
      { q: "What does Reana admire most about Yoyo?", options: ["His patience, kindness and how he communicates", "His ability to vanish mid-conversation", "His talent for losing every map", "His refusal to share snacks"], answer: 0, right: "That answer actually means something. I will allow it.", wrong: "You should know the way you make people feel. Try again next time." },
    ],
    ratings: [
      { min: 5, title: "S-RANK: MORIOH'S MOST TRUSTWORTHY", text: "Yukako lowers her guard. For now. Yoyo has passed the investigation." },
      { min: 3, title: "B-RANK: UNDER OBSERVATION", text: "Yukako is not entirely convinced. You may continue your investigation." },
      { min: 0, title: "D-RANK: SUSPICIOUS", text: "Yukako has many follow-up questions. This investigation is far from over." },
    ],
  },

  manuscript: {
    pages: [
      { title: "Subject: Yoyo", narration: "A new subject has entered my studio. He claims to be a JoJo fan. I will decide whether he is interesting enough to draw.", panels: [{ label: "Name", reveal: "Yoyo. Protagonist of the Morioh investigation." }, { label: "Anime & manga", reveal: "Bleach. Vinland Saga. JoJo's Bizarre Adventure. The subject has taste, apparently." }, { label: "Gaming file", reveal: "OMDS and Bridger Western on Roblox. I have questions. Many questions." }] },
      { title: "The Subject's Habits", narration: "A person is more than a list of favourite series. I want the details that make him himself.", panels: [{ label: "Daily ritual", reveal: "Good-morning messages, little updates throughout the day, and calls that stretch into the night." }, { label: "Unexpected talent", reveal: "Guitar boy. The subject has apparently considered serenading someone. Hm." }, { label: "Social file", reveal: "He gets excited when talking about things he loves, and cares deeply about his friends." }] },
      { title: "Character Analysis", narration: "Now we reach the part that cannot be faked: how he treats the people around him.", panels: [{ label: "Strength", reveal: "Patient, supportive and willing to listen properly." }, { label: "Stand-like ability", reveal: "Can make a difficult day feel manageable with one thoughtful message." }, { label: "Rare trait", reveal: "Can be unserious one minute and remarkably mature the next." }] },
      { title: "Classified: The Chopstick Incident", narration: "I have uncovered a mystery that may take years to solve.", panels: [{ label: "ONGOING CASE", reveal: "The chopsticks. He has been given time, encouragement and a first date at Din Tai Fung. The investigation continues." }, { label: "Known locations", reveal: "Din Tai Fung. Yoyo's place. Shreyas's house. Three settings, countless potential side quests." }, { label: "Evidence", reveal: "He remembers the little things, checks in, communicates and makes time even when life gets busy." }] },
      { title: "Rohan's Verdict", narration: "I have drawn heroes, villains and people with truly questionable fashion. Yoyo is his own kind of character.", panels: [{ label: "THE VERDICT", reveal: "Yoyo: anime obsessive, guitar boy, dedicated friend, patient communicator and ongoing chopstick mystery. A worthy Morioh subject. Heaven's Door closes." }] },
    ],
  },

  /** Harvest fragments adapted from Reana's first 100 reasons. */
  sprites: [
    { type: "Harvest archive · reasons 16–24", text: "Anime nerd. He LOVES JoJo. He loves his friends, has dad-music taste, and gets so excited when he talks about something he loves. That excitement is genuinely one of my favourite things.", photo: "" },
    { type: "Harvest archive · reasons 25–29", text: "Busy, but still makes time. Keeps me accountable. Cares about me becoming a better person. Sends sweet messages when I need reminding that I'm a good person. He checks in and remembers what matters.", photo: "" },
    { type: "Harvest archive · reasons 30–38", text: "Keeps calling me a cougar. Replies to my TikToks with hi. I LOVE HIS VOICE. He texts even when he's out, and he opened up about his past with a positive mindset.", photo: "" },
    { type: "Harvest archive · reasons 39–45", text: "The way he thinks about things. His personality. His respect and patience. He wished me a safe flight, watched my vlogs, listened to my voice notes and noticed all the details.", photo: "" },
    { type: "Harvest archive · reasons 47–55", text: "He remembered that I liked cars. He saves the little things, has the cutest dad jokes, and asks about my day because he actually wants to hear the answer.", photo: "" },
    { type: "Harvest archive · reasons 56–63", text: "He notices when something is wrong. He gets happy when I show interest in his interests. He's patient, communicates instead of making me guess, is protective, and can make me feel better with one message.", photo: "" },
    { type: "Harvest archive · reasons 64–70", text: "Our first date! He was shy and so handsome in person. We admitted we liked each other, kept talking every day, and somehow never ran out of things to say.", photo: "" },
    { type: "Harvest archive · reasons 71–79", text: "He inspires me to be better. He doesn't judge me. He sends random updates, supports me, has the sleepiest voice, makes me comfortable, and is somehow unserious AND mature.", photo: "" },
    { type: "Harvest archive · reasons 80–83", text: "Even when things were difficult, he showed me care and respect. He helped me, listened to what made me uncomfortable, and took those feelings seriously.", photo: "" },
    { type: "Harvest archive · reasons 84–88", text: "He can take accountability, explain what he got wrong and try to make things right. And the Dandiya surprise? His happiness made the whole moment.", photo: "" },
    { type: "Harvest archive · reasons 89–94", text: "Good-morning texts. Falling asleep on call. Random updates. Reassurance. Trying to understand how I'm feeling. Talking about how we'll grow together. Making long distance manageable.", photo: "" },
    { type: "Harvest archive · reasons 95–100", text: "He's become a big part of my life. He makes me so happy. I trust him. He doesn't let us ignore problems. And, in my own very dramatic words: mineeeeeeeee.", photo: "" },
  ],

  spriteReward: { title: "HARVEST’S BIG FIND!", text: "Every Harvest unit has returned with a clue. Shigechi is thrilled. Josuke has no idea how many snacks this is going to cost.", photo: "" },
  cutscene: [
    { caption: "A swarm of Harvest units returns to Shigechi.", speaker: "keeper", line: "Yoyo! Look! We found little pieces of the letter all over Morioh!" },
    { caption: "Shigechi carefully sorts the fragments.", speaker: "keeper", line: "They're all things Reana wrote about you. I didn't know someone could notice this many little things!" },
    { caption: "Josuke looks over the archive.", speaker: "mender", line: "Oi, that's actually pretty sweet. Guess Crazy Diamond isn't the only thing that can put the pieces back together." },
    { caption: "The last Harvest unit places one final note on top.", speaker: "keeper", line: "There! The first 100 reasons are safe. But Shigechi bets there are heaps more!" },
  ],

  shop: {
    intro: "KAME YU DEPARTMENT STORE · MORIOH SHOPPING LIST",
    items: [
      { name: "One (1) braincell for Yoyo", price: "priceless", note: "Sold out. As expected." },
      { name: "Chopstick training kit", price: "¥2,400", note: "A long-term investment. Din Tai Fung has witnessed the struggle." },
      { name: "Emergency anime snacks", price: "¥900", note: "For the next Bleach / Vinland Saga / JoJo marathon." },
      { name: "Guitar picks", price: "¥600", note: "For the resident guitar boy. Serenade requests are pending." },
      { name: "Morioh tourist map", price: "¥1,200", note: "Useful for finding the next side quest. Not useful for escaping Rohan." },
    ],
    together: ["A return trip to Din Tai Fung (chopstick rematch)", "A guitar song request", "An anime marathon", "A photo booth strip for the archive"],
  },

  alley: {
    intro: "Koichi says this alley has been acting strange. There are tiny Harvest units everywhere. Follow the clues — and whatever you do, don’t look behind you.",
    hiddenMessage: "Even in a town full of Stands, the best things are still the little ways you show up for someone.",
    secretPhoto: { photo: "", caption: "A secret Morioh memory. Add a photo from one of your favourite days together." },
    surprise: "BOO! …Sorry. Koichi told me to stop doing that. Anyway, she notices all the little things you do. Even the chopstick struggle.",
  },

  park: {
    encounters: [
      { who: "An old man feeding ducks", line: "Young man, the secret is simple: listen more than you talk. Also, feed the ducks." },
      { who: "A very serious child", line: "My sister says your girlfriend is cooler than you. I agree." },
      { who: "A jogger", line: "Can't — stop — but — you two — are — cute!" },
      { who: "A suspicious cat", line: "…mrrp. (It approves of you. Probably.)" },
      { who: "A street musician", line: "This next song is for the guy who's clearly in love." },
    ],
    secret: "Carved into the bench: 'Y + R — still collecting side quests.' Somebody left a tiny Harvest sticker beside it.",
  },

  coast: {
    intro: "A message bottle has washed up on the Morioh coast. Josuke thinks it might be another clue. Pull back the waves and investigate.",
    bottleNote: "P.S. I still remember our first Din Tai Fung date. The chopsticks remain an unresolved mystery. Love you, Yoyo.",
  },

  walkerLines: ["Lovely weather for a Stand incident!", "Have you seen Shigechi’s Harvest units?", "Yukako is asking Yoyo some VERY personal questions.", "Rohan has shut himself in his studio again…", "Someone said the chopstick situation is still unresolved.", "Happy New Year from Morioh!"],

  eggs: {
    pool: "You stare into the school pool. For a split second, your reflection looks like it has a Stand. Is that… your hair doing that?",
    vending: "The vending machine drops TWO drinks. Josuke says one is for Yoyo after the chopstick training arc.",
    boat: "A tiny boat named 'S.S. Chopsticks'. It has been stuck at the dock for three episodes.",
    bridge: "From the bridge, you can see all of Morioh. Somewhere in town, Rohan is probably watching you.",
  },

  finale: {
    episode: "FINAL MORIOH INCIDENT",
    title: "A NEW YEAR, A NEW STAND",
    year2026: {
      photos: [{ photo: "", caption: "Din Tai Fung · first date" }, { photo: "", caption: "A memory from Yoyo's place" }, { photo: "", caption: "Shreyas's house · one of the side quests" }],
      memories: ["Our first date at Din Tai Fung.", "Going over to Yoyo's place.", "The time at Shreyas's house."],
      funny: ["The ongoing chopstick training arc. We are still waiting for the breakthrough."],
      highlights: ["The way he makes time, checks in and keeps communicating.", "How he can be unserious and mature at exactly the same time."],
    },
    love: {
      compliments: ["You are so incredibly mature, and I admire your character so much.", "You have shown me so much kindness, love and respect.", "You make me feel comfortable being able to talk to you about anything.", "You are patient with me, even when I am difficult.", "You make me feel supported and understood."],
      littleThings: ["You text me good morning.", "You send random updates throughout the day.", "You ask about my day and actually listen to the answer.", "Your sleepy voice and your laugh.", "You remember the little things I mention."],
      admire: ["How you give people the benefit of the doubt.", "How you try to understand instead of judge.", "How you take communication seriously.", "How you care about becoming better together.", "How you make long distance feel manageable."],
      notice: ["You get excited when you talk about something you love.", "You care about your friends.", "You keep me accountable.", "You can make a difficult day better with one message.", "You are somehow both unserious and mature."],
    },
    year2027: {
      dates: ["Return to Din Tai Fung and continue the chopstick training arc.", "A proper fancy dinner.", "A day with absolutely no schedule."],
      places: ["Somewhere with a beach.", "More places we can turn into our own little side quests."],
      activities: ["Watch more anime together: Bleach, Vinland Saga and JoJo.", "Hear more guitar.", "Finish a whole series together."],
      lookingForward: ["More ordinary days, calls and random updates.", "More growing together and learning how to communicate even better."],
    },
    letter: {
      greeting: "Dear Yoyo,",
      paragraphs: [
        "If you made it this far, you have restored the memories, survived Yukako's interrogation, been analysed by Rohan and helped Shigechi recover 100 reasons. That is a ridiculous amount of effort for one boyfriend. Very Morioh of you.",
        "I wanted this little world to feel like you: JoJo, anime, your games, guitar, your friends, and all the tiny things that make you who you are. And somewhere in the middle of all that, I wanted to keep the memories that mean the most to me — our first Din Tai Fung date, coming over to your place, and Shreyas's house. Also, please learn to use chopsticks. This is an ongoing public service announcement.",
        "The biggest thing I want you to know is how much I admire the person you are. Your patience, kindness, maturity, the way you listen, and the way you try to understand me mean more than I can properly explain. You make me feel supported, comfortable and cared for. I notice the little things: the good-morning texts, the random updates, the sleepy voice, the way you get excited about things you love, and how you always make time.",
        "This isn't a scorecard or a test you have to keep passing. It's a little archive of the things I notice and appreciate about you. I hope when you explore Morioh, you see even a fraction of yourself the way I see you. You're my person, and I'm so grateful for you.",
      ],
      closing: "I love you more, most, mostest. Happy New Year — and many more Morioh side quests.",
    },
  },

};

export type CastId = keyof typeof content.cast;
