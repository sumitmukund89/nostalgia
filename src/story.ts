export type Kid = "boy" | "girl";
export type GameId = "cricket" | "kite" | "antenna" | "cassette";

export type Memory = { id: string; name: string; note: string; icon: string };

export type Choice = {
  label: string;
  result: string; // what happens, {name} = kid's name, {he} = woh/wo
  memory: Memory;
};

export type Chapter = {
  id: string;
  time: string; // little stamp: "Somvaar, 7:20 subah"
  title: string;
  art: string; // painted scene id, or photo key
  photo?: Record<Kid, string>; // /photos/... used when the file exists
  intro: string;
  choices?: Choice[];
  game?: GameId;
  gameIntro?: string;
};

// Every line here is original. No brands, shows or real characters.
export const CHAPTERS: Chapter[] = [
  {
    id: "subah",
    time: "Somvaar · 7:20 subah",
    title: "Subah ki bhaag-daud",
    art: "tiffin",
    photo: { boy: "/photos/boy-morning.jpg", girl: "/photos/girl-morning.jpg" },
    intro:
      "Mummy ki awaaz pure mohalle ne suni: \"{name}! Doodh khatam karo, van wala bhaiya horn de rahe hain!\" Baalon mein sarson ka tel, ek moze mein ched, aur dabbe mein... karele ki sabzi.",
    choices: [
      {
        label: "Karela chupke se doston ke dabbe se exchange karun{ga}",
        result: "Recess mein Raju ne aaloo ke parathe de diye. Business ho gaya. {name} ne aaj sikha ki har dabba ek negotiation hai.",
        memory: { id: "dabba", name: "Steel ka dabba", note: "Exchange offer: karela ke badle paratha", icon: "🍱" },
      },
      {
        label: "Pet dard ka natak karun{ga}",
        result: "Mummy ne dawai nahi, seedha ek chammach ajwain dikhaya. Pet dard 4 second mein theek. Van bhi pakad li.",
        memory: { id: "ajwain", name: "Ajwain ki chammach", note: "Har bimari ka ek hi ilaaj", icon: "🥄" },
      },
      {
        label: "Doodh peeke seedha van ki taraf daudun{ga}",
        result: "Ek joota haath mein, bag aadha khula. Van wale bhaiya ne aankh maari: \"Roz ka hai tera.\"",
        memory: { id: "van", name: "School van ki seat", note: "Khidki wali seat pe pehla haq", icon: "🚐" },
      },
    ],
  },
  {
    id: "school",
    time: "Somvaar · 10:45 subah",
    title: "Class mein",
    art: "classroom",
    intro:
      "Ganit ki class. Sir ne blackboard pe sawaal likha aur bole, \"Jo hasega, woh bench pe khada hoga.\" Tabhi {name} ka ink pen leak ho gaya. Ungliyan neeli, copy neeli, izzat bhi thodi neeli.",
    choices: [
      {
        label: "Pen ko jhatak ke theek karun{ga}",
        result: "Jhatka laga, aur aage baithe Pappu ki safed shirt pe neela Picasso ban gaya. Dosti phir bhi bach gayi.",
        memory: { id: "inkpen", name: "Leak hone wala ink pen", note: "Har saal naya, har saal leak", icon: "🖋️" },
      },
      {
        label: "Peeche se dost ko chit pass karun{ga}",
        result: "Chit mein likha tha: \"Recess mein gola khayenge?\" Sir ne pakad li, padhi, aur muskura ke jeb mein rakh li.",
        memory: { id: "chit", name: "Mudi hui chit", note: "Class ka asli WhatsApp", icon: "📝" },
      },
      {
        label: "Geometry box se compass nikaal ke bench pe naam khodun{ga}",
        result: "Bench pe pehle se 14 naam the. Ab 15. Itihaas mein {name} ka naam darj ho gaya.",
        memory: { id: "geometry", name: "Geometry box", note: "Protractor kabhi use nahi hua", icon: "📐" },
      },
    ],
  },
  {
    id: "recess",
    time: "Somvaar · 12:30 dopahar",
    title: "Recess ki ghanti",
    art: "gola",
    intro:
      "Tannnn! Ghanti baji aur poora school gate ki taraf. Gola wale chacha ki thela-gaadi pe barf ghisne ki awaaz. {name} ki jeb mein hai ek pachaas paise ka sikka, poori daulat.",
    choices: [
      {
        label: "Kala khatta gola",
        result: "Zabaan kaali, kurta bhi thoda kaala. Par swaad aisa ki aaj tak kisi cafe ne match nahi kiya.",
        memory: { id: "gola", name: "Kala khatta gola", note: "Zabaan kaali karne ki guarantee", icon: "🍧" },
      },
      {
        label: "Imli aur chooran ki pudiya",
        result: "Pehli chuski pe aankhein band. Doston ne bhi haath phaila diye. Aadhi pudiya donation mein gayi.",
        memory: { id: "imli", name: "Imli ki pudiya", note: "Khatta-meetha, sab baant ke", icon: "🌰" },
      },
      {
        label: "Sikka bacha ke gullak mein daalun{ga}",
        result: "Doston ne kanjoos bola. Par gullak ab bhaari ho raha hai, aur {name} ke sapne bhi: ek nayi cycle.",
        memory: { id: "sikka", name: "Pachaas paise ka sikka", note: "Gullak ki pehli eent", icon: "🪙" },
      },
    ],
  },
  {
    id: "cricket",
    time: "Somvaar · 5:30 shaam",
    title: "Gully cricket",
    art: "cricket",
    intro:
      "Homework baad mein. Gali mein eenton ke wicket lag chuke hain. Rules sabko pata hain: ek tip ek haath, deewar pe lagi toh out, aur jo khidki todega, woh ball laayega. {name} ki batting aayi hai.",
    game: "cricket",
    gameIntro: "Ball aate hi sahi waqt pe tap karo. 6 ball, jitne run bana sako.",
  },
  {
    id: "patang",
    time: "Sankranti · 2:00 dopahar",
    title: "Chhat pe patang",
    art: "kite",
    intro:
      "Poore shehar ki chhat pe ek hi awaaz: \"Kaata!\" {name} ki patang aasmaan mein, charkhi chhote bhai ke haath mein. Saamne wali chhat se ek laal patang paas aa rahi hai. Pench ladane ka waqt.",
    game: "kite",
    gameIntro: "Dabaa ke rakho to dheel, chhodo to khinchaav. Dhaage ko beech ke hare hisse mein rakho aur saamne wali patang kaato.",
  },
  {
    id: "lightgayi",
    time: "Budhvaar · 8:15 raat",
    title: "Light gayi!",
    art: "lantern",
    intro:
      "Poore mohalle ne ek saath chillaya: \"Aaaa!\" Light gayi. Mummy ne lalten jalayi, Papa ne haath ka pankha uthaya, aur sab chhat pe. Upar taare, neeche machchhar.",
    choices: [
      {
        label: "Antakshari shuru karo",
        result: "Har baar 'ma' pe atak gaye. Dadi ne 1960 ka gaana gaake sabko hara diya.",
        memory: { id: "antakshari", name: "Antakshari ki haar", note: "Dadi undefeated champion", icon: "🎶" },
      },
      {
        label: "Lalten ke saamne haathon se parchhaai banao",
        result: "Deewar pe hiran bana, phir kutta, phir kuch aisa jo kisi ko samajh nahi aaya. {name} ne usse 'dinosaur' ghoshit kar diya.",
        memory: { id: "lalten", name: "Lalten ki roshni", note: "Parchhaaiyon ka cinema", icon: "🏮" },
      },
      {
        label: "Chhat pe chatai bichha ke taare gino",
        result: "Gintee 47 pe atki, neend aa gayi. Subah mummy ne bataya, light toh 9 baje hi aa gayi thi.",
        memory: { id: "taare", name: "Chhat ki chatai", note: "Saptarishi dhoondhne ki koshish", icon: "✨" },
      },
    ],
  },
  {
    id: "sunday",
    time: "Ravivaar · 9:00 subah",
    title: "Sunday ka TV",
    art: "tv",
    intro:
      "Hafte ka sabse bada din. Poora parivaar ek kaale-safed TV ke saamne, padosi bhi. Bas ek dikkat: screen pe sirf jhilmil. Papa chhat se chilla rahe hain, \"Aaya? Ab aaya?\" Antenna ghumane ki zimmedari {name} ki hai.",
    game: "antenna",
    gameIntro: "Antenna ghumao jab tak tasveer saaf na ho jaaye. Saaf hote hi chhodo mat!",
  },
  {
    id: "cassette",
    time: "Ravivaar · 4:00 shaam",
    title: "Cassette ka jugaad",
    art: "cassette",
    intro:
      "Mama ji ki di hui gaanon ki cassette phir se uljhi. Tape recorder ne tape kha liya. Jugaad sabko pata hai: ek pencil, aur bahut saara sabr.",
    game: "cassette",
    gameIntro: "Pencil ko gol-gol ghumao (ungli se circle banao) aur saari tape wapas lapeto.",
  },
  {
    id: "chhuttiyan",
    time: "Mai-June · garmi ki chhuttiyan",
    title: "Nani ka ghar",
    art: "mango",
    intro:
      "Train ki khidki, ek surahi, aur 22 ghante ka safar. Nani ke ghar pahunchte hi aam ki peti, aangan mein khaat, aur cousins ki poori fauj. Do mahine, na homework, na alarm.",
    choices: [
      {
        label: "Pedh pe chadh ke kachche aam todo",
        result: "Maali kaka ne dekh liya. {name} ne itni tez daud lagayi ki Olympics waale bhi sharma jaayein. Aam phir bhi haath mein tha.",
        memory: { id: "aam", name: "Kachcha aam aur namak", note: "Chori ka swaad sabse meetha", icon: "🥭" },
      },
      {
        label: "Cousins ke saath ludo ki baazi",
        result: "Saanp ne teen baar kaata. Phir ek cousin ne board ulta kar diya. Classic khandaani ending.",
        memory: { id: "ludo", name: "Ludo ka board", note: "Har game ka end jhagde pe", icon: "🎲" },
      },
      {
        label: "Doston ko inland letter likho",
        result: "\"Main yahan theek hoon, aasha hai tum bhi theek hoge.\" Letter pahuncha tab tak {name} wapas aa chuk{a} tha.",
        memory: { id: "chitthi", name: "Neela inland letter", note: "Jawaab aane mein teen hafte", icon: "✉️" },
      },
    ],
  },
];

export const GAME_MEMORY: Record<GameId, (score: number) => Memory> = {
  cricket: (s) => ({ id: "bat", name: "Tapka hua bat", note: s >= 12 ? `${s} run, mohalle ka hero` : `${s} run, kal phir try`, icon: "🏏" }),
  kite: (s) => ({ id: "patang", name: s ? "Kaati hui laal patang" : "Toota hua manjha", note: s ? "Kaata! Poori chhat naachi" : "Agli Sankranti pakka", icon: "🪁" }),
  antenna: (s) => ({ id: "antenna", name: "Chhat ka antenna", note: s ? "Tasveer saaf, parivaar khush" : "Jhilmil mein hi dekh liya", icon: "📡" }),
  cassette: (s) => ({ id: "pencil", name: "Pencil aur cassette", note: s ? "Tape bach gayi, gaana chal pada" : "Aadhi tape, poora pyaar", icon: "📼" }),
};

export const DEFAULT_NAMES: Record<Kid, string> = { boy: "Bablu", girl: "Gudiya" };

export const fill = (s: string, name: string, kid: Kid) =>
  s.replaceAll("{name}", name).replaceAll("{ga}", kid === "girl" ? "gi" : "ga").replaceAll("{a}", kid === "girl" ? "i" : "a");
