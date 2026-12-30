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
    // Character portraits are used in every in-game "Add artwork" portrait slot.
    // Yoyo's portrait is intentionally left blank for a personal photo.
    player: { name: "Yoyo", role: "The Protagonist", art: "" },
    mender: { name: "Josuke Higashikata", role: "Stand User · Crazy Diamond", art: "https://ogre.natalie.mu/media/news/comic/2016/0219/jojo_visual07.jpg?imdensity=1&impolicy=hq&imwidth=1460" },
    examiner: { name: "Yukako Yamagishi", role: "Stand User · Love Deluxe · Chief Interrogator", art: "https://ami.animecharactersdatabase.com/uploads/chars/8148-1013672314.png" },
    artist: { name: "Rohan Kishibe", role: "Manga Artist · Stand User · Heaven’s Door", art: "https://ogre.natalie.mu/media/news/comic/2016/0219/jojo_visual03.jpg?imwidth=750" },
    ghost: { name: "Koichi Hirose", role: "Josuke’s friend · the voice of reason", art: "https://ogre.natalie.mu/media/news/comic/2016/0219/jojo_visual010.jpg?imdensity=1&impolicy=lt&imwidth=1200" },
    reimi: { name: "Reimi Sugimoto", role: "Ghost · Guardian of Ghost Girl’s Alley", art: "https://jojowiki.com/Special:FilePath/SugimotoReimi_KeyArt.png" },
    keeper: { name: "Shigekiyo Yangu (Shigechi)", role: "Stand User · Harvest", art: "https://static.jojowiki.com/images/1/14/latest/20191015215914/Shigechi_KeyArt.png" },
    stranger: { name: "Okuyasu Nijimura", role: "Stand User · The Hand", art: "https://static.jojowiki.com/images/thumb/8/80/latest/20210907213301/Okuyasu_Nijimura_Infobox_Anime.png/400px-Okuyasu_Nijimura_Infobox_Anime.png" },
  },

  intro: {
    episode: "MORIOH, 1999 — AN UNUSUAL CASE",
    title: "THE BOYFRIEND INVESTIGATION",
    text: "A strange Stand phenomenon has scattered fragments of a relationship across Morioh. Josuke recruits Yoyo to help investigate. Yukako has one question: does he actually know Reana, or is he all talk? Rohan is already reaching for Heaven’s Door.",
  },

  restore: {
    intro: "OI, YOYO! Crazy Diamond can fix almost anything — but it can’t put a memory back together unless you find the pieces first. Help me restore these clues. And try not to break anything else, alright?",
    puzzles: [
      { id: "frame", object: "Cracked photo frame", emoji: "🖼️", title: "First Date: Bugis (Solace)", photo: "", message: "Bugis — Solace. The actual first date, the beginning of the story, and a memory worth keeping." },
      { id: "ticket", object: "Photograph", emoji: "📸", title: "My Fav Pic of You", photo: "", message: "The photo that makes her stop scrolling every single time. This one belongs here." },
      { id: "mug", object: "Date-night keepsake", emoji: "💌", title: "DTF Night", photo: "", message: "A night out, a favourite memory, and one more little piece of your story restored." },
    ],
    finalMemory: { title: "The Memory That Stayed", photo: "", message: "Some memories are stronger than any Stand. Add your favourite photo and the story behind it here." },
  },

  exam: {
    intro: "SO YOU CLAIM TO KNOW EVERYTHING ABOUT HER? THEN PROVE IT. I will ask the questions. You will answer. And if you lie to me, you will regret it.",
    questions: [
      { q: "Where did you two go on your first date?", options: ["Din Tai Fung", "A cinema", "Your house", "Bugis (Solace)"], answer: 3, right: "Bugis. Solace. Finally, someone who remembers the actual first date.", wrong: "WRONG! How did you forget where it all started?!" },
      { q: "What is one skill Yoyo is still expected to master?", options: ["Using chopsticks properly", "Being a better cook than Reana", "Staying awake late at night", "Double chin"], answer: 0, right: "FINALLY. Perhaps one day he will defeat the chopsticks.", wrong: "The chopsticks remain undefeated. Disappointing." },
      { q: "Which game has Reana learnt to play for Yoyo on Roblox?", options: ["Bridger Western", "Those Who Remain", "DIY SOAP Game", "Dress to Impress"], answer: 0, right: "Correct. You have been paying attention.", wrong: "Rohan is writing down that you need to listen more carefully." },
      { q: "Which is Reana's favourite thing to watch?", options: ["JJBA", "Modern Family", "Brooklyn Nine-Nine", "Bunny Girl Senpai"], answer: 1, right: "Modern Family! You know Reana well.", wrong: "Wrong. Reana is judging your TV taste now." },
      { q: "Whens the Goats Birfday?", options: ["9 November", "17 May", "4 June", "23 October"], answer: 1, right: "17 May. The Goat’s birthday. Obviously.", wrong: "YOU FORGOT THE GOAT’S BIRTHDAY?! Unacceptable." },
    ],
    ratings: [
      { min: 5, title: "S-RANK: MORIOH’S MOST TRUSTWORTHY", text: "Yukako lowers her guard. For now. Yoyo has passed the investigation." },
      { min: 3, title: "B-RANK: UNDER OBSERVATION", text: "Yukako is not entirely convinced. You may continue your investigation." },
      { min: 0, title: "D-RANK: SUSPICIOUS", text: "Yukako has many follow-up questions. This investigation is far from over." },
    ],
  },

  manuscript: {
    pages: [
      {
        title: "THE SUBJECT: YOYO",
        narration: "Heaven’s Door. Open. Hm… an unusual subject. A walking collection of anime opinions, guitar riffs, gym sessions and one truly concerning relationship with chopsticks.",
        panels: [
          { label: "IDENTITY", reveal: "Yoyo. Also known as the person who somehow became the main character of Reana’s favourite story." },
          { label: "ANIME DOSSIER", reveal: "Bleach, Vinland Saga and JoJo’s Bizarre Adventure. A man of taste. I’ll allow it." },
          { label: "SIDE QUESTS", reveal: "Bridger Western, OMDS, guitar, the gym… and apparently mastering chopsticks remains an unfinished arc." },
        ],
      },
      {
        title: "THE MANY ARCS",
        narration: "A protagonist is defined by his character development. This one has several surprisingly compelling storylines.",
        panels: [
          { label: "THE MUSIC ARC", reveal: "Plays guitar and listens to his dad’s music. There is clearly a soundtrack to this man’s life." },
          { label: "THE TRAINING ARC", reveal: "Puts in the work at the gym. Persistent, disciplined, and not one to give up easily." },
          { label: "THE MAIN CHARACTER ENERGY", reveal: "Mature, funny and thoughtful. Somehow manages to be both a menace and a genuinely lovely person." },
        ],
      },
      {
        title: "EVIDENCE OF A SOFT SIDE",
        narration: "The most interesting details are rarely the dramatic ones. Observe the evidence.",
        panels: [
          { label: "DIN TAI FUNG", reveal: "The first date. A landmark event in the history of Morioh — and the beginning of a rather important storyline." },
          { label: "THE REAL GREEN FLAG", reveal: "Patient, respectful, protective and reassuring. He listens, communicates and makes her feel understood." },
          { label: "THE LITTLE THINGS", reveal: "The jokes, the calls, the check-ins, the way he makes ordinary moments feel special. Those are the details worth remembering." },
        ],
      },
      {
        title: "CLASSIFIED: THE YOYO FILES",
        narration: "I have uncovered several highly sensitive records. Publishing them is ethically questionable. Naturally, I’m doing it.",
        panels: [
          { label: "LOCATION PIN", reveal: "His place. Shreyas’s house. Places that became part of their story because they were there together." },
          { label: "ONGOING INVESTIGATION", reveal: "The chopsticks incident remains unresolved. I recommend further observation." },
          { label: "RELATIONSHIP RECORD", reveal: "Official since 9 November. Reana appears to be extremely fond of the subject. Frankly, the evidence is overwhelming." },
        ],
      },
      {
        title: "ROHAN’S FINAL VERDICT",
        narration: "I’ve documented his interests, habits, strengths and peculiarities. But the most important part of this story isn’t something I can capture in a sketch.",
        panels: [
          { label: "HEAVEN’S DOOR: FINAL ENTRY", reveal: "He makes her feel safe, heard and loved. He keeps growing, shows up with patience, and makes her laugh. Verdict: an excellent protagonist. Do not let this one get away." },
        ],
      },
    ],
  },

  /** One surprise per Harvest on the map (12 of them, in order). */
  sprites: [
    { type: "Compliment", text: "Your laugh is my favourite sound in this whole town.", photo: "" },
    { type: "Compliment", text: "I'd pick you in every version of this game.", photo: "" },
    { type: "Compliment", text: "You make even an ordinary day feel like something worth remembering.", photo: "" },
    { type: "Compliment", text: "I love how patient, respectful and reassuring you are.", photo: "" },
    { type: "Compliment", text: "You make long distance feel a little less far.", photo: "" },
    { type: "Compliment", text: "Your light-brown eyes and that smile? Unfair combination.", photo: "" },
    { type: "Compliment", text: "You make ordinary days feel like a season finale.", photo: "" },
    { type: "Compliment", text: "Thank you for listening and making me feel understood.", photo: "" },
    { type: "Compliment", text: "I admire how hard you work, even when nobody's watching.", photo: "" },
    { type: "Compliment", text: "You make me laugh even when I'm determined not to.", photo: "" },
    { type: "Compliment", text: "You inspire me to keep growing and becoming better.", photo: "" },
    { type: "Compliment", text: "You're my person. I'd choose you again.", photo: "" },
  ],
  spriteReward: { title: "HARVEST’S BIG FIND!", text: "Every Harvest unit has returned with a clue. Shigechi is thrilled. Josuke has no idea how many snacks this is going to cost.", photo: "" },
  cutscene: [
    { caption: "Meanwhile, on a quiet street…", speaker: "keeper", line: "My Harvest found EVERYTHING! Coins, buttons… and this shiny pocket watch!" },
    { caption: "A shadow falls across the pavement.", speaker: "stranger", line: "Excuse me. That watch is mine. I only wish to eat my lunch in peace." },
    { caption: "The Harvest line up. Very politely.", speaker: "keeper", line: "Sorry, mister! Here — they polished it for you too." },
    { caption: "The stranger bows, and is gone before anyone blinks.", speaker: "keeper", line: "…Weird guy. Anyway! All my treasures go to Yoyo now!" },
  ],

  shop: {
    intro: "KAME YU DEPARTMENT STORE · MORIOH SHOPPING LIST",
    items: [
      { name: "One (1) braincell for Yoyo", price: "priceless", note: "Priceless." },
      { name: "Extra-large blanket", price: "¥2,400", note: "So nobody has to steal it. (He will anyway.)" },
      { name: "Emergency snacks", price: " ¥900", note: "For when Yoyo pisses his gf off." },
      { name: "More sexy clothes for Yoyo", price: "¥600", note: "you still look your best in your birthday suit" },
      { name: "Alarm clock (very loud)", price: "¥1,200", note: "so he dosent fall asleep during our calls" },
    ],
    together: ["A dog.", "Matching JJBA merch", "Film camera for 2027", "A house in the future"],
  },

  alley: {
    intro: "Reimi Sugimoto is waiting in Ghost Girl’s Alley. This hidden passage lies between the world of the living and the afterlife. Follow the clues — but when you reach the exit, whatever you do, don’t look back. The spirits will pull you into the afterlife.",
    hiddenMessage: "I love you to the moon and back, more than you know.",
    secretPhoto: { photo: "", caption: "The photo nobody else gets to see. (Add your secret photo.)" },
    surprise: "You looked back…! Just kidding. Reimi has one last message for you: she knows how much you mean to her. Even the spirits can tell.",
  },

  park: {
    encounters: [
      { who: "Joseph Joestar", line: "Listen here, young man! A happy relationship takes patience, good timing, and knowing when to keep your mouth shut. Now, where did those ducks go?" },
      { who: "Shizuka Joestar", line: "Mmm! (She points at Reana, then gives Yoyo a very serious little thumbs-down. Apparently, she thinks your girlfriend is cooler.)" },
      { who: "Koichi Hirose", line: "I-I have to keep running, but… you two really do make a lovely couple! Echoes!" },
      { who: "Stray Cat", line: "…mrrp. (A bubble floats over, gently boops Yoyo, then drifts toward Reana. It seems to approve of her.)" },
      { who: "Okuyasu Nijimura", line: "Oi, Yoyo! This song's gotta be for you, man. You're so obviously in love it's almost embarrassing! Za Hando!" },
    ],
    secret: "Carved into the bench under the cherry tree: 'Y + R, 2026.' Somebody was here before you.",
  },

  coast: {
    intro: "A message bottle has washed up on the Morioh coast. Josuke thinks it might be another clue. Pull back the waves and investigate.",
    bottleNote: "If you're reading this: yes, I was thinking about you. I usually am.",
  },

  walkerLines: ["Lovely weather for an incident!", "Have you seen those little Harvest things?", "Yukako is asking everyone about Yoyo.", "Keep an eye out for Harvest units.", "Rohan has shut himself in his studio again…", "Happy almost New Year!"],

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
