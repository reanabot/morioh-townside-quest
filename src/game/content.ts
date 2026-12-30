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
  gameTitle: "Project Kazenami",
  subtitle: "The Boyfriend Incident",
  town: "Kazenami",
  player: "Yoyo",
  author: "Reana",
  mapImage: "",

  cast: {
    player: { name: "Yoyo", role: "The Protagonist", art: "" },
    mender: { name: "Ren", role: "The Mender · guardian spirit “Second Chance”", art: "" },
    examiner: { name: "Class President Mio", role: "The Examiner · wielder of the Crimson Ribbons", art: "" },
    artist: { name: "Kaoru Sumida", role: "The Manga Artist · reads people like pages", art: "" },
    ghost: { name: "Hotaru", role: "The Girl of Lantern Alley", art: "" },
    keeper: { name: "Pon", role: "Keeper of the Korobi", art: "" },
    stranger: { name: "The Tidy Stranger", role: "Just wants a quiet lunch", art: "" },
  },

  intro: {
    episode: "Episode 1",
    title: "The Boyfriend Incident",
    text: "A strange power has scattered a year of memories across the seaside town of Kazenami. Only one person can put them back together. Unfortunately for everyone, that person is Yoyo.",
  },

  restore: {
    intro: "Yo! Somebody smashed a whole pile of memories in my living room. My guardian spirit can mend anything — but only if YOU put the pieces where they belong. Pick one!",
    puzzles: [
      { id: "frame", object: "Cracked photo frame", emoji: "🖼️", title: "The First Date", photo: "", message: "The day we first went out. You were nervous. I pretended I wasn't. (Replace me with the real story.)" },
      { id: "ticket", object: "Torn ticket stub", emoji: "🎟️", title: "That One Trip", photo: "", message: "We got lost, it rained, and it was still perfect. (Replace me with the real story.)" },
      { id: "mug", object: "Shattered mug", emoji: "☕", title: "An Ordinary Tuesday", photo: "", message: "Nothing special happened this day. That's exactly why I love it. (Replace me with the real story.)" },
    ],
    finalMemory: { title: "The Special Memory", photo: "", message: "Some things never needed fixing. This is my favourite one of us. (Add your favourite photo and why.)" },
  },

  exam: {
    intro: "Sit. Down. I will now determine whether you are worthy of being her boyfriend. Answer wrongly… and my ribbons will answer for me.",
    questions: [
      { q: "Where was our first date?", options: ["A café", "The cinema", "A park", "He forgot"], answer: 0, right: "Hmph. Correct. You may keep breathing.", wrong: "WRONG! How do you forget THAT?!" },
      { q: "What is her favourite food?", options: ["Sushi", "Pasta", "Pani puri", "Whatever is on your plate"], answer: 3, right: "…Accurate. Disturbingly accurate.", wrong: "INCORRECT! Watch her at dinner next time!" },
      { q: "What does she say when she's 'fine'?", options: ["She is fine", "She is not fine", "Bring snacks immediately", "Both B and C"], answer: 3, right: "A survivor's answer. Well done.", wrong: "You fool! It's ALWAYS snacks!" },
      { q: "Which memory does she bring up the most?", options: ["The time you got lost", "The first 'I love you'", "The cooking disaster", "Your terrible dancing"], answer: 1, right: "Correct. Even I felt something. Briefly.", wrong: "The ribbons are disappointed in you." },
      { q: "What is your most boyfriend-ish habit?", options: ["Replying 'k'", "Stealing the blanket", "Sending memes at 2am", "Saying 'five more minutes'"], answer: 2, right: "Correct. She secretly loves them.", wrong: "Wrong! Know thyself, boyfriend!" },
    ],
    ratings: [
      { min: 5, title: "S-RANK: CERTIFIED BOYFRIEND", text: "Flawless. The ribbons salute you." },
      { min: 3, title: "B-RANK: ACCEPTABLE BOYFRIEND", text: "You live. Barely. Study harder." },
      { min: 0, title: "D-RANK: BOYFRIEND ON PROBATION", text: "She loves you anyway. I do not understand it." },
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
  spriteReward: { title: "Korobi Jackpot!", text: "You found every single one. Reward: one coupon for unlimited hugs, redeemable on January 2.", photo: "" },
  cutscene: [
    { caption: "Meanwhile, on a quiet street…", speaker: "keeper", line: "My Korobi found EVERYTHING! Coins, buttons… and this shiny pocket watch!" },
    { caption: "A shadow falls across the pavement.", speaker: "stranger", line: "Excuse me. That watch is mine. I only wish to eat my lunch in peace." },
    { caption: "The Korobi line up. Very politely.", speaker: "keeper", line: "Sorry, mister! Here — they polished it for you too." },
    { caption: "The stranger bows, and is gone before anyone blinks.", speaker: "keeper", line: "…Weird guy. Anyway! All my treasures go to Yoyo now!" },
  ],

  shop: {
    intro: "Tsuru-ya Department Store · today's shopping list",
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
    intro: "Shh… this alley isn't on any map. Raise your lantern to the wall — and whatever you do, don't look behind you.",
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
    intro: "The lighthouse keeper says bottles wash up here when someone is thinking about you. Pull the waves back and see.",
    bottleNote: "If you're reading this: yes, I was thinking about you. I usually am.",
  },

  walkerLines: ["Lovely weather for an incident!", "Have you seen those little Korobi things?", "The class president is in a MOOD today.", "Mind the ribbons, kid.", "I heard the artist on the hill is drawing someone new…", "Happy almost New Year!"],

  eggs: {
    pool: "You stare into the school pool. Your reflection winks. You did not wink.",
    vending: "The vending machine drops TWO drinks. One for her, obviously.",
    boat: "A tiny boat named 'S.S. Yoyo'. It is, somehow, also late.",
    bridge: "From the bridge you can see the whole town. It looks better with her in it.",
  },

  finale: {
    episode: "Final Episode",
    title: "The New Year's Chapter",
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
