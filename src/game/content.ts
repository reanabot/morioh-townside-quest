/**
 * ============================================================
 *  EVERYTHING PERSONAL LIVES IN THIS ONE FILE.
 *  Change names, questions, messages, memories and photos here.
 *
 *  Photos / artwork: put an image address between the quotes of any
 *  `photo: ""` or `art: ""`. While it is empty, the game shows a
 *  clearly labelled "add later" frame instead.
 *  `mapImage: ""` uses the built-in town map; put an address to swap it.
 *
 *  Each personal photo also has a `focus` ("left% top%"): the part of the
 *  picture kept in view when the frame crops it. Photos are never stretched.
 * ============================================================
 */
import photo1 from "@/assets/memory-1-first-date.jpg.asset.json";
import photo2 from "@/assets/memory-2-favourite-picture.jpg.asset.json";
import photo3 from "@/assets/memory-3-dtf-night.jpg.asset.json";
import photo4 from "@/assets/memory-4-stayed.jpg.asset.json";
import photo5 from "@/assets/memory-5-secret.jpg.asset.json";
import photo6 from "@/assets/memory-6-favourite-1.jpg.asset.json";
import photo7 from "@/assets/memory-7-favourite-2.jpg.asset.json";
import photo8 from "@/assets/memory-8-favourite-3.jpg.asset.json";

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
    reimi: { name: "Reimi Sugimoto", role: "Ghost · Guardian of Ghost Girl’s Alley", art: "" },
    keeper: { name: "Shigekiyo Yangu (Shigechi)", role: "Stand User · Harvest", art: "https://static.jojowiki.com/images/1/14/latest/20191015215914/Shigechi_KeyArt.png" },
    stranger: { name: "Okuyasu Nijimura", role: "Stand User · The Hand", art: "https://static.jojowiki.com/images/thumb/8/80/latest/20210907213301/Okuyasu_Nijimura_Infobox_Anime.png/400px-Okuyasu_Nijimura_Infobox_Anime.png" },
  },

  intro: {
    episode: "MORIOH, 1999 — AN UNUSUAL CASE",
    title: "THE BOYFRIEND INVESTIGATION",
    text: "Yohaan, a strange Stand phenomenon has scattered fragments of your relationship across Morioh. Memories, inside jokes, little moments and things you might have forgotten are waiting to be uncovered. Your mission? Piece them all together and prove just how well you know the girl who's made her way into your story. Morioh is counting on you.",
  },

  restore: {
    intro: "OI, YOYO! Crazy Diamond can fix almost anything — but it can’t put a memory back together unless you find the pieces first. Help me restore these clues. And try not to break anything else, alright?",
    puzzles: [
      { id: "frame", object: "Cracked photo frame", emoji: "🖼️", title: "First Date: Bugis (Solace)", photo: photo1.url, focus: "55% 50%", message: "Bugis — Solace. The actual first date, the beginning of the story, and a memory worth keeping." },
      { id: "ticket", object: "Photograph", emoji: "📸", title: "My Fav Pic of You", photo: photo2.url, focus: "50% 40%", message: "The photo that makes her stop scrolling every single time. This one belongs here." },
      { id: "mug", object: "Date-night keepsake", emoji: "💌", title: "DTF Night", photo: photo3.url, focus: "50% 60%", message: "A night out, a favourite memory, and one more little piece of your story restored." },
    ],
    finalMemory: { title: "The Memory That Stayed", photo: photo4.url, focus: "50% 60%", message: "" },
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
        title: "A RATHER ODD SUBJECT",
        narration: "Rohan Kishibe. Manga artist. I was minding my own business when this boy caught my attention. Not that I go looking for interesting people. They tend to find me. Hm. Let's see if he's worth the ink.",
        panels: [
          { label: "FIRST IMPRESSION", reveal: "That smile is irritatingly difficult to ignore. The hair has a certain shape to it, too. Hmph. A decent face is one thing; having the nerve to know how to use it is another." },
          { label: "HIS OBSESSIONS", reveal: "JoJo, anime, guitar, music, the gym. He can talk about the things he likes for ages. At least he has interests. I can't stand people with nothing in their heads." },
          { label: "THE INBOX", reveal: "Good-morning messages. Updates. Replies at all hours. The two of them seem to have an ongoing conversation that never quite ends. Rather excessive. Though, apparently, neither objects." },
        ],
      },
      {
        title: "THE DETAILS PEOPLE MISS",
        narration: "The obvious details are easy to draw. They're also boring. What matters is what a person does when nobody is asking them to perform. I've been paying attention.",
        panels: [
          { label: "THAT VOICE", reveal: "Guitar playing, music, that sleepy voice on calls. Hm. He has a better soundtrack than most people I meet. I suppose that counts for something." },
          { label: "ANNOYING HABITS", reveal: "Dad jokes. Calling Reana a cougar. An alarming commitment to being unserious. I wouldn't put most of it in a manga. Unfortunately, she seems to find it funny." },
          { label: "HE NOTICES", reveal: "He watches her vlogs, listens to her voice notes, remembers that she likes cars. More importantly, he notices when something is wrong. That's harder to fake than a charming smile." },
        ],
      },
      {
        title: "A MATTER OF CHARACTER",
        narration: "I don't care for sentimental people who make grand declarations and do very little. So I looked at how he actually behaves. The results are… more interesting than expected.",
        panels: [
          { label: "BOUNDARIES", reveal: "He doesn't push when she isn't comfortable. He listens. He gives her room to speak without turning every disagreement into a contest. Basic manners, perhaps. You'd be surprised how rare they are." },
          { label: "WHEN THINGS GO WRONG", reveal: "He asks what's bothering her. He doesn't expect her to explain everything perfectly. And when he's made a mistake, he can admit it. Hm. A useful quality." },
          { label: "THE EFFECT", reveal: "She seems more willing to try, to improve, to take herself seriously. He encourages her without trying to take the credit. I notice these things. It's my job to notice." },
        ],
      },
      {
        title: "SCENES WORTH KEEPING",
        narration: "A story is made of specific moments. Not vague promises or dramatic speeches. These are the scenes that seem to have stayed with them.",
        panels: [
          { label: "BUGIS — SOLACE", reveal: "Their first date. A little nervousness, by the look of it. Still, she remembers the details. That usually tells me more than people realise." },
          { label: "THE DANDIYA INCIDENT", reveal: "She turned up unexpectedly. His reaction was apparently quite something. I wasn't there, unfortunately. A missed opportunity for a very good expression study." },
          { label: "NOVEMBER 9", reveal: "He asked her to be his girlfriend. An important date. She's made certain I don't forget it. As if I would." },
        ],
      },
      {
        title: "AN UNFINISHED STORY",
        narration: "Distance complicates things. It changes the rhythm of a story, and some people aren't particularly good at keeping one going. These two, however, appear to be managing.",
        panels: [
          { label: "STILL IN TOUCH", reveal: "Messages in the morning. Calls that stretch late into the night. Little updates about absolutely nothing. Somehow, those seem to matter most." },
          { label: "WHAT COMES NEXT", reveal: "He talks about growing together. About the ordinary days, not just the exciting ones. Hm. Ambitious. I wonder whether he understands how much work a long story takes." },
          { label: "MY CONCLUSION", reveal: "He's ridiculous at times. A little too pleased with his own jokes, perhaps. But he's attentive, patient, and genuinely cares about her. I suppose he's not a bad character to have around. Don't make me repeat that." },
        ],
      },
    ],
  },

  /** One surprise per Harvest on the map (12 of them, in order). */
  sprites: [
    { type: "Compliment", text: "Your smile is actually SO pretty?? Like hello???", photo: "" },
    { type: "Compliment", text: "I could listen to you talk about JJBA for hours. You get so excited and it's so cute.", photo: "" },
    { type: "Compliment", text: "I love how you can be the most unserious person ever and then suddenly say something so thoughtful.", photo: "" },
    { type: "Compliment", text: "You're genuinely so patient with me, even when I'm being a LOT. I appreciate that more than you know.", photo: "" },
    { type: "Compliment", text: "You make the distance feel less annoying just by being part of my everyday.", photo: "" },
    { type: "Compliment", text: "Your eyes are SO pretty. I get why I keep staring at them.", photo: "" },
    { type: "Compliment", text: "Your laugh, your voice, your stupid little jokes. Actually obsessed with all of it.", photo: "" },
    { type: "Compliment", text: "You always make me feel comfortable enough to say what's on my mind, and you actually listen.", photo: "" },
    { type: "Compliment", text: "I admire how you think about things and how you keep trying to become a better person.", photo: "" },
    { type: "Compliment", text: "You somehow manage to make me laugh when I'm fully committed to being mad at you. Rude.", photo: "" },
    { type: "Compliment", text: "You make me want to work on myself too. I love that we get to grow together.", photo: "" },
    { type: "Compliment", text: "I really, really admire you as a person. And I'm very glad I get to call you mine.", photo: "" },
  ],
  spriteReward: { title: "HARVEST’S BIG FIND!", text: "Every Harvest unit has returned with a clue. Shigechi is thrilled. Josuke has no idea how many snacks this is going to cost.", photo: "" },
  cutscene: [
    { caption: "Meanwhile, on a quiet street…", speaker: "keeper", line: "My Harvest found EVERYTHING! Coins, buttons… and this shiny pocket watch!" },
    { caption: "A shadow falls across the pavement.", speaker: "stranger", line: "Excuse me. That watch is mine. I only wish to eat my lunch in peace." },
    { caption: "The Harvest line up. Very politely.", speaker: "keeper", line: "Sorry, mister! Here — they polished it for you too." },
    { caption: "The stranger bows, and is gone before anyone blinks.", speaker: "keeper", line: "…Weird guy. Anyway! All my treasures go to Yoyo now!" },
  ],

  shop: {
    intro: "KAMEYU MARKET · MORIOH SHOPPING LIST",
    items: [
      { name: "One (1) braincell for Yoyo", price: "", note: "Priceless." },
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
    secretPhoto: { photo: photo5.url, focus: "50% 100%", caption: "The photo nobody else gets to see." },
    surprise: "You looked back…! Just kidding. Reimi has one last message for you: she knows how much you mean to her. Even the spirits can tell.",
  },

  park: {
    encounters: [
      { who: "Joseph Joestar", line: "Listen here, young man! A happy relationship takes patience, good timing, and knowing when to keep your mouth shut. Now, where did those ducks go?" },
      { who: "Shizuka Joestar", line: "Mmm! (She points at Reana, then gives Yoyo a very serious little thumbs-down. Apparently, she thinks your girlfriend is cooler.)" },
      { who: "Koichi Hirose", line: "I-I have to keep running, but… you two really do make a lovely couple! Echoes ACT 3!" },
      { who: "Stray Cat", line: "…mrrp. (A bubble floats over, gently boops Yoyo, then drifts toward Reana. It seems to approve of her.)" },
      { who: "Okuyasu Nijimura", line: "Oi, Yoyo! This song's gotta be for you, man. You're so obviously in love it's almost embarrassing! Za Hando!" },
    ],
    secret: "A page from Rohan Kishibe’s manga has blown beneath Angelo Rock. In the margin, written in tiny ink: ‘Y + R, 2026.’ Heaven’s Door must have left you a little message.",
  },

  coast: {
    intro: "A message bottle has drifted into Morioh Port. Josuke thinks it might be another clue. Search the harbour water and investigate.",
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
      photos: [{ photo: photo6.url, focus: "50% 75%", caption: "Favourite photo #1" }, { photo: photo7.url, focus: "50% 60%", caption: "Favourite photo #2" }, { photo: photo8.url, focus: "50% 70%", caption: "Favourite photo #3" }],
      memories: [
        "When I surprised you at Dandiya night, and the night you made me the luckiest girl in the world by asking me to be your girlfriend.",
        "DTF night obvi ;)",
      ],
      funny: ["When we called Varun for the first time and I acted a bit younger than what I actually was."],
      highlights: [
        "All the fights we’ve had, and the way you deal with them in such a respectful manner.",
        "All our deep talks that helped us understand each other on the level we do today.",
      ],
    },
    love: {
      compliments: [
        "Big biceps and muscles.",
        "That pretty smile.",
        "Fluffy hair!!",
        "He replies quick.",
        "Beautiful light-brown eyes.",
        "Being able to stare at him for hours.",
        "His side profile. Holy shit.",
        "INSANE jawline.",
        "Blessed me with gym pics every day. Wow, he's dedicated.",
        "Oh, anime nerd. Cute.",
        "He loves JJBA like LOVES JJBA.",
        "Him in a black top.",
        "Guitar boy!!",
        "Aww, he loves his friends so much. So cute.",
        "His music taste is like dad music. So cute.",
        "He gets so excited every time he talks about something he loves.",
        "I LOVE HIS VOICE. So adorable.",
        "He said wheyyy, I look nice.",
        "He called me prettyyyyy.",
        "His laugh.",
        "His sleepy voice. OMG.",
      ],
      littleThings: [
        "He texts me every morning.",
        "Checks in on me throughout the day.",
        "Busy boy, but still manages to make time for me.",
        "Keeps calling me a cougar. LMAO.",
        "Texts me even when he's at a party.",
        "Replies to my TikToks with 'hi'.",
        "He watched all my vlogs, listened to my voice notes and commented on them in great detail.",
        "He remembered that I liked cars.",
        "He saves my snaps in chat and calls me pretty.",
        "I love his dad flicks and dad jokes.",
        "Asks me about my day and actually wants to hear the answer.",
        "Notices when something's wrong even when I don't directly say it.",
        "He gets so happy when I show interest in things he likes.",
        "He can make me feel better with one message.",
        "He gives me random updates throughout the day.",
        "He texts me good morning every day and we go to sleep on call.",
        "He tells me throughout the day how much he misses me.",
        "He always walks on the road side of the pavement.",
      ],
      admire: [
        "He opened up to me about his past and has such a positive mindset.",
        "The way he thinks about things. I can only admire it; I wish I looked at life the way he does.",
        "I love his personality.",
        "Super respectful. He always makes sure we're both comfortable.",
        "He immediately apologised when he thought he had made me uncomfortable. So respectful.",
        "His patience with me.",
        "He's actually communicating instead of making me guess what's wrong.",
        "He's so protective.",
        "He always listens to me.",
        "How he inspires me to be a better version of myself every day.",
        "He doesn't judge me.",
        "How supportive he is of me.",
        "How he can be so unserious and so mature at the same time.",
        "I really admire him as a person.",
        "He makes me feel so comfortable around him.",
        "He keeps me accountable and cares about me becoming a better person.",
        "He sends me really sweet messages to remind me I'm a good person.",
        "He asks about my day and genuinely listens to the answer.",
        "He's always trying to understand me and how I'm feeling.",
        "He talks about how much we'll grow as a couple and become better people.",
      ],
      notice: [
        "When I went to China, he kept checking in and made sure I got there safely.",
        "He remembers the random little things I tell him, even when I forget I've mentioned them.",
        "Somehow gets me laughing when I'm trying so hard to stay annoyed.",
        "Even when things get difficult, he tries to understand where I'm coming from.",
        "He gives me room to be myself and is patient with me on the not-so-easy days.",
        "We can disagree and still be kind to each other. That means a lot to me.",
        "When I tell him something doesn't feel right, he takes it seriously.",
        "He doesn't just say sorry — he actually tries to do better afterwards.",
        "The way his whole face lit up when I surprised him at Dandiya.",
        "That November 9th when we made this official. Definitely one for the memory book.",
        "He knows when I need a little reassurance, sometimes before I even ask.",
        "We always find our way back to talking things through instead of leaving them unsaid.",
        "Even with the distance, he makes me feel like we're still part of each other's everyday lives.",
        "I love how much we trust each other.",
        "It's funny how naturally he's become part of so many parts of my life.",
        "He makes even the most ordinary days feel a little better.",
        "And honestly, I'm really glad it's him.",
      ],
    },

    year2027: {
      dates: ["A proper fancy dinner of my choice ofc", "A movie night pleaseeeeeee — Spider-Man, I already dibs"],
      places: ["All the places in the world we want to travel together"],
      activities: ["Teach you how to cook", "You teach me how to play guitar"],
      lookingForward: ["More years and my life with you in it"],
    },
    letter: {
      greeting: "Dear Yohaan,",
      paragraphs: [
        "I hope you liked the little game I made for you and I know it isnt obvious but its based of off part 4 since thats your favourite. Anyways, I am so incredibly lucky to be going into 2027 with you. There is no one else I rather than you, You make me so much better and so so so incredibly happy. I have no idea what i wld do without your support.",
        "How we were at the start of the year to how we are now was unplanned to say the least (get it, clara la san) anyways I woudlnt have it any other way, our past has shaped the way we look at relationships no doubt, but your helping me break away from that and showing me the most beautiful side of what it is to be in love with someone. This feeling nothing can replace it, no one can replace it. I love you so much. everytime i type it out i feel like im not doing myself justice for the amount of love i feel towards you.",
        "Im so excited for another year with you and to many more to come, because we will be highschool sweethearts. I dont know about you but u dont really have a choice sorry ur getting married to me. hehe anyways i love you 3000, forever, to the moon and back. My soulmate, my best friend, my support system, my everything. I feel so bad for others because i doubt they wld ever experience a love like we have for each other hehe. I love you Yohaan. Happy neww yearrrrr and cheers to an amazing 2027 with the love of my life.",
      ],
      closing: "",
    },
  },
};

export type CastId = keyof typeof content.cast;
