/** Part 4 Morioh landmarks positioned on the current illustrated town map (0–1000 map units). */
export type LocationId = "mender" | "school" | "studio" | "store" | "park" | "alley" | "coast" | "square" | "tower";

export type Location = { id: LocationId; name: string; district: string; x: number; y: number; r: number; episode: string; title: string; icon: string };

export const LOCATIONS: Location[] = [
  { id: "mender", name: "Higashikata Residence", district: "Morioh Suburbs", x: 690, y: 212, r: 52, episode: "DIAMOND IS UNBREAKABLE · HIGASHIKATA RESIDENCE", title: "Crazy Diamond Repairs the Clues", icon: "💎" },
  { id: "school", name: "Budogaoka High School", district: "Budogaoka", x: 165, y: 100, r: 82, episode: "DIAMOND IS UNBREAKABLE · BUDOGAOKA HIGH", title: "Yukako’s Test of Love", icon: "💗" },
  { id: "studio", name: "Rohan’s House", district: "Kotodai · Block 2", x: 540, y: 110, r: 62, episode: "DIAMOND IS UNBREAKABLE · ROHAN KISHIBE", title: "Heaven’s Door: The Yoyo Files", icon: "📖" },
  { id: "store", name: "Kameyu Market", district: "Morioh · Shopping District", x: 190, y: 490, r: 88, episode: "DIAMOND IS UNBREAKABLE · KAMEYU MARKET", title: "A Very Bizarre Shopping Trip", icon: "🛍️" },
  { id: "park", name: "Angelo Rock", district: "Jozenji", x: 580, y: 690, r: 68, episode: "DIAMOND IS UNBREAKABLE · ANGELO ROCK", title: "A Strange Local Landmark", icon: "🪨" },
  { id: "alley", name: "Ghost Girl’s Alley", district: "Kotodai · near Owson", x: 255, y: 735, r: 44, episode: "DIAMOND IS UNBREAKABLE · EPISODE 17", title: "Reimi Sugimoto’s Warning", icon: "👻" },
  { id: "coast", name: "Morioh Port", district: "Morioh Harbour", x: 935, y: 855, r: 50, episode: "DIAMOND IS UNBREAKABLE · MORIOH PORT", title: "A Message from the Harbour", icon: "⚓" },
  { id: "square", name: "Morioh Station", district: "Station Square", x: 500, y: 478, r: 74, episode: "DIAMOND IS UNBREAKABLE · MORIOH STATION", title: "A New Year in Morioh", icon: "🚉" },
  { id: "tower", name: "Super Fly · Transmission Tower", district: "Morioh Outskirts", x: 830, y: 340, r: 58, episode: "DIAMOND IS UNBREAKABLE · SUPER FLY", title: "The Man Living in a Tower", icon: "🗼" },
];

export const SPRITE_SPOTS: [number, number][] = [
  [335, 150], [470, 222], [830, 92], [905, 300], [780, 560], [395, 562],
  [60, 445], [110, 602], [445, 702], [300, 858], [545, 925], [862, 722],
];

export const EGGS: { id: "pool" | "vending" | "boat" | "bridge"; x: number; y: number; r: number }[] = [
  { id: "pool", x: 70, y: 262, r: 36 },
  { id: "vending", x: 452, y: 822, r: 16 },
  { id: "boat", x: 466, y: 938, r: 20 },
  { id: "bridge", x: 818, y: 502, r: 28 },
];

export const WALKERS: { path: string; dur: number; hair: string; coat: string }[] = [
  { path: "M618,500 A118,118 0 1 1 382,500 A118,118 0 1 1 618,500", dur: 46, hair: "fill-ink", coat: "fill-pop-pink" },
  { path: "M30,885 L200,842 L400,816 L620,808 L400,816 L200,842 Z", dur: 70, hair: "fill-pop-yellow", coat: "fill-pop-teal" },
  { path: "M330,30 Q402,160 372,280 Q300,342 80,356 Q300,342 372,280 Q402,160 330,30", dur: 80, hair: "fill-pop-purple", coat: "fill-pop-yellow" },
  { path: "M960,92 L790,262 L662,386 L790,262 Z", dur: 52, hair: "fill-pop-red", coat: "fill-paper" },
  { path: "M625,690 A45,62 0 1 1 535,690 A45,62 0 1 1 625,690", dur: 38, hair: "fill-ink", coat: "fill-pop-green" },
];

export const LAMPS: [number, number][] = [
  [338, 20], [372, 78], [390, 148], [362, 232], [213, 348], [55, 372], [286, 268],
  [388, 532], [612, 532], [618, 468], [385, 605], [476, 600], [650, 640], [818, 715],
  [234, 690], [272, 690], [240, 742], [270, 760], [246, 782],
];

export const WAVES: [number, number][] = [
  [120, 940], [260, 962], [640, 930], [760, 960], [900, 950], [830, 430], [860, 380], [815, 600], [700, 760], [680, 800],
];


/** Character snapshots pinned beside each Morioh landmark. Image sources are linked from JoJo anime artwork galleries. */
export const POLAROIDS: { id: string; name: string; x: number; y: number; rotate: number; image: string }[] = [
  { id: "josuke", name: "JOSUKE", x: 748, y: 168, rotate: -7, image: "https://ogre.natalie.mu/media/news/comic/2016/0219/jojo_visual07.jpg?imdensity=1&impolicy=hq&imwidth=1460" },
  { id: "yukako", name: "YUKAKO", x: 232, y: 190, rotate: 6, image: "https://ami.animecharactersdatabase.com/uploads/chars/8148-1013672314.png" },
  { id: "rohan", name: "ROHAN", x: 600, y: 128, rotate: 5, image: "https://ogre.natalie.mu/media/news/comic/2016/0219/jojo_visual03.jpg?imwidth=750" },
  { id: "shigechi", name: "SHIGECHI", x: 282, y: 440, rotate: -5, image: "https://static.jojowiki.com/images/1/14/latest/20191015215914/Shigechi_KeyArt.png" },
  { id: "koichi", name: "KOICHI", x: 640, y: 710, rotate: 7, image: "https://ogre.natalie.mu/media/news/comic/2016/0219/jojo_visual010.jpg?imdensity=1&impolicy=lt&imwidth=1200" },
  { id: "jotaro", name: "JOTARO", x: 835, y: 770, rotate: 5, image: "https://ogre.natalie.mu/media/news/comic/2016/0219/jojo_visual04.jpg?imdensity=1&impolicy=hq&imwidth=1460" },
  { id: "okuyasu", name: "OKUYASU", x: 540, y: 525, rotate: -4, image: "https://static.jojowiki.com/images/thumb/8/80/latest/20210907213301/Okuyasu_Nijimura_Infobox_Anime.png/400px-Okuyasu_Nijimura_Infobox_Anime.png" },
];
