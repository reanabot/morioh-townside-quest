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
    intro: "SO YOU CLAIM TO KNOW EVERYTHING ABOUT HER? THEN PROVE IT. I will ask the questions. You will answer. And if you lie to me, you will regret it.",
    questions: [
      { q: "Where did your first date take place?", options: ["Din Tai Fung", "The cinema", "A park", "A café"], answer: 0, right: "Hmph. Correct. At least you remember the beginning.", wrong: "WRONG! YOU FORGOT THE FIRST DATE?!" },
      { q: "Which series is the entire town of Morioh from?", options: ["JoJo’s Bizarre Adventure", "One Piece", "Naruto", "Bleach"], answer: 0, right: "Obviously. You are standing inside the evidence.", wrong: "YOU’RE IN MORIOH. HOW DID YOU GET THAT WRONG?!" },
      { q: "Which Stand belongs to Rohan Kishibe?", options: ["Heaven’s Door", "Crazy Diamond", "The Hand", "Harvest"], answer: 0, right: "Correct. Rohan is already writing that down.", wrong: "Rohan is judging you from across the street." },
      { q: "What kind of games is Yoyo known to be interested in?", options: ["Western Roblox games", "Only chess", "Farming simulators exclusively", "He refuses to play games"], answer: 0, right: "Correct. A surprisingly specific interest.", wrong: "Wrong. You need to pay attention to the subject." },
      { q: "What is Josuke’s Stand called?", options: ["Crazy Diamond", "Star Platinum", "Heaven’s Door", "Echoes"], answer: 0, right: "Correct! Now let’s see if you can keep that streak.", wrong: "Josuke is NOT fixing that answer for you." },
    ],
    ratings: [
      { min: 5, title: "S-RANK: MORIOH’S MOST TRUSTWORTHY", text: "Yukako lowers her guard. For now. Yoyo has passed the investigation." },
      { min: 3, title: "B-RANK: UNDER OBSERVATION", text: "Yukako is not entirely convinced. You may continue your investigation." },
      { min: 0, title: "D-RANK: SUSPICIOUS", text: "Yukako has many follow-up questions. This investigation is far from over." },
    ],
  },

  manuscript: {
    pages: [
      { title: "Subject Identification", narration: "A fascinating specimen walked into my studio today. I simply HAD to draw him.", panels: [{ label: "Name", reveal: "Yoyo — answers to it about 70% of the time." }, { label: "Species", reveal: "Boyfriend. Rare. Well cared for." }, { label: "First impression", reveal: "Looks calm. Is not calm." }] },
      { title: "Strengths", narration: "Reality gives a story its power — and his strengths are annoyingly real.", panels: [{ label: "Strength #1", reveal: "Makes her laugh when she's determined not to." }, { label: "Strength #2", reveal: "Remembers the small things." }, { label: "Strength #3", reveal: "Gives the best hugs. Verified." }] },
      { title: "Weaknesses", narration: "No character is interesting without flaws. Fortunately, he has some.", panels: [{ label: "Weakness #1", reveal: "'I'm five minutes away' (he has not left)." }, { label: "Weakness #2", reveal: "Cannot choose a restaurant." }, { label: "Weakness #3", reveal: "Her. Obviously." }] },
      { title: "Classified Information", narration: "I should not publish this page. I will anyway.", panels: [{ label: "TOP SECRET", reveal: "He rehearses what to say before calling." }, { label: "REDACTED", reveal: "He kept the first thing she ever gave him." }, { label: "EYES ONLY", reveal: "(Add an inside joke only you two understand.)" }] },
      { title: "Final Verdict", narration: "I have drawn heroes, villains and monsters. This one… I approve of.", panels: [{ label: "THE VERDICT", reveal: "Subject is officially the main character of her story. Manuscript accepted." }] },
    ],
  },

  /** One surprise per Korobi on the map (12 of them, in order). */
  sprites: [
    { type: "Compliment", text: "Your laugh is my favourite sound in this whole town.", photo: "" },
    { type: "Love note", text: "I'd pick you in every version of this game.", photo: "" },
    { type: "Inside joke", text: "(Add an inside joke here.)", photo: "" },
    { type: "Favourite memory", text: "(Add a favourite memory here.)", photo: "" },
    { type: "Future date idea", text: "Sunrise, chai, and absolutely no phones.", photo: "" },
    { type: "Photograph", text: "(Add a photo of us here.)", photo: "" },
    { type: "Compliment", text: "You make ordinary days feel like a season finale.", photo: "" },
    { type: "Love note", text: "Thank you for being patient with me.", photo: "" },
    { type: "Future date idea", text: "A day trip to somewhere neither of us can pronounce.", photo: "" },
    { type: "Inside joke", text: "(Add another inside joke here.)", photo: "" },
    { type: "Favourite memory", text: "(Add another favourite memory here.)", photo: "" },
    { type: "Compliment", text: "You're the best thing I found this year.", photo: "" },
  ],
  spriteReward: { title: "HARVEST’S BIG FIND!", text: "Every Harvest unit has returned with a clue. Shigechi is thrilled. Josuke has no idea how many snacks this is going to cost.", photo: "" },
  cutscene: [
    { caption: "Meanwhile, on a quiet street…", speaker: "keeper", line: "My Korobi found EVERYTHING! Coins, buttons… and this shiny pocket watch!" },
    { caption: "A shadow falls across the pavement.", speaker: "stranger", line: "Excuse me. That watch is mine. I only wish to eat my lunch in peace." },
    { caption: "The Korobi line up. Very politely.", speaker: "keeper", line: "Sorry, mister! Here — they polished it for you too." },
    { caption: "The stranger bows, and is gone before anyone blinks.", speaker: "keeper", line: "…Weird guy. Anyway! All my treasures go to Yoyo now!" },
  ],

  shop: {
    intro: "KAME YU DEPARTMENT STORE · MORIOH SHOPPING LIST",
    items: [
      { name: "One (1) braincell for Yoyo", price: "priceless", note: "Sold out. As expected." },
      { name: "Extra-large blanket", price: "¥2,400", note: "So nobody has to steal it. (He will anyway.)" },
      { name: "Emergency snacks", price: "¥900", note: "For when she says she's 'fine'." },
      { name: "Matching socks", price: "¥600", note: "Embarrassing. Mandatory." },
      { name: "Alarm clock (very loud)", price: "¥1,200", note: "'Five more minutes' is over." },
    ],
    together: ["A ridiculous matching mug set", "A plant we promise not to kill", "Film camera for 2027", "(Add something you two want to buy)"],
  },

  alley: {
    intro: "Koichi says this alley has been acting strange. There are tiny Harvest units everywhere. Follow the clues — and whatever you do, don’t look behind you.",
    hiddenMessage: "I looked for you in every street of this town before I even knew your name.",
    secretPhoto: { photo: "", caption: "The photo nobody else gets to see. (Add your secret photo.)" },
    surprise: "BOO! …Sorry. I just wanted to say: she talks about you constantly. Even to ghosts.",
  },

  park: {
    encounters: [
      { who: "An old man feeding ducks", line: "Young man, the secret is simple: listen more than you talk. Also, feed the ducks." },
      { who: "A very serious child", line: "My sister says your girlfriend is cooler than you. I agree." },
      { who: "A jogger", line: "Can't — stop — but — you two — are — cute!" },
      { who: "A suspicious cat", line: "…mrrp. (It approves of you. Probably.)" },
      { who: "A street musician", line: "This next song is for the guy who's clearly in love." },
    ],
    secret: "Carved into the bench under the cherry tree: 'Y + R, 2026.' Somebody was here before you.",
  },

  coast: {
    intro: "A message bottle has washed up on the Morioh coast. Josuke thinks it might be another clue. Pull back the waves and investigate.",
    bottleNote: "If you're reading this: yes, I was thinking about you. I usually am.",
  },

  walkerLines: ["Lovely weather for an incident!", "Have you seen those little Korobi things?", "Yukako is asking everyone about Yoyo.", "Keep an eye out for Harvest units.", "Rohan has shut himself in his studio again…", "Happy almost New Year!"],

  eggs: {
    pool: "You stare into the school pool. For a split second, your reflection looks like it has a Stand.",
    vending: "The vending machine drops TWO drinks. Josuke insists one is a peace offering for Yukako.",
    boat: "A tiny boat named 'S.S. Yoyo'. It is, somehow, also late.",
    bridge: "From the bridge, you can see all of Morioh. Somewhere in town, Rohan is probably watching you.",
  },

  finale: {
    episode: "FINAL MORIOH INCIDENT",
    title: "A NEW YEAR, A NEW STAND",
    year2026: {
      photos: [{ photo: "", caption: "Favourite photo #1" }, { photo: "", caption: "Favourite photo #2" }, { photo: "", caption: "Favourite photo #3" }],
      memories: ["(Add a favourite memory of 2026.)", "(Add another.)"],
      funny: ["(Add the funniest thing that happened.)"],
      highlights: ["(Add a relationship highlight.)", "(Add another.)"],
    },
    love: {
      compliments: ["You are kinder than you think you are.", "You make me feel safe."],
      littleThings: ["The way you check if I've eaten.", "How you send me things that reminded you of me."],
      admire: ["How hard you work, even when nobody's watching.", "How you never make me feel small."],
      notice: ["You hum when you're happy.", "You always walk on the road side of the pavement."],
    },
    year2027: {
      dates: ["A proper fancy dinner", "A picnic we actually plan"],
      places: ["Somewhere with a beach", "(Add a place you want to visit.)"],
      activities: ["Learn to cook one thing well", "Finish a whole series together"],
      lookingForward: ["More ordinary Tuesdays with you.", "(Add something you're looking forward to.)"],
    },
    letter: {
      greeting: "Dear Yoyo,",
      paragraphs: [
        "If you made it here, you fixed the memories, survived the exam, got drawn into a manga and chased tiny creatures around a town I made up for you. That's very on brand.",
        "This year was better because you were in it. Thank you for every call, every stupid joke and every time you stayed.",
        "(Write your real letter here.)",
      ],
      closing: "Happy New Year. I'll see you on January 2.",
    },
  },
};

export type CastId = keyof typeof content.cast;
