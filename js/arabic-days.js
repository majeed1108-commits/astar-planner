/* =======================================================================
   ARABIC: the 90-day course content (Egyptian "Masri" and Levantine "Shami").
   Each day uses the same shape, so the engine in js/arabic.js can run any day:
     vocab    new words and phrases, each with an Egyptian (eg) and Levantine (lv) form
     grammar  short explanations, then "build" items you construct yourself
     speak    the partner's questions you answer aloud (and the AI scenario)
     listen   one dialogue per dialect with questions
     compare  Egyptian vs Levantine pairs, a "which dialect?" sort and switch drills
     extra    optional challenges for days with more time
   Transliteration: 2 = hamza (also Cairo/Beirut/Damascus "q"), 3 = ع, 7 = ح, kh = خ, gh = غ, sh = ش.
   Doubled vowels are long (aa, ii, uu). Egyptian ج is "g", Levantine ج is "j".
   A form with f: is the feminine (talking to, or as, a woman). "self" items change with your own gender.
   ======================================================================= */

const AR_PHASES = [
  { n: 1, from: 1, to: 30, name: "Foundation", goal: "Basic independent conversation: 5–10 minutes in each dialect by Day 30.", english: "English explanations whenever needed (Days 1–15), then more Arabic in the explanations (Days 16–30).", watch: 30 },
  { n: 2, from: 31, to: 60, name: "Conversational fluency", goal: "Spontaneous speech: 15–20 minutes on familiar topics in each dialect by Day 60.", english: "Arabic for most exercises (Days 31–45), then whole sections in the dialect (Days 46–60).", watch: 45 },
  { n: 3, from: 61, to: 90, name: "Intensive fluency", goal: "30 minutes in each dialect without English by Day 90.", english: "Arabic is the default. English only to rescue comprehension.", watch: 60 }
];
const arPhase = (day) => AR_PHASES.find(p => day >= p.from && day <= p.to) || AR_PHASES[2];

// How much English the coach uses, from the immersion rules.
function arEnglishLevel(day) {
  if (day <= 15) return { key: "full", label: "English allowed", note: "English explanations whenever you need them." };
  if (day <= 30) return { key: "mixed", label: "More Arabic", note: "Explanations start mixing in Arabic. Translations are hidden until you tap." };
  if (day <= 45) return { key: "mostly", label: "Mostly Arabic", note: "Conversation exercises run in Arabic. English only on request." };
  if (day <= 60) return { key: "dialect", label: "In the dialect", note: "Whole sections run in the target dialect." };
  return { key: "immersion", label: "Full immersion", note: "Arabic by default. English only when you're lost." };
}

const AR_EXAM_DAYS = [7, 14, 21, 28, 35, 42, 49, 56, 63, 70, 77, 84];
const AR_PHASE_TESTS = { 30: "Phase 1 test: a 5–10 minute conversation in each dialect", 60: "Phase 2 test: a 15–20 minute conversation in each dialect", 90: "Final examination: 30 minutes in each dialect, listening, storytelling, debate, switching and slang" };

// The whole route, one line a day. Days with full content live in AR_DAYS below.
const AR_SYLLABUS = [
  "", // 1-based
  "Hello, who are you, where are you from",
  "Me and my family",
  "Numbers 1–20, age and phone numbers",
  "My day: present-tense verbs",
  "Food, drink and ordering at a café",
  "Wanting, needing and liking",
  "Week 1 exam",
  "Time, days of the week and \"when?\"",
  "The past tense I: what I did yesterday",
  "Shopping, prices and bargaining",
  "Directions, taxis and getting around",
  "The future: Egyptian ha- vs Levantine ra7",
  "Feelings and how you are today",
  "Week 2 exam",
  "Work and study",
  "Weather and places in the city",
  "The past tense II: went, saw, said",
  "Invitations, plans and arrangements",
  "Phone calls and voice notes",
  "Health, the body and the doctor",
  "Week 3 exam",
  "Home, describing things and comparing",
  "Opinions: I think, I agree, I don't",
  "Travel and hotels",
  "Guests, hospitality and polite expressions",
  "Right now vs every day: Egyptian bi- vs Levantine 3am",
  "Describing people",
  "Week 4 exam",
  "Telling a short story: then, after that, because",
  "Phase 1 test",
  "Childhood memories (was/used to)",
  "Friends and relationships",
  "Phones, apps and social media",
  "Money, prices and work problems",
  "Week 5 exam",
  "Ramadan, Eid and everyday religious expressions",
  "Food culture: home cooking vs eating out",
  "Sport and football talk",
  "Films and series: retelling a plot",
  "Slang pack 1: everyday reactions",
  "Complaining politely (and not so politely)",
  "Week 6 exam",
  "Giving advice: if I were you",
  "Conditionals: if, when, unless",
  "Dreams and future plans",
  "Family life: arguments and opinions",
  "Travel stories: what went wrong",
  "Humour basics: teasing and banter",
  "Week 7 exam",
  "Connected speech: how natives really say it",
  "Weddings, births and occasions",
  "News in simple dialect",
  "Shopping disputes and returns",
  "Neighbours and the street",
  "Slang pack 2: Masri vs Shami street talk",
  "Week 8 exam",
  "Explaining a process step by step",
  "Pros and cons: weighing choices",
  "Telling a long story with suspense",
  "Phase 2 test",
  "Fast talk: natural speed listening",
  "Sarcasm and irony",
  "Week 9 exam",
  "Idioms pack 1",
  "Unfamiliar topics: talking around words you don't know",
  "Debate: defending your opinion",
  "Explaining a complicated feeling",
  "Dialect switching under pressure",
  "Idioms pack 2",
  "Week 10 exam",
  "Society and change",
  "Work and ambition: a job interview",
  "Arguing and making up",
  "Detailed experiences: the best and worst day",
  "Humour: jokes and comebacks",
  "Your recurring mistakes clinic",
  "Week 11 exam",
  "Hypotheticals: what would you do",
  "Persuading someone",
  "Culture: Egypt vs the Levant",
  "Long free conversation (Egyptian)",
  "Long free conversation (Levantine)",
  "Three-way chat: one Egyptian and one Levantine friend",
  "Week 12 exam",
  "Final review: vocabulary gaps",
  "Final review: speaking speed",
  "Final review: listening at native speed",
  "Final review: switching and slang",
  "Rest, light conversation and confidence",
  "Day 90 final examination"
];

const AR_DAYS = {};

AR_DAYS[1] = {
  title: "Hello, who are you, where are you from",
  goal: "Greet someone, say who you are and where you're from, and keep a first conversation going in both dialects.",
  targets: ["Greet and answer \"how are you?\" without thinking", "Ask and give a name, origin and where you live", "Say you don't understand and ask for it again or slower", "Hear which dialect someone is speaking from 6 marker words"],
  vocab: [
    { id: "salam", en: "Hello (peace be upon you)", shared: true, eg: { ar: "السلام عليكم", tr: "is-salaamu 3alaykum" }, lv: { ar: "السلام عليكم", tr: "is-salaamu 3alaykum" }, note: "Works everywhere, any time. The reply is wa 3alaykum is-salaam (وعليكم السلام)." },
    { id: "hi", en: "Hi", eg: { ar: "أهلاً", tr: "ahlan" }, lv: { ar: "مرحبا", tr: "mar7aba" }, note: "Both are understood in both places, but mar7aba is the everyday Levantine hello and ahlan (or ahlan wa sahlan) is the classic Egyptian one." },
    { id: "hi-reply", en: "Hi to you too (reply)", eg: { ar: "أهلاً بيك", tr: "ahlan biik" }, lv: { ar: "أهلين", tr: "ahlein" }, note: "Egyptian: ahlan biik to a man, ahlan biiki to a woman. Levantine: ahlein, or mar7abtein (\"two hellos\") back to a mar7aba." },
    { id: "morning", en: "Good morning", shared: true, eg: { ar: "صباح الخير", tr: "saba7 il-kheer" }, lv: { ar: "صباح الخير", tr: "saba7 il-kheer" }, note: "Reply: saba7 in-nuur (صباح النور), \"morning of light\". Same in both." },
    { id: "howru", en: "How are you? (to a man)", eg: { ar: "إزيك؟", tr: "izzayyak?", f: { ar: "إزيك؟", tr: "izzayyik?" } }, lv: { ar: "كيفك؟", tr: "kiifak?", f: { ar: "كيفك؟", tr: "kiifik?" } }, note: "The ending changes for a woman: izzayyik / kiifik. Same spelling, different vowel." },
    { id: "howru2", en: "How are you doing? / What's new? (to a man)", eg: { ar: "عامل إيه؟", tr: "3aamil eh?", f: { ar: "عاملة إيه؟", tr: "3amla eh?" } }, lv: { ar: "شو أخبارك؟", tr: "shu akhbaarak?", f: { ar: "شو أخبارك؟", tr: "shu akhbaarik?" } }, note: "Egyptian literally \"what are you doing?\"; Levantine literally \"what's your news?\"." },
    { id: "fine", self: true, en: "I'm fine, thank God", eg: { ar: "كويس، الحمد لله", tr: "kwayyis, il-7amdu lillaah", f: { ar: "كويسة، الحمد لله", tr: "kwayyisa, il-7amdu lillaah" } }, lv: { ar: "منيح، الحمدلله", tr: "mnii7, il-7amdilla", f: { ar: "منيحة، الحمدلله", tr: "mnii7a, il-7amdilla" } }, note: "kwayyis (Egyptian) and mnii7 (Levantine) both mean good/fine. This is one of the fastest ways to tell the dialects apart." },
    { id: "very-good", en: "Very good", eg: { ar: "كويس أوي", tr: "kwayyis awi" }, lv: { ar: "منيح كتير", tr: "mnii7 ktiir" }, note: "\"Very\" is awi in Egyptian, ktiir in Levantine. ktiir can also go first: ktiir mnii7." },
    { id: "tamam", en: "Great / all good", shared: true, eg: { ar: "تمام", tr: "tamaam" }, lv: { ar: "تمام", tr: "tamaam" }, note: "Used constantly in both: \"I'm good\", \"OK\", \"perfect\"." },
    { id: "name-q", en: "What's your name? (to a man)", eg: { ar: "اسمك إيه؟", tr: "ismak eh?", f: { ar: "اسمك إيه؟", tr: "ismik eh?" } }, lv: { ar: "شو اسمك؟", tr: "shu ismak?", f: { ar: "شو اسمك؟", tr: "shu ismik?" } }, note: "Egyptian puts \"what\" (eh) at the end; Levantine puts \"what\" (shu) at the start." },
    { id: "my-name", en: "My name is …", shared: true, eg: { ar: "اسمي …", tr: "ismi …" }, lv: { ar: "اسمي …", tr: "ismi …" }, note: "Same in both. -i on the end means \"my\": ismi = my name." },
    { id: "nice", en: "Nice to meet you", eg: { ar: "فرصة سعيدة", tr: "forSa sa3iida" }, lv: { ar: "تشرّفنا", tr: "tsharrafna" }, note: "Both phrases are heard in both places. Egyptian reply: w ana as3ad (\"and I'm happier\"). Levantine reply: ish-sharaf ili (\"the honour is mine\")." },
    { id: "from-q", en: "Where are you from? (to a man)", eg: { ar: "إنت منين؟", tr: "inta mneen?", f: { ar: "إنتي منين؟", tr: "inti mneen?" } }, lv: { ar: "من وين إنت؟", tr: "min ween inte?", f: { ar: "من وين إنتي؟", tr: "min ween inti?" } }, note: "Egyptian mneen = \"from where\" in one word, at the end. Levantine min ween = \"from where\", at the start." },
    { id: "from-a", en: "I'm from Britain", shared: true, eg: { ar: "أنا من بريطانيا", tr: "ana min briTanya" }, lv: { ar: "أنا من بريطانيا", tr: "ana min briTanya" }, note: "Swap in your country or city: ana min London, ana min Birmingham." },
    { id: "live-q", en: "Where do you live? (to a man)", eg: { ar: "ساكن فين؟", tr: "saakin feen?", f: { ar: "ساكنة فين؟", tr: "sakna feen?" } }, lv: { ar: "وين ساكن؟", tr: "ween saakin?", f: { ar: "وين ساكنة؟", tr: "ween sakne?" } }, note: "Where = feen (Egyptian, at the end) and ween (Levantine, at the start). saakin literally \"living/residing\"." },
    { id: "live-a", self: true, en: "I live in London", eg: { ar: "أنا ساكن في لندن", tr: "ana saakin fi London", f: { ar: "أنا ساكنة في لندن", tr: "ana sakna fi London" } }, lv: { ar: "أنا ساكن بلندن", tr: "ana saakin b-London", f: { ar: "أنا ساكنة بلندن", tr: "ana sakne b-London" } }, note: "Levantine usually says b- for \"in\" (b-London); Egyptian says fi." },
    { id: "what", en: "What?", eg: { ar: "إيه؟", tr: "eh?" }, lv: { ar: "شو؟", tr: "shu?" }, note: "The single most useful dialect marker. Hear eh: Egyptian. Hear shu: Levantine." },
    { id: "where", en: "Where?", eg: { ar: "فين؟", tr: "feen?" }, lv: { ar: "وين؟", tr: "ween?" }, note: "" },
    { id: "yes", en: "Yes", eg: { ar: "أيوه", tr: "aywa" }, lv: { ar: "إي", tr: "ee" }, note: "aywa is understood in the Levant too, but ee (or eh) is the everyday Levantine yes." },
    { id: "no", en: "No", shared: true, eg: { ar: "لأ", tr: "la2" }, lv: { ar: "لأ", tr: "la2" }, note: "Said with a short stop at the end." },
    { id: "thanks", en: "Thank you", shared: true, eg: { ar: "شكراً", tr: "shukran" }, lv: { ar: "شكراً", tr: "shukran" }, note: "Levantine speakers also say yislamu (يسلمو) and, in Lebanon, merci." },
    { id: "welcome", en: "You're welcome / don't mention it", eg: { ar: "العفو", tr: "il-3afw" }, lv: { ar: "ولو", tr: "walaw" }, note: "walaw is very Levantine (\"come on, no need\"). Egyptians say il-3afw or 3afwan." },
    { id: "please", en: "Excuse me / please (to a man)", shared: true, eg: { ar: "لو سمحت", tr: "law sama7t", f: { ar: "لو سمحتي", tr: "law sama7ti" } }, lv: { ar: "لو سمحت", tr: "law sama7t", f: { ar: "لو سمحتي", tr: "law sama7ti" } }, note: "Getting attention and asking politely. Same in both." },
    { id: "dont-understand", self: true, en: "I don't understand", eg: { ar: "مش فاهم", tr: "mish faahim", f: { ar: "مش فاهمة", tr: "mish fahma" } }, lv: { ar: "مش فاهم", tr: "mish faahim", f: { ar: "مش فاهمة", tr: "mish fahme" } }, note: "Identical for men. The feminine ending shows the sound rule: Egyptian -a, Levantine often -e." },
    { id: "again", en: "Can you say it again?", eg: { ar: "ممكن تقول تاني؟", tr: "mumkin ti2uul taani?" }, lv: { ar: "فيك تعيد كمان مرة؟", tr: "fiik t3iid kamaan marra?" }, note: "\"Can you\": Egyptian mumkin, Levantine fiik. \"Again\": Egyptian taani, Levantine kamaan marra." },
    { id: "slowly", en: "Slowly, please", eg: { ar: "بالراحة لو سمحت", tr: "bir-raa7a law sama7t" }, lv: { ar: "شوي شوي لو سمحت", tr: "shway shway law sama7t" }, note: "" },
    { id: "speak-little", self: true, en: "I speak a little Arabic", eg: { ar: "بتكلم عربي شوية", tr: "batkallim 3arabi shwayya" }, lv: { ar: "بحكي عربي شوي", tr: "ba7ki 3arabi shway" }, note: "\"Speak\": Egyptian itkallim, Levantine 7aka. \"A little\": shwayya vs shway." },
    { id: "speak-en", en: "Do you speak English? (to a man)", eg: { ar: "بتتكلم إنجليزي؟", tr: "bititkallim ingiliizi?", f: { ar: "بتتكلمي إنجليزي؟", tr: "bititkallimi ingiliizi?" } }, lv: { ar: "بتحكي إنكليزي؟", tr: "bti7ki inkliizi?", f: { ar: "بتحكي إنكليزي؟", tr: "bti7ki inkliizi?" } }, note: "Levantine bti7ki is the same written form for a man and a woman; for a woman it's said bti7ki with a longer final -ii." },
    { id: "mean", en: "What does … mean?", eg: { ar: "يعني إيه …؟", tr: "ya3ni eh …?" }, lv: { ar: "شو يعني …؟", tr: "shu ya3ni …?" }, note: "Your best friend for learning from natives." },
    { id: "now", en: "Now", eg: { ar: "دلوقتي", tr: "dilwa2ti" }, lv: { ar: "هلّق", tr: "halla2" }, note: "Two completely different words. Instant dialect giveaway." },
    { id: "really", en: "Really? / Seriously?", eg: { ar: "بجد؟", tr: "bi-gad?" }, lv: { ar: "عن جد؟", tr: "3an jad?" }, note: "Same root (ج), and you can hear the sound rule: g in Egypt, j in the Levant." },
    { id: "and-you", en: "And you? (to a man)", eg: { ar: "وإنت؟", tr: "w inta?", f: { ar: "وإنتي؟", tr: "w inti?" } }, lv: { ar: "وإنت؟", tr: "w inte?", f: { ar: "وإنتي؟", tr: "w inti?" } }, note: "" },
    { id: "bye", en: "Goodbye", eg: { ar: "مع السلامة", tr: "ma3a s-salaama" }, lv: { ar: "مع السلامة", tr: "ma3 is-salaame" }, note: "Same words, different sound: the Levantine ending often turns -a into -e. Levantine reply: alla ma3ak (\"God be with you\")." }
  ],
  grammar: [
    { title: "No \"am / is / are\" in the present", body: "Arabic simply puts the two things side by side. ana kwayyis = \"I (am) fine\". ana min briTanya = \"I (am) from Britain\". You never need a word for \"am\" in the present.",
      ex: [{ eg: "أنا كويس — ana kwayyis", lv: "أنا منيح — ana mnii7", en: "I'm fine" }, { eg: "أنا من لندن — ana min London", lv: "أنا من لندن — ana min London", en: "I'm from London" }] },
    { title: "Talking to a man or a woman", body: "\"You\" changes: Egyptian inta (man) / inti (woman); Levantine inte (man) / inti (woman). \"Your\" is an ending: -ak to a man, -ik to a woman. ismak = your name (man), ismik = your name (woman).",
      ex: [{ eg: "إزيك؟ — izzayyak? / izzayyik?", lv: "كيفك؟ — kiifak? / kiifik?", en: "How are you? (man / woman)" }] },
    { title: "Where the question word goes", body: "Egyptian usually leaves the question word at the END of the sentence, where the answer would go. Levantine usually puts it at the START. This single habit makes you sound native, and mixing it up is the most common learner error.",
      ex: [{ eg: "اسمك إيه؟ — ismak eh?", lv: "شو اسمك؟ — shu ismak?", en: "What's your name?" }, { eg: "ساكن فين؟ — saakin feen?", lv: "وين ساكن؟ — ween saakin?", en: "Where do you live?" }] },
    { title: "\"Not\" with describing words: mish", body: "Put mish in front of an adjective or an -ing style word in both dialects. mish faahim = not understanding = \"I don't understand\".",
      ex: [{ eg: "مش كويس — mish kwayyis", lv: "مش منيح — mish mnii7", en: "not good" }] }
  ],
  build: [
    { en: "What's your name? (to a woman)", d: "eg", a: ["ismik eh", "اسمك ايه"], uses: ["name-q"] },
    { en: "What's your name? (to a woman)", d: "lv", a: ["shu ismik", "شو اسمك"], uses: ["name-q"] },
    { en: "I'm not good.", d: "eg", self: true, a: { m: ["ana mish kwayyis", "mish kwayyis", "انا مش كويس", "مش كويس"], f: ["ana mish kwayyisa", "mish kwayyisa", "انا مش كويسة", "مش كويسة"] }, uses: ["fine"] },
    { en: "I'm not good.", d: "lv", self: true, a: { m: ["ana mish mnii7", "mish mnii7", "انا مش منيح", "مش منيح"], f: ["ana mish mnii7a", "mish mnii7a", "انا مش منيحة", "مش منيحة"] }, uses: ["fine"] },
    { en: "Where do you live now? (to a man)", d: "eg", a: ["saakin feen dilwa2ti", "inta saakin feen dilwa2ti", "ساكن فين دلوقتي", "انت ساكن فين دلوقتي"], uses: ["live-q", "now"] },
    { en: "Where do you live now? (to a man)", d: "lv", a: ["ween saakin halla2", "halla2 ween saakin", "وين ساكن هلق", "هلق وين ساكن"], uses: ["live-q", "now"] },
    { en: "Where are you from? (to a woman)", d: "eg", a: ["inti mneen", "انتي منين"], uses: ["from-q"] },
    { en: "Where are you from? (to a woman)", d: "lv", a: ["min ween inti", "من وين انتي"], uses: ["from-q"] },
    { en: "I don't understand. Slowly, please.", d: "eg", self: true, a: { m: ["mish faahim bir-raa7a law sama7t", "مش فاهم بالراحة لو سمحت"], f: ["mish fahma bir-raa7a law sama7t", "مش فاهمة بالراحة لو سمحت"] }, uses: ["dont-understand", "slowly"] },
    { en: "I don't understand. Slowly, please.", d: "lv", self: true, a: { m: ["mish faahim shway shway law sama7t", "مش فاهم شوي شوي لو سمحت"], f: ["mish fahme shway shway law sama7t", "مش فاهمة شوي شوي لو سمحت"] }, uses: ["dont-understand", "slowly"] },
    { en: "Really? Do you speak English? (to a man)", d: "eg", a: ["bi-gad bititkallim ingiliizi", "بجد بتتكلم انجليزي"], uses: ["really", "speak-en"] },
    { en: "Really? Do you speak English? (to a man)", d: "lv", a: ["3an jad bti7ki inkliizi", "عن جد بتحكي انكليزي"], uses: ["really", "speak-en"] },
    { en: "What does \"tamaam\" mean?", d: "eg", a: ["ya3ni eh tamaam", "يعني ايه تمام"], uses: ["mean", "tamam"] },
    { en: "What does \"tamaam\" mean?", d: "lv", a: ["shu ya3ni tamaam", "شو يعني تمام"], uses: ["mean", "tamam"] }
  ],
  speak: {
    scenario: "You've just met someone at a friend's house. Greet them, swap names, where you're from and where you live, and keep it going for as long as you can. If you get lost, ask them to repeat or slow down in Arabic.",
    eg: { partner: "Kariim", prompts: [
      { ar: "السلام عليكم!", tr: "is-salaamu 3alaykum!", en: "Peace be upon you!", accept: ["wa3alaykum", "3alaykum", "عليكم"], model: "wa 3alaykum is-salaam" },
      { ar: "إزيك؟", tr: "izzayyak?", en: "How are you?", accept: ["kwayyis", "kwayyisa", "tamaam", "7amdu", "كويس", "كويسة", "تمام", "الحمد"], model: "kwayyis, il-7amdu lillaah. w inta?" },
      { ar: "اسمك إيه؟", tr: "ismak eh?", en: "What's your name?", accept: ["ismi", "اسمي", "ana "], model: "ismi Sam. w inta?" },
      { ar: "إنت منين؟", tr: "inta mneen?", en: "Where are you from?", accept: ["min", "من"], model: "ana min briTanya." },
      { ar: "ساكن فين دلوقتي؟", tr: "saakin feen dilwa2ti?", en: "Where do you live now?", accept: ["saakin", "sakna", "ساكن", "ساكنة", "fi", "في"], model: "saakin fi London." },
      { ar: "بتتكلم عربي؟", tr: "bititkallim 3arabi?", en: "Do you speak Arabic?", accept: ["aywa", "shwayya", "batkallim", "أيوه", "ايوه", "شوية", "بتكلم"], model: "aywa, batkallim 3arabi shwayya." },
      { ar: "فرصة سعيدة!", tr: "forSa sa3iida!", en: "Nice to meet you!", accept: ["as3ad", "اسعد", "أسعد", "sa3iida", "سعيدة"], model: "w ana as3ad!" }
    ] },
    lv: { partner: "Raami", prompts: [
      { ar: "مرحبا!", tr: "mar7aba!", en: "Hi!", accept: ["ahlein", "mar7aba", "mar7abtein", "أهلين", "اهلين", "مرحبا", "مرحبتين"], model: "ahlein!" },
      { ar: "كيفك؟", tr: "kiifak?", en: "How are you?", accept: ["mnii7", "mnii7a", "tamaam", "7amdilla", "منيح", "منيحة", "تمام", "الحمد"], model: "mnii7, il-7amdilla. w inte?" },
      { ar: "شو اسمك؟", tr: "shu ismak?", en: "What's your name?", accept: ["ismi", "اسمي", "ana "], model: "ismi Sam. w inte?" },
      { ar: "من وين إنت؟", tr: "min ween inte?", en: "Where are you from?", accept: ["min", "من"], model: "ana min briTanya." },
      { ar: "وين ساكن هلّق؟", tr: "ween saakin halla2?", en: "Where do you live now?", accept: ["saakin", "sakne", "ساكن", "ساكنة", "b", "ب"], model: "saakin b-London." },
      { ar: "بتحكي عربي؟", tr: "bti7ki 3arabi?", en: "Do you speak Arabic?", accept: ["ee", "shway", "ba7ki", "إي", "اي", "شوي", "بحكي"], model: "ee, ba7ki 3arabi shway." },
      { ar: "تشرّفنا!", tr: "tsharrafna!", en: "Nice to meet you!", accept: ["sharaf", "الشرف", "tsharrafna", "تشرفنا"], model: "ish-sharaf ili!" }
    ] }
  },
  listen: {
    eg: { title: "Meeting Kariim in Cairo", lines: [
      { s: "Sam", ar: "السلام عليكم.", tr: "is-salaamu 3alaykum.", en: "Peace be upon you." },
      { s: "Kariim", ar: "وعليكم السلام. إزيك؟", tr: "wa 3alaykum is-salaam. izzayyak?", en: "And peace be upon you. How are you?" },
      { s: "Sam", ar: "كويس، الحمد لله. وإنت؟", tr: "kwayyis, il-7amdu lillaah. w inta?", en: "Fine, thank God. And you?" },
      { s: "Kariim", ar: "تمام. اسمك إيه؟", tr: "tamaam. ismak eh?", en: "Great. What's your name?" },
      { s: "Sam", ar: "اسمي سام. وإنت؟", tr: "ismi Sam. w inta?", en: "My name's Sam. And you?" },
      { s: "Kariim", ar: "أنا كريم. إنت منين يا سام؟", tr: "ana Kariim. inta mneen ya Sam?", en: "I'm Kariim. Where are you from, Sam?" },
      { s: "Sam", ar: "أنا من بريطانيا. بتكلم عربي شوية بس.", tr: "ana min briTanya. batkallim 3arabi shwayya bass.", en: "I'm from Britain. I only speak a little Arabic." },
      { s: "Kariim", ar: "لأ، إنت بتتكلم كويس أوي! ساكن فين؟", tr: "la2, inta bititkallim kwayyis awi! saakin feen?", en: "No, you speak really well! Where do you live?" },
      { s: "Sam", ar: "ساكن في لندن.", tr: "saakin fi London.", en: "I live in London." },
      { s: "Kariim", ar: "فرصة سعيدة يا سام.", tr: "forSa sa3iida ya Sam.", en: "Nice to meet you, Sam." },
      { s: "Sam", ar: "وأنا أسعد. مع السلامة.", tr: "w ana as3ad. ma3a s-salaama.", en: "Nice to meet you too. Goodbye." }
    ], qs: [
      { q: "Where does Sam live?", o: ["London", "Cairo", "Beirut", "Manchester"], a: 0 },
      { q: "What does Kariim say about Sam's Arabic?", o: ["He speaks really well", "He should speak slower", "He doesn't understand him", "He should speak English"], a: 0 },
      { q: "\"bass\" in \"batkallim 3arabi shwayya bass\" means…", o: ["only", "very", "now", "again"], a: 0 }
    ] },
    lv: { title: "Meeting Raami in Damascus", lines: [
      { s: "Sam", ar: "مرحبا!", tr: "mar7aba!", en: "Hi!" },
      { s: "Raami", ar: "أهلين! كيفك؟", tr: "ahlein! kiifak?", en: "Hi! How are you?" },
      { s: "Sam", ar: "منيح، الحمدلله. وإنت؟", tr: "mnii7, il-7amdilla. w inte?", en: "Good, thank God. And you?" },
      { s: "Raami", ar: "تمام. شو اسمك؟", tr: "tamaam. shu ismak?", en: "Great. What's your name?" },
      { s: "Sam", ar: "اسمي سام. وإنت؟", tr: "ismi Sam. w inte?", en: "My name's Sam. And you?" },
      { s: "Raami", ar: "أنا رامي. من وين إنت يا سام؟", tr: "ana Raami. min ween inte ya Sam?", en: "I'm Raami. Where are you from, Sam?" },
      { s: "Sam", ar: "أنا من بريطانيا. بحكي عربي شوي بس.", tr: "ana min briTanya. ba7ki 3arabi shway bass.", en: "I'm from Britain. I only speak a little Arabic." },
      { s: "Raami", ar: "لأ، عم تحكي منيح كتير! وين ساكن هلّق؟", tr: "la2, 3am ti7ki mnii7 ktiir! ween saakin halla2?", en: "No, you're speaking really well! Where do you live now?" },
      { s: "Sam", ar: "ساكن بلندن.", tr: "saakin b-London.", en: "I live in London." },
      { s: "Raami", ar: "تشرّفنا يا سام.", tr: "tsharrafna ya Sam.", en: "Nice to meet you, Sam." },
      { s: "Sam", ar: "الشرف إلي. يلا، مع السلامة.", tr: "ish-sharaf ili. yalla, ma3 is-salaame.", en: "The pleasure's mine. Right, goodbye." },
      { s: "Raami", ar: "الله معك.", tr: "alla ma3ak.", en: "God be with you." }
    ], qs: [
      { q: "What's the man's name?", o: ["Raami", "Kariim", "Sam", "Samiir"], a: 0 },
      { q: "\"3am ti7ki mnii7 ktiir\" means…", o: ["You're speaking really well", "Speak slowly", "You speak a little", "Do you speak Arabic?"], a: 0 },
      { q: "\"alla ma3ak\" is used to…", o: ["say goodbye", "say hello", "say thank you", "ask a question"], a: 0 }
    ] }
  },
  compare: {
    pairs: [
      ["what", "eh (end)", "shu (start)"], ["where", "feen", "ween"], ["now", "dilwa2ti", "halla2"], ["very", "awi", "ktiir"],
      ["good", "kwayyis", "mnii7"], ["How are you?", "izzayyak?", "kiifak?"], ["I speak", "batkallim", "ba7ki"], ["a little", "shwayya", "shway"],
      ["really?", "bi-gad?", "3an jad?"], ["yes", "aywa", "ee"], ["you're welcome", "il-3afw", "walaw"], ["can you…?", "mumkin…?", "fiik…?"], ["again", "taani", "kamaan marra"]
    ],
    sounds: [
      "ج is \"g\" in Egypt (gad, ingiliizi) and \"j\" in the Levant (jad).",
      "ق is usually a glottal stop \"2\" in both Cairo and the cities of the Levant: ti2uul, halla2.",
      "A final -a often becomes -e in Levantine: salaama → salaame, fahma → fahme.",
      "Question words: Egyptian at the end (ismak eh?), Levantine at the start (shu ismak?)."
    ],
    sort: [
      { ar: "شو اسمك؟", tr: "shu ismak?", d: "lv" }, { ar: "اسمك إيه؟", tr: "ismak eh?", d: "eg" }, { ar: "وين ساكن؟", tr: "ween saakin?", d: "lv" },
      { ar: "دلوقتي", tr: "dilwa2ti", d: "eg" }, { ar: "هلّق", tr: "halla2", d: "lv" }, { ar: "بجد؟", tr: "bi-gad?", d: "eg" },
      { ar: "عن جد؟", tr: "3an jad?", d: "lv" }, { ar: "كويس أوي", tr: "kwayyis awi", d: "eg" }, { ar: "منيح كتير", tr: "mnii7 ktiir", d: "lv" },
      { ar: "ولو", tr: "walaw", d: "lv" }, { ar: "إنت منين؟", tr: "inta mneen?", d: "eg" }, { ar: "بحكي عربي شوي", tr: "ba7ki 3arabi shway", d: "lv" }
    ],
    switch: [
      { from: "eg", ar: "إزيك؟", tr: "izzayyak?", en: "How are you?", a: ["kiifak", "كيفك"] },
      { from: "eg", ar: "اسمك إيه؟", tr: "ismak eh?", en: "What's your name?", a: ["shu ismak", "شو اسمك"] },
      { from: "eg", ar: "ساكن فين؟", tr: "saakin feen?", en: "Where do you live?", a: ["ween saakin", "وين ساكن"] },
      { from: "eg", ar: "كويس أوي", tr: "kwayyis awi", en: "Very good", a: ["mnii7 ktiir", "ktiir mnii7", "منيح كتير", "كتير منيح"] },
      { from: "lv", ar: "عن جد؟", tr: "3an jad?", en: "Really?", a: ["bi-gad", "بجد"] },
      { from: "lv", ar: "بحكي عربي شوي", tr: "ba7ki 3arabi shway", en: "I speak a little Arabic", a: ["batkallim 3arabi shwayya", "بتكلم عربي شوية"] },
      { from: "lv", ar: "فيك تعيد كمان مرة؟", tr: "fiik t3iid kamaan marra?", en: "Can you say it again?", a: ["mumkin ti2uul taani", "ممكن تقول تاني"] },
      { from: "lv", ar: "من وين إنت؟", tr: "min ween inte?", en: "Where are you from?", a: ["inta mneen", "انت منين"] }
    ]
  },
  extra: [
    "Record a 60-second introduction of yourself in Egyptian, then the same in Levantine, without notes. Listen back: did any word from the other dialect slip in?",
    "Write your introduction in Arabic script, five lines per dialect.",
    "Find a street-interview video from Cairo and one from Beirut or Damascus. Count every eh/shu, feen/ween and dilwa2ti/halla2 you hear.",
    "Have a second AI conversation in each dialect where you ask every question yourself."
  ]
};

// Placement: a short honest check of where you start, in each dialect.
const AR_PLACEMENT = [
  { d: "eg", ar: "إزيك؟", tr: "izzayyak?", o: ["How are you?", "Where are you?", "Who are you?", "What do you want?"], a: 0, lvl: 1 },
  { d: "lv", ar: "كيفك؟", tr: "kiifak?", o: ["How are you?", "Where are you from?", "What's this?", "Are you OK to go?"], a: 0, lvl: 1 },
  { d: "eg", ar: "عايز إيه؟", tr: "3aayiz eh?", o: ["What do you want?", "What's your name?", "What time is it?", "Where is it?"], a: 0, lvl: 2 },
  { d: "lv", ar: "شو بدك؟", tr: "shu biddak?", o: ["What do you want?", "What did you say?", "Where are you?", "How much is it?"], a: 0, lvl: 2 },
  { d: "eg", ar: "رايح فين دلوقتي؟", tr: "raayi7 feen dilwa2ti?", o: ["Where are you going now?", "When are you coming?", "Who's going with you?", "Why are you leaving?"], a: 0, lvl: 3 },
  { d: "lv", ar: "وين رايح هلّق؟", tr: "ween raayi7 halla2?", o: ["Where are you going now?", "Where were you yesterday?", "Who's there now?", "Are you tired now?"], a: 0, lvl: 3 },
  { d: "eg", ar: "امبارح كنت تعبان أوي ومنزلتش الشغل", tr: "imbaari7 kunt ta3baan awi w-ma-nziltish ish-shughl", o: ["Yesterday I was very tired and didn't go to work", "Tomorrow I'll be busy at work", "I was very happy at work yesterday", "I'm tired of work every day"], a: 0, lvl: 4 },
  { d: "lv", ar: "مبارح كنت كتير تعبان وما رحت عالشغل", tr: "mbaari7 kint ktiir ta3baan w-ma ri7t 3ash-shighl", o: ["Yesterday I was very tired and didn't go to work", "Tomorrow I'll be busy at work", "I was very happy at work yesterday", "I'm tired of work every day"], a: 0, lvl: 4 },
  { d: "eg", ar: "لو كنت أعرف إنك جاي كنت استنيتك", tr: "law kunt a3raf innak gaay kunt istannitak", o: ["If I'd known you were coming, I'd have waited for you", "I know you're coming, so I'll wait", "You came and I wasn't waiting", "Wait for me, I'm coming"], a: 0, lvl: 5 },
  { d: "lv", ar: "لو بعرف إنك جاي كنت استنيتك", tr: "law ba3rif innak jaaye kint stanneitak", o: ["If I'd known you were coming, I'd have waited for you", "I know you're coming, so I'll wait", "You came and I wasn't waiting", "Wait for me, I'm coming"], a: 0, lvl: 5 }
];

AR_DAYS[2] = {
  title: "Me and my family",
  goal: "Talk about your family in both dialects: who's who, names, where they live, and the polite replies people expect.",
  targets: ["Say my father, mother, brother, sister in both dialects without mixing", "Point at a photo: \"this is…\", \"his/her name is…\"", "Say what you have and don't have (Egyptian ma…sh vs Levantine ma)", "React politely when someone mentions their family"],
  vocab: [
    { id: "family", en: "Family", eg: { ar: "عيلة", tr: "3eela" }, lv: { ar: "عيلة", tr: "3eile" }, note: "Same word, and you can hear the Levantine final -e again." },
    { id: "ahl", en: "My family / my parents", shared: true, eg: { ar: "أهلي", tr: "ahli" }, lv: { ar: "أهلي", tr: "ahli" }, note: "ahl means your people: parents and close family. Very common in both." },
    { id: "father", en: "My father", eg: { ar: "أبويا", tr: "abuuya" }, lv: { ar: "بيي", tr: "bayyi" }, note: "Both also say baba. Your father: abuuk (Egyptian), bayyak (Levantine)." },
    { id: "mother", en: "My mother", eg: { ar: "أمي", tr: "ummi" }, lv: { ar: "إمي", tr: "immi" }, note: "Both also say mama. Notice u in Egypt, i in the Levant." },
    { id: "brother", en: "My brother", eg: { ar: "أخويا", tr: "akhuuya" }, lv: { ar: "خيي", tr: "khayyi" }, note: "A brother: akh (Egyptian), khayy (Levantine)." },
    { id: "sister", en: "My sister", eg: { ar: "أختي", tr: "ukhti" }, lv: { ar: "أختي", tr: "ikhti" }, note: "Same spelling. Egyptian says ukhti, Levantine ikhti." },
    { id: "son", en: "My son", shared: true, eg: { ar: "ابني", tr: "ibni" }, lv: { ar: "ابني", tr: "ibni" }, note: "" },
    { id: "daughter", en: "My daughter", shared: true, eg: { ar: "بنتي", tr: "binti" }, lv: { ar: "بنتي", tr: "binti" }, note: "bint also means girl." },
    { id: "husband", en: "My husband", eg: { ar: "جوزي", tr: "goozi" }, lv: { ar: "جوزي", tr: "jozi" }, note: "The ج rule again: g in Egypt, j in the Levant." },
    { id: "wife", en: "My wife", eg: { ar: "مراتي", tr: "miraati" }, lv: { ar: "مرتي", tr: "marti" }, note: "" },
    { id: "kids", en: "The kids", eg: { ar: "العيال", tr: "il-3iyaal" }, lv: { ar: "الولاد", tr: "il-wlaad" }, note: "Egyptians also say il-wilaad; il-3iyaal is the everyday Egyptian word." },
    { id: "friend", en: "My friend (a man)", eg: { ar: "صاحبي", tr: "saa7bi" }, lv: { ar: "رفيقي", tr: "rfii2i" }, note: "For a female friend: sa7biti (Egyptian), rfii2ti (Levantine)." },
    { id: "siblings-q", en: "Do you have brothers and sisters? (to a man)", eg: { ar: "عندك إخوات؟", tr: "3andak ikhwaat?" }, lv: { ar: "عندك إخوة؟", tr: "3andak ikhwe?" }, note: "3and = \"at\": 3andi = I have, 3andak = you have (man), 3andik = you have (woman)." },
    { id: "have-bro-sis", en: "I have a brother and a sister", eg: { ar: "عندي أخ وأخت", tr: "3andi akh w ukht" }, lv: { ar: "عندي خي وأخت", tr: "3andi khayy w ikht" }, note: "" },
    { id: "dont-have", en: "I don't have …", eg: { ar: "ماعنديش …", tr: "ma3andiish …" }, lv: { ar: "ما عندي …", tr: "ma 3andi …" }, note: "Egyptian wraps the word: ma-…-sh. Levantine just puts ma in front. A huge dialect marker." },
    { id: "married-q", en: "Are you married? (to a man)", eg: { ar: "إنت متجوز؟", tr: "inta mitgawwiz?", f: { ar: "إنتي متجوزة؟", tr: "inti mitgawwiza?" } }, lv: { ar: "إنت متجوز؟", tr: "inte mjawwaz?", f: { ar: "إنتي متجوزة؟", tr: "inti mjawwaze?" } }, note: "Same spelling, different sounds: mitgawwiz vs mjawwaz." },
    { id: "not-yet", en: "Not yet", shared: true, eg: { ar: "لسه", tr: "lissa" }, lv: { ar: "لسا", tr: "lissa" }, note: "Also \"still\": lissa hina = still here." },
    { id: "who-this", en: "Who's this? (a man)", eg: { ar: "ده مين؟", tr: "da miin?" }, lv: { ar: "مين هاد؟", tr: "miin haad?" }, note: "Egyptian puts \"who\" last again; Levantine first." },
    { id: "this-m", en: "This is … (a man)", eg: { ar: "ده …", tr: "da …" }, lv: { ar: "هاد …", tr: "haad …" }, note: "In Lebanon you'll also hear hayda." },
    { id: "this-f", en: "This is … (a woman)", eg: { ar: "دي …", tr: "di …" }, lv: { ar: "هاي …", tr: "hayy …" }, note: "In Lebanon you'll also hear hayde." },
    { id: "his-name", en: "His name is …", eg: { ar: "اسمه …", tr: "ismu …" }, lv: { ar: "اسمه …", tr: "ismo …" }, note: "\"His\" is -u in Egyptian and -o in Levantine. Same letter ه." },
    { id: "her-name", en: "What's her name?", eg: { ar: "اسمها إيه؟", tr: "ismaha eh?" }, lv: { ar: "شو اسمها؟", tr: "shu ismha?" }, note: "In Lebanon often shortened to isma." },
    { id: "where-family", en: "Where does your family live? (to a man)", eg: { ar: "أهلك ساكنين فين؟", tr: "ahlak sakniin feen?" }, lv: { ar: "وين ساكنين أهلك؟", tr: "ween saakniin ahlak?" }, note: "" },
    { id: "love-family", self: true, en: "I love my family", eg: { ar: "بحب عيلتي", tr: "ba7ibb 3eelti" }, lv: { ar: "بحب عيلتي", tr: "b7ibb 3eelti" }, note: "Present tense starts with b- in both: Egyptian ba-, Levantine often just b-." },
    { id: "mashallah", en: "Mashallah (admiring someone's family)", shared: true, eg: { ar: "ما شاء الله", tr: "ma shaa2 allaah" }, lv: { ar: "ما شاء الله", tr: "ma shaa2 alla" }, note: "Said when you see a photo of someone's children or hear good family news." },
    { id: "god-keep", en: "God keep them for you (reply about family)", eg: { ar: "ربنا يخليهوملك", tr: "rabbina ykhalliihumlak" }, lv: { ar: "الله يخليلك ياهن", tr: "alla ykhalliilak yaahun" }, note: "The polite reaction when someone talks about their family. Egyptian says rabbina (our Lord), Levantine says alla." }
  ],
  grammar: [
    { title: "Possession is an ending", body: "Add an ending to the noun: -i my, -ak your (man), -ik your (woman), -u / -o his (Egyptian / Levantine), -ha her. ism → ismi, ismak, ismik, ismu (EG) / ismo (LV), ismaha (EG) / ismha (LV).",
      ex: [{ eg: "اسمه آدم — ismu Adam", lv: "اسمه آدم — ismo Adam", en: "His name is Adam" }, { eg: "أختي — ukhti", lv: "أختي — ikhti", en: "my sister" }] },
    { title: "\"Have\" is 3and + ending", body: "There's no verb \"to have\". 3andi = at me = I have. 3andak = you have (man). 3andu (EG) / 3ando (LV) = he has. 3andaha (EG) / 3anda (LV) = she has.",
      ex: [{ eg: "عندي أخ — 3andi akh", lv: "عندي خي — 3andi khayy", en: "I have a brother" }] },
    { title: "\"Don't have\": ma…sh vs ma", body: "Egyptian wraps the word in ma- … -sh: ma3andiish. Levantine just puts ma in front: ma 3andi. Saying ma3andiish in Beirut, or ma 3andi in Cairo, instantly marks the other dialect.",
      ex: [{ eg: "ماعنديش إخوات — ma3andiish ikhwaat", lv: "ما عندي إخوة — ma 3andi ikhwe", en: "I don't have brothers or sisters" }] },
    { title: "This: da / di vs haad / hayy", body: "Egyptian: da (man/thing), di (woman/thing). Levantine: haad (man/thing), hayy (woman/thing). Egyptian often puts it after the question: da miin? Levantine before: miin haad?",
      ex: [{ eg: "دي أمي — di ummi", lv: "هاي إمي — hayy immi", en: "This is my mother" }] }
  ],
  build: [
    { en: "My brother's name is Adam.", d: "eg", a: ["akhuuya ismu Adam", "ism akhuuya Adam", "اخويا اسمه ادم"], uses: ["brother", "his-name"] },
    { en: "My brother's name is Adam.", d: "lv", a: ["khayyi ismo Adam", "ism khayyi Adam", "خيي اسمه ادم"], uses: ["brother", "his-name"] },
    { en: "I don't have a sister.", d: "eg", a: ["ma3andiish ukht", "ana ma3andiish ukht", "ماعنديش اخت"], uses: ["dont-have"] },
    { en: "I don't have a sister.", d: "lv", a: ["ma 3andi ikht", "ana ma 3andi ikht", "ما عندي اخت"], uses: ["dont-have"] },
    { en: "Who's this? (pointing at a man)", d: "eg", a: ["da miin", "miin da", "ده مين"], uses: ["who-this"] },
    { en: "Who's this? (pointing at a man)", d: "lv", a: ["miin haad", "haad miin", "مين هاد"], uses: ["who-this"] },
    { en: "This is my mother.", d: "eg", a: ["di ummi", "دي امي"], uses: ["this-f", "mother"] },
    { en: "This is my mother.", d: "lv", a: ["hayy immi", "هاي امي"], uses: ["this-f", "mother"] },
    { en: "Where does your family live? (to a man)", d: "eg", a: ["ahlak sakniin feen", "اهلك ساكنين فين"], uses: ["where-family"] },
    { en: "Where does your family live? (to a man)", d: "lv", a: ["ween saakniin ahlak", "ahlak ween saakniin", "وين ساكنين اهلك"], uses: ["where-family"] },
    { en: "I have a brother and a sister.", d: "eg", a: ["3andi akh w ukht", "عندي اخ واخت"], uses: ["have-bro-sis"] },
    { en: "I have a brother and a sister.", d: "lv", a: ["3andi khayy w ikht", "3andi akh w ikht", "عندي خي واخت"], uses: ["have-bro-sis"] },
    { en: "This is my friend. His name is Omar.", d: "eg", a: ["da saa7bi ismu Omar", "ده صاحبي اسمه عمر"], uses: ["this-m", "friend", "his-name"] },
    { en: "This is my friend. His name is Omar.", d: "lv", a: ["haad rfii2i ismo Omar", "هاد رفيقي اسمه عمر"], uses: ["this-m", "friend", "his-name"] }
  ],
  speak: {
    scenario: "Your new friend is looking at family photos on your phone. They ask who everyone is. Describe your family (real or invented), ask about theirs, and react politely.",
    eg: { partner: "Kariim", prompts: [
      { ar: "عندك إخوات؟", tr: "3andak ikhwaat?", en: "Do you have brothers and sisters?", accept: ["3andi", "ma3andiish", "aywa", "la2", "عندي", "ماعنديش", "ايوه", "لا"], model: "aywa, 3andi akh w ukht." },
      { ar: "أبوك اسمه إيه؟", tr: "abuuk ismu eh?", en: "What's your father's name?", accept: ["ismu", "اسمه", "abuuya", "ابويا"], model: "abuuya ismu Yusuf." },
      { ar: "إنت متجوز؟", tr: "inta mitgawwiz?", en: "Are you married?", accept: ["la2", "aywa", "lissa", "mitgawwiz", "mitgawwiza", "لا", "ايوه", "لسه", "متجوز", "متجوزه"], model: "la2, lissa." },
      { ar: "أهلك ساكنين فين؟", tr: "ahlak sakniin feen?", en: "Where does your family live?", accept: ["sakniin", "ساكنين", "fi", "في"], model: "ahli sakniin fi London." },
      { ar: "ده مين؟", tr: "da miin?", en: "Who's this? (pointing at a man in a photo)", accept: ["da", "ده", "akhuuya", "abuuya", "saa7bi", "اخويا", "ابويا", "صاحبي"], model: "da akhuuya. ismu Adam." },
      { ar: "وعندي بنتين، ما شاء الله عليهم.", tr: "w 3andi bintein, ma shaa2 allaah 3aleehum.", en: "And I have two daughters, mashallah.", accept: ["rabbina", "ykhalli", "ربنا", "يخلي", "shaa2", "شاء"], model: "ma shaa2 allaah! rabbina ykhalliihumlak." }
    ] },
    lv: { partner: "Raami", prompts: [
      { ar: "عندك إخوة؟", tr: "3andak ikhwe?", en: "Do you have brothers and sisters?", accept: ["3andi", "ma", "ee", "la2", "عندي", "ما", "اي", "لا"], model: "ee, 3andi khayy w ikht." },
      { ar: "شو اسم بيك؟", tr: "shu ism bayyak?", en: "What's your father's name?", accept: ["ismo", "اسمه", "bayyi", "بيي"], model: "bayyi ismo Yusuf." },
      { ar: "إنت متجوز؟", tr: "inte mjawwaz?", en: "Are you married?", accept: ["la2", "ee", "lissa", "mjawwaz", "mjawwaze", "لا", "اي", "لسا", "متجوز", "متجوزه"], model: "la2, lissa." },
      { ar: "وين ساكنين أهلك؟", tr: "ween saakniin ahlak?", en: "Where does your family live?", accept: ["saakniin", "ساكنين", "b", "ب"], model: "ahli saakniin b-London." },
      { ar: "مين هاد؟", tr: "miin haad?", en: "Who's this? (pointing at a man in a photo)", accept: ["haad", "هاد", "khayyi", "bayyi", "rfii2i", "خيي", "بيي", "رفيقي"], model: "haad khayyi. ismo Adam." },
      { ar: "وعندي بنتين، ما شاء الله.", tr: "w 3andi bintein, ma shaa2 alla.", en: "And I have two daughters, mashallah.", accept: ["alla", "ykhalli", "الله", "يخلي", "shaa2", "شاء"], model: "ma shaa2 alla! alla ykhalliilak yaahun." }
    ] }
  },
  listen: {
    eg: { title: "Family photos with Kariim", lines: [
      { s: "Kariim", ar: "ده مين؟", tr: "da miin?", en: "Who's this?" },
      { s: "Sam", ar: "ده أخويا. اسمه آدم.", tr: "da akhuuya. ismu Adam.", en: "That's my brother. His name's Adam." },
      { s: "Kariim", ar: "وده؟", tr: "w da?", en: "And this?" },
      { s: "Sam", ar: "ده أبويا، ودي أمي.", tr: "da abuuya, w di ummi.", en: "That's my dad, and that's my mum." },
      { s: "Kariim", ar: "ما شاء الله! عندك إخوات تانيين؟", tr: "ma shaa2 allaah! 3andak ikhwaat tanyiin?", en: "Mashallah! Do you have other brothers or sisters?" },
      { s: "Sam", ar: "عندي أخت كمان. اسمها سارة.", tr: "3andi ukht kamaan. ismaha Saara.", en: "I've got a sister too. Her name's Sara." },
      { s: "Kariim", ar: "وإنت متجوز؟", tr: "w inta mitgawwiz?", en: "And are you married?" },
      { s: "Sam", ar: "لأ، لسه. وإنت؟", tr: "la2, lissa. w inta?", en: "No, not yet. And you?" },
      { s: "Kariim", ar: "أيوه، متجوز وعندي بنت.", tr: "aywa, mitgawwiz w 3andi bint.", en: "Yes, I'm married and I have a daughter." },
      { s: "Sam", ar: "ربنا يخليهالك!", tr: "rabbina ykhalliihaalak!", en: "God keep her for you!" }
    ], qs: [
      { q: "Who is Adam?", o: ["Sam's brother", "Sam's father", "Kariim's son", "Sam's friend"], a: 0 },
      { q: "What's Sam's sister called?", o: ["Sara", "Mona", "Nour", "Sam doesn't have a sister"], a: 0 },
      { q: "What do we learn about Kariim?", o: ["He's married with a daughter", "He isn't married yet", "He has two brothers", "He lives with his parents"], a: 0 }
    ] },
    lv: { title: "Family photos with Raami", lines: [
      { s: "Raami", ar: "مين هاد؟", tr: "miin haad?", en: "Who's this?" },
      { s: "Sam", ar: "هاد خيي. اسمه آدم.", tr: "haad khayyi. ismo Adam.", en: "That's my brother. His name's Adam." },
      { s: "Raami", ar: "وهاد؟", tr: "w haad?", en: "And this?" },
      { s: "Sam", ar: "هاد بيي، وهاي إمي.", tr: "haad bayyi, w hayy immi.", en: "That's my dad, and that's my mum." },
      { s: "Raami", ar: "ما شاء الله! عندك إخوة غيرو؟", tr: "ma shaa2 alla! 3andak ikhwe gheiro?", en: "Mashallah! Do you have any other brothers or sisters?" },
      { s: "Sam", ar: "عندي أخت كمان. اسمها سارة.", tr: "3andi ikht kamaan. ismha Saara.", en: "I've got a sister too. Her name's Sara." },
      { s: "Raami", ar: "وإنت متجوز؟", tr: "w inte mjawwaz?", en: "And are you married?" },
      { s: "Sam", ar: "لأ، لسا. وإنت؟", tr: "la2, lissa. w inte?", en: "No, not yet. And you?" },
      { s: "Raami", ar: "إي، متجوز وعندي بنت.", tr: "ee, mjawwaz w 3andi bint.", en: "Yes, I'm married and I have a daughter." },
      { s: "Sam", ar: "الله يخليلك ياها!", tr: "alla ykhalliilak yaaha!", en: "God keep her for you!" }
    ], qs: [
      { q: "Who is in the photo with Sam's mum?", o: ["Sam's dad", "Raami's dad", "Sam's sister", "Sam's friend"], a: 0 },
      { q: "\"gheiro\" in \"3andak ikhwe gheiro?\" means…", o: ["other than him", "older", "here", "now"], a: 0 },
      { q: "How does Raami answer \"w inte?\"", o: ["Yes, married with a daughter", "No, not yet", "He has a son", "He doesn't say"], a: 0 }
    ] }
  },
  compare: {
    pairs: [
      ["my father", "abuuya", "bayyi"], ["my mother", "ummi", "immi"], ["my brother", "akhuuya", "khayyi"], ["my sister", "ukhti", "ikhti"],
      ["my husband", "goozi", "jozi"], ["my wife", "miraati", "marti"], ["the kids", "il-3iyaal", "il-wlaad"], ["my friend", "saa7bi", "rfii2i"],
      ["this (m / f)", "da / di", "haad / hayy"], ["his name", "ismu", "ismo"], ["I don't have", "ma3andiish", "ma 3andi"], ["married", "mitgawwiz", "mjawwaz"]
    ],
    sounds: [
      "\"His\" is -u in Egypt and -o in the Levant: ismu / ismo, 3andu / 3ando.",
      "Egyptian negation wraps the word (ma…sh); Levantine just uses ma.",
      "ج again: goozi vs jozi, mitgawwiz vs mjawwaz.",
      "Levantine drops short vowels more: Egyptian mitgawwiz has 3 syllables, Levantine mjawwaz starts with a cluster."
    ],
    sort: [
      { ar: "أبويا", tr: "abuuya", d: "eg" }, { ar: "بيي", tr: "bayyi", d: "lv" }, { ar: "خيي", tr: "khayyi", d: "lv" }, { ar: "أخويا", tr: "akhuuya", d: "eg" },
      { ar: "ماعنديش", tr: "ma3andiish", d: "eg" }, { ar: "ما عندي", tr: "ma 3andi", d: "lv" }, { ar: "هاي إمي", tr: "hayy immi", d: "lv" }, { ar: "دي أمي", tr: "di ummi", d: "eg" },
      { ar: "رفيقي", tr: "rfii2i", d: "lv" }, { ar: "صاحبي", tr: "saa7bi", d: "eg" }, { ar: "العيال", tr: "il-3iyaal", d: "eg" }, { ar: "مرتي", tr: "marti", d: "lv" }
    ],
    switch: [
      { from: "eg", ar: "ده أخويا", tr: "da akhuuya", en: "This is my brother", a: ["haad khayyi", "هاد خيي"] },
      { from: "eg", ar: "ماعنديش أخت", tr: "ma3andiish ukht", en: "I don't have a sister", a: ["ma 3andi ikht", "ما عندي اخت"] },
      { from: "eg", ar: "أبويا اسمه يوسف", tr: "abuuya ismu Yusuf", en: "My father's name is Yusuf", a: ["bayyi ismo Yusuf", "بيي اسمه يوسف"] },
      { from: "eg", ar: "إنت متجوز؟", tr: "inta mitgawwiz?", en: "Are you married?", a: ["inte mjawwaz", "انت متجوز"] },
      { from: "lv", ar: "هاي مرتي", tr: "hayy marti", en: "This is my wife", a: ["di miraati", "دي مراتي"] },
      { from: "lv", ar: "مين هاد؟", tr: "miin haad?", en: "Who's this?", a: ["da miin", "ده مين"] },
      { from: "lv", ar: "رفيقي ساكن بلندن", tr: "rfii2i saakin b-London", en: "My friend lives in London", a: ["saa7bi saakin fi London", "صاحبي ساكن في لندن"] },
      { from: "lv", ar: "وين ساكنين أهلك؟", tr: "ween saakniin ahlak?", en: "Where does your family live?", a: ["ahlak sakniin feen", "اهلك ساكنين فين"] }
    ]
  },
  extra: [
    "Pick five real family photos. Describe each one out loud in Egyptian, then again in Levantine: who, their name, where they live.",
    "Draw your family tree and label it twice: Egyptian words on the left, Levantine on the right.",
    "Ask your AI partner about their family and keep asking follow-up questions for 5 minutes.",
    "Voice-note challenge: record a 90-second message to a friend introducing your family, in one dialect only."
  ]
};

(() => {
  // Numbers 1-12, 15 and 20, Egyptian vs Levantine.
  const N = [
    ["0", "صفر", "sifr", "صفر", "sifr"], ["1", "واحد", "waa7id", "واحد", "waa7ad"], ["2", "اتنين", "itneen", "تنين", "tneen"], ["3", "تلاتة", "talaata", "تلاتة", "tlaate"],
    ["4", "أربعة", "arba3a", "أربعة", "arba3a"], ["5", "خمسة", "khamsa", "خمسة", "khamse"], ["6", "ستة", "sitta", "ستة", "sitte"], ["7", "سبعة", "sab3a", "سبعة", "sab3a"],
    ["8", "تمانية", "tamanya", "تمانة", "tmaane"], ["9", "تسعة", "tis3a", "تسعة", "tis3a"], ["10", "عشرة", "3ashara", "عشرة", "3ashra"],
    ["11", "حداشر", "7idaashar", "حدعش", "7da3sh"], ["12", "اتناشر", "itnaashar", "تنعش", "tna3sh"], ["15", "خمستاشر", "khamastaashar", "خمسطعش", "khamsta3sh"], ["20", "عشرين", "3ishriin", "عشرين", "3ishriin"]
  ];
  const nums = N.map(([n, ea, et, la, lt]) => ({ id: "n" + n, en: `${n}`, shared: et === lt, eg: { ar: ea, tr: et }, lv: { ar: la, tr: lt }, note: "" }));
  nums.find(x => x.id === "n0").note = "Phone numbers are read digit by digit. Some people also say zeero.";
  nums.find(x => x.id === "n3").note = "The ending again: Egyptian -a, Levantine -e. Before a noun it shortens: talat / tlat.";
  nums.find(x => x.id === "n11").note = "11–19: Egyptian ends in -aashar, Levantine in -a3sh. Pure dialect giveaway.";
  nums.find(x => x.id === "n20").note = "From 11 up, the thing you count stays singular: 3ishriin sana / sene (20 years).";

  AR_DAYS[3] = {
    title: "Numbers 1–20, age and phone numbers",
    goal: "Count, give and ask for ages and phone numbers, and ask prices, in both dialects.",
    targets: ["Count 0–12 in both dialects without hesitating", "Ask and give an age the way each dialect does it", "Swap phone numbers digit by digit", "Ask \"how much?\" and \"how many?\""],
    vocab: nums.concat([
      { id: "age-q", en: "How old are you? (to a man)", eg: { ar: "عندك كام سنة؟", tr: "3andak kaam sana?" }, lv: { ar: "قديش عمرك؟", tr: "2addeesh 3umrak?" }, note: "Egyptian: \"you have how many years?\" Levantine: \"how much is your age?\"" },
      { id: "age-a", en: "I'm 20 (years old)", eg: { ar: "عندي عشرين سنة", tr: "3andi 3ishriin sana" }, lv: { ar: "عمري عشرين سنة", tr: "3umri 3ishriin sene" }, note: "" },
      { id: "how-many", en: "How many?", eg: { ar: "كام؟", tr: "kaam?" }, lv: { ar: "كم؟", tr: "kam?" }, note: "Followed by a singular noun: kaam sana? / kam sene?" },
      { id: "how-much", en: "How much is it? (price)", eg: { ar: "بكام؟", tr: "bikaam?" }, lv: { ar: "بقديش؟", tr: "b2addeesh?" }, note: "You'll use this every single day in a market." },
      { id: "number-q", en: "What's your number? (to a man)", eg: { ar: "رقمك كام؟", tr: "ra2amak kaam?" }, lv: { ar: "شو رقمك؟", tr: "shu ra2mak?" }, note: "Egyptian literally \"your number is how much?\"" },
      { id: "can-i", en: "Can I …? / May I …?", eg: { ar: "ممكن …؟", tr: "mumkin …?" }, lv: { ar: "فيني …؟", tr: "fiini …?" }, note: "fiik = can you (Day 1), fiini = can I. Egyptian uses mumkin for both." },
      { id: "year", en: "Year", eg: { ar: "سنة", tr: "sana" }, lv: { ar: "سنة", tr: "sene" }, note: "" },
      { id: "older", en: "Older / bigger than you", shared: true, eg: { ar: "أكبر منك", tr: "akbar minnak" }, lv: { ar: "أكبر منك", tr: "akbar minnak" }, note: "Younger / smaller: aSghar minnak." },
      { id: "sure", en: "Of course / sure", shared: true, eg: { ar: "أكيد", tr: "akiid" }, lv: { ar: "أكيد", tr: "akiid" }, note: "" },
      { id: "yislamu", en: "Thanks (warm, everyday)", eg: { ar: "تسلم", tr: "tislam" }, lv: { ar: "يسلمو", tr: "yislamu" }, note: "Egyptian tislam (to a man) / tislami (to a woman). Levantine yislamu works for anyone." }
    ]),
    grammar: [
      { title: "Counting things", body: "3–10: number + plural (talat sniin / tlat sniin = 3 years). 11 and up: number + singular (3ishriin sana / 3ishriin sene). Before a noun, 3–10 lose their ending: talaata → talat, tlaate → tlat.",
        ex: [{ eg: "عشرين سنة — 3ishriin sana", lv: "عشرين سنة — 3ishriin sene", en: "20 years" }] },
      { title: "Age: two different ideas", body: "Egyptian \"has\" years: 3andi 3ishriin sana, 3andu khamastaashar sana. Levantine talks about your age (3umr): 3umri 3ishriin sene, 3umro khamsta3sh sene.",
        ex: [{ eg: "أخويا عنده خمستاشر سنة — akhuuya 3andu khamastaashar sana", lv: "خيي عمره خمسطعش سنة — khayyi 3umro khamsta3sh sene", en: "My brother is 15" }] },
      { title: "Asking how many and how much", body: "Egyptian: kaam (how many) and bikaam (for how much). Levantine: kam / 2addeesh (how many / how much) and b2addeesh (for how much). Egyptian leaves kaam at the end: ra2amak kaam?",
        ex: [{ eg: "ده بكام؟ — da bikaam?", lv: "هاد بقديش؟ — haad b2addeesh?", en: "How much is this?" }] }
    ],
    build: [
      { en: "I'm 20 years old.", d: "eg", a: ["3andi 3ishriin sana", "ana 3andi 3ishriin sana", "عندي عشرين سنة"], uses: ["age-a", "n20"] },
      { en: "I'm 20 years old.", d: "lv", a: ["3umri 3ishriin sene", "عمري عشرين سنة"], uses: ["age-a", "n20"] },
      { en: "My brother is 15.", d: "eg", a: ["akhuuya 3andu khamastaashar sana", "اخويا عنده خمستاشر سنة"], uses: ["n15", "brother"] },
      { en: "My brother is 15.", d: "lv", a: ["khayyi 3umro khamsta3sh sene", "خيي عمره خمسطعش سنة"], uses: ["n15", "brother"] },
      { en: "How much is this?", d: "eg", a: ["da bikaam", "bikaam da", "ده بكام"], uses: ["how-much", "this-m"] },
      { en: "How much is this?", d: "lv", a: ["haad b2addeesh", "b2addeesh haad", "هاد بقديش"], uses: ["how-much", "this-m"] },
      { en: "What's your number? (to a man)", d: "eg", a: ["ra2amak kaam", "رقمك كام"], uses: ["number-q"] },
      { en: "What's your number? (to a man)", d: "lv", a: ["shu ra2mak", "شو رقمك"], uses: ["number-q"] },
      { en: "Can I have your number? (to a man)", d: "eg", a: ["mumkin ra2amak", "ممكن رقمك"], uses: ["can-i", "number-q"] },
      { en: "Can I have your number? (to a man)", d: "lv", a: ["fiini aakhod ra2mak", "fiini aakhud ra2mak", "فيني اخد رقمك"], uses: ["can-i", "number-q"] },
      { en: "How old is your sister? (asking a man)", d: "eg", a: ["ukhtak 3andaha kaam sana", "اختك عندها كام سنة"], uses: ["age-q", "sister"] },
      { en: "How old is your sister? (asking a man)", d: "lv", a: ["2addeesh 3umr ikhtak", "ikhtak 2addeesh 3umra", "قديش عمر اختك"], uses: ["age-q", "sister"] }
    ],
    speak: {
      scenario: "You're swapping numbers with someone you've just met. Ask and answer ages, family sizes and phone numbers. Read your number digit by digit, and ask them to slow down if they go too fast.",
      eg: { partner: "Kariim", prompts: [
        { ar: "عندك كام سنة؟", tr: "3andak kaam sana?", en: "How old are you?", accept: ["sana", "3andi", "سنه", "عندي"], model: "3andi 3ishriin sana." },
        { ar: "عندك كام أخ؟", tr: "3andak kaam akh?", en: "How many brothers do you have?", accept: ["waa7id", "itneen", "talaata", "akh", "ma3andiish", "واحد", "اتنين", "تلاته", "اخ", "ماعنديش"], model: "3andi akh waa7id." },
        { ar: "رقمك كام؟", tr: "ra2amak kaam?", en: "What's your number?", accept: ["sifr", "waa7id", "itneen", "talaata", "arba3a", "khamsa", "sitta", "sab3a", "tamanya", "tis3a", "صفر", "واحد", "اتنين", "تلاته", "اربعه", "خمسه", "سته", "سبعه", "تمانيه", "تسعه"], model: "sifr sab3a, talaata tamanya, …" },
        { ar: "أبوك عنده كام سنة؟", tr: "abuuk 3andu kaam sana?", en: "How old is your father?", accept: ["3andu", "عنده", "sana", "سنه"], model: "abuuya 3andu … sana." },
        { ar: "عد من واحد لعشرة!", tr: "3idd min waa7id li-3ashara!", en: "Count from 1 to 10!", accept: ["khamsa", "sitta", "tamanya", "خمسه", "سته", "تمانيه"], model: "waa7id, itneen, talaata, arba3a, khamsa, sitta, sab3a, tamanya, tis3a, 3ashara" }
      ] },
      lv: { partner: "Raami", prompts: [
        { ar: "قديش عمرك؟", tr: "2addeesh 3umrak?", en: "How old are you?", accept: ["3umri", "عمري", "sene", "سنه"], model: "3umri 3ishriin sene." },
        { ar: "كم خي عندك؟", tr: "kam khayy 3andak?", en: "How many brothers do you have?", accept: ["waa7ad", "tneen", "tlaate", "khayy", "ma", "واحد", "تنين", "تلاته", "خي", "ما"], model: "3andi khayy waa7ad." },
        { ar: "شو رقمك؟", tr: "shu ra2mak?", en: "What's your number?", accept: ["sifr", "waa7ad", "tneen", "tlaate", "arba3a", "khamse", "sitte", "sab3a", "tmaane", "tis3a", "صفر", "واحد", "تنين", "تلاته", "اربعه", "خمسه", "سته", "سبعه", "تمانيه", "تسعه"], model: "sifr sab3a, tlaate tmaane, …" },
        { ar: "قديش عمر بيك؟", tr: "2addeesh 3umr bayyak?", en: "How old is your father?", accept: ["3umro", "عمره", "sene", "سنه"], model: "bayyi 3umro … sene." },
        { ar: "عد من واحد لعشرة!", tr: "3idd min waa7ad la-3ashra!", en: "Count from 1 to 10!", accept: ["khamse", "sitte", "tmaane", "خمسه", "سته", "تمانيه"], model: "waa7ad, tneen, tlaate, arba3a, khamse, sitte, sab3a, tmaane, tis3a, 3ashra" }
      ] }
    },
    listen: {
      eg: { title: "Swapping numbers with Kariim", lines: [
        { s: "Kariim", ar: "إنت عندك كام سنة يا سام؟", tr: "inta 3andak kaam sana ya Sam?", en: "How old are you, Sam?" },
        { s: "Sam", ar: "عندي عشرين سنة. وإنت؟", tr: "3andi 3ishriin sana. w inta?", en: "I'm twenty. And you?" },
        { s: "Kariim", ar: "أنا أكبر منك شوية.", tr: "ana akbar minnak shwayya.", en: "I'm a bit older than you." },
        { s: "Sam", ar: "ممكن رقمك؟", tr: "mumkin ra2amak?", en: "Can I have your number?" },
        { s: "Kariim", ar: "أكيد. صفر واحد واحد، تلاتة خمسة، سبعة تمانية، اتنين تسعة.", tr: "akiid. sifr waa7id waa7id, talaata khamsa, sab3a tamanya, itneen tis3a.", en: "Sure. 0 1 1, 3 5, 7 8, 2 9." },
        { s: "Sam", ar: "تاني بالراحة لو سمحت.", tr: "taani bir-raa7a law sama7t.", en: "Again, slowly please." },
        { s: "Kariim", ar: "صفر... واحد... واحد... تلاتة... خمسة...", tr: "sifr... waa7id... waa7id... talaata... khamsa...", en: "0... 1... 1... 3... 5..." },
        { s: "Sam", ar: "تمام، تسلم!", tr: "tamaam, tislam!", en: "Great, thanks!" }
      ], qs: [
        { q: "How old is Sam?", o: ["20", "12", "15", "2"], a: 0 },
        { q: "Who is older?", o: ["Kariim", "Sam", "They're the same age", "We don't know"], a: 0 },
        { q: "What are the first three digits of Kariim's number?", o: ["0 1 1", "0 7 7", "1 1 0", "0 2 2"], a: 0 }
      ] },
      lv: { title: "Swapping numbers with Raami", lines: [
        { s: "Raami", ar: "قديش عمرك يا سام؟", tr: "2addeesh 3umrak ya Sam?", en: "How old are you, Sam?" },
        { s: "Sam", ar: "عمري عشرين سنة. وإنت؟", tr: "3umri 3ishriin sene. w inte?", en: "I'm twenty. And you?" },
        { s: "Raami", ar: "أنا أكبر منك بشوي.", tr: "ana akbar minnak bi-shway.", en: "I'm a little older than you." },
        { s: "Sam", ar: "فيني آخد رقمك؟", tr: "fiini aakhod ra2mak?", en: "Can I take your number?" },
        { s: "Raami", ar: "أكيد. صفر تسعة، تلاتة واحد، خمسة ستة، تمانية سبعة.", tr: "akiid. sifr tis3a, tlaate waa7ad, khamse sitte, tmaane sab3a.", en: "Sure. 0 9, 3 1, 5 6, 8 7." },
        { s: "Sam", ar: "كمان مرة شوي شوي.", tr: "kamaan marra, shway shway.", en: "Once more, slowly." },
        { s: "Raami", ar: "صفر... تسعة... تلاتة... واحد...", tr: "sifr... tis3a... tlaate... waa7ad...", en: "0... 9... 3... 1..." },
        { s: "Sam", ar: "تمام، يسلمو!", tr: "tamaam, yislamu!", en: "Great, thanks!" }
      ], qs: [
        { q: "\"fiini aakhod ra2mak?\" means…", o: ["Can I take your number?", "What's your number?", "Is this your number?", "Can you repeat it?"], a: 0 },
        { q: "What are the first two digits of Raami's number?", o: ["0 9", "0 1", "9 0", "1 9"], a: 0 },
        { q: "\"yislamu\" is used to…", o: ["say thanks", "say goodbye", "ask a price", "say sorry"], a: 0 }
      ] }
    },
    compare: {
      pairs: [
        ["2", "itneen", "tneen"], ["3", "talaata", "tlaate"], ["5", "khamsa", "khamse"], ["8", "tamanya", "tmaane"], ["10", "3ashara", "3ashra"],
        ["11", "7idaashar", "7da3sh"], ["12", "itnaashar", "tna3sh"], ["How old are you?", "3andak kaam sana?", "2addeesh 3umrak?"],
        ["How much (price)?", "bikaam?", "b2addeesh?"], ["Can I…?", "mumkin…?", "fiini…?"], ["thanks", "tislam", "yislamu"]
      ],
      sounds: [
        "Levantine drops the first vowel: itneen → tneen, talaata → tlaate, tamanya → tmaane.",
        "11–19: Egyptian -aashar, Levantine -a3sh.",
        "Ages: Egyptian 3andi … sana, Levantine 3umri … sene."
      ],
      sort: [
        { ar: "حداشر", tr: "7idaashar", d: "eg" }, { ar: "حدعش", tr: "7da3sh", d: "lv" }, { ar: "بقديش؟", tr: "b2addeesh?", d: "lv" }, { ar: "بكام؟", tr: "bikaam?", d: "eg" },
        { ar: "قديش عمرك؟", tr: "2addeesh 3umrak?", d: "lv" }, { ar: "عندك كام سنة؟", tr: "3andak kaam sana?", d: "eg" }, { ar: "تمانية", tr: "tamanya", d: "eg" }, { ar: "تمانة", tr: "tmaane", d: "lv" },
        { ar: "فيني؟", tr: "fiini?", d: "lv" }, { ar: "رقمك كام؟", tr: "ra2amak kaam?", d: "eg" }, { ar: "يسلمو", tr: "yislamu", d: "lv" }, { ar: "اتناشر", tr: "itnaashar", d: "eg" }
      ],
      switch: [
        { from: "eg", ar: "عندك كام سنة؟", tr: "3andak kaam sana?", en: "How old are you?", a: ["2addeesh 3umrak", "قديش عمرك"] },
        { from: "eg", ar: "ده بكام؟", tr: "da bikaam?", en: "How much is this?", a: ["haad b2addeesh", "b2addeesh haad", "هاد بقديش"] },
        { from: "eg", ar: "تلاتة", tr: "talaata", en: "3", a: ["tlaate", "تلاته"] },
        { from: "eg", ar: "حداشر", tr: "7idaashar", en: "11", a: ["7da3sh", "حدعش"] },
        { from: "lv", ar: "عمري عشرين سنة", tr: "3umri 3ishriin sene", en: "I'm 20", a: ["3andi 3ishriin sana", "عندي عشرين سنه"] },
        { from: "lv", ar: "شو رقمك؟", tr: "shu ra2mak?", en: "What's your number?", a: ["ra2amak kaam", "رقمك كام"] },
        { from: "lv", ar: "تنعش", tr: "tna3sh", en: "12", a: ["itnaashar", "اتناشر"] },
        { from: "lv", ar: "خمسة", tr: "khamse", en: "5", a: ["khamsa", "خمسه"] }
      ]
    },
    extra: [
      "Read every phone number in your contacts out loud, one dialect per contact, alternating.",
      "Count down from 20 to 0 in Egyptian, then in Levantine, as fast as you can without mistakes. Time yourself.",
      "Ask your AI partner the ages of everyone in their (imaginary) family and write the answers down in digits.",
      "Look at prices around you today and say each one out loud with bikaam / b2addeesh."
    ]
  };
})();

/* ---------- Compact day format (Days 4+) ----------
   v:  [id, English, EG Arabic, EG translit, LV Arabic, LV translit, note?, fem?]  fem = [egAr, egTr, lvAr, lvTr] for a woman speaking/addressed
   g:  [title, body, [[English, EG example, LV example]]]
   b:  [English, [EG answers], [LV answers], [word ids used]]
   sp: { eg: [[Arabic, translit, English, [accepted keywords], model answer]], lv: [...] }
   li: { eg: [title, [[speaker, Arabic, translit, English]], [[question, [right answer, wrong, wrong, wrong]]]], lv: [...] }
   pairs: [English, EG, LV]; sort: [Arabic, translit, "eg"|"lv"]; sw: [from, Arabic, translit, English, [answers in the other dialect]] */
function arDef(n, d) {
  const lines = (L) => ({ title: L[0], lines: L[1].map(([s, ar, tr, en]) => ({ s, ar, tr, en })), qs: L[2].map(([q, o]) => ({ q, o, a: 0 })) });
  const prompts = (P) => P.map(([ar, tr, en, accept, model]) => ({ ar, tr, en, accept, model }));
  AR_DAYS[n] = {
    title: d.title, goal: d.goal, targets: d.targets,
    vocab: d.v.map(([id, en, ea, et, la, lt, note = "", fem]) => {
      const it = { id, en, eg: { ar: ea, tr: et }, lv: { ar: la, tr: lt }, note, shared: ea === la && et === lt };
      if (fem) { it.self = true; it.eg.f = { ar: fem[0], tr: fem[1] }; it.lv.f = { ar: fem[2], tr: fem[3] }; }
      return it;
    }),
    grammar: d.g.map(([title, body, ex]) => ({ title, body, ex: ex.map(([en, eg, lv]) => ({ en, eg, lv })) })),
    build: d.b.flatMap(([en, eg, lv, uses]) => [{ en, d: "eg", a: eg, uses }, { en, d: "lv", a: lv, uses }]),
    speak: { scenario: d.scen, eg: { partner: "Kariim", prompts: prompts(d.sp.eg) }, lv: { partner: "Raami", prompts: prompts(d.sp.lv) } },
    listen: { eg: lines(d.li.eg), lv: lines(d.li.lv) },
    compare: { pairs: d.pairs, sounds: d.sounds, sort: d.sort.map(([ar, tr, x]) => ({ ar, tr, d: x })), switch: d.sw.map(([from, ar, tr, en, a]) => ({ from, ar, tr, en, a })) },
    extra: d.extra || []
  };
}

arDef(4, {
  title: "My day: present-tense verbs",
  goal: "Describe your normal day from waking up to going to sleep, and ask someone about theirs.",
  targets: ["Use 8 everyday verbs in the present in both dialects", "Say \"we\" the Egyptian way (bin-) and the Levantine way (mn-)", "Say what you don't do (ma…sh vs ma)", "Link your day together with \"then\" and \"after that\""],
  v: [
    ["wake", "I wake up", "بصحى", "bas7a", "بفيق", "bfii2", "Egyptian sa7a, Levantine fa2 (fi2): completely different verbs."],
    ["eat", "I eat", "باكل", "baakul", "باكل", "baakol", "Same word; the last vowel is u in Cairo, o in Damascus."],
    ["drink", "I drink", "بشرب", "bashrab", "بشرب", "bishrab", "Egyptian present starts ba-, Levantine often bi-."],
    ["go", "I go", "بروح", "baruu7", "بروح", "broo7", ""],
    ["work-v", "I work", "بشتغل", "bashtaghal", "بشتغل", "bishtighil", ""],
    ["study", "I study / revise", "بذاكر", "bazaakir", "بدرس", "bidros", "Egyptian zaakir = revise/study; Levantine daras = study."],
    ["sleep", "I sleep", "بنام", "banaam", "بنام", "bnaam", ""],
    ["come-back", "I come back home", "برجع البيت", "barga3 il-beet", "برجع عالبيت", "birja3 3al-beet", "Levantine adds 3a- (to): 3al-beet = to the house."],
    ["work-n", "Work (the job)", "الشغل", "ish-shughl", "الشغل", "ish-shighl", ""],
    ["every-day", "Every day", "كل يوم", "kull yoom", "كل يوم", "kill yoom", ""],
    ["morning", "In the morning", "الصبح", "is-sub7", "الصبح", "is-sub7", ""],
    ["night", "At night", "بالليل", "bil-leel", "بالليل", "bil-leel", ""],
    ["early", "Early", "بدري", "badri", "بكير", "bakkiir", "One of the clearest dialect markers."],
    ["late", "Late", "متأخر", "mit2akhkhar", "متأخر", "m2akhkhar", ""],
    ["after-that", "After that / then", "بعد كده", "ba3d kida", "بعدين", "ba3dein", "kida (Egyptian) = heik (Levantine) = like this."],
    ["breakfast", "Breakfast", "فطار", "fiTaar", "ترويقة", "tarwii2a", "Levantine tarwii2a is a different word altogether."],
    ["coffee", "Coffee", "قهوة", "2ahwa", "قهوة", "2ahwe", "In Egypt 2ahwa also means a traditional café."],
    ["what-do", "What do you do every day? (to a man)", "بتعمل إيه كل يوم؟", "bti3mil eh kull yoom?", "شو بتعمل كل يوم؟", "shu bta3mel kill yoom?", ""],
    ["we-go", "We go", "بنروح", "binruu7", "منروح", "mnroo7", "\"We\" is bin- in Egyptian, mn- in Levantine. Instant giveaway."],
    ["he-works", "He works", "بيشتغل", "biyishtaghal", "بيشتغل", "byishtighil", ""],
    ["dont-work", "I don't work", "مبشتغلش", "mabashtaghalsh", "ما بشتغل", "ma bishtighil", "Verbs negate like 3and: Egyptian ma-…-sh, Levantine ma."],
    ["strength", "God give you strength (to someone who's working)", "ربنا يقويك", "rabbina yi2awwiik", "يعطيك العافية", "ya3Tiik il-3aafye", "Said to anyone working or who's just finished. The reply in the Levant: alla y3aafiik."]
  ],
  g: [
    ["The present tense starts with b-", "Egyptian: ba- (I), bti- (you), bi- (he), bti- (she), bin- (we). Levantine: b-/bi- (I), bt- (you), bi-/by- (he), bt- (she), mn- (we). Without the b-, it's not a normal statement.",
      [["I drink coffee", "بشرب قهوة — bashrab 2ahwa", "بشرب قهوة — bishrab 2ahwe"], ["We go to work", "بنروح الشغل — binruu7 ish-shughl", "منروح عالشغل — mnroo7 3ash-shighl"]]],
    ["\"Don't\" with verbs", "Egyptian wraps the verb: ma-bashrab-sh = I don't drink. Levantine: ma bishrab. Same pattern as ma3andiish / ma 3andi.",
      [["I don't drink coffee", "مبشربش قهوة — mabashrabsh 2ahwa", "ما بشرب قهوة — ma bishrab 2ahwe"]]],
    ["Linking your day", "Egyptian: w (and), ba3d kida (after that), ba3deen (later). Levantine: w, ba3dein (then/after that). Time words go at the start or the end.",
      [["I wake up early, then I eat breakfast", "بصحى بدري، بعد كده بفطر — bas7a badri, ba3d kida bafTar", "بفيق بكير، بعدين بترويق — bfii2 bakkiir, ba3dein bitrawwa2"]]]
  ],
  b: [
    ["I wake up early every day.", ["bas7a badri kull yoom", "ana bas7a badri kull yoom", "بصحى بدري كل يوم"], ["bfii2 bakkiir kill yoom", "ana bfii2 bakkiir kill yoom", "بفيق بكير كل يوم"], ["wake", "early", "every-day"]],
    ["We go to work in the morning.", ["binruu7 ish-shughl is-sub7", "is-sub7 binruu7 ish-shughl", "بنروح الشغل الصبح"], ["mnroo7 3ash-shighl is-sub7", "is-sub7 mnroo7 3ash-shighl", "منروح عالشغل الصبح"], ["we-go", "work-n", "morning"]],
    ["I don't drink coffee.", ["mabashrabsh 2ahwa", "ana mabashrabsh 2ahwa", "مبشربش قهوة"], ["ma bishrab 2ahwe", "ana ma bishrab 2ahwe", "ما بشرب قهوة"], ["drink", "coffee"]],
    ["What do you do every day? (to a man)", ["bti3mil eh kull yoom", "بتعمل ايه كل يوم"], ["shu bta3mel kill yoom", "شو بتعمل كل يوم"], ["what-do"]],
    ["After that I study.", ["ba3d kida bazaakir", "بعد كده بذاكر"], ["ba3dein bidros", "بعدين بدرس"], ["after-that", "study"]],
    ["I come back home at night.", ["barga3 il-beet bil-leel", "bil-leel barga3 il-beet", "برجع البيت بالليل"], ["birja3 3al-beet bil-leel", "bil-leel birja3 3al-beet", "برجع عالبيت بالليل"], ["come-back", "night"]],
    ["I don't work, I study.", ["mabashtaghalsh, bazaakir", "ana mabashtaghalsh ana bazaakir", "مبشتغلش بذاكر"], ["ma bishtighil, bidros", "ana ma bishtighil ana bidros", "ما بشتغل بدرس"], ["dont-work", "study"]]
  ],
  scen: "A new friend wants to know what a normal day looks like for you. Walk them through it from waking up to sleeping, and ask about theirs.",
  sp: {
    eg: [
      ["بتصحى بدري؟", "bitis7a badri?", "Do you wake up early?", ["bas7a", "badri", "aywa", "la2", "بصحى", "بدري", "ايوه", "لا"], "aywa, bas7a badri kull yoom."],
      ["بتعمل إيه الصبح؟", "bti3mil eh is-sub7?", "What do you do in the morning?", ["baakul", "bashrab", "baruu7", "bashtaghal", "bazaakir", "باكل", "بشرب", "بروح", "بشتغل", "بذاكر"], "bas7a, w baakul fiTaar, w bashrab 2ahwa."],
      ["بتشرب قهوة؟", "bitishrab 2ahwa?", "Do you drink coffee?", ["bashrab", "mabashrabsh", "aywa", "la2", "بشرب", "مبشربش", "ايوه", "لا"], "aywa, bashrab 2ahwa kull yoom."],
      ["بتشتغل ولا بتذاكر؟", "bitishtaghal walla bitzaakir?", "Do you work or study?", ["bashtaghal", "bazaakir", "mabashtaghalsh", "بشتغل", "بذاكر", "مبشتغلش"], "bashtaghal w bazaakir 3arabi."],
      ["وبعد كده؟", "w ba3d kida?", "And after that?", ["barga3", "baruu7", "banaam", "bazaakir", "برجع", "بروح", "بنام", "بذاكر"], "ba3d kida barga3 il-beet."]
    ],
    lv: [
      ["بتفيق بكير؟", "btfii2 bakkiir?", "Do you wake up early?", ["bfii2", "bakkiir", "ee", "la2", "بفيق", "بكير", "اي", "لا"], "ee, bfii2 bakkiir kill yoom."],
      ["شو بتعمل الصبح؟", "shu bta3mel is-sub7?", "What do you do in the morning?", ["baakol", "bishrab", "broo7", "bishtighil", "bidros", "باكل", "بشرب", "بروح", "بشتغل", "بدرس"], "bfii2, w baakol tarwii2a, w bishrab 2ahwe."],
      ["بتشرب قهوة؟", "btishrab 2ahwe?", "Do you drink coffee?", ["bishrab", "ma", "ee", "la2", "بشرب", "ما", "اي", "لا"], "ee, bishrab 2ahwe kill yoom."],
      ["بتشتغل ولا بتدرس؟", "btishtighil willa btidros?", "Do you work or study?", ["bishtighil", "bidros", "بشتغل", "بدرس"], "bishtighil w bidros 3arabi."],
      ["وبعدين؟", "w ba3dein?", "And then?", ["birja3", "broo7", "bnaam", "bidros", "برجع", "بروح", "بنام", "بدرس"], "ba3dein birja3 3al-beet."]
    ]
  },
  li: {
    eg: ["Kariim asks about your day", [
      ["Kariim", "بتعمل إيه كل يوم يا سام؟", "bti3mil eh kull yoom ya Sam?", "What do you do every day, Sam?"],
      ["Sam", "بصحى بدري، وباكل فطار، وبشرب قهوة.", "bas7a badri, w baakul fiTaar, w bashrab 2ahwa.", "I wake up early, have breakfast and drink coffee."],
      ["Kariim", "وبعد كده؟", "w ba3d kida?", "And after that?"],
      ["Sam", "بروح الشغل. بشتغل لحد الساعة خمسة.", "baruu7 ish-shughl. bashtaghal li7add is-saa3a khamsa.", "I go to work. I work until five o'clock."],
      ["Kariim", "وبالليل؟", "w bil-leel?", "And in the evening?"],
      ["Sam", "برجع البيت وبذاكر عربي.", "barga3 il-beet w bazaakir 3arabi.", "I go home and study Arabic."],
      ["Kariim", "ربنا يقويك! وبتنام إمتى؟", "rabbina yi2awwiik! w bitnaam imta?", "Good for you! And when do you sleep?"],
      ["Sam", "بنام متأخر شوية.", "banaam mit2akhkhar shwayya.", "I sleep a bit late."]
    ], [["What does Sam do in the evening?", ["Goes home and studies Arabic", "Goes to the café", "Works late", "Sleeps early"]], ["Until when does Sam work?", ["Five o'clock", "Late at night", "Midday", "He doesn't work"]], ["What does Kariim ask at the end?", ["When Sam sleeps", "Where Sam works", "What Sam eats", "Who Sam lives with"]]]],
    lv: ["Raami asks about your day", [
      ["Raami", "شو بتعمل كل يوم يا سام؟", "shu bta3mel kill yoom ya Sam?", "What do you do every day, Sam?"],
      ["Sam", "بفيق بكير، وباكل ترويقة، وبشرب قهوة.", "bfii2 bakkiir, w baakol tarwii2a, w bishrab 2ahwe.", "I wake up early, have breakfast and drink coffee."],
      ["Raami", "وبعدين؟", "w ba3dein?", "And then?"],
      ["Sam", "بروح عالشغل. بشتغل لحد الساعة خمسة.", "broo7 3ash-shighl. bishtighil la7add is-saa3a khamse.", "I go to work. I work until five."],
      ["Raami", "وبالليل؟", "w bil-leel?", "And in the evening?"],
      ["Sam", "برجع عالبيت وبدرس عربي.", "birja3 3al-beet w bidros 3arabi.", "I go home and study Arabic."],
      ["Raami", "يعطيك العافية! وإيمتى بتنام؟", "ya3Tiik il-3aafye! w eemta bitnaam?", "Well done you! And when do you sleep?"],
      ["Sam", "بنام متأخر شوي.", "bnaam m2akhkhar shway.", "I sleep a bit late."]
    ], [["\"ya3Tiik il-3aafye\" is said to someone who…", ["is working hard", "is going to sleep", "is eating", "is leaving"]], ["What does Sam have in the morning?", ["Breakfast and coffee", "Only coffee", "Nothing", "Tea and cake"]], ["How does Sam say \"early\"?", ["bakkiir", "badri", "m2akhkhar", "ba3dein"]]]]
  },
  pairs: [["I wake up", "bas7a", "bfii2"], ["early", "badri", "bakkiir"], ["breakfast", "fiTaar", "tarwii2a"], ["I study", "bazaakir", "bidros"], ["we go", "binruu7", "mnroo7"], ["after that", "ba3d kida", "ba3dein"], ["I don't work", "mabashtaghalsh", "ma bishtighil"], ["coffee", "2ahwa", "2ahwe"], ["God give you strength", "rabbina yi2awwiik", "ya3Tiik il-3aafye"]],
  sounds: ["\"We\" verbs: Egyptian bin- (binruu7), Levantine mn- (mnroo7).", "Egyptian ba- vs Levantine bi- for \"I\": bashrab / bishrab.", "Verb negation copies \"have\": ma…sh (Egyptian), ma (Levantine)."],
  sort: [["بصحى بدري", "bas7a badri", "eg"], ["بفيق بكير", "bfii2 bakkiir", "lv"], ["منروح", "mnroo7", "lv"], ["بنروح", "binruu7", "eg"], ["ترويقة", "tarwii2a", "lv"], ["فطار", "fiTaar", "eg"], ["مبشتغلش", "mabashtaghalsh", "eg"], ["بدرس", "bidros", "lv"], ["بعد كده", "ba3d kida", "eg"], ["يعطيك العافية", "ya3Tiik il-3aafye", "lv"]],
  sw: [["eg", "بصحى بدري", "bas7a badri", "I wake up early", ["bfii2 bakkiir", "بفيق بكير"]], ["eg", "بنروح الشغل", "binruu7 ish-shughl", "We go to work", ["mnroo7 3ash-shighl", "منروح عالشغل"]], ["eg", "مبشربش قهوة", "mabashrabsh 2ahwa", "I don't drink coffee", ["ma bishrab 2ahwe", "ما بشرب قهوة"]], ["lv", "شو بتعمل كل يوم؟", "shu bta3mel kill yoom?", "What do you do every day?", ["bti3mil eh kull yoom", "بتعمل ايه كل يوم"]], ["lv", "بعدين بدرس", "ba3dein bidros", "Then I study", ["ba3d kida bazaakir", "بعد كده بذاكر"]], ["lv", "يعطيك العافية", "ya3Tiik il-3aafye", "God give you strength", ["rabbina yi2awwiik", "ربنا يقويك"]]],
  extra: ["Narrate what you're doing out loud for 10 minutes today, in Egyptian in the morning and Levantine in the evening.", "Write your timetable for tomorrow in both dialects, one line per hour.", "Ask your AI partner about their daily routine and catch every verb they use."]
});

arDef(5, {
  title: "Food, drink and ordering at a café",
  goal: "Order food and drink, change your order, and pay, in a Cairo café and a Damascus or Beirut one.",
  targets: ["Order with \"I want\" / \"give me\" in each dialect", "Ask for changes: with milk, without sugar, cold", "Ask for the bill and the price", "Avoid the laban trap (milk in Egypt, yoghurt in the Levant)"],
  v: [
    ["i-want", "I want / I'd like", "عايز", "3aayiz", "بدي", "biddi", "Egyptian 3aayiz changes for a woman (3ayza); Levantine biddi is the same for everyone.", ["عايزة", "3ayza", "بدي", "biddi"]],
    ["give-me", "Give me … (please)", "إديني …", "iddiini …", "عطيني …", "3aTiini …", "Add law sama7t to soften it."],
    ["tea", "Tea", "شاي", "shaay", "شاي", "shaay", ""],
    ["milk", "Milk", "لبن", "laban", "حليب", "7aliib", "Trap: in the Levant laban means yoghurt. Ask for laban in Damascus and you'll get yoghurt."],
    ["sugar", "Sugar", "سكر", "sukkar", "سكر", "sikkar", ""],
    ["without", "Without …", "من غير …", "min gheer …", "بلا …", "bala …", ""],
    ["water", "Water", "ميّة", "mayya", "مي", "mayy", ""],
    ["juice", "Juice", "عصير", "3aSiir", "عصير", "3aSiir", ""],
    ["sandwich", "A sandwich", "ساندوتش", "sandawitsh", "سندويشة", "sandwiishe", ""],
    ["cheese", "Cheese", "جبنة", "gibna", "جبنة", "jibne", "The ج rule again: g vs j. Plus the final -a / -e."],
    ["cold", "Cold (a drink)", "ساقع", "saa2i3", "بارد", "baarid", "Egyptian saa2i3 is only for drinks and food; for weather it's bard."],
    ["bill", "The bill", "الحساب", "il-7isaab", "الحساب", "il-7saab", ""],
    ["here-you-go", "Here you go / please (offering)", "اتفضل", "itfaDDal", "تفضل", "tfaDDal", "For a woman: itfaDDali / tfaDDali."],
    ["certainly", "Certainly / right away (the waiter's reply)", "حاضر", "7aaDir", "تكرم", "tikram", "You'll hear these after every order."],
    ["anything-else", "Anything else? (to a man)", "أي خدمة تانية؟", "ayy khidma tanya?", "بدك شي تاني؟", "biddak shi taani?", ""],
    ["something", "Something / a thing", "حاجة", "7aaga", "شي", "shi", "Core word: Egyptian 7aaga, Levantine shi."],
    ["thats-all", "That's all", "بس كده", "bass kida", "بس هيك", "bass heik", "kida / heik = like this, so. You'll hear them constantly."],
    ["here", "Here", "هنا", "hina", "هون", "hoon", "There: hinaak (Egyptian), hooniik (Levantine)."],
    ["sit-here", "Can we sit here?", "ممكن نقعد هنا؟", "mumkin ni23ud hina?", "فينا نقعد هون؟", "fiina ni23od hoon?", "fiina = can we (fiini, fiik, fiina)."],
    ["delicious", "Really delicious", "حلو أوي", "7ilw awi", "طيب كتير", "Tayyib ktiir", "Levantine Tayyib = tasty (and also \"OK\"). Egyptians say 7ilw (nice/sweet)."]
  ],
  g: [
    ["Wanting: a word vs an ending", "Egyptian uses 3aayiz, which changes like an adjective: 3aayiz (man), 3ayza (woman), 3ayziin (plural). Levantine uses bidd- + an ending: biddi, biddak, biddik, biddo, bidda, bidna.",
      [["I want a tea", "عايز شاي — 3aayiz shaay", "بدي شاي — biddi shaay"], ["What do you want? (to a man)", "عايز إيه؟ — 3aayiz eh?", "شو بدك؟ — shu biddak?"]]],
    ["Not wanting", "Egyptian: mish 3aayiz (mish, because 3aayiz is like an adjective). Levantine: ma biddi.",
      [["I don't want anything", "مش عايز حاجة — mish 3aayiz 7aaga", "ما بدي شي — ma biddi shi"]]],
    ["Something, here, like this", "Three tiny words that mark you instantly: 7aaga / shi (something), hina / hoon (here), kida / heik (like this).",
      [["That's all", "بس كده — bass kida", "بس هيك — bass heik"]]]
  ],
  b: [
    ["I'd like a tea with milk, please.", ["3aayiz shaay bi-laban law sama7t", "3ayza shaay bi-laban law sama7t", "ana 3aayiz shaay bi-laban law sama7t", "عايز شاي بلبن لو سمحت"], ["biddi shaay ma3 7aliib law sama7t", "بدي شاي مع حليب لو سمحت"], ["i-want", "tea", "milk"]],
    ["Without sugar, please.", ["min gheer sukkar law sama7t", "من غير سكر لو سمحت"], ["bala sikkar law sama7t", "بلا سكر لو سمحت"], ["without", "sugar"]],
    ["The bill, please.", ["il-7isaab law sama7t", "الحساب لو سمحت"], ["il-7saab law sama7t", "الحساب لو سمحت"], ["bill"]],
    ["Can we sit here?", ["mumkin ni23ud hina", "ممكن نقعد هنا"], ["fiina ni23od hoon", "فينا نقعد هون"], ["sit-here", "here"]],
    ["I don't want anything else.", ["mish 3aayiz 7aaga tanya", "mish 3ayza 7aaga tanya", "مش عايز حاجة تانية"], ["ma biddi shi taani", "ما بدي شي تاني"], ["something", "i-want"]],
    ["That's all, thanks.", ["bass kida shukran", "bass kida tislam", "بس كده شكرا"], ["bass heik shukran", "bass heik yislamu", "بس هيك شكرا"], ["thats-all"]],
    ["Give me a cheese sandwich.", ["iddiini sandawitsh gibna", "اديني ساندوتش جبنة"], ["3aTiini sandwiishet jibne", "3aTiini sandwiishe jibne", "عطيني سندويشة جبنة"], ["give-me", "sandwich", "cheese"]]
  ],
  scen: "You're at a café. The partner is the waiter. Order a drink and something to eat, change something about it, ask what's good, and pay.",
  sp: {
    eg: [
      ["اتفضل، تحب تشرب إيه؟", "itfaDDal, ti7ibb tishrab eh?", "Welcome, what would you like to drink?", ["3aayiz", "3ayza", "iddiini", "shaay", "2ahwa", "3aSiir", "mayya", "عايز", "عايزه", "اديني", "شاي", "قهوه", "عصير", "ميه"], "3aayiz shaay bi-laban law sama7t."],
      ["بسكر؟", "bi-sukkar?", "With sugar?", ["min gheer", "gheer", "aywa", "la2", "sukkar", "غير", "ايوه", "لا", "سكر"], "la2, min gheer sukkar."],
      ["أي خدمة تانية؟", "ayy khidma tanya?", "Anything else?", ["bass kida", "kida", "sandawitsh", "3aayiz", "la2", "كده", "ساندوتش", "عايز", "لا"], "w sandawitsh gibna, w bass kida."],
      ["اتفضل الشاي.", "itfaDDal ish-shaay.", "Here's your tea.", ["shukran", "tislam", "شكرا", "تسلم"], "shukran, tislam."],
      ["الأكل عجبك؟", "il-akl 3agabak?", "Did you like the food?", ["7ilw", "awi", "aywa", "حلو", "اوي", "ايوه"], "aywa, 7ilw awi!"]
    ],
    lv: [
      ["أهلين، شو بتحب تشرب؟", "ahlein, shu bt7ibb tishrab?", "Hi, what would you like to drink?", ["biddi", "3aTiini", "shaay", "2ahwe", "3aSiir", "mayy", "بدي", "عطيني", "شاي", "قهوه", "عصير", "مي"], "biddi shaay ma3 7aliib law sama7t."],
      ["مع سكر؟", "ma3 sikkar?", "With sugar?", ["bala", "ee", "la2", "sikkar", "بلا", "اي", "لا", "سكر"], "la2, bala sikkar."],
      ["بدك شي تاني؟", "biddak shi taani?", "Anything else?", ["bass heik", "heik", "sandwiishe", "biddi", "la2", "هيك", "سندويشه", "بدي", "لا"], "w sandwiishet jibne, w bass heik."],
      ["تفضل الشاي.", "tfaDDal ish-shaay.", "Here's your tea.", ["shukran", "yislamu", "شكرا", "يسلمو"], "yislamu!"],
      ["عجبك الأكل؟", "3ajabak il-akl?", "Did you like the food?", ["Tayyib", "ktiir", "ee", "طيب", "كتير", "اي"], "ee, Tayyib ktiir!"]
    ]
  },
  li: {
    eg: ["At a café in Cairo", [
      ["Waiter", "اتفضل، تحب تشرب إيه؟", "itfaDDal, ti7ibb tishrab eh?", "Welcome, what would you like to drink?"],
      ["Sam", "عايز شاي بلبن لو سمحت.", "3aayiz shaay bi-laban law sama7t.", "A tea with milk, please."],
      ["Waiter", "بسكر؟", "bi-sukkar?", "With sugar?"],
      ["Sam", "لأ، من غير سكر.", "la2, min gheer sukkar.", "No, without sugar."],
      ["Waiter", "أي خدمة تانية؟", "ayy khidma tanya?", "Anything else?"],
      ["Sam", "وساندوتش جبنة.", "w sandawitsh gibna.", "And a cheese sandwich."],
      ["Waiter", "حاضر.", "7aaDir.", "Right away."],
      ["Sam", "الحساب لو سمحت. بكام؟", "il-7isaab law sama7t. bikaam?", "The bill, please. How much?"],
      ["Waiter", "خمسة وتلاتين جنيه.", "khamsa w talatiin gineeh.", "Thirty-five pounds."]
    ], [["What did Sam order?", ["Tea with milk, no sugar, and a cheese sandwich", "Coffee with sugar", "Juice and a sandwich", "Water and tea"]], ["\"7aaDir\" means…", ["Right away / certainly", "How much?", "Here you go", "That's all"]], ["How much was the bill?", ["35 pounds", "15 pounds", "50 pounds", "3 pounds"]]]],
    lv: ["At a café in Damascus", [
      ["Waiter", "أهلين، شو بتحب تشرب؟", "ahlein, shu bt7ibb tishrab?", "Hi, what would you like to drink?"],
      ["Sam", "بدي شاي مع حليب لو سمحت.", "biddi shaay ma3 7aliib law sama7t.", "A tea with milk, please."],
      ["Waiter", "مع سكر؟", "ma3 sikkar?", "With sugar?"],
      ["Sam", "لا، بلا سكر.", "la2, bala sikkar.", "No, without sugar."],
      ["Waiter", "بدك شي تاني؟", "biddak shi taani?", "Anything else?"],
      ["Sam", "وسندويشة جبنة.", "w sandwiishet jibne.", "And a cheese sandwich."],
      ["Waiter", "تكرم.", "tikram.", "Certainly."],
      ["Sam", "الحساب لو سمحت. بقديش؟", "il-7saab law sama7t. b2addeesh?", "The bill, please. How much?"],
      ["Waiter", "خمسة وتلاتين ألف.", "khamse w tlatiin alf.", "Thirty-five thousand."]
    ], [["How does Sam say \"without sugar\"?", ["bala sikkar", "min gheer sukkar", "ma3 sikkar", "bass heik"]], ["\"tikram\" is the waiter saying…", ["Certainly", "Goodbye", "That's expensive", "Sit here"]], ["How much was the bill?", ["35,000", "3,500", "53,000", "5,000"]]]]
  },
  pairs: [["I want", "3aayiz / 3ayza", "biddi"], ["give me", "iddiini", "3aTiini"], ["milk", "laban", "7aliib"], ["without", "min gheer", "bala"], ["something", "7aaga", "shi"], ["here", "hina", "hoon"], ["that's all", "bass kida", "bass heik"], ["cheese", "gibna", "jibne"], ["certainly", "7aaDir", "tikram"], ["delicious", "7ilw awi", "Tayyib ktiir"]],
  sounds: ["laban = milk in Egypt, yoghurt in the Levant.", "kida (Egyptian) and heik (Levantine) both mean \"like this / so\".", "Egyptian 3aayiz is gendered; Levantine biddi isn't."],
  sort: [["بدي شاي", "biddi shaay", "lv"], ["عايز شاي", "3aayiz shaay", "eg"], ["بس كده", "bass kida", "eg"], ["بس هيك", "bass heik", "lv"], ["حليب", "7aliib", "lv"], ["من غير سكر", "min gheer sukkar", "eg"], ["بلا سكر", "bala sikkar", "lv"], ["حاضر", "7aaDir", "eg"], ["تكرم", "tikram", "lv"], ["هون", "hoon", "lv"], ["حاجة", "7aaga", "eg"], ["عطيني", "3aTiini", "lv"]],
  sw: [["eg", "عايز شاي بلبن", "3aayiz shaay bi-laban", "I want tea with milk", ["biddi shaay ma3 7aliib", "بدي شاي مع حليب"]], ["eg", "بس كده", "bass kida", "That's all", ["bass heik", "بس هيك"]], ["eg", "ممكن نقعد هنا؟", "mumkin ni23ud hina?", "Can we sit here?", ["fiina ni23od hoon", "فينا نقعد هون"]], ["lv", "بدك شي تاني؟", "biddak shi taani?", "Anything else?", ["ayy khidma tanya", "3aayiz 7aaga tanya", "اي خدمه تانيه"]], ["lv", "بلا سكر", "bala sikkar", "Without sugar", ["min gheer sukkar", "من غير سكر"]], ["lv", "عطيني مي", "3aTiini mayy", "Give me water", ["iddiini mayya", "اديني ميه"]]],
  extra: ["Order everything you eat and drink today out loud in one dialect, as if a waiter were there.", "Role-play with your AI partner: you're the waiter this time.", "Learn the names of five foods you actually eat in both dialects and add them to your notes."]
});

arDef(6, {
  title: "Wanting, needing and liking",
  goal: "Say what you want, need, have to do, can and can't do, what you like, and why.",
  targets: ["want + verb: Egyptian 3aayiz aruu7 vs Levantine biddi roo7", "Say can / can't and have to", "Ask why and answer because (leeh / leesh, 3ashaan / la2anno)", "Talk about likes and dislikes"],
  v: [
    ["like", "I like / I love", "بحب", "ba7ibb", "بحب", "b7ibb", "Same root, slightly different vowels."],
    ["dont-like", "I don't like", "مبحبش", "maba7ibbish", "ما بحب", "ma b7ibb", ""],
    ["need", "I need", "محتاج", "mi7taag", "محتاج", "mi7taaj", "For a woman: mi7taaga / mi7taaje.", ["محتاجة", "mi7taaga", "محتاجة", "mi7taaje"]],
    ["must", "I have to / must", "لازم", "laazim", "لازم", "laazim", "laazim + the verb: laazim aruu7 (EG) / laazim roo7 (LV)."],
    ["can", "I can", "أقدر", "a2dar", "فيني", "fiini", "Levantine also says ba2dar; fiini is the everyday one."],
    ["cant", "I can't", "مقدرش", "ma2darsh", "ما فيني", "ma fiini", ""],
    ["prefer", "I prefer", "بفضّل", "bafaDDal", "بفضّل", "bfaDDel", ""],
    ["want-go", "I want to go", "عايز أروح", "3aayiz aruu7", "بدي روح", "biddi roo7", "Egyptian adds a- to the verb (aruu7); Levantine doesn't (roo7).", ["عايزة أروح", "3ayza aruu7", "بدي روح", "biddi roo7"]],
    ["dont-want", "I don't want", "مش عايز", "mish 3aayiz", "ما بدي", "ma biddi", "", ["مش عايزة", "mish 3ayza", "ما بدي", "ma biddi"]],
    ["what-want", "What do you want? (to a man)", "عايز إيه؟", "3aayiz eh?", "شو بدك؟", "shu biddak?", ""],
    ["why", "Why?", "ليه؟", "leeh?", "ليش؟", "leesh?", "leeh / leesh: another one-word dialect test."],
    ["because", "Because", "عشان", "3ashaan", "لأنو", "la2anno", "Egyptians also say la2inn; Levantines also say 3ashaan. These are the most typical."],
    ["maybe", "Maybe", "يمكن", "yimkin", "يمكن", "yimkin", ""],
    ["of-course", "Of course", "طبعاً", "Tab3an", "طبعاً", "Tab3an", ""],
    ["hungry", "Hungry", "جعان", "ga3aan", "جوعان", "juu3aan", "For a woman: ga3aana / juu3aane.", ["جعانة", "ga3aana", "جوعانة", "juu3aane"]],
    ["tired", "Tired", "تعبان", "ta3baan", "تعبان", "ta3baan", "For a woman: ta3baana / ta3baane.", ["تعبانة", "ta3baana", "تعبانة", "ta3baane"]],
    ["football", "Football", "الكورة", "il-koora", "الفوتبول", "il-futbool", "Egyptians are obsessed with il-koora."],
    ["travel", "To travel (I want to travel)", "عايز أسافر", "3aayiz asaafir", "بدي سافر", "biddi saafer", "", ["عايزة أسافر", "3ayza asaafir", "بدي سافر", "biddi saafer"]],
    ["today", "Today", "النهارده", "innahaarda", "اليوم", "il-yoom", "Another pure dialect marker."],
    ["tomorrow", "Tomorrow", "بكرة", "bukra", "بكرا", "bukra", ""],
    ["ok", "OK / fine", "ماشي", "maashi", "ماشي", "maashi", "Very Egyptian, also common in the Levant. Levantines also say Tayyib."]
  ],
  g: [
    ["Want + a verb", "Egyptian: 3aayiz + a-verb: 3aayiz aruu7, 3aayiz asaafir. Levantine: biddi + the verb with no a-: biddi roo7, biddi saafer. Same with laazim: laazim aruu7 / laazim roo7.",
      [["I want to go", "عايز أروح — 3aayiz aruu7", "بدي روح — biddi roo7"], ["I have to sleep", "لازم أنام — laazim anaam", "لازم نام — laazim naam"]]],
    ["Can and can't", "Egyptian: a2dar / ma2darsh + a-verb. Levantine: fiini / ma fiini + verb. fiini, fiik, fiina = I/you/we can.",
      [["I can't go today", "مقدرش أروح النهارده — ma2darsh aruu7 innahaarda", "ما فيني روح اليوم — ma fiini roo7 il-yoom"]]],
    ["Why? Because…", "Egyptian: leeh? 3ashaan… Levantine: leesh? la2anno… Put \"because\" first, then your reason.",
      [["Why? Because I'm tired", "ليه؟ عشان أنا تعبان — leeh? 3ashaan ana ta3baan", "ليش؟ لأنو أنا تعبان — leesh? la2anno ana ta3baan"]]]
  ],
  b: [
    ["I want to travel to Egypt.", ["3aayiz asaafir maSr", "3ayza asaafir maSr", "3aayiz asaafir li-maSr", "عايز اسافر مصر"], ["biddi saafer 3a-maSr", "biddi saafer la-maSr", "biddi saafer 3ala maSr", "بدي سافر على مصر"], ["travel"]],
    ["Why? Because I'm tired.", ["leeh 3ashaan ana ta3baan", "leeh 3ashaan ta3baan", "leeh 3ashaan ana ta3baana", "ليه عشان انا تعبان"], ["leesh la2anno ana ta3baan", "leesh la2anno ta3baan", "leesh la2inni ta3baan", "leesh la2anno ana ta3baane", "ليش لانو انا تعبان"], ["why", "because", "tired"]],
    ["I can't go today.", ["ma2darsh aruu7 innahaarda", "innahaarda ma2darsh aruu7", "مقدرش اروح النهارده"], ["ma fiini roo7 il-yoom", "il-yoom ma fiini roo7", "ما فيني روح اليوم"], ["cant", "today"]],
    ["I don't like football.", ["maba7ibbish il-koora", "ana maba7ibbish il-koora", "مبحبش الكوره"], ["ma b7ibb il-futbool", "ana ma b7ibb il-futbool", "ما بحب الفوتبول"], ["dont-like", "football"]],
    ["I need water.", ["mi7taag mayya", "mi7taaga mayya", "ana mi7taag mayya", "محتاج ميه"], ["mi7taaj mayy", "mi7taaje mayy", "ana mi7taaj mayy", "محتاج مي"], ["need"]],
    ["I have to sleep early.", ["laazim anaam badri", "لازم انام بدري"], ["laazim naam bakkiir", "لازم نام بكير"], ["must", "early"]],
    ["Maybe tomorrow.", ["yimkin bukra", "يمكن بكره"], ["yimkin bukra", "يمكن بكرا"], ["maybe", "tomorrow"]]
  ],
  scen: "You and a friend are deciding what to do this weekend. Say what you want and don't want to do, what you like, what you can't do and why. Agree on a plan.",
  sp: {
    eg: [
      ["بتحب الكورة؟", "bit7ibb il-koora?", "Do you like football?", ["ba7ibb", "maba7ibbish", "aywa", "la2", "بحب", "مبحبش", "ايوه", "لا"], "aywa, ba7ibb il-koora awi."],
      ["عايز تسافر فين؟", "3aayiz tsaafir feen?", "Where do you want to travel?", ["asaafir", "3aayiz", "3ayza", "maSr", "اسافر", "عايز", "مصر"], "3aayiz asaafir maSr."],
      ["ليه بتتعلم عربي؟", "leeh bitit3allim 3arabi?", "Why are you learning Arabic?", ["3ashaan", "la2inn", "عشان", "لان"], "3ashaan ba7ibb il-lugha w 3aayiz akallim in-naas."],
      ["إنت جعان؟", "inta ga3aan?", "Are you hungry?", ["ga3aan", "ga3aana", "aywa", "la2", "mish", "جعان", "ايوه", "لا", "مش"], "aywa, ga3aan awi."],
      ["تقدر تيجي بكرة؟", "ti2dar tiigi bukra?", "Can you come tomorrow?", ["a2dar", "ma2darsh", "aywa", "la2", "yimkin", "اقدر", "مقدرش", "ايوه", "لا", "يمكن"], "aywa, a2dar. maashi."]
    ],
    lv: [
      ["بتحب الفوتبول؟", "bt7ibb il-futbool?", "Do you like football?", ["b7ibb", "ma", "ee", "la2", "بحب", "ما", "اي", "لا"], "ee, b7ibb il-futbool ktiir."],
      ["وين بدك تسافر؟", "ween biddak tsaafer?", "Where do you want to travel?", ["biddi", "saafer", "maSr", "بدي", "سافر", "مصر"], "biddi saafer 3a-maSr."],
      ["ليش عم تتعلم عربي؟", "leesh 3am tit3allam 3arabi?", "Why are you learning Arabic?", ["la2anno", "la2inni", "3ashaan", "لانو", "لاني", "عشان"], "la2anno b7ibb il-lugha w biddi i7ki ma3 in-naas."],
      ["إنت جوعان؟", "inte juu3aan?", "Are you hungry?", ["juu3aan", "juu3aane", "ee", "la2", "mish", "جوعان", "اي", "لا", "مش"], "ee, juu3aan ktiir."],
      ["فيك تيجي بكرا؟", "fiik tiiji bukra?", "Can you come tomorrow?", ["fiini", "ee", "la2", "yimkin", "فيني", "اي", "لا", "يمكن"], "ee, fiini. maashi."]
    ]
  },
  li: {
    eg: ["Making plans with Kariim", [
      ["Kariim", "إنت عايز تعمل إيه النهارده؟", "inta 3aayiz ti3mil eh innahaarda?", "What do you want to do today?"],
      ["Sam", "عايز أروح السينما. بحب الأفلام أوي.", "3aayiz aruu7 is-sinima. ba7ibb il-aflaam awi.", "I want to go to the cinema. I love films."],
      ["Kariim", "وأنا كمان! بس مقدرش النهارده، تعبان.", "w ana kamaan! bass ma2darsh innahaarda, ta3baan.", "Me too! But I can't today, I'm tired."],
      ["Sam", "ليه؟", "leeh?", "Why?"],
      ["Kariim", "عشان اشتغلت كتير.", "3ashaan ishtaghalt kitiir.", "Because I worked a lot."],
      ["Sam", "طيب، بكرة؟", "Tayyib, bukra?", "OK, tomorrow?"],
      ["Kariim", "بكرة ماشي. بس لازم أنام بدري النهارده.", "bukra maashi. bass laazim anaam badri innahaarda.", "Tomorrow's fine. But I have to sleep early today."]
    ], [["What does Sam want to do?", ["Go to the cinema", "Play football", "Travel", "Sleep"]], ["Why can't Kariim go today?", ["He's tired from working a lot", "He's hungry", "He doesn't like films", "He's travelling"]], ["When will they go?", ["Tomorrow", "Today", "Next week", "Tonight"]]]],
    lv: ["Making plans with Raami", [
      ["Raami", "شو بدك تعمل اليوم؟", "shu biddak ta3mel il-yoom?", "What do you want to do today?"],
      ["Sam", "بدي روح عالسينما. بحب الأفلام كتير.", "biddi roo7 3as-sinama. b7ibb il-aflaam ktiir.", "I want to go to the cinema. I love films."],
      ["Raami", "وأنا كمان! بس ما فيني اليوم، تعبان.", "w ana kamaan! bass ma fiini il-yoom, ta3baan.", "Me too! But I can't today, I'm tired."],
      ["Sam", "ليش؟", "leesh?", "Why?"],
      ["Raami", "لأنو اشتغلت كتير.", "la2anno shtaghalt ktiir.", "Because I worked a lot."],
      ["Sam", "طيب، بكرا؟", "Tayyib, bukra?", "OK, tomorrow?"],
      ["Raami", "بكرا ماشي. بس لازم نام بكير اليوم.", "bukra maashi. bass laazim naam bakkiir il-yoom.", "Tomorrow's fine. But I have to sleep early today."]
    ], [["\"ma fiini\" means…", ["I can't", "I don't want", "I don't have", "I don't like"]], ["\"laazim naam bakkiir\" means…", ["I have to sleep early", "I want to sleep late", "I can't sleep", "I slept early"]], ["How does Raami say \"because\"?", ["la2anno", "3ashaan", "leesh", "bass"]]]]
  },
  pairs: [["want to go", "3aayiz aruu7", "biddi roo7"], ["I can", "a2dar", "fiini"], ["I can't", "ma2darsh", "ma fiini"], ["I don't like", "maba7ibbish", "ma b7ibb"], ["why?", "leeh?", "leesh?"], ["because", "3ashaan", "la2anno"], ["hungry", "ga3aan", "juu3aan"], ["today", "innahaarda", "il-yoom"], ["football", "il-koora", "il-futbool"]],
  sounds: ["Egyptian puts a- on the verb after want/must/can (aruu7); Levantine doesn't (roo7).", "leeh / leesh and innahaarda / il-yoom tell you the dialect in one word.", "Levantine adds -oo- in some words where Egyptian doesn't: ga3aan / juu3aan."],
  sort: [["ليش؟", "leesh?", "lv"], ["ليه؟", "leeh?", "eg"], ["عشان", "3ashaan", "eg"], ["لأنو", "la2anno", "lv"], ["النهارده", "innahaarda", "eg"], ["اليوم", "il-yoom", "lv"], ["ما فيني", "ma fiini", "lv"], ["مقدرش", "ma2darsh", "eg"], ["بدي روح", "biddi roo7", "lv"], ["عايز أروح", "3aayiz aruu7", "eg"], ["جوعان", "juu3aan", "lv"], ["مبحبش", "maba7ibbish", "eg"]],
  sw: [["eg", "عايز أروح السينما", "3aayiz aruu7 is-sinima", "I want to go to the cinema", ["biddi roo7 3as-sinama", "biddi roo7 3a-ssinama", "بدي روح عالسينما"]], ["eg", "ليه؟", "leeh?", "Why?", ["leesh", "ليش"]], ["eg", "مقدرش النهارده", "ma2darsh innahaarda", "I can't today", ["ma fiini il-yoom", "ما فيني اليوم"]], ["lv", "لازم نام بكير", "laazim naam bakkiir", "I have to sleep early", ["laazim anaam badri", "لازم انام بدري"]], ["lv", "ما بحب الفوتبول", "ma b7ibb il-futbool", "I don't like football", ["maba7ibbish il-koora", "مبحبش الكوره"]], ["lv", "لأنو أنا جوعان", "la2anno ana juu3aan", "Because I'm hungry", ["3ashaan ana ga3aan", "عشان انا جعان"]]],
  extra: ["List 10 things you like and 5 you don't, out loud, in both dialects.", "Plan your real weekend with your AI partner, in Egyptian, then re-plan it in Levantine.", "Tomorrow is the Week 1 exam: review every word that's due in the Words tab tonight."]
});

arDef(8, {
  title: "Time, days of the week and \"when?\"",
  goal: "Tell the time, name the days, and make an arrangement: when you're free, when you're busy, and when to meet.",
  targets: ["Ask and tell the time, with half and quarter", "Ask \"when?\" the Egyptian and the Levantine way", "Say this week / next week in each dialect", "Arrange a time and place to meet"],
  v: [
    ["when", "When?", "إمتى؟", "imta?", "إيمتى؟", "eemta?", "Egyptian imta, Levantine eemta (also ayya saa3a? = at what time?)."],
    ["time-q", "What time is it?", "الساعة كام؟", "is-saa3a kaam?", "قديش الساعة؟", "2addeesh is-saa3a?", "Egyptian again puts the question word last."],
    ["oclock", "It's 3 o'clock", "الساعة تلاتة", "is-saa3a talaata", "الساعة تلاتة", "is-saa3a tlaate", ""],
    ["half", "… and a half (half past)", "ونص", "w nuSS", "ونص", "w nuSS", "is-saa3a khamsa w nuSS = 5:30."],
    ["quarter", "… and a quarter (quarter past)", "وربع", "w rub3", "وربع", "w rub3", "Quarter to: illa rub3 (both)."],
    ["minutes", "Minutes", "دقايق", "da2aayi2", "دقايق", "d2aayi2", ""],
    ["week", "Week", "أسبوع", "usbuu3", "جمعة", "jim3a", "In the Levant jim3a means both \"week\" and \"Friday\"; context tells you which."],
    ["this-week", "This week", "الأسبوع ده", "il-usbuu3 da", "هالجمعة", "hal-jim3a", "Levantine hal- = this, stuck on the front: hal-yoom, hal-jim3a."],
    ["next-week", "Next week", "الأسبوع الجاي", "il-usbuu3 ig-gaay", "الجمعة الجاية", "il-jim3a ij-jaaye", ""],
    ["friday", "Friday", "الجمعة", "ig-gum3a", "الجمعة", "il-jim3a", "Same word, the ج rule again."],
    ["thursday", "Thursday", "الخميس", "il-khamiis", "الخميس", "il-khamiis", ""],
    ["sunday", "Sunday", "الحد", "il-7add", "الأحد", "il-a7ad", "Monday: il-itneen (EG) / it-tneen (LV). Saturday: is-sabt (both)."],
    ["yesterday", "Yesterday", "امبارح", "imbaari7", "مبارح", "mbaari7", ""],
    ["free", "Free (not busy)", "فاضي", "faaDi", "فاضي", "faaDi", "For a woman: faaDya / faaDye.", ["فاضية", "faaDya", "فاضية", "faaDye"]],
    ["busy", "Busy", "مشغول", "mashghuul", "مشغول", "mashghuul", "For a woman: mashghuula / mashghuule.", ["مشغولة", "mashghuula", "مشغولة", "mashghuule"]],
    ["until", "Until", "لحد", "li7add", "لحد", "la7add", ""],
    ["next-to", "Next to", "جنب", "gamb", "جنب", "jamb", "The ج rule once more."],
    ["see-you", "See you (on …)", "أشوفك …", "ashuufak …", "منشوفك …", "mnshuufak …", "Levantine says \"we'll see you\": mn- = we."]
  ],
  g: [
    ["Telling the time", "is-saa3a + number: is-saa3a talaata (EG) / is-saa3a tlaate (LV). Add w nuSS (half past), w rub3 (quarter past), illa rub3 (quarter to), w 3ashara (ten past).",
      [["It's 5:30", "الساعة خمسة ونص — is-saa3a khamsa w nuSS", "الساعة خمسة ونص — is-saa3a khamse w nuSS"]]],
    ["\"This\" with time words", "Egyptian puts da/di after the noun: il-usbuu3 da (this week). Levantine sticks hal- on the front: hal-jim3a, hal-yoom, hal-marra (this time).",
      [["This week", "الأسبوع ده — il-usbuu3 da", "هالجمعة — hal-jim3a"]]],
    ["When?", "Egyptian imta usually goes at the end: bitruu7 imta? Levantine eemta usually at the start: eemta btroo7?",
      [["When are you going?", "بتروح إمتى؟ — bitruu7 imta?", "إيمتى بتروح؟ — eemta btroo7?"]]]
  ],
  b: [
    ["What time is it?", ["is-saa3a kaam", "الساعه كام"], ["2addeesh is-saa3a", "is-saa3a 2addeesh", "قديش الساعه"], ["time-q"]],
    ["It's half past three.", ["is-saa3a talaata w nuSS", "الساعه تلاته ونص"], ["is-saa3a tlaate w nuSS", "الساعه تلاته ونص"], ["oclock", "half"]],
    ["When do you go to work? (to a man)", ["bitruu7 ish-shughl imta", "inta bitruu7 ish-shughl imta", "بتروح الشغل امتى"], ["eemta btroo7 3ash-shighl", "إيمتى بتروح عالشغل"], ["when", "work-n"]],
    ["I'm busy this week.", ["ana mashghuul il-usbuu3 da", "mashghuul il-usbuu3 da", "ana mashghuula il-usbuu3 da", "mashghuula il-usbuu3 da", "انا مشغول الاسبوع ده"], ["ana mashghuul hal-jim3a", "mashghuul hal-jim3a", "ana mashghuule hal-jim3a", "mashghuule hal-jim3a", "انا مشغول هالجمعه"], ["busy", "this-week"]],
    ["I'm free on Friday.", ["ana faaDi yoom ig-gum3a", "ana faaDi ig-gum3a", "faaDi ig-gum3a", "ana faaDya ig-gum3a", "faaDya ig-gum3a", "انا فاضي الجمعه"], ["ana faaDi yoom il-jim3a", "ana faaDi il-jim3a", "faaDi il-jim3a", "ana faaDye il-jim3a", "faaDye il-jim3a", "انا فاضي الجمعه"], ["free", "friday"]],
    ["See you next week.", ["ashuufak il-usbuu3 ig-gaay", "اشوفك الاسبوع الجاي"], ["mnshuufak il-jim3a ij-jaaye", "bshuufak il-jim3a ij-jaaye", "منشوفك الجمعه الجايه"], ["see-you", "next-week"]]
  ],
  scen: "You're arranging to meet a friend this week. Work out when you're both free, agree a day, a time and a place.",
  sp: {
    eg: [
      ["الساعة كام دلوقتي؟", "is-saa3a kaam dilwa2ti?", "What time is it now?", ["saa3a", "الساعه"], "is-saa3a talaata w nuSS."],
      ["بتصحى الساعة كام؟", "bitis7a is-saa3a kaam?", "What time do you wake up?", ["saa3a", "bas7a", "الساعه", "بصحى"], "bas7a is-saa3a sab3a."],
      ["إنت فاضي إمتى؟", "inta faaDi imta?", "When are you free?", ["faaDi", "faaDya", "yoom", "bukra", "gum3a", "sabt", "فاضي", "فاضيه", "يوم", "بكره", "الجمعه", "السبت"], "ana faaDi yoom ig-gum3a."],
      ["إنت مشغول النهارده؟", "inta mashghuul innahaarda?", "Are you busy today?", ["mashghuul", "mashghuula", "aywa", "la2", "مشغول", "مشغوله", "ايوه", "لا"], "aywa, mashghuul shwayya."],
      ["نتقابل فين؟", "nit2aabil feen?", "Where shall we meet?", ["fi", "gamb", "2ahwa", "في", "جنب", "القهوه"], "fil-2ahwa illi gamb il-beet."]
    ],
    lv: [
      ["قديش الساعة هلّق؟", "2addeesh is-saa3a halla2?", "What time is it now?", ["saa3a", "الساعه"], "is-saa3a tlaate w nuSS."],
      ["إيمتى بتفيق؟", "eemta btfii2?", "When do you wake up?", ["saa3a", "bfii2", "الساعه", "بفيق"], "bfii2 is-saa3a sab3a."],
      ["إيمتى فاضي؟", "eemta faaDi?", "When are you free?", ["faaDi", "faaDye", "yoom", "bukra", "jim3a", "sabt", "فاضي", "فاضيه", "يوم", "بكرا", "الجمعه", "السبت"], "ana faaDi yoom il-jim3a."],
      ["إنت مشغول اليوم؟", "inte mashghuul il-yoom?", "Are you busy today?", ["mashghuul", "mashghuule", "ee", "la2", "مشغول", "مشغوله", "اي", "لا"], "ee, mashghuul shway."],
      ["وين منلتقي؟", "ween mniltii2i?", "Where shall we meet?", ["b", "jamb", "2ahwe", "ب", "جنب", "القهوه"], "bil-2ahwe illi jamb il-beet."]
    ]
  },
  li: {
    eg: ["Arranging to meet Kariim", [
      ["Kariim", "إنت فاضي إمتى الأسبوع ده؟", "inta faaDi imta il-usbuu3 da?", "When are you free this week?"],
      ["Sam", "أنا مشغول لحد الخميس. الجمعة فاضي.", "ana mashghuul li7add il-khamiis. ig-gum3a faaDi.", "I'm busy until Thursday. I'm free on Friday."],
      ["Kariim", "تمام. الساعة كام؟", "tamaam. is-saa3a kaam?", "Great. What time?"],
      ["Sam", "الساعة خمسة ونص؟", "is-saa3a khamsa w nuSS?", "Half past five?"],
      ["Kariim", "خمسة ونص كويس. فين؟", "khamsa w nuSS kwayyis. feen?", "Half five is good. Where?"],
      ["Sam", "في القهوة اللي جنب البيت.", "fil-2ahwa illi gamb il-beet.", "At the café next to the house."],
      ["Kariim", "ماشي، أشوفك الجمعة.", "maashi, ashuufak ig-gum3a.", "OK, see you Friday."]
    ], [["When is Sam free?", ["Friday", "Thursday", "Today", "Next week"]], ["What time will they meet?", ["5:30", "3:30", "5:15", "6:00"]], ["Where will they meet?", ["At the café next to the house", "At Kariim's house", "At work", "At the cinema"]]]],
    lv: ["Arranging to meet Raami", [
      ["Raami", "إيمتى فاضي هالجمعة؟", "eemta faaDi hal-jim3a?", "When are you free this week?"],
      ["Sam", "أنا مشغول لحد الخميس. الجمعة فاضي.", "ana mashghuul la7add il-khamiis. il-jim3a faaDi.", "I'm busy until Thursday. I'm free on Friday."],
      ["Raami", "تمام. أي ساعة؟", "tamaam. ayya saa3a?", "Great. What time?"],
      ["Sam", "الساعة خمسة ونص؟", "is-saa3a khamse w nuSS?", "Half past five?"],
      ["Raami", "منيح. وين؟", "mnii7. ween?", "Good. Where?"],
      ["Sam", "بالقهوة اللي جنب البيت.", "bil-2ahwe illi jamb il-beet.", "At the café next to the house."],
      ["Raami", "ماشي، منشوفك الجمعة.", "maashi, mnshuufak il-jim3a.", "OK, see you Friday."]
    ], [["\"hal-jim3a\" in Raami's first question means…", ["this week", "this Friday", "every week", "next week"]], ["What time will they meet?", ["5:30", "3:30", "5:15", "6:00"]], ["\"mnshuufak\" literally means…", ["we'll see you", "I'll see you", "see you later", "I saw you"]]]]
  },
  pairs: [["when?", "imta?", "eemta?"], ["What time is it?", "is-saa3a kaam?", "2addeesh is-saa3a?"], ["week", "usbuu3", "jim3a"], ["this week", "il-usbuu3 da", "hal-jim3a"], ["yesterday", "imbaari7", "mbaari7"], ["Sunday", "il-7add", "il-a7ad"], ["next to", "gamb", "jamb"], ["see you", "ashuufak", "mnshuufak"]],
  sounds: ["Levantine hal- = \"this\", glued to the front of the noun.", "Levantine drops the first vowel again: imbaari7 → mbaari7.", "jim3a: \"Friday\" in both, but also \"week\" in the Levant."],
  sort: [["إمتى؟", "imta?", "eg"], ["إيمتى؟", "eemta?", "lv"], ["هالجمعة", "hal-jim3a", "lv"], ["الأسبوع ده", "il-usbuu3 da", "eg"], ["الساعة كام؟", "is-saa3a kaam?", "eg"], ["قديش الساعة؟", "2addeesh is-saa3a?", "lv"], ["امبارح", "imbaari7", "eg"], ["منشوفك", "mnshuufak", "lv"], ["جمب البيت (gamb)", "gamb il-beet", "eg"], ["الأحد", "il-a7ad", "lv"]],
  sw: [["eg", "الساعة كام؟", "is-saa3a kaam?", "What time is it?", ["2addeesh is-saa3a", "قديش الساعه"]], ["eg", "الأسبوع ده", "il-usbuu3 da", "This week", ["hal-jim3a", "هالجمعه"]], ["eg", "بتروح إمتى؟", "bitruu7 imta?", "When are you going?", ["eemta btroo7", "إيمتى بتروح"]], ["lv", "منشوفك الجمعة", "mnshuufak il-jim3a", "See you Friday", ["ashuufak ig-gum3a", "اشوفك الجمعه"]], ["lv", "مبارح", "mbaari7", "Yesterday", ["imbaari7", "امبارح"]], ["lv", "أنا مشغول هالجمعة", "ana mashghuul hal-jim3a", "I'm busy this week", ["ana mashghuul il-usbuu3 da", "انا مشغول الاسبوع ده"]]],
  extra: ["Every time you look at a clock today, say the time out loud: Egyptian before noon, Levantine after.", "Plan your real week with your AI partner, day by day.", "Set your phone's clock to Arabic for the day."]
});

arDef(9, {
  title: "The past tense I: what I did yesterday",
  goal: "Say what you did yesterday and ask someone about their day, in the past tense, in both dialects.",
  targets: ["Use 10 past-tense verbs for \"I\"", "Ask \"what did you do?\" in each dialect", "Say what you didn't do (ma…sh vs ma)", "Tell a 4-sentence story about yesterday"],
  v: [
    ["went", "I went", "رحت", "ru7t", "رحت", "ri7t", "Past tense \"I\" ends in -t. Egyptian u, Levantine i."],
    ["ate", "I ate", "كلت", "kalt", "أكلت", "akalt", ""],
    ["drank", "I drank", "شربت", "shribt", "شربت", "shribt", ""],
    ["worked", "I worked", "اشتغلت", "ishtaghalt", "اشتغلت", "shtaghalt", ""],
    ["slept", "I slept", "نمت", "nimt", "نمت", "nimt", ""],
    ["woke", "I woke up", "صحيت", "Si7iit", "فقت", "fi2t", "From bas7a / bfii2 (Day 4)."],
    ["studied", "I studied", "ذاكرت", "zaakirt", "درست", "darast", ""],
    ["watched", "I watched", "اتفرجت على", "itfarragt 3ala", "حضرت", "7Dirt", "Egyptian itfarrag 3ala; Levantine 7iDir (to watch a film or TV)."],
    ["saw", "I saw", "شفت", "shuft", "شفت", "shift", ""],
    ["did", "I did", "عملت", "3amalt", "عملت", "3milt", ""],
    ["what-did", "What did you do yesterday? (to a man)", "عملت إيه امبارح؟", "3amalt eh imbaari7?", "شو عملت مبارح؟", "shu 3milt mbaari7?", "The \"you\" form is the same as \"I\" here: 3amalt / 3milt. Context tells you."],
    ["didnt-go", "I didn't go", "مرحتش", "maru7tish", "ما رحت", "ma ri7t", ""],
    ["we-went", "We went", "رحنا", "ru7na", "رحنا", "ri7na", "-na = we, in both."],
    ["she-went", "She went", "راحت", "raa7it", "راحت", "raa7it", "He went: raa7 (both)."],
    ["friends", "With my friends", "مع صحابي", "ma3a S7aabi", "مع رفقاتي", "ma3 rif2aati", ""],
    ["last-night", "Last night", "امبارح بالليل", "imbaari7 bil-leel", "مبارح بالليل", "mbaari7 bil-leel", ""],
    ["two-days", "Two days ago", "من يومين", "min yoomeen", "من يومين", "min yoomein", "min = since/ago here."],
    ["was-nice", "It was nice", "كان حلو", "kaan 7ilw", "كان حلو", "kaan 7ilu", ""]
  ],
  g: [
    ["Past tense endings", "Take the past stem and add: -t (I, you-man), -ti (you-woman), nothing (he), -it (she), -na (we), -u (they). ru7t, ru7ti, raa7, raa7it, ru7na, raa7u (EG); ri7t, ri7ti, raa7, raa7it, ri7na, raa7u (LV).",
      [["We went to the cinema", "رحنا السينما — ru7na is-sinima", "رحنا عالسينما — ri7na 3as-sinama"]]],
    ["\"Didn't\"", "Egyptian wraps the past verb too: ma-ru7t-ish (I didn't go), ma-kaltish (I didn't eat). Levantine just puts ma: ma ri7t, ma akalt.",
      [["I didn't eat breakfast", "مكلتش فطار — makaltish fiTaar", "ما أكلت ترويقة — ma akalt tarwii2a"]]],
    ["Yesterday's story", "Use the linkers from Day 4: w, ba3d kida (EG) / ba3dein (LV), and bil-leel, is-sub7 for time.",
      [["I woke up, then I went to work", "صحيت، بعد كده رحت الشغل — Si7iit, ba3d kida ru7t ish-shughl", "فقت، بعدين رحت عالشغل — fi2t, ba3dein ri7t 3ash-shighl"]]]
  ],
  b: [
    ["What did you do yesterday? (to a man)", ["3amalt eh imbaari7", "عملت ايه امبارح"], ["shu 3milt mbaari7", "شو عملت مبارح"], ["what-did", "yesterday"]],
    ["I went to work, then I came back home.", ["ru7t ish-shughl, ba3d kida rgi3t il-beet", "ru7t ish-shughl w ba3d kida rgi3t il-beet", "رحت الشغل بعد كده رجعت البيت"], ["ri7t 3ash-shighl, ba3dein rji3t 3al-beet", "ri7t 3ash-shighl w ba3dein rji3t 3al-beet", "رحت عالشغل بعدين رجعت عالبيت"], ["went", "work-n", "after-that"]],
    ["I didn't go.", ["maru7tish", "ana maru7tish", "مرحتش"], ["ma ri7t", "ana ma ri7t", "ما رحت"], ["didnt-go"]],
    ["Last night I watched a film with my friends.", ["imbaari7 bil-leel itfarragt 3ala film ma3a S7aabi", "امبارح بالليل اتفرجت على فيلم مع صحابي"], ["mbaari7 bil-leel 7Dirt film ma3 rif2aati", "مبارح بالليل حضرت فيلم مع رفقاتي"], ["last-night", "watched", "friends"]],
    ["We went two days ago.", ["ru7na min yoomeen", "رحنا من يومين"], ["ri7na min yoomein", "ri7na 2abl yoomein", "رحنا من يومين"], ["we-went", "two-days"]],
    ["It was nice.", ["kaan 7ilw", "كان حلو"], ["kaan 7ilu", "kaan 7ilw", "كان حلو"], ["was-nice"]]
  ],
  scen: "A friend asks about your weekend. Tell them what you did yesterday and the day before, who with, and how it was. Ask what they did.",
  sp: {
    eg: [
      ["عملت إيه امبارح؟", "3amalt eh imbaari7?", "What did you do yesterday?", ["ru7t", "ishtaghalt", "zaakirt", "itfarragt", "kalt", "nimt", "shuft", "رحت", "اشتغلت", "ذاكرت", "اتفرجت", "كلت", "نمت", "شفت"], "ru7t ish-shughl w ba3d kida zaakirt."],
      ["صحيت الساعة كام؟", "Si7iit is-saa3a kaam?", "What time did you wake up?", ["Si7iit", "saa3a", "صحيت", "الساعه"], "Si7iit is-saa3a tamanya."],
      ["كلت إيه؟", "kalt eh?", "What did you eat?", ["kalt", "makaltish", "كلت", "مكلتش"], "kalt sandawitsh gibna."],
      ["رحت فين بالليل؟", "ru7t feen bil-leel?", "Where did you go in the evening?", ["ru7t", "maru7tish", "رحت", "مرحتش"], "ru7t is-sinima ma3a S7aabi."],
      ["كان حلو؟", "kaan 7ilw?", "Was it nice?", ["kaan", "7ilw", "aywa", "la2", "كان", "حلو", "ايوه", "لا"], "aywa, kaan 7ilw awi."]
    ],
    lv: [
      ["شو عملت مبارح؟", "shu 3milt mbaari7?", "What did you do yesterday?", ["ri7t", "shtaghalt", "darast", "7Dirt", "akalt", "nimt", "shift", "رحت", "اشتغلت", "درست", "حضرت", "اكلت", "نمت", "شفت"], "ri7t 3ash-shighl w ba3dein darast."],
      ["أي ساعة فقت؟", "ayya saa3a fi2t?", "What time did you wake up?", ["fi2t", "saa3a", "فقت", "الساعه"], "fi2t is-saa3a tmaane."],
      ["شو أكلت؟", "shu akalt?", "What did you eat?", ["akalt", "ma", "اكلت", "ما"], "akalt sandwiishet jibne."],
      ["وين رحت بالليل؟", "ween ri7t bil-leel?", "Where did you go in the evening?", ["ri7t", "ma", "رحت", "ما"], "ri7t 3as-sinama ma3 rif2aati."],
      ["كان حلو؟", "kaan 7ilu?", "Was it nice?", ["kaan", "7ilu", "7ilw", "ee", "la2", "كان", "حلو", "اي", "لا"], "ee, kaan ktiir 7ilu."]
    ]
  },
  li: {
    eg: ["Kariim's Friday", [
      ["Sam", "عملت إيه امبارح يا كريم؟", "3amalt eh imbaari7 ya Kariim?", "What did you do yesterday, Kariim?"],
      ["Kariim", "صحيت متأخر، عشان كان يوم الجمعة.", "Si7iit mit2akhkhar, 3ashaan kaan yoom ig-gum3a.", "I woke up late, because it was Friday."],
      ["Kariim", "بعد كده رحت عند أهلي وكلنا مع بعض.", "ba3d kida ru7t 3and ahli w kalna ma3a ba3D.", "After that I went to my parents' and we ate together."],
      ["Sam", "وبالليل؟", "w bil-leel?", "And in the evening?"],
      ["Kariim", "اتفرجت على ماتش مع صحابي.", "itfarragt 3ala maatsh ma3a S7aabi.", "I watched a match with my friends."],
      ["Sam", "كان حلو؟", "kaan 7ilw?", "Was it good?"],
      ["Kariim", "لأ خالص! الأهلي خسر.", "la2 khaaliS! il-ahli khisir.", "Not at all! Al Ahly lost."]
    ], [["Why did Kariim wake up late?", ["It was Friday", "He was tired", "He was ill", "He worked late"]], ["Where did he eat?", ["At his parents'", "At a café", "At home alone", "At work"]], ["Was the evening good?", ["No: his team lost", "Yes, very", "He didn't go out", "He doesn't say"]]]],
    lv: ["Raami's Friday", [
      ["Sam", "شو عملت مبارح يا رامي؟", "shu 3milt mbaari7 ya Raami?", "What did you do yesterday, Raami?"],
      ["Raami", "فقت متأخر، لأنو كان يوم الجمعة.", "fi2t m2akhkhar, la2anno kaan yoom il-jim3a.", "I woke up late, because it was Friday."],
      ["Raami", "بعدين رحت لعند أهلي وأكلنا سوا.", "ba3dein ri7t la-3and ahli w akalna sawa.", "Then I went to my parents' and we ate together."],
      ["Sam", "وبالليل؟", "w bil-leel?", "And in the evening?"],
      ["Raami", "حضرت ماتش مع رفقاتي.", "7Dirt maatsh ma3 rif2aati.", "I watched a match with my friends."],
      ["Sam", "كان حلو؟", "kaan 7ilu?", "Was it good?"],
      ["Raami", "لا أبداً! فريقنا خسر.", "la2 abadan! fari2na khisir.", "Not at all! Our team lost."]
    ], [["\"sawa\" in \"akalna sawa\" means…", ["together", "a lot", "early", "quickly"]], ["\"7Dirt maatsh\" means…", ["I watched a match", "I played a match", "I went to a match", "I missed a match"]], ["How does Raami say \"together\"? (Egyptian says ma3a ba3D)", ["sawa", "kamaan", "bass", "ba3dein"]]]]
  },
  pairs: [["I went", "ru7t", "ri7t"], ["I ate", "kalt", "akalt"], ["I woke up", "Si7iit", "fi2t"], ["I studied", "zaakirt", "darast"], ["I watched", "itfarragt 3ala", "7Dirt"], ["I saw", "shuft", "shift"], ["I didn't go", "maru7tish", "ma ri7t"], ["my friends", "S7aabi", "rif2aati"], ["together", "ma3a ba3D", "sawa"]],
  sounds: ["Egyptian u, Levantine i in many past verbs: ru7t / ri7t, shuft / shift.", "Past negation follows the same rule: ma…sh vs ma.", "Levantine sawa (together) vs Egyptian ma3a ba3D."],
  sort: [["رحت (ru7t)", "ru7t", "eg"], ["رحت (ri7t)", "ri7t", "lv"], ["فقت", "fi2t", "lv"], ["صحيت", "Si7iit", "eg"], ["مرحتش", "maru7tish", "eg"], ["حضرت فيلم", "7Dirt film", "lv"], ["اتفرجت على فيلم", "itfarragt 3ala film", "eg"], ["سوا", "sawa", "lv"], ["صحابي", "S7aabi", "eg"], ["رفقاتي", "rif2aati", "lv"]],
  sw: [["eg", "عملت إيه امبارح؟", "3amalt eh imbaari7?", "What did you do yesterday?", ["shu 3milt mbaari7", "شو عملت مبارح"]], ["eg", "مرحتش", "maru7tish", "I didn't go", ["ma ri7t", "ما رحت"]], ["eg", "صحيت بدري", "Si7iit badri", "I woke up early", ["fi2t bakkiir", "فقت بكير"]], ["lv", "حضرت فيلم", "7Dirt film", "I watched a film", ["itfarragt 3ala film", "اتفرجت على فيلم"]], ["lv", "رحنا سوا", "ri7na sawa", "We went together", ["ru7na ma3a ba3D", "رحنا مع بعض"]], ["lv", "شفت رفقاتي", "shift rif2aati", "I saw my friends", ["shuft S7aabi", "شفت صحابي"]]],
  extra: ["Tonight, tell yourself the story of your whole day out loud in the past tense, once per dialect.", "Keep a 5-line Arabic diary from today: alternate dialects day by day.", "Ask your AI partner what they did last weekend and ask at least 5 follow-up questions."]
});

arDef(10, {
  title: "Shopping, prices and bargaining",
  goal: "Shop, ask prices, bargain, say what there is and isn't, and pay, with numbers up to 1,000.",
  targets: ["Count in tens to 100, then hundreds and 1,000", "Bargain the local way (aakhir kalaam / aakhir si3r)", "Use there is / there isn't (fiih / fii)", "Talk about money: filuus vs maSaari"],
  v: [
    ["n30", "30", "تلاتين", "talatiin", "تلاتين", "tlatiin", "Tens: 40 arbi3iin, 50 khamsiin, 60 sittiin, 70 sab3iin, 80 tamaniin / tmaaniin, 90 tis3iin."],
    ["n50", "50", "خمسين", "khamsiin", "خمسين", "khamsiin", ""],
    ["n100", "100", "مية", "miyya", "مية", "miyye", ""],
    ["n200", "200", "ميتين", "miteen", "ميتين", "mitein", ""],
    ["n1000", "1,000", "ألف", "alf", "ألف", "alf", ""],
    ["money", "Money", "فلوس", "filuus", "مصاري", "maSaari", "A core dialect marker."],
    ["expensive", "Expensive", "غالي", "ghaali", "غالي", "ghaali", ""],
    ["too-expensive", "That's too expensive!", "ده غالي أوي!", "da ghaali awi!", "هاد كتير غالي!", "haad ktiir ghaali!", ""],
    ["cheap", "Cheap", "رخيص", "rikhiiS", "رخيص", "rkhiiS", ""],
    ["last-price", "What's your best price?", "آخر كلام كام؟", "aakhir kalaam kaam?", "شو آخر سعر؟", "shu aakhir si3r?", "Egyptian literally \"last word, how much?\". Levantine \"what's the last price?\"."],
    ["take-it", "OK, I'll take it", "خلاص، هاخده", "khalaaS, hakhdu", "خلص، باخدو", "khalaS, baakhdo", "khalaaS / khalaS = done, that's settled."],
    ["there-is", "There is / is there?", "فيه", "fiih", "في", "fii", "fiih … ? = is there …?"],
    ["there-isnt", "There isn't", "مفيش", "mafiish", "ما في", "ma fii", ""],
    ["clothes", "Clothes", "هدوم", "huduum", "تياب", "tyaab", ""],
    ["shoes", "Shoes", "جزمة", "gazma", "كندرة", "kundara", "Lebanese also say Sabbaat."],
    ["looking", "I'm just looking", "بتفرج بس", "batfarrag bass", "عم اتفرج بس", "3am itfarraj bass", "Levantine 3am = \"right now / -ing\" (Day 26 explains it)."],
    ["change", "The change (money back)", "الباقي", "il-baa2i", "الباقي", "il-baa2i", ""],
    ["bag", "A bag", "كيس", "kiis", "كيس", "kiis", ""],
    ["size", "Do you have a bigger size?", "فيه مقاس أكبر؟", "fiih ma2aas akbar?", "في قياس أكبر؟", "fii 2yaas akbar?", ""]
  ],
  g: [
    ["Numbers to 1,000", "Tens end in -iin: 3ishriin, talatiin / tlatiin, arbi3iin, khamsiin. Units come first: khamsa w 3ishriin / khamse w 3ishriin (25). Hundreds: miyya / miyye, miteen / mitein, then talat miyya / tlat miyye (300).",
      [["75", "خمسة وسبعين — khamsa w sab3iin", "خمسة وسبعين — khamse w sab3iin"], ["250", "ميتين وخمسين — miteen w khamsiin", "ميتين وخمسين — mitein w khamsiin"]]],
    ["There is / there isn't", "Egyptian fiih / mafiish. Levantine fii / ma fii. As a question: fiih …? / fii …?",
      [["Is there a bigger size?", "فيه مقاس أكبر؟ — fiih ma2aas akbar?", "في قياس أكبر؟ — fii 2yaas akbar?"], ["There's no change", "مفيش فكة — mafiish fakka", "ما في فراطة — ma fii fraaTa"]]],
    ["Bargaining moves", "1) Ask: bikaam / b2addeesh? 2) React: da ghaali awi / haad ktiir ghaali. 3) Ask for the last price: aakhir kalaam kaam? / shu aakhir si3r? 4) Close: khalaaS, hakhdu / khalaS, baakhdo.",
      [["Last price?", "آخر كلام كام؟ — aakhir kalaam kaam?", "شو آخر سعر؟ — shu aakhir si3r?"]]]
  ],
  b: [
    ["How much are these shoes?", ["il-gazma di bikaam", "bikaam il-gazma di", "الجزمه دي بكام"], ["b2addeesh hal-kundara", "hal-kundara b2addeesh", "بقديش هالكندره"], ["shoes", "how-much"]],
    ["That's too expensive! What's your best price?", ["da ghaali awi aakhir kalaam kaam", "ده غالي اوي اخر كلام كام"], ["haad ktiir ghaali shu aakhir si3r", "هاد كتير غالي شو اخر سعر"], ["too-expensive", "last-price"]],
    ["Is there a bigger size?", ["fiih ma2aas akbar", "فيه مقاس اكبر"], ["fii 2yaas akbar", "في قياس اكبر"], ["size", "there-is"]],
    ["I don't have money.", ["ma3andiish filuus", "معنديش فلوس"], ["ma 3andi maSaari", "ما عندي مصاري"], ["money", "dont-have"]],
    ["OK, I'll take it. 200.", ["khalaaS hakhdu miteen", "خلاص هاخده ميتين"], ["khalaS baakhdo mitein", "خلص باخدو ميتين"], ["take-it", "n200"]],
    ["I'm just looking, thanks.", ["batfarrag bass shukran", "بتفرج بس شكرا"], ["3am itfarraj bass shukran", "عم اتفرج بس شكرا"], ["looking"]]
  ],
  scen: "You're in a market. The partner is a shopkeeper who starts high. Ask about something you want, react to the price, bargain, and buy it (or walk away).",
  sp: {
    eg: [
      ["أهلاً يا باشا، عايز إيه؟", "ahlan ya basha, 3aayiz eh?", "Welcome, sir, what do you need?", ["3aayiz", "3ayza", "batfarrag", "عايز", "عايزه", "بتفرج"], "batfarrag bass, shukran."],
      ["القميص ده بخمسمية جنيه.", "il-2amiiS da bi-khumsumiit gineeh.", "This shirt is 500 pounds.", ["ghaali", "aakhir", "غالي", "اخر"], "da ghaali awi! aakhir kalaam kaam?"],
      ["آخر كلام أربعمية.", "aakhir kalaam rub3umiyya.", "Final price: 400.", ["miteen", "talat", "khalaaS", "hakhdu", "la2", "ميتين", "تلتمية", "خلاص", "هاخده", "لا"], "la2, talatmiyya w hakhdu."],
      ["فيه مقاس أكبر لو عايز.", "fiih ma2aas akbar law 3aayiz.", "There's a bigger size if you want.", ["aywa", "la2", "3aayiz", "ma2aas", "ايوه", "لا", "عايز", "مقاس"], "aywa, 3aayiz ma2aas akbar."],
      ["اتفضل الباقي.", "itfaDDal il-baa2i.", "Here's your change.", ["shukran", "tislam", "شكرا", "تسلم"], "shukran, tislam."]
    ],
    lv: [
      ["أهلين، شو بدك؟", "ahlein, shu biddak?", "Hi, what would you like?", ["biddi", "3am", "itfarraj", "بدي", "عم", "اتفرج"], "3am itfarraj bass, shukran."],
      ["هالقميص بخمسمية ألف.", "hal-2amiiS b-khamsmiit alf.", "This shirt is 500,000.", ["ghaali", "aakhir", "غالي", "اخر"], "haad ktiir ghaali! shu aakhir si3r?"],
      ["آخر سعر أربعمية.", "aakhir si3r arba3miyye.", "Final price: 400.", ["tlatmiyye", "mitein", "khalaS", "baakhdo", "la2", "تلتمية", "ميتين", "خلص", "باخدو", "لا"], "la2, tlatmiyye w baakhdo."],
      ["في قياس أكبر إذا بدك.", "fii 2yaas akbar iza biddak.", "There's a bigger size if you want.", ["ee", "la2", "biddi", "2yaas", "اي", "لا", "بدي", "قياس"], "ee, biddi 2yaas akbar."],
      ["تفضل الباقي.", "tfaDDal il-baa2i.", "Here's your change.", ["shukran", "yislamu", "شكرا", "يسلمو"], "yislamu."]
    ]
  },
  li: {
    eg: ["Bargaining in Khan el-Khalili", [
      ["Seller", "أهلاً يا باشا! اتفضل، بتدور على إيه؟", "ahlan ya basha! itfaDDal, bitdawwar 3ala eh?", "Welcome, sir! Come in, what are you looking for?"],
      ["Sam", "الشنطة دي بكام؟", "ish-shanTa di bikaam?", "How much is this bag?"],
      ["Seller", "عشانك إنت، ستمية جنيه بس.", "3ashaanak inta, sittumiit gineeh bass.", "For you, only 600 pounds."],
      ["Sam", "ستمية؟! ده غالي أوي. آخر كلام كام؟", "sittumiyya?! da ghaali awi. aakhir kalaam kaam?", "600?! That's too expensive. What's your best price?"],
      ["Seller", "خمسمية، ودي خسارة عليا.", "khumsumiyya, w di khasaara 3alayya.", "500, and I'm losing money on it."],
      ["Sam", "تلتمية.", "tultumiyya.", "300."],
      ["Seller", "أربعمية وخلاص.", "rub3umiyya w khalaaS.", "400 and that's that."],
      ["Sam", "ماشي، هاخدها.", "maashi, hakhudha.", "OK, I'll take it."]
    ], [["What is Sam buying?", ["A bag", "Shoes", "A shirt", "A scarf"]], ["What was the first price?", ["600", "500", "400", "300"]], ["What price did they agree?", ["400", "300", "500", "600"]]]],
    lv: ["Bargaining in Souk al-Hamidiyya", [
      ["Seller", "أهلين! تفضل، شو بدك؟", "ahlein! tfaDDal, shu biddak?", "Hi! Come in, what would you like?"],
      ["Sam", "بقديش هالشنتاية؟", "b2addeesh hash-shanTaaye?", "How much is this bag?"],
      ["Seller", "إلك إنت، ستمية ألف بس.", "ilak inte, sittmiit alf bass.", "For you, only 600,000."],
      ["Sam", "ستمية؟! هاد كتير غالي. شو آخر سعر؟", "sittmiyye?! haad ktiir ghaali. shu aakhir si3r?", "600?! That's too expensive. What's your best price?"],
      ["Seller", "خمسمية، والله ما عم اربح فيها.", "khamsmiyye, w-alla ma 3am irba7 fiiha.", "500, and honestly I'm not making anything on it."],
      ["Sam", "تلتمية.", "tlatmiyye.", "300."],
      ["Seller", "أربعمية وخلصنا.", "arba3miyye w khallaSna.", "400 and we're done."],
      ["Sam", "ماشي، باخدها.", "maashi, baakhda.", "OK, I'll take it."]
    ], [["\"ilak inte\" means…", ["for you", "with you", "it's yours", "you pay"]], ["What does the seller claim at 500?", ["He's not making any profit", "It's the last one", "It's new", "It's cheap"]], ["What price did they agree?", ["400", "300", "500", "600"]]]]
  },
  pairs: [["money", "filuus", "maSaari"], ["best price?", "aakhir kalaam kaam?", "shu aakhir si3r?"], ["there is", "fiih", "fii"], ["there isn't", "mafiish", "ma fii"], ["clothes", "huduum", "tyaab"], ["shoes", "gazma", "kundara"], ["100", "miyya", "miyye"], ["done / settled", "khalaaS", "khalaS"], ["I'll take it", "hakhdu", "baakhdo"]],
  sounds: ["filuus vs maSaari: one word gives the dialect away at the till.", "fiih / mafiish (EG) vs fii / ma fii (LV).", "Hundreds: Egyptian vowels u (khumsumiyya, tultumiyya), Levantine a (khamsmiyye, tlatmiyye)."],
  sort: [["فلوس", "filuus", "eg"], ["مصاري", "maSaari", "lv"], ["مفيش", "mafiish", "eg"], ["ما في", "ma fii", "lv"], ["تياب", "tyaab", "lv"], ["هدوم", "huduum", "eg"], ["آخر كلام كام؟", "aakhir kalaam kaam?", "eg"], ["شو آخر سعر؟", "shu aakhir si3r?", "lv"], ["كندرة", "kundara", "lv"], ["جزمة", "gazma", "eg"]],
  sw: [["eg", "معنديش فلوس", "ma3andiish filuus", "I don't have money", ["ma 3andi maSaari", "ما عندي مصاري"]], ["eg", "آخر كلام كام؟", "aakhir kalaam kaam?", "Best price?", ["shu aakhir si3r", "شو اخر سعر"]], ["eg", "مفيش", "mafiish", "There isn't any", ["ma fii", "ما في"]], ["lv", "هاد كتير غالي", "haad ktiir ghaali", "That's too expensive", ["da ghaali awi", "ده غالي اوي"]], ["lv", "خلص، باخدو", "khalaS, baakhdo", "OK, I'll take it", ["khalaaS hakhdu", "خلاص هاخده"]], ["lv", "عم اتفرج بس", "3am itfarraj bass", "I'm just looking", ["batfarrag bass", "بتفرج بس"]]],
  extra: ["Say every price you see today out loud in Arabic, alternating dialects.", "Bargain with your AI partner for three items. Don't accept the first or second price.", "Count from 10 to 100 in tens, then 100 to 1,000 in hundreds, in both dialects."]
});

arDef(11, {
  title: "Directions, taxis and getting around",
  goal: "Ask the way, understand directions, and direct a taxi driver, in Cairo and in the Levant.",
  targets: ["Ask \"how do I get to…?\"", "Give and follow right, left, straight on", "Direct a taxi and tell it where to stop", "Say near, far and \"I'm lost\""],
  v: [
    ["how", "How?", "إزاي؟", "izzaay?", "كيف؟", "kiif?", "You know kiif from kiifak (Day 1). Egyptian izzaay is in izzayyak."],
    ["get-to", "How do I get to …?", "أروح … إزاي؟", "aruu7 … izzaay?", "كيف بروح عـ…؟", "kiif broo7 3a-…?", ""],
    ["straight", "Straight ahead", "على طول", "3ala Tuul", "دغري", "dughri", "Classic marker. Egyptian 3ala Tuul also means \"right away\"."],
    ["right", "Right", "يمين", "yimiin", "يمين", "yamiin", ""],
    ["left", "Left", "شمال", "shimaal", "شمال", "shmaal", ""],
    ["turn-right", "Turn right", "حوّد يمين", "7awwid yimiin", "لف عاليمين", "liff 3al-yamiin", ""],
    ["stop-here", "Stop here, please (to a driver)", "على جنب هنا لو سمحت", "3ala gamb hina law sama7t", "وقف هون لو سمحت", "wa22if hoon law sama7t", "The Cairo taxi phrase: \"to the side here\"."],
    ["far", "Far", "بعيد", "bi3iid", "بعيد", "b3iid", ""],
    ["near", "Near / close", "قريب", "2urayyib", "قريب", "2ariib", ""],
    ["car", "Car", "عربية", "3arabiyya", "سيارة", "sayyaara", "Remember the Day 1 warning: 3arabiyya is \"car\", not \"Arabic\"."],
    ["bus", "Bus", "أوتوبيس", "otobiis", "باص", "baaS", ""],
    ["taxi", "Taxi", "تاكسي", "taksi", "تكسي", "taksi", ""],
    ["street", "Street", "شارع", "shaari3", "شارع", "shaari3", ""],
    ["traffic", "Traffic (jam)", "زحمة", "za7ma", "عجقة", "3aj2a", "Levantines say 3aj2a for a jam; za7me for crowds."],
    ["lost", "I'm lost", "تهت", "tuht", "ضعت", "Di3t", ""],
    ["after-the", "After the …", "بعد الـ…", "ba3d il-…", "بعد الـ…", "ba3d il-…", ""],
    ["take-me", "Take me to … (to a driver)", "وديني …", "waddiini …", "وصلني عـ…", "waSSilni 3a-…", ""],
    ["yalla", "Let's go / come on", "يلا", "yalla", "يلا", "yalla", ""]
  ],
  g: [
    ["Directions are mostly imperatives", "Egyptian: 7awwid (turn), imshi (walk), khud (take). Levantine: liff (turn), imshi (walk), khod (take). To a woman add -i: 7awwidi, liffi.",
      [["Walk straight on, then turn left", "امشي على طول وبعدين حوّد شمال — imshi 3ala Tuul w ba3deen 7awwid shimaal", "امشي دغري وبعدين لف عالشمال — imshi dughri w ba3dein liff 3ash-shmaal"]]],
    ["How do I get there?", "Egyptian: aruu7 il-… izzaay? (question word last). Levantine: kiif broo7 3a-…? (question word first).",
      [["How do I get to the station?", "أروح المحطة إزاي؟ — aruu7 il-ma7aTTa izzaay?", "كيف بروح عالمحطة؟ — kiif broo7 3al-ma7aTTa?"]]],
    ["Taxi phrases", "Get in and say where: waddiini … (EG) / waSSilni 3a-… (LV). Stop: 3ala gamb hina (EG) / wa22if hoon (LV). Price: bikaam / b2addeesh lal-…?",
      [["Take me to Tahrir Square", "وديني التحرير — waddiini it-ta7riir", "وصلني عالساحة — waSSilni 3as-saa7a"]]]
  ],
  b: [
    ["How do I get to the station?", ["aruu7 il-ma7aTTa izzaay", "اروح المحطه ازاي"], ["kiif broo7 3al-ma7aTTa", "كيف بروح عالمحطه"], ["get-to", "how"]],
    ["Straight ahead, then right.", ["3ala Tuul w ba3deen yimiin", "3ala Tuul ba3d kida yimiin", "على طول وبعدين يمين"], ["dughri w ba3dein yamiin", "dughri ba3dein yamiin", "دغري وبعدين يمين"], ["straight", "right"]],
    ["Stop here, please.", ["3ala gamb hina law sama7t", "على جنب هنا لو سمحت"], ["wa22if hoon law sama7t", "وقف هون لو سمحت"], ["stop-here"]],
    ["Is it far?", ["huwwa bi3iid", "bi3iid", "هو بعيد"], ["huwwe b3iid", "b3iid", "هو بعيد"], ["far"]],
    ["I'm lost. Is there a bus?", ["tuht. fiih otobiis", "تهت فيه اوتوبيس"], ["Di3t. fii baaS", "ضعت في باص"], ["lost", "bus", "there-is"]],
    ["There's a lot of traffic today.", ["fiih za7ma awi innahaarda", "innahaarda fiih za7ma awi", "فيه زحمه اوي النهارده"], ["fii 3aj2a ktiir il-yoom", "il-yoom fii 3aj2a ktiir", "في عجقه كتير اليوم"], ["traffic", "there-is"]]
  ],
  scen: "You're in a taxi. The partner is the driver. Tell them where to go, deal with traffic, give directions for the last part, ask the price and tell them where to stop.",
  sp: {
    eg: [
      ["على فين يا باشا؟", "3ala feen ya basha?", "Where to, sir?", ["waddiini", "3aayiz", "3ayza", "وديني", "عايز"], "waddiini it-ta7riir law sama7t."],
      ["الطريق زحمة أوي النهارده.", "iT-Tarii2 za7ma awi innahaarda.", "The road's really jammed today.", ["ma3lesh", "maashi", "yalla", "معلش", "ماشي", "يلا"], "ma3lesh, maashi."],
      ["أحوّد يمين ولا شمال؟", "a7awwid yimiin walla shimaal?", "Do I turn right or left?", ["yimiin", "shimaal", "3ala Tuul", "يمين", "شمال", "طول"], "7awwid yimiin, w ba3deen 3ala Tuul."],
      ["هنا كويس؟", "hina kwayyis?", "Is here OK?", ["gamb", "hina", "aywa", "la2", "جنب", "هنا", "ايوه", "لا"], "aywa, 3ala gamb hina law sama7t."],
      ["خمسين جنيه.", "khamsiin gineeh.", "Fifty pounds.", ["itfaDDal", "shukran", "ghaali", "اتفضل", "شكرا", "غالي"], "itfaDDal. shukran."]
    ],
    lv: [
      ["لوين؟", "la-ween?", "Where to?", ["waSSilni", "biddi", "وصلني", "بدي"], "waSSilni 3as-saa7a law sama7t."],
      ["في عجقة كتير اليوم.", "fii 3aj2a ktiir il-yoom.", "There's a lot of traffic today.", ["ma3lesh", "maashi", "yalla", "معلش", "ماشي", "يلا"], "ma3lesh, maashi."],
      ["بلف يمين ولا شمال؟", "bliff yamiin willa shmaal?", "Do I turn right or left?", ["yamiin", "shmaal", "dughri", "يمين", "شمال", "دغري"], "liff 3al-yamiin, w ba3dein dughri."],
      ["هون منيح؟", "hoon mnii7?", "Is here OK?", ["wa22if", "hoon", "ee", "la2", "وقف", "هون", "اي", "لا"], "ee, wa22if hoon law sama7t."],
      ["خمسين ألف.", "khamsiin alf.", "Fifty thousand.", ["tfaDDal", "shukran", "yislamu", "ghaali", "تفضل", "شكرا", "يسلمو", "غالي"], "tfaDDal. yislamu."]
    ]
  },
  li: {
    eg: ["Asking the way in Downtown Cairo", [
      ["Sam", "لو سمحت، أروح المتحف المصري إزاي؟", "law sama7t, aruu7 il-mat7af il-maSri izzaay?", "Excuse me, how do I get to the Egyptian Museum?"],
      ["Man", "امشي على طول لحد الميدان.", "imshi 3ala Tuul li7add il-midaan.", "Walk straight on as far as the square."],
      ["Man", "بعد كده حوّد شمال. هتلاقيه قدامك.", "ba3d kida 7awwid shimaal. hatlaa2iih 2uddaamak.", "Then turn left. You'll find it in front of you."],
      ["Sam", "هو بعيد؟", "huwwa bi3iid?", "Is it far?"],
      ["Man", "لأ، قريب. خمس دقايق مشي.", "la2, 2urayyib. khamas da2aayi2 mashi.", "No, it's close. Five minutes' walk."],
      ["Sam", "شكراً جزيلاً!", "shukran gaziilan!", "Thanks very much!"]
    ], [["Where is Sam going?", ["The Egyptian Museum", "The station", "A café", "Tahrir Square"]], ["What are the directions?", ["Straight to the square, then left", "Left, then straight", "Right at the square", "Take a taxi"]], ["How far is it?", ["Five minutes' walk", "Far, take a bus", "Fifty minutes", "Right here"]]]],
    lv: ["Asking the way in Beirut", [
      ["Sam", "لو سمحت، كيف بروح عالمتحف الوطني؟", "law sama7t, kiif broo7 3al-mat7af il-waTani?", "Excuse me, how do I get to the National Museum?"],
      ["Man", "امشي دغري لحد الساحة.", "imshi dughri la7add is-saa7a.", "Walk straight on as far as the square."],
      ["Man", "بعدين لف عالشمال. بتلاقيه قدامك.", "ba3dein liff 3ash-shmaal. btlaa2ii 2iddaamak.", "Then turn left. You'll find it in front of you."],
      ["Sam", "بعيد؟", "b3iid?", "Is it far?"],
      ["Man", "لا، قريب. خمس دقايق مشي.", "la2, 2ariib. khams d2aayi2 mashi.", "No, it's close. Five minutes' walk."],
      ["Sam", "يسلمو كتير!", "yislamu ktiir!", "Thanks a lot!"]
    ], [["\"dughri\" means…", ["straight ahead", "turn left", "near", "stop"]], ["What does \"btlaa2ii 2iddaamak\" mean?", ["You'll find it in front of you", "It's behind you", "It's closed", "Ask again"]], ["How far is it?", ["Five minutes' walk", "Far, take a taxi", "Fifteen minutes", "Next door"]]]]
  },
  pairs: [["how?", "izzaay?", "kiif?"], ["straight ahead", "3ala Tuul", "dughri"], ["turn right", "7awwid yimiin", "liff 3al-yamiin"], ["stop here", "3ala gamb hina", "wa22if hoon"], ["car", "3arabiyya", "sayyaara"], ["bus", "otobiis", "baaS"], ["traffic jam", "za7ma", "3aj2a"], ["I'm lost", "tuht", "Di3t"], ["take me to", "waddiini", "waSSilni 3a-"]],
  sounds: ["izzaay vs kiif: the same split you met in izzayyak vs kiifak.", "Levantine 3a- (to) glued onto places: 3al-beet, 3as-saa7a.", "Egyptian 2uddaam, Levantine 2iddaam (in front of): u vs i again."],
  sort: [["على طول", "3ala Tuul", "eg"], ["دغري", "dughri", "lv"], ["عربية", "3arabiyya", "eg"], ["سيارة", "sayyaara", "lv"], ["عجقة", "3aj2a", "lv"], ["وديني", "waddiini", "eg"], ["وصلني", "waSSilni", "lv"], ["إزاي؟", "izzaay?", "eg"], ["تهت", "tuht", "eg"], ["ضعت", "Di3t", "lv"]],
  sw: [["eg", "امشي على طول", "imshi 3ala Tuul", "Walk straight on", ["imshi dughri", "امشي دغري"]], ["eg", "على جنب هنا", "3ala gamb hina", "Stop here", ["wa22if hoon", "وقف هون"]], ["eg", "أروح المحطة إزاي؟", "aruu7 il-ma7aTTa izzaay?", "How do I get to the station?", ["kiif broo7 3al-ma7aTTa", "كيف بروح عالمحطه"]], ["lv", "في عجقة", "fii 3aj2a", "There's traffic", ["fiih za7ma", "فيه زحمه"]], ["lv", "ضعت", "Di3t", "I'm lost", ["tuht", "تهت"]], ["lv", "وصلني عالبيت", "waSSilni 3al-beet", "Take me home", ["waddiini il-beet", "وديني البيت"]]],
  extra: ["On your next walk, narrate every turn out loud: yimiin / yamiin, shimaal / shmaal, 3ala Tuul / dughri.", "Open a map of Cairo, then of Beirut. Give your AI partner directions between two landmarks.", "Role-play a taxi ride where the driver goes the wrong way and you correct him."]
});

arDef(12, {
  title: "The future: Egyptian ha- vs Levantine ra7",
  goal: "Talk about tomorrow, next week and next year: plans, intentions and what you won't do.",
  targets: ["Make the future with ha- (EG) and ra7 (LV)", "Say what you won't do", "Ask \"what will you do…?\"", "Talk about holidays and hopes with inshallah and yaret"],
  v: [
    ["will-go", "I'll go", "هروح", "haruu7", "رح روح", "ra7 roo7", "Egyptian sticks ha- on the verb. Levantine puts ra7 (or 7a) before it."],
    ["will-eat", "I'll eat", "هاكل", "haakul", "رح آكل", "ra7 aakol", ""],
    ["will-travel", "I'll travel", "هسافر", "hasaafir", "رح سافر", "ra7 saafer", ""],
    ["will-call", "I'll call you (a man)", "هكلمك", "hakallimak", "رح اتصل فيك", "ra7 ittiSil fiik", ""],
    ["will-see", "I'll see you", "هشوفك", "hashuufak", "رح شوفك", "ra7 shuufak", ""],
    ["wont-go", "I won't go", "مش هروح", "mish haruu7", "ما رح روح", "ma ra7 roo7", "Egyptian future negates with mish, not ma…sh."],
    ["what-will", "What will you do tomorrow? (to a man)", "هتعمل إيه بكرة؟", "hati3mil eh bukra?", "شو رح تعمل بكرا؟", "shu ra7 ta3mel bukra?", ""],
    ["next-year", "Next year", "السنة الجاية", "is-sana ig-gayya", "السنة الجاية", "is-sene ij-jaaye", ""],
    ["in-a-bit", "In a bit / shortly", "كمان شوية", "kamaan shwayya", "بعد شوي", "ba3d shway", ""],
    ["inshallah", "God willing (hopefully)", "إن شاء الله", "in shaa2 allaah", "إن شاء الله", "in shaa2 alla", "Said about any future plan, in both dialects."],
    ["holiday", "Holiday / time off", "أجازة", "agaaza", "عطلة", "3uTle", ""],
    ["hope", "I wish / if only", "ياريت", "yaret", "يا ريت", "yaret", ""],
    ["plan", "A plan", "خطة", "khuTTa", "خطة", "khuTTa", ""],
    ["will-be", "It will be …", "هيكون …", "hayikuun …", "رح يكون …", "ra7 ykuun …", ""],
    ["come", "I'll come", "هاجي", "haagi", "رح إجي", "ra7 iiji", "The verb \"come\" is irregular in both: aagi / iiji."],
    ["visit", "I'll visit", "هزور", "hazuur", "رح زور", "ra7 zuur", ""]
  ],
  g: [
    ["The future", "Egyptian: ha- + the a-verb: haruu7, hasaafir, ha-ti3mil (you'll do). Levantine: ra7 + the bare verb: ra7 roo7, ra7 saafer, ra7 ta3mel. Many Levantines shorten ra7 to 7a: 7a-roo7.",
      [["I'll travel next year", "هسافر السنة الجاية — hasaafir is-sana ig-gayya", "رح سافر السنة الجاية — ra7 saafer is-sene ij-jaaye"]]],
    ["Won't", "Egyptian: mish + future (mish haruu7). Levantine: ma + ra7 (ma ra7 roo7).",
      [["I won't come tomorrow", "مش هاجي بكرة — mish haagi bukra", "ما رح إجي بكرا — ma ra7 iiji bukra"]]],
    ["Plans with inshallah", "Any plan gets in shaa2 allaah. yaret = \"I wish\": yaret asaafir maSr (EG) / yaret saafer 3a-maSr (LV).",
      [["God willing, I'll visit Egypt", "إن شاء الله هزور مصر — in shaa2 allaah hazuur maSr", "إن شاء الله رح زور مصر — in shaa2 alla ra7 zuur maSr"]]]
  ],
  b: [
    ["What will you do tomorrow? (to a man)", ["hati3mil eh bukra", "هتعمل ايه بكره"], ["shu ra7 ta3mel bukra", "شو رح تعمل بكرا"], ["what-will", "tomorrow"]],
    ["I'll travel next year, God willing.", ["hasaafir is-sana ig-gayya in shaa2 allaah", "in shaa2 allaah hasaafir is-sana ig-gayya", "هسافر السنه الجايه ان شاء الله"], ["ra7 saafer is-sene ij-jaaye in shaa2 alla", "in shaa2 alla ra7 saafer is-sene ij-jaaye", "7a saafer is-sene ij-jaaye in shaa2 alla", "رح سافر السنه الجايه ان شاء الله"], ["will-travel", "next-year", "inshallah"]],
    ["I won't go to work tomorrow.", ["mish haruu7 ish-shughl bukra", "bukra mish haruu7 ish-shughl", "مش هروح الشغل بكره"], ["ma ra7 roo7 3ash-shighl bukra", "bukra ma ra7 roo7 3ash-shighl", "ما رح روح عالشغل بكرا"], ["wont-go", "work-n"]],
    ["I'll call you in a bit.", ["hakallimak kamaan shwayya", "كمان شويه هكلمك"], ["ra7 ittiSil fiik ba3d shway", "ba3d shway ra7 ittiSil fiik", "رح اتصل فيك بعد شوي"], ["will-call", "in-a-bit"]],
    ["It will be nice.", ["hayikuun 7ilw", "هيكون حلو"], ["ra7 ykuun 7ilu", "7a ykuun 7ilu", "رح يكون حلو"], ["will-be"]],
    ["I wish I could travel to Egypt.", ["yaret a2dar asaafir maSr", "ياريت اقدر اسافر مصر"], ["yaret fiini saafer 3a-maSr", "يا ريت فيني سافر على مصر"], ["hope"]]
  ],
  scen: "Talk about your plans: tomorrow, the weekend, your next holiday and next year. Ask your partner about theirs and react to them.",
  sp: {
    eg: [
      ["هتعمل إيه بكرة؟", "hati3mil eh bukra?", "What will you do tomorrow?", ["haruu7", "hashtaghal", "hazaakir", "ha", "هروح", "هشتغل", "هذاكر"], "haruu7 ish-shughl w ba3d kida hazaakir."],
      ["هتسافر الأجازة الجاية؟", "hatsaafir il-agaaza ig-gayya?", "Will you travel next holiday?", ["hasaafir", "mish", "aywa", "la2", "in shaa2", "هسافر", "مش", "ايوه", "لا", "ان شاء"], "aywa, in shaa2 allaah hasaafir maSr."],
      ["هتيجي بكرة؟", "hatiigi bukra?", "Will you come tomorrow?", ["haagi", "mish", "aywa", "la2", "هاجي", "مش", "ايوه", "لا"], "aywa, haagi in shaa2 allaah."],
      ["السنة الجاية هتعمل إيه؟", "is-sana ig-gayya hati3mil eh?", "What will you do next year?", ["ha", "hasaafir", "hashtaghal", "هسافر", "هشتغل"], "is-sana ig-gayya hasaafir w hashtaghal."],
      ["هتكلمني إمتى؟", "hatkallimni imta?", "When will you call me?", ["hakallimak", "kamaan", "bukra", "هكلمك", "كمان", "بكره"], "hakallimak kamaan shwayya."]
    ],
    lv: [
      ["شو رح تعمل بكرا؟", "shu ra7 ta3mel bukra?", "What will you do tomorrow?", ["ra7", "7a", "roo7", "رح", "روح"], "ra7 roo7 3ash-shighl w ba3dein ra7 idros."],
      ["رح تسافر بالعطلة الجاية؟", "ra7 tsaafer bil-3uTle ij-jaaye?", "Will you travel next holiday?", ["ra7", "ma", "ee", "la2", "in shaa2", "رح", "ما", "اي", "لا", "ان شاء"], "ee, in shaa2 alla ra7 saafer 3a-maSr."],
      ["رح تيجي بكرا؟", "ra7 tiiji bukra?", "Will you come tomorrow?", ["ra7", "iiji", "ma", "ee", "la2", "رح", "اجي", "ما", "اي", "لا"], "ee, ra7 iiji in shaa2 alla."],
      ["السنة الجاية شو رح تعمل؟", "is-sene ij-jaaye shu ra7 ta3mel?", "What will you do next year?", ["ra7", "7a", "رح"], "is-sene ij-jaaye ra7 saafer w ishtighil."],
      ["إيمتى رح تحكيني؟", "eemta ra7 t7kiini?", "When will you call me?", ["ra7", "ba3d", "bukra", "رح", "بعد", "بكرا"], "ra7 ittiSil fiik ba3d shway."]
    ]
  },
  li: {
    eg: ["Holiday plans with Kariim", [
      ["Kariim", "هتعمل إيه في الأجازة؟", "hati3mil eh fil-agaaza?", "What are you going to do in the holiday?"],
      ["Sam", "إن شاء الله هسافر إسكندرية.", "in shaa2 allaah hasaafir iskindiriyya.", "God willing, I'll go to Alexandria."],
      ["Kariim", "حلو أوي! هتقعد قد إيه؟", "7ilw awi! hati23ud 2add eh?", "Great! How long will you stay?"],
      ["Sam", "أسبوع. وهزور صاحبي هناك.", "usbuu3. w hazuur saa7bi hinaak.", "A week. And I'll visit my friend there."],
      ["Kariim", "وهترجع إمتى؟", "w hatirga3 imta?", "And when will you be back?"],
      ["Sam", "هرجع يوم الحد. هكلمك أول ما أرجع.", "harga3 yoom il-7add. hakallimak awwil ma arga3.", "I'll be back on Sunday. I'll call you as soon as I'm back."]
    ], [["Where is Sam going?", ["Alexandria", "Cairo", "Beirut", "London"]], ["How long will Sam stay?", ["A week", "Two days", "A month", "Until Friday"]], ["What will Sam do when he gets back?", ["Call Kariim", "Go to work", "Visit his family", "Sleep"]]]],
    lv: ["Holiday plans with Raami", [
      ["Raami", "شو رح تعمل بالعطلة؟", "shu ra7 ta3mel bil-3uTle?", "What are you going to do in the holiday?"],
      ["Sam", "إن شاء الله رح سافر عالشام.", "in shaa2 alla ra7 saafer 3ash-shaam.", "God willing, I'll go to Damascus."],
      ["Raami", "حلو كتير! قديش رح تضل؟", "7ilu ktiir! 2addeesh ra7 tDall?", "Lovely! How long will you stay?"],
      ["Sam", "جمعة. ورح زور رفيقي هونيك.", "jim3a. w ra7 zuur rfii2i hooniik.", "A week. And I'll visit my friend there."],
      ["Raami", "وإيمتى رح ترجع؟", "w eemta ra7 tirja3?", "And when will you be back?"],
      ["Sam", "رح ارجع يوم الأحد. رح اتصل فيك أول ما ارجع.", "ra7 irja3 yoom il-a7ad. ra7 ittiSil fiik awwal ma irja3.", "I'll be back on Sunday. I'll call you as soon as I'm back."]
    ], [["\"ish-shaam\" means…", ["Damascus (and greater Syria)", "the beach", "the south", "the airport"]], ["\"2addeesh ra7 tDall?\" means…", ["How long will you stay?", "How much will it cost?", "When will you leave?", "Who will you see?"]], ["How long is the trip?", ["A week (jim3a)", "Friday only", "A month", "Two days"]]]]
  },
  pairs: [["I'll go", "haruu7", "ra7 roo7"], ["I won't go", "mish haruu7", "ma ra7 roo7"], ["What will you do?", "hati3mil eh?", "shu ra7 ta3mel?"], ["in a bit", "kamaan shwayya", "ba3d shway"], ["holiday", "agaaza", "3uTle"], ["I'll call you", "hakallimak", "ra7 ittiSil fiik"], ["I'll come", "haagi", "ra7 iiji"], ["there", "hinaak", "hooniik"]],
  sounds: ["Egyptian ha- is glued to the verb; Levantine ra7 / 7a is a separate word.", "Egyptian future negation uses mish; Levantine uses ma ra7.", "\"Stay\": Egyptian 2a3ad (sit/stay), Levantine Dall."],
  sort: [["هروح", "haruu7", "eg"], ["رح روح", "ra7 roo7", "lv"], ["مش هاجي", "mish haagi", "eg"], ["ما رح إجي", "ma ra7 iiji", "lv"], ["أجازة", "agaaza", "eg"], ["عطلة", "3uTle", "lv"], ["كمان شوية", "kamaan shwayya", "eg"], ["بعد شوي", "ba3d shway", "lv"], ["هونيك", "hooniik", "lv"], ["هتعمل إيه؟", "hati3mil eh?", "eg"]],
  sw: [["eg", "هسافر بكرة", "hasaafir bukra", "I'll travel tomorrow", ["ra7 saafer bukra", "7a saafer bukra", "رح سافر بكرا"]], ["eg", "مش هروح", "mish haruu7", "I won't go", ["ma ra7 roo7", "ما رح روح"]], ["eg", "هتعمل إيه بكرة؟", "hati3mil eh bukra?", "What will you do tomorrow?", ["shu ra7 ta3mel bukra", "شو رح تعمل بكرا"]], ["lv", "رح اتصل فيك", "ra7 ittiSil fiik", "I'll call you", ["hakallimak", "هكلمك"]], ["lv", "بالعطلة", "bil-3uTle", "In the holiday", ["fil-agaaza", "في الاجازه"]], ["lv", "رح إجي بعد شوي", "ra7 iiji ba3d shway", "I'll come in a bit", ["haagi kamaan shwayya", "هاجي كمان شويه"]]],
  extra: ["Say out loud 10 things you'll do this week, 5 in each dialect.", "Plan a dream trip to Egypt and the Levant with your AI partner, day by day.", "Record a voice note: \"Next year, God willing, I'll…\" for one minute without stopping."]
});

arDef(13, {
  title: "Feelings and how you are today",
  goal: "Say how you feel, ask what's wrong, and respond kindly, in both dialects.",
  targets: ["Name 8 feelings in both dialects", "Ask \"what's wrong?\" and answer", "Comfort someone: never mind, don't worry, get well soon", "Explain why you feel something"],
  v: [
    ["happy", "Happy / pleased", "مبسوط", "mabsuuT", "مبسوط", "mabsuuT", "For a woman: mabsuuTa.", ["مبسوطة", "mabsuuTa", "مبسوطة", "mabsuuTa"]],
    ["upset", "Upset / sad", "زعلان", "za3laan", "زعلان", "za3laan", "For a woman: za3laana / za3laane.", ["زعلانة", "za3laana", "زعلانة", "za3laane"]],
    ["angry", "Angry / wound up", "متعصب", "mit3aSSab", "معصب", "m3aSSab", "", ["متعصبة", "mit3aSSaba", "معصبة", "m3aSSabe"]],
    ["bored", "Bored", "زهقان", "zah2aan", "ضجران", "Dajraan", "", ["زهقانة", "zah2aana", "ضجرانة", "Dajraane"]],
    ["worried", "Worried / anxious", "قلقان", "2al2aan", "قلقان", "2al2aan", "", ["قلقانة", "2al2aana", "قلقانة", "2al2aane"]],
    ["sick", "Ill", "عيان", "3ayyaan", "مريض", "mariiD", "", ["عيانة", "3ayyaana", "مريضة", "mariiDa"]],
    ["scared", "Scared", "خايف", "khaayif", "خايف", "khaayif", "", ["خايفة", "khayfa", "خايفة", "khaayfe"]],
    ["excited", "Excited", "متحمس", "mit7ammis", "متحمس", "mit7ammis", "", ["متحمسة", "mit7ammisa", "متحمسة", "mit7ammse"]],
    ["whats-wrong", "What's wrong? (to a man)", "مالك؟", "maalak?", "شو بك؟", "shu bak?", "To a woman: maalik? / shu bik?"],
    ["nothing", "Nothing (nothing's wrong)", "مفيش حاجة", "mafiish 7aaga", "ولا شي", "wala shi", ""],
    ["dont-worry", "Don't worry (to a man)", "ما تقلقش", "mati2la2sh", "لا تقلق", "la ti2la2", "Commands are negated the same way as statements: ma…sh vs la."],
    ["never-mind", "Never mind / sorry about that", "معلش", "ma3lesh", "معليش", "ma3leesh", "Hugely useful: sorry, never mind, it's OK."],
    ["get-well", "Get well soon (to a man)", "ألف سلامة", "alf salaama", "سلامتك", "salaamtak", "Both are understood everywhere. Reply: allaah yisallimak / alla ysalmak."],
    ["i-feel", "I feel (that)…", "حاسس إني …", "7aasis inni …", "حاسس حالي …", "7aases 7aali …", "Levantine 7aali = myself: 7aases 7aali ta3baan = I feel tired.", ["حاسة إني …", "7assa inni …", "حاسة حالي …", "7aasse 7aali …"]],
    ["mood", "I'm in a good mood", "مزاجي حلو", "mazaagi 7ilw", "مزاجي منيح", "mazaaji mnii7", ""],
    ["really-q", "Seriously? What happened?", "بجد؟ حصل إيه؟", "bi-gad? 7aSal eh?", "عن جد؟ شو صار؟", "3an jad? shu Saar?", "\"Happened\": Egyptian 7aSal, Levantine Saar."]
  ],
  g: [
    ["Feelings are adjectives", "No verb \"to be\" (Day 1): ana mabsuuT. They change for a woman (-a in Egypt, -a / -e in the Levant) and the plural adds -iin: mabsuuTiin.",
      [["I'm a bit tired today", "أنا تعبان شوية النهارده — ana ta3baan shwayya innahaarda", "أنا تعبان شوي اليوم — ana ta3baan shway il-yoom"]]],
    ["What's wrong? What happened?", "Egyptian: maalak? (what's with you?) and 7aSal eh? (what happened?). Levantine: shu bak? and shu Saar?",
      [["What happened?", "حصل إيه؟ — 7aSal eh?", "شو صار؟ — shu Saar?"]]],
    ["Don't…!", "Negative commands: Egyptian ma-…-sh (mati2la2sh, matza3alsh = don't be upset). Levantine la + verb (la ti2la2, la tiz3al).",
      [["Don't be upset", "ما تزعلش — matiz3alsh", "لا تزعل — la tiz3al"]]]
  ],
  b: [
    ["What's wrong? (to a man)", ["maalak", "مالك"], ["shu bak", "شو بك"], ["whats-wrong"]],
    ["Nothing, I'm just tired.", ["mafiish 7aaga, ana ta3baan bass", "mafiish 7aaga ta3baan bass", "مفيش حاجه انا تعبان بس", "mafiish 7aaga, ana ta3baana bass"], ["wala shi, ana ta3baan bass", "wala shi ta3baan bass", "ولا شي انا تعبان بس", "wala shi, ana ta3baane bass"], ["nothing", "tired"]],
    ["Don't worry, never mind.", ["mati2la2sh, ma3lesh", "ما تقلقش معلش"], ["la ti2la2, ma3leesh", "لا تقلق معليش"], ["dont-worry", "never-mind"]],
    ["I'm happy because I'm going to travel.", ["ana mabsuuT 3ashaan hasaafir", "ana mabsuuTa 3ashaan hasaafir", "انا مبسوط عشان هسافر"], ["ana mabsuuT la2anno ra7 saafer", "ana mabsuuTa la2anno ra7 saafer", "انا مبسوط لانو رح سافر"], ["happy", "because", "will-travel"]],
    ["Seriously? What happened?", ["bi-gad? 7aSal eh", "بجد حصل ايه"], ["3an jad? shu Saar", "عن جد شو صار"], ["really-q"]],
    ["I'm bored today.", ["ana zah2aan innahaarda", "ana zah2aana innahaarda", "انا زهقان النهارده"], ["ana Dajraan il-yoom", "ana Dajraane il-yoom", "انا ضجران اليوم"], ["bored", "today"]]
  ],
  scen: "Your friend can tell something's up with you. Tell them how you feel and why (real or invented). Then ask about them, react with sympathy or excitement, and cheer them up.",
  sp: {
    eg: [
      ["مالك؟ شكلك تعبان.", "maalak? shaklak ta3baan.", "What's up? You look tired.", ["ta3baan", "ta3baana", "mafiish", "aywa", "تعبان", "تعبانه", "مفيش", "ايوه"], "aywa, ana ta3baan shwayya. nimt mit2akhkhar."],
      ["مزاجك حلو النهارده؟", "mazaagak 7ilw innahaarda?", "Are you in a good mood today?", ["7ilw", "mabsuuT", "mabsuuTa", "aywa", "la2", "zah2aan", "حلو", "مبسوط", "ايوه", "لا", "زهقان"], "aywa, mazaagi 7ilw, il-7amdu lillaah."],
      ["أنا قلقان عشان الامتحان بكرة.", "ana 2al2aan 3ashaan il-imti7aan bukra.", "I'm worried because of the exam tomorrow.", ["mati2la2sh", "ma3lesh", "in shaa2", "ما تقلقش", "معلش", "ان شاء"], "mati2la2sh, in shaa2 allaah hatingi7."],
      ["أخويا عيان.", "akhuuya 3ayyaan.", "My brother's ill.", ["salaama", "سلامه", "ma3lesh", "معلش"], "alf salaama 3aleeh."],
      ["إيه اللي بيخليك مبسوط؟", "eh illi biykhalliik mabsuuT?", "What makes you happy?", ["ba7ibb", "lamma", "3ashaan", "بحب", "لما", "عشان"], "ba7ibb asaafir w ashuuf S7aabi."]
    ],
    lv: [
      ["شو بك؟ شكلك تعبان.", "shu bak? shaklak ta3baan.", "What's up? You look tired.", ["ta3baan", "ta3baane", "wala", "ee", "تعبان", "تعبانه", "ولا", "اي"], "ee, ana ta3baan shway. nimt m2akhkhar."],
      ["مزاجك منيح اليوم؟", "mazaajak mnii7 il-yoom?", "Are you in a good mood today?", ["mnii7", "mabsuuT", "mabsuuTa", "ee", "la2", "Dajraan", "منيح", "مبسوط", "اي", "لا", "ضجران"], "ee, mazaaji mnii7, il-7amdilla."],
      ["أنا قلقان من الامتحان بكرا.", "ana 2al2aan min il-imti7aan bukra.", "I'm worried about the exam tomorrow.", ["la ti2la2", "ma3leesh", "in shaa2", "لا تقلق", "معليش", "ان شاء"], "la ti2la2, in shaa2 alla ra7 tinja7."],
      ["خيي مريض.", "khayyi mariiD.", "My brother's ill.", ["salaamto", "salaame", "سلامته", "ma3leesh", "معليش"], "salaamto, alla ysalmo."],
      ["شو بيخليك مبسوط؟", "shu biykhalliik mabsuuT?", "What makes you happy?", ["b7ibb", "lamma", "la2anno", "بحب", "لما", "لانو"], "b7ibb saafer w shuuf rif2aati."]
    ]
  },
  li: {
    eg: ["Kariim isn't himself", [
      ["Sam", "مالك يا كريم؟ شكلك زعلان.", "maalak ya Kariim? shaklak za3laan.", "What's wrong, Kariim? You look upset."],
      ["Kariim", "مفيش حاجة... بس أنا قلقان شوية.", "mafiish 7aaga... bass ana 2al2aan shwayya.", "Nothing... I'm just a bit worried."],
      ["Sam", "ليه؟ حصل إيه؟", "leeh? 7aSal eh?", "Why? What happened?"],
      ["Kariim", "أبويا عيان، وأنا بعيد عنه.", "abuuya 3ayyaan, w ana bi3iid 3annu.", "My dad's ill, and I'm far away from him."],
      ["Sam", "ألف سلامة عليه. ما تقلقش، إن شاء الله هيبقى كويس.", "alf salaama 3aleeh. mati2la2sh, in shaa2 allaah hayib2a kwayyis.", "I hope he gets well soon. Don't worry, he'll be fine, God willing."],
      ["Kariim", "الله يسلمك يا سام.", "allaah yisallimak ya Sam.", "Thank you, Sam."]
    ], [["How does Kariim feel?", ["Worried", "Bored", "Angry", "Excited"]], ["Why?", ["His father is ill and far away", "He lost his job", "He has an exam", "His team lost"]], ["What does \"alf salaama 3aleeh\" express?", ["Get well soon (for him)", "Goodbye", "Congratulations", "Don't be angry"]]]],
    lv: ["Raami isn't himself", [
      ["Sam", "شو بك يا رامي؟ شكلك زعلان.", "shu bak ya Raami? shaklak za3laan.", "What's wrong, Raami? You look upset."],
      ["Raami", "ولا شي... بس أنا قلقان شوي.", "wala shi... bass ana 2al2aan shway.", "Nothing... I'm just a bit worried."],
      ["Sam", "ليش؟ شو صار؟", "leesh? shu Saar?", "Why? What happened?"],
      ["Raami", "بيي مريض، وأنا بعيد عنه.", "bayyi mariiD, w ana b3iid 3anno.", "My dad's ill, and I'm far away from him."],
      ["Sam", "سلامته. لا تقلق، إن شاء الله رح يصير منيح.", "salaamto. la ti2la2, in shaa2 alla ra7 ySiir mnii7.", "I hope he's OK soon. Don't worry, he'll be fine, God willing."],
      ["Raami", "الله يسلمك يا سام.", "alla ysalmak ya Sam.", "Thank you, Sam."]
    ], [["\"shu Saar?\" means…", ["What happened?", "What's wrong with you?", "What time is it?", "What do you want?"]], ["\"salaamto\" is said when…", ["someone is ill", "someone travels", "someone gets married", "someone eats"]], ["\"ra7 ySiir mnii7\" means…", ["He'll get better", "He was fine", "He's getting worse", "He'll come"]]]]
  },
  pairs: [["What's wrong?", "maalak?", "shu bak?"], ["nothing", "mafiish 7aaga", "wala shi"], ["What happened?", "7aSal eh?", "shu Saar?"], ["don't worry", "mati2la2sh", "la ti2la2"], ["angry", "mit3aSSab", "m3aSSab"], ["bored", "zah2aan", "Dajraan"], ["ill", "3ayyaan", "mariiD"], ["I feel…", "7aasis inni…", "7aases 7aali…"], ["get well soon", "alf salaama", "salaamtak"]],
  sounds: ["Negative commands: Egyptian ma-…-sh, Levantine la + verb.", "\"Happen / become\": Egyptian 7aSal / bi2a, Levantine Saar.", "Levantine 7aali (myself) where Egyptian uses inni (that I)."],
  sort: [["مالك؟", "maalak?", "eg"], ["شو بك؟", "shu bak?", "lv"], ["ولا شي", "wala shi", "lv"], ["مفيش حاجة", "mafiish 7aaga", "eg"], ["شو صار؟", "shu Saar?", "lv"], ["حصل إيه؟", "7aSal eh?", "eg"], ["ضجران", "Dajraan", "lv"], ["زهقان", "zah2aan", "eg"], ["لا تقلق", "la ti2la2", "lv"], ["ما تقلقش", "mati2la2sh", "eg"]],
  sw: [["eg", "مالك؟", "maalak?", "What's wrong?", ["shu bak", "شو بك"]], ["eg", "حصل إيه؟", "7aSal eh?", "What happened?", ["shu Saar", "شو صار"]], ["eg", "ما تقلقش", "mati2la2sh", "Don't worry", ["la ti2la2", "لا تقلق"]], ["lv", "ولا شي", "wala shi", "Nothing", ["mafiish 7aaga", "مفيش حاجه"]], ["lv", "أنا ضجران", "ana Dajraan", "I'm bored", ["ana zah2aan", "انا زهقان"]], ["lv", "معصب", "m3aSSab", "Angry", ["mit3aSSab", "متعصب"]]],
  extra: ["Three times today, stop and say out loud how you feel and why, in one dialect.", "Ask your AI partner to tell you about a bad day; comfort them with everything you learned today.", "Tomorrow is the Week 2 exam. Review your mistake log tonight."]
});

arDef(15, {
  title: "Work and study",
  goal: "Say what you do, where you work or study, how long for, and how you feel about it.",
  targets: ["Ask and answer \"what do you do?\"", "Say how long you've been doing something (ba2aali / Sarli)", "Talk about your workday: meetings, finishing time, days off", "Say what's hard and what's easy for you"],
  v: [
    ["job-q", "What do you do? (for work, to a man)", "بتشتغل إيه؟", "bitishtaghal eh?", "شو بتشتغل؟", "shu btishtighel?", "To a woman: bitishtaghali eh? / shu btishtighli?"],
    ["i-work-as", "I work (as / in)…", "باشتغل …", "bashtaghal …", "بشتغل …", "bishtighel …", "No word for \"as\": bashtaghal mudarris = I work as a teacher."],
    ["office", "Office", "مكتب", "maktab", "مكتب", "maktab", ""],
    ["company", "Company", "شركة", "sharika", "شركة", "sharike", ""],
    ["manager", "Manager / boss", "مدير", "mudiir", "مدير", "mudiir", "Egyptians also say ir-rayyis (the boss)."],
    ["colleague", "My colleague", "زميلي", "zimiili", "زميلي", "zamiili", ""],
    ["student", "Student", "طالب", "Taalib", "طالب", "Taaleb", "", ["طالبة", "Taaliba", "طالبة", "Taalbe"]],
    ["university", "University", "الجامعة", "ig-gam3a", "الجامعة", "ij-jaam3a", "Egyptian g, Levantine j again."],
    ["school", "School", "مدرسة", "madrasa", "مدرسة", "madrase", ""],
    ["teacher", "Teacher", "مدرس", "mudarris", "معلم", "m3allem", "Both say ustaaz / asteez to address a teacher."],
    ["exam", "Exam", "امتحان", "imti7aan", "امتحان", "imti7aan", ""],
    ["meeting", "Meeting", "اجتماع", "igtimaa3", "اجتماع", "ijtimaa3", ""],
    ["salary", "Salary", "مرتب", "murattab", "معاش", "ma3aash", "In Egypt ma3aash means a pension, so don't mix them!"],
    ["finish", "I finish", "بخلص", "bakhallaS", "بخلص", "bkhalleS", ""],
    ["learn", "I'm learning…", "باتعلم …", "bat3allim …", "بتعلم …", "bit3allam …", ""],
    ["my-job", "My job / my work", "شغلي", "shughli", "شغلي", "shighli", "Egyptian u, Levantine i."],
    ["hard", "Hard / difficult", "صعب", "Sa3b", "صعب", "Sa3b", ""],
    ["easy", "Easy", "سهل", "sahl", "سهل", "sahl", ""],
    ["day-off", "Day off / holiday", "أجازة", "agaaza", "عطلة", "3uTle", ""],
    ["for-years", "I've been… for two years", "بقالي سنتين", "ba2aali sanateen", "صرلي سنتين", "Sarli santeen", "The big one: Egyptian ba2aali, Levantine Sarli. Then the verb: ba2aali sanateen bashtaghal hina."]
  ],
  g: [
    ["No \"as\", no \"a\"", "You just put the job after the verb or after ana: ana mudarris, bashtaghal mudarris. Arabic has no word for \"a\".",
      [["I'm a teacher", "أنا مدرس — ana mudarris", "أنا معلم — ana m3allem"]]],
    ["For how long? ba2aali / Sarli", "\"I've been … for X\" uses ba2aali (Egypt) or Sarli (Levant) + time + present verb. Change the ending for others: ba2aalak / Sarlak (you), ba2aalu / Sarlo (he).",
      [["I've been studying Arabic for a month", "بقالي شهر باتعلم عربي — ba2aali shahr bat3allim 3arabi", "صرلي شهر بتعلم عربي — Sarli shahr bit3allam 3arabi"]]],
    ["My job, your job", "Add -i for my, -ak for your (man), -ik for your (woman): shughli, shughlak / shighli, shighlak.",
      [["How's your job?", "شغلك عامل إيه؟ — shughlak 3aamil eh?", "كيف شغلك؟ — kiif shighlak?"]]]
  ],
  b: [
    ["What do you do? (to a man)", ["bitishtaghal eh", "بتشتغل ايه"], ["shu btishtighel", "شو بتشتغل"], ["job-q"]],
    ["I work in an office.", ["bashtaghal fi maktab", "bashtaghal f maktab", "باشتغل في مكتب", "بشتغل في مكتب"], ["bishtighel b maktab", "bishtighel bi maktab", "bishtighel b-maktab", "بشتغل بمكتب", "بشتغل ب مكتب"], ["i-work-as", "office"]],
    ["I'm a student at the university.", ["ana Taalib fil-gam3a", "ana Taaliba fil-gam3a", "انا طالب في الجامعه", "انا طالبه في الجامعه"], ["ana Taaleb bil-jaam3a", "ana Taalbe bil-jaam3a", "انا طالب بالجامعه", "انا طالبه بالجامعه"], ["student", "university"]],
    ["I've been working here for two years.", ["ba2aali sanateen bashtaghal hina", "بقالي سنتين باشتغل هنا", "بقالي سنتين بشتغل هنا"], ["Sarli santeen bishtighel hon", "صرلي سنتين بشتغل هون"], ["for-years", "i-work-as", "here"]],
    ["I finish work at five.", ["bakhallaS shughl is-saa3a khamsa", "bakhallaS ish-shughl is-saa3a khamsa", "بخلص شغل الساعه خمسه", "بخلص الشغل الساعه خمسه"], ["bkhalleS shighl is-se3a khamse", "bkhalleS ish-shighl is-se3a khamse", "بخلص شغل الساعه خمسه", "بخلص الشغل الساعه خمسه"], ["finish", "work-n"]],
    ["I have a meeting tomorrow.", ["3andi igtimaa3 bukra", "عندي اجتماع بكره", "عندي اجتماع بكرة"], ["3andi ijtimaa3 bukra", "عندي اجتماع بكرا"], ["meeting", "tomorrow"]],
    ["My job is hard but I like it.", ["shughli Sa3b bass ba7ibbu", "شغلي صعب بس بحبه"], ["shighli Sa3b bass b7ibbo", "شغلي صعب بس بحبو", "شغلي صعب بس بحبه"], ["my-job", "hard", "like"]]
  ],
  scen: "You've just met someone at a friend's place. They ask what you do. Explain your work or studies, how long you've been doing it, what a normal day looks like and what's hard about it. Ask about their job too.",
  sp: {
    eg: [
      ["بتشتغل إيه؟", "bitishtaghal eh?", "What do you do?", ["bashtaghal", "ana", "Taalib", "Taaliba", "باشتغل", "بشتغل", "انا", "طالب"], "ana bashtaghal fi sharika f landan."],
      ["بقالك قد إيه في الشغل ده؟", "ba2aalak 2add eh fish-shughl da?", "How long have you been in this job?", ["ba2aali", "بقالي", "sana", "sanateen", "shahr", "سنه", "سنتين", "شهر"], "ba2aali talat siniin."],
      ["بتحب شغلك؟", "bit7ibb shughlak?", "Do you like your job?", ["ba7ibbu", "aywa", "la2", "Sa3b", "بحبه", "ايوه", "لا", "صعب"], "aywa ba7ibbu, bass Sa3b shwayya."],
      ["بتخلص الساعة كام؟", "bitkhallaS is-saa3a kaam?", "What time do you finish?", ["bakhallaS", "is-saa3a", "بخلص", "الساعه"], "bakhallaS is-saa3a sitta."],
      ["عندك أجازة إمتى؟", "3andak agaaza imta?", "When's your day off?", ["agaaza", "يوم", "yoom", "il-gum3a", "أجازة", "اجازه", "الجمعه"], "3andi agaaza yoom il-gum3a w is-sabt."]
    ],
    lv: [
      ["شو بتشتغل؟", "shu btishtighel?", "What do you do?", ["bishtighel", "ana", "Taaleb", "Taalbe", "بشتغل", "انا", "طالب"], "ana bishtighel b sharike b landan."],
      ["قديش صرلك بهالشغل؟", "addeesh Sarlak b hash-shighl?", "How long have you been in this job?", ["Sarli", "صرلي", "sene", "santeen", "shahr", "سنه", "سنتين", "شهر"], "Sarli tlett sniin."],
      ["بتحب شغلك؟", "bt7ibb shighlak?", "Do you like your job?", ["b7ibbo", "ee", "la2", "Sa3b", "بحبو", "بحبه", "اي", "لا", "صعب"], "ee b7ibbo, bass Sa3b shway."],
      ["أيمتى بتخلص؟", "aymta btkhalleS?", "When do you finish?", ["bkhalleS", "is-se3a", "بخلص", "الساعه"], "bkhalleS is-se3a sitte."],
      ["أيمتى عطلتك؟", "aymta 3uTltak?", "When's your day off?", ["3uTle", "3uTlti", "yoom", "ij-jum3a", "عطله", "عطلتي", "يوم", "الجمعه"], "3uTlti yoom ij-jum3a w is-sabt."]
    ]
  },
  li: {
    eg: ["Mona's new job", [
      ["Sam", "إزيك يا منى؟ إيه أخبار الشغل الجديد؟", "izzayyik ya Mona? eh akhbaar ish-shughl ig-gidiid?", "How are you, Mona? How's the new job?"],
      ["Mona", "الحمد لله، كويس. بقالي شهر هناك.", "il-7amdu lillaah, kwayyis. ba2aali shahr hinaak.", "Thank God, good. I've been there a month."],
      ["Sam", "بتشتغلي إيه بالظبط؟", "bitishtaghali eh bi-ZZabT?", "What exactly do you do?"],
      ["Mona", "باشتغل في شركة كبيرة، في المكتب من تسعة لخمسة.", "bashtaghal fi sharika kibiira, fil-maktab min tis3a li-khamsa.", "I work at a big company, in the office from nine to five."],
      ["Sam", "والمدير؟ كويس؟", "wil-mudiir? kwayyis?", "And the boss? Is he OK?"],
      ["Mona", "طيب، بس الاجتماعات كتير أوي!", "Tayyib, bass il-igtimaa3aat kitiir awi!", "He's nice, but there are SO many meetings!"]
    ], [["How long has Mona been at the job?", ["A month", "A year", "A week", "Two years"]], ["What are her hours?", ["Nine to five", "Eight to four", "Ten to six", "Nine to three"]], ["What does she complain about?", ["Too many meetings", "The boss", "The salary", "The office"]]]],
    lv: ["Lina's new job", [
      ["Sam", "كيفك يا لينا؟ شو أخبار الشغل الجديد؟", "kiifik ya Lina? shu akhbaar ish-shighl ij-jdiid?", "How are you, Lina? How's the new job?"],
      ["Lina", "الحمد لله، منيح. صرلي شهر هونيك.", "il-7amdilla, mnii7. Sarli shahr honiik.", "Thank God, good. I've been there a month."],
      ["Sam", "شو بتشتغلي بالزبط؟", "shu btishtighli bizZabT?", "What exactly do you do?"],
      ["Lina", "بشتغل بشركة كبيرة، بالمكتب من تسعة لخمسة.", "bishtighel b sharike kbiire, bil-maktab min tis3a la-khamse.", "I work at a big company, in the office from nine to five."],
      ["Sam", "والمدير؟ منيح؟", "wil-mudiir? mnii7?", "And the boss? Is he OK?"],
      ["Lina", "منيح، بس في اجتماعات كتير كتير!", "mnii7, bass fi ijtimaa3aat ktiir ktiir!", "He's fine, but there are so so many meetings!"]
    ], [["How long has Lina been at the job?", ["A month", "A year", "A week", "Two years"]], ["\"Sarli shahr\" means…", ["I've been (here) a month", "I'll start in a month", "Once a month", "Last month"]], ["What does she complain about?", ["Too many meetings", "The boss", "The salary", "The office"]]]]
  },
  pairs: [["What do you do?", "bitishtaghal eh?", "shu btishtighel?"], ["for two years", "ba2aali sanateen", "Sarli santeen"], ["my job", "shughli", "shighli"], ["university", "ig-gam3a", "ij-jaam3a"], ["teacher", "mudarris", "m3allem"], ["salary", "murattab", "ma3aash"], ["day off", "agaaza", "3uTle"], ["When?", "imta?", "aymta?"]],
  sounds: ["ba2aali (Egypt) vs Sarli (Levant) for \"I've been… for\".", "shughl vs shighl: Egyptian keeps u where Levantine has i.", "ma3aash: salary in the Levant, pension in Egypt."],
  sort: [["بقالي سنتين", "ba2aali sanateen", "eg"], ["صرلي سنتين", "Sarli santeen", "lv"], ["شو بتشتغل؟", "shu btishtighel?", "lv"], ["بتشتغل إيه؟", "bitishtaghal eh?", "eg"], ["عطلة", "3uTle", "lv"], ["أجازة", "agaaza", "eg"], ["مرتب", "murattab", "eg"], ["معاش", "ma3aash", "lv"], ["الجامعة", "ig-gam3a", "eg"], ["الجامعة", "ij-jaam3a", "lv"]],
  sw: [["eg", "بقالي سنة", "ba2aali sana", "I've been (here) a year", ["Sarli sene", "صرلي سنه"]], ["eg", "بتشتغل إيه؟", "bitishtaghal eh?", "What do you do?", ["shu btishtighel", "شو بتشتغل"]], ["lv", "عطلة", "3uTle", "Day off", ["agaaza", "اجازه"]], ["lv", "شغلي", "shighli", "My job", ["shughli"]], ["eg", "مرتب", "murattab", "Salary", ["ma3aash", "معاش"]], ["lv", "صرلي شهر", "Sarli shahr", "I've been… a month", ["ba2aali shahr", "بقالي شهر"]]],
  extra: ["Describe your real job or studies out loud for two minutes in Egyptian, then again in Levantine.", "Say three \"for how long\" sentences about your life with ba2aali, then with Sarli.", "Ask your AI partner about their job and keep asking follow-up questions."]
});

arDef(16, {
  title: "Weather and places in the city",
  goal: "Talk about the weather and find your way to places around town.",
  targets: ["Say what the weather's like in both dialects", "Name 10 places in a city", "Ask where the nearest place is", "Describe your city: crowded, beautiful, by the sea"],
  v: [
    ["weather-q", "How's the weather today?", "الجو عامل إيه النهارده؟", "ig-gaww 3aamil eh innahaarda?", "كيف الطقس اليوم؟", "kiif iT-Ta2s il-yoom?", "Levantines also say ij-jaww."],
    ["hot", "It's hot", "الدنيا حر", "id-dunya 7arr", "الدنيا شوب", "id-dinye shoob", "Literally \"the world is hot\". Levantine shoob = heat."],
    ["cold-w", "It's cold", "الدنيا برد", "id-dunya bard", "الدنيا برد", "id-dinye bard", ""],
    ["rain", "Rain", "مطر", "maTar", "شتي", "shiti", "Levantine: 3am tshatti = it's raining."],
    ["sun", "Sun", "شمس", "shams", "شمس", "shams", ""],
    ["summer", "Summer", "الصيف", "iS-Seef", "الصيف", "iS-Seef", ""],
    ["winter", "Winter", "الشتا", "ish-shita", "الشتي", "ish-shiti", "Levantine uses the same word for winter and rain."],
    ["city", "City", "مدينة", "madiina", "مدينة", "madiine", "Both also say il-balad for \"town / the country\"."],
    ["downtown", "Town centre", "وسط البلد", "wisT il-balad", "وسط البلد", "wasaT il-balad", ""],
    ["sea", "Sea", "البحر", "il-ba7r", "البحر", "il-ba7r", ""],
    ["restaurant", "Restaurant", "مطعم", "maT3am", "مطعم", "maT3am", ""],
    ["hospital", "Hospital", "مستشفى", "mustashfa", "مستشفى", "mustashfa", ""],
    ["pharmacy", "Pharmacy", "صيدلية", "Saydaliyya", "صيدلية", "Saydaliyye", ""],
    ["park", "Park", "جنينة", "gineena", "حديقة", "7adii2a", ""],
    ["crowded", "Crowded", "زحمة", "za7ma", "عجقة", "3aj2a", "Levantine 3aj2a = crowds / traffic jam. za7me is also used there."],
    ["nearest", "Where's the nearest…?", "فين أقرب …؟", "feen a2rab …?", "وين أقرب …؟", "ween a2rab …?", ""],
    ["opposite", "Opposite", "قصاد", "2uSaad", "قبال", "2baal", ""],
    ["behind", "Behind", "ورا", "wara", "ورا", "wara", ""],
    ["beautiful", "It's beautiful (a city, a place)", "حلوة أوي", "7ilwa awi", "كتير حلوة", "ktiir 7ilwe", "Egyptian puts awi after, Levantine ktiir before."]
  ],
  g: [
    ["The weather: id-dunya", "To say it's hot or cold, Arabs say \"the world\" is hot: id-dunya 7arr / id-dinye shoob. For rain: Egyptian bitmaTTar, Levantine 3am tshatti.",
      [["It's raining today", "بتمطر النهارده — bitmaTTar innahaarda", "عم تشتي اليوم — 3am tshatti il-yoom"]]],
    ["Nearest, biggest: the a- pattern", "Superlatives put a- in front of the root: 2uryyib → a2rab (nearest), kibiir → akbar (biggest), 7ilw → a7la (nicest).",
      [["The nicest city", "أحلى مدينة — a7la madiina", "أحلى مدينة — a7la madiine"]]],
    ["Where things are", "Place words come straight before the noun: wara il-bank (behind the bank), 2uSaad / 2baal il-maT3am (opposite the restaurant), gamb / 7add (next to, Day 8).",
      [["The pharmacy is opposite the hospital", "الصيدلية قصاد المستشفى — iS-Saydaliyya 2uSaad il-mustashfa", "الصيدلية قبال المستشفى — iS-Saydaliyye 2baal il-mustashfa"]]]
  ],
  b: [
    ["How's the weather today?", ["ig-gaww 3aamil eh innahaarda", "الجو عامل ايه النهارده"], ["kiif iT-Ta2s il-yoom", "kiif ij-jaww il-yoom", "كيف الطقس اليوم", "كيف الجو اليوم"], ["weather-q"]],
    ["It's really hot today.", ["id-dunya 7arr awi innahaarda", "id-dunya 7arr awi", "الدنيا حر اوي النهارده"], ["id-dinye shoob ktiir il-yoom", "id-dinye ktiir shoob", "الدنيا شوب كتير اليوم"], ["hot"]],
    ["Where's the nearest pharmacy?", ["feen a2rab Saydaliyya", "فين اقرب صيدليه"], ["ween a2rab Saydaliyye", "وين اقرب صيدليه"], ["nearest", "pharmacy"]],
    ["The restaurant is opposite the park.", ["il-maT3am 2uSaad ig-gineena", "المطعم قصاد الجنينه"], ["il-maT3am 2baal il-7adii2a", "المطعم قبال الحديقه"], ["restaurant", "opposite", "park"]],
    ["Downtown is very crowded.", ["wisT il-balad za7ma awi", "وسط البلد زحمه اوي"], ["wasaT il-balad 3aj2a ktiir", "wasaT il-balad ktiir 3aj2a", "وسط البلد عجقه كتير"], ["downtown", "crowded"]],
    ["I like winter more than summer.", ["ba7ibb ish-shita aktar min iS-Seef", "بحب الشتا اكتر من الصيف"], ["b7ibb ish-shiti aktar min iS-Seef", "بحب الشتي اكتر من الصيف"], ["like", "winter", "summer"]]
  ],
  scen: "A friend in Cairo or Beirut is asking about where you live. Describe the weather there now and in summer and winter, and the places around your home. Then ask them about their city and where to go.",
  sp: {
    eg: [
      ["الجو عامل إيه عندكم؟", "ig-gaww 3aamil eh 3andukum?", "How's the weather where you are?", ["bard", "7arr", "maTar", "id-dunya", "برد", "حر", "مطر", "الدنيا"], "id-dunya bard awi w fii maTar."],
      ["بتحب الصيف ولا الشتا؟", "bit7ibb iS-Seef walla ish-shita?", "Do you like summer or winter?", ["iS-Seef", "ish-shita", "الصيف", "الشتا", "ba7ibb", "بحب"], "ba7ibb iS-Seef 3ashaan ish-shams."],
      ["فين أقرب صيدلية؟", "feen a2rab Saydaliyya?", "Where's the nearest pharmacy?", ["2uSaad", "wara", "gamb", "3ala", "shimaal", "yimiin", "قصاد", "ورا", "جنب", "على", "شمال", "يمين"], "hiyya 2uSaad il-mustashfa, 3ala iidak il-yimiin."],
      ["مدينتك حلوة؟", "madintak 7ilwa?", "Is your city nice?", ["7ilwa", "aywa", "la2", "za7ma", "حلوه", "ايوه", "لا", "زحمه"], "aywa 7ilwa awi, bass za7ma."],
      ["تحب نروح فين النهارده؟", "ti7ibb nruu7 feen innahaarda?", "Where do you fancy going today?", ["nruu7", "il-ba7r", "maT3am", "wisT il-balad", "نروح", "البحر", "مطعم", "وسط البلد", "ig-gineena", "الجنينه"], "yalla nruu7 il-ba7r!"]
    ],
    lv: [
      ["كيف الطقس عندكن؟", "kiif iT-Ta2s 3andkon?", "How's the weather where you are?", ["bard", "shoob", "shiti", "id-dinye", "برد", "شوب", "شتي", "الدنيا"], "id-dinye bard ktiir w 3am tshatti."],
      ["بتحب الصيف ولا الشتي؟", "bt7ibb iS-Seef willa ish-shiti?", "Do you like summer or winter?", ["iS-Seef", "ish-shiti", "الصيف", "الشتي", "b7ibb", "بحب"], "b7ibb iS-Seef la2anno fi shams."],
      ["وين أقرب صيدلية؟", "ween a2rab Saydaliyye?", "Where's the nearest pharmacy?", ["2baal", "wara", "7add", "3ala", "shmaal", "yamiin", "قبال", "ورا", "حد", "على", "شمال", "يمين"], "hiyye 2baal il-mustashfa, 3ala iidak il-yamiin."],
      ["مدينتك حلوة؟", "madiintak 7ilwe?", "Is your city nice?", ["7ilwe", "ee", "la2", "3aj2a", "حلوه", "اي", "لا", "عجقه"], "ee ktiir 7ilwe, bass fiya 3aj2a."],
      ["وين بدك نروح اليوم؟", "ween baddak nruu7 il-yoom?", "Where do you want to go today?", ["nruu7", "il-ba7r", "maT3am", "wasaT il-balad", "نروح", "البحر", "مطعم", "وسط البلد", "7adii2a", "حديقه"], "yalla nruu7 3al-ba7r!"]
    ]
  },
  li: {
    eg: ["A hot day in Alexandria", [
      ["Kariim", "يا ساتر، الدنيا حر أوي النهارده!", "ya saatir, id-dunya 7arr awi innahaarda!", "Good grief, it's so hot today!"],
      ["Sam", "آه، تعالى نروح البحر.", "aah, ta3aala nruu7 il-ba7r.", "Yeah, let's go to the sea."],
      ["Kariim", "البحر زحمة أوي في الصيف. نروح الجنينة أحسن.", "il-ba7r za7ma awi fiS-Seef. nruu7 ig-gineena a7san.", "The beach is really crowded in summer. Better to go to the park."],
      ["Sam", "ماشي. فين الجنينة؟", "maashi. feen ig-gineena?", "OK. Where's the park?"],
      ["Kariim", "ورا المستشفى، قصاد مطعم السمك.", "wara il-mustashfa, 2uSaad maT3am is-samak.", "Behind the hospital, opposite the fish restaurant."],
      ["Sam", "حلو، ونتغدى سمك بعد كده!", "7ilw, w nitghadda samak ba3d kida!", "Nice, and we'll have fish for lunch after!"]
    ], [["Why don't they go to the beach?", ["It's too crowded", "It's raining", "It's too far", "It's closed"]], ["Where is the park?", ["Behind the hospital", "Next to the sea", "Downtown", "Opposite the pharmacy"]], ["What will they eat after?", ["Fish", "Sandwiches", "Nothing", "Ice cream"]]]],
    lv: ["A hot day in Beirut", [
      ["Raami", "يا الله شو شوب اليوم!", "ya alla shu shoob il-yoom!", "Wow, it's so hot today!"],
      ["Sam", "إي، تعا نروح عالبحر.", "ee, ta3a nruu7 3al-ba7r.", "Yeah, let's go to the sea."],
      ["Raami", "البحر عجقة كتير بالصيف. أحسن نروح عالحديقة.", "il-ba7r 3aj2a ktiir biS-Seef. a7san nruu7 3al-7adii2a.", "The beach is really crowded in summer. Better to go to the park."],
      ["Sam", "ماشي. وين الحديقة؟", "maashi. ween il-7adii2a?", "OK. Where's the park?"],
      ["Raami", "ورا المستشفى، قبال مطعم السمك.", "wara il-mustashfa, 2baal maT3am is-samak.", "Behind the hospital, opposite the fish restaurant."],
      ["Sam", "حلو، ومنتغدى سمك بعدين!", "7ilu, w mnitghadda samak ba3deen!", "Nice, and we'll have fish for lunch after!"]
    ], [["Why don't they go to the beach?", ["It's too crowded", "It's raining", "It's too far", "It's closed"]], ["\"2baal\" means…", ["Opposite", "Behind", "Next to", "Far from"]], ["\"shu shoob!\" means…", ["It's so hot!", "It's so cold!", "What a view!", "What a crowd!"]]]]
  },
  pairs: [["weather", "ig-gaww", "iT-Ta2s"], ["it's hot", "id-dunya 7arr", "id-dinye shoob"], ["rain", "maTar", "shiti"], ["winter", "ish-shita", "ish-shiti"], ["park", "gineena", "7adii2a"], ["crowded", "za7ma", "3aj2a"], ["opposite", "2uSaad", "2baal"], ["very beautiful", "7ilwa awi", "ktiir 7ilwe"], ["Come! (let's)", "ta3aala", "ta3a"]],
  sounds: ["Egyptian adds awi after the adjective; Levantine puts ktiir before it (or after).", "Levantine shiti = rain and winter; Egyptian maTar and ish-shita.", "Egyptian dunya, Levantine dinye: the same word with the Levantine -e ending."],
  sort: [["الدنيا شوب", "id-dinye shoob", "lv"], ["الدنيا حر", "id-dunya 7arr", "eg"], ["عجقة", "3aj2a", "lv"], ["زحمة", "za7ma", "eg"], ["قبال", "2baal", "lv"], ["قصاد", "2uSaad", "eg"], ["كيف الطقس؟", "kiif iT-Ta2s?", "lv"], ["الجو عامل إيه؟", "ig-gaww 3aamil eh?", "eg"], ["عم تشتي", "3am tshatti", "lv"], ["بتمطر", "bitmaTTar", "eg"]],
  sw: [["eg", "الدنيا حر", "id-dunya 7arr", "It's hot", ["id-dinye shoob", "الدنيا شوب"]], ["eg", "زحمة أوي", "za7ma awi", "Really crowded", ["3aj2a ktiir", "ktiir 3aj2a", "عجقه كتير"]], ["lv", "قبال البنك", "2baal il-bank", "Opposite the bank", ["2uSaad il-bank", "قصاد البنك"]], ["lv", "كيف الطقس؟", "kiif iT-Ta2s?", "How's the weather?", ["ig-gaww 3aamil eh", "الجو عامل ايه"]], ["eg", "الجنينة", "ig-gineena", "The park", ["il-7adii2a", "الحديقه"]], ["lv", "الشتي", "ish-shiti", "Winter", ["ish-shita", "الشتا"]]],
  extra: ["Look out of the window and say what the weather is doing in both dialects.", "Walk (or imagine) the street outside your home and name every place you pass, and where it is.", "Ask your AI partner where to go in their city and why."]
});

arDef(17, {
  title: "The past tense II: went, saw, said",
  goal: "Tell what other people did: he said, she came, they went, and say what you didn't do.",
  targets: ["Use past endings for I, you, he, she, we and they", "Report what someone said: he told me…", "Use came, took, bought, gave, forgot and arrived", "Make negative past sentences in both dialects"],
  v: [
    ["said-i", "I said", "قلت", "2ult", "قلت", "2elt", ""],
    ["said-he", "He said / she said", "قال / قالت", "2aal / 2aalit", "قال / قالت", "2aal / 2aalet", "Feminine past ends -it in Egypt, -et in the Levant."],
    ["told-me", "He told me", "قال لي", "2alli", "قال لي", "2alli", "Literally \"said to me\". 2alitli / 2alitli = she told me."],
    ["came-he", "He came", "جه", "geh", "إجا", "ija", "Very different! She came: gat / ijet. I came: geet / jiit."],
    ["came-i", "I came", "جيت", "geet", "جيت", "jiit", ""],
    ["took-i", "I took", "خدت", "khadt", "أخدت", "akhadt", ""],
    ["bought-i", "I bought", "اشتريت", "ishtareet", "اشتريت", "ishtareet", ""],
    ["gave-i", "I gave", "اديت", "iddeet", "عطيت", "3Teet", ""],
    ["met-i", "I met", "قابلت", "2aabilt", "شفت", "shift", "Levantines usually just say \"I saw\" (shift) for meeting someone."],
    ["forgot-i", "I forgot", "نسيت", "nisiit", "نسيت", "nsiit", ""],
    ["arrived-i", "I arrived", "وصلت", "wiSilt", "وصلت", "wSilt", ""],
    ["went-out", "I went out", "خرجت", "kharagt", "طلعت", "Tli3t", "Levantine Tili3 = go out / go up. Egyptian Tili3 is go up only."],
    ["they-went", "They went", "راحوا", "raa7u", "راحوا", "raa7u", "They-past ends -u in both dialects."],
    ["you-went", "Did you go? (to a man)", "رحت؟", "ru7t?", "رحت؟", "ri7et?", ""],
    ["didnt-see", "I didn't see", "ما شفتش", "mashuftish", "ما شفت", "ma shift", "Egyptian ma-…-sh around the verb, Levantine just ma."],
    ["what-said", "What did he say?", "قال إيه؟", "2aal eh?", "شو قال؟", "shu 2aal?", ""],
    ["already", "Already / just", "خلاص", "khalaaS", "خلص", "khalaS", "khalaaS / khalaS also means \"that's it, enough\"."]
  ],
  g: [
    ["Past endings", "Take the he-form (the plain past) and add endings: I/you -t, she -it (Egypt) / -et (Levant), we -na, you all -tu, they -u. shirib → shiribt, shirbit / shirbet, shiribna, shirbu.",
      [["We arrived late", "وصلنا متأخر — wiSilna mit2akhkhar", "وصلنا متأخر — wSilna m2akhkhar"]]],
    ["Reporting speech", "He said that…: 2aal inn… (both dialects). He told me: 2alli. Egyptians often drop inn: 2alli hayiigi = he told me he'll come.",
      [["She told me she's tired", "قالت لي إنها تعبانة — 2alitli innaha ta3baana", "قالت لي إنها تعبانة — 2aaletli inna ta3baane"]]],
    ["Didn't", "Egyptian wraps the verb: ma + verb + sh (marú7tish = I didn't go). Levantine just puts ma in front (ma ri7et).",
      [["I didn't forget", "ما نسيتش — manisiitsh", "ما نسيت — ma nsiit"]]]
  ],
  b: [
    ["What did he say?", ["2aal eh", "قال ايه"], ["shu 2aal", "شو قال"], ["what-said"]],
    ["He came yesterday.", ["geh imbaari7", "جه امبارح"], ["ija mbaare7", "اجا مبارح", "إجا مبارح"], ["came-he", "yesterday"]],
    ["I bought a bag and gave it to my sister.", ["ishtareet shanTa w iddetha li-ukhti", "ishtareet shanTa w iddeetha l ukhti", "اشتريت شنطه واديتها لاختي"], ["ishtareet shanTa w 3Teeta la-ukhti", "ishtareet shanTa w 3Teeta la ikhti", "اشتريت شنطه وعطيتها لاختي"], ["bought-i", "gave-i", "bag", "sister"]],
    ["I forgot.", ["nisiit", "نسيت"], ["nsiit", "نسيت"], ["forgot-i"]],
    ["I didn't see him.", ["mashuftuush", "ma shuftuush", "ما شفتوش"], ["ma shifto", "ما شفتو", "ما شفته"], ["didnt-see"]],
    ["They went to the sea.", ["raa7u il-ba7r", "راحوا البحر"], ["raa7u 3al-ba7r", "راحوا عالبحر", "راحو عالبحر"], ["they-went", "sea"]],
    ["I went out with my friends last night.", ["kharagt ma3a S7aabi imbaari7 bil-leel", "kharagt ma3 S7aabi imbaari7 bil-leel", "خرجت مع صحابي امبارح بالليل"], ["Tli3t ma3 rif2aati mbaare7 bil-leel", "Tli3t ma3 S7aabi mbaare7 bil-leel", "طلعت مع رفقاتي مبارح بالليل"], ["went-out", "friends", "last-night"]]
  ],
  scen: "Your friend missed a party last weekend. Tell them everything: who came, who said what, what people did and what you forgot. Use he, she and they as much as you can.",
  sp: {
    eg: [
      ["مين جه الحفلة؟", "miin geh il-7afla?", "Who came to the party?", ["geh", "gat", "kull", "جه", "جت", "كل", "S7aabi", "صحابي"], "kull S7aabi gum, w Mona gat kamaan."],
      ["كريم قال إيه؟", "Kariim 2aal eh?", "What did Kariim say?", ["2aal", "2alli", "قال", "قالي", "قال لي"], "2alli innu mabsuuT awi."],
      ["إنت جبت الكيكة؟", "inta gibt il-keeka?", "Did you bring the cake?", ["nisiit", "aywa", "la2", "gibt", "نسيت", "ايوه", "لا", "جبت"], "la2, nisiit! ma3lesh."],
      ["وصلت إمتى؟", "wiSilt imta?", "When did you arrive?", ["wiSilt", "وصلت", "is-saa3a", "الساعه"], "wiSilt is-saa3a tamanya."],
      ["مشيتوا إمتى؟", "mishiitu imta?", "When did you (all) leave?", ["mishiina", "kharagna", "مشينا", "خرجنا", "is-saa3a", "الساعه"], "mishiina is-saa3a waa7da bil-leel."]
    ],
    lv: [
      ["مين إجا عالحفلة؟", "miin ija 3al-7afle?", "Who came to the party?", ["ija", "ijet", "ijo", "kill", "kell", "اجا", "اجت", "اجو", "كل", "rif2aati", "رفقاتي"], "kill rif2aati ijo, w Lina ijet kamaan."],
      ["رامي شو قال؟", "Raami shu 2aal?", "What did Raami say?", ["2aal", "2alli", "قال", "قلي", "قال لي"], "2alli inno ktiir mabsuuT."],
      ["جبت الكيكة؟", "jibt il-keeke?", "Did you bring the cake?", ["nsiit", "ee", "la2", "jibt", "نسيت", "اي", "لا", "جبت"], "la2, nsiit! ma3leesh."],
      ["أيمتى وصلت؟", "aymta wSilt?", "When did you arrive?", ["wSilt", "وصلت", "is-se3a", "الساعه"], "wSilt is-se3a tmeene."],
      ["أيمتى فليتو؟", "aymta falleetu?", "When did you (all) leave?", ["falleena", "Tli3na", "فلينا", "طلعنا", "is-se3a", "الساعه"], "falleena is-se3a wa7de bil-leel."]
    ]
  },
  li: {
    eg: ["The party you missed", [
      ["Mona", "إزيك يا سام؟ رحت حفلة كريم؟", "izzayyak ya Sam? ru7t 7aflit Kariim?", "How are you, Sam? Did you go to Kariim's party?"],
      ["Sam", "آه رحت. كل الناس جم!", "aah ru7t. kull in-naas gum!", "Yes, I went. Everyone came!"],
      ["Mona", "بجد؟ وأحمد جه؟", "bi-gad? w A7mad geh?", "Really? Did Ahmed come?"],
      ["Sam", "لأ، ما جاش. قال لي إنه عيان.", "la2, magaash. 2alli innu 3ayyaan.", "No, he didn't come. He told me he's ill."],
      ["Mona", "يا خسارة! وإنت عملت إيه؟", "ya khsaara! w inta 3amalt eh?", "What a shame! And what did you do?"],
      ["Sam", "رقصت وكلت كتير، بس نسيت الهدية في البيت!", "ra2aSt w kalt kitiir, bass nisiit il-hidiyya fil-beet!", "I danced and ate loads, but I forgot the present at home!"]
    ], [["Who didn't come?", ["Ahmed", "Mona", "Kariim", "Sam"]], ["Why not?", ["He's ill", "He was working", "He forgot", "He travelled"]], ["What did Sam forget?", ["The present", "His phone", "The cake", "His keys"]]]],
    lv: ["The party you missed", [
      ["Lina", "كيفك يا سام؟ رحت عحفلة رامي؟", "kiifak ya Sam? ri7et 3a-7aflet Raami?", "How are you, Sam? Did you go to Raami's party?"],
      ["Sam", "إي رحت. كل الناس إجوا!", "ee ri7et. kill in-naas ijo!", "Yes, I went. Everyone came!"],
      ["Lina", "عن جد؟ وأحمد إجا؟", "3an jad? w A7mad ija?", "Really? Did Ahmed come?"],
      ["Sam", "لا، ما إجا. قال لي إنه مريض.", "la2, ma ija. 2alli inno mariiD.", "No, he didn't come. He told me he's ill."],
      ["Lina", "يا حرام! وإنت شو عملت؟", "ya 7araam! w inte shu 3milt?", "Oh no! And what did you do?"],
      ["Sam", "رقصت وأكلت كتير، بس نسيت الهدية بالبيت!", "ra2aSt w akalt ktiir, bass nsiit il-hdiyye bil-beet!", "I danced and ate loads, but I forgot the present at home!"]
    ], [["\"ma ija\" means…", ["He didn't come", "He came", "He'll come", "Don't come"]], ["\"ya 7araam\" here means…", ["Oh, what a shame", "That's forbidden", "Hurry up", "Well done"]], ["What did Sam forget?", ["The present", "His phone", "The cake", "His keys"]]]]
  },
  pairs: [["he came", "geh", "ija"], ["they came", "gum", "ijo"], ["I took", "khadt", "akhadt"], ["I gave", "iddeet", "3Teet"], ["I went out", "kharagt", "Tli3t"], ["she said", "2aalit", "2aalet"], ["I didn't go", "maru7tish", "ma ri7et"], ["What did he say?", "2aal eh?", "shu 2aal?"], ["What a shame!", "ya khsaara!", "ya 7araam!"]],
  sounds: ["The verb \"come\" is irregular in both: geh / gat / gum vs ija / ijet / ijo.", "She-past: Egyptian -it (2aalit), Levantine -et (2aalet).", "Egyptian negative past ma…sh vs Levantine ma alone."],
  sort: [["جه", "geh", "eg"], ["إجا", "ija", "lv"], ["عطيت", "3Teet", "lv"], ["اديت", "iddeet", "eg"], ["ما شفتش", "mashuftish", "eg"], ["ما شفت", "ma shift", "lv"], ["طلعت مع رفقاتي", "Tli3t ma3 rif2aati", "lv"], ["خرجت مع صحابي", "kharagt ma3a S7aabi", "eg"], ["شو قال؟", "shu 2aal?", "lv"], ["قال إيه؟", "2aal eh?", "eg"]],
  sw: [["eg", "جه امبارح", "geh imbaari7", "He came yesterday", ["ija mbaare7", "اجا مبارح"]], ["eg", "ما رحتش", "maru7tish", "I didn't go", ["ma ri7et", "ما رحت"]], ["lv", "عطيته", "3Teeto", "I gave it to him", ["iddetu", "iddeetu", "اديته"]], ["lv", "شو قالت؟", "shu 2aalet?", "What did she say?", ["2aalit eh", "قالت ايه"]], ["eg", "قابلت كريم", "2aabilt Kariim", "I met Kariim", ["shift Kariim", "شفت كريم"]], ["lv", "إجوا كلهن", "ijo killon", "They all came", ["gum kullohum", "gum kulluhum", "جم كلهم"]]],
  extra: ["Retell a real conversation from today: \"he said… then I said…\" in one dialect.", "Make a he / she / they past sentence for each verb in today's list.", "Ask your AI partner what they did last weekend and report it back to them in the third person."]
});

arDef(18, {
  title: "Invitations, plans and arrangements",
  goal: "Invite people, accept or turn down politely, and fix a time and place to meet.",
  targets: ["Invite someone: do you want to come with us?", "Accept warmly or say no politely", "Agree a time and a place to meet", "Suggest another time"],
  v: [
    ["wanna-come", "Do you want to come with us? (to a man)", "عايز تيجي معانا؟", "3aayiz tiigi ma3aana?", "بدك تيجي معنا؟", "baddak tiiji ma3na?", "To a woman: 3ayza tiigi / baddik tiiji."],
    ["lets", "Let's go…", "يلا بينا …", "yalla biina …", "يلا نروح …", "yalla nruu7 …", "yalla works everywhere."],
    ["invited", "You're invited (to a man)", "إنت معزوم", "inta ma3zuum", "إنت معزوم", "inte ma3zuum", "To a woman: ma3zuuma / ma3zuume. Often means \"it's on me\"."],
    ["on-me", "It's on me", "عليا", "3alayya", "عليي", "3layyi", ""],
    ["party", "Party", "حفلة", "7afla", "حفلة", "7afle", ""],
    ["dinner", "Dinner", "عشا", "3asha", "عشا", "3asha", ""],
    ["cinema", "Cinema", "السينما", "is-sinima", "السينما", "is-sinama", ""],
    ["sounds-good", "Sounds great!", "جامد!", "gaamid!", "كتير حلو!", "ktiir 7ilu!", "Egyptian gaamid = \"solid\", great. Levantine also say ktiir mnii7!"],
    ["id-love-to", "I'd love to", "يا ريت", "ya reet", "يا ريت", "ya reet", "Literally \"if only\" — a warm yes."],
    ["sorry-cant", "Sorry, I can't", "معلش، مش هقدر", "ma3lesh, mish ha2dar", "معليش، ما بقدر", "ma3leesh, ma b2der", ""],
    ["another-time", "Another time", "مرة تانية", "marra tanya", "مرة تانية", "marra tenye", ""],
    ["meet-where", "Where shall we meet?", "نتقابل فين؟", "nit2aabil feen?", "وين منلتقى؟", "ween mnilti2i?", "Levantine mnil-ti2i (we meet) — the mn- marks \"we\" with b-."],
    ["meet-when", "What time shall we meet?", "نتقابل الساعة كام؟", "nit2aabil is-saa3a kaam?", "أي ساعة منلتقى؟", "ayya se3a mnilti2i?", ""],
    ["ill-come", "I'll come", "هاجي", "haagi", "رح إجي", "ra7 iiji", ""],
    ["text-me", "Text me", "ابعتلي", "ib3atli", "ابعتلي", "ib3atli", "Add risaala / masij: ib3atli masij."],
    ["confirm", "Is that confirmed? / Deal?", "اتفقنا؟", "ittafa2na?", "اتفقنا؟", "ttafa2na?", "Reply: ittafa2na! = Deal!"],
    ["wait-for-you", "I'll wait for you", "هستناك", "hastannaak", "رح استناك", "ra7 istannaak", ""]
  ],
  g: [
    ["Do you want to…? 3aayiz / badd + verb", "Follow the want-word with a present verb without b-: 3aayiz tiigi? baddak tiiji? Same for I want to: 3aayiz aruu7 / baddi ruu7.",
      [["Do you want to go to the cinema?", "عايز تروح السينما؟ — 3aayiz truu7 is-sinima?", "بدك تروح عالسينما؟ — baddak truu7 3as-sinama?"]]],
    ["Let's: yalla + we-verb", "yalla + n- verb = let's: yalla naakul (let's eat), yalla nruu7 (let's go). The n- is \"we\".",
      [["Let's eat", "يلا ناكل — yalla naakul", "يلا ناكل — yalla naakol"]]],
    ["Saying no kindly", "Never a bare no. Start with ma3lesh / ma3leesh, give a reason, and offer another time: ma3lesh, 3andi shughl. marra tanya in shaa2 allaah.",
      [["Sorry, I'm busy. Another time?", "معلش، أنا مشغول. مرة تانية؟ — ma3lesh, ana mashghuul. marra tanya?", "معليش، أنا مشغول. مرة تانية؟ — ma3leesh, ana mashghuul. marra tenye?"]]]
  ],
  b: [
    ["Do you want to come with us? (to a man)", ["3aayiz tiigi ma3aana", "عايز تيجي معانا"], ["baddak tiiji ma3na", "بدك تيجي معنا"], ["wanna-come"]],
    ["Sorry, I can't, I have work.", ["ma3lesh, mish ha2dar, 3andi shughl", "ma3lesh mish ha2dar 3andi shughl", "معلش مش هقدر عندي شغل"], ["ma3leesh, ma b2der, 3andi shighl", "ma3leesh ma b2der 3andi shighl", "معليش ما بقدر عندي شغل"], ["sorry-cant", "work-n"]],
    ["Where shall we meet?", ["nit2aabil feen", "نتقابل فين"], ["ween mnilti2i", "ween mnilti2i", "وين منلتقى", "وين منلتقي"], ["meet-where"]],
    ["Deal! I'll wait for you at eight.", ["ittafa2na! hastannaak is-saa3a tamanya", "ittafa2na hastannaak is-saa3a tamanya", "اتفقنا هستناك الساعه تمانيه"], ["ttafa2na! ra7 istannaak is-se3a tmeene", "ttafa2na ra7 istannaak is-se3a tmeene", "اتفقنا رح استناك الساعه تمانيه"], ["confirm", "wait-for-you"]],
    ["I'd love to! I'll come.", ["ya reet! haagi", "يا ريت هاجي"], ["ya reet! ra7 iiji", "يا ريت رح اجي"], ["id-love-to", "ill-come"]],
    ["Let's go to the cinema on Friday.", ["yalla biina is-sinima yoom il-gum3a", "yalla nruu7 is-sinima yoom il-gum3a", "يلا بينا السينما يوم الجمعه"], ["yalla nruu7 3as-sinama yoom ij-jum3a", "yalla nruu7 3as-sinama ij-jum3a", "يلا نروح عالسينما يوم الجمعه"], ["lets", "cinema", "friday"]]
  ],
  scen: "Your friend invites you out this weekend. Find out what it is, accept or turn it down politely, then suggest your own plan and agree exactly when and where to meet.",
  sp: {
    eg: [
      ["عايز تيجي معانا السينما بكرة؟", "3aayiz tiigi ma3aana is-sinima bukra?", "Do you want to come to the cinema with us tomorrow?", ["ya reet", "aywa", "ma3lesh", "haagi", "mish ha2dar", "يا ريت", "ايوه", "معلش", "هاجي", "مش هقدر"], "ya reet! haagi akiid."],
      ["نتقابل فين؟", "nit2aabil feen?", "Where shall we meet?", ["2uddaam", "gamb", "fi", "3and", "قدام", "جنب", "في", "عند"], "nit2aabil 2uddaam is-sinima."],
      ["الساعة كام؟", "is-saa3a kaam?", "What time?", ["is-saa3a", "الساعه"], "is-saa3a sab3a w nuSS."],
      ["عندنا حفلة يوم الخميس، إنت معزوم!", "3andina 7afla yoom il-khamiis, inta ma3zuum!", "We've got a party on Thursday, you're invited!", ["ya reet", "shukran", "ma3lesh", "haagi", "يا ريت", "شكرا", "معلش", "هاجي"], "shukran awi! ma3lesh, 3andi shughl. marra tanya?"],
      ["طب نعمل إيه الويك إند؟", "Tab ni3mil eh il-wiikend?", "So what shall we do at the weekend?", ["yalla", "nruu7", "naakul", "يلا", "نروح", "ناكل"], "yalla nruu7 il-ba7r w naakul samak."]
    ],
    lv: [
      ["بدك تيجي معنا عالسينما بكرا؟", "baddak tiiji ma3na 3as-sinama bukra?", "Do you want to come to the cinema with us tomorrow?", ["ya reet", "ee", "ma3leesh", "ra7 iiji", "ma b2der", "يا ريت", "اي", "معليش", "رح اجي", "ما بقدر"], "ya reet! akiid ra7 iiji."],
      ["وين منلتقى؟", "ween mnilti2i?", "Where shall we meet?", ["2iddaam", "7add", "b", "3ind", "قدام", "حد", "ب", "عند"], "mnilti2i 2iddaam is-sinama."],
      ["أي ساعة؟", "ayya se3a?", "What time?", ["is-se3a", "الساعه"], "is-se3a sab3a w nuSS."],
      ["عنا حفلة يوم الخميس، إنت معزوم!", "3anna 7afle yoom il-khamiis, inte ma3zuum!", "We've got a party on Thursday, you're invited!", ["ya reet", "merci", "shukran", "ma3leesh", "ra7 iiji", "يا ريت", "ميرسي", "شكرا", "معليش", "رح اجي"], "merci ktiir! ma3leesh, 3andi shighl. marra tenye?"],
      ["طيب شو منعمل بالويكند؟", "Tayyeb shu mna3mel bil-wiikend?", "So what shall we do at the weekend?", ["yalla", "nruu7", "naakol", "يلا", "نروح", "ناكل"], "yalla nruu7 3al-ba7r w naakol samak."]
    ]
  },
  li: {
    eg: ["Plans for Thursday", [
      ["Kariim", "يا سام، عايز تيجي معانا العشا يوم الخميس؟", "ya Sam, 3aayiz tiigi ma3aana il-3asha yoom il-khamiis?", "Sam, do you want to come to dinner with us on Thursday?"],
      ["Sam", "يا ريت، بس عندي اجتماع لحد سبعة.", "ya reet, bass 3andi igtimaa3 li-7add sab3a.", "I'd love to, but I've got a meeting until seven."],
      ["Kariim", "مفيش مشكلة، نتقابل الساعة تمانية.", "mafiish mushkila, nit2aabil is-saa3a tamanya.", "No problem, we'll meet at eight."],
      ["Sam", "جامد! نتقابل فين؟", "gaamid! nit2aabil feen?", "Great! Where shall we meet?"],
      ["Kariim", "قدام المطعم اللي في وسط البلد. وإنت معزوم، العشا عليا!", "2uddaam il-maT3am illi fi wisT il-balad. w inta ma3zuum, il-3asha 3alayya!", "In front of the restaurant downtown. And you're my guest, dinner's on me!"],
      ["Sam", "لأ، مش ممكن! اتفقنا، هستناك.", "la2, mish mumkin! ittafa2na, hastannaak.", "No way! Deal, I'll be waiting for you."]
    ], [["Why can't Sam come early?", ["He has a meeting until seven", "He's ill", "He's travelling", "He has an exam"]], ["What time will they meet?", ["Eight", "Seven", "Seven thirty", "Nine"]], ["Who's paying for dinner?", ["Kariim", "Sam", "They're splitting it", "Mona"]]]],
    lv: ["Plans for Thursday", [
      ["Raami", "يا سام، بدك تيجي معنا عالعشا يوم الخميس؟", "ya Sam, baddak tiiji ma3na 3al-3asha yoom il-khamiis?", "Sam, do you want to come to dinner with us on Thursday?"],
      ["Sam", "يا ريت، بس عندي اجتماع لحد السبعة.", "ya reet, bass 3andi ijtimaa3 la-7add is-sab3a.", "I'd love to, but I've got a meeting until seven."],
      ["Raami", "ما في مشكلة، منلتقى الساعة تمانة.", "ma fi mushkle, mnilti2i is-se3a tmeene.", "No problem, we'll meet at eight."],
      ["Sam", "كتير حلو! وين منلتقى؟", "ktiir 7ilu! ween mnilti2i?", "Great! Where shall we meet?"],
      ["Raami", "قدام المطعم اللي بوسط البلد. وإنت معزوم، العشا عليي!", "2iddaam il-maT3am yalli b-wasaT il-balad. w inte ma3zuum, il-3asha 3layyi!", "In front of the restaurant downtown. And you're my guest, dinner's on me!"],
      ["Sam", "لا، مش معقول! اتفقنا، رح استناك.", "la2, mish ma32uul! ttafa2na, ra7 istannaak.", "No way! Deal, I'll be waiting for you."]
    ], [["\"ma fi mushkle\" means…", ["No problem", "There's a meeting", "Not possible", "I'm busy"]], ["What time will they meet?", ["Eight", "Seven", "Seven thirty", "Nine"]], ["\"il-3asha 3layyi\" means…", ["Dinner's on me", "Dinner's at mine", "I'm hungry", "Dinner's cancelled"]]]]
  },
  pairs: [["Do you want to come?", "3aayiz tiigi?", "baddak tiiji?"], ["with us", "ma3aana", "ma3na"], ["it's on me", "3alayya", "3layyi"], ["Great!", "gaamid!", "ktiir 7ilu!"], ["Sorry, I can't", "mish ha2dar", "ma b2der"], ["Where shall we meet?", "nit2aabil feen?", "ween mnilti2i?"], ["I'll come", "haagi", "ra7 iiji"], ["No problem", "mafiish mushkila", "ma fi mushkle"]],
  sounds: ["Egyptian mish ha2dar (I won't be able) vs Levantine ma b2der (I can't).", "Future \"I'll wait\": hastannaak vs ra7 istannaak (Day 12).", "\"in front of\": Egyptian 2uddaam, Levantine 2iddaam."],
  sort: [["عايز تيجي؟", "3aayiz tiigi?", "eg"], ["بدك تيجي؟", "baddak tiiji?", "lv"], ["جامد!", "gaamid!", "eg"], ["عليي", "3layyi", "lv"], ["وين منلتقى؟", "ween mnilti2i?", "lv"], ["نتقابل فين؟", "nit2aabil feen?", "eg"], ["هاجي", "haagi", "eg"], ["رح إجي", "ra7 iiji", "lv"], ["ما في مشكلة", "ma fi mushkle", "lv"], ["مفيش مشكلة", "mafiish mushkila", "eg"]],
  sw: [["eg", "عايز تيجي معانا؟", "3aayiz tiigi ma3aana?", "Do you want to come with us?", ["baddak tiiji ma3na", "بدك تيجي معنا"]], ["eg", "مش هقدر", "mish ha2dar", "I can't (make it)", ["ma b2der", "ما بقدر"]], ["lv", "رح استناك", "ra7 istannaak", "I'll wait for you", ["hastannaak", "هستناك"]], ["lv", "ما في مشكلة", "ma fi mushkle", "No problem", ["mafiish mushkila", "مفيش مشكله"]], ["eg", "العشا عليا", "il-3asha 3alayya", "Dinner's on me", ["il-3asha 3layyi", "العشا عليي"]], ["lv", "كتير حلو!", "ktiir 7ilu!", "Great!", ["gaamid", "جامد"]]],
  extra: ["Invite three imaginary friends to three different plans out loud. One says no politely each time.", "Practise saying no kindly: ma3lesh + reason + another time, in both dialects.", "Make a real plan with your AI partner: activity, day, time and place."]
});

arDef(19, {
  title: "Phone calls and voice notes",
  goal: "Handle a phone call from hello to goodbye, and leave a clear voice note.",
  targets: ["Answer and open a call naturally", "Deal with a bad line: I can't hear you, I'll call you back", "Ask why someone didn't answer", "Record a 30-second voice note in each dialect"],
  v: [
    ["hello-phone", "Hello? (on the phone)", "ألو", "aloo", "ألو", "aloo", "Both answer with aloo, then ahlan or ayy khidma?"],
    ["who-speaking", "Who's this? (on the phone)", "مين معايا؟", "miin ma3aaya?", "مين معي؟", "miin ma3i?", "Literally \"who's with me?\""],
    ["its-me", "It's me, Sam", "أنا سام", "ana Sam", "أنا سام", "ana Sam", ""],
    ["cant-hear", "I can't hear you", "مش سامعك", "mish saam3ak", "ما عم بسمعك", "ma 3am bisma3ak", ""],
    ["signal", "The signal's bad", "الشبكة وحشة", "ish-shabaka wi7sha", "التغطية مش منيحة", "it-taghTiye mish mnii7a", ""],
    ["speak-up", "Speak up", "علي صوتك", "3alli Sootak", "علي صوتك", "3alli Sootak", ""],
    ["call-back", "I'll call you back", "هكلمك تاني", "hakallimak taani", "برجع بحكيك", "barja3 b7kiik", "Levantine 7aka = speak / call: 7kiini = call me."],
    ["call-me", "Call me", "كلمني", "kallimni", "دقلي", "di22li", "Levantine di22li = ring me. Also 7kiini."],
    ["voice-note", "Send me a voice note", "ابعتلي فويس", "ib3atli voys", "بعتلي فويس", "ba3atli voys", "Everyone says voys (from English). Also risaala Sootiyya."],
    ["message", "Message", "رسالة", "risaala", "رسالة", "risaale", "Also masij in both."],
    ["no-answer", "Why didn't you answer?", "ما ردتش ليه؟", "maraddetsh leeh?", "ليش ما رديت؟", "leesh ma raddeet?", "radd = answer the phone / reply."],
    ["one-moment", "One moment", "لحظة", "la7Za", "لحظة", "la7Za", "Also: dii2a / da2ii2a = one minute."],
    ["battery", "My battery's dying", "البطارية هتخلص", "il-baTTariyya hatikhlaS", "البطارية رح تخلص", "il-baTTariyye ra7 tikhlaS", ""],
    ["missed-call", "I saw your missed call", "شفت المكالمة", "shuft il-mukalma", "شفت إنك دقيت", "shift innak da22eet", ""],
    ["talk-later", "Talk later", "نتكلم بعدين", "nitkallim ba3deen", "منحكي بعدين", "mni7ki ba3deen", ""],
    ["take-care", "Take care", "خلي بالك من نفسك", "khalli baalak min nafsak", "دير بالك عحالك", "diir baalak 3a-7aalak", "A very common goodbye on the phone."]
  ],
  g: [
    ["To speak: itkallim vs 7aka", "Egyptian itkallim (batkallim, hakallimak = I'll call you). Levantine 7aka (b7ki, b7kiik = I call you). This one word will out you instantly, so keep them apart!",
      [["Can I speak to Mona?", "ممكن أكلم منى؟ — mumkin akallim Mona?", "فيني إحكي مع لينا؟ — fiini i7ki ma3 Lina?"]]],
    ["Object endings: you, me, him", "Stick -ak (you, man), -ik (you, woman), -ni (me), -u / -o (him) onto the verb: kallimni, hakallimak; 7kiini, b7kiik.",
      [["Call me tomorrow", "كلمني بكرة — kallimni bukra", "دقلي بكرا — di22li bukra"]]],
    ["Present continuous: I can't hear (right now)", "Egyptians use the plain bi- form (mish saam3ak / mish basma3ak). Levantines add 3am for right now: ma 3am bisma3ak. More on 3am on Day 26.",
      [["I can't hear you well", "مش سامعك كويس — mish saam3ak kwayyis", "ما عم بسمعك منيح — ma 3am bisma3ak mnii7"]]]
  ],
  b: [
    ["Hello? Who's this?", ["aloo, miin ma3aaya", "الو مين معايا"], ["aloo, miin ma3i", "الو مين معي"], ["hello-phone", "who-speaking"]],
    ["I can't hear you, speak up.", ["mish saam3ak, 3alli Sootak", "مش سامعك علي صوتك"], ["ma 3am bisma3ak, 3alli Sootak", "ما عم بسمعك علي صوتك"], ["cant-hear", "speak-up"]],
    ["The signal's bad, I'll call you back.", ["ish-shabaka wi7sha, hakallimak taani", "الشبكه وحشه هكلمك تاني"], ["it-taghTiye mish mnii7a, barja3 b7kiik", "التغطيه مش منيحه برجع بحكيك"], ["signal", "call-back"]],
    ["Why didn't you answer?", ["maraddetsh leeh", "ma raddetsh leeh", "ما ردتش ليه"], ["leesh ma raddeet", "ليش ما رديت"], ["no-answer"]],
    ["Send me a voice note.", ["ib3atli voys", "ابعتلي فويس"], ["ba3atli voys", "ib3atli voys", "بعتلي فويس", "ابعتلي فويس"], ["voice-note"]],
    ["Talk later, take care.", ["nitkallim ba3deen, khalli baalak min nafsak", "نتكلم بعدين خلي بالك من نفسك"], ["mni7ki ba3deen, diir baalak 3a-7aalak", "منحكي بعدين دير بالك عحالك"], ["talk-later", "take-care"]]
  ],
  scen: "Your friend phones you. The line is bad at first. Sort it out, find out why they're calling (they missed your call yesterday), make a quick plan and end the call warmly.",
  sp: {
    eg: [
      ["ألو؟ سامعني؟", "aloo? sam3ni?", "Hello? Can you hear me?", ["mish saam3ak", "aywa", "saam3ak", "مش سامعك", "ايوه", "سامعك", "3alli", "علي"], "mish saam3ak kwayyis, 3alli Sootak."],
      ["ما ردتش عليا امبارح ليه؟", "maraddetsh 3alayya imbaari7 leeh?", "Why didn't you answer me yesterday?", ["ma3lesh", "3ashaan", "kunt", "معلش", "عشان", "كنت", "il-baTTariyya", "البطاريه"], "ma3lesh, kunt fi igtimaa3."],
      ["ممكن تبعتلي العنوان؟", "mumkin tib3atli il-3inwaan?", "Can you send me the address?", ["akiid", "Haab3at", "hab3at", "Haaḍir", "حاضر", "اكيد", "هبعت", "ماشي", "maashi"], "akiid, hab3atu dilwa2ti."],
      ["البطارية عندي هتخلص!", "il-baTTariyya 3andi hatikhlaS!", "My battery's about to die!", ["hakallimak", "kallimni", "ib3atli", "هكلمك", "كلمني", "ابعتلي", "maashi", "ماشي"], "maashi, kallimni ba3deen."],
      ["يلا، سلام.", "yalla, salaam.", "OK, bye.", ["salaam", "khalli baalak", "سلام", "خلي بالك", "ma3a s-salaama", "مع السلامه"], "salaam, khalli baalak min nafsak."]
    ],
    lv: [
      ["ألو؟ عم تسمعني؟", "aloo? 3am tisma3ni?", "Hello? Can you hear me?", ["ma 3am bisma3ak", "ee", "3am bisma3ak", "ما عم بسمعك", "اي", "عم بسمعك", "3alli", "علي"], "ma 3am bisma3ak mnii7, 3alli Sootak."],
      ["ليش ما رديت علي مبارح؟", "leesh ma raddeet 3layyi mbaare7?", "Why didn't you answer me yesterday?", ["ma3leesh", "la2anno", "kint", "معليش", "لانو", "كنت", "il-baTTariyye", "البطاريه"], "ma3leesh, kint b-ijtimaa3."],
      ["فيك تبعتلي العنوان؟", "fiik tib3atli il-3inwaan?", "Can you send me the address?", ["akiid", "hala2", "ra7 ib3at", "اكيد", "هلق", "رح ابعت", "maashi", "ماشي"], "akiid, ra7 ib3ato hala2."],
      ["البطارية رح تخلص!", "il-baTTariyye ra7 tikhlaS!", "My battery's about to die!", ["b7kiik", "di22li", "ib3atli", "بحكيك", "دقلي", "ابعتلي", "maashi", "ماشي"], "maashi, di22li ba3deen."],
      ["يلا، باي.", "yalla, baay.", "OK, bye.", ["baay", "salaam", "diir baalak", "باي", "سلام", "دير بالك", "ma3 is-salaame", "مع السلامه"], "yalla baay, diir baalak 3a-7aalak."]
    ]
  },
  li: {
    eg: ["A call that keeps cutting out", [
      ["Mona", "ألو، سام؟ إنت فين؟ بكلمك من الصبح!", "aloo, Sam? inta feen? bakallimak min iS-Sub7!", "Hello, Sam? Where are you? I've been calling you since this morning!"],
      ["Sam", "ألو؟ مش سامعك كويس، الشبكة وحشة.", "aloo? mish saam3ik kwayyis, ish-shabaka wi7sha.", "Hello? I can't hear you well, the signal's bad."],
      ["Mona", "بقول: الحفلة اتأجلت لبكرة!", "ba2uul: il-7afla it2aggilit li-bukra!", "I'm saying: the party's been postponed to tomorrow!"],
      ["Sam", "آه، فهمت. ابعتيلي فويس بالتفاصيل.", "aah, fihimt. ib3atiili voys bit-tafaaSiil.", "Ah, got it. Send me a voice note with the details."],
      ["Mona", "حاضر. والبطارية بتاعتي هتخلص، هكلمك بالليل.", "7aaDir. wil-baTTariyya bitaa3ti hatikhlaS, hakallimak bil-leel.", "Sure. And my battery's dying, I'll call you tonight."],
      ["Sam", "ماشي، خلي بالك من نفسك. سلام!", "maashi, khalli baalik min nafsik. salaam!", "OK, take care. Bye!"]
    ], [["What's the news?", ["The party's moved to tomorrow", "The party's cancelled", "Mona is ill", "The party's tonight"]], ["What does Sam ask for?", ["A voice note with the details", "The address", "A call tomorrow", "Her new number"]], ["When will Mona call again?", ["Tonight", "Tomorrow", "In an hour", "At the party"]]]],
    lv: ["A call that keeps cutting out", [
      ["Lina", "ألو، سام؟ وينك؟ عم دقلك من الصبح!", "aloo, Sam? weenak? 3am di22lak min iS-Sub7!", "Hello, Sam? Where are you? I've been ringing you since this morning!"],
      ["Sam", "ألو؟ ما عم بسمعك منيح، التغطية مش منيحة.", "aloo? ma 3am bisma3ik mnii7, it-taghTiye mish mnii7a.", "Hello? I can't hear you well, the signal's bad."],
      ["Lina", "عم قلك: الحفلة تأجلت لبكرا!", "3am 2illak: il-7afle t2ajjalet la-bukra!", "I'm telling you: the party's been postponed to tomorrow!"],
      ["Sam", "آه، فهمت. بعتيلي فويس بالتفاصيل.", "aah, fhimt. ba3atiili voys bit-tafaaSiil.", "Ah, got it. Send me a voice note with the details."],
      ["Lina", "أكيد. والبطارية تبعي رح تخلص، بحكيك بالليل.", "akiid. wil-baTTariyye taba3i ra7 tikhlaS, b7kiik bil-leel.", "Sure. And my battery's dying, I'll call you tonight."],
      ["Sam", "ماشي، ديري بالك عحالك. باي!", "maashi, diiri baalik 3a-7aalik. baay!", "OK, take care. Bye!"]
    ], [["What's the news?", ["The party's moved to tomorrow", "The party's cancelled", "Lina is ill", "The party's tonight"]], ["\"b7kiik bil-leel\" means…", ["I'll call you tonight", "I'll see you tonight", "I spoke to you last night", "Call me tonight"]], ["\"it-taghTiye mish mnii7a\" means…", ["The signal's bad", "The battery's dead", "The line's busy", "The phone's broken"]]]]
  },
  pairs: [["Who's this?", "miin ma3aaya?", "miin ma3i?"], ["I can't hear you", "mish saam3ak", "ma 3am bisma3ak"], ["Call me", "kallimni", "di22li / 7kiini"], ["I'll call you back", "hakallimak taani", "barja3 b7kiik"], ["Talk later", "nitkallim ba3deen", "mni7ki ba3deen"], ["Take care", "khalli baalak min nafsak", "diir baalak 3a-7aalak"], ["my (battery)", "bitaa3ti", "taba3i"], ["Where are you?", "inta feen?", "weenak?"]],
  sounds: ["\"Possession\" words: Egyptian bitaa3 / bitaa3ti, Levantine taba3 / taba3i.", "itkallim vs 7aka: the single biggest giveaway on the phone.", "Levantine weenak? (where are you?) glues the ending onto ween."],
  sort: [["مين معايا؟", "miin ma3aaya?", "eg"], ["مين معي؟", "miin ma3i?", "lv"], ["دقلي", "di22li", "lv"], ["كلمني", "kallimni", "eg"], ["منحكي بعدين", "mni7ki ba3deen", "lv"], ["نتكلم بعدين", "nitkallim ba3deen", "eg"], ["تبعي", "taba3i", "lv"], ["بتاعتي", "bitaa3ti", "eg"], ["دير بالك", "diir baalak", "lv"], ["خلي بالك", "khalli baalak", "eg"]],
  sw: [["eg", "هكلمك تاني", "hakallimak taani", "I'll call you back", ["barja3 b7kiik", "برجع بحكيك"]], ["eg", "مش سامعك", "mish saam3ak", "I can't hear you", ["ma 3am bisma3ak", "ما عم بسمعك"]], ["lv", "دقلي", "di22li", "Ring me", ["kallimni", "كلمني"]], ["lv", "منحكي بعدين", "mni7ki ba3deen", "Talk later", ["nitkallim ba3deen", "نتكلم بعدين"]], ["eg", "خلي بالك من نفسك", "khalli baalak min nafsak", "Take care", ["diir baalak 3a-7aalak", "دير بالك عحالك", "diir baalak 3a 7aalak"]], ["lv", "مين معي؟", "miin ma3i?", "Who's this?", ["miin ma3aaya", "مين معايا"]]],
  extra: ["Record a 30-second voice note in Egyptian telling a friend your plans for tomorrow. Then the same in Levantine.", "Role-play a call with a terrible signal with your AI partner.", "Every time your phone rings today, think \"aloo, miin ma3aaya?\" / \"miin ma3i?\""]
});

arDef(20, {
  title: "Health, the body and the doctor",
  goal: "Say what hurts, describe symptoms, and get through a visit to the doctor or pharmacy.",
  targets: ["Name 10 body parts", "Say what hurts and since when", "Describe a cold, fever or cough", "Understand basic doctor's advice"],
  v: [
    ["head", "Head", "راس", "raas", "راس", "raas", "My head: raasi."],
    ["stomach", "Stomach", "بطن", "baTn", "بطن", "baTn", "My stomach: baTni."],
    ["back", "Back", "ضهر", "Dahr", "ضهر", "Dahr", ""],
    ["throat", "Throat", "زور", "zoor", "حلق", "7al2", ""],
    ["tooth", "Tooth", "سنة", "sinna", "سن", "sinn", ""],
    ["hand", "Hand / arm", "إيد", "iid", "إيد", "iid", "Also means arm in everyday speech."],
    ["leg", "Leg / foot", "رجل", "rigl", "إجر", "ijr", "Egyptian g again, and a different word in the Levant."],
    ["eye", "Eye", "عين", "3een", "عين", "3ein", ""],
    ["hurts", "My … hurts", "… وجعاني", "… waga3aani", "… عم توجعني", "… 3am twaj3ni", "Egyptian: raasi waga3aani. Levantine: raasi 3am yuuja3ni (masc.), iidi 3am twaj3ni (fem.)."],
    ["fever", "Fever / temperature", "سخونية", "sukhuniyya", "حرارة", "7araara", ""],
    ["a-cold", "A cold", "برد", "bard", "رشح", "rash7", "Egyptian: 3andi bard. Levantine: 3andi rash7."],
    ["cough", "Cough", "كحة", "ka77a", "سعلة", "sa3le", ""],
    ["doctor", "Doctor", "دكتور", "doktoor", "دكتور", "doktoor", "Levantines also say 7akiim."],
    ["medicine", "Medicine", "دوا", "dawa", "دوا", "dawa", ""],
    ["appointment", "Appointment", "معاد", "ma3aad", "موعد", "maw3ed", ""],
    ["since-when", "Since when?", "من إمتى؟", "min imta?", "من أيمتى؟", "min aymta?", ""],
    ["rest", "Rest!", "ارتاح", "irtaa7", "ارتاح", "rtaa7", ""],
    ["better", "I'm better now", "أنا أحسن دلوقتي", "ana a7san dilwa2ti", "أنا أحسن هلق", "ana a7san hala2", ""]
  ],
  g: [
    ["It hurts: waga3 / wija3", "Egyptian: the body part + waga3aani (it hurts me): baTni waga3aani. Levantine: + 3am yuuja3ni / twaj3ni (right now): baTni 3am yuuja3ni.",
      [["My throat hurts", "زوري وجعني — zoori waga3ni", "حلقي عم يوجعني — 7al2i 3am yuuja3ni"]]],
    ["I've got…: 3andi", "Illnesses use 3andi (I have): 3andi bard / rash7, 3andi sukhuniyya / 7araara, 3andi ka77a / sa3le.",
      [["I've got a cold and a cough", "عندي برد وكحة — 3andi bard w ka77a", "عندي رشح وسعلة — 3andi rash7 w sa3le"]]],
    ["Since when? min / ba2aali / Sarli", "min imbaari7 / min mbaare7 (since yesterday), or reuse Day 15: ba2aali yoomeen / Sarli yoomeen ta3baan = I've been ill for two days.",
      [["I've been ill for three days", "بقالي تلات أيام تعبان — ba2aali talat ayyaam ta3baan", "صرلي تلت أيام تعبان — Sarli tlett iyyaam ta3baan"]]]
  ],
  b: [
    ["My head hurts.", ["raasi waga3aani", "raasi waga3ni", "راسي وجعاني", "راسي وجعني"], ["raasi 3am yuuja3ni", "راسي عم يوجعني"], ["head", "hurts"]],
    ["I've got a cold and a fever.", ["3andi bard w sukhuniyya", "عندي برد وسخونيه"], ["3andi rash7 w 7araara", "عندي رشح وحراره"], ["a-cold", "fever"]],
    ["Since when?", ["min imta", "من امتى"], ["min aymta", "من ايمتى"], ["since-when"]],
    ["I need medicine for a cough.", ["me7taag dawa lil-ka77a", "ma7taag dawa lil-ka77a", "محتاج دوا للكحه"], ["bi7taaj dawa lal-sa3le", "baddi dawa lal-sa3le", "بحتاج دوا للسعله", "بدي دوا للسعله"], ["need", "medicine", "cough"]],
    ["I've got an appointment with the doctor tomorrow.", ["3andi ma3aad ma3a d-doktoor bukra", "3andi ma3aad 3and id-doktoor bukra", "عندي معاد مع الدكتور بكره"], ["3andi maw3ed ma3 id-doktoor bukra", "3andi maw3ed 3ind id-doktoor bukra", "عندي موعد مع الدكتور بكرا"], ["appointment", "doctor", "tomorrow"]],
    ["I'm better now, thank God.", ["ana a7san dilwa2ti, il-7amdu lillaah", "ana a7san dilwa2ti il-7amdu lillah", "انا احسن دلوقتي الحمد لله"], ["ana a7san hala2, il-7amdilla", "ana a7san hala2 il-7amdilla", "انا احسن هلق الحمدلله"], ["better"]]
  ],
  scen: "You're at the doctor's (your AI partner is the doctor). Explain what's wrong, where it hurts, since when, and answer their questions. Then repeat back what they tell you to do.",
  sp: {
    eg: [
      ["مالك؟ إيه اللي تاعبك؟", "maalak? eh illi taa3bak?", "What's wrong? What's bothering you?", ["waga3aani", "waga3ni", "3andi", "وجعاني", "وجعني", "عندي"], "raasi waga3aani w 3andi sukhuniyya."],
      ["من إمتى؟", "min imta?", "Since when?", ["min", "ba2aali", "imbaari7", "من", "بقالي", "امبارح", "yoom", "يوم"], "min imbaari7 bil-leel."],
      ["عندك كحة؟", "3andak ka77a?", "Have you got a cough?", ["aywa", "la2", "ka77a", "ايوه", "لا", "كحه", "shwayya", "شويه"], "aywa, 3andi ka77a shwayya."],
      ["خد الدوا ده مرتين في اليوم وارتاح.", "khud id-dawa da marriteen fil-yoom w irtaa7.", "Take this medicine twice a day and rest.", ["7aaDir", "shukran", "marriteen", "حاضر", "شكرا", "مرتين", "maashi", "ماشي"], "7aaDir, marriteen fil-yoom. shukran ya doktoor."],
      ["عامل إيه النهارده؟", "3aamil eh innahaarda?", "How are you today?", ["a7san", "il-7amdu", "احسن", "الحمد", "ta3baan", "تعبان"], "a7san shwayya, il-7amdu lillaah."]
    ],
    lv: [
      ["شو بك؟ شو عم يوجعك؟", "shu bak? shu 3am yuuja3ak?", "What's wrong? What's hurting?", ["3am yuuja3ni", "3am twaj3ni", "3andi", "عم يوجعني", "عم توجعني", "عندي"], "raasi 3am yuuja3ni w 3andi 7araara."],
      ["من أيمتى؟", "min aymta?", "Since when?", ["min", "Sarli", "mbaare7", "من", "صرلي", "مبارح", "yoom", "يوم"], "min mbaare7 bil-leel."],
      ["عندك سعلة؟", "3andak sa3le?", "Have you got a cough?", ["ee", "la2", "sa3le", "اي", "لا", "سعله", "shway", "شوي"], "ee, 3andi sa3le shway."],
      ["خود هالدوا مرتين باليوم وارتاح.", "khood had-dawa marrteen bil-yoom w rtaa7.", "Take this medicine twice a day and rest.", ["tikram", "shukran", "marrteen", "تكرم", "شكرا", "مرتين", "maashi", "ماشي", "merci", "ميرسي"], "tikram, marrteen bil-yoom. merci doktoor."],
      ["كيفك اليوم؟", "kiifak il-yoom?", "How are you today?", ["a7san", "il-7amdilla", "احسن", "الحمدلله", "ta3baan", "تعبان"], "a7san shway, il-7amdilla."]
    ]
  },
  li: {
    eg: ["At the clinic", [
      ["Doctor", "أهلا. خير؟ مالك؟", "ahlan. kheer? maalak?", "Hello. What's up? What's wrong?"],
      ["Sam", "عندي برد جامد، وزوري وجعني.", "3andi bard gaamid, w zoori waga3ni.", "I've got a bad cold, and my throat hurts."],
      ["Doctor", "من إمتى؟ وعندك سخونية؟", "min imta? w 3andak sukhuniyya?", "Since when? And do you have a temperature?"],
      ["Sam", "بقالي يومين. وسخونية شوية بالليل.", "ba2aali yoomeen. w sukhuniyya shwayya bil-leel.", "For two days. And a bit of a fever at night."],
      ["Doctor", "مفيش حاجة خطيرة. خد الدوا ده تلات مرات في اليوم، واشرب مية كتير.", "mafiish 7aaga khaTiira. khud id-dawa da talat marraat fil-yoom, w ishrab mayya kitiir.", "Nothing serious. Take this medicine three times a day, and drink lots of water."],
      ["Sam", "حاضر. شكرا يا دكتور.", "7aaDir. shukran ya doktoor.", "Will do. Thanks, doctor."]
    ], [["What hurts?", ["His throat", "His head", "His stomach", "His back"]], ["How long has he been ill?", ["Two days", "A week", "Since this morning", "Three days"]], ["How often should he take the medicine?", ["Three times a day", "Twice a day", "Once a day", "Before sleep"]]]],
    lv: ["At the clinic", [
      ["Doctor", "أهلا. خير؟ شو بك؟", "ahla. kheer? shu bak?", "Hello. What's up? What's wrong?"],
      ["Sam", "عندي رشح، وحلقي عم يوجعني كتير.", "3andi rash7, w 7al2i 3am yuuja3ni ktiir.", "I've got a bad cold, and my throat hurts."],
      ["Doctor", "من أيمتى؟ وعندك حرارة؟", "min aymta? w 3andak 7araara?", "Since when? And do you have a temperature?"],
      ["Sam", "صرلي يومين. وشوية حرارة بالليل.", "Sarli yoomeen. w shwayyet 7araara bil-leel.", "For two days. And a bit of a fever at night."],
      ["Doctor", "ما في شي خطير. خود هالدوا تلت مرات باليوم، واشرب مي كتير.", "ma fi shi khaTiir. khood had-dawa tlett marraat bil-yoom, w shrab mayy ktiir.", "Nothing serious. Take this medicine three times a day, and drink lots of water."],
      ["Sam", "تكرم. شكرا دكتور.", "tikram. shukran doktoor.", "Will do. Thanks, doctor."]
    ], [["\"7al2i 3am yuuja3ni\" means…", ["My throat hurts", "My head hurts", "I have a cough", "I'm hot"]], ["\"Sarli yoomeen\" means…", ["For two days", "In two days", "Two days ago", "Every two days"]], ["How often should he take the medicine?", ["Three times a day", "Twice a day", "Once a day", "Before sleep"]]]]
  },
  pairs: [["It hurts me", "waga3ni", "3am yuuja3ni"], ["throat", "zoor", "7al2"], ["leg", "rigl", "ijr"], ["a cold", "bard", "rash7"], ["fever", "sukhuniyya", "7araara"], ["cough", "ka77a", "sa3le"], ["appointment", "ma3aad", "maw3ed"], ["water", "mayya", "mayy"], ["Will do! (polite yes)", "7aaDir", "tikram"]],
  sounds: ["Egyptian 7aaDir vs Levantine tikram: the polite \"right away / will do\".", "Egyptian g in rigl; Levantine has a different word, ijr.", "Levantine 3am + verb for pain that's happening now."],
  sort: [["رشح", "rash7", "lv"], ["برد", "bard", "eg"], ["سعلة", "sa3le", "lv"], ["كحة", "ka77a", "eg"], ["إجر", "ijr", "lv"], ["رجل", "rigl", "eg"], ["تكرم", "tikram", "lv"], ["حاضر", "7aaDir", "eg"], ["عم يوجعني", "3am yuuja3ni", "lv"], ["سخونية", "sukhuniyya", "eg"]],
  sw: [["eg", "عندي برد", "3andi bard", "I've got a cold", ["3andi rash7", "عندي رشح"]], ["eg", "عندي كحة", "3andi ka77a", "I've got a cough", ["3andi sa3le", "عندي سعله"]], ["lv", "حلقي عم يوجعني", "7al2i 3am yuuja3ni", "My throat hurts", ["zoori waga3ni", "zoori waga3aani", "زوري وجعني"]], ["lv", "تكرم", "tikram", "Will do", ["7aaDir", "حاضر"]], ["eg", "سخونية", "sukhuniyya", "Fever", ["7araara", "حراره"]], ["lv", "عندي موعد", "3andi maw3ed", "I've got an appointment", ["3andi ma3aad", "عندي معاد"]]],
  extra: ["Point at ten parts of your body and name them in both dialects.", "Role-play a pharmacy visit with your AI partner: explain, ask for medicine, ask how to take it.", "Tomorrow is the Week 3 exam. Re-read your mistake log tonight."]
});

arDef(22, {
  title: "Home, describing things and comparing",
  goal: "Describe your home and things around you, and compare them: bigger, better, the same as.",
  targets: ["Describe your home room by room", "Use 10 describing words with the right ending", "Compare two things with a- … min", "Say \"like / the same as\" in both dialects"],
  v: [
    ["house", "House / home", "بيت", "beet", "بيت", "beet", ""],
    ["flat", "Flat", "شقة", "sha22a", "شقة", "sha22a", "In the Levant beet is used for a flat too."],
    ["room", "Room", "أوضة", "ooDa", "غرفة", "ghurfe", "Many Levantines also say 2uuDa."],
    ["kitchen", "Kitchen", "مطبخ", "maTbakh", "مطبخ", "maTbakh", ""],
    ["bathroom", "Bathroom", "حمام", "7ammaam", "حمام", "7ammaam", ""],
    ["fridge", "Fridge", "تلاجة", "tallaaga", "براد", "barraad", ""],
    ["window", "Window", "شباك", "shibbaak", "شباك", "shebbaak", ""],
    ["big", "Big", "كبير", "kibiir", "كبير", "kbiir", "", ["كبيرة", "kibiira", "كبيرة", "kbiire"]],
    ["small", "Small", "صغير", "Sughayyar", "زغير", "zghiir", "Levantine zghiir with a z!", ["صغيرة", "Sughayyara", "زغيرة", "zghiire"]],
    ["new", "New", "جديد", "gidiid", "جديد", "jdiid", "", ["جديدة", "gidiida", "جديدة", "jdiide"]],
    ["old-thing", "Old (things)", "قديم", "2adiim", "قديم", "2adiim", "", ["قديمة", "2adiima", "قديمة", "2adiime"]],
    ["clean", "Clean", "نضيف", "niDiif", "نضيف", "nDiif", ""],
    ["comfy", "Comfortable", "مريح", "murii7", "مريح", "mrii7", ""],
    ["rent", "Rent", "إيجار", "iigaar", "أجار", "2ajaar", ""],
    ["bigger-than", "Bigger than", "أكبر من", "akbar min", "أكبر من", "akbar min", "a- pattern + min (Day 16)."],
    ["better-than", "Better than", "أحسن من", "a7san min", "أحسن من", "a7san min", ""],
    ["like-as", "Like / the same as", "زي", "zayy", "متل", "mitl", "A big marker: zayy is Egyptian, mitl is Levantine."],
    ["same", "The same", "زي بعض", "zayy ba3D", "متل بعض", "mitl ba3D", "Literally \"like each other\"."]
  ],
  g: [
    ["Adjectives follow and agree", "The adjective comes after the noun and takes -a (Egypt) / -e or -a (Levant) for feminine nouns: sha22a kibiira / sha22a kbiire, beet kibiir / beet kbiir.",
      [["A small new flat", "شقة صغيرة جديدة — sha22a Sughayyara gidiida", "شقة زغيرة جديدة — sha22a zghiire jdiide"]]],
    ["Comparing: a- … min", "Bigger, smaller, older: put the root in the a- pattern and add min: kibiir → akbar min, Sughayyar → aSghar min, 2adiim → a2dam min. It never changes for gender.",
      [["My room is smaller than yours", "أوضتي أصغر من أوضتك — ooDti aSghar min ooDtak", "غرفتي أزغر من غرفتك — ghurfti azghar min ghurftak"]]],
    ["Like: zayy vs mitl", "zayy (Egypt) and mitl (Levant) both mean like / as. Add endings: zayyi / mitli (like me), zayyak / mitlak (like you).",
      [["It's just like my house", "زي بيتي بالظبط — zayy beeti bi-ZZabT", "متل بيتي بالزبط — mitl beeti bizZabT"]]]
  ],
  b: [
    ["My flat is small but comfortable.", ["sha22iti Sughayyara bass muriiHa", "sha22iti Sughayyara bass murii7a", "شقتي صغيره بس مريحه"], ["sha22ti zghiire bass mrii7a", "beeti zghiir bass mrii7", "شقتي زغيره بس مريحه"], ["flat", "small", "comfy"]],
    ["The kitchen is bigger than the room.", ["il-maTbakh akbar min il-ooDa", "المطبخ اكبر من الاوضه"], ["il-maTbakh akbar min il-ghurfe", "المطبخ اكبر من الغرفه"], ["kitchen", "bigger-than", "room"]],
    ["This is better than that.", ["da a7san min da", "ده احسن من ده"], ["haad a7san min haadaak", "hayda a7san min haydaak", "هاد احسن من هداك", "هيدا احسن من هيداك"], ["better-than"]],
    ["It's like my house.", ["zayy beeti", "زي بيتي"], ["mitl beeti", "متل بيتي"], ["like-as", "house"]],
    ["The rent is very expensive.", ["il-iigaar gaali awi", "الايجار غالي اوي"], ["il-2ajaar ktiir ghaali", "il-2ajaar ghaali ktiir", "الاجار كتير غالي"], ["rent", "expensive"]],
    ["They're the same.", ["zayy ba3D", "humma zayy ba3D", "زي بعض"], ["mitl ba3D", "hinne mitl ba3D", "متل بعض"], ["same"]]
  ],
  scen: "A friend wants to know about where you live. Give them a tour of your home out loud: every room, what it's like, what's bigger or better than your last place, and what you'd change.",
  sp: {
    eg: [
      ["ساكن في بيت ولا شقة؟", "saakin fi beet walla sha22a?", "Do you live in a house or a flat?", ["sha22a", "beet", "شقه", "بيت"], "saakin fi sha22a Sughayyara."],
      ["فيها كام أوضة؟", "fiiha kaam ooDa?", "How many rooms does it have?", ["ooDa", "ooDteen", "اوضه", "اوضتين", "talat", "تلات"], "fiiha ooDteen w maTbakh w 7ammaam."],
      ["إيه أحلى حاجة في بيتك؟", "eh a7la 7aaga fi beetak?", "What's the best thing about your home?", ["a7la", "احلى", "ish-shibbaak", "il-maTbakh", "الشباك", "المطبخ", "murii7", "مريح"], "a7la 7aaga ish-shibbaak il-kibiir."],
      ["البيت الجديد أحسن من القديم؟", "il-beet ig-gidiid a7san min il-2adiim?", "Is the new place better than the old one?", ["a7san", "احسن", "aSghar", "akbar", "اصغر", "اكبر", "zayy", "زي"], "aywa a7san, bass aSghar shwayya."],
      ["الإيجار غالي؟", "il-iigaar gaali?", "Is the rent expensive?", ["gaali", "rikhiiS", "غالي", "رخيص", "awi", "اوي"], "gaali awi, zayy kull 7aaga!"]
    ],
    lv: [
      ["ساكن ببيت ولا بشقة؟", "saaken b-beet willa b-sha22a?", "Do you live in a house or a flat?", ["sha22a", "beet", "شقه", "بيت"], "saaken b-sha22a zghiire."],
      ["قديش فيها غرف؟", "addeesh fiiha ghuraf?", "How many rooms does it have?", ["ghurfe", "ghurftein", "غرفه", "غرفتين", "tlett", "تلت"], "fiiha ghurftein w maTbakh w 7ammaam."],
      ["شو أحلى شي ببيتك؟", "shu a7la shi b-beetak?", "What's the best thing about your home?", ["a7la", "احلى", "ish-shebbaak", "il-maTbakh", "الشباك", "المطبخ", "mrii7", "مريح"], "a7la shi ish-shebbaak il-kbiir."],
      ["البيت الجديد أحسن من القديم؟", "il-beet ij-jdiid a7san min il-2adiim?", "Is the new place better than the old one?", ["a7san", "احسن", "azghar", "akbar", "ازغر", "اكبر", "mitl", "متل"], "ee a7san, bass azghar shway."],
      ["الأجار غالي؟", "il-2ajaar ghaali?", "Is the rent expensive?", ["ghaali", "rkhiiS", "غالي", "رخيص", "ktiir", "كتير"], "ktiir ghaali, mitl kill shi!"]
    ]
  },
  li: {
    eg: ["Mona's new flat", [
      ["Sam", "مبروك الشقة الجديدة! عاملة إزاي؟", "mabruuk ish-sha22a ig-gidiida! 3amla izzaay?", "Congrats on the new flat! What's it like?"],
      ["Mona", "شكرا يا سام. أكبر من القديمة بكتير!", "shukran ya Sam. akbar min il-2adiima bi-kitiir!", "Thank you. It's much bigger than the old one!"],
      ["Sam", "فيها كام أوضة؟", "fiiha kaam ooDa?", "How many rooms has it got?"],
      ["Mona", "تلات أوض، ومطبخ كبير بشباك على النيل.", "talat uwaD, w maTbakh kibiir bi-shibbaak 3ala n-niil.", "Three rooms, and a big kitchen with a window onto the Nile."],
      ["Sam", "يا سلام! والإيجار؟", "ya salaam! wil-iigaar?", "Wow! And the rent?"],
      ["Mona", "غالي شوية، بس زي إيجار الشقة القديمة تقريبا.", "gaali shwayya, bass zayy iigaar ish-sha22a il-2adiima ta2riiban.", "A bit expensive, but almost the same as the old flat's rent."]
    ], [["How is the new flat compared to the old?", ["Much bigger", "Smaller", "The same size", "Older"]], ["What can you see from the kitchen?", ["The Nile", "The sea", "A park", "The street"]], ["What about the rent?", ["About the same as before", "Much cheaper", "Twice as much", "It's free"]]]],
    lv: ["Lina's new flat", [
      ["Sam", "مبروك الشقة الجديدة! كيفها؟", "mabruuk ish-sha22a ij-jdiide! kiifa?", "Congrats on the new flat! What's it like?"],
      ["Lina", "الله يبارك فيك. أكبر من القديمة بكتير!", "alla ybaarik fiik. akbar min il-2adiime b-ktiir!", "Thank you. It's much bigger than the old one!"],
      ["Sam", "قديش فيها غرف؟", "addeesh fiiha ghuraf?", "How many rooms has it got?"],
      ["Lina", "تلت غرف، ومطبخ كبير بشباك عالبحر.", "tlett ghuraf, w maTbakh kbiir b-shebbaak 3al-ba7r.", "Three rooms, and a big kitchen with a window onto the sea."],
      ["Sam", "يا سلام! والأجار؟", "ya salaam! wil-2ajaar?", "Wow! And the rent?"],
      ["Lina", "غالي شوي، بس تقريبا متل أجار الشقة القديمة.", "ghaali shway, bass ta2riiban mitl 2ajaar ish-sha22a il-2adiime.", "A bit expensive, but almost the same as the old flat's rent."]
    ], [["\"akbar min il-2adiime b-ktiir\" means…", ["Much bigger than the old one", "A bit older", "Much smaller", "As big as before"]], ["What can you see from the kitchen?", ["The sea", "The Nile", "A park", "The street"]], ["\"mitl\" means…", ["Like / the same as", "More than", "Without", "Next to"]]]]
  },
  pairs: [["room", "ooDa", "ghurfe"], ["fridge", "tallaaga", "barraad"], ["small", "Sughayyar", "zghiir"], ["new", "gidiid", "jdiid"], ["rent", "iigaar", "2ajaar"], ["like / as", "zayy", "mitl"], ["How is it? (fem.)", "3amla izzaay?", "kiifa?"], ["this", "da / di", "haad / hayda"]],
  sounds: ["zayy vs mitl: one tiny word that tells people where you learned.", "Egyptian S in Sughayyar, Levantine z in zghiir.", "\"This\": Egyptian da / di after the noun (il-beet da); Levantine haad / hayda before it (haad il-beet)."],
  sort: [["زي بعض", "zayy ba3D", "eg"], ["متل بعض", "mitl ba3D", "lv"], ["براد", "barraad", "lv"], ["تلاجة", "tallaaga", "eg"], ["غرفة زغيرة", "ghurfe zghiire", "lv"], ["أوضة صغيرة", "ooDa Sughayyara", "eg"], ["البيت ده", "il-beet da", "eg"], ["هالبيت", "hal-beet", "lv"], ["إيجار", "iigaar", "eg"], ["أجار", "2ajaar", "lv"]],
  sw: [["eg", "زي بيتي", "zayy beeti", "Like my house", ["mitl beeti", "متل بيتي"]], ["eg", "التلاجة", "it-tallaaga", "The fridge", ["il-barraad", "البراد"]], ["lv", "غرفة زغيرة", "ghurfe zghiire", "A small room", ["ooDa Sughayyara", "اوضه صغيره"]], ["lv", "متل بعض", "mitl ba3D", "The same", ["zayy ba3D", "زي بعض"]], ["eg", "الشقة دي", "ish-sha22a di", "This flat", ["hash-sha22a", "هالشقه", "haadi ish-sha22a", "hayde ish-sha22a"]], ["lv", "الأجار غالي", "il-2ajaar ghaali", "The rent is expensive", ["il-iigaar gaali", "الايجار غالي"]]],
  extra: ["Walk round your home naming every room and three things in it, in one dialect, then the other.", "Compare your home now with your last one: five sentences with a- … min.", "Ask your AI partner to describe their dream home and compare it with yours."]
});

arDef(23, {
  title: "Opinions: I think, I agree, I don't",
  goal: "Give your opinion, agree and disagree politely, and ask what others think.",
  targets: ["Say what you think in both dialects", "Agree: you're right, exactly", "Disagree politely and give a reason", "Ask \"what do you think?\" and keep the discussion going"],
  v: [
    ["i-think", "I think that…", "أنا شايف إن …", "ana shaayif inn …", "بظن إنو …", "bZunn inno …", "Egyptians \"see\" an opinion: shaayif / shayfa. Levantines also say ana shaayef inno.", ["أنا شايفة إن …", "ana shayfa inn …", "بظن إنو …", "bZunn inno …"]],
    ["opinion-q", "What do you think?", "إيه رأيك؟", "eh ra2yak?", "شو رأيك؟", "shu ra2yak?", "To a woman: ra2yik."],
    ["my-opinion", "In my opinion", "في رأيي", "fi ra2yi", "برأيي", "b-ra2yi", ""],
    ["agree", "I agree with you", "أنا معاك", "ana ma3aak", "أنا معك", "ana ma3ak", "Literally \"I'm with you\". To a woman: ma3aaki / ma3ik."],
    ["youre-right", "You're right", "عندك حق", "3andak 7a22", "معك حق", "ma3ak 7a22", "Egyptian \"you have right\", Levantine \"with you is right\"."],
    ["exactly", "Exactly", "بالظبط", "bi-ZZabT", "بالزبط", "bizZabT", ""],
    ["disagree", "I don't agree", "مش معاك", "mish ma3aak", "مش معك", "mish ma3ak", "Soften with: ma3lesh / ma3leesh, bass…"],
    ["dont-think", "I don't think so", "ما أظنش", "ma-Zunnish", "ما بظن", "ma bZunn", ""],
    ["not-sure", "I'm not sure", "مش متأكد", "mish mit2akkid", "مش متأكد", "mish m2akkad", "", ["مش متأكدة", "mish mit2akkida", "مش متأكدة", "mish m2akkade"]],
    ["depends", "It depends", "على حسب", "3ala 7asab", "حسب", "7asab", ""],
    ["true", "That's true / right", "صح", "Sa77", "صح", "Sa77", ""],
    ["wrong", "That's wrong", "غلط", "ghalaT", "غلط", "ghalaT", ""],
    ["honestly", "Honestly", "بصراحة", "bi-Saraa7a", "بصراحة", "b-Saraa7a", ""],
    ["other-hand", "But on the other hand", "بس من ناحية تانية", "bass min na7ya tanya", "بس من جهة تانية", "bass min jihha tenye", ""],
    ["important", "Important", "مهم", "muhimm", "مهم", "mhimm", ""],
    ["no-way", "No way! / That's not true!", "مستحيل!", "musta7iil!", "مستحيل!", "mista7iil!", ""]
  ],
  g: [
    ["I think that… inn / inno", "The clause after think uses inn (Egypt) or inno (Levant): ana shaayif inn il-film 7ilw / bZunn inno il-film 7ilu. Add endings for he / she: innu, innaha / inno, inna.",
      [["I think it's expensive", "أنا شايف إنه غالي — ana shaayif innu gaali", "بظن إنو غالي — bZunn inno ghaali"]]],
    ["Agreeing and disagreeing", "Agree: 3andak 7a22 / ma3ak 7a22, bi-ZZabT / bizZabT. Disagree softly: ma3lesh, bass… / ma3leesh, bass… then your reason with 3ashaan / la2anno.",
      [["Sorry, but I don't agree, because it's too expensive", "معلش، بس مش معاك عشان غالي أوي — ma3lesh, bass mish ma3aak 3ashaan gaali awi", "معليش، بس مش معك لأنو كتير غالي — ma3leesh, bass mish ma3ak la2anno ktiir ghaali"]]],
    ["Giving both sides", "Use min na7ya… w min na7ya tanya / min jihha… w min jihha tenye (on one hand… on the other).",
      [["On one hand it's cheap, on the other it's far", "من ناحية رخيص، ومن ناحية تانية بعيد — min na7ya rikhiiS, w min na7ya tanya bi3iid", "من جهة رخيص، ومن جهة تانية بعيد — min jihha rkhiiS, w min jihha tenye b3iid"]]]
  ],
  b: [
    ["What do you think? (to a man)", ["eh ra2yak", "ايه رايك", "ايه رأيك"], ["shu ra2yak", "شو رايك", "شو رأيك"], ["opinion-q"]],
    ["You're right, exactly.", ["3andak 7a22, bi-ZZabT", "3andak 7a22 bizZabT", "عندك حق بالظبط"], ["ma3ak 7a22, bizZabT", "معك حق بالزبط"], ["youre-right", "exactly"]],
    ["I think that Cairo is better.", ["ana shaayif inn il-qaahira a7san", "ana shaayif inn maSr a7san", "ana shayfa inn il-qaahira a7san", "انا شايف ان القاهره احسن"], ["bZunn inno il-qaahira a7san", "bZunn inno l-qaahira a7san", "بظن انو القاهره احسن"], ["i-think", "better-than"]],
    ["Honestly, I don't agree.", ["bi-Saraa7a, mish ma3aak", "bi-Saraa7a ana mish ma3aak", "بصراحه مش معاك"], ["b-Saraa7a, mish ma3ak", "b-Saraa7a ana mish ma3ak", "بصراحه مش معك"], ["honestly", "disagree"]],
    ["I'm not sure, it depends.", ["mish mit2akkid, 3ala 7asab", "mish mit2akkida, 3ala 7asab", "مش متأكد على حسب"], ["mish m2akkad, 7asab", "mish m2akkade, 7asab", "مش متأكد حسب"], ["not-sure", "depends"]],
    ["In my opinion, family is more important.", ["fi ra2yi il-3eela ahamm", "fi ra2yi il-3eela muhimma aktar", "في رايي العيله اهم"], ["b-ra2yi il-3eele ahamm", "b-ra2yi il-3eele mhimme aktar", "برايي العيله اهم"], ["my-opinion", "important"]]
  ],
  scen: "Your friend has strong opinions. They'll make statements about life, food, cities and football. Agree with some, disagree with others politely, and always say why. Then ask their opinion about something of yours.",
  sp: {
    eg: [
      ["أنا شايف إن القهوة أحسن من الشاي. إيه رأيك؟", "ana shaayif inn il-ahwa a7san min ish-shaay. eh ra2yak?", "I think coffee is better than tea. What do you think?", ["ma3aak", "3andak 7a22", "mish ma3aak", "ana shaayif", "معاك", "عندك حق", "مش معاك", "انا شايف"], "mish ma3aak, ana shaayif inn ish-shaay a7san."],
      ["القاهرة أحلى مدينة في الدنيا!", "il-qaahira a7la madiina fid-dunya!", "Cairo is the best city in the world!", ["ma3aak", "musta7iil", "mish", "3andak 7a22", "bi-Saraa7a", "معاك", "مستحيل", "مش", "عندك حق", "بصراحه"], "bi-Saraa7a 7ilwa, bass za7ma awi."],
      ["الشغل أهم من الفلوس؟", "ish-shughl ahamm min il-filuus?", "Is work more important than money?", ["fi ra2yi", "ana shaayif", "3ala 7asab", "mish mit2akkid", "في رايي", "انا شايف", "على حسب", "مش متأكد"], "fi ra2yi il-3eela ahamm min il-itneen."],
      ["العربي صعب، صح؟", "il-3arabi Sa3b, Sa77?", "Arabic is hard, right?", ["Sa77", "Sa3b", "sahl", "صح", "صعب", "سهل", "ma3aak", "معاك"], "Sa77, bass ba7ibbu awi."],
      ["إيه رأيك في الأفلام المصري؟", "eh ra2yak fil-aflaam il-maSri?", "What do you think of Egyptian films?", ["7ilwa", "ba7ibb", "fi ra2yi", "ana shaayif", "حلوه", "بحب", "في رايي", "انا شايف"], "ana shaayif innaha 7ilwa w dammaha khafiif."]
    ],
    lv: [
      ["بظن إنو القهوة أحسن من الشاي. شو رأيك؟", "bZunn inno il-2ahwe a7san min ish-shaay. shu ra2yak?", "I think coffee is better than tea. What do you think?", ["ma3ak", "ma3ak 7a22", "mish ma3ak", "bZunn", "معك", "معك حق", "مش معك", "بظن"], "mish ma3ak, bZunn inno ish-shaay a7san."],
      ["بيروت أحلى مدينة بالعالم!", "beeruut a7la madiine bil-3aalam!", "Beirut is the best city in the world!", ["ma3ak", "mista7iil", "mish", "ma3ak 7a22", "b-Saraa7a", "معك", "مستحيل", "مش", "معك حق", "بصراحه"], "b-Saraa7a 7ilwe, bass fiya 3aj2a ktiir."],
      ["الشغل أهم من المصاري؟", "ish-shighl ahamm min il-maSaari?", "Is work more important than money?", ["b-ra2yi", "bZunn", "7asab", "mish m2akkad", "برايي", "بظن", "حسب", "مش متأكد"], "b-ra2yi il-3eele ahamm min it-tneen."],
      ["العربي صعب، صح؟", "il-3arabi Sa3b, Sa77?", "Arabic is hard, right?", ["Sa77", "Sa3b", "sahl", "صح", "صعب", "سهل", "ma3ak", "معك"], "Sa77, bass b7ibbo ktiir."],
      ["شو رأيك بالمسلسلات السورية؟", "shu ra2yak bil-musalsalaat is-suuriyye?", "What do you think of Syrian TV series?", ["7ilwe", "b7ibb", "b-ra2yi", "bZunn", "حلوه", "بحب", "برايي", "بظن"], "bZunn inna ktiir 7ilwe."]
    ]
  },
  li: {
    eg: ["Which is better: Cairo or Alex?", [
      ["Kariim", "أنا شايف إن إسكندرية أحلى من القاهرة.", "ana shaayif inn iskandariyya a7la min il-qaahira.", "I think Alexandria is nicer than Cairo."],
      ["Mona", "بصراحة مش معاك. القاهرة فيها كل حاجة!", "bi-Saraa7a mish ma3aak. il-qaahira fiiha kull 7aaga!", "Honestly, I don't agree. Cairo has everything!"],
      ["Kariim", "عندك حق، بس زحمة أوي. إسكندرية فيها البحر.", "3andak 7a22, bass za7ma awi. iskandariyya fiiha il-ba7r.", "You're right, but it's so crowded. Alexandria has the sea."],
      ["Mona", "من ناحية البحر، ماشي. بس الشغل في القاهرة.", "min na7yit il-ba7r, maashi. bass ish-shughl fil-qaahira.", "As for the sea, fine. But the work is in Cairo."],
      ["Kariim", "إيه رأيك يا سام؟", "eh ra2yak ya Sam?", "What do you think, Sam?"],
      ["Sam", "على حسب! للشغل القاهرة، وللأجازة إسكندرية.", "3ala 7asab! lish-shughl il-qaahira, wil-agaaza iskandariyya.", "It depends! For work Cairo, for a holiday Alexandria."]
    ], [["What does Kariim prefer?", ["Alexandria", "Cairo", "Neither", "Both"]], ["What's Mona's main argument?", ["The work is in Cairo", "Cairo is cheaper", "Alexandria is too hot", "Her family is in Cairo"]], ["What's Sam's answer?", ["It depends", "Cairo, definitely", "Alexandria, definitely", "He doesn't know either"]]]],
    lv: ["Which is better: Beirut or Damascus?", [
      ["Raami", "بظن إنو بيروت أحلى من الشام.", "bZunn inno beeruut a7la min ish-shaam.", "I think Beirut is nicer than Damascus."],
      ["Lina", "بصراحة مش معك. الشام فيها تاريخ وأكل أطيب!", "b-Saraa7a mish ma3ak. ish-shaam fiiha taariikh w akl aTyab!", "Honestly, I don't agree. Damascus has history and tastier food!"],
      ["Raami", "معك حق بالأكل، بس بيروت عالبحر.", "ma3ak 7a22 bil-akl, bass beeruut 3al-ba7r.", "You're right about the food, but Beirut's on the sea."],
      ["Lina", "من جهة البحر، ماشي. بس الشام أرخص.", "min jihhet il-ba7r, maashi. bass ish-shaam arkhaS.", "As for the sea, fine. But Damascus is cheaper."],
      ["Raami", "شو رأيك يا سام؟", "shu ra2yak ya Sam?", "What do you think, Sam?"],
      ["Sam", "حسب! للأكل الشام، وللبحر بيروت.", "7asab! lal-akl ish-shaam, w lal-ba7r beeruut.", "It depends! For food Damascus, for the sea Beirut."]
    ], [["\"ish-shaam\" here means…", ["Damascus", "Lebanon", "The sea", "Jordan"]], ["What does Raami agree about?", ["Damascus has better food", "Damascus is cheaper", "Beirut is crowded", "Beirut is expensive"]], ["\"7asab!\" means…", ["It depends!", "Exactly!", "No way!", "Of course!"]]]]
  },
  pairs: [["What do you think?", "eh ra2yak?", "shu ra2yak?"], ["I think that", "ana shaayif inn", "bZunn inno"], ["You're right", "3andak 7a22", "ma3ak 7a22"], ["I agree", "ana ma3aak", "ana ma3ak"], ["exactly", "bi-ZZabT", "bizZabT"], ["I don't think so", "ma-Zunnish", "ma bZunn"], ["It depends", "3ala 7asab", "7asab"], ["money", "filuus", "maSaari"]],
  sounds: ["3andak 7a22 (Egypt) vs ma3ak 7a22 (Levant).", "Money: filuus in Egypt, maSaari in the Levant (Day 10).", "inn (Egypt) vs inno (Levant) after think and say."],
  sort: [["عندك حق", "3andak 7a22", "eg"], ["معك حق", "ma3ak 7a22", "lv"], ["بظن إنو", "bZunn inno", "lv"], ["أنا شايف إن", "ana shaayif inn", "eg"], ["على حسب", "3ala 7asab", "eg"], ["ما بظن", "ma bZunn", "lv"], ["ما أظنش", "ma-Zunnish", "eg"], ["شو رأيك؟", "shu ra2yak?", "lv"], ["إيه رأيك؟", "eh ra2yak?", "eg"], ["المصاري", "il-maSaari", "lv"]],
  sw: [["eg", "عندك حق", "3andak 7a22", "You're right", ["ma3ak 7a22", "معك حق"]], ["eg", "إيه رأيك؟", "eh ra2yak?", "What do you think?", ["shu ra2yak", "شو رايك"]], ["lv", "بظن إنو صح", "bZunn inno Sa77", "I think it's right", ["ana shaayif innu Sa77", "انا شايف انه صح"]], ["lv", "ما بظن", "ma bZunn", "I don't think so", ["ma-Zunnish", "مظنش", "ما اظنش"]], ["eg", "أنا معاك", "ana ma3aak", "I agree with you", ["ana ma3ak", "انا معك"]], ["lv", "حسب", "7asab", "It depends", ["3ala 7asab", "على حسب"]]],
  extra: ["Pick three hot takes (food, cities, sport) and argue both sides out loud.", "Ask your AI partner for their opinion on something and disagree politely at least twice.", "Every time you think \"I think…\" today, say it in Arabic: ana shaayif inn / bZunn inno."]
});

arDef(24, {
  title: "Travel and hotels",
  goal: "Get through an airport, book and check into a hotel, and sort out problems with your room.",
  targets: ["Book a room and ask the price per night", "Check in: reservation, passport, key", "Report a problem: the AC doesn't work", "Talk about a flight: delayed, on time"],
  v: [
    ["airport", "Airport", "المطار", "il-maTaar", "المطار", "il-maTaar", ""],
    ["flight", "Flight", "رحلة", "ri7la", "رحلة", "ri7le", "Also \"trip\"."],
    ["ticket", "Ticket", "تذكرة", "tazkara", "تذكرة", "tazkara", "Levantines also say bTaa2a."],
    ["passport", "Passport", "الباسبور", "il-basboor", "الباسبور", "il-basboor", "Formal: gawaaz is-safar / jawaaz is-safar."],
    ["hotel", "Hotel", "فندق", "fundu2", "أوتيل", "oteel", "Both words are understood in both places."],
    ["book", "I want to book", "عايز أحجز", "3aayiz a7giz", "بدي احجز", "baddi i7jez", ""],
    ["reservation", "I have a reservation", "عندي حجز", "3andi 7agz", "عندي حجز", "3andi 7ajz", "Egyptian g, Levantine j."],
    ["per-night", "How much is it a night?", "الليلة بكام؟", "il-leela bikaam?", "قديش الليلة؟", "addeesh il-leele?", ""],
    ["key", "Key", "مفتاح", "muftaa7", "مفتاح", "muftaa7", ""],
    ["ac", "Air conditioning", "التكييف", "it-takyiif", "المكيف", "il-mkayyef", ""],
    ["broken", "It's not working", "مش شغال", "mish shaghghaal", "معطل", "m3aTTal", "Levantines also say mish 3am yishtighel."],
    ["towel", "Towel", "فوطة", "fooTa", "منشفة", "manshafe", ""],
    ["delayed", "Delayed / late", "متأخرة", "mit2akhkhara", "متأخرة", "m2akhkhara", "About a flight (feminine)."],
    ["on-time", "On time", "في معادها", "fi mi3aadha", "عالوقت", "3al-wa2t", ""],
    ["luggage", "Luggage / bags", "الشنط", "ish-shunaT", "الشنط", "ish-shanaT", ""],
    ["visa", "Visa", "فيزا", "viiza", "فيزا", "viiza", ""],
    ["how-long-stay", "How long are you staying?", "قاعد قد إيه؟", "2aa3id 2add eh?", "قديش رح تضل؟", "addeesh ra7 tDall?", "Levantine Dall = stay / keep on."]
  ],
  g: [
    ["Polite asking: mumkin / fiini", "Egyptian mumkin + verb (mumkin a7giz?). Levantine fiini (can I) or mumkin: fiini i7jez? fiik tsaa3edni? (can you help me?)",
      [["Can I have another towel?", "ممكن فوطة تانية؟ — mumkin fooTa tanya?", "فيني آخد منشفة تانية؟ — fiini aakhod manshafe tenye?"]]],
    ["How much is it? bikaam / addeesh", "Egyptian bikaam? (for how much). Levantine addeesh? or b-addeesh?",
      [["How much is the room?", "الأوضة بكام؟ — il-ooDa bikaam?", "قديش الغرفة؟ — addeesh il-ghurfe?"]]],
    ["Problems: mish / ma 3am", "It doesn't work: mish shaghghaal (Egypt), m3aTTal or ma 3am yishtighel (Levant). There's no…: mafiish… / ma fi…",
      [["There's no hot water", "مفيش مية سخنة — mafiish mayya sukhna", "ما في مي سخنة — ma fi mayy sukhne"]]]
  ],
  b: [
    ["I have a reservation.", ["3andi 7agz", "عندي حجز"], ["3andi 7ajz", "عندي حجز"], ["reservation"]],
    ["How much is it a night?", ["il-leela bikaam", "الليله بكام"], ["addeesh il-leele", "b-addeesh il-leele", "قديش الليله"], ["per-night"]],
    ["I want to book a room for two nights.", ["3aayiz a7giz ooDa li-leelteen", "3ayza a7giz ooDa li-leelteen", "عايز احجز اوضه لليلتين"], ["baddi i7jez ghurfe la-leelteen", "بدي احجز غرفه لليلتين"], ["book", "room"]],
    ["The air conditioning isn't working.", ["it-takyiif mish shaghghaal", "التكييف مش شغال"], ["il-mkayyef m3aTTal", "il-mkayyef ma 3am yishtighel", "المكيف معطل"], ["ac", "broken"]],
    ["The flight is delayed.", ["ir-ri7la mit2akhkhara", "الرحله متأخره"], ["ir-ri7le m2akhkhara", "الرحله متأخره"], ["flight", "delayed"]],
    ["Here's my passport.", ["itfaDDal il-basboor", "اتفضل الباسبور", "da il-basboor bitaa3i"], ["tfaDDal il-basboor", "تفضل الباسبور", "haad il-basboor taba3i"], ["passport"]]
  ],
  scen: "You've just landed and arrived at your hotel. Your AI partner is the receptionist. Check in, ask the price and what's included, then come back down later because something in the room isn't working.",
  sp: {
    eg: [
      ["أهلا بيك! عندك حجز؟", "ahlan biik! 3andak 7agz?", "Welcome! Do you have a reservation?", ["7agz", "aywa", "la2", "حجز", "ايوه", "لا", "3aayiz", "عايز"], "aywa, 3andi 7agz b-ism Sam."],
      ["قاعد قد إيه؟", "2aa3id 2add eh?", "How long are you staying?", ["leela", "layaali", "usbuu3", "ليله", "ليالي", "اسبوع", "leelteen", "ليلتين"], "talat layaali."],
      ["ممكن الباسبور لو سمحت؟", "mumkin il-basboor law sama7t?", "Can I have your passport, please?", ["itfaDDal", "اتفضل", "aho", "اهو"], "itfaDDal."],
      ["كله تمام في الأوضة؟", "kullu tamaam fil-ooDa?", "Is everything OK in the room?", ["mish shaghghaal", "mafiish", "it-takyiif", "مش شغال", "مفيش", "التكييف", "tamaam", "تمام"], "la2, it-takyiif mish shaghghaal w mafiish fuwaT."],
      ["الرحلة كانت عاملة إزاي؟", "ir-ri7la kaanit 3amla izzaay?", "How was the flight?", ["kwayyisa", "Tawiila", "mit2akhkhara", "كويسه", "طويله", "متأخره", "tamaam", "تمام"], "kwayyisa, bass kaanit mit2akhkhara saa3teen."]
    ],
    lv: [
      ["أهلا وسهلا! عندك حجز؟", "ahla w sahla! 3andak 7ajz?", "Welcome! Do you have a reservation?", ["7ajz", "ee", "la2", "حجز", "اي", "لا", "baddi", "بدي"], "ee, 3andi 7ajz b-ism Sam."],
      ["قديش رح تضل؟", "addeesh ra7 tDall?", "How long are you staying?", ["leele", "layaali", "jim3a", "ليله", "ليالي", "جمعه", "leelteen", "ليلتين"], "tlett layaali."],
      ["فيني آخد الباسبور لو سمحت؟", "fiini aakhod il-basboor law sama7t?", "Can I take your passport, please?", ["tfaDDal", "تفضل", "akiid", "اكيد"], "akiid, tfaDDal."],
      ["كل شي تمام بالغرفة؟", "kill shi tamaam bil-ghurfe?", "Is everything OK in the room?", ["m3aTTal", "ma fi", "il-mkayyef", "معطل", "ما في", "المكيف", "tamaam", "تمام"], "la2, il-mkayyef m3aTTal w ma fi manaashef."],
      ["كيف كانت الرحلة؟", "kiif kaanet ir-ri7le?", "How was the flight?", ["mnii7a", "Tawiile", "m2akhkhara", "منيحه", "طويله", "متأخره", "tamaam", "تمام"], "mnii7a, bass kaanet m2akhkhara se3tein."]
    ]
  },
  li: {
    eg: ["Checking in, Cairo", [
      ["Receptionist", "مساء الخير، أهلا بيك. عندك حجز؟", "masaa2 il-kheer, ahlan biik. 3andak 7agz?", "Good evening, welcome. Do you have a reservation?"],
      ["Sam", "أيوه، باسم سام، تلات ليالي.", "aywa, b-ism Sam, talat layaali.", "Yes, under Sam, three nights."],
      ["Receptionist", "تمام. الباسبور لو سمحت. الفطار من سبعة لعشرة.", "tamaam. il-basboor law sama7t. il-fiTaar min sab3a li-3ashara.", "Fine. Your passport, please. Breakfast is from seven to ten."],
      ["Sam", "اتفضل. والأوضة فيها تكييف؟", "itfaDDal. wil-ooDa fiiha takyiif?", "Here you go. And does the room have air conditioning?"],
      ["Receptionist", "طبعا. ده المفتاح، الدور التالت.", "Tab3an. da il-muftaa7, id-door it-taalit.", "Of course. Here's the key, third floor."],
      ["Sam", "شكرا. ممكن كمان فوطة زيادة؟", "shukran. mumkin kamaan fooTa ziyaada?", "Thanks. Could I also have an extra towel?"]
    ], [["How long is Sam staying?", ["Three nights", "Two nights", "A week", "One night"]], ["When is breakfast?", ["Seven to ten", "Six to nine", "Eight to eleven", "There isn't any"]], ["What does Sam ask for at the end?", ["An extra towel", "Another key", "A taxi", "Water"]]]],
    lv: ["Checking in, Amman", [
      ["Receptionist", "مسا الخير، أهلا وسهلا. عندك حجز؟", "masa l-kheer, ahla w sahla. 3andak 7ajz?", "Good evening, welcome. Do you have a reservation?"],
      ["Sam", "إي، باسم سام، تلت ليالي.", "ee, b-ism Sam, tlett layaali.", "Yes, under Sam, three nights."],
      ["Receptionist", "تمام. الباسبور لو سمحت. الترويقة من سبعة لعشرة.", "tamaam. il-basboor law sama7t. it-tarwii2a min sab3a la-3ashra.", "Fine. Your passport, please. Breakfast is from seven to ten."],
      ["Sam", "تفضل. والغرفة فيها مكيف؟", "tfaDDal. wil-ghurfe fiiha mkayyef?", "Here you go. And does the room have air conditioning?"],
      ["Receptionist", "أكيد. هاد المفتاح، الطابق التالت.", "akiid. haad il-muftaa7, iT-Taabe2 it-taalet.", "Of course. Here's the key, third floor."],
      ["Sam", "شكرا. فيني آخد كمان منشفة؟", "shukran. fiini aakhod kamaan manshafe?", "Thanks. Could I have another towel too?"]
    ], [["\"it-tarwii2a\" means…", ["Breakfast", "The lift", "The bill", "The key"]], ["Which floor is the room on?", ["Third", "Second", "First", "Fourth"]], ["\"fiini aakhod…?\" means…", ["Can I have…?", "Do you have…?", "I don't want…", "Where is…?"]]]]
  },
  pairs: [["I want to book", "3aayiz a7giz", "baddi i7jez"], ["reservation", "7agz", "7ajz"], ["How much a night?", "il-leela bikaam?", "addeesh il-leele?"], ["air conditioning", "it-takyiif", "il-mkayyef"], ["It's broken", "mish shaghghaal", "m3aTTal"], ["towel", "fooTa", "manshafe"], ["breakfast", "fiTaar", "tarwii2a / fTuur"], ["floor (storey)", "door", "Taabe2"], ["Can I…?", "mumkin…?", "fiini…?"]],
  sounds: ["fiini / fiik (can I / can you) is purely Levantine. Egyptians use mumkin or a2dar.", "Breakfast: Egyptian fiTaar, Levantine tarwii2a (also fTuur).", "Floor: Egyptian door, Levantine Taabe2."],
  sort: [["فيني؟", "fiini?", "lv"], ["ممكن؟", "mumkin?", "eg"], ["الترويقة", "it-tarwii2a", "lv"], ["الفطار", "il-fiTaar", "eg"], ["معطل", "m3aTTal", "lv"], ["مش شغال", "mish shaghghaal", "eg"], ["منشفة", "manshafe", "lv"], ["فوطة", "fooTa", "eg"], ["الليلة بكام؟", "il-leela bikaam?", "eg"], ["قديش الليلة؟", "addeesh il-leele?", "lv"]],
  sw: [["eg", "عايز أحجز", "3aayiz a7giz", "I want to book", ["baddi i7jez", "بدي احجز"]], ["eg", "التكييف مش شغال", "it-takyiif mish shaghghaal", "The AC isn't working", ["il-mkayyef m3aTTal", "المكيف معطل", "il-mkayyef ma 3am yishtighel"]], ["lv", "قديش الليلة؟", "addeesh il-leele?", "How much a night?", ["il-leela bikaam", "الليله بكام"]], ["lv", "منشفة", "manshafe", "Towel", ["fooTa", "فوطه"]], ["eg", "الفطار", "il-fiTaar", "Breakfast", ["it-tarwii2a", "الترويقه", "il-fTuur"]], ["lv", "فيني آخد…؟", "fiini aakhod…?", "Can I have…?", ["mumkin aakhud…", "mumkin…", "ممكن…"]]],
  extra: ["Role-play a full hotel check-in with your AI partner, then complain about the room.", "Plan an imaginary trip out loud: where, how long, which hotel, and what you'll do.", "Practise mumkin vs fiini: make five requests in each dialect."]
});

arDef(25, {
  title: "Guests, hospitality and polite expressions",
  goal: "Be a great guest and a great host: the set phrases everyone expects, and the right replies.",
  targets: ["Welcome a guest and reply when welcomed", "Use the food phrases: bil-hana, tislam iidak, Sa77tein", "Refuse more food politely (and accept the third offer!)", "Leave politely: I have to go"],
  v: [
    ["come-in", "Come in / please, go ahead", "اتفضل", "itfaDDal", "تفضل", "tfaDDal", "To a woman: itfaDDali / tfaDDali. Also used when handing something over."],
    ["you-honour", "You've brightened our home", "نورت", "nawwart", "شرفتنا", "sharraftna", "Said to a guest on arrival. Egyptians also say nawwartina."],
    ["honour-reply", "(reply) It's you who brighten it", "ده نورك", "da nuurak", "الله يخليك", "alla ykhalliik", "Egyptian reply: da nuurak / il-beet munawwar bi-ahlu."],
    ["your-home", "Make yourself at home", "البيت بيتك", "il-beet beetak", "البيت بيتك", "il-beet beetak", ""],
    ["eat", "Eat! Help yourself (to a man)", "كل", "kul", "كول", "kool", "Hosts will insist. A lot."],
    ["bon-appetit", "Enjoy your meal", "بالهنا والشفا", "bil-hana wish-shifa", "صحتين", "Sa77tein", "Reply to both: 3ala 2albak / 3a2albak (and on your heart)."],
    ["bless-hands", "Bless your hands (the food was great)", "تسلم إيدك", "tislam iidak", "تسلم إيدك", "tislam iidak", "To a woman: tislami iidik / tislami iideki."],
    ["full", "I'm full", "شبعت", "shibi3t", "شبعت", "shbi3t", "Say it at least twice: hosts expect to insist."],
    ["more", "Have some more", "خد كمان", "khud kamaan", "خود كمان", "khood kamaan", ""],
    ["no-trouble", "Don't go to any trouble", "ما تتعبش نفسك", "matit3absh nafsak", "لا تتعب حالك", "la tit3ab 7aalak", "nafs (Egypt) and 7aal (Levant) both mean self."],
    ["no-trouble-r", "(reply) It's no trouble", "ولا تعب ولا حاجة", "wala ta3ab wala 7aaga", "ولا تعب ولا شي", "wala ta3ab wala shi", ""],
    ["must-go", "I have to go", "لازم أمشي", "laazim amshi", "لازم فل", "laazem fell", "Levantine falla = to leave."],
    ["stay-bit", "Stay a bit longer!", "خليك شوية", "khalliik shwayya", "خليك شوي", "khalliik shway", ""],
    ["thanks-invite", "Thanks for having me", "شكرا على العزومة", "shukran 3ala il-3uzuuma", "شكرا عالعزيمة", "shukran 3al-3aziime", ""],
    ["bathroom-q", "Where's the bathroom?", "فين الحمام؟", "feen il-7ammaam?", "وين الحمام؟", "ween il-7ammaam?", ""],
    ["gift", "A little something (gift)", "حاجة بسيطة", "7aaga basiiTa", "شي بسيط", "shi basiiT", "Bring sweets or fruit, and say this as you hand it over."]
  ],
  g: [
    ["Set phrase, set reply", "Hospitality runs on pairs. Learn both halves: nawwart → da nuurak; sharraftna → alla ykhalliik; bil-hana / Sa77tein → 3ala 2albak; tislam iidak → w iidak / alla ysallmak.",
      [["Enjoy your meal! — And you!", "بالهنا والشفا! — على قلبك! (bil-hana wish-shifa! — 3ala 2albak!)", "صحتين! — على قلبك! (Sa77tein! — 3a2albak!)"]]],
    ["Commands to a man, a woman, a group", "Add -i for a woman and -u for a group: itfaDDal / itfaDDali / itfaDDalu; kul / kuli / kulu (Egypt), kool / kooli / koolu (Levant).",
      [["Come in, everyone!", "اتفضلوا! — itfaDDalu!", "تفضلوا! — tfaDDalu!"]]],
    ["The three-times rule", "Refuse more food once or twice (la2 shukran, shibi3t), then accept a little: Tayyib, shwayya bass / Tayyeb, shway bass. Refusing every time can seem cold.",
      [["OK, just a little", "طيب، شوية بس — Tayyib, shwayya bass", "طيب، شوي بس — Tayyeb, shway bass"]]]
  ],
  b: [
    ["Come in, make yourself at home.", ["itfaDDal, il-beet beetak", "اتفضل البيت بيتك"], ["tfaDDal, il-beet beetak", "تفضل البيت بيتك"], ["come-in", "your-home"]],
    ["Bless your hands, it was delicious.", ["tislam iidak, kaan Ta3im awi", "tislam iidik, kaan Ta3im awi", "تسلم ايدك كان طعم اوي"], ["tislam iidak, kaan ktiir Taybe", "tislami iideki, kaan ktiir Tayyeb", "تسلم ايدك كان كتير طيب"], ["bless-hands", "delicious"]],
    ["No thanks, I'm full.", ["la2 shukran, shibi3t", "la2 shukran ana shibi3t", "لا شكرا شبعت"], ["la2 shukran, shbi3t", "la2 merci, shbi3t", "لا شكرا شبعت"], ["full"]],
    ["Don't go to any trouble.", ["matit3absh nafsak", "ma tit3absh nafsak", "ما تتعبش نفسك"], ["la tit3ab 7aalak", "لا تتعب حالك"], ["no-trouble"]],
    ["I have to go, thanks for having me.", ["laazim amshi, shukran 3ala il-3uzuuma", "laazim amshi shukran 3al-3uzuuma", "لازم امشي شكرا على العزومه"], ["laazem fell, shukran 3al-3aziime", "لازم فل شكرا عالعزيمه"], ["must-go", "thanks-invite"]],
    ["Enjoy your meal!", ["bil-hana wish-shifa", "بالهنا والشفا"], ["Sa77tein", "صحتين"], ["bon-appetit"]]
  ],
  scen: "You're invited to dinner at your friend's family home (your AI partner plays the host). Arrive with a small gift, respond to every welcome phrase, survive the food insistence, compliment the cook and leave politely.",
  sp: {
    eg: [
      ["أهلا أهلا! نورت!", "ahlan ahlan! nawwart!", "Welcome, welcome! You've brightened our home!", ["nuurak", "munawwar", "نورك", "منور"], "da nuurak! itfaDDal, 7aaga basiiTa."],
      ["اتفضل اقعد. تشرب إيه؟", "itfaDDal o23ud. tishrab eh?", "Please sit. What will you drink?", ["shaay", "ahwa", "mayya", "matit3absh", "شاي", "قهوه", "ميه", "ما تتعبش"], "matit3absh nafsak... shaay law sama7t."],
      ["كل كمان! ما أكلتش حاجة!", "kul kamaan! makaltish 7aaga!", "Eat more! You haven't eaten anything!", ["shibi3t", "shukran", "shwayya", "شبعت", "شكرا", "شويه"], "wallaahi shibi3t, tislam iidak."],
      ["عجبك الأكل؟", "3agabak il-akl?", "Did you like the food?", ["tislam", "Ta3im", "تسلم", "طعم", "gamiil", "جميل", "awi", "اوي"], "Ta3im awi! tislam iidik."],
      ["رايح فين بدري كده؟", "raayi7 feen badri kida?", "Where are you going so early?", ["laazim", "لازم", "shukran", "شكرا", "il-3uzuuma", "العزومه"], "laazim amshi, 3andi shughl bukra. shukran 3ala il-3uzuuma."]
    ],
    lv: [
      ["أهلا أهلا! شرفتنا!", "ahla ahla! sharraftna!", "Welcome, welcome! You honour us!", ["alla ykhalliik", "ykhalliik", "الله يخليك", "يخليك", "tislam", "تسلم"], "alla ykhalliik! tfaDDal, shi basiiT."],
      ["تفضل اقعد. شو بتشرب؟", "tfaDDal o23od. shu btishrab?", "Please sit. What will you drink?", ["shaay", "2ahwe", "mayy", "la tit3ab", "شاي", "قهوه", "مي", "لا تتعب"], "la tit3ab 7aalak... shaay iza bitriid."],
      ["كول كمان! ما أكلت شي!", "kool kamaan! ma akalt shi!", "Eat more! You haven't eaten anything!", ["shbi3t", "shukran", "shway", "شبعت", "شكرا", "شوي"], "walla shbi3t, tislam iidak."],
      ["عجبك الأكل؟", "3ajabak il-akl?", "Did you like the food?", ["tislam", "Tayyeb", "تسلم", "طيب", "ktiir", "كتير", "Tayyib"], "ktiir Tayyeb! tislami iideki."],
      ["لوين بكير هيك؟", "la-ween bakkiir heek?", "Where are you off to so early?", ["laazem", "لازم", "shukran", "شكرا", "il-3aziime", "العزيمه"], "laazem fell, 3andi shighl bukra. shukran 3al-3aziime."]
    ]
  },
  li: {
    eg: ["Dinner at Mona's family", [
      ["Mona's mum", "أهلا يا سام، نورت!", "ahlan ya Sam, nawwart!", "Welcome, Sam, you've brightened our home!"],
      ["Sam", "ده نورك يا طنط. اتفضلي، حاجة بسيطة.", "da nuurik ya TanT. itfaDDali, 7aaga basiiTa.", "It's you who brighten it, auntie. Here, a little something."],
      ["Mona's mum", "ليه تعبت نفسك؟ اتفضل، كل!", "leeh ta3abt nafsak? itfaDDal, kul!", "Why did you trouble yourself? Come, eat!"],
      ["Sam", "تسلم إيدك، الملوخية طعمة أوي!", "tislam iidik, il-muluukhiyya Ta3ma awi!", "Bless your hands, the molokhia is delicious!"],
      ["Mona's mum", "بالهنا والشفا! خد كمان.", "bil-hana wish-shifa! khud kamaan.", "Enjoy! Have some more."],
      ["Sam", "والله شبعت... طيب، شوية بس.", "wallaahi shibi3t... Tayyib, shwayya bass.", "Honestly, I'm full... OK, just a little."]
    ], [["What does Sam bring?", ["A small gift", "Flowers only", "Nothing", "Dessert he made"]], ["What dish does Sam praise?", ["Molokhia", "Koshari", "Fish", "Mahshi"]], ["What does Sam do in the end?", ["Accepts a little more", "Leaves", "Refuses firmly", "Asks for tea"]]]],
    lv: ["Dinner at Lina's family", [
      ["Lina's mum", "أهلا يا سام، شرفتنا!", "ahla ya Sam, sharraftna!", "Welcome, Sam, you honour us!"],
      ["Sam", "الله يخليكي يا خالتو. تفضلي، شي بسيط.", "alla ykhalliiki ya khaaltu. tfaDDali, shi basiiT.", "Thank you, auntie. Here, a little something."],
      ["Lina's mum", "ليش تعبت حالك؟ تفضل، كول!", "leesh t3abt 7aalak? tfaDDal, kool!", "Why did you trouble yourself? Come, eat!"],
      ["Sam", "تسلم إيدك، الكبة كتير طيبة!", "tislami iideki, il-kibbe ktiir Tayybe!", "Bless your hands, the kibbeh is delicious!"],
      ["Lina's mum", "صحتين! خود كمان.", "Sa77tein! khood kamaan.", "Enjoy! Have some more."],
      ["Sam", "والله شبعت... طيب، شوي بس.", "walla shbi3t... Tayyeb, shway bass.", "Honestly, I'm full... OK, just a little."]
    ], [["\"sharraftna\" means…", ["You honour us (welcome)", "Sit down", "Eat more", "Goodbye"]], ["What dish does Sam praise?", ["Kibbeh", "Molokhia", "Hummus", "Falafel"]], ["\"Sa77tein\" is said…", ["When someone eats", "When someone sneezes", "When someone leaves", "When someone arrives"]]]]
  },
  pairs: [["Come in", "itfaDDal", "tfaDDal"], ["You honour us", "nawwart", "sharraftna"], ["Eat!", "kul", "kool"], ["Enjoy your meal", "bil-hana wish-shifa", "Sa77tein"], ["Don't trouble yourself", "matit3absh nafsak", "la tit3ab 7aalak"], ["I have to go", "laazim amshi", "laazem fell"], ["delicious", "Ta3im", "Tayyeb"], ["auntie (polite)", "TanT", "khaaltu"], ["invitation (meal)", "3uzuuma", "3aziime"]],
  sounds: ["Egyptian nafs vs Levantine 7aal for \"self\".", "\"Delicious\": Egyptian Ta3im, Levantine Tayyeb (Tayyeb in Egypt means kind / OK).", "Egyptians call older women TanT; Levantines say khaaltu or tante."],
  sort: [["نورت", "nawwart", "eg"], ["شرفتنا", "sharraftna", "lv"], ["صحتين", "Sa77tein", "lv"], ["بالهنا والشفا", "bil-hana wish-shifa", "eg"], ["لا تتعب حالك", "la tit3ab 7aalak", "lv"], ["ما تتعبش نفسك", "matit3absh nafsak", "eg"], ["لازم فل", "laazem fell", "lv"], ["لازم أمشي", "laazim amshi", "eg"], ["العزيمة", "il-3aziime", "lv"], ["العزومة", "il-3uzuuma", "eg"]],
  sw: [["eg", "نورت!", "nawwart!", "Welcome! (you've brightened our home)", ["sharraftna", "شرفتنا"]], ["eg", "بالهنا والشفا", "bil-hana wish-shifa", "Enjoy your meal", ["Sa77tein", "صحتين"]], ["lv", "لا تتعب حالك", "la tit3ab 7aalak", "Don't go to any trouble", ["matit3absh nafsak", "ما تتعبش نفسك"]], ["lv", "لازم فل", "laazem fell", "I have to go", ["laazim amshi", "لازم امشي"]], ["eg", "كل!", "kul!", "Eat!", ["kool", "كول"]], ["lv", "كتير طيب", "ktiir Tayyeb", "Really delicious", ["Ta3im awi", "طعم اوي"]]],
  extra: ["Act out arriving, eating and leaving with your AI partner as the host. They'll insist; you refuse twice, then accept.", "Say every pair (phrase + reply) out loud five times until it's automatic.", "Next time you eat, say bil-hana wish-shifa / Sa77tein to yourself, and answer 3ala 2albak."]
});

arDef(26, {
  title: "Right now vs every day: Egyptian bi- vs Levantine 3am",
  goal: "Say what you're doing right now versus what you do usually, and use the -ing words (going, coming, sitting).",
  targets: ["Use Levantine 3am for right now", "Use Egyptian bi- + dilwa2ti, or the -ing form, for right now", "Use always, usually, sometimes, never", "Use raayi7, gaay / jaaye, 2aa3id, mistanni / naaTer"],
  v: [
    ["doing-now", "What are you doing (right now)?", "بتعمل إيه دلوقتي؟", "bti3mil eh dilwa2ti?", "شو عم تعمل؟", "shu 3am ti3mel?", "The 3am is the key: it means \"in the middle of\"."],
    ["eating-now", "I'm eating (right now)", "باكل دلوقتي", "baakul dilwa2ti", "عم باكل", "3am baakol", ""],
    ["watching-now", "I'm watching TV", "بتفرج على التلفزيون", "batfarrag 3at-tilivizyoon", "عم اتفرج عالتلفزيون", "3am itfarraj 3at-talfizyoon", ""],
    ["talking-now", "I'm talking with…", "بتكلم مع …", "batkallim ma3a …", "عم احكي مع …", "3am i7ki ma3 …", ""],
    ["going-now", "I'm going / on my way", "رايح", "raayi7", "رايح", "raayi7", "The -ing form (active participle): no bi-, no 3am. Woman: ray7a / raay7a."],
    ["coming-now", "I'm coming", "جاي", "gaay", "جايي", "jaaye", "Woman: gayya / jaaye. The classic: ana gaay fis-sikka / jaaye 3aT-Tarii2 = I'm on my way."],
    ["sitting", "I'm sitting / staying (at home)", "قاعد", "2aa3id", "قاعد", "2aa3ed", "Also \"still\" in Egyptian: 2aa3id ba2ra = I keep reading."],
    ["waiting", "I'm waiting", "مستني", "mistanni", "ناطر", "naaTer", "Levantine niTer = wait."],
    ["on-way", "I'm on my way", "في السكة", "fis-sikka", "عالطريق", "3aT-Tarii2", ""],
    ["always", "Always", "دايما", "dayman", "دايما", "dayman", ""],
    ["usually", "Usually", "عادة", "3aadatan", "عادة", "3aadatan", "Also 3aadatan in both; Levantines also say bil-3aade."],
    ["sometimes", "Sometimes", "ساعات", "saa3aat", "مرات", "marraat", "Egyptian saa3aat = literally \"hours\"."],
    ["never", "I've never…", "عمري ما …", "3umri ma …", "عمري ما …", "3omri ma …", "Literally \"my life not…\": 3umri ma ru7t / 3omri ma ri7et = I've never been."],
    ["still", "Still / not yet", "لسه", "lissa", "لسا", "lissa", ""]
  ],
  g: [
    ["Levantine 3am = right now", "Levantine puts 3am before the present verb for an action in progress: 3am baakol (I'm eating), shu 3am ti3mel? (what are you doing?). Without 3am, b- means habit: baakol bakkiir (I eat early).",
      [["I'm studying right now", "باذاكر دلوقتي — bazaakir dilwa2ti", "عم ادرس هلق — 3am idrus hala2"]]],
    ["Egyptian bi- does both", "Egyptian uses the same bi- form for every day and right now. Add dilwa2ti (now) or use context: baakul dilwa2ti, baakul kull yoom.",
      [["He's sleeping now", "نايم دلوقتي — naayim dilwa2ti", "هو نايم هلق — huwwe naayem hala2"]]],
    ["-ing words for movement and position", "For going, coming, sitting, sleeping, waiting, both dialects prefer the participle: raayi7, gaay / jaaye, 2aa3id, naayim, mistanni / naaTer. Never 3am raayi7!",
      [["I'm waiting for you", "أنا مستنيك — ana mistanniik", "أنا ناطرك — ana naaTrak"]]]
  ],
  b: [
    ["What are you doing right now? (to a man)", ["bti3mil eh dilwa2ti", "bti3mil eh", "بتعمل ايه دلوقتي"], ["shu 3am ti3mel", "shu 3am ti3mel hala2", "شو عم تعمل"], ["doing-now"]],
    ["I'm eating, I'll call you back.", ["baakul dilwa2ti, hakallimak taani", "baakul, hakallimak taani", "باكل دلوقتي هكلمك تاني"], ["3am baakol, barja3 b7kiik", "عم باكل برجع بحكيك"], ["eating-now", "call-back"]],
    ["I'm on my way!", ["ana gaay fis-sikka", "ana gayya fis-sikka", "gaay fis-sikka", "انا جاي في السكه"], ["ana jaaye 3aT-Tarii2", "jaaye 3aT-Tarii2", "انا جايي عالطريق"], ["coming-now", "on-way"]],
    ["I'm waiting for you at the café.", ["ana mistanniik fil-ahwa", "ana mistanniyyaak fil-ahwa", "mistanniik fil-kafeeh", "انا مستنيك في القهوه"], ["ana naaTrak bil-2ahwe", "ana naaTrak bil-kafeeh", "انا ناطرك بالقهوه"], ["waiting"]],
    ["Sometimes I drink coffee, but usually tea.", ["saa3aat bashrab ahwa, bass 3aadatan shaay", "ساعات بشرب قهوه بس عادة شاي"], ["marraat bishrab 2ahwe, bass 3aadatan shaay", "مرات بشرب قهوه بس عادة شاي"], ["sometimes", "usually", "coffee", "tea"]],
    ["I've never been to Beirut.", ["3umri ma ru7t beeruut", "عمري ما رحت بيروت"], ["3omri ma ri7et 3a-beeruut", "3omri ma ri7et beeruut", "عمري ما رحت عبيروت", "عمري ما رحت بيروت"], ["never"]]
  ],
  scen: "Your friend keeps texting to ask what you're doing. Answer with what you're doing right now, where you're going next, and what you usually do at this time. Then ask them the same.",
  sp: {
    eg: [
      ["بتعمل إيه دلوقتي؟", "bti3mil eh dilwa2ti?", "What are you doing right now?", ["dilwa2ti", "ba", "2aa3id", "دلوقتي", "قاعد", "bazaakir", "باذاكر", "baakul", "باكل"], "2aa3id fil-beet batfarrag 3at-tilivizyoon."],
      ["إنت فين؟ أنا مستنيك!", "inta feen? ana mistanniik!", "Where are you? I'm waiting for you!", ["gaay", "fis-sikka", "جاي", "في السكه", "ma3lesh", "معلش"], "ma3lesh, ana gaay fis-sikka!"],
      ["بتعمل إيه عادة يوم الجمعة؟", "bti3mil eh 3aadatan yoom il-gum3a?", "What do you usually do on Fridays?", ["3aadatan", "saa3aat", "dayman", "عادة", "ساعات", "دايما", "ba", "ب"], "3aadatan banaam li-7add iD-Duhr, w saa3aat bakhrug ma3a S7aabi."],
      ["عمرك رحت الأقصر؟", "3umrak ru7t il-2uSur?", "Have you ever been to Luxor?", ["3umri ma", "aywa", "la2", "lissa", "عمري ما", "ايوه", "لا", "لسه"], "la2, 3umri ma ru7t. lissa!"],
      ["رايح فين؟", "raayi7 feen?", "Where are you off to?", ["raayi7", "ray7a", "رايح", "رايحه"], "raayi7 ish-shughl."]
    ],
    lv: [
      ["شو عم تعمل هلق؟", "shu 3am ti3mel hala2?", "What are you doing right now?", ["3am", "عم", "2aa3ed", "قاعد"], "2aa3ed bil-beet 3am itfarraj 3at-talfizyoon."],
      ["وينك؟ أنا ناطرك!", "weenak? ana naaTrak!", "Where are you? I'm waiting for you!", ["jaaye", "3aT-Tarii2", "جايي", "عالطريق", "ma3leesh", "معليش"], "ma3leesh, ana jaaye 3aT-Tarii2!"],
      ["شو بتعمل عادة يوم الجمعة؟", "shu bta3mel 3aadatan yoom ij-jum3a?", "What do you usually do on Fridays?", ["3aadatan", "marraat", "dayman", "عادة", "مرات", "دايما", "b", "ب"], "3aadatan bneem la-7add iD-Duhr, w marraat biTla3 ma3 rif2aati."],
      ["عمرك رحت عالبتراء؟", "3omrak ri7et 3al-batra?", "Have you ever been to Petra?", ["3omri ma", "ee", "la2", "lissa", "عمري ما", "اي", "لا", "لسا"], "la2, 3omri ma ri7et. lissa!"],
      ["لوين رايح؟", "la-ween raayi7?", "Where are you off to?", ["raayi7", "raay7a", "رايح", "رايحه"], "raayi7 3ash-shighl."]
    ]
  },
  li: {
    eg: ["Where are you?!", [
      ["Kariim", "ألو، إنت فين؟ بقالي نص ساعة مستنيك!", "aloo, inta feen? ba2aali nuSS saa3a mistanniik!", "Hello, where are you? I've been waiting for you for half an hour!"],
      ["Sam", "معلش، أنا جاي في السكة.", "ma3lesh, ana gaay fis-sikka.", "Sorry, I'm on my way."],
      ["Kariim", "بتعمل إيه دلوقتي بالظبط؟", "bti3mil eh dilwa2ti bi-ZZabT?", "What exactly are you doing right now?"],
      ["Sam", "راكب التاكسي، بس الطريق زحمة أوي.", "raakib it-taksi, bass iT-Tarii2 za7ma awi.", "I'm in the taxi, but the road is really busy."],
      ["Kariim", "ساعات بحس إنك عمرك ما هتيجي في معادك!", "saa3aat ba7iss innak 3umrak ma hatiigi fi mi3aadak!", "Sometimes I feel like you'll never come on time!"],
      ["Sam", "هههه، عشر دقايق وأكون عندك.", "hahaha, 3ashar da2aayi2 w akuun 3andak.", "Haha, ten minutes and I'll be with you."]
    ], [["How long has Kariim been waiting?", ["Half an hour", "Ten minutes", "An hour", "Five minutes"]], ["Where is Sam right now?", ["In a taxi", "At home", "On the bus", "At work"]], ["How long until Sam arrives?", ["Ten minutes", "Half an hour", "An hour", "Five minutes"]]]],
    lv: ["Where are you?!", [
      ["Raami", "ألو، وينك؟ صرلي نص ساعة ناطرك!", "aloo, weenak? Sarli nuSS se3a naaTrak!", "Hello, where are you? I've been waiting for you for half an hour!"],
      ["Sam", "معليش، أنا جايي عالطريق.", "ma3leesh, ana jaaye 3aT-Tarii2.", "Sorry, I'm on my way."],
      ["Raami", "شو عم تعمل هلق بالزبط؟", "shu 3am ti3mel hala2 bizZabT?", "What exactly are you doing right now?"],
      ["Sam", "راكب بالتاكسي، بس الطريق عجقة كتير.", "raakeb bit-taksi, bass iT-Tarii2 3aj2a ktiir.", "I'm in the taxi, but the road is really busy."],
      ["Raami", "مرات بحس إنك عمرك ما رح تيجي عالوقت!", "marraat b7iss innak 3omrak ma ra7 tiiji 3al-wa2t!", "Sometimes I feel like you'll never come on time!"],
      ["Sam", "هههه، عشر دقايق وبكون عندك.", "hahaha, 3ashr da2aaye2 w bkuun 3andak.", "Haha, ten minutes and I'll be with you."]
    ], [["\"ana jaaye 3aT-Tarii2\" means…", ["I'm on my way", "I'm in traffic", "I'm not coming", "I've arrived"]], ["\"shu 3am ti3mel?\" means…", ["What are you doing (now)?", "What do you do (for work)?", "What did you do?", "What will you do?"]], ["\"marraat\" means…", ["Sometimes", "Never", "Always", "Once"]]]]
  },
  pairs: [["What are you doing (now)?", "bti3mil eh dilwa2ti?", "shu 3am ti3mel?"], ["I'm eating (now)", "baakul dilwa2ti", "3am baakol"], ["I'm coming", "gaay", "jaaye"], ["I'm waiting", "mistanni", "naaTer"], ["on my way", "fis-sikka", "3aT-Tarii2"], ["sometimes", "saa3aat", "marraat"], ["now", "dilwa2ti", "hala2"], ["still / not yet", "lissa", "lissa"]],
  sounds: ["3am + verb is the clearest Levantine marker of all. Egyptians never use it.", "mistanni vs naaTer: completely different verbs for waiting.", "Participles (raayi7, 2aa3id) work the same in both, and never take 3am."],
  sort: [["عم باكل", "3am baakol", "lv"], ["باكل دلوقتي", "baakul dilwa2ti", "eg"], ["ناطرك", "naaTrak", "lv"], ["مستنيك", "mistanniik", "eg"], ["في السكة", "fis-sikka", "eg"], ["عالطريق", "3aT-Tarii2", "lv"], ["ساعات", "saa3aat", "eg"], ["مرات", "marraat", "lv"], ["جايي", "jaaye", "lv"], ["جاي", "gaay", "eg"]],
  sw: [["eg", "بتعمل إيه دلوقتي؟", "bti3mil eh dilwa2ti?", "What are you doing now?", ["shu 3am ti3mel", "شو عم تعمل"]], ["eg", "أنا مستنيك", "ana mistanniik", "I'm waiting for you", ["ana naaTrak", "انا ناطرك"]], ["lv", "عم باكل", "3am baakol", "I'm eating", ["baakul dilwa2ti", "باكل دلوقتي"]], ["lv", "جايي عالطريق", "jaaye 3aT-Tarii2", "I'm on my way", ["gaay fis-sikka", "جاي في السكه"]], ["eg", "ساعات", "saa3aat", "Sometimes", ["marraat", "مرات"]], ["lv", "عم احكي مع رامي", "3am i7ki ma3 Raami", "I'm talking with Raami", ["batkallim ma3a Raami", "بتكلم مع رامي", "batkallim ma3 Raami"]]],
  extra: ["Narrate what you're doing every 30 minutes today: Levantine with 3am, Egyptian with dilwa2ti.", "Say five \"usually / sometimes / never\" sentences about your week in each dialect.", "Text-style practice with your AI partner: they ask where you are, you answer."]
});

arDef(27, {
  title: "Describing people",
  goal: "Describe what people look like and what they're like as people.",
  targets: ["Describe looks: tall, short, hair, eyes", "Describe personality: kind, funny, annoying, shy", "Ask \"what's he like?\"", "Say who someone looks like"],
  v: [
    ["tall", "Tall", "طويل", "Tawiil", "طويل", "Tawiil", "", ["طويلة", "Tawiila", "طويلة", "Tawiile"]],
    ["short", "Short", "قصير", "2uSayyar", "قصير", "2aSiir", "", ["قصيرة", "2uSayyara", "قصيرة", "2aSiire"]],
    ["thin", "Thin", "رفيع", "rufayya3", "نحيف", "n7iif", "", ["رفيعة", "rufayya3a", "نحيفة", "n7iife"]],
    ["fat", "Big / chubby", "تخين", "tikhiin", "ناصح", "naaSe7", "Levantine naaSe7 is the polite word.", ["تخينة", "tikhiina", "ناصحة", "naaS7a"]],
    ["hair", "Hair", "شعر", "sha3r", "شعر", "sha3r", "Long hair: sha3ru Tawiil / sha3ro Tawiil."],
    ["blonde", "Blond / fair", "أشقر", "ash2ar", "أشقر", "ash2ar", "Woman: sha2ra."],
    ["dark", "Dark-haired / brunette", "أسمر", "asmar", "أسمر", "asmar", "Also means tanned skin. Woman: samra."],
    ["kind", "Kind / nice", "طيب", "Tayyib", "طيب", "Tayyeb", "", ["طيبة", "Tayyiba", "طيبة", "Tayybe"]],
    ["funny", "Funny / good company", "دمه خفيف", "dammu khafiif", "دمه خفيف", "dammo khafiif", "Literally \"his blood is light\". Her: dammaha / damma."],
    ["annoying", "Annoying / unbearable", "دمه تقيل", "dammu ti2iil", "دمه تقيل", "dammo t2iil", "\"His blood is heavy.\""],
    ["clever", "Clever", "شاطر", "shaaTir", "شاطر", "shaaTer", "", ["شاطرة", "shaTra", "شاطرة", "shaaTra"]],
    ["shy", "Shy", "مكسوف", "maksuuf", "خجول", "khajuul", "Egyptian maksuuf also means embarrassed."],
    ["whats-he-like", "What's he like?", "هو عامل إزاي؟", "huwwa 3aamil izzaay?", "كيف هو؟", "kiif huwwe?", "For looks: shaklu eh? / shu shaklo?"],
    ["looks-like", "He looks like…", "شبه …", "shibh …", "بيشبه …", "byishbah …", "Egyptian: huwwa shibh abuuh. Levantine: byishbah la-bayyo."],
    ["young", "Young", "صغير", "Sughayyar", "زغير", "zghiir", "Literally small: Sughayyar fis-sinn / zghiir bil-3omr."],
    ["calm", "Calm / easy-going", "هادي", "haadi", "هادي", "haadi", ""],
    ["handsome", "Good-looking", "حلو", "7ilw", "حلو", "7ilu", "Woman: 7ilwa / 7ilwe. Egyptians also say amar (a moon!)."]
  ],
  g: [
    ["Looks: shaklu / shaklo", "shakl = look. Egyptian shaklu (his look), shaklaha (hers); Levantine shaklo, shakla. \"shaklu Tayyib\" also means \"he seems nice\".",
      [["She looks tired", "شكلها تعبانة — shaklaha ta3baana", "شكلها تعبانة — shakla ta3baane"]]],
    ["Hair, eyes: possessives", "Body + ending: sha3ru Tawiil / sha3ro Tawiil (his hair is long), 3eneeha zar2a / 3yuuna zir2 (her eyes are blue).",
      [["He has short black hair", "شعره قصير وإسود — sha3ru 2uSayyar w iswid", "شعره قصير وأسود — sha3ro 2aSiir w aswad"]]],
    ["Very, a bit, too", "Egyptian: Tawiil awi, Tawiil shwayya. Levantine: ktiir Tawiil, Tawiil shway. Too much: ziyaada 3an il-luzuum / ktiir zyaade.",
      [["He's a bit shy but very kind", "مكسوف شوية بس طيب أوي — maksuuf shwayya bass Tayyib awi", "خجول شوي بس كتير طيب — khajuul shway bass ktiir Tayyeb"]]]
  ],
  b: [
    ["What's he like?", ["huwwa 3aamil izzaay", "هو عامل ازاي", "shaklu eh"], ["kiif huwwe", "كيف هو", "shu shaklo"], ["whats-he-like"]],
    ["He's tall and thin.", ["huwwa Tawiil w rufayya3", "Tawiil w rufayya3", "هو طويل ورفيع"], ["huwwe Tawiil w n7iif", "Tawiil w n7iif", "هو طويل ونحيف"], ["tall", "thin"]],
    ["She's really funny.", ["dammaha khafiif awi", "هي دمها خفيف اوي", "دمها خفيف اوي"], ["damma ktiir khafiif", "hiyye damma ktiir khafiif", "دمها كتير خفيف"], ["funny"]],
    ["My brother is shy but kind.", ["akhuuya maksuuf bass Tayyib", "اخويا مكسوف بس طيب"], ["khayyi khajuul bass Tayyeb", "خيي خجول بس طيب"], ["brother", "shy", "kind"]],
    ["He looks like his father.", ["huwwa shibh abuuh", "shibh abuuh", "هو شبه ابوه"], ["byishbah la-bayyo", "byishbah bayyo", "بيشبه لبيه", "بيشبه بيه"], ["looks-like", "father"]],
    ["He's clever and calm.", ["huwwa shaaTir w haadi", "shaaTir w haadi", "هو شاطر وهادي"], ["huwwe shaaTer w haadi", "shaaTer w haadi", "هو شاطر وهادي"], ["clever", "calm"]]
  ],
  scen: "You're telling a friend about the people in your life: your best friend, someone in your family, and a colleague who drives you mad. Describe how each one looks and what they're like. Then guess who your friend is describing.",
  sp: {
    eg: [
      ["صاحبك الأنتيم عامل إزاي؟", "SaaHbak il-antiim 3aamil izzaay?", "What's your best friend like?", ["dammu", "Tayyib", "shaaTir", "Tawiil", "دمه", "طيب", "شاطر", "طويل"], "huwwa Tayyib awi w dammu khafiif."],
      ["شكله إيه؟", "shaklu eh?", "What does he look like?", ["Tawiil", "2uSayyar", "sha3ru", "asmar", "ash2ar", "طويل", "قصير", "شعره", "اسمر", "اشقر"], "Tawiil w asmar, w sha3ru 2uSayyar."],
      ["إنت شبه مين في عيلتك؟", "inta shibh miin fi 3eeltak?", "Who do you look like in your family?", ["shibh", "شبه", "abuuya", "ummi", "ابويا", "امي"], "ana shibh abuuya, bass Tab3i zayy ummi."],
      ["فيه حد دمه تقيل في الشغل؟", "fiih 7add dammu ti2iil fish-shughl?", "Is there someone annoying at work?", ["dammu ti2iil", "aywa", "la2", "دمه تقيل", "ايوه", "لا", "zimiili", "زميلي"], "aywa, zimiili dammu ti2iil awi!"],
      ["إنت شخص هادي؟", "inta shakhS haadi?", "Are you a calm person?", ["haadi", "aywa", "la2", "هادي", "ايوه", "لا", "saa3aat", "ساعات"], "saa3aat haadi, w saa3aat mit3aSSab!"]
    ],
    lv: [
      ["رفيقك المقرب كيف هو؟", "rfii2ak il-m2arrab kiif huwwe?", "What's your best friend like?", ["dammo", "Tayyeb", "shaaTer", "Tawiil", "دمه", "طيب", "شاطر", "طويل"], "huwwe ktiir Tayyeb w dammo khafiif."],
      ["شو شكلو؟", "shu shaklo?", "What does he look like?", ["Tawiil", "2aSiir", "sha3ro", "asmar", "ash2ar", "طويل", "قصير", "شعره", "اسمر", "اشقر"], "Tawiil w asmar, w sha3ro 2aSiir."],
      ["إنت لمين بتشبه بعيلتك؟", "inte la-miin btishbah b-3eeltak?", "Who do you look like in your family?", ["bishbah", "بشبه", "bayyi", "immi", "بيي", "امي"], "bishbah la-bayyi, bass Tab3i mitl immi."],
      ["في حدا دمه تقيل بالشغل؟", "fi 7ada dammo t2iil bish-shighl?", "Is there someone annoying at work?", ["dammo t2iil", "ee", "la2", "دمه تقيل", "اي", "لا", "zamiili", "زميلي"], "ee, zamiili dammo ktiir t2iil!"],
      ["إنت شخص هادي؟", "inte shakhS haadi?", "Are you a calm person?", ["haadi", "ee", "la2", "هادي", "اي", "لا", "marraat", "مرات"], "marraat haadi, w marraat m3aSSab!"]
    ]
  },
  li: {
    eg: ["Who's the new guy?", [
      ["Mona", "شفت الموظف الجديد؟", "shuft il-muwaZZaf ig-gidiid?", "Have you seen the new employee?"],
      ["Sam", "آه، الطويل الأسمر؟ شكله هادي.", "aah, iT-Tawiil il-asmar? shaklu haadi.", "Yes, the tall dark one? He seems calm."],
      ["Mona", "هادي؟ ده دمه خفيف أوي! ضحكنا طول اليوم.", "haadi? da dammu khafiif awi! Di7kna Tuul il-yoom.", "Calm? He's so funny! We laughed all day."],
      ["Sam", "بجد؟ وشاطر في الشغل؟", "bi-gad? w shaaTir fish-shughl?", "Really? And is he good at his job?"],
      ["Mona", "شاطر جدا. وتعرف؟ هو شبه كريم أوي.", "shaaTir giddan. w ti3raf? huwwa shibh Kariim awi.", "Very good. And you know what? He looks just like Kariim."],
      ["Sam", "يا خبر! يمكن أخوه!", "ya khabar! yimkin akhuuh!", "Wow! Maybe he's his brother!"]
    ], [["What does the new guy look like?", ["Tall and dark", "Short and blond", "Tall and blond", "Short and thin"]], ["What's he really like?", ["Very funny", "Very shy", "Annoying", "Lazy"]], ["Who does he look like?", ["Kariim", "Sam", "Mona's father", "The boss"]]]],
    lv: ["Who's the new guy?", [
      ["Lina", "شفت الموظف الجديد؟", "shift il-mwaZZaf ij-jdiid?", "Have you seen the new employee?"],
      ["Sam", "إي، الطويل الأسمر؟ شكلو هادي.", "ee, iT-Tawiil il-asmar? shaklo haadi.", "Yes, the tall dark one? He seems calm."],
      ["Lina", "هادي؟ هيدا دمه كتير خفيف! ضحكنا طول النهار.", "haadi? hayda dammo ktiir khafiif! Di7kna Tuul in-nhaar.", "Calm? He's so funny! We laughed all day."],
      ["Sam", "عن جد؟ وشاطر بالشغل؟", "3an jad? w shaaTer bish-shighl?", "Really? And is he good at his job?"],
      ["Lina", "كتير شاطر. وبتعرف؟ بيشبه لرامي كتير.", "ktiir shaaTer. w bta3ref? byishbah la-Raami ktiir.", "Very good. And you know what? He looks a lot like Raami."],
      ["Sam", "يا الله! يمكن خيه!", "ya alla! yimkin khayyo!", "Wow! Maybe he's his brother!"]
    ], [["\"shaklo haadi\" means…", ["He seems calm", "His face is pale", "He looks tired", "He's very tall"]], ["\"dammo khafiif\" means…", ["He's funny", "He's annoying", "He's ill", "He's thin"]], ["Who does he look like?", ["Raami", "Sam", "Lina's father", "The boss"]]]]
  },
  pairs: [["short", "2uSayyar", "2aSiir"], ["thin", "rufayya3", "n7iif"], ["chubby (polite)", "tikhiin", "naaSe7"], ["shy", "maksuuf", "khajuul"], ["What's he like?", "huwwa 3aamil izzaay?", "kiif huwwe?"], ["He looks like", "shibh", "byishbah la-"], ["his looks", "shaklu", "shaklo"], ["young", "Sughayyar", "zghiir"], ["You know what?", "ti3raf?", "bta3ref?"]],
  sounds: ["Egyptian -u vs Levantine -o for \"his\": shaklu / shaklo, dammu / dammo.", "\"He\": Egyptian huwwa, Levantine huwwe; \"she\": hiyya / hiyye.", "\"Very\": Egyptian giddan or awi; Levantine ktiir."],
  sort: [["نحيف", "n7iif", "lv"], ["رفيع", "rufayya3", "eg"], ["خجول", "khajuul", "lv"], ["مكسوف", "maksuuf", "eg"], ["بيشبه لبيه", "byishbah la-bayyo", "lv"], ["شبه أبوه", "shibh abuuh", "eg"], ["كيف هو؟", "kiif huwwe?", "lv"], ["هو عامل إزاي؟", "huwwa 3aamil izzaay?", "eg"], ["ناصح", "naaSe7", "lv"], ["تخين", "tikhiin", "eg"]],
  sw: [["eg", "مكسوف", "maksuuf", "Shy", ["khajuul", "خجول"]], ["eg", "شكله إيه؟", "shaklu eh?", "What does he look like?", ["shu shaklo", "شو شكلو"]], ["lv", "نحيف", "n7iif", "Thin", ["rufayya3", "رفيع"]], ["lv", "دمه كتير خفيف", "dammo ktiir khafiif", "He's really funny", ["dammu khafiif awi", "دمه خفيف اوي"]], ["eg", "شبه أبوه", "shibh abuuh", "He looks like his dad", ["byishbah la-bayyo", "بيشبه لبيه", "byishbah bayyo"]], ["lv", "كيف هو؟", "kiif huwwe?", "What's he like?", ["huwwa 3aamil izzaay", "هو عامل ازاي"]]],
  extra: ["Describe five people you know (looks + personality) out loud, alternating dialects.", "Play \"guess who\" with your AI partner: describe a famous person until they guess.", "Tomorrow is the Week 4 exam. Go through your weakest words tonight."]
});

arDef(29, {
  title: "Telling a short story: then, after that, because",
  goal: "Tell a short story from your life with a beginning, a twist and an ending.",
  targets: ["Order events: first, then, after that, in the end", "Add drama: suddenly, guess what, luckily / unfortunately", "Use \"I was\" and \"there was\" (kunt / kint, kaan fiih / kaan fi)", "Tell a 1-minute story in each dialect"],
  v: [
    ["first", "First", "الأول", "il-awwil", "بالأول", "bil-awwal", ""],
    ["then", "Then", "وبعدين", "w ba3deen", "وبعدين", "w ba3deen", ""],
    ["suddenly", "Suddenly", "فجأة", "fag2a", "فجأة", "faj2a", "Egyptian g, Levantine j."],
    ["in-the-end", "In the end", "في الآخر", "fil-aakhir", "بالآخر", "bil-aakher", ""],
    ["i-was", "I was", "كنت", "kunt", "كنت", "kint", "Same spelling, different vowel."],
    ["there-was", "There was", "كان فيه", "kaan fiih", "كان في", "kaan fi", "Negative: makanshi fiih / ma kaan fi."],
    ["it-was", "It was", "كان", "kaan", "كان", "kaan", "Feminine: kaanit / kaanet."],
    ["the-story", "The story is that…", "الحكاية إن …", "il-7ikaaya inn …", "القصة إنو …", "il-2iSSa inno …", ""],
    ["guess-what", "And guess what?", "وتخيل إيه؟", "w tikhayyal eh?", "وتخيل شو؟", "w tkhayyal shu?", ""],
    ["luckily", "Luckily", "لحسن الحظ", "li-7usn il-7aZZ", "لحسن الحظ", "la-7usn il-7aZZ", ""],
    ["unfortunately", "Unfortunately", "للأسف", "lil-asaf", "للأسف", "lal-asaf", ""],
    ["anyway", "Anyway…", "المهم", "il-muhimm", "المهم", "il-muhimm", "The storyteller's favourite word for getting back on track."],
    ["didnt-know", "I didn't know", "ما كنتش عارف", "makuntish 3aarif", "ما كنت بعرف", "ma kint ba3ref", ""],
    ["so", "So / that's why", "عشان كده", "3ashaan kida", "مشان هيك", "mishaan heek", "kida (Egypt) and heek (Levant) both mean \"like this / so\"."],
    ["what-next", "And then what happened?", "وبعدين حصل إيه؟", "w ba3deen 7aSal eh?", "وبعدين شو صار؟", "w ba3deen shu Saar?", "The listener's line. Use it with your partner!"],
    ["once", "One time…", "مرة", "marra", "مرة", "marra", "Story opener: marra, kunt / kint…"]
  ],
  g: [
    ["Past background: kunt + present", "For what was going on (I was walking, I used to): kunt / kint + present verb. kunt baakul lamma… / kint 3am ekol lamma… = I was eating when…",
      [["I was walking when it started raining", "كنت ماشي لما الدنيا مطرت — kunt maashi lamma id-dunya maTarit", "كنت ماشي لما بلشت تشتي — kint maashi lamma ballashet tshatti"]]],
    ["Linking: w ba3deen, fa, 3ashaan kida / mishaan heek", "Join events with w ba3deen (and then), fa (so, and so), and results with 3ashaan kida / mishaan heek (that's why).",
      [["I missed the bus, so I took a taxi", "فاتني الأتوبيس، عشان كده خدت تاكسي — faatni il-utubiis, 3ashaan kida khadt taksi", "فاتني الباص، مشان هيك أخدت تاكسي — faatni il-baaS, mishaan heek akhadt taksi"]]],
    ["Keeping the listener with you", "Storytellers pause: w tikhayyal eh? / w tkhayyal shu? Listeners react: la2!, bi-gad? / 3an jad?, w ba3deen?",
      [["No way! And then?", "لأ! وبعدين؟ — la2! w ba3deen?", "لا! وبعدين؟ — la2! w ba3deen?"]]]
  ],
  b: [
    ["First I went to the café, then I went home.", ["il-awwil ru7t il-ahwa, w ba3deen rawwa7t", "il-awwil ru7t il-kafeeh w ba3deen rawwa7t il-beet", "الاول رحت القهوه وبعدين روحت"], ["bil-awwal ri7et 3al-2ahwe, w ba3deen rja3et 3al-beet", "bil-awwal ri7et 3al-2ahwe w ba3deen rawwa7et", "بالاول رحت عالقهوه وبعدين رجعت عالبيت"], ["first", "then", "went"]],
    ["Suddenly there was a big problem.", ["fag2a kaan fiih mushkila kibiira", "فجأة كان فيه مشكله كبيره"], ["faj2a kaan fi mushkle kbiire", "فجأة كان في مشكله كبيره"], ["suddenly", "there-was"]],
    ["And then what happened?", ["w ba3deen 7aSal eh", "وبعدين حصل ايه"], ["w ba3deen shu Saar", "وبعدين شو صار"], ["what-next"]],
    ["I didn't know, so I asked.", ["makuntish 3aarif, 3ashaan kida sa2alt", "ما كنتش عارف عشان كده سألت"], ["ma kint ba3ref, mishaan heek sa2alt", "ما كنت بعرف مشان هيك سألت"], ["didnt-know", "so"]],
    ["Luckily, in the end everything was fine.", ["li-7usn il-7aZZ, fil-aakhir kull 7aaga kaanit tamaam", "لحسن الحظ في الاخر كل حاجه كانت تمام"], ["la-7usn il-7aZZ, bil-aakher kill shi kaan tamaam", "لحسن الحظ بالاخر كل شي كان تمام"], ["luckily", "in-the-end"]],
    ["And guess what?", ["w tikhayyal eh", "وتخيل ايه"], ["w tkhayyal shu", "وتخيل شو"], ["guess-what"]]
  ],
  scen: "Tell your friend a short story from your life: a trip that went wrong, a funny moment, or a surprise. Your AI partner will keep asking \"and then?\". Use first, then, suddenly, and in the end.",
  sp: {
    eg: [
      ["احكيلي حاجة حصلت لك الأسبوع ده.", "i7kiili 7aaga 7aSalit lak il-usbuu3 da.", "Tell me something that happened to you this week.", ["marra", "kunt", "il-awwil", "ru7t", "مره", "كنت", "الاول", "رحت"], "il-awwil ru7t is-suu2, w fag2a shuft Kariim!"],
      ["وبعدين حصل إيه؟", "w ba3deen 7aSal eh?", "And then what happened?", ["w ba3deen", "fag2a", "وبعدين", "فجأة", "fil-aakhir", "في الاخر"], "w ba3deen 2alli innu hayitgawwiz!"],
      ["بجد؟ وإنت كنت عارف؟", "bi-gad? w inta kunt 3aarif?", "Really? And did you know?", ["makuntish", "kunt", "ما كنتش", "كنت", "la2", "لا"], "la2, makuntish 3aarif khaaliS!"],
      ["وفي الآخر؟", "w fil-aakhir?", "And in the end?", ["fil-aakhir", "في الاخر", "il-muhimm", "المهم"], "fil-aakhir it3ashsheena sawa w kaan yoom gamiil."],
      ["احكيلي حاجة وحشة حصلت لك في سفرية.", "i7kiili 7aaga wi7sha 7aSalit lak fi safariyya.", "Tell me about something bad that happened on a trip.", ["lil-asaf", "marra", "kunt", "للاسف", "مره", "كنت", "ir-ri7la", "الرحله"], "marra ir-ri7la kaanit mit2akhkhara, w lil-asaf DaT3it ish-shanTa bitaa3ti."]
    ],
    lv: [
      ["احكيلي شي صار معك هالجمعة.", "i7kiili shi Saar ma3ak hal-jim3a.", "Tell me something that happened to you this week.", ["marra", "kint", "bil-awwal", "ri7et", "مره", "كنت", "بالاول", "رحت"], "bil-awwal ri7et 3as-suu2, w faj2a shift Raami!"],
      ["وبعدين شو صار؟", "w ba3deen shu Saar?", "And then what happened?", ["w ba3deen", "faj2a", "وبعدين", "فجأة", "bil-aakher", "بالاخر"], "w ba3deen 2alli inno ra7 yitjawwaz!"],
      ["عن جد؟ وإنت كنت بتعرف؟", "3an jad? w inte kint bta3ref?", "Really? And did you know?", ["ma kint", "kint", "ما كنت", "كنت", "la2", "لا"], "la2, ma kint ba3ref abadan!"],
      ["وبالآخر؟", "w bil-aakher?", "And in the end?", ["bil-aakher", "بالاخر", "il-muhimm", "المهم"], "bil-aakher t3asheena sawa w kaan nhaar 7ilu."],
      ["احكيلي شي عاطل صار معك بسفرة.", "i7kiili shi 3aaTel Saar ma3ak b-safra.", "Tell me about something bad that happened on a trip.", ["lal-asaf", "marra", "kint", "للاسف", "مره", "كنت", "ir-ri7le", "الرحله"], "marra ir-ri7le kaanet m2akhkhara, w lal-asaf Daa3et ish-shanTa taba3i."]
    ]
  },
  li: {
    eg: ["The lost suitcase", [
      ["Sam", "مرة كنت مسافر القاهرة، والرحلة اتأخرت أربع ساعات.", "marra kunt msaafir il-qaahira, wir-ri7la it2akhkharit arba3 saa3aat.", "Once I was flying to Cairo, and the flight was delayed four hours."],
      ["Mona", "يا خبر! وبعدين؟", "ya khabar! w ba3deen?", "Oh no! And then?"],
      ["Sam", "وصلت الساعة اتنين بالليل، وتخيلي إيه؟ الشنطة ضاعت!", "wiSilt is-saa3a itneen bil-leel, w tikhayyali eh? ish-shanTa Daa3it!", "I arrived at two in the morning, and guess what? My suitcase was lost!"],
      ["Mona", "لأ! وعملت إيه؟", "la2! w 3amalt eh?", "No! And what did you do?"],
      ["Sam", "ما كنتش عارف أعمل إيه، فاتصلت بكريم. هو جه وخدني البيت.", "makuntish 3aarif a3mil eh, fa-ittaSalt bi-Kariim. huwwa geh w khadni il-beet.", "I didn't know what to do, so I called Kariim. He came and took me home."],
      ["Sam", "وفي الآخر، لحسن الحظ، الشنطة وصلت تاني يوم.", "w fil-aakhir, li-7usn il-7aZZ, ish-shanTa wiSlit taani yoom.", "And in the end, luckily, the suitcase arrived the next day."]
    ], [["How long was the flight delayed?", ["Four hours", "Two hours", "One hour", "All night"]], ["Who helped Sam?", ["Kariim", "Mona", "A taxi driver", "The hotel"]], ["What happened to the suitcase in the end?", ["It arrived the next day", "It was never found", "It was in the taxi", "Kariim had it"]]]],
    lv: ["The lost suitcase", [
      ["Sam", "مرة كنت مسافر عبيروت، والرحلة تأخرت أربع ساعات.", "marra kint msaafer 3a-beeruut, wir-ri7le t2akhkharet arba3 se3aat.", "Once I was flying to Beirut, and the flight was delayed four hours."],
      ["Lina", "يا حرام! وبعدين؟", "ya 7araam! w ba3deen?", "Oh no! And then?"],
      ["Sam", "وصلت الساعة تنتين بالليل، وتخيلي شو؟ الشنطة ضاعت!", "wSilt is-se3a tintein bil-leel, w tkhayyali shu? ish-shanTa Daa3et!", "I arrived at two in the morning, and guess what? My suitcase was lost!"],
      ["Lina", "لا! وشو عملت؟", "la2! w shu 3milt?", "No! And what did you do?"],
      ["Sam", "ما كنت بعرف شو بدي اعمل، فاتصلت برامي. إجا وأخدني عالبيت.", "ma kint ba3ref shu baddi a3mel, fa-ttaSalt b-Raami. ija w akhadni 3al-beet.", "I didn't know what to do, so I called Raami. He came and took me home."],
      ["Sam", "وبالآخر، لحسن الحظ، الشنطة وصلت تاني يوم.", "w bil-aakher, la-7usn il-7aZZ, ish-shanTa wiSlet taani yoom.", "And in the end, luckily, the suitcase arrived the next day."]
    ], [["\"w tkhayyali shu?\" means…", ["And guess what?", "And what did you think?", "And where was it?", "And then what?"]], ["Who helped Sam?", ["Raami", "Lina", "A taxi driver", "The hotel"]], ["\"bil-aakher\" means…", ["In the end", "At first", "Suddenly", "Luckily"]]]]
  },
  pairs: [["first", "il-awwil", "bil-awwal"], ["suddenly", "fag2a", "faj2a"], ["in the end", "fil-aakhir", "bil-aakher"], ["I was", "kunt", "kint"], ["there was", "kaan fiih", "kaan fi"], ["The story is…", "il-7ikaaya inn…", "il-2iSSa inno…"], ["Guess what?", "tikhayyal eh?", "tkhayyal shu?"], ["so / that's why", "3ashaan kida", "mishaan heek"], ["I didn't know", "makuntish 3aarif", "ma kint ba3ref"]],
  sounds: ["kida (Egypt) vs heek (Levant): \"like this / so\".", "kunt vs kint: listen for the vowel.", "Egyptian fiih vs Levantine fi for \"there is\"."],
  sort: [["مشان هيك", "mishaan heek", "lv"], ["عشان كده", "3ashaan kida", "eg"], ["بالآخر", "bil-aakher", "lv"], ["في الآخر", "fil-aakhir", "eg"], ["وتخيل شو؟", "w tkhayyal shu?", "lv"], ["وتخيل إيه؟", "w tikhayyal eh?", "eg"], ["ما كنت بعرف", "ma kint ba3ref", "lv"], ["ما كنتش عارف", "makuntish 3aarif", "eg"], ["القصة إنو", "il-2iSSa inno", "lv"], ["الحكاية إن", "il-7ikaaya inn", "eg"]],
  sw: [["eg", "عشان كده", "3ashaan kida", "That's why", ["mishaan heek", "مشان هيك"]], ["eg", "في الآخر", "fil-aakhir", "In the end", ["bil-aakher", "بالاخر"]], ["lv", "وبعدين شو صار؟", "w ba3deen shu Saar?", "And then what happened?", ["w ba3deen 7aSal eh", "وبعدين حصل ايه"]], ["lv", "ما كنت بعرف", "ma kint ba3ref", "I didn't know", ["makuntish 3aarif", "ما كنتش عارف"]], ["eg", "كان فيه ناس كتير", "kaan fiih naas kitiir", "There were lots of people", ["kaan fi naas ktiir", "كان في ناس كتير"]], ["lv", "فجأة", "faj2a", "Suddenly", ["fag2a"]]],
  extra: ["Tell the same 1-minute story three times: once in Egyptian, once in Levantine, once faster.", "Record your story as a voice note and listen back for mixed words.", "Tomorrow is the Phase 1 test: a 5–10 minute conversation. Rest your voice tonight and review your mistake log."]
});

arDef(31, {
  title: "Childhood memories (was / used to)",
  goal: "Talk about your childhood: where you grew up, what you used to do, and who and what you miss.",
  targets: ["Use \"used to\": kunt ba- / kint + verb", "Say where you grew up", "Say \"I remember\" and \"I miss\" the dialect way", "Tell a 1-minute childhood memory"],
  v: [
    ["when-little", "When I was little", "وأنا صغير", "w ana Sughayyar", "لما كنت زغير", "lamma kint zghiir", "Egyptians often say \"and I small\": w ana Sughayyar.", ["وأنا صغيرة", "w ana Sughayyara", "لما كنت زغيرة", "lamma kint zghiire"]],
    ["used-play", "I used to play", "كنت بلعب", "kunt bal3ab", "كنت إلعب", "kint il3ab", "Egyptian kunt + bi- form; Levantine kint + plain form."],
    ["used-go", "I used to go", "كنت بروح", "kunt baruu7", "كنت روح", "kint ruu7", ""],
    ["grew-up", "I grew up in…", "اتربيت في …", "itrabbeet fi …", "تربيت ب …", "trabbeet b …", ""],
    ["childhood", "My childhood", "طفولتي", "Tufuulti", "طفولتي", "Tfuulti", ""],
    ["neighbourhood", "The neighbourhood", "الحتة", "il-7itta", "الحارة", "il-7aara", "Egyptians also say il-manTi2a; Levantines il-7ayy."],
    ["grandma", "Grandma", "تيتة", "teeta", "تيتا", "teeta", ""],
    ["grandpa", "Grandpa", "جدو", "geddo", "جدو", "jeddo", "Egyptian g, Levantine j: the same word."],
    ["remember", "I remember", "فاكر", "faakir", "متذكر", "mitzakker", "\"Do you remember?\" faakir? / btitzakkar?", ["فاكرة", "fakra", "متذكرة", "mitzakkra"]],
    ["miss-you", "I miss you (to a man)", "وحشتني", "wa77ashtini", "اشتقتلك", "ishta2tillak", "Egyptian: YOU are the subject (you made me miss). Levantine: I longed for you."],
    ["miss-it", "I miss those days", "الأيام دي وحشاني", "il-ayyaam di wa7shaani", "اشتقت لهديك الأيام", "ishta2t la-hadiik l-iyyaam", ""],
    ["naughty", "Naughty / cheeky", "شقي", "sha2i", "شيطان", "sheeTaan", "Levantine sheeTaan (little devil) is affectionate for kids."],
    ["toy", "Toy", "لعبة", "li3ba", "لعبة", "li3be", "Also \"game\"."],
    ["in-the-past", "In the old days", "زمان", "zamaan", "زمان", "zamaan", "Zamaan kunna… / zamaan kinna… = we used to…"],
    ["summer-hol", "The summer holidays", "أجازة الصيف", "agaazit iS-Seef", "عطلة الصيفية", "3uTlet iS-Seefiyye", ""],
    ["we-used", "We used to…", "كنا بن…", "kunna bin…", "كنا ن…", "kinna n…", "kunna binruu7 / kinna nruu7 = we used to go."]
  ],
  g: [
    ["Used to: kunt + present", "Egyptian: kunt + bi- present (kunt bal3ab, kunt baruu7). Levantine: kint + present without b- (kint il3ab, kint ruu7). kaan / kaanit for he / she: kaan biyil3ab / kaan yil3ab.",
      [["My grandma used to cook every Friday", "تيتة كانت بتطبخ كل جمعة — teeta kaanit bitutbukh kull gum3a", "تيتا كانت تطبخ كل جمعة — teeta kaanet tuTbukh kill jum3a"]]],
    ["Missing someone", "Egyptian flips it: the missed thing is the subject. wa7ashtini (you – I miss), wa7ashni (he – I miss), wa7shaani (she / they – I miss). Levantine is like English: ishta2tillak (I missed you), ishta2t la-… (I miss …).",
      [["I miss my grandma", "تيتة وحشاني — teeta wa7shaani", "اشتقت لتيتا — ishta2t la-teeta"]]],
    ["Remembering", "Egyptian faakir / fakra (I remember, an -ing word). Levantine mitzakker or bitzakkar. Ask: faakir lamma…? / btitzakkar lamma…? = do you remember when…?",
      [["Do you remember when we used to play football?", "فاكر لما كنا بنلعب كورة؟ — faakir lamma kunna binil3ab kuura?", "بتتذكر لما كنا نلعب فوتبول؟ — btitzakkar lamma kinna nil3ab futbool?"]]]
  ],
  b: [
    ["When I was little, I used to play football.", ["w ana Sughayyar kunt bal3ab kuura", "w ana Sughayyara kunt bal3ab kuura", "وانا صغير كنت بلعب كوره"], ["lamma kint zghiir kint il3ab futbool", "lamma kint zghiire kint il3ab futbool", "لما كنت زغير كنت العب فوتبول"], ["when-little", "used-play", "football"]],
    ["I grew up in London.", ["itrabbeet fi landan", "اتربيت في لندن"], ["trabbeet b landan", "trabbeet bi landan", "تربيت بلندن"], ["grew-up"]],
    ["I miss you. (to a man)", ["wa7ashtini", "وحشتني", "inta wa7ashtini"], ["ishta2tillak", "اشتقتلك"], ["miss-you"]],
    ["Do you remember? (to a man)", ["faakir", "inta faakir", "فاكر"], ["btitzakkar", "inte mitzakker", "بتتذكر"], ["remember"]],
    ["We used to go to the sea every summer.", ["kunna binruu7 il-ba7r kull Seef", "كنا بنروح البحر كل صيف"], ["kinna nruu7 3al-ba7r kill Seef", "كنا نروح عالبحر كل صيف"], ["we-used", "sea", "summer"]],
    ["I miss those days.", ["il-ayyaam di wa7shaani", "الايام دي وحشاني"], ["ishta2t la-hadiik l-iyyaam", "اشتقت لهديك الايام"], ["miss-it"]]
  ],
  scen: "Your friend asks about your childhood. Talk about where you grew up, your family, what you used to do in the summer, a funny memory and what you miss most. Ask about their childhood too.",
  sp: {
    eg: [
      ["اتربيت فين؟", "itrabbeet feen?", "Where did you grow up?", ["itrabbeet", "اتربيت", "fi", "في"], "itrabbeet fi landan, bass kunna binsaafir kitiir."],
      ["كنت بتعمل إيه وإنت صغير؟", "kunt bti3mil eh w inta Sughayyar?", "What did you use to do when you were little?", ["kunt ba", "kunt", "كنت"], "kunt bal3ab kuura f-ish-shaari3 kull yoom."],
      ["كنت شقي؟", "kunt sha2i?", "Were you naughty?", ["sha2i", "aywa", "la2", "شقي", "ايوه", "لا", "awi", "اوي"], "aywa, kunt sha2i awi! Ummi kaanit bitiz3al minni."],
      ["إيه أكتر حاجة وحشاك من طفولتك؟", "eh aktar 7aaga wa7shaak min Tufuultak?", "What do you miss most from your childhood?", ["wa7shaani", "wa7ashni", "وحشاني", "وحشني", "teeta", "تيته", "agaazit", "اجازة"], "agaazit iS-Seef wa7shaani, w teeta kamaan."],
      ["فاكر أول يوم في المدرسة؟", "faakir awwil yoom fil-madrasa?", "Do you remember your first day at school?", ["faakir", "فاكر", "mish faakir", "مش فاكر", "aywa", "ايوه"], "aywa faakir! kunt khaayif w ba3ayyaT."]
    ],
    lv: [
      ["وين تربيت؟", "ween trabbeet?", "Where did you grow up?", ["trabbeet", "تربيت", "b", "ب"], "trabbeet b landan, bass kinna nsaafer ktiir."],
      ["شو كنت تعمل لما كنت زغير؟", "shu kint ta3mel lamma kint zghiir?", "What did you use to do when you were little?", ["kint", "كنت"], "kint il3ab futbool bish-shaare3 kill yoom."],
      ["كنت شيطان؟", "kint sheeTaan?", "Were you a little devil?", ["sheeTaan", "ee", "la2", "شيطان", "اي", "لا", "ktiir", "كتير"], "ee, kint ktiir sheeTaan! immi kaanet tiz3al minni."],
      ["لشو مشتاق أكتر شي من طفولتك؟", "la-shu mishtaa2 aktar shi min Tfuultak?", "What do you miss most from your childhood?", ["ishta2t", "mishtaa2", "اشتقت", "مشتاق", "teeta", "تيتا", "3uTle", "عطله"], "mishtaa2 la-3uTlet iS-Seefiyye, w la-teeta kamaan."],
      ["متذكر أول يوم بالمدرسة؟", "mitzakker awwal yoom bil-madrase?", "Do you remember your first day at school?", ["mitzakker", "متذكر", "ma bitzakkar", "ما بتذكر", "ee", "اي"], "ee mitzakker! kint khaayef w 3am ib7ki."]
    ]
  },
  li: {
    eg: ["Summers at Grandma's", [
      ["Kariim", "فاكر يا سام لما كنا بنروح إسكندرية عند تيتة؟", "faakir ya Sam lamma kunna binruu7 iskandariyya 3and teeta?", "Do you remember, Sam, when we used to go to Alexandria to Grandma's?"],
      ["Sam", "طبعا فاكر! كنا بنلعب على البحر طول اليوم.", "Tab3an faakir! kunna binil3ab 3ala l-ba7r Tuul il-yoom.", "Of course I remember! We used to play on the beach all day."],
      ["Kariim", "وتيتة كانت بتعملنا محشي كل يوم جمعة.", "w teeta kaanit bit3amalna ma7shi kull yoom gum3a.", "And Grandma used to make us stuffed vegetables every Friday."],
      ["Sam", "يا سلام! وجدو كان بيحكيلنا حكايات بالليل.", "ya salaam! w geddo kaan biyi7kiilna 7ikaayaat bil-leel.", "Oh yes! And Grandpa used to tell us stories at night."],
      ["Kariim", "وإنت كنت شقي أوي، فاكر لما كسرت الشباك؟", "w inta kunt sha2i awi, faakir lamma kasart ish-shibbaak?", "And you were so naughty, remember when you broke the window?"],
      ["Sam", "هههه، الأيام دي وحشاني أوي.", "hahaha, il-ayyaam di wa7shaani awi.", "Haha, I really miss those days."]
    ], [["Where did they spend their summers?", ["In Alexandria at Grandma's", "In Cairo", "At school", "In Luxor"]], ["What did Grandma cook on Fridays?", ["Stuffed vegetables (ma7shi)", "Fish", "Koshari", "Molokhia"]], ["What did Sam once break?", ["A window", "A toy", "A plate", "His arm"]]]],
    lv: ["Summers at Grandma's", [
      ["Raami", "بتتذكر يا سام لما كنا نروح عالضيعة عند تيتا؟", "btitzakkar ya Sam lamma kinna nruu7 3aD-Dee3a 3ind teeta?", "Do you remember, Sam, when we used to go to the village to Grandma's?"],
      ["Sam", "أكيد متذكر! كنا نلعب بالحارة طول النهار.", "akiid mitzakker! kinna nil3ab bil-7aara Tuul in-nhaar.", "Of course I remember! We used to play in the street all day."],
      ["Raami", "وتيتا كانت تعملنا كبة كل يوم جمعة.", "w teeta kaanet ta3mlilna kibbe kill yoom jum3a.", "And Grandma used to make us kibbeh every Friday."],
      ["Sam", "يا سلام! وجدو كان يحكيلنا قصص بالليل.", "ya salaam! w jeddo kaan yi7kiilna 2iSaS bil-leel.", "Oh yes! And Grandpa used to tell us stories at night."],
      ["Raami", "وإنت كنت شيطان، بتتذكر لما كسرت الشباك؟", "w inte kint sheeTaan, btitzakkar lamma kasart ish-shebbaak?", "And you were a little devil, remember when you broke the window?"],
      ["Sam", "هههه، اشتقت لهديك الأيام كتير.", "hahaha, ishta2t la-hadiik l-iyyaam ktiir.", "Haha, I really miss those days."]
    ], [["\"iD-Dee3a\" means…", ["The village", "The beach", "The school", "The city"]], ["What did Grandma cook on Fridays?", ["Kibbeh", "Stuffed vegetables", "Fish", "Hummus"]], ["\"ishta2t la-hadiik l-iyyaam\" means…", ["I miss those days", "I remember those days", "Those days were hard", "I forgot those days"]]]]
  },
  pairs: [["When I was little", "w ana Sughayyar", "lamma kint zghiir"], ["I used to play", "kunt bal3ab", "kint il3ab"], ["I remember", "faakir", "mitzakker"], ["I miss you", "wa7ashtini", "ishta2tillak"], ["neighbourhood", "il-7itta", "il-7aara"], ["Grandpa", "geddo", "jeddo"], ["naughty kid", "sha2i", "sheeTaan"], ["stories", "7awadiit / 7ikaayaat", "2iSaS"], ["village", "il-balad / il-2arya", "iD-Dee3a"]],
  sounds: ["Habitual past: Egyptian kunt bal3ab (with b), Levantine kint il3ab (without).", "Missing someone: Egyptian wa7ash (the person is the subject), Levantine ishta2 (you are the subject).", "Levantine iD-Dee3a = the home village, a big word in Lebanese and Syrian life."],
  sort: [["كنت بلعب", "kunt bal3ab", "eg"], ["كنت إلعب", "kint il3ab", "lv"], ["وحشتني", "wa7ashtini", "eg"], ["اشتقتلك", "ishta2tillak", "lv"], ["فاكر؟", "faakir?", "eg"], ["بتتذكر؟", "btitzakkar?", "lv"], ["الحتة", "il-7itta", "eg"], ["الحارة", "il-7aara", "lv"], ["الضيعة", "iD-Dee3a", "lv"], ["وأنا صغير", "w ana Sughayyar", "eg"]],
  sw: [["eg", "وحشتني", "wa7ashtini", "I miss you", ["ishta2tillak", "اشتقتلك"]], ["eg", "فاكر؟", "faakir?", "Do you remember?", ["btitzakkar", "بتتذكر", "mitzakker"]], ["lv", "كنت روح", "kint ruu7", "I used to go", ["kunt baruu7", "كنت بروح"]], ["lv", "لما كنت زغير", "lamma kint zghiir", "When I was little", ["w ana Sughayyar", "وانا صغير", "lamma kunt Sughayyar"]], ["eg", "كنا بنلعب", "kunna binil3ab", "We used to play", ["kinna nil3ab", "كنا نلعب"]], ["lv", "اشتقت لتيتا", "ishta2t la-teeta", "I miss Grandma", ["teeta wa7shaani", "تيته وحشاني"]]],
  extra: ["Tell a real childhood memory for one minute in each dialect, using \"used to\" at least five times.", "Say \"I miss…\" about five people or things, the Egyptian way and the Levantine way.", "Ask your AI partner about their childhood and react to every answer."]
});

arDef(32, {
  title: "Friends and relationships",
  goal: "Talk about the people close to you: how you met, how you get on, fall-outs and making up.",
  targets: ["Describe a friendship: how long, how you met", "Talk about \"we\" in the present: bin- vs mn-", "Fall out and make up: zi3ilna / tzaa3alna, itSaala7na / tSaala7na", "Talk about trust, loyalty and jealousy"],
  v: [
    ["best-friend", "My best friend", "صاحبي الأنتيم", "Saa7bi il-antiim", "رفيقي المقرب", "rfii2i il-m2arrab", "Egyptian antiim (from French intime). Woman: Sa7bti / rfii2ti."],
    ["we", "We", "إحنا", "i7na", "نحنا", "ni7na", "One of the clearest markers there is."],
    ["know-each", "We've known each other for…", "نعرف بعض من …", "ni3raf ba3D min …", "منعرف بعض من …", "mni3ref ba3D min …", "Levantine mn- = we + b-. Egyptian bin- but ni3raf has no b."],
    ["see-each", "We see each other every week", "بنشوف بعض كل أسبوع", "binshuuf ba3D kull usbuu3", "منشوف بعض كل جمعة", "mnshuuf ba3D kill jim3a", "Levantine jim3a = week (and jum3a = Friday)."],
    ["met-how", "How did you meet?", "اتعرفتوا إزاي؟", "it3arraftu izzaay?", "كيف تعرفتو؟", "kiif t3arraftu?", ""],
    ["get-along", "We get on well", "إحنا متفاهمين", "i7na mitfahmiin", "نحنا متفاهمين", "ni7na mitfehmiin", ""],
    ["fell-out", "We fell out", "زعلنا من بعض", "zi3ilna min ba3D", "تزاعلنا", "tzaa3alna", ""],
    ["made-up", "We made up", "اتصالحنا", "itSaala7na", "تصالحنا", "tSaala7na", ""],
    ["trust", "I trust him", "واثق فيه", "waasi2 fiih", "واثق فيه", "waase2 fii", ""],
    ["loyal", "A good, loyal person", "جدع", "gada3", "آدمي", "aadami", "Egyptian gada3 = a stand-up guy. Woman: gid3a / aadamiyye."],
    ["jealous", "Jealous", "غيران", "ghayraan", "غيران", "ghayraan", "", ["غيرانة", "ghayraana", "غيرانة", "ghayraane"]],
    ["lies", "He lies", "بيكدب", "biyikdib", "بيكذب", "byikzob", ""],
    ["engaged", "Engaged", "مخطوب", "makhTuub", "مخطوب", "makhTuub", "Woman: makhTuuba / makhTuube."],
    ["broke-up", "They broke up", "سابوا بعض", "saabu ba3D", "تركوا بعض", "taraku ba3D", ""],
    ["loves-her", "He loves her", "بيحبها", "bi7ibbaha", "بيحبها", "bi7ibba", "Levantine -a for her (bi7ibba), Egyptian -aha."],
    ["support", "He's always there for me", "دايما جنبي", "dayman gambi", "دايما حدي", "dayman 7addi", "\"Always next to me.\""]
  ],
  g: [
    ["We: i7na vs ni7na, bin- vs mn-", "Egyptian we-verbs take bi-n (binruu7, binshuuf). Levantine merges b + n into mn- (mnruu7, mnshuuf). And the pronoun: i7na / ni7na.",
      [["We go out every Friday", "إحنا بنخرج كل جمعة — i7na binukhrug kull gum3a", "نحنا منطلع كل جمعة — ni7na mniTla3 kill jum3a"]]],
    ["Each other: ba3D", "ba3D = each other in both: ni3raf ba3D / mni3ref ba3D, saabu ba3D / taraku ba3D, zayy ba3D / mitl ba3D (Day 22).",
      [["We talk to each other every day", "بنكلم بعض كل يوم — binkallim ba3D kull yoom", "منحكي مع بعض كل يوم — mni7ki ma3 ba3D kill yoom"]]],
    ["Reciprocal verbs: it-…-u / t-…-u", "\"We / they did it to each other\" verbs start with it- (Egypt) or t- (Levant): itSaala7na / tSaala7na (we made up), it3arrafna / t3arrafna (we got to know each other).",
      [["We met at university", "اتعرفنا في الجامعة — it3arrafna fig-gam3a", "تعرفنا بالجامعة — t3arrafna bij-jaam3a"]]]
  ],
  b: [
    ["We've known each other for ten years.", ["ni3raf ba3D min 3ashar siniin", "i7na ni3raf ba3D min 3ashar siniin", "نعرف بعض من عشر سنين"], ["mni3ref ba3D min 3ashr sniin", "ni7na mni3ref ba3D min 3ashr sniin", "منعرف بعض من عشر سنين"], ["know-each"]],
    ["How did you meet?", ["it3arraftu izzaay", "اتعرفتوا ازاي"], ["kiif t3arraftu", "كيف تعرفتو"], ["met-how"]],
    ["We fell out, but we made up.", ["zi3ilna min ba3D, bass itSaala7na", "زعلنا من بعض بس اتصالحنا"], ["tzaa3alna, bass tSaala7na", "تزاعلنا بس تصالحنا"], ["fell-out", "made-up"]],
    ["My best friend is always there for me.", ["Saa7bi il-antiim dayman gambi", "صاحبي الانتيم دايما جنبي"], ["rfii2i il-m2arrab dayman 7addi", "رفيقي المقرب دايما حدي"], ["best-friend", "support"]],
    ["We get on well.", ["i7na mitfahmiin", "احنا متفاهمين"], ["ni7na mitfehmiin", "نحنا متفاهمين"], ["get-along", "we"]],
    ["He's a great guy, I trust him.", ["huwwa gada3, ana waasi2 fiih", "huwwa gada3 w ana waasi2 fiih", "هو جدع انا واثق فيه"], ["huwwe aadami, ana waase2 fii", "huwwe aadami w ana waase2 fii", "هو ادمي انا واثق فيه"], ["loyal", "trust"]]
  ],
  scen: "Tell your friend about your closest friend: how you met, how long you've known each other, a time you fell out and how you made up. Then they'll tell you some gossip about a couple who broke up. React!",
  sp: {
    eg: [
      ["مين صاحبك الأنتيم؟", "miin Saa7bak il-antiim?", "Who's your best friend?", ["Saa7bi", "صاحبي", "ismu", "اسمه"], "Saa7bi il-antiim ismu Tom, w huwwa gada3 awi."],
      ["تعرفوا بعض من إمتى؟", "ti3rafu ba3D min imta?", "How long have you known each other?", ["min", "من", "ni3raf", "نعرف", "siniin", "سنين", "sana", "سنه"], "ni3raf ba3D min khamas siniin."],
      ["اتعرفتوا إزاي؟", "it3arraftu izzaay?", "How did you meet?", ["it3arrafna", "اتعرفنا", "fi", "في"], "it3arrafna fig-gam3a."],
      ["زعلتوا من بعض قبل كده؟", "zi3iltu min ba3D 2abl kida?", "Have you ever fallen out?", ["zi3ilna", "itSaala7na", "زعلنا", "اتصالحنا", "marra", "مره", "la2", "لا"], "aywa marra zi3ilna, bass itSaala7na ba3d yoomeen."],
      ["سمعت إن منى وأحمد سابوا بعض؟", "simi3t inn Mona w A7mad saabu ba3D?", "Did you hear Mona and Ahmed broke up?", ["bi-gad", "la2", "leeh", "بجد", "لا", "ليه", "ya khabar", "يا خبر"], "la2! bi-gad? leeh?"]
    ],
    lv: [
      ["مين رفيقك المقرب؟", "miin rfii2ak il-m2arrab?", "Who's your best friend?", ["rfii2i", "رفيقي", "ismo", "اسمه", "اسمو"], "rfii2i il-m2arrab ismo Tom, w huwwe ktiir aadami."],
      ["من أيمتى بتعرفو بعض؟", "min aymta bta3rfu ba3D?", "How long have you known each other?", ["min", "من", "mni3ref", "منعرف", "sniin", "سنين", "sene", "سنه"], "mni3ref ba3D min khams sniin."],
      ["كيف تعرفتو؟", "kiif t3arraftu?", "How did you meet?", ["t3arrafna", "تعرفنا", "b", "ب"], "t3arrafna bij-jaam3a."],
      ["تزاعلتو قبل؟", "tzaa3altu 2abel?", "Have you ever fallen out?", ["tzaa3alna", "tSaala7na", "تزاعلنا", "تصالحنا", "marra", "مره", "la2", "لا"], "ee marra tzaa3alna, bass tSaala7na ba3d yoomein."],
      ["سمعت إنو لينا وأحمد تركوا بعض؟", "smi3et inno Lina w A7mad taraku ba3D?", "Did you hear Lina and Ahmed broke up?", ["3an jad", "la2", "leesh", "عن جد", "لا", "ليش", "ya alla", "يا الله"], "la2! 3an jad? leesh?"]
    ]
  },
  li: {
    eg: ["Gossip at the café", [
      ["Mona", "عرفت إن أحمد وسارة سابوا بعض؟", "3irift inn A7mad w Saara saabu ba3D?", "Did you know Ahmed and Sara broke up?"],
      ["Sam", "لأ! بجد؟ دول كانوا مخطوبين!", "la2! bi-gad? dool kaanu makhTubiin!", "No! Really? They were engaged!"],
      ["Mona", "آه، هي بتقول إنه كان غيران أوي.", "aah, hiyya bit2uul innu kaan ghayraan awi.", "Yeah, she says he was really jealous."],
      ["Sam", "يا خسارة. أحمد جدع، بس فعلا غيران شوية.", "ya khsaara. A7mad gada3, bass fi3lan ghayraan shwayya.", "What a shame. Ahmed's a good guy, but he is a bit jealous."],
      ["Mona", "المهم، إحنا لازم نبقى جنبهم الاتنين.", "il-muhimm, i7na laazim nib2a gambuhum il-itneen.", "Anyway, we have to be there for both of them."],
      ["Sam", "عندك حق. يمكن يتصالحوا!", "3andik 7a22. yimkin yitSaal7u!", "You're right. Maybe they'll make up!"]
    ], [["What was Ahmed and Sara's relationship?", ["They were engaged", "They were married", "They were colleagues", "They were neighbours"]], ["Why did they break up, according to Sara?", ["He was too jealous", "He lied", "He moved away", "Money"]], ["What does Sam hope?", ["That they make up", "That Sara moves on", "That Ahmed apologises", "That they stay apart"]]]],
    lv: ["Gossip at the café", [
      ["Lina", "عرفت إنو أحمد وسارة تركوا بعض؟", "3rifet inno A7mad w Saara taraku ba3D?", "Did you know Ahmed and Sara broke up?"],
      ["Sam", "لا! عن جد؟ كانوا مخطوبين!", "la2! 3an jad? kaanu makhTubiin!", "No! Really? They were engaged!"],
      ["Lina", "إي، هي عم تقول إنو كان كتير غيران.", "ee, hiyye 3am t2uul inno kaan ktiir ghayraan.", "Yeah, she says he was really jealous."],
      ["Sam", "يا حرام. أحمد آدمي، بس فعلا غيران شوي.", "ya 7araam. A7mad aadami, bass fi3lan ghayraan shway.", "What a shame. Ahmed's a good guy, but he is a bit jealous."],
      ["Lina", "المهم، نحنا لازم نكون حدهن التنين.", "il-muhimm, ni7na laazem nkuun 7addon it-tneen.", "Anyway, we have to be there for both of them."],
      ["Sam", "معك حق. يمكن يتصالحوا!", "ma3ik 7a22. yimkin yitSaal7u!", "You're right. Maybe they'll make up!"]
    ], [["\"taraku ba3D\" means…", ["They broke up", "They got engaged", "They argued", "They met"]], ["Why did they break up, according to Sara?", ["He was too jealous", "He lied", "He moved away", "Money"]], ["\"nkuun 7addon\" means…", ["Be there for them", "Stay away from them", "Talk to them", "Visit them"]]]]
  },
  pairs: [["we", "i7na", "ni7na"], ["we see", "binshuuf", "mnshuuf"], ["best friend", "Saa7bi il-antiim", "rfii2i il-m2arrab"], ["We fell out", "zi3ilna min ba3D", "tzaa3alna"], ["They broke up", "saabu ba3D", "taraku ba3D"], ["a good guy", "gada3", "aadami"], ["next to me (there for me)", "gambi", "7addi"], ["they / them", "humma / -hum", "hinne / -on"]],
  sounds: ["Levantine mn- for \"we\" verbs (mnruu7, mnshuuf); Egyptian bin- (binruu7, binshuuf).", "They: Egyptian humma, Levantine hinne. Their: -hum vs -on (gambuhum / 7addon).", "\"Her\" on verbs: Egyptian -aha, Levantine -a (bi7ibbaha / bi7ibba)."],
  sort: [["إحنا", "i7na", "eg"], ["نحنا", "ni7na", "lv"], ["منشوف بعض", "mnshuuf ba3D", "lv"], ["بنشوف بعض", "binshuuf ba3D", "eg"], ["سابوا بعض", "saabu ba3D", "eg"], ["تركوا بعض", "taraku ba3D", "lv"], ["جدع", "gada3", "eg"], ["آدمي", "aadami", "lv"], ["تزاعلنا", "tzaa3alna", "lv"], ["صاحبي الأنتيم", "Saa7bi il-antiim", "eg"]],
  sw: [["eg", "إحنا متفاهمين", "i7na mitfahmiin", "We get on well", ["ni7na mitfehmiin", "نحنا متفاهمين"]], ["eg", "بنشوف بعض كل يوم", "binshuuf ba3D kull yoom", "We see each other every day", ["mnshuuf ba3D kill yoom", "منشوف بعض كل يوم"]], ["lv", "تركوا بعض", "taraku ba3D", "They broke up", ["saabu ba3D", "سابوا بعض"]], ["lv", "دايما حدي", "dayman 7addi", "Always there for me", ["dayman gambi", "دايما جنبي"]], ["eg", "جدع", "gada3", "A stand-up guy", ["aadami", "ادمي"]], ["lv", "تعرفنا بالجامعة", "t3arrafna bij-jaam3a", "We met at university", ["it3arrafna fig-gam3a", "اتعرفنا في الجامعه"]]],
  extra: ["Describe your three closest people: how long you've known them, how you met, what they're like.", "Practise \"we\": say ten things you and a friend do together, with bin- and then mn-.", "Gossip with your AI partner (made-up people only!) and react with bi-gad? / 3an jad?"]
});

arDef(33, {
  title: "Phones, apps and social media",
  goal: "Talk about your phone, apps and social media, and handle everyday tech problems.",
  targets: ["Ask for wifi, a charger and the password", "Talk about posting, following, stories and likes", "Describe a tech problem: cracked screen, no battery", "Say how much time you spend on your phone"],
  v: [
    ["wifi-q", "Is there wifi?", "فيه واي فاي؟", "fiih waay faay?", "في واي فاي؟", "fi waay faay?", ""],
    ["password", "What's the password?", "الباسورد إيه؟", "il-baswoord eh?", "شو الباسورد؟", "shu il-baswoord?", ""],
    ["charger", "Charger", "شاحن", "shaa7in", "شاحن", "shaa7en", "\"Have you got a charger?\" ma3aak shaa7in? / ma3ak shaa7en?"],
    ["charge", "I need to charge my phone", "محتاج أشحن الموبايل", "me7taag ash7an il-mobaayl", "بدي اشحن التلفون", "baddi ish7an it-telefoon", ""],
    ["screen", "Screen", "الشاشة", "ish-shaasha", "الشاشة", "ish-shaashe", ""],
    ["cracked", "My screen cracked", "الشاشة اتكسرت", "ish-shaasha itkasarit", "الشاشة انكسرت", "ish-shaashe nkasaret", "Egyptian it- vs Levantine n- for \"got …-ed\"."],
    ["photo", "Photo", "صورة", "Suura", "صورة", "Suura", "Take a photo of us: Sawwarna / Sawwerna."],
    ["post", "I posted", "نزلت بوست", "nazzilt post", "نزلت بوست", "nazzalet post", "nazzil / nazzel = put up, download."],
    ["download", "Download it!", "نزله", "nazzilu", "نزلو", "nazzlo", ""],
    ["follow", "I follow her (on Instagram)", "بتابعها", "bataabi3ha", "بتابعها", "bitaab3a", ""],
    ["add-me", "Add me on Instagram", "ضيفني على الإنستا", "Dayyafni 3ala l-insta", "ضيفني عالإنستا", "Deefni 3al-insta", ""],
    ["story", "Did you see my story?", "شفت الستوري بتاعتي؟", "shuft is-stoori bitaa3ti?", "شفت الستوري تبعي؟", "shift is-stoori taba3i?", ""],
    ["all-day-phone", "On my phone all day", "طول اليوم على الموبايل", "Tuul il-yoom 3al-mobaayl", "طول النهار عالتلفون", "Tuul in-nhaar 3at-telefoon", ""],
    ["addicted", "Addicted", "مدمن", "mudmin", "مدمن", "mudmen", ""],
    ["no-signal", "There's no internet", "مفيش نت", "mafiish net", "ما في نت", "ma fi net", ""],
    ["blocked", "I blocked him", "عملته بلوك", "3amaltu blok", "عملتلو بلوك", "3militlo blok", ""]
  ],
  g: [
    ["Passive: it- vs n-", "\"It got broken / it got lost\": Egyptian it- (itkasar, itsara2 = got stolen); Levantine n- (nkasar, nsara2). Feminine: itkasarit / nkasaret.",
      [["My phone got stolen", "الموبايل اتسرق — il-mobaayl itsara2", "التلفون انسرق — it-telefoon nsara2"]]],
    ["Whose? bitaa3 vs taba3", "Egyptian bitaa3 (m) / bitaa3it (f) / bituu3 (pl); Levantine taba3 / taba3it / taba3on. Add endings: bitaa3i / taba3i (mine).",
      [["Is this charger yours?", "الشاحن ده بتاعك؟ — ish-shaa7in da bitaa3ak?", "هالشاحن تبعك؟ — hash-shaa7en taba3ak?"]]],
    ["English words, Arabic grammar", "Tech words come from English but get Arabic grammar: nazzil post, 3amaltu blok, 3amalt laayk, ba3att-lak link.",
      [["Send me the link", "ابعتلي اللينك — ib3atli il-link", "بعتلي اللينك — ba3atli il-link"]]]
  ],
  b: [
    ["Is there wifi? What's the password?", ["fiih waay faay? il-baswoord eh", "فيه واي فاي الباسورد ايه"], ["fi waay faay? shu il-baswoord", "في واي فاي شو الباسورد"], ["wifi-q", "password"]],
    ["My screen cracked.", ["ish-shaasha itkasarit", "الشاشه اتكسرت"], ["ish-shaashe nkasaret", "الشاشه انكسرت"], ["cracked"]],
    ["I need to charge my phone, have you got a charger?", ["me7taag ash7an il-mobaayl, ma3aak shaa7in", "محتاج اشحن الموبايل معاك شاحن"], ["baddi ish7an it-telefoon, ma3ak shaa7en", "بدي اشحن التلفون معك شاحن"], ["charge", "charger"]],
    ["Add me on Instagram.", ["Dayyafni 3ala l-insta", "ضيفني على الانستا"], ["Deefni 3al-insta", "ضيفني عالانستا"], ["add-me"]],
    ["Did you see my story?", ["shuft is-stoori bitaa3ti", "شفت الستوري بتاعتي"], ["shift is-stoori taba3i", "شفت الستوري تبعي"], ["story"]],
    ["There's no internet.", ["mafiish net", "مفيش نت"], ["ma fi net", "ما في نت"], ["no-signal"]]
  ],
  scen: "You're at a friend's place and your phone is nearly dead. Ask for the wifi and a charger, then chat about social media: who you follow, what you post, and whether either of you is addicted to your phone.",
  sp: {
    eg: [
      ["عايز الباسورد؟", "3aayiz il-baswoord?", "Do you want the password?", ["aywa", "law sama7t", "ايوه", "لو سمحت", "shukran", "شكرا", "il-baswoord", "الباسورد"], "aywa law sama7t, w ma3aak shaa7in?"],
      ["بتقعد قد إيه على الموبايل في اليوم؟", "bti23ud 2add eh 3al-mobaayl fil-yoom?", "How long do you spend on your phone a day?", ["saa3a", "saa3teen", "ساعه", "ساعتين", "Tuul il-yoom", "طول اليوم", "kitiir", "كتير"], "bi-Saraa7a, Tuul il-yoom! ana mudmin."],
      ["بتنزل بوستات كتير؟", "btinazzil postaat kitiir?", "Do you post a lot?", ["nazzil", "نزل", "la2", "aywa", "لا", "ايوه", "saa3aat", "ساعات", "stoori", "ستوري"], "la2, saa3aat bass. bashuuf stooriyaat aktar."],
      ["مين بتتابع على الإنستا؟", "miin bititaabi3 3al-insta?", "Who do you follow on Instagram?", ["bataabi3", "بتابع", "S7aabi", "صحابي"], "bataabi3 S7aabi w shwayyit Tabbaakhiin."],
      ["الموبايل بتاعك ماله؟", "il-mobaayl bitaa3ak maalu?", "What's wrong with your phone?", ["itkasarit", "il-baTTariyya", "اتكسرت", "البطاريه", "ish-shaasha", "الشاشه", "mafiish", "مفيش"], "ish-shaasha itkasarit, w il-baTTariyya bitikhlaS bi-sur3a."]
    ],
    lv: [
      ["بدك الباسورد؟", "baddak il-baswoord?", "Do you want the password?", ["ee", "law sama7t", "اي", "لو سمحت", "merci", "ميرسي", "shukran", "شكرا", "il-baswoord", "الباسورد"], "ee law sama7t, w ma3ak shaa7en?"],
      ["قديش بتقعد عالتلفون باليوم؟", "addeesh bti23od 3at-telefoon bil-yoom?", "How long do you spend on your phone a day?", ["se3a", "se3tein", "ساعه", "ساعتين", "Tuul in-nhaar", "طول النهار", "ktiir", "كتير"], "b-Saraa7a, Tuul in-nhaar! ana mudmen."],
      ["بتنزل بوستات كتير؟", "bitnazzel postaat ktiir?", "Do you post a lot?", ["nazzel", "نزل", "la2", "ee", "لا", "اي", "marraat", "مرات", "stoori", "ستوري"], "la2, marraat bass. bshuuf stooriyaat aktar."],
      ["مين بتتابع عالإنستا؟", "miin bititaabe3 3al-insta?", "Who do you follow on Instagram?", ["bitaabe3", "بتابع", "rif2aati", "رفقاتي"], "bitaabe3 rif2aati w shway Tabbaakhiin."],
      ["شو بو تلفونك؟", "shu bo telefoonak?", "What's wrong with your phone?", ["nkasaret", "il-baTTariyye", "انكسرت", "البطاريه", "ish-shaashe", "الشاشه", "ma fi", "ما في"], "ish-shaashe nkasaret, w il-baTTariyye btikhlaS b-sur3a."]
    ]
  },
  li: {
    eg: ["Phone drama", [
      ["Sam", "يا كريم، معاك شاحن؟ البطارية خلصت.", "ya Kariim, ma3aak shaa7in? il-baTTariyya khilSit.", "Kariim, have you got a charger? My battery's dead."],
      ["Kariim", "آه، اتفضل. إنت طول اليوم على الموبايل!", "aah, itfaDDal. inta Tuul il-yoom 3al-mobaayl!", "Yeah, here. You're on your phone all day!"],
      ["Sam", "عشان الشاشة اتكسرت وبحاول أنزل صور من امبارح.", "3ashaan ish-shaasha itkasarit w ba7aawil anazzil Suwar min imbaari7.", "Because the screen cracked and I'm trying to post photos from yesterday."],
      ["Kariim", "طب الواي فاي هنا، والباسورد على الورقة دي.", "Tab il-waay faay hina, wil-baswoord 3al-wara2a di.", "Well, the wifi's here, and the password's on this piece of paper."],
      ["Sam", "شكرا. وضيفني على الإنستا، عمري ما شفت الستوري بتاعتك!", "shukran. w Dayyafni 3ala l-insta, 3umri ma shuft is-stoori bitaa3tak!", "Thanks. And add me on Instagram, I've never seen your stories!"],
      ["Kariim", "هههه، عشان عملتك بلوك!", "hahaha, 3ashaan 3amaltak blok!", "Haha, because I blocked you!"]
    ], [["What does Sam need?", ["A charger", "A new phone", "Money", "A photo"]], ["What happened to Sam's screen?", ["It cracked", "It went black", "It got wet", "Nothing"]], ["Why hasn't Sam seen Kariim's stories (the joke)?", ["Kariim blocked him", "He has no wifi", "Kariim doesn't post", "His phone is broken"]]]],
    lv: ["Phone drama", [
      ["Sam", "يا رامي، معك شاحن؟ البطارية خلصت.", "ya Raami, ma3ak shaa7en? il-baTTariyye khilSet.", "Raami, have you got a charger? My battery's dead."],
      ["Raami", "إي، تفضل. إنت طول النهار عالتلفون!", "ee, tfaDDal. inte Tuul in-nhaar 3at-telefoon!", "Yeah, here. You're on your phone all day!"],
      ["Sam", "لأنو الشاشة انكسرت وعم حاول نزل صور من مبارح.", "la2anno ish-shaashe nkasaret w 3am 7aawel nazzel Suwar min mbaare7.", "Because the screen cracked and I'm trying to post photos from yesterday."],
      ["Raami", "طيب الواي فاي هون، والباسورد عهالورقة.", "Tayyeb il-waay faay hon, wil-baswoord 3a-hal-war2a.", "Well, the wifi's here, and the password's on this piece of paper."],
      ["Sam", "شكرا. وضيفني عالإنستا، عمري ما شفت الستوري تبعك!", "shukran. w Deefni 3al-insta, 3omri ma shift is-stoori taba3ak!", "Thanks. And add me on Instagram, I've never seen your stories!"],
      ["Raami", "هههه، لأنو عملتلك بلوك!", "hahaha, la2anno 3militlak blok!", "Haha, because I blocked you!"]
    ], [["\"il-baTTariyye khilSet\" means…", ["The battery's dead", "The battery's full", "The battery's broken", "I need a battery"]], ["\"nkasaret\" means…", ["It cracked / broke", "It got lost", "It was stolen", "It's charging"]], ["Why hasn't Sam seen Raami's stories (the joke)?", ["Raami blocked him", "He has no wifi", "Raami doesn't post", "His phone is broken"]]]]
  },
  pairs: [["Is there wifi?", "fiih waay faay?", "fi waay faay?"], ["What's the password?", "il-baswoord eh?", "shu il-baswoord?"], ["phone", "il-mobaayl", "it-telefoon"], ["It cracked", "itkasarit", "nkasaret"], ["my story", "is-stoori bitaa3ti", "is-stoori taba3i"], ["Add me", "Dayyafni", "Deefni"], ["no internet", "mafiish net", "ma fi net"], ["What's wrong with it?", "maalu?", "shu bo?"]],
  sounds: ["Passive \"got broken\": Egyptian it- (itkasar), Levantine n- (nkasar).", "Possession: bitaa3 vs taba3 again, now with stories and chargers.", "\"all day\": Egyptian Tuul il-yoom, Levantine Tuul in-nhaar."],
  sort: [["اتكسرت", "itkasarit", "eg"], ["انكسرت", "nkasaret", "lv"], ["تبعي", "taba3i", "lv"], ["بتاعتي", "bitaa3ti", "eg"], ["فيه واي فاي؟", "fiih waay faay?", "eg"], ["في واي فاي؟", "fi waay faay?", "lv"], ["طول النهار", "Tuul in-nhaar", "lv"], ["طول اليوم", "Tuul il-yoom", "eg"], ["شو بو؟", "shu bo?", "lv"], ["ماله؟", "maalu?", "eg"]],
  sw: [["eg", "الشاشة اتكسرت", "ish-shaasha itkasarit", "The screen cracked", ["ish-shaashe nkasaret", "الشاشه انكسرت"]], ["eg", "الباسورد إيه؟", "il-baswoord eh?", "What's the password?", ["shu il-baswoord", "شو الباسورد"]], ["lv", "ما في نت", "ma fi net", "There's no internet", ["mafiish net", "مفيش نت"]], ["lv", "الشاحن تبعي", "ish-shaa7en taba3i", "My charger", ["ish-shaa7in bitaa3i", "الشاحن بتاعي"]], ["eg", "الموبايل اتسرق", "il-mobaayl itsara2", "The phone got stolen", ["it-telefoon nsara2", "التلفون انسرق", "il-mobaayl nsara2"]], ["lv", "ضيفني عالإنستا", "Deefni 3al-insta", "Add me on Instagram", ["Dayyafni 3ala l-insta", "ضيفني على الانستا"]]],
  extra: ["Switch your phone's language settings to Arabic for the day (if you dare).", "Describe your screen time and favourite apps out loud in both dialects.", "Ask your AI partner to play a phone-shop worker; explain what's wrong with your phone."]
});

arDef(34, {
  title: "Money, prices and work problems",
  goal: "Talk about money: borrowing, saving, bills, rising prices, and problems at work.",
  targets: ["Borrow and lend: can you lend me…? I owe you", "Talk about saving and spending", "Complain about prices and bills", "Describe a work problem: late salary, a raise, quitting"],
  v: [
    ["lend-me", "Can you lend me…?", "ممكن تسلفني …؟", "mumkin tisallifni …?", "فيك تدينّي …؟", "fiik tdayyenni …?", ""],
    ["i-owe", "I owe you", "ليك عندي", "liik 3andi", "إلك عندي", "ilak 3andi", "Literally \"you have with me\"."],
    ["no-money", "I've got no money on me", "مفيش معايا فلوس", "mafiish ma3aaya filuus", "ما معي مصاري", "ma ma3i maSaari", ""],
    ["save", "I'm saving (money)", "بحوش", "ba7awwish", "عم وفّر", "3am waffer", ""],
    ["spend", "I spend", "بصرف", "baSrif", "بصرف", "biSref", ""],
    ["pay", "I'll pay", "أنا هدفع", "ana hadfa3", "أنا رح إدفع", "ana ra7 idfa3", ""],
    ["prices-up", "Prices have gone up", "الأسعار غليت", "il-as3aar ghilyit", "الأسعار غليت", "il-as3aar ghilyet", ""],
    ["bills", "The bills", "الفواتير", "il-fawatiir", "الفواتير", "il-fawatiir", ""],
    ["cant-afford", "I can't afford it", "مش قادر أدفع", "mish 2aadir adfa3", "ما فيني إدفع", "ma fiini idfa3", ""],
    ["raise", "A pay rise", "زيادة", "ziyaada", "زيادة", "zyaade", "Levantine zyaade also means \"too much\"."],
    ["salary-late", "The salary is late", "المرتب اتأخر", "il-murattab it2akhkhar", "المعاش تأخر", "il-ma3aash t2akhkhar", "Remember: ma3aash = salary in the Levant, pension in Egypt."],
    ["fired", "I got fired", "اترفدت", "itrafadt", "انطردت", "nTaradt", ""],
    ["quit", "I quit (resigned)", "قدمت استقالتي", "2addimt isti2aalti", "قدمت استقالتي", "2addamet sti2aalti", ""],
    ["unfair", "That's not fair", "ده ظلم", "da Zulm", "هيدا ظلم", "hayda Zulm", ""],
    ["cash-card", "Cash or card?", "كاش ولا فيزا؟", "kaash walla viiza?", "كاش ولا كارت؟", "kaash willa kart?", ""],
    ["worth-it", "It's (not) worth it", "مايستاهلش", "mayistahlsh", "ما بيستاهل", "ma byistaahel", ""]
  ],
  g: [
    ["Have on you: ma3aaya / ma3i", "Money you're carrying uses ma3a (with): ma3aaya filuus / ma3i maSaari. Negative: mafiish ma3aaya / ma ma3i.",
      [["Have you got change?", "معاك فكة؟ — ma3aak fakka?", "معك فراطة؟ — ma3ak fraaTa?"]]],
    ["Owing: li + 3and", "liik 3andi / ilak 3andi = I owe you (you have with me). li 3andak / ili 3andak = you owe me.",
      [["You owe me a hundred", "ليا عندك مية — liyya 3andak miyya", "إلي عندك مية — ili 3andak miyye"]]],
    ["Can't: mish 2aadir / ma fiini", "Egyptian mish 2aadir / mish ha2dar + verb. Levantine ma fiini or ma b2der + verb.",
      [["I can't buy a car this year", "مش قادر أشتري عربية السنة دي — mish 2aadir ashtiri 3arabiyya is-sana di", "ما فيني إشتري سيارة هالسنة — ma fiini ishtiri sayyaara has-sene"]]]
  ],
  b: [
    ["Can you lend me a hundred?", ["mumkin tisallifni miyya", "ممكن تسلفني ميه"], ["fiik tdayyenni miyye", "فيك تديني ميه"], ["lend-me", "n100"]],
    ["I owe you.", ["liik 3andi", "ليك عندي"], ["ilak 3andi", "الك عندي"], ["i-owe"]],
    ["I've got no money on me.", ["mafiish ma3aaya filuus", "مفيش معايا فلوس"], ["ma ma3i maSaari", "ما معي مصاري"], ["no-money"]],
    ["Prices have gone up and I can't afford it.", ["il-as3aar ghilyit w mish 2aadir adfa3", "الاسعار غليت ومش قادر ادفع"], ["il-as3aar ghilyet w ma fiini idfa3", "الاسعار غليت وما فيني ادفع"], ["prices-up", "cant-afford"]],
    ["The salary is late again!", ["il-murattab it2akhkhar taani", "المرتب اتأخر تاني"], ["il-ma3aash t2akhkhar marra tenye", "il-ma3aash t2akhkhar kamaan marra", "المعاش تأخر مره تانيه"], ["salary-late"]],
    ["I'm saving for a holiday.", ["ba7awwish 3ashaan agaaza", "ba7awwish lil-agaaza", "بحوش عشان اجازه"], ["3am waffer la-3uTle", "3am waffer mishaan 3uTle", "عم وفر لعطله"], ["save", "day-off"]]
  ],
  scen: "A friend is having money and work trouble: the salary is late, prices have gone up, and they want to borrow money. Talk it through with them, offer advice, and tell them about your own money habits.",
  sp: {
    eg: [
      ["ممكن تسلفني ميتين جنيه؟", "mumkin tisallifni miteen gineeh?", "Can you lend me two hundred pounds?", ["akiid", "ma3lesh", "mafiish", "aywa", "اكيد", "معلش", "مفيش", "ايوه", "itfaDDal", "اتفضل"], "akiid, itfaDDal. w mish laazim tirga3hum bukra."],
      ["إنت بتحوش ولا بتصرف كل حاجة؟", "inta bit7awwish walla bitiSrif kull 7aaga?", "Do you save or spend everything?", ["ba7awwish", "baSrif", "بحوش", "بصرف"], "ba7awwish shwayya kull shahr, bass baSrif kitiir 3al-akl."],
      ["الأسعار غليت أوي، صح؟", "il-as3aar ghilyit awi, Sa77?", "Prices have gone up a lot, right?", ["Sa77", "ghilyit", "صح", "غليت", "awi", "اوي", "kull 7aaga", "كل حاجه"], "Sa77, kull 7aaga ghilyit, w il-murattab zayy ma huwwa."],
      ["المدير مش عايز يديني زيادة.", "il-mudiir mish 3aayiz yiddiini ziyaada.", "The boss won't give me a raise.", ["Zulm", "ظلم", "laazim", "لازم", "ma3lesh", "معلش", "it-kallim", "اتكلم"], "da Zulm! laazim titkallim ma3aa taani."],
      ["أنا عايز أقدم استقالتي.", "ana 3aayiz a2addim isti2aalti.", "I want to resign.", ["leeh", "ليه", "mish", "مش", "fakkar", "فكر", "Sa77", "صح"], "leeh? fakkar kwayyis il-awwil, ish-shughl mish sahl dilwa2ti."]
    ],
    lv: [
      ["فيك تدينّي ميتين؟", "fiik tdayyenni miteen?", "Can you lend me two hundred?", ["akiid", "ma3leesh", "ma ma3i", "ee", "اكيد", "معليش", "ما معي", "اي", "tfaDDal", "تفضل"], "akiid, tfaDDal. w mish laazem traj3on bukra."],
      ["إنت بتوفر ولا بتصرف كل شي؟", "inte bitwaffer willa btiSref kill shi?", "Do you save or spend everything?", ["bwaffer", "biSref", "بوفر", "بصرف", "3am waffer", "عم وفر"], "bwaffer shway kill shahr, bass biSref ktiir 3al-akl."],
      ["الأسعار غليت كتير، صح؟", "il-as3aar ghilyet ktiir, Sa77?", "Prices have gone up a lot, right?", ["Sa77", "ghilyet", "صح", "غليت", "ktiir", "كتير", "kill shi", "كل شي"], "Sa77, kill shi ghili, w il-ma3aash mitl ma huwwe."],
      ["المدير ما بدو يعطيني زيادة.", "il-mudiir ma baddo ya3Tiini zyaade.", "The boss won't give me a raise.", ["Zulm", "ظلم", "laazem", "لازم", "ma3leesh", "معليش", "ti7ki", "تحكي"], "hayda Zulm! laazem ti7ki ma3o marra tenye."],
      ["أنا بدي قدم استقالتي.", "ana baddi 2addem sti2aalti.", "I want to resign.", ["leesh", "ليش", "mish", "مش", "fakker", "فكر", "Sa77", "صح"], "leesh? fakker mnii7 bil-awwal, ish-shighl mish sahl hala2."]
    ]
  },
  li: {
    eg: ["End of the month", [
      ["Kariim", "يا سام، معاك فلوس؟ المرتب اتأخر تاني الشهر ده.", "ya Sam, ma3aak filuus? il-murattab it2akhkhar taani ish-shahr da.", "Sam, have you got any money? My salary's late again this month."],
      ["Sam", "تاني؟ ده ظلم! محتاج كام؟", "taani? da Zulm! me7taag kaam?", "Again? That's not fair! How much do you need?"],
      ["Kariim", "خمسمية جنيه بس، عشان الفواتير. الأسعار غليت أوي.", "khumsumiit gineeh bass, 3ashaan il-fawatiir. il-as3aar ghilyit awi.", "Just five hundred pounds, for the bills. Prices have gone up so much."],
      ["Sam", "اتفضل. ومش لازم ترجعهم بسرعة.", "itfaDDal. w mish laazim tirga3hum bi-sur3a.", "Here you go. And you don't have to pay it back quickly."],
      ["Kariim", "إنت جدع أوي. ليك عندي عزومة!", "inta gada3 awi. liik 3andi 3uzuuma!", "You're a true friend. I owe you a dinner!"],
      ["Sam", "ولا يهمك. بس كلم المدير، لازم ياخد باله.", "wala yhimmak. bass kallim il-mudiir, laazim yaakhud baalu.", "Don't mention it. But talk to the boss, he needs to pay attention."]
    ], [["Why does Kariim need money?", ["His salary is late", "He lost his job", "He wants a holiday", "He bought a car"]], ["How much does he need?", ["500 pounds", "200 pounds", "1,000 pounds", "50 pounds"]], ["What does Kariim say he owes Sam?", ["A dinner", "The money by tomorrow", "A favour at work", "Nothing"]]]],
    lv: ["End of the month", [
      ["Raami", "يا سام، معك مصاري؟ المعاش تأخر كمان مرة هالشهر.", "ya Sam, ma3ak maSaari? il-ma3aash t2akhkhar kamaan marra hash-shahr.", "Sam, have you got any money? My salary's late again this month."],
      ["Sam", "كمان مرة؟ هيدا ظلم! قديش بدك؟", "kamaan marra? hayda Zulm! addeesh baddak?", "Again? That's not fair! How much do you need?"],
      ["Raami", "بس خمسمية، مشان الفواتير. الأسعار غليت كتير.", "bass khamsmiyye, mishaan il-fawatiir. il-as3aar ghilyet ktiir.", "Just five hundred, for the bills. Prices have gone up so much."],
      ["Sam", "تفضل. ومش لازم ترجعن بسرعة.", "tfaDDal. w mish laazem traj3on b-sur3a.", "Here you go. And you don't have to pay it back quickly."],
      ["Raami", "إنت كتير آدمي. إلك عندي عزيمة!", "inte ktiir aadami. ilak 3andi 3aziime!", "You're a real gentleman. I owe you a dinner!"],
      ["Sam", "ولو! بس احكي مع المدير، لازم ينتبه.", "walaw! bass i7ki ma3 il-mudiir, laazem yintibih.", "Don't mention it! But talk to the boss, he needs to pay attention."]
    ], [["\"il-ma3aash t2akhkhar\" means…", ["The salary is late", "The pension stopped", "The bill is late", "The boss is late"]], ["\"ilak 3andi 3aziime\" means…", ["I owe you a dinner", "You owe me a dinner", "You're invited tonight", "Dinner's at mine"]], ["What does Sam advise?", ["Talk to the boss", "Quit the job", "Ask the bank", "Save more"]]]]
  },
  pairs: [["Can you lend me?", "mumkin tisallifni?", "fiik tdayyenni?"], ["I owe you", "liik 3andi", "ilak 3andi"], ["money", "filuus", "maSaari"], ["I'm saving", "ba7awwish", "3am waffer"], ["I can't afford it", "mish 2aadir adfa3", "ma fiini idfa3"], ["salary", "murattab", "ma3aash"], ["I got fired", "itrafadt", "nTaradt"], ["change (coins)", "fakka", "fraaTa"], ["Don't mention it", "wala yhimmak", "walaw"]],
  sounds: ["Money words are strong markers: filuus / murattab / fakka vs maSaari / ma3aash / fraaTa.", "\"Can\": Egyptian 2aadir / mumkin vs Levantine fiini / fiik.", "walaw (Levantine) = \"don't mention it\"; Egyptians say wala yhimmak or il-3afw."],
  sort: [["فكة", "fakka", "eg"], ["فراطة", "fraaTa", "lv"], ["بحوش", "ba7awwish", "eg"], ["عم وفّر", "3am waffer", "lv"], ["ليك عندي", "liik 3andi", "eg"], ["إلك عندي", "ilak 3andi", "lv"], ["ما فيني إدفع", "ma fiini idfa3", "lv"], ["مش قادر أدفع", "mish 2aadir adfa3", "eg"], ["اترفدت", "itrafadt", "eg"], ["انطردت", "nTaradt", "lv"]],
  sw: [["eg", "ممكن تسلفني؟", "mumkin tisallifni?", "Can you lend me (money)?", ["fiik tdayyenni", "فيك تديني"]], ["eg", "مفيش معايا فلوس", "mafiish ma3aaya filuus", "I've got no money on me", ["ma ma3i maSaari", "ما معي مصاري"]], ["lv", "إلك عندي", "ilak 3andi", "I owe you", ["liik 3andi", "ليك عندي"]], ["lv", "المعاش تأخر", "il-ma3aash t2akhkhar", "The salary is late", ["il-murattab it2akhkhar", "المرتب اتأخر"]], ["eg", "مش قادر أدفع", "mish 2aadir adfa3", "I can't afford it", ["ma fiini idfa3", "ما فيني ادفع"]], ["lv", "ولو!", "walaw!", "Don't mention it!", ["wala yhimmak", "ولا يهمك", "il-3afw"]]],
  extra: ["Talk through your monthly spending out loud: rent, food, bills, saving.", "Role-play borrowing money from your AI partner, then paying it back.", "Tomorrow is the Week 5 exam. Review Days 29–34 tonight."]
});

arDef(36, {
  title: "Ramadan, Eid and everyday religious expressions",
  goal: "Use the greetings and expressions that fill everyday speech, and talk about Ramadan and Eid.",
  targets: ["Greet people at Ramadan and Eid, and reply", "Use God-phrases naturally: rabbina / alla", "Talk about fasting, iftar and suhoor", "Describe what families do at Eid"],
  v: [
    ["ramadan-k", "Ramadan Kareem", "رمضان كريم", "ramaDaan kariim", "رمضان كريم", "ramaDaan kariim", "Reply: allaahu akram / alla akram."],
    ["eid-greet", "Happy Eid (to a man)", "كل سنة وإنت طيب", "kull sana w inta Tayyib", "كل عام وإنت بخير", "kill 3aam w inte b-kheer", "Also for birthdays and New Year. Reply: w inta Tayyib / w inte b-kheer."],
    ["fasting", "I'm fasting", "أنا صايم", "ana Saayim", "أنا صايم", "ana Saayem", "Woman: Sayma / Saayme."],
    ["iftar", "Iftar (breaking the fast)", "الفطار", "il-fiTaar", "الإفطار", "il-ifTaar", "In Egypt fiTaar is both breakfast and iftar."],
    ["suhoor", "Suhoor (pre-dawn meal)", "السحور", "is-su7uur", "السحور", "is-s7uur", ""],
    ["thirsty", "Thirsty", "عطشان", "3aTshaan", "عطشان", "3aTshaan", "", ["عطشانة", "3aTshaana", "عطشانة", "3aTshaane"]],
    ["thank-god", "Thank God", "الحمد لله", "il-7amdu lillaah", "الحمد لله", "il-7amdilla", "The answer to \"how are you?\", to good news, and to bad news."],
    ["god-keep", "God bless you (thanks)", "ربنا يخليك", "rabbina ykhalliik", "الله يخليك", "alla ykhalliik", "Egyptians say rabbina (our Lord) where Levantines say alla."],
    ["god-with", "God help you / good luck", "ربنا معاك", "rabbina ma3aak", "الله معك", "alla ma3ak", ""],
    ["rip", "May God rest his soul", "الله يرحمه", "allaah yir7amu", "الله يرحمه", "alla yir7amo", "Always said after mentioning someone who has died."],
    ["swear", "I swear / honestly", "والله", "wallaahi", "والله", "walla", "Used constantly, for emphasis, not just oaths."],
    ["ya-rabb", "Please God / I hope so", "يا رب", "ya rabb", "يا رب", "ya rabb", "The natural reply to a wish: hatingi7! — ya rabb!"],
    ["eidiyya", "Eid money (for kids)", "العيدية", "il-3idiyya", "العيدية", "il-3iidiyye", ""],
    ["visit-family", "We visit family", "بنزور العيلة", "binzuur il-3eela", "منزور العيلة", "mnzuur il-3eele", ""],
    ["sweets", "Sweets / desserts", "حلويات", "7alawiyyaat", "حلويات", "7ilwayaat", "Ramadan classics: kunaafa / knaafe, 2aTaayif."],
    ["mosque", "Mosque", "الجامع", "ig-gaami3", "الجامع", "ij-jaame3", "Egyptian g, Levantine j."]
  ],
  g: [
    ["Every wish has its reply", "kull sana w inta Tayyib → w inta Tayyib. kill 3aam w inte b-kheer → w inte b-kheer. ramaDaan kariim → allaahu akram. Learn them as pairs (Day 25).",
      [["Happy Eid! — And to you!", "كل سنة وإنت طيب! — وإنت طيب! (kull sana w inta Tayyib! — w inta Tayyib!)", "كل عام وإنت بخير! — وإنت بخير! (kill 3aam w inte b-kheer! — w inte b-kheer!)"]]],
    ["rabbina vs alla", "Egyptians often say rabbina (our Lord): rabbina ykhalliik, rabbina ma3aak, rabbina yustur. Levantines use alla: alla ykhalliik, alla ma3ak, alla yustor.",
      [["God bless your family", "ربنا يخليلك عيلتك — rabbina ykhalliilak 3eeltak", "الله يخليلك عيلتك — alla ykhalliilak 3eeltak"]]],
    ["These phrases are for everyone", "Christians and Muslims across Egypt and the Levant use wallaahi, il-7amdu lillaah, in shaa2 allaah and allaah yir7amu. They are part of the dialect, so use them freely.",
      [["Thank God, everything's fine", "الحمد لله، كله تمام — il-7amdu lillaah, kullu tamaam", "الحمد لله، كل شي تمام — il-7amdilla, kill shi tamaam"]]]
  ],
  b: [
    ["Happy Eid! (to a man)", ["kull sana w inta Tayyib", "كل سنه وانت طيب"], ["kill 3aam w inte b-kheer", "كل عام وانت بخير"], ["eid-greet"]],
    ["I'm fasting and I'm very thirsty.", ["ana Saayim w 3aTshaan awi", "ana Sayma w 3aTshaana awi", "انا صايم وعطشان اوي"], ["ana Saayem w ktiir 3aTshaan", "ana Saayme w ktiir 3aTshaane", "انا صايم وكتير عطشان"], ["fasting", "thirsty"]],
    ["God bless you. (thank you)", ["rabbina ykhalliik", "ربنا يخليك"], ["alla ykhalliik", "الله يخليك"], ["god-keep"]],
    ["We visit family at Eid.", ["binzuur il-3eela fil-3iid", "بنزور العيله في العيد"], ["mnzuur il-3eele bil-3iid", "منزور العيله بالعيد"], ["visit-family"]],
    ["Good luck! (God be with you)", ["rabbina ma3aak", "ربنا معاك"], ["alla ma3ak", "الله معك"], ["god-with"]],
    ["What time is iftar?", ["il-fiTaar is-saa3a kaam", "الفطار الساعه كام"], ["il-ifTaar addeesh is-se3a", "ayya se3a il-ifTaar", "الافطار اي ساعه", "الافطار قديش الساعه"], ["iftar", "time-q"]]
  ],
  scen: "It's Ramadan and your friend invites you to iftar, then it's Eid. Exchange the right greetings, talk about fasting, ask what their family does at Eid, and use God-phrases naturally in your answers.",
  sp: {
    eg: [
      ["رمضان كريم!", "ramaDaan kariim!", "Ramadan Kareem!", ["akram", "اكرم", "allaahu", "الله"], "allaahu akram!"],
      ["إنت صايم النهارده؟", "inta Saayim innahaarda?", "Are you fasting today?", ["Saayim", "صايم", "la2", "aywa", "لا", "ايوه"], "aywa Saayim, bass 3aTshaan awi!"],
      ["تعالى افطر معانا النهارده.", "ta3aala ifTar ma3aana innahaarda.", "Come and have iftar with us today.", ["ya reet", "يا ريت", "shukran", "شكرا", "rabbina", "ربنا", "haagi", "هاجي"], "ya reet! rabbina ykhalliik, haagi akiid."],
      ["كل سنة وإنت طيب!", "kull sana w inta Tayyib!", "Happy Eid!", ["w inta Tayyib", "وانت طيب", "w inti Tayyiba", "وانتي طيبه"], "w inta Tayyib!"],
      ["بتعملوا إيه في العيد؟", "bti3milu eh fil-3iid?", "What do you do at Eid?", ["binzuur", "بنزور", "binruu7", "بنروح", "binaakul", "بناكل", "il-3eela", "العيله"], "binzuur il-3eela w binaakul ka7k, w il-3iyaal biyaakhdu 3idiyya."]
    ],
    lv: [
      ["رمضان كريم!", "ramaDaan kariim!", "Ramadan Kareem!", ["akram", "اكرم", "alla", "الله"], "alla akram!"],
      ["إنت صايم اليوم؟", "inte Saayem il-yoom?", "Are you fasting today?", ["Saayem", "صايم", "la2", "ee", "لا", "اي"], "ee Saayem, bass ktiir 3aTshaan!"],
      ["تعا افطر معنا اليوم.", "ta3a ifTar ma3na il-yoom.", "Come and have iftar with us today.", ["ya reet", "يا ريت", "shukran", "شكرا", "alla", "الله", "ra7 iiji", "رح اجي"], "ya reet! alla ykhalliik, akiid ra7 iiji."],
      ["كل عام وإنت بخير!", "kill 3aam w inte b-kheer!", "Happy Eid!", ["w inte b-kheer", "وانت بخير", "w inti b-kheer", "وانتي بخير"], "w inte b-kheer!"],
      ["شو بتعملو بالعيد؟", "shu bta3emlu bil-3iid?", "What do you do at Eid?", ["mnzuur", "منزور", "mnruu7", "منروح", "mnaakol", "مناكل", "il-3eele", "العيله"], "mnzuur il-3eele w mnaakol ma3muul, w il-wleed byaakhdu 3iidiyye."]
    ]
  },
  li: {
    eg: ["Iftar invitation", [
      ["Mona", "رمضان كريم يا سام! إنت صايم؟", "ramaDaan kariim ya Sam! inta Saayim?", "Ramadan Kareem, Sam! Are you fasting?"],
      ["Sam", "الله أكرم! آه، النهارده أول يوم ليا.", "allaahu akram! aah, innahaarda awwil yoom liyya.", "Ramadan Kareem! Yes, today's my first day."],
      ["Mona", "ما شاء الله! تعالى افطر معانا، ماما عاملة محشي وكنافة.", "maa shaa2 allaah! ta3aala ifTar ma3aana, maama 3amla ma7shi w kunaafa.", "Wow! Come and have iftar with us, Mum's made stuffed veg and kunafa."],
      ["Sam", "يا ريت! ربنا يخليكي. الفطار الساعة كام؟", "ya reet! rabbina ykhalliiki. il-fiTaar is-saa3a kaam?", "I'd love to! Thank you. What time is iftar?"],
      ["Mona", "على المغرب، الساعة خمسة ونص. ما تتأخرش!", "3al-maghrib, is-saa3a khamsa w nuSS. matit2akhkharsh!", "At sunset, half past five. Don't be late!"],
      ["Sam", "والله ما هتأخر، أنا جعان من دلوقتي!", "wallaahi ma hat2akhkhar, ana ga3aan min dilwa2ti!", "I swear I won't be late, I'm already hungry!"]
    ], [["Is Sam fasting?", ["Yes, it's his first day", "No", "He stopped yesterday", "He fasts every year"]], ["What has Mona's mum made?", ["Stuffed veg and kunafa", "Fish and rice", "Koshari", "Molokhia"]], ["What time is iftar?", ["5:30", "6:00", "5:00", "7:30"]]]],
    lv: ["Iftar invitation", [
      ["Lina", "رمضان كريم يا سام! إنت صايم؟", "ramaDaan kariim ya Sam! inte Saayem?", "Ramadan Kareem, Sam! Are you fasting?"],
      ["Sam", "الله أكرم! إي، اليوم أول يوم إلي.", "alla akram! ee, il-yoom awwal yoom ili.", "Ramadan Kareem! Yes, today's my first day."],
      ["Lina", "ما شاء الله! تعا افطر معنا، ماما عاملة كبة وكنافة.", "maashalla! ta3a ifTar ma3na, maama 3aamle kibbe w knaafe.", "Wow! Come and have iftar with us, Mum's made kibbeh and kunafa."],
      ["Sam", "يا ريت! الله يخليكي. أيمتى الإفطار؟", "ya reet! alla ykhalliiki. aymta il-ifTaar?", "I'd love to! Thank you. When is iftar?"],
      ["Lina", "عالمغرب، الساعة خمسة ونص. لا تتأخر!", "3al-maghreb, is-se3a khamse w nuSS. la tit2akhkhar!", "At sunset, half past five. Don't be late!"],
      ["Sam", "والله ما رح اتأخر، أنا جوعان من هلق!", "walla ma ra7 it2akhkhar, ana juu3aan min hala2!", "I swear I won't be late, I'm already hungry!"]
    ], [["\"alla akram\" is the reply to…", ["Ramadan Kareem", "Happy Eid", "Thank you", "Goodbye"]], ["What has Lina's mum made?", ["Kibbeh and kunafa", "Fish and rice", "Stuffed veg", "Hummus"]], ["\"3al-maghreb\" means…", ["At sunset", "In the morning", "At midnight", "Before dawn"]]]]
  },
  pairs: [["Happy Eid", "kull sana w inta Tayyib", "kill 3aam w inte b-kheer"], ["God bless you", "rabbina ykhalliik", "alla ykhalliik"], ["Good luck (God be with you)", "rabbina ma3aak", "alla ma3ak"], ["Thank God", "il-7amdu lillaah", "il-7amdilla"], ["I swear", "wallaahi", "walla"], ["hungry", "ga3aan", "juu3aan"], ["mosque", "ig-gaami3", "ij-jaame3"], ["kids", "il-3iyaal", "il-wleed"]],
  sounds: ["rabbina (Egypt) vs alla (Levant) in blessings.", "Eid greetings differ completely: kull sana w inta Tayyib vs kill 3aam w inte b-kheer.", "Kids: Egyptian 3iyaal, Levantine wleed (Day 2: wlaad)."],
  sort: [["كل سنة وإنت طيب", "kull sana w inta Tayyib", "eg"], ["كل عام وإنت بخير", "kill 3aam w inte b-kheer", "lv"], ["ربنا يخليك", "rabbina ykhalliik", "eg"], ["الله يخليك", "alla ykhalliik", "lv"], ["جعان", "ga3aan", "eg"], ["جوعان", "juu3aan", "lv"], ["ربنا معاك", "rabbina ma3aak", "eg"], ["الله معك", "alla ma3ak", "lv"], ["العيال", "il-3iyaal", "eg"], ["الولاد", "il-wleed", "lv"]],
  sw: [["eg", "كل سنة وإنت طيب", "kull sana w inta Tayyib", "Happy Eid", ["kill 3aam w inte b-kheer", "كل عام وانت بخير"]], ["eg", "ربنا يخليك", "rabbina ykhalliik", "God bless you", ["alla ykhalliik", "الله يخليك"]], ["lv", "الله معك", "alla ma3ak", "Good luck", ["rabbina ma3aak", "ربنا معاك"]], ["lv", "أنا جوعان", "ana juu3aan", "I'm hungry", ["ana ga3aan", "انا جعان"]], ["eg", "الحمد لله", "il-7amdu lillaah", "Thank God", ["il-7amdilla", "الحمدلله"]], ["lv", "بالعيد", "bil-3iid", "At Eid", ["fil-3iid", "في العيد"]]],
  extra: ["Practise every greeting with its reply until you can answer without thinking.", "Use wallaahi / walla and il-7amdu lillaah / il-7amdilla at least ten times today.", "Ask your AI partner how their family spends Eid, and tell them about a holiday you celebrate."]
});

arDef(37, {
  title: "Food culture: home cooking vs eating out",
  goal: "Talk about food you love, cooking, eating out and ordering in, with the everyday food words that differ most.",
  targets: ["Learn the big food markers: bread, chicken, tomatoes, potatoes", "Describe taste: spicy, salty, sweet, bland", "Talk about cooking vs ordering in", "Describe your favourite dish and how it's made"],
  v: [
    ["bread", "Bread", "عيش", "3eesh", "خبز", "khibz", "Egyptian 3eesh literally means \"life\"."],
    ["chicken", "Chicken", "فراخ", "firaakh", "جاج", "jaaj", ""],
    ["tomatoes", "Tomatoes", "طماطم", "TamaaTim", "بندورة", "banadoora", "Egyptians also say 2uuTa."],
    ["potatoes", "Potatoes", "بطاطس", "baTaaTis", "بطاطا", "baTaaTa", ""],
    ["meat", "Meat", "لحمة", "la7ma", "لحمة", "la7me", ""],
    ["rice", "Rice", "رز", "ruzz", "رز", "rizz", ""],
    ["cook", "I cook", "بطبخ", "baTbukh", "بطبخ", "buTbukh", ""],
    ["order-in", "Shall we order food?", "نطلب أكل؟", "niTlub akl?", "منطلب أكل؟", "mniTlob akl?", ""],
    ["eat-out", "Let's eat out", "ناكل برة", "naakul barra", "مناكل برا", "mnaakol barra", ""],
    ["spicy", "Spicy", "حراق", "7araa2", "حار", "7aarr", ""],
    ["salty", "Salty", "مالح", "maali7", "مالح", "maale7", ""],
    ["sweet-t", "Sweet (taste)", "مسكر", "misakkar", "حلو", "7ilu", ""],
    ["bland", "Bland / tasteless", "ماسخ", "maasikh", "ما إلو طعمة", "ma ilo Ta3me", ""],
    ["fav-food", "My favourite food", "أكلتي المفضلة", "aklti il-mufaDDala", "أكلتي المفضلة", "aklti il-mfaDDale", ""],
    ["starving", "I'm starving", "هموت من الجوع", "hamuut min il-guu3", "رح موت من الجوع", "ra7 muut min ij-juu3", ""],
    ["home-food", "Home cooking", "أكل البيت", "akl il-beet", "أكل البيت", "akl il-beet", "Nothing beats akl il-beet, everyone agrees."]
  ],
  g: [
    ["Food words are the strongest markers", "If you say 3eesh, firaakh, TamaaTim, people hear Egypt. khibz, jaaj, banadoora, and they hear the Levant. Learn these as fixed pairs.",
      [["Chicken with rice and bread", "فراخ برز وعيش — firaakh bi-ruzz w 3eesh", "جاج مع رز وخبز — jaaj ma3 rizz w khibz"]]],
    ["Describing a dish", "Use fii / fi (there's) and ma3mul min (made of): fiih TamaaTim w baSal / fi banadoora w baSal. Egyptians say 3amalt, Levantines 3milt for \"I made\".",
      [["It's made of rice and meat", "معمول من رز ولحمة — ma3mul min ruzz w la7ma", "معمول من رز ولحمة — ma3mul min rizz w la7me"]]],
    ["Too much: awi / ktiir, ziyaada / zyaade", "Too salty: maali7 awi / ktiir maale7, or more strongly maali7 ziyaada / maale7 zyaade.",
      [["The food's a bit too spicy", "الأكل حراق شوية — il-akl 7araa2 shwayya", "الأكل حار شوي — il-akl 7aarr shway"]]]
  ],
  b: [
    ["I want chicken with rice.", ["3aayiz firaakh bi-ruzz", "3ayza firaakh bi-ruzz", "عايز فراخ برز"], ["baddi jaaj ma3 rizz", "بدي جاج مع رز"], ["chicken", "rice", "i-want"]],
    ["Shall we order food or eat out?", ["niTlub akl walla naakul barra", "نطلب اكل ولا ناكل بره"], ["mniTlob akl willa mnaakol barra", "منطلب اكل ولا مناكل برا"], ["order-in", "eat-out"]],
    ["The food is too spicy.", ["il-akl 7araa2 awi", "الاكل حراق اوي"], ["il-akl ktiir 7aarr", "il-akl 7aarr ktiir", "الاكل كتير حار"], ["spicy"]],
    ["I'm starving!", ["hamuut min il-guu3", "هموت من الجوع"], ["ra7 muut min ij-juu3", "رح موت من الجوع"], ["starving"]],
    ["Can I have some bread?", ["mumkin 3eesh", "mumkin shwayyit 3eesh", "ممكن عيش"], ["fiini aakhod khibz", "mumkin khibz", "ممكن خبز", "فيني اخد خبز"], ["bread"]],
    ["I cook every day, I love home cooking.", ["baTbukh kull yoom, ba7ibb akl il-beet", "بطبخ كل يوم بحب اكل البيت"], ["buTbukh kill yoom, b7ibb akl il-beet", "بطبخ كل يوم بحب اكل البيت"], ["cook", "home-food", "every-day"]]
  ],
  scen: "You and your friend are hungry and can't decide: cook, order in or eat out? Talk about what you both feel like, your favourite dishes, what's too spicy or too bland, and decide together.",
  sp: {
    eg: [
      ["أنا جعان. نطلب أكل ولا نطبخ؟", "ana ga3aan. niTlub akl walla niTbukh?", "I'm hungry. Shall we order or cook?", ["niTlub", "niTbukh", "naakul barra", "نطلب", "نطبخ", "ناكل بره"], "yalla niTlub, ana ta3baan awi."],
      ["إيه أكلتك المفضلة؟", "eh aklitak il-mufaDDala?", "What's your favourite food?", ["aklti", "اكلتي", "ba7ibb", "بحب", "firaakh", "فراخ"], "aklti il-mufaDDala firaakh bi-ruzz."],
      ["بتحب الأكل الحراق؟", "bit7ibb il-akl il-7araa2?", "Do you like spicy food?", ["7araa2", "حراق", "aywa", "la2", "ايوه", "لا", "shwayya", "شويه"], "aywa, bass mish 7araa2 awi."],
      ["إيه رأيك في الأكل ده؟", "eh ra2yak fil-akl da?", "What do you think of this food?", ["Ta3im", "maali7", "maasikh", "طعم", "مالح", "ماسخ", "7ilw", "حلو"], "Ta3im, bass maali7 shwayya."],
      ["بتعرف تطبخ؟", "bti3raf tuTbukh?", "Can you cook?", ["ba3raf", "بعرف", "la2", "aywa", "لا", "ايوه", "baTbukh", "بطبخ"], "aywa, ba3raf aTbukh makaruna w firaakh."]
    ],
    lv: [
      ["أنا جوعان. منطلب أكل ولا منطبخ؟", "ana juu3aan. mniTlob akl willa mnuTbukh?", "I'm hungry. Shall we order or cook?", ["mniTlob", "mnuTbukh", "mnaakol barra", "منطلب", "منطبخ", "مناكل برا"], "yalla mniTlob, ana ktiir ta3baan."],
      ["شو أكلتك المفضلة؟", "shu aklitak il-mfaDDale?", "What's your favourite food?", ["aklti", "اكلتي", "b7ibb", "بحب", "jaaj", "جاج"], "aklti il-mfaDDale jaaj ma3 rizz."],
      ["بتحب الأكل الحار؟", "bt7ibb il-akl il-7aarr?", "Do you like spicy food?", ["7aarr", "حار", "ee", "la2", "اي", "لا", "shway", "شوي"], "ee, bass mish ktiir 7aarr."],
      ["شو رأيك بهالأكل؟", "shu ra2yak b-hal-akl?", "What do you think of this food?", ["Tayyeb", "maale7", "Ta3me", "طيب", "مالح", "طعمه", "7ilu", "حلو"], "Tayyeb, bass maale7 shway."],
      ["بتعرف تطبخ؟", "bta3ref tuTbukh?", "Can you cook?", ["ba3ref", "بعرف", "la2", "ee", "لا", "اي", "buTbukh", "بطبخ"], "ee, ba3ref uTbukh makaroone w jaaj."]
    ]
  },
  li: {
    eg: ["What shall we eat?", [
      ["Kariim", "أنا هموت من الجوع! نطلب أكل؟", "ana hamuut min il-guu3! niTlub akl?", "I'm starving! Shall we order food?"],
      ["Sam", "لأ، خلينا نطبخ. أكل البيت أحسن.", "la2, khalliina niTbukh. akl il-beet a7san.", "No, let's cook. Home cooking is better."],
      ["Kariim", "ماشي. عندنا فراخ ورز وطماطم.", "maashi. 3andina firaakh w ruzz w TamaaTim.", "OK. We've got chicken, rice and tomatoes."],
      ["Sam", "حلو، أعمل فراخ بالصلصة. بس مش حراقة أوي.", "7ilw, a3mil firaakh biS-SalSa. bass mish 7araa2a awi.", "Great, I'll make chicken in tomato sauce. But not too spicy."],
      ["Kariim", "وهات العيش من المطبخ.", "w haat il-3eesh mil-maTbakh.", "And bring the bread from the kitchen."],
      ["Sam", "اتفضل. يلا، بالهنا والشفا!", "itfaDDal. yalla, bil-hana wish-shifa!", "Here you go. Come on, enjoy!"]
    ], [["What does Sam prefer?", ["Cooking at home", "Ordering in", "Eating out", "Not eating"]], ["What do they have?", ["Chicken, rice and tomatoes", "Meat and potatoes", "Fish and bread", "Only bread"]], ["What does Sam not want?", ["It too spicy", "It too salty", "Rice", "Bread"]]]],
    lv: ["What shall we eat?", [
      ["Raami", "أنا رح موت من الجوع! منطلب أكل؟", "ana ra7 muut min ij-juu3! mniTlob akl?", "I'm starving! Shall we order food?"],
      ["Sam", "لا، خلينا نطبخ. أكل البيت أطيب.", "la2, khalliina nuTbukh. akl il-beet aTyab.", "No, let's cook. Home cooking is tastier."],
      ["Raami", "ماشي. عنا جاج ورز وبندورة.", "maashi. 3anna jaaj w rizz w banadoora.", "OK. We've got chicken, rice and tomatoes."],
      ["Sam", "حلو، بعمل جاج بالبندورة. بس مش كتير حار.", "7ilu, ba3mel jaaj bil-banadoora. bass mish ktiir 7aarr.", "Great, I'll make chicken with tomatoes. But not too spicy."],
      ["Raami", "وجيب الخبز من المطبخ.", "w jiib il-khibz min il-maTbakh.", "And bring the bread from the kitchen."],
      ["Sam", "تفضل. يلا، صحتين!", "tfaDDal. yalla, Sa77tein!", "Here you go. Come on, enjoy!"]
    ], [["\"banadoora\" means…", ["Tomatoes", "Potatoes", "Onions", "Bread"]], ["\"aTyab\" means…", ["Tastier", "Cheaper", "Healthier", "Faster"]], ["\"jiib il-khibz\" means…", ["Bring the bread", "Cut the bread", "Buy the bread", "Eat the bread"]]]]
  },
  pairs: [["bread", "3eesh", "khibz"], ["chicken", "firaakh", "jaaj"], ["tomatoes", "TamaaTim", "banadoora"], ["potatoes", "baTaaTis", "baTaaTa"], ["spicy", "7araa2", "7aarr"], ["bland", "maasikh", "ma ilo Ta3me"], ["Bring…", "haat…", "jiib…"], ["tastier", "a7la / a7san", "aTyab"]],
  sounds: ["Food nouns are the fastest way to tell the dialects apart.", "haat (Egypt) vs jiib (Levant) for \"bring\".", "Levantine Tayyeb / aTyab for tasty / tastier."],
  sort: [["عيش", "3eesh", "eg"], ["خبز", "khibz", "lv"], ["فراخ", "firaakh", "eg"], ["جاج", "jaaj", "lv"], ["طماطم", "TamaaTim", "eg"], ["بندورة", "banadoora", "lv"], ["بطاطس", "baTaaTis", "eg"], ["بطاطا", "baTaaTa", "lv"], ["هات", "haat", "eg"], ["جيب", "jiib", "lv"]],
  sw: [["eg", "عيش", "3eesh", "Bread", ["khibz", "خبز"]], ["eg", "فراخ", "firaakh", "Chicken", ["jaaj", "جاج"]], ["lv", "بندورة", "banadoora", "Tomatoes", ["TamaaTim", "طماطم"]], ["lv", "جيب الخبز", "jiib il-khibz", "Bring the bread", ["haat il-3eesh", "هات العيش"]], ["eg", "حراق أوي", "7araa2 awi", "Really spicy", ["ktiir 7aarr", "كتير حار"]], ["lv", "بطاطا", "baTaaTa", "Potatoes", ["baTaaTis", "بطاطس"]]],
  extra: ["Name everything in your fridge in both dialects.", "Explain how to make your favourite dish to your AI partner.", "Next meal: describe the taste out loud. Spicy? Salty? Bland?"]
});

arDef(38, {
  title: "Sport and football talk",
  goal: "Talk about football and sport: teams, matches, scores, and your own exercise.",
  targets: ["Ask and say which team you support", "Talk about a match: won, lost, draw, the score", "Talk about your exercise: running, swimming, the gym", "React to a match like a real fan"],
  v: [
    ["match", "Match", "ماتش", "matsh", "ماتش", "maatsh", "Formal: mubaraa / mabaraa."],
    ["team", "Team", "فريق", "fari2", "فريق", "farii2", ""],
    ["support-q", "Which team do you support?", "بتشجع مين؟", "bitshagga3 miin?", "مين بتشجع؟", "miin bitshajje3?", ""],
    ["fan", "Fan", "مشجع", "mushagga3", "مشجع", "mshajje3", ""],
    ["goal", "Goal", "جون", "goon", "جول", "gool", "Egyptian goon is famous. Formal: hadaf."],
    ["won", "We won", "كسبنا", "kisibna", "ربحنا", "rbi7na", ""],
    ["lost-m", "We lost", "خسرنا", "khsirna", "خسرنا", "khsirna", "Egyptians also say itghalabna (we got beaten)."],
    ["draw", "Draw", "تعادل", "ta3aadul", "تعادل", "ta3aadol", ""],
    ["score-q", "What's the score?", "النتيجة كام؟", "in-natiiga kaam?", "قديش النتيجة؟", "addeesh in-natiije?", ""],
    ["referee", "Referee", "الحكم", "il-7akam", "الحكم", "il-7akam", "Every fan's favourite target."],
    ["player", "Player", "لعيب", "la33iib", "لاعب", "laa3eb", ""],
    ["run", "I run", "بجري", "bagri", "بركض", "birkoD", ""],
    ["swim", "I swim", "بعوم", "ba3uum", "بسبح", "bisba7", ""],
    ["gym", "The gym", "الجيم", "ig-giim", "الجيم", "ij-jiim", "Egyptians also say ig-gym; Levantines in-naadi (the club)."],
    ["plays-well", "He's playing well", "بيلعب حلو", "biyil3ab 7ilw", "عم يلعب منيح", "3am yil3ab mnii7", ""],
    ["unlucky", "Hard luck!", "حظ أوحش", "7aZZ aw7ash", "هارد لك", "haard lak", "Literally \"worse luck\". Both also say ma3lesh / ma3leesh."]
  ],
  g: [
    ["Won and lost", "Egyptian kisib (win, also earn), Levantine ribi7. Lost: khisir in both. With a team: il-ahli kisib 2-1 / il-faysali ribi7 2-1.",
      [["We won two-one", "كسبنا اتنين واحد — kisibna itneen waa7id", "ربحنا تنين واحد — rbi7na tneen wa7ad"]]],
    ["Ability: ba3raf / ba3ref", "\"I can (know how to) swim\" uses 3irif (know): ba3raf a3uum / ba3ref isba7. \"I can't\": ma ba3rafsh / ma ba3ref.",
      [["I can't swim well", "ما بعرفش أعوم كويس — ma ba3rafsh a3uum kwayyis", "ما بعرف إسبح منيح — ma ba3ref isba7 mnii7"]]],
    ["Fan reactions", "goooon! / gooool! Then: ya salaam! (wow), 7aram 3aleek ya 7akam! (shame on you, ref!), khalaaS / khalaS (it's over).",
      [["Shame on you, ref!", "حرام عليك يا حكم! — 7araam 3aleek ya 7akam!", "حرام عليك يا حكم! — 7araam 3aleek ya 7akam!"]]]
  ],
  b: [
    ["Which team do you support?", ["bitshagga3 miin", "بتشجع مين"], ["miin bitshajje3", "مين بتشجع"], ["support-q"]],
    ["We won three-nil!", ["kisibna talaata Sifr", "كسبنا تلاته صفر"], ["rbi7na tlete Sifr", "ربحنا تلاته صفر", "rbi7na tlaate Sifr"], ["won"]],
    ["What's the score?", ["in-natiiga kaam", "النتيجه كام"], ["addeesh in-natiije", "قديش النتيجه"], ["score-q"]],
    ["I run every morning.", ["bagri kull yoom iS-Sub7", "bagri kull Sabaa7", "بجري كل يوم الصبح"], ["birkoD kill yoom iS-Sub7", "birkoD kill Sab7iyye", "بركض كل يوم الصبح"], ["run", "every-day", "morning"]],
    ["He's playing well today.", ["biyil3ab 7ilw innahaarda", "بيلعب حلو النهارده"], ["3am yil3ab mnii7 il-yoom", "عم يلعب منيح اليوم"], ["plays-well"]],
    ["I swim, but I don't go to the gym.", ["ba3uum, bass mabaruu7sh ig-giim", "بعوم بس ما بروحش الجيم"], ["bisba7, bass ma bruu7 3al-jiim", "بسبح بس ما بروح عالجيم"], ["swim", "gym"]]
  ],
  scen: "You're watching a big match with a friend. Ask who they support, react to goals and bad refereeing, talk about the score, and afterwards chat about the sport you do yourself.",
  sp: {
    eg: [
      ["بتشجع مين؟", "bitshagga3 miin?", "Who do you support?", ["bashagga3", "بشجع", "il-ahli", "الاهلي", "iz-zamaalik", "الزمالك"], "bashagga3 il-ahli Tab3an!"],
      ["شفت الماتش امبارح؟", "shuft il-matsh imbaari7?", "Did you see the match yesterday?", ["shuft", "شفت", "mashuftuush", "ما شفتوش", "kisibna", "كسبنا", "khsirna", "خسرنا"], "aywa shuftu! kisibna itneen waa7id."],
      ["مين أحسن لعيب؟", "miin a7san la33iib?", "Who's the best player?", ["a7san", "احسن", "biyil3ab", "بيلعب", "Salaa7", "صلاح"], "Salaa7 Tab3an, biyil3ab 7ilw awi."],
      ["بتلعب رياضة؟", "bitil3ab riyaaDa?", "Do you play any sport?", ["bagri", "ba3uum", "ig-giim", "بجري", "بعوم", "الجيم", "la2", "لا"], "aywa, bagri kull yoom w baruu7 ig-giim saa3aat."],
      ["الحكم ظالم!", "il-7akam Zaalim!", "The ref's unfair!", ["7araam", "حرام", "ma3aak", "معاك", "awi", "اوي", "Sa77", "صح"], "7araam 3aleek ya 7akam! 3andak 7a22."]
    ],
    lv: [
      ["مين بتشجع؟", "miin bitshajje3?", "Who do you support?", ["bshajje3", "بشجع", "barSa", "برشا", "riyaal", "ريال"], "bshajje3 barSa akiid!"],
      ["شفت الماتش مبارح؟", "shift il-maatsh mbaare7?", "Did you see the match yesterday?", ["shift", "شفت", "ma shifto", "ما شفتو", "rbi7na", "ربحنا", "khsirna", "خسرنا"], "ee shifto! rbi7na tneen wa7ad."],
      ["مين أحسن لاعب؟", "miin a7san laa3eb?", "Who's the best player?", ["a7san", "احسن", "3am yil3ab", "عم يلعب", "byil3ab", "بيلعب"], "Messi akiid, byil3ab ktiir mnii7."],
      ["بتلعب رياضة؟", "btil3ab riyaaDa?", "Do you play any sport?", ["birkoD", "bisba7", "ij-jiim", "بركض", "بسبح", "الجيم", "la2", "لا"], "ee, birkoD kill yoom w bruu7 3al-jiim marraat."],
      ["الحكم ظالم!", "il-7akam Zaalem!", "The ref's unfair!", ["7araam", "حرام", "ma3ak", "معك", "ktiir", "كتير", "Sa77", "صح"], "7araam 3aleek ya 7akam! ma3ak 7a22."]
    ]
  },
  li: {
    eg: ["The derby", [
      ["Kariim", "جوووون! شفت الجون ده؟!", "goooon! shuft ig-goon da?!", "Goooal! Did you see that goal?!"],
      ["Sam", "يا سلام! إحنا كده بنكسب اتنين صفر!", "ya salaam! i7na kida binkisab itneen Sifr!", "Wow! So we're winning two-nil!"],
      ["Kariim", "استنى، الحكم بيقول أوفسايد!", "istanna, il-7akam biy2uul ofsaayd!", "Wait, the ref says offside!"],
      ["Sam", "حرام عليك يا حكم! ده مش أوفسايد خالص!", "7araam 3aleek ya 7akam! da mish ofsaayd khaaliS!", "Shame on you, ref! That's not offside at all!"],
      ["Kariim", "خلاص، النتيجة واحد صفر. بس الفريق بيلعب حلو.", "khalaaS, in-natiiga waa7id Sifr. bass il-fari2 biyil3ab 7ilw.", "That's it, the score's one-nil. But the team's playing well."],
      ["Sam", "إن شاء الله نكسب. أنا مش هقدر أنام لو خسرنا!", "in shaa2 allaah nikisb. ana mish ha2dar anaam law khsirna!", "Hopefully we'll win. I won't be able to sleep if we lose!"]
    ], [["Why was the second goal disallowed?", ["Offside", "A foul", "Handball", "It wasn't disallowed"]], ["What's the score now?", ["One-nil", "Two-nil", "One-one", "Nil-nil"]], ["What does Sam say if they lose?", ["He won't be able to sleep", "He'll stop watching", "He'll blame Kariim", "He doesn't care"]]]],
    lv: ["The derby", [
      ["Raami", "جووول! شفت هالجول؟!", "gooool! shift hal-gool?!", "Goooal! Did you see that goal?!"],
      ["Sam", "يا سلام! هيك نحنا رابحين تنين صفر!", "ya salaam! heek ni7na raab7iin tneen Sifr!", "Wow! So we're winning two-nil!"],
      ["Raami", "استنى، الحكم عم يقول أوفسايد!", "stanna, il-7akam 3am y2uul ofsaayd!", "Wait, the ref says offside!"],
      ["Sam", "حرام عليك يا حكم! هيدا مش أوفسايد أبدا!", "7araam 3aleek ya 7akam! hayda mish ofsaayd abadan!", "Shame on you, ref! That's not offside at all!"],
      ["Raami", "خلص، النتيجة واحد صفر. بس الفريق عم يلعب منيح.", "khalaS, in-natiije wa7ad Sifr. bass il-farii2 3am yil3ab mnii7.", "That's it, the score's one-nil. But the team's playing well."],
      ["Sam", "إن شاء الله منربح. ما رح نام إذا خسرنا!", "in shaa2 alla mnirba7. ma ra7 naam iza khsirna!", "Hopefully we'll win. I won't sleep if we lose!"]
    ], [["\"raab7iin\" means…", ["Winning", "Losing", "Drawing", "Playing"]], ["What's the score now?", ["One-nil", "Two-nil", "One-one", "Nil-nil"]], ["\"mnirba7\" means…", ["We'll win", "We'll lose", "We'll play", "We'll score"]]]]
  },
  pairs: [["goal", "goon", "gool"], ["We won", "kisibna", "rbi7na"], ["Who do you support?", "bitshagga3 miin?", "miin bitshajje3?"], ["What's the score?", "in-natiiga kaam?", "addeesh in-natiije?"], ["player", "la33iib", "laa3eb"], ["I run", "bagri", "birkoD"], ["I swim", "ba3uum", "bisba7"], ["at all", "khaaliS", "abadan"], ["if", "law", "iza"]],
  sounds: ["Egyptian goon vs Levantine gool: the most famous football difference.", "Run and swim are totally different verbs: gara / 3aam vs rakaD / siba7.", "\"Not at all\": Egyptian khaaliS, Levantine abadan."],
  sort: [["جون", "goon", "eg"], ["جول", "gool", "lv"], ["كسبنا", "kisibna", "eg"], ["ربحنا", "rbi7na", "lv"], ["بجري", "bagri", "eg"], ["بركض", "birkoD", "lv"], ["بعوم", "ba3uum", "eg"], ["بسبح", "bisba7", "lv"], ["مش أوفسايد خالص", "mish ofsaayd khaaliS", "eg"], ["مش أوفسايد أبدا", "mish ofsaayd abadan", "lv"]],
  sw: [["eg", "كسبنا", "kisibna", "We won", ["rbi7na", "ربحنا"]], ["eg", "بجري كل يوم", "bagri kull yoom", "I run every day", ["birkoD kill yoom", "بركض كل يوم"]], ["lv", "جول!", "gool!", "Goal!", ["goon", "جون"]], ["lv", "قديش النتيجة؟", "addeesh in-natiije?", "What's the score?", ["in-natiiga kaam", "النتيجه كام"]], ["eg", "بعوم", "ba3uum", "I swim", ["bisba7", "بسبح"]], ["lv", "عم يلعب منيح", "3am yil3ab mnii7", "He's playing well", ["biyil3ab 7ilw", "بيلعب حلو", "biyil3ab kwayyis"]]],
  extra: ["Commentate the last few minutes of any match (or an imaginary one) out loud in one dialect.", "Talk about your weekly exercise in both dialects.", "Debate the best player in the world with your AI partner."]
});

arDef(39, {
  title: "Films and series: retelling a plot",
  goal: "Talk about what you're watching and retell the plot of a film or series without getting lost.",
  targets: ["Ask and recommend: have you seen…? I recommend…", "Say what a story is about", "Retell a plot in the present tense", "Avoid spoilers: don't spoil it!"],
  v: [
    ["series", "Series (TV)", "مسلسل", "musalsal", "مسلسل", "musalsal", "Ramadan is peak season for Arabic series."],
    ["episode", "Episode", "حلقة", "7al2a", "حلقة", "7al2a", ""],
    ["actor", "Actor", "ممثل", "mumassil", "ممثل", "mumassel", "Actress: mumassila / mumassle."],
    ["about", "It's about…", "بيتكلم عن …", "biyitkallim 3an …", "بيحكي عن …", "bi7ki 3an …", "Literally \"it speaks about\" — itkallim vs 7aka again (Day 19)."],
    ["hero", "The main character", "البطل", "il-baTal", "البطل", "il-baTal", "Female lead: il-baTala / il-baTale."],
    ["ending", "The ending", "النهاية", "in-nihaaya", "النهاية", "in-nihaaye", ""],
    ["no-spoil", "Don't spoil it for me!", "ما تحرقهوليش!", "mat7ra2huliish!", "لا تحرقلي ياه!", "la t7ri2li yaah!", "Literally \"don't burn it for me\"."],
    ["recommend", "I recommend you watch it", "أنصحك تشوفه", "anSa7ak tshuufu", "بنصحك تشوفو", "binSa7ak tshuufo", ""],
    ["turns-out", "It turns out that…", "يطلع إن …", "yiTla3 inn …", "بيطلع إنو …", "byiTla3 inno …", "The plot-twist verb in both dialects: Tili3 = turn out."],
    ["scary", "Scary / horror", "رعب", "ru3b", "رعب", "ru3b", "A horror film: film ru3b."],
    ["boring", "Boring", "ممل", "mumill", "ممل", "mumell", "Also Egyptian: yiza22a2 = it makes you fed up."],
    ["funny-film", "Really funny", "يموت من الضحك", "yimawwit miD-Di7k", "بيموت من الضحك", "bimawwet min iD-D7ik", "\"It kills (you) from laughing\"."],
    ["subtitles", "Subtitles", "ترجمة", "targama", "ترجمة", "tarjame", ""],
    ["falls-love", "He falls in love with her", "بيحبها", "bi7ibbaha", "بيغرم فيها", "byighram fiiha", ""],
    ["season", "Season", "سيزون", "siizon", "موسم", "mawsim", "Both are understood everywhere."],
    ["have-seen", "Have you seen…?", "شفت …؟", "shuft …?", "شفت …؟", "shift …?", ""]
  ],
  g: [
    ["Retell in the present", "Plots are told in the present, like English. Egyptian bi- (biyisaafir, biyi2aabil); Levantine b- (bisaafer, bishuuf). Link with w ba3deen, fag2a / faj2a (Day 29).",
      [["He travels to Cairo and meets a girl", "بيسافر القاهرة ويقابل بنت — biysaafir il-qaahira w yi2aabil bint", "بيسافر عالقاهرة وبيتعرف على بنت — bisaafer 3al-qaahira w byit3arraf 3ala bint"]]],
    ["Second verb without bi-", "After the first verb, the next one often drops bi-: biyruu7 yishtighil (he goes to work), byruu7 yishtighel. Same after 3aayiz / badd (Day 18).",
      [["She decides to leave", "بتقرر تمشي — bit2arrar timshi", "بتقرر تفل — bit2arrer tfell"]]],
    ["Twist: yiTla3 inn / byiTla3 inno", "\"It turns out\" is Tili3 in both dialects: Tili3 innu kaddaab / Tili3 inno kazzaab = it turned out he was a liar.",
      [["It turns out he's her brother!", "يطلع إنه أخوها! — yiTla3 innu akhuuha!", "بيطلع إنو خيها! — byiTla3 inno khayya!"]]]
  ],
  b: [
    ["Have you seen this series?", ["shuft il-musalsal da", "شفت المسلسل ده"], ["shift hal-musalsal", "شفت هالمسلسل"], ["have-seen", "series"]],
    ["Don't spoil it for me!", ["mat7ra2huliish", "ma t7ra2huliish", "ما تحرقهوليش"], ["la t7ri2li yaah", "لا تحرقلي ياه"], ["no-spoil"]],
    ["It's about a family in Cairo.", ["biyitkallim 3an 3eela fil-qaahira", "بيتكلم عن عيله في القاهره"], ["bi7ki 3an 3eele bil-qaahira", "بيحكي عن عيله بالقاهره"], ["about"]],
    ["I recommend you watch it, it's really funny.", ["anSa7ak tshuufu, yimawwit miD-Di7k", "انصحك تشوفه يموت من الضحك"], ["binSa7ak tshuufo, bimawwet min iD-D7ik", "بنصحك تشوفو بيموت من الضحك"], ["recommend", "funny-film"]],
    ["The ending was boring.", ["in-nihaaya kaanit mumilla", "النهايه كانت مممله", "النهايه كانت ممله"], ["in-nihaaye kaanet mumelle", "النهايه كانت ممله"], ["ending", "boring"]],
    ["It turns out that he's lying.", ["yiTla3 innu biyikdib", "يطلع انه بيكدب"], ["byiTla3 inno 3am yikzob", "byiTla3 inno byikzob", "بيطلع انو عم يكذب"], ["turns-out", "lies"]]
  ],
  scen: "Recommend a film or series you love to your friend. Tell them what it's about, describe the main character, retell the first part of the plot, and stop before the twist so you don't spoil it. Then ask what they're watching.",
  sp: {
    eg: [
      ["بتتفرج على إيه اليومين دول؟", "bititfarrag 3ala eh il-yomeen dool?", "What are you watching these days?", ["batfarrag", "بتفرج", "musalsal", "مسلسل", "film", "فيلم"], "batfarrag 3ala musalsal maSri gamiil awi."],
      ["بيتكلم عن إيه؟", "biyitkallim 3an eh?", "What's it about?", ["biyitkallim", "بيتكلم", "3an", "عن"], "biyitkallim 3an waa7id biysaafir landan 3ashaan yishtighil."],
      ["مين البطل؟", "miin il-baTal?", "Who's the lead?", ["il-baTal", "البطل", "mumassil", "ممثل", "ismu", "اسمه"], "il-baTal mumassil ismu A7mad 7ilmi, dammu khafiif awi."],
      ["وفي الآخر حصل إيه؟", "w fil-aakhir 7aSal eh?", "And what happened in the end?", ["mat7ra2", "ما تحرق", "mish ha2ullak", "مش هقولك", "shuufu", "شوفه"], "mish ha2ullak! shuufu inta."],
      ["تنصحني أشوفه؟", "tinSa7ni ashuufu?", "Do you recommend I watch it?", ["anSa7ak", "انصحك", "aywa", "ايوه", "la2", "لا"], "aywa, anSa7ak tshuufu, yimawwit miD-Di7k."]
    ],
    lv: [
      ["شو عم تحضر هالأيام؟", "shu 3am t7Dar hal-iyyaam?", "What are you watching these days?", ["3am i7Dar", "عم احضر", "musalsal", "مسلسل", "film", "فيلم"], "3am i7Dar musalsal suuri ktiir 7ilu."],
      ["عن شو بيحكي؟", "3an shu bi7ki?", "What's it about?", ["bi7ki", "بيحكي", "3an", "عن"], "bi7ki 3an wa7ad bisaafer 3a-landan mishaan yishtighel."],
      ["مين البطل؟", "miin il-baTal?", "Who's the lead?", ["il-baTal", "البطل", "mumassel", "ممثل", "ismo", "اسمو", "اسمه"], "il-baTal mumassel ismo Taim 7asan, ktiir mnii7."],
      ["وبالآخر شو صار؟", "w bil-aakher shu Saar?", "And what happened in the end?", ["la t7ri2", "لا تحرق", "ma ra7 2illak", "ما رح قلك", "shuufo", "شوفو"], "ma ra7 2illak! shuufo inte."],
      ["بتنصحني شوفو؟", "btinSa7ni shuufo?", "Do you recommend I watch it?", ["binSa7ak", "بنصحك", "ee", "اي", "la2", "لا"], "ee, binSa7ak tshuufo, bimawwet min iD-D7ik."]
    ]
  },
  li: {
    eg: ["The new series", [
      ["Mona", "شفت المسلسل الجديد؟ كل الناس بتتكلم عنه.", "shuft il-musalsal ig-gidiid? kull in-naas bititkallim 3annu.", "Have you seen the new series? Everyone's talking about it."],
      ["Sam", "لسه. بيتكلم عن إيه؟", "lissa. biyitkallim 3an eh?", "Not yet. What's it about?"],
      ["Mona", "عن واحد فقير بيشتغل في فندق، وفجأة يكسب فلوس كتير.", "3an waa7id fa2iir biyishtighil fi fundu2, w fag2a yiksab filuus kitiir.", "About a poor guy who works in a hotel, and suddenly wins loads of money."],
      ["Sam", "وبعدين؟", "w ba3deen?", "And then?"],
      ["Mona", "وبعدين يطلع إن صاحبه الأنتيم... لأ، مش هحرقهولك!", "w ba3deen yiTla3 inn Saa7bu il-antiim... la2, mish ha7ra2hulak!", "And then it turns out his best friend... no, I won't spoil it for you!"],
      ["Sam", "هههه، ماشي. هشوفه النهارده بالليل.", "hahaha, maashi. hashuufu innahaarda bil-leel.", "Haha, OK. I'll watch it tonight."]
    ], [["Where does the main character work?", ["In a hotel", "In a bank", "In a café", "In an office"]], ["What happens suddenly?", ["He wins lots of money", "He loses his job", "He falls in love", "He travels"]], ["Why does Mona stop?", ["She doesn't want to spoil it", "She forgot", "Sam interrupted", "She hasn't finished it"]]]],
    lv: ["The new series", [
      ["Lina", "شفت المسلسل الجديد؟ كل الناس عم تحكي عنه.", "shift il-musalsal ij-jdiid? kill in-naas 3am ti7ki 3anno.", "Have you seen the new series? Everyone's talking about it."],
      ["Sam", "لسا. عن شو بيحكي؟", "lissa. 3an shu bi7ki?", "Not yet. What's it about?"],
      ["Lina", "عن واحد فقير بيشتغل بأوتيل، وفجأة بيربح مصاري كتير.", "3an wa7ad fa2iir bishtighel b-oteel, w faj2a byirba7 maSaari ktiir.", "About a poor guy who works in a hotel, and suddenly wins loads of money."],
      ["Sam", "وبعدين؟", "w ba3deen?", "And then?"],
      ["Lina", "وبعدين بيطلع إنو رفيقه المقرب... لا، ما رح احرقلك ياه!", "w ba3deen byiTla3 inno rfii2o il-m2arrab... la2, ma ra7 i7ri2lak yaah!", "And then it turns out his best friend... no, I won't spoil it for you!"],
      ["Sam", "هههه، ماشي. رح شوفو اليوم بالليل.", "hahaha, maashi. ra7 shuufo il-yoom bil-leel.", "Haha, OK. I'll watch it tonight."]
    ], [["\"3an shu bi7ki?\" means…", ["What's it about?", "Who's in it?", "Where is it?", "Is it good?"]], ["What happens suddenly?", ["He wins lots of money", "He loses his job", "He falls in love", "He travels"]], ["\"ma ra7 i7ri2lak yaah\" means…", ["I won't spoil it for you", "I won't watch it with you", "I won't tell anyone", "I won't burn it"]]]]
  },
  pairs: [["It's about…", "biyitkallim 3an…", "bi7ki 3an…"], ["I'm watching", "batfarrag", "3am i7Dar / 3am itfarraj"], ["Don't spoil it!", "mat7ra2huliish!", "la t7ri2li yaah!"], ["I recommend", "anSa7ak", "binSa7ak"], ["It turns out", "yiTla3 inn", "byiTla3 inno"], ["season", "siizon", "mawsim"], ["I won't tell you", "mish ha2ullak", "ma ra7 2illak"], ["poor", "fa2iir", "fa2iir"]],
  sounds: ["Levantines often say 7iDir (attend) for watching TV: 3am i7Dar musalsal.", "\"It\" as an object in Levantine: yaah (t7ri2li yaah = spoil it for me).", "Egyptian future mish ha- vs Levantine ma ra7 for \"won't\"."],
  sort: [["بيحكي عن", "bi7ki 3an", "lv"], ["بيتكلم عن", "biyitkallim 3an", "eg"], ["عم احضر", "3am i7Dar", "lv"], ["بتفرج", "batfarrag", "eg"], ["لا تحرقلي ياه", "la t7ri2li yaah", "lv"], ["ما تحرقهوليش", "mat7ra2huliish", "eg"], ["مش هقولك", "mish ha2ullak", "eg"], ["ما رح قلك", "ma ra7 2illak", "lv"], ["أنصحك", "anSa7ak", "eg"], ["بنصحك", "binSa7ak", "lv"]],
  sw: [["eg", "بيتكلم عن إيه؟", "biyitkallim 3an eh?", "What's it about?", ["3an shu bi7ki", "عن شو بيحكي", "shu bi7ki"]], ["eg", "مش هقولك", "mish ha2ullak", "I won't tell you", ["ma ra7 2illak", "ما رح قلك"]], ["lv", "بنصحك تشوفو", "binSa7ak tshuufo", "I recommend you watch it", ["anSa7ak tshuufu", "انصحك تشوفه"]], ["lv", "عم احضر مسلسل", "3am i7Dar musalsal", "I'm watching a series", ["batfarrag 3ala musalsal", "بتفرج على مسلسل"]], ["eg", "يطلع إنه…", "yiTla3 innu…", "It turns out he…", ["byiTla3 inno…", "بيطلع انو…"]], ["lv", "لا تحرقلي ياه!", "la t7ri2li yaah!", "Don't spoil it!", ["mat7ra2huliish", "ما تحرقهوليش"]]],
  extra: ["Retell the last film you watched in 90 seconds, in the present tense, in each dialect.", "Watch 10 minutes of an Egyptian or Syrian series with Arabic subtitles and note five phrases.", "Ask your AI partner to recommend something and question them about it."]
});

arDef(40, {
  title: "Slang pack 1: everyday reactions",
  goal: "React like a native: surprise, approval, disbelief, joking, calming people down.",
  targets: ["React to news: wow, no way, oh no", "Approve: amazing, cool", "Say you're joking, and calm someone down", "Address friends casually: dude / mate"],
  v: [
    ["oh-no", "Oh no! / Good grief!", "يا نهار أبيض!", "ya nahaar abyaD!", "يا ويلي!", "ya weeli!", "Egyptian: literally \"what a white day!\" Also ya nahaar iswid for really bad news."],
    ["amazing", "Amazing! / Gorgeous!", "تحفة!", "tu7fa!", "بيجنن!", "bijannen!", "Egyptian tu7fa = a masterpiece. Levantine bijannen = it drives you crazy (in a good way)."],
    ["no-way", "No way! / Come on!", "لا يا شيخ!", "la ya sheekh!", "لك لا!", "lak la2!", "Levantine lak is an all-purpose \"hey, you!\" opener."],
    ["dude", "Dude / mate", "يا عم", "ya 3amm", "يا زلمة", "ya zalame", "Egyptians also say ya basha, ya m3allim, ya brins."],
    ["kidding", "I'm kidding", "بهزر", "bahazzar", "عم امزح", "3am imza7", "\"Are you kidding?\" inta bithazzar? / 3am timza7?"],
    ["calm-down", "Calm down", "اهدى", "ihda", "روق", "rawwe2", "Also Levantine: rawwe2 7aalak. Egyptian: rayya7 nafsak."],
    ["dont-care", "I don't care", "مش فارقة معايا", "mish far2a ma3aaya", "ما بتفرق معي", "ma bitfer2 ma3i", ""],
    ["so-so", "So-so", "نص نص", "nuSS nuSS", "ماشي الحال", "maashi l-7aal", "Levantine maashi l-7aal = it's going OK."],
    ["leave-it", "Leave it to me", "سيبها عليا", "sibha 3alayya", "خليها عليي", "khalliiha 3layyi", "Egyptian saab = leave; Levantine khalla."],
    ["enough", "Enough! / That's it!", "خلاص!", "khalaaS!", "خلص!", "khalaS!", ""],
    ["whats-news", "What's new?", "إيه الأخبار؟", "eh il-akhbaar?", "شو الأخبار؟", "shu l-akhbaar?", ""],
    ["hilarious", "You're killing me (laughing)!", "موتتني من الضحك!", "mawwittini miD-Di7k!", "موتتني من الضحك!", "mawwattni min iD-D7ik!", ""],
    ["no-problem", "No worries", "ولا يهمك", "wala yhimmak", "ولا يهمك", "wala yhimmak", "Both say it; Levantines also say walaw."],
    ["what-a-thing", "Wow, look at that!", "يا سلام!", "ya salaam!", "يا سلام!", "ya salaam!", "Can be sarcastic too, depending on tone."],
    ["for-real", "For real?", "بجد؟", "bi-gad?", "عن جد؟", "3an jad?", "Day 13 favourites, now with attitude."],
    ["hurry", "Get a move on!", "يلا بسرعة!", "yalla bi-sur3a!", "يلا قوام!", "yalla 2awaam!", "Levantine 2awaam = quickly."]
  ],
  g: [
    ["Tone does half the work", "ya salaam! can be delight or sarcasm. khalaaS / khalaS can be \"done!\" or \"stop it!\". Copy the melody of the dialogues, not just the words.",
      [["Wow, look at you! (impressed)", "يا سلام عليك! — ya salaam 3aleek!", "يا سلام عليك! — ya salaam 3aleek!"]]],
    ["Commands with -ha / -o", "Leave it: sibha / khalliiha (it = a matter, feminine). Leave him: sibu / khallii. Calm down to a woman: ihdi / rawi2i.",
      [["Leave him alone", "سيبه في حاله — sibu fi 7aalu", "خليه بحاله — khallii b-7aalo"]]],
    ["Casual address", "Friends call each other ya 3amm, ya basha, ya m3allim (Egypt) or ya zalame, ya khayyo (Levant). With women: ya bint, ya ostaaza / ya Sabiyye, ya 7ilwe (careful: affectionate!).",
      [["Dude, where are you?", "يا عم إنت فين؟ — ya 3amm inta feen?", "يا زلمة وينك؟ — ya zalame weenak?"]]]
  ],
  b: [
    ["Dude, I'm kidding!", ["ya 3amm, bahazzar", "يا عم بهزر"], ["ya zalame, 3am imza7", "يا زلمه عم امزح"], ["dude", "kidding"]],
    ["This is amazing!", ["da tu7fa", "di tu7fa", "ده تحفه"], ["hayda bijannen", "هيدا بيجنن", "haad bijannen"], ["amazing"]],
    ["Calm down, leave it to me.", ["ihda, sibha 3alayya", "اهدى سيبها عليا"], ["rawwe2, khalliiha 3layyi", "روق خليها عليي"], ["calm-down", "leave-it"]],
    ["Honestly, I don't care.", ["bi-Saraa7a mish far2a ma3aaya", "بصراحه مش فارقه معايا"], ["b-Saraa7a ma bitfer2 ma3i", "بصراحه ما بتفرق معي"], ["honestly", "dont-care"]],
    ["How was it? — So-so.", ["kaan 3aamil izzaay? nuSS nuSS", "nuSS nuSS", "نص نص"], ["kiif kaan? maashi l-7aal", "maashi l-7aal", "ماشي الحال"], ["so-so"]],
    ["No way! For real?", ["la ya sheekh! bi-gad", "لا يا شيخ بجد"], ["lak la2! 3an jad", "لك لا عن جد"], ["no-way", "for-real"]]
  ],
  scen: "Your friend has a stream of news for you: some great, some terrible, some unbelievable, some jokes. React to every single line with the right slang, then calm them down when they panic about something small.",
  sp: {
    eg: [
      ["خدت الشغلانة الجديدة!", "khatt ish-shughlaana ig-gidiida!", "I got the new job!", ["tu7fa", "mabruuk", "تحفه", "مبروك", "bi-gad", "بجد", "ya salaam", "يا سلام"], "bi-gad? mabruuk ya 3amm! tu7fa!"],
      ["الموبايل وقع في البحر!", "il-mobaayl wi2i3 fil-ba7r!", "My phone fell in the sea!", ["ya nahaar", "يا نهار", "la ya sheekh", "لا يا شيخ", "ihda", "اهدى"], "ya nahaar abyaD! la ya sheekh!"],
      ["بهزر، الموبايل معايا أهو!", "bahazzar, il-mobaayl ma3aaya aho!", "Kidding, my phone's right here!", ["bithazzar", "بتهزر", "ya 3amm", "يا عم", "hahaha", "ههه"], "ya 3amm! inta bithazzar? mawwittini!"],
      ["عندي امتحان بكرة وأنا مش مذاكر خالص!", "3andi imti7aan bukra w ana mish mzaakir khaaliS!", "I've got an exam tomorrow and I haven't studied at all!", ["ihda", "اهدى", "sibha", "سيبها", "matit2la2sh", "ma ti2la2sh", "ما تقلقش"], "ihda, sibha 3alayya, hanzaakir sawa."],
      ["الفيلم كان عامل إزاي؟", "il-film kaan 3aamil izzaay?", "How was the film?", ["nuSS nuSS", "نص نص", "tu7fa", "تحفه", "mumill", "ممل"], "nuSS nuSS, bi-Saraa7a."]
    ],
    lv: [
      ["أخدت الشغلة الجديدة!", "akhadt ish-shaghle ij-jdiide!", "I got the new job!", ["bijannen", "mabruuk", "بيجنن", "مبروك", "3an jad", "عن جد", "ya salaam", "يا سلام"], "3an jad? mabruuk ya zalame! bijannen!"],
      ["التلفون وقع بالبحر!", "it-telefoon wi2e3 bil-ba7r!", "My phone fell in the sea!", ["ya weeli", "يا ويلي", "lak la2", "لك لا", "rawwe2", "روق"], "ya weeli! lak la2!"],
      ["عم امزح، التلفون معي!", "3am imza7, it-telefoon ma3i!", "Kidding, my phone's right here!", ["3am timza7", "عم تمزح", "ya zalame", "يا زلمه", "hahaha", "ههه"], "ya zalame! 3am timza7? mawwattni!"],
      ["عندي امتحان بكرا وما درست أبدا!", "3andi imti7aan bukra w ma darast abadan!", "I've got an exam tomorrow and I haven't studied at all!", ["rawwe2", "روق", "khalliiha", "خليها", "la ti2la2", "لا تقلق"], "rawwe2, khalliiha 3layyi, mnidrus sawa."],
      ["كيف كان الفيلم؟", "kiif kaan il-film?", "How was the film?", ["maashi l-7aal", "ماشي الحال", "bijannen", "بيجنن", "mumell", "ممل"], "maashi l-7aal, b-Saraa7a."]
    ]
  },
  li: {
    eg: ["Big news", [
      ["Kariim", "يا عم سام! خمن إيه؟ أنا اتخطبت!", "ya 3amm Sam! khamman eh? ana itkhaTabt!", "Sam, dude! Guess what? I got engaged!"],
      ["Sam", "لا يا شيخ! بجد؟ مبروك! ده تحفة!", "la ya sheekh! bi-gad? mabruuk! da tu7fa!", "No way! For real? Congrats! That's amazing!"],
      ["Kariim", "بهزر طبعا! بس أنا عايز أخطب فعلا.", "bahazzar Tab3an! bass ana 3aayiz akhTub fi3lan.", "Kidding, of course! But I really do want to get engaged."],
      ["Sam", "يا نهار أبيض! خضتني!", "ya nahaar abyaD! khaDDetni!", "Good grief! You scared me!"],
      ["Kariim", "اهدى يا باشا. هي مش عارفة لسه.", "ihda ya baasha. hiyya mish 3arfa lissa.", "Calm down, boss. She doesn't know yet."],
      ["Sam", "خلاص، سيبها عليا! هساعدك.", "khalaaS, sibha 3alayya! hasa3dak.", "Right, leave it to me! I'll help you."]
    ], [["Did Kariim really get engaged?", ["No, he was joking", "Yes", "Yes, last week", "He got married"]], ["What does Kariim really want?", ["To get engaged", "A new job", "To travel", "Money"]], ["What does Sam offer?", ["To help him", "To lend him money", "To find someone else", "To tell her"]]]],
    lv: ["Big news", [
      ["Raami", "يا زلمة سام! خمن شو؟ أنا خطبت!", "ya zalame Sam! khamman shu? ana khaTabt!", "Sam, mate! Guess what? I got engaged!"],
      ["Sam", "لك لا! عن جد؟ مبروك! بيجنن!", "lak la2! 3an jad? mabruuk! bijannen!", "No way! For real? Congrats! That's amazing!"],
      ["Raami", "عم امزح أكيد! بس أنا بدي اخطب عن جد.", "3am imza7 akiid! bass ana baddi ikhTob 3an jad.", "Kidding, obviously! But I really do want to get engaged."],
      ["Sam", "يا ويلي! خوفتني!", "ya weeli! khawwaftni!", "Oh my God! You scared me!"],
      ["Raami", "روق يا خيي. هي ما بتعرف لسا.", "rawwe2 ya khayyi. hiyye ma bta3ref lissa.", "Calm down, bro. She doesn't know yet."],
      ["Sam", "خلص، خليها عليي! رح ساعدك.", "khalaS, khalliiha 3layyi! ra7 saa3dak.", "Right, leave it to me! I'll help you."]
    ], [["\"lak la2!\" means…", ["No way!", "No thanks", "Stop it!", "Not now"]], ["\"3am imza7\" means…", ["I'm kidding", "I'm serious", "I'm scared", "I'm engaged"]], ["\"rawwe2 ya khayyi\" means…", ["Calm down, bro", "Hurry up, bro", "Listen, bro", "Thanks, bro"]]]]
  },
  pairs: [["Oh no!", "ya nahaar abyaD!", "ya weeli!"], ["Amazing!", "tu7fa!", "bijannen!"], ["No way!", "la ya sheekh!", "lak la2!"], ["dude / mate", "ya 3amm", "ya zalame"], ["I'm kidding", "bahazzar", "3am imza7"], ["Calm down", "ihda", "rawwe2"], ["So-so", "nuSS nuSS", "maashi l-7aal"], ["Leave it to me", "sibha 3alayya", "khalliiha 3layyi"], ["You scared me", "khaDDetni", "khawwaftni"]],
  sounds: ["Slang is where dialects differ most. Never mix ya 3amm with 3am imza7!", "Levantine lak opens all sorts of emotional sentences: lak shu?, lak la2!", "Egyptian sibha (leave it) vs Levantine khalliiha."],
  sort: [["يا نهار أبيض!", "ya nahaar abyaD!", "eg"], ["يا ويلي!", "ya weeli!", "lv"], ["تحفة!", "tu7fa!", "eg"], ["بيجنن!", "bijannen!", "lv"], ["بهزر", "bahazzar", "eg"], ["عم امزح", "3am imza7", "lv"], ["يا زلمة", "ya zalame", "lv"], ["يا عم", "ya 3amm", "eg"], ["روق", "rawwe2", "lv"], ["اهدى", "ihda", "eg"]],
  sw: [["eg", "بهزر", "bahazzar", "I'm kidding", ["3am imza7", "عم امزح"]], ["eg", "تحفة!", "tu7fa!", "Amazing!", ["bijannen", "بيجنن"]], ["lv", "يا زلمة", "ya zalame", "Dude / mate", ["ya 3amm", "يا عم"]], ["lv", "لك لا!", "lak la2!", "No way!", ["la ya sheekh", "لا يا شيخ"]], ["eg", "سيبها عليا", "sibha 3alayya", "Leave it to me", ["khalliiha 3layyi", "خليها عليي"]], ["lv", "ماشي الحال", "maashi l-7aal", "So-so / getting by", ["nuSS nuSS", "نص نص"]]],
  extra: ["React out loud to ten real news headlines with today's slang.", "Have your AI partner tell you outrageous news; react to every line.", "Pick three slang words per dialect to use all day today."]
});

arDef(41, {
  title: "Complaining politely (and not so politely)",
  goal: "Complain effectively: in a restaurant, a shop or to a neighbour, from polite to firm.",
  targets: ["Open politely: excuse me, there's a problem", "Explain the problem clearly", "Ask for a fix or your money back", "Get firmer: this is unacceptable, I want the manager"],
  v: [
    ["problem", "Excuse me, there's a problem", "لو سمحت، فيه مشكلة", "law sama7t, fiih mushkila", "لو سمحت، في مشكلة", "law sama7t, fi mushkle", ""],
    ["not-ordered", "This isn't what I ordered", "ده مش اللي طلبته", "da mish illi Talabtu", "هيدا مش يلي طلبتو", "hayda mish yalli Talabto", ""],
    ["waiting-hour", "I've been waiting an hour", "بقالي ساعة مستني", "ba2aali saa3a mistanni", "صرلي ساعة ناطر", "Sarli se3a naaTer", "Combines Day 15 and Day 26."],
    ["money-back", "I want my money back", "عايز فلوسي", "3aayiz filuusi", "بدي مصرياتي", "baddi maSriyyaati", ""],
    ["unacceptable", "This is unacceptable", "ده مش معقول", "da mish ma32uul", "هيدا مش معقول", "hayda mish ma32uul", ""],
    ["fed-up", "I'm fed up", "زهقت", "zih2it", "زهقت", "zhi2et", ""],
    ["noise", "Noise", "دوشة", "dawsha", "ضجة", "Dajje", ""],
    ["lower-vol", "Turn it down, please", "وطي الصوت لو سمحت", "waTTi iS-Soot law sama7t", "وطي الصوت لو سمحت", "waTTi iS-Soot law sama7t", ""],
    ["fix-it", "Can you fix it?", "ممكن تصلحه؟", "mumkin tiSalla7u?", "فيك تصلحو؟", "fiik tSalle7o?", ""],
    ["respect", "With all due respect", "مع احترامي", "ma3a i7tiraami", "مع احترامي", "ma3 i7tiraami", "Usually followed by something not very respectful."],
    ["last-time", "This is the last time", "دي آخر مرة", "di aakhir marra", "هاي آخر مرة", "haay aakher marra", ""],
    ["what-is-this", "What is this?!", "إيه ده؟!", "eh da?!", "شو هيدا؟!", "shu hayda?!", ""],
    ["not-my-fault", "It's not my fault", "مش غلطتي", "mish ghalTiti", "مش غلطتي", "mish ghalTti", ""],
    ["apologise", "I'm really sorry", "أنا آسف جدا", "ana aasif giddan", "أنا كتير آسف", "ana ktiir aasef", "Woman: asfa / aasfe."],
    ["talk-manager", "I want to speak to the manager", "عايز أكلم المدير", "3aayiz akallim il-mudiir", "بدي احكي مع المدير", "baddi i7ki ma3 il-mudiir", ""],
    ["exchange", "I want to exchange it", "عايز أغيره", "3aayiz aghayyaru", "بدي غيرو", "baddi ghayyro", ""]
  ],
  g: [
    ["Three levels", "Polite: law sama7t, fiih mushkila / fi mushkle. Firm: da mish ma32uul / hayda mish ma32uul. Last resort: 3aayiz akallim il-mudiir / baddi i7ki ma3 il-mudiir.",
      [["Excuse me, the food is cold", "لو سمحت، الأكل بارد — law sama7t, il-akl baarid", "لو سمحت، الأكل بارد — law sama7t, il-akl baared"]]],
    ["\"The one that\": illi / yalli", "Egyptian illi, Levantine yalli (or illi): da mish illi Talabtu / hayda mish yalli Talabto = this isn't what I ordered.",
      [["The man who was here", "الراجل اللي كان هنا — ir-raagil illi kaan hina", "الرجال يلي كان هون — ir-rijjaal yalli kaan hon"]]],
    ["Apologising back", "When they apologise: ma3lesh, 7aSal kheer / ma3leesh, ma Saar shi (no harm done). Or stay firm: ma3lesh di mish kifaaya / ma3leesh mish kfaaye (sorry isn't enough).",
      [["No harm done", "حصل خير — 7aSal kheer", "ما صار شي — ma Saar shi"]]]
  ],
  b: [
    ["Excuse me, there's a problem.", ["law sama7t, fiih mushkila", "لو سمحت فيه مشكله"], ["law sama7t, fi mushkle", "لو سمحت في مشكله"], ["problem"]],
    ["This isn't what I ordered.", ["da mish illi Talabtu", "ده مش اللي طلبته"], ["hayda mish yalli Talabto", "هيدا مش يلي طلبتو", "haad mish illi Talabto"], ["not-ordered"]],
    ["I've been waiting an hour!", ["ba2aali saa3a mistanni", "ba2aali saa3a mistanniyya", "بقالي ساعه مستني"], ["Sarli se3a naaTer", "Sarli se3a naaTra", "صرلي ساعه ناطر"], ["waiting-hour"]],
    ["This is unacceptable, I want to speak to the manager.", ["da mish ma32uul, 3aayiz akallim il-mudiir", "ده مش معقول عايز اكلم المدير"], ["hayda mish ma32uul, baddi i7ki ma3 il-mudiir", "هيدا مش معقول بدي احكي مع المدير"], ["unacceptable", "talk-manager"]],
    ["Can you fix it?", ["mumkin tiSalla7u", "ممكن تصلحه"], ["fiik tSalle7o", "فيك تصلحو"], ["fix-it"]],
    ["I want to exchange it or get my money back.", ["3aayiz aghayyaru aw 3aayiz filuusi", "3aayiz aghayyaru walla 3aayiz filuusi", "عايز اغيره او عايز فلوسي"], ["baddi ghayyro aw baddi maSriyyaati", "baddi ghayyro willa baddi maSriyyaati", "بدي غيرو او بدي مصرياتي"], ["exchange", "money-back"]]
  ],
  scen: "Your AI partner plays a waiter, then a shop assistant, then a noisy neighbour. Complain to each one: start politely, explain the problem, and get firmer if they don't help. Get a result each time.",
  sp: {
    eg: [
      ["أيوه، أي خدمة؟", "aywa, ayy khidma?", "Yes, can I help?", ["law sama7t", "لو سمحت", "mushkila", "مشكله", "da mish", "ده مش"], "law sama7t, da mish illi Talabtu. ana Talabt firaakh."],
      ["معلش، المطبخ زحمة النهارده.", "ma3lesh, il-maTbakh za7ma innahaarda.", "Sorry, the kitchen's busy today.", ["ba2aali", "بقالي", "mish ma32uul", "مش معقول", "mistanni", "مستني"], "ba2aali saa3a mistanni, da mish ma32uul!"],
      ["الجزمة مالها؟", "ig-gazma maalha?", "What's wrong with the shoes?", ["3aayiz", "عايز", "aghayyar", "اغير", "filuusi", "فلوسي", "maSyuuba", "مقطوعه"], "it2aTa3it ba3d yoomeen. 3aayiz aghayyarha aw 3aayiz filuusi."],
      ["فيه حاجة يا أستاذ؟", "fiih 7aaga ya ustaaz?", "Is something the matter, sir?", ["dawsha", "دوشه", "waTTi", "وطي", "law sama7t", "لو سمحت"], "law sama7t, fiih dawsha kitiir. waTTi iS-Soot shwayya."],
      ["أنا آسف جدا.", "ana aasif giddan.", "I'm really sorry.", ["ma3lesh", "معلش", "7aSal kheer", "حصل خير"], "ma3lesh, 7aSal kheer."]
    ],
    lv: [
      ["أهلا، كيف فيني ساعدك؟", "ahla, kiif fiini saa3dak?", "Hello, how can I help you?", ["law sama7t", "لو سمحت", "mushkle", "مشكله", "hayda mish", "هيدا مش"], "law sama7t, hayda mish yalli Talabto. ana Talabt jaaj."],
      ["معليش، المطبخ عجقة اليوم.", "ma3leesh, il-maTbakh 3aj2a il-yoom.", "Sorry, the kitchen's busy today.", ["Sarli", "صرلي", "mish ma32uul", "مش معقول", "naaTer", "ناطر"], "Sarli se3a naaTer, hayda mish ma32uul!"],
      ["شو بو الصباط؟", "shu bo iS-Sabbaat?", "What's wrong with the shoes?", ["baddi", "بدي", "ghayyro", "غيرو", "maSriyyaati", "مصرياتي", "n2aTa3", "انقطع"], "n2aTa3 ba3d yoomein. baddi ghayyro aw baddi maSriyyaati."],
      ["في شي يا أستاذ؟", "fi shi ya asteez?", "Is something the matter, sir?", ["Dajje", "ضجه", "waTTi", "وطي", "law sama7t", "لو سمحت"], "law sama7t, fi Dajje ktiir. waTTi iS-Soot shway."],
      ["أنا كتير آسف.", "ana ktiir aasef.", "I'm really sorry.", ["ma3leesh", "معليش", "ma Saar shi", "ما صار شي"], "ma3leesh, ma Saar shi."]
    ]
  },
  li: {
    eg: ["The wrong order", [
      ["Sam", "لو سمحت، فيه مشكلة. ده مش اللي طلبته.", "law sama7t, fiih mushkila. da mish illi Talabtu.", "Excuse me, there's a problem. This isn't what I ordered."],
      ["Waiter", "إزاي؟ ده فراخ مشوية.", "izzaay? da firaakh mashwiyya.", "How so? This is grilled chicken."],
      ["Sam", "أنا طلبت سمك، وبقالي ساعة مستني!", "ana Talabt samak, w ba2aali saa3a mistanni!", "I ordered fish, and I've been waiting an hour!"],
      ["Waiter", "معلش يا فندم، المطبخ زحمة النهارده.", "ma3lesh ya fandim, il-maTbakh za7ma innahaarda.", "Sorry, sir, the kitchen's busy today."],
      ["Sam", "مع احترامي، ده مش معقول. عايز أكلم المدير.", "ma3a i7tiraami, da mish ma32uul. 3aayiz akallim il-mudiir.", "With respect, this is unacceptable. I want to speak to the manager."],
      ["Waiter", "حاضر. والأكل النهارده على حسابنا.", "7aaDir. wil-akl innahaarda 3ala 7isaabna.", "Of course. And today's meal is on us."]
    ], [["What did Sam order?", ["Fish", "Grilled chicken", "Meat", "A sandwich"]], ["What's the waiter's excuse?", ["The kitchen's busy", "They ran out of fish", "The chef is ill", "Sam ordered chicken"]], ["How does it end?", ["The meal is free", "Sam leaves", "Sam eats the chicken", "The manager refuses"]]]],
    lv: ["The wrong order", [
      ["Sam", "لو سمحت، في مشكلة. هيدا مش يلي طلبتو.", "law sama7t, fi mushkle. hayda mish yalli Talabto.", "Excuse me, there's a problem. This isn't what I ordered."],
      ["Waiter", "كيف يعني؟ هيدا جاج مشوي.", "kiif ya3ni? hayda jaaj mashwi.", "How so? This is grilled chicken."],
      ["Sam", "أنا طلبت سمك، وصرلي ساعة ناطر!", "ana Talabt samak, w Sarli se3a naaTer!", "I ordered fish, and I've been waiting an hour!"],
      ["Waiter", "معليش أستاذ، المطبخ عجقة اليوم.", "ma3leesh asteez, il-maTbakh 3aj2a il-yoom.", "Sorry, sir, the kitchen's busy today."],
      ["Sam", "مع احترامي، هيدا مش معقول. بدي احكي مع المدير.", "ma3 i7tiraami, hayda mish ma32uul. baddi i7ki ma3 il-mudiir.", "With respect, this is unacceptable. I want to speak to the manager."],
      ["Waiter", "تكرم. والأكل اليوم على حسابنا.", "tikram. wil-akl il-yoom 3ala 7saabna.", "Of course. And today's meal is on us."]
    ], [["\"Sarli se3a naaTer\" means…", ["I've been waiting an hour", "I'll wait an hour", "I waited an hour ago", "Wait an hour"]], ["What's the waiter's excuse?", ["The kitchen's busy", "They ran out of fish", "The chef is ill", "Sam ordered chicken"]], ["\"3ala 7saabna\" means…", ["On us (free)", "On your bill", "Our mistake", "On the house account"]]]]
  },
  pairs: [["There's a problem", "fiih mushkila", "fi mushkle"], ["the one that / what", "illi", "yalli"], ["I've been waiting", "ba2aali… mistanni", "Sarli… naaTer"], ["my money", "filuusi", "maSriyyaati"], ["noise", "dawsha", "Dajje"], ["shoes", "gazma", "Sabbaat"], ["No harm done", "7aSal kheer", "ma Saar shi"], ["sir (polite)", "ya fandim", "asteez"]],
  sounds: ["Egyptian ya fandim (sir / madam) is very Egyptian service language.", "Shoes: Egyptian gazma, Levantine Sabbaat (or kundara).", "Levantine yalli for \"who / which / what\"."],
  sort: [["فيه مشكلة", "fiih mushkila", "eg"], ["في مشكلة", "fi mushkle", "lv"], ["مصرياتي", "maSriyyaati", "lv"], ["فلوسي", "filuusi", "eg"], ["دوشة", "dawsha", "eg"], ["ضجة", "Dajje", "lv"], ["صباط", "Sabbaat", "lv"], ["جزمة", "gazma", "eg"], ["حصل خير", "7aSal kheer", "eg"], ["ما صار شي", "ma Saar shi", "lv"]],
  sw: [["eg", "بقالي ساعة مستني", "ba2aali saa3a mistanni", "I've been waiting an hour", ["Sarli se3a naaTer", "صرلي ساعه ناطر"]], ["eg", "عايز فلوسي", "3aayiz filuusi", "I want my money back", ["baddi maSriyyaati", "بدي مصرياتي"]], ["lv", "هيدا مش يلي طلبتو", "hayda mish yalli Talabto", "This isn't what I ordered", ["da mish illi Talabtu", "ده مش اللي طلبته"]], ["lv", "بدي احكي مع المدير", "baddi i7ki ma3 il-mudiir", "I want to speak to the manager", ["3aayiz akallim il-mudiir", "عايز اكلم المدير"]], ["eg", "حصل خير", "7aSal kheer", "No harm done", ["ma Saar shi", "ما صار شي"]], ["lv", "في ضجة كتير", "fi Dajje ktiir", "There's a lot of noise", ["fiih dawsha kitiir", "فيه دوشه كتير"]]],
  extra: ["Rehearse three complaints (restaurant, shop, neighbour) at all three levels: polite, firm, manager.", "Ask your AI partner to be a difficult shop assistant who won't give refunds.", "Tomorrow is the Week 6 exam. Review Days 36–41."]
});

arDef(43, {
  title: "Giving advice: if I were you",
  goal: "Ask for advice and give it: you should, if I were you, don't, try, it's up to you.",
  targets: ["Ask: what should I do?", "Advise: if I were you, you should, you'd better", "Warn: don't do that", "Hand the decision back: it's up to you"],
  v: [
    ["what-do-i", "What should I do?", "أعمل إيه؟", "a3mil eh?", "شو بعمل؟", "shu ba3mel?", ""],
    ["if-i-were", "If I were you…", "لو أنا مكانك …", "law ana makaanak …", "لو أنا محلك …", "law ana ma7allak …", "Egyptian makaan, Levantine ma7all: both mean \"place\"."],
    ["should", "You should…", "المفروض …", "il-mafruuD …", "لازم …", "laazem …", "Egyptian il-mafruuD tiruu7 = you're supposed to go."],
    ["better-you", "You'd better…", "أحسنلك …", "a7sanlak …", "أحسنلك …", "a7sanlak …", ""],
    ["my-advice", "My advice to you", "نصيحتي ليك", "naSii7ti liik", "نصيحتي إلك", "naSii7ti ilak", ""],
    ["try", "Try…!", "جرب", "garrab", "جرب", "jarreb", "Egyptian g, Levantine j."],
    ["dont-do", "Don't do that", "ما تعملش كده", "mati3milsh kida", "لا تعمل هيك", "la ta3mel heek", ""],
    ["think-it", "Think about it", "فكر فيها", "fakkar fiiha", "فكر فيها", "fakker fiiha", ""],
    ["talk-him", "Talk to him", "كلمه", "kallimu", "احكي معه", "i7ki ma3o", ""],
    ["ignore", "Ignore him", "طنشه", "Tannishu", "لا تعبرو", "la t3abbro", ""],
    ["up-to-you", "It's up to you", "براحتك", "bi-raa7tak", "عراحتك", "3a-raa7tak", "Literally \"at your ease\"."],
    ["be-patient", "Be patient", "اصبر", "iSbur", "اصبر", "Sbor", ""],
    ["trust-me", "Trust me", "صدقني", "Sadda2ni", "صدقني", "Sadde2ni", ""],
    ["no-point", "There's no point", "مفيش فايدة", "mafiish fayda", "ما في فايدة", "ma fi faayde", ""],
    ["worth-try", "It's worth a try", "تستاهل تجرب", "tistaahil tigarrab", "بتستاهل تجرب", "btistaahel tjarreb", ""],
    ["in-your-place", "In your place, I'd…", "مكانك كنت …", "makaanak kunt …", "محلك كنت …", "ma7allak kint …", "kunt + past verb = I would have: makaanak kunt sibtu."]
  ],
  g: [
    ["If I were you + kunt", "law ana makaanak / ma7allak, kunt + past: law ana makaanak, kunt kallimtu (I'd have talked to him). Or present: kunt akallimu / kint i7ki ma3o (I'd talk to him).",
      [["If I were you, I'd leave the job", "لو أنا مكانك، كنت سبت الشغل — law ana makaanak, kunt sibt ish-shughl", "لو أنا محلك، كنت تركت الشغل — law ana ma7allak, kint tarakt ish-shighl"]]],
    ["Should: il-mafruuD / laazem / a7sanlak", "Egyptian il-mafruuD + present (il-mafruuD tinaam badri). laazim / laazem = must (Day 6). a7sanlak = you'd better, in both.",
      [["You should sleep early", "المفروض تنام بدري — il-mafruuD tinaam badri", "لازم تنام بكير — laazem tnaam bakkiir"]]],
    ["Don't (Day 13 again)", "Egyptian ma-…-sh: mati3milsh, matruu7sh, matitkallimsh. Levantine la + verb: la ta3mel, la truu7, la ti7ki.",
      [["Don't tell him anything", "ما تقولوش حاجة — mat2uluush 7aaga", "لا تقلو شي — la t2illo shi"]]]
  ],
  b: [
    ["What should I do?", ["a3mil eh", "اعمل ايه"], ["shu ba3mel", "شو بعمل"], ["what-do-i"]],
    ["If I were you, I'd talk to him.", ["law ana makaanak, kunt kallimtu", "law ana makaanak kunt akallimu", "لو انا مكانك كنت كلمته"], ["law ana ma7allak, kint 7akeet ma3o", "law ana ma7allak kint i7ki ma3o", "لو انا محلك كنت حكيت معه"], ["if-i-were", "talk-him"]],
    ["Don't do that, trust me.", ["mati3milsh kida, Sadda2ni", "ما تعملش كده صدقني"], ["la ta3mel heek, Sadde2ni", "لا تعمل هيك صدقني"], ["dont-do", "trust-me"]],
    ["It's up to you.", ["bi-raa7tak", "براحتك"], ["3a-raa7tak", "عراحتك"], ["up-to-you"]],
    ["You'd better be patient.", ["a7sanlak tiSbur", "احسنلك تصبر"], ["a7sanlak tuSbor", "a7sanlak tiSbor", "احسنلك تصبر"], ["better-you", "be-patient"]],
    ["Try it, it's worth a try.", ["garrab, tistaahil tigarrab", "جرب تستاهل تجرب"], ["jarreb, btistaahel tjarreb", "جرب بتستاهل تجرب"], ["try", "worth-try"]]
  ],
  scen: "Your friend has three problems: a boss who doesn't appreciate them, a flatmate who never cleans, and they can't decide whether to move abroad. Ask questions, then give real advice for each one.",
  sp: {
    eg: [
      ["المدير مش بيقدرني خالص. أعمل إيه؟", "il-mudiir mish bi2adarni khaaliS. a3mil eh?", "My boss doesn't appreciate me at all. What should I do?", ["law ana makaanak", "لو انا مكانك", "il-mafruuD", "المفروض", "a7sanlak", "احسنلك", "kallimu", "كلمه"], "law ana makaanak, kunt kallimtu w Talabt ziyaada."],
      ["اللي ساكن معايا مش بينضف أبدا.", "illi saakin ma3aaya mish biynaDDaf abadan.", "My flatmate never cleans.", ["kallimu", "كلمه", "il-mafruuD", "المفروض", "a7sanlak", "احسنلك"], "kallimu bi-hdoo2, w law mafiish fayda dawwar 3ala sha22a tanya."],
      ["أسافر برة ولا أفضل هنا؟", "asaafir barra walla afDal hina?", "Should I go abroad or stay here?", ["bi-raa7tak", "براحتك", "law ana makaanak", "لو انا مكانك", "fakkar", "فكر"], "bi-raa7tak, bass law ana makaanak kunt garrabt sana."],
      ["أنا خايف أغلط.", "ana khaayif aghlaT.", "I'm afraid of making a mistake.", ["matikhafsh", "ما تخافش", "garrab", "جرب", "Sadda2ni", "صدقني"], "matikhafsh, garrab. Sadda2ni, tistaahil."],
      ["طب أعمل إيه مع زميلي الرخم؟", "Tab a3mil eh ma3a zimiili ir-rikhim?", "So what do I do about my annoying colleague?", ["Tannishu", "طنشه", "mati3milsh", "ما تعملش", "a7sanlak", "احسنلك"], "Tannishu, w mati3milsh mashaakil."]
    ],
    lv: [
      ["المدير ما بيقدرني أبدا. شو بعمل؟", "il-mudiir ma bi2adderni abadan. shu ba3mel?", "My boss doesn't appreciate me at all. What should I do?", ["law ana ma7allak", "لو انا محلك", "laazem", "لازم", "a7sanlak", "احسنلك", "i7ki ma3o", "احكي معه"], "law ana ma7allak, kint 7akeet ma3o w Talabt zyaade."],
      ["يلي ساكن معي ما بينضف أبدا.", "yalli saaken ma3i ma binaDDef abadan.", "My flatmate never cleans.", ["i7ki ma3o", "احكي معه", "laazem", "لازم", "a7sanlak", "احسنلك"], "i7ki ma3o b-hduu2, w iza ma fi faayde dawwer 3ala sha22a tenye."],
      ["بسافر برا ولا بضل هون؟", "bsaafer barra willa bDall hon?", "Should I go abroad or stay here?", ["3a-raa7tak", "عراحتك", "law ana ma7allak", "لو انا محلك", "fakker", "فكر"], "3a-raa7tak, bass law ana ma7allak kint jarrabt sene."],
      ["أنا خايف اغلط.", "ana khaayef ighlaT.", "I'm afraid of making a mistake.", ["la tkhaaf", "لا تخاف", "jarreb", "جرب", "Sadde2ni", "صدقني"], "la tkhaaf, jarreb. Sadde2ni, btistaahel."],
      ["طيب شو بعمل مع زميلي التقيل؟", "Tayyeb shu ba3mel ma3 zamiili it-t2iil?", "So what do I do about my annoying colleague?", ["la t3abbro", "لا تعبرو", "la ta3mel", "لا تعمل", "a7sanlak", "احسنلك"], "la t3abbro, w la ta3mel mashaakel."]
    ]
  },
  li: {
    eg: ["Mona's dilemma", [
      ["Mona", "يا سام، جالي شغل في دبي. أعمل إيه؟", "ya Sam, gaali shughl fi dubayy. a3mil eh?", "Sam, I've been offered a job in Dubai. What should I do?"],
      ["Sam", "المرتب أحسن؟", "il-murattab a7san?", "Is the salary better?"],
      ["Mona", "أحسن بكتير، بس أهلي هنا وأنا خايفة.", "a7san bi-kitiir, bass ahli hina w ana khayfa.", "Much better, but my family's here and I'm scared."],
      ["Sam", "بصراحة، لو أنا مكانك كنت جربت سنة. تستاهل.", "bi-Saraa7a, law ana makaanik kunt garrabt sana. tistaahil.", "Honestly, if I were you I'd try it for a year. It's worth it."],
      ["Mona", "وماما؟ هتزعل أوي.", "w maama? hatiz3al awi.", "And Mum? She'll be so upset."],
      ["Sam", "المفروض تكلميها الأول. بس في الآخر، براحتك.", "il-mafruuD tkallimiiha il-awwil. bass fil-aakhir, bi-raa7tik.", "You should talk to her first. But in the end, it's up to you."]
    ], [["Where is the job?", ["Dubai", "London", "Cairo", "Beirut"]], ["What does Sam suggest?", ["Try it for a year", "Stay in Cairo", "Ask for more money", "Take her mum"]], ["What should Mona do first?", ["Talk to her mum", "Accept the job", "Book a flight", "Ask her boss"]]]],
    lv: ["Lina's dilemma", [
      ["Lina", "يا سام، إجاني شغل بدبي. شو بعمل؟", "ya Sam, ijaani shighl b-dubayy. shu ba3mel?", "Sam, I've been offered a job in Dubai. What should I do?"],
      ["Sam", "المعاش أحسن؟", "il-ma3aash a7san?", "Is the salary better?"],
      ["Lina", "أحسن بكتير، بس أهلي هون وأنا خايفة.", "a7san b-ktiir, bass ahli hon w ana khaayfe.", "Much better, but my family's here and I'm scared."],
      ["Sam", "بصراحة، لو أنا محلك كنت جربت سنة. بتستاهل.", "b-Saraa7a, law ana ma7allik kint jarrabt sene. btistaahel.", "Honestly, if I were you I'd try it for a year. It's worth it."],
      ["Lina", "وماما؟ رح تزعل كتير.", "w maama? ra7 tiz3al ktiir.", "And Mum? She'll be so upset."],
      ["Sam", "لازم تحكي معها بالأول. بس بالآخر، عراحتك.", "laazem ti7ki ma3a bil-awwal. bass bil-aakher, 3a-raa7tik.", "You should talk to her first. But in the end, it's up to you."]
    ], [["\"law ana ma7allik\" means…", ["If I were you", "If you were me", "In your house", "If I had time"]], ["What does Sam suggest?", ["Try it for a year", "Stay in Beirut", "Ask for more money", "Take her mum"]], ["\"3a-raa7tik\" means…", ["It's up to you", "Take a rest", "Calm down", "As you like it, slowly"]]]]
  },
  pairs: [["What should I do?", "a3mil eh?", "shu ba3mel?"], ["If I were you", "law ana makaanak", "law ana ma7allak"], ["You should", "il-mafruuD", "laazem"], ["Don't do that", "mati3milsh kida", "la ta3mel heek"], ["Ignore him", "Tannishu", "la t3abbro"], ["It's up to you", "bi-raa7tak", "3a-raa7tak"], ["Try!", "garrab", "jarreb"], ["Don't be afraid", "matkhafsh", "la tkhaaf"], ["calmly", "bi-hdoo2", "b-hduu2"]],
  sounds: ["makaan vs ma7all: \"place\" in if-I-were-you.", "kida (Egypt) vs heek (Levant) in \"like that\".", "Egyptian negative command wraps (ma…sh); Levantine just la."],
  sort: [["لو أنا مكانك", "law ana makaanak", "eg"], ["لو أنا محلك", "law ana ma7allak", "lv"], ["براحتك", "bi-raa7tak", "eg"], ["عراحتك", "3a-raa7tak", "lv"], ["ما تعملش كده", "mati3milsh kida", "eg"], ["لا تعمل هيك", "la ta3mel heek", "lv"], ["طنشه", "Tannishu", "eg"], ["لا تعبرو", "la t3abbro", "lv"], ["أعمل إيه؟", "a3mil eh?", "eg"], ["شو بعمل؟", "shu ba3mel?", "lv"]],
  sw: [["eg", "لو أنا مكانك", "law ana makaanak", "If I were you", ["law ana ma7allak", "لو انا محلك"]], ["eg", "براحتك", "bi-raa7tak", "It's up to you", ["3a-raa7tak", "عراحتك"]], ["lv", "لا تعمل هيك", "la ta3mel heek", "Don't do that", ["mati3milsh kida", "ما تعملش كده"]], ["lv", "شو بعمل؟", "shu ba3mel?", "What should I do?", ["a3mil eh", "اعمل ايه"]], ["eg", "جرب", "garrab", "Try", ["jarreb", "جرب"]], ["lv", "ما في فايدة", "ma fi faayde", "There's no point", ["mafiish fayda", "مفيش فايده"]]],
  extra: ["Give advice to five imaginary friends with five different problems, in both dialects.", "Ask your AI partner for advice on a real decision in your life.", "Use \"if I were you\" in every answer today."]
});

arDef(44, {
  title: "Conditionals: if, when, unless",
  goal: "Talk about possibilities, plans that depend on something, and things that would or would have happened.",
  targets: ["Real conditions: law (Egypt) vs iza (Levant)", "\"When\" for the future: lamma / bass", "Unless and otherwise", "Unreal: if I had…, I would…"],
  v: [
    ["if", "If", "لو", "law", "إذا", "iza", "Levantines use law too, but only for unreal \"if\". Real \"if\" is iza."],
    ["if-you-want", "If you want", "لو عايز", "law 3aayiz", "إذا بدك", "iza baddak", ""],
    ["if-can", "If you can", "لو تقدر", "law ti2dar", "إذا فيك", "iza fiik", ""],
    ["if-not", "If not / otherwise", "لو لأ", "law la2", "إذا لا", "iza la2", ""],
    ["when-fut", "When (you arrive)", "لما", "lamma", "بس", "bass", "Levantine bass = as soon as / when: bass tooSal, di22li."],
    ["as-soon", "As soon as", "أول ما", "awwil ma", "أول ما", "awwal ma", ""],
    ["unless", "Unless", "إلا لو", "illa law", "إلا إذا", "illa iza", ""],
    ["otherwise", "Otherwise / or else", "وإلا", "w illa", "وإلا", "willa", ""],
    ["even-if", "Even if", "حتى لو", "7atta law", "حتى لو", "7atta law", ""],
    ["whatever", "Whatever happens", "مهما حصل", "mahma 7aSal", "مهما صار", "mahma Saar", ""],
    ["if-had", "If I had money…", "لو معايا فلوس …", "law ma3aaya filuus …", "لو معي مصاري …", "law ma3i maSaari …", ""],
    ["would-travel", "I would travel", "كنت سافرت", "kunt saafirt", "كنت سافرت", "kint saafart", "kunt / kint + past = would (have)."],
    ["if-knew", "If I'd known…", "لو كنت أعرف …", "law kunt a3raf …", "لو كنت بعرف …", "law kint ba3ref …", ""],
    ["rains", "If it rains", "لو الدنيا مطرت", "law id-dunya maTarit", "إذا شتت", "iza shattet", ""],
    ["in-case", "Just in case", "احتياطي", "i7tiyaaTi", "احتياط", "i7tiyaaT", ""]
  ],
  g: [
    ["Real if: law vs iza + past", "Both use the past after if, even for the future: law gibt / iza jibt (if you bring). Main clause in future or present: law gat, hanruu7 / iza ijet, mnruu7.",
      [["If you come, we'll go to the sea", "لو جيت، هنروح البحر — law geet, hanruu7 il-ba7r", "إذا إجيت، منروح عالبحر — iza jiit, mnruu7 3al-ba7r"]]],
    ["Unreal if: law + kunt", "For impossible / past things, both use law, then kunt / kint + past: law kunt a3raf, kunt gayt / law kint ba3ref, kint jiit (if I'd known, I'd have come).",
      [["If I had time, I'd learn Chinese", "لو عندي وقت، كنت اتعلمت صيني — law 3andi wa2t, kunt it3allimt Siini", "لو عندي وقت، كنت تعلمت صيني — law 3andi wa2t, kint t3allamt Siini"]]],
    ["When (future): lamma / bass", "Egyptian lamma + past or present: lamma tooSal, kallimni. Levantine bass (as soon as) or lamma: bass tooSal, di22li.",
      [["When you get home, text me", "لما توصل البيت ابعتلي — lamma tiwSal il-beet ib3atli", "بس توصل عالبيت بعتلي — bass tooSal 3al-beet ba3atli"]]]
  ],
  b: [
    ["If you want, we'll go tomorrow.", ["law 3aayiz, hanruu7 bukra", "law 3ayza hanruu7 bukra", "لو عايز هنروح بكره"], ["iza baddak, mnruu7 bukra", "iza baddak ra7 nruu7 bukra", "اذا بدك منروح بكرا"], ["if-you-want"]],
    ["If it rains, we'll stay home.", ["law id-dunya maTarit, han2u3ud fil-beet", "لو الدنيا مطرت هنقعد في البيت"], ["iza shattet, mnDall bil-beet", "iza shattet ra7 nDall bil-beet", "اذا شتت منضل بالبيت"], ["rains"]],
    ["When you arrive, call me.", ["lamma tiwSal, kallimni", "لما توصل كلمني"], ["bass tooSal, di22li", "lamma tooSal di22li", "بس توصل دقلي"], ["when-fut", "call-me"]],
    ["If I had money, I'd travel.", ["law ma3aaya filuus, kunt saafirt", "لو معايا فلوس كنت سافرت"], ["law ma3i maSaari, kint saafart", "لو معي مصاري كنت سافرت"], ["if-had", "would-travel"]],
    ["I'll come, unless I have work.", ["haagi, illa law 3andi shughl", "هاجي الا لو عندي شغل"], ["ra7 iiji, illa iza 3andi shighl", "رح اجي الا اذا عندي شغل"], ["unless", "ill-come"]],
    ["Whatever happens, I'm with you.", ["mahma 7aSal, ana ma3aak", "مهما حصل انا معاك"], ["mahma Saar, ana ma3ak", "مهما صار انا معك"], ["whatever", "agree"]]
  ],
  scen: "You're planning a weekend with a friend, but everything depends on something: the weather, money, work. Make plans with if / when / unless, then dream with \"if I had… I would…\".",
  sp: {
    eg: [
      ["هنعمل إيه لو الدنيا مطرت؟", "hani3mil eh law id-dunya maTarit?", "What will we do if it rains?", ["law", "لو", "han", "ه", "nit3ashsha", "sinima", "سينما"], "law id-dunya maTarit, hanruu7 is-sinima."],
      ["هتيجي الحفلة؟", "hatiigi il-7afla?", "Will you come to the party?", ["illa law", "الا لو", "haagi", "هاجي", "law", "لو"], "haagi, illa law 3andi shughl."],
      ["لو معاك مليون جنيه، هتعمل إيه؟", "law ma3aak milyoon gineeh, hati3mil eh?", "If you had a million pounds, what would you do?", ["kunt", "كنت", "law", "لو"], "kunt ishtareet beet 3ala l-ba7r w saafirt il-3aalam."],
      ["لما توصل كلمني، ماشي؟", "lamma tiwSal kallimni, maashi?", "Call me when you arrive, OK?", ["maashi", "ماشي", "awwil ma", "اول ما", "7aaDir", "حاضر", "lamma", "لما"], "maashi, awwil ma awSal hakallimak."],
      ["لو كنت تعرف العربي من زمان، كنت عملت إيه؟", "law kunt ti3raf il-3arabi min zamaan, kunt 3amalt eh?", "If you'd known Arabic long ago, what would you have done?", ["kunt", "كنت", "law", "لو"], "kunt 3isht fil-qaahira sana!"]
    ],
    lv: [
      ["شو منعمل إذا شتت؟", "shu mna3mel iza shattet?", "What will we do if it rains?", ["iza", "اذا", "mn", "من", "sinama", "سينما"], "iza shattet, mnruu7 3as-sinama."],
      ["رح تيجي عالحفلة؟", "ra7 tiiji 3al-7afle?", "Will you come to the party?", ["illa iza", "الا اذا", "ra7 iiji", "رح اجي", "iza", "اذا"], "ra7 iiji, illa iza 3andi shighl."],
      ["لو معك مليون دولار، شو كنت عملت؟", "law ma3ak milyoon dolaar, shu kint 3milt?", "If you had a million dollars, what would you do?", ["kint", "كنت", "law", "لو"], "kint shtareet beet 3al-ba7r w saafart 3al-3aalam."],
      ["بس توصل دقلي، ماشي؟", "bass tooSal di22li, maashi?", "Ring me when you arrive, OK?", ["maashi", "ماشي", "awwal ma", "اول ما", "tikram", "تكرم", "bass", "بس"], "maashi, awwal ma ooSal bdi22lak."],
      ["لو كنت بتعرف عربي من زمان، شو كنت عملت؟", "law kint bta3ref 3arabi min zamaan, shu kint 3milt?", "If you'd known Arabic long ago, what would you have done?", ["kint", "كنت", "law", "لو"], "kint 3isht b-beeruut sene!"]
    ]
  },
  li: {
    eg: ["Weekend plans", [
      ["Kariim", "لو الجو حلو يوم الجمعة، نروح العين السخنة؟", "law ig-gaww 7ilw yoom il-gum3a, nruu7 il-3een is-sukhna?", "If the weather's nice on Friday, shall we go to Ain Sokhna?"],
      ["Sam", "ماشي، إلا لو عندي شغل. المدير ممكن يكلمني.", "maashi, illa law 3andi shughl. il-mudiir mumkin yikallimni.", "OK, unless I have work. The boss might call me."],
      ["Kariim", "حتى لو كلمك، قوله إنك مسافر!", "7atta law kallimak, 2ullu innak msaafir!", "Even if he calls you, tell him you're travelling!"],
      ["Sam", "هههه، لو قلتله كده، هيرفدني!", "hahaha, law 2ultilu kida, hayirfidni!", "Haha, if I told him that, he'd fire me!"],
      ["Kariim", "طب لما تعرف، ابعتلي.", "Tab lamma ti3raf, ib3atli.", "Well, when you find out, text me."],
      ["Sam", "أول ما أعرف هقولك. ولو مقدرتش، نروح الأسبوع الجاي.", "awwil ma a3raf ha2ullak. w law ma2dirtish, nruu7 il-usbuu3 ig-gaay.", "As soon as I know I'll tell you. And if I can't, we'll go next week."]
    ], [["What does the plan depend on?", ["The weather and Sam's work", "Money", "Kariim's car", "Mona"]], ["What does Kariim joke Sam should say?", ["That he's travelling", "That he's ill", "That he quit", "Nothing"]], ["What's the backup plan?", ["Go next week", "Go to the cinema", "Stay at home", "Go without Sam"]]]],
    lv: ["Weekend plans", [
      ["Raami", "إذا الطقس حلو يوم الجمعة، منروح عالبحر؟", "iza iT-Ta2s 7ilu yoom ij-jum3a, mnruu7 3al-ba7r?", "If the weather's nice on Friday, shall we go to the beach?"],
      ["Sam", "ماشي، إلا إذا عندي شغل. المدير ممكن يدقلي.", "maashi, illa iza 3andi shighl. il-mudiir mumkin ydi22li.", "OK, unless I have work. The boss might ring me."],
      ["Raami", "حتى لو دقلك، قلو إنك مسافر!", "7atta law da22lak, 2illo innak msaafer!", "Even if he rings you, tell him you're travelling!"],
      ["Sam", "هههه، لو قلتلو هيك، كان طردني!", "hahaha, law 2iltillo heek, kaan Taradni!", "Haha, if I told him that, he'd fire me!"],
      ["Raami", "طيب بس تعرف، بعتلي.", "Tayyeb bass ta3ref, ba3atli.", "Well, when you find out, text me."],
      ["Sam", "أول ما اعرف بقلك. وإذا ما قدرت، منروح الجمعة الجاية.", "awwal ma a3ref b2illak. w iza ma 2dirt, mnruu7 ij-jim3a ij-jaaye.", "As soon as I know I'll tell you. And if I can't, we'll go next week."]
    ], [["\"illa iza\" means…", ["Unless", "Even if", "As soon as", "Otherwise"]], ["\"bass ta3ref\" here means…", ["When you find out", "But you know", "Only you know", "Do you know?"]], ["What's the backup plan?", ["Go next week", "Go to the cinema", "Stay at home", "Go without Sam"]]]]
  },
  pairs: [["if", "law", "iza"], ["if you want", "law 3aayiz", "iza baddak"], ["if you can", "law ti2dar", "iza fiik"], ["when (you arrive)", "lamma", "bass"], ["unless", "illa law", "illa iza"], ["whatever happens", "mahma 7aSal", "mahma Saar"], ["next week", "il-usbuu3 ig-gaay", "ij-jim3a ij-jaaye"], ["If I'd known", "law kunt a3raf", "law kint ba3ref"]],
  sounds: ["Real \"if\": Egyptian law, Levantine iza. Unreal \"if\": law in both.", "Levantine bass has three jobs: but, only, and when / as soon as.", "Levantine jim3a = week; Egyptian usbuu3."],
  sort: [["لو عايز", "law 3aayiz", "eg"], ["إذا بدك", "iza baddak", "lv"], ["إلا لو", "illa law", "eg"], ["إلا إذا", "illa iza", "lv"], ["مهما حصل", "mahma 7aSal", "eg"], ["مهما صار", "mahma Saar", "lv"], ["بس توصل", "bass tooSal", "lv"], ["لما توصل", "lamma tiwSal", "eg"], ["إذا فيك", "iza fiik", "lv"], ["لو تقدر", "law ti2dar", "eg"]],
  sw: [["eg", "لو عايز", "law 3aayiz", "If you want", ["iza baddak", "اذا بدك"]], ["eg", "إلا لو عندي شغل", "illa law 3andi shughl", "Unless I have work", ["illa iza 3andi shighl", "الا اذا عندي شغل"]], ["lv", "إذا شتت", "iza shattet", "If it rains", ["law id-dunya maTarit", "لو الدنيا مطرت"]], ["lv", "بس توصل دقلي", "bass tooSal di22li", "When you arrive, ring me", ["lamma tiwSal kallimni", "لما توصل كلمني"]], ["eg", "مهما حصل", "mahma 7aSal", "Whatever happens", ["mahma Saar", "مهما صار"]], ["lv", "لو كنت بعرف", "law kint ba3ref", "If I'd known", ["law kunt a3raf", "لو كنت اعرف"]]],
  extra: ["Make ten \"if\" sentences about your week: five with law, five with iza.", "Answer \"what would you do with a million?\" for one minute in each dialect.", "Plan something with your AI partner where everything depends on something else."]
});

arDef(45, {
  title: "Dreams and future plans",
  goal: "Talk about your dreams, ambitions and where you see yourself, with confidence.",
  targets: ["Say what you want to become: ab2a / Siir", "Talk about dreams and wishes: nifsi / bitmanna", "Say when: one day, in five years", "Describe your plan step by step"],
  v: [
    ["my-dream", "My dream is to…", "حلمي إني …", "7ilmi inni …", "حلمي إنو …", "7elmi inno …", ""],
    ["become", "I want to become…", "عايز أبقى …", "3aayiz ab2a …", "بدي صير …", "baddi Siir …", "Egyptian bi2i (become, be), Levantine Saar. A key difference."],
    ["i-wish", "I really wish / I'd love to…", "نفسي …", "nifsi …", "بتمنى …", "bitmanna …", "Egyptian nifsi asaafir = I'd love to travel. Very Egyptian."],
    ["one-day", "One day", "في يوم من الأيام", "fi yoom mil-ayyaam", "شي يوم", "shi yoom", ""],
    ["in-years", "In five years", "بعد خمس سنين", "ba3d khamas siniin", "بعد خمس سنين", "ba3d khams sniin", ""],
    ["own-business", "My own business", "مشروعي الخاص", "mashruu3i il-khaaS", "مشروعي الخاص", "mashruu3i il-khaaS", ""],
    ["abroad", "Abroad", "برة", "barra", "برا", "barra", "Live abroad: a3iish barra / 3iish barra."],
    ["planning", "I'm planning to…", "ناوي …", "naawi …", "ناوي …", "naawi …", "Woman: nawya / naawye."],
    ["achieve", "I'll achieve my dream", "هحقق حلمي", "ha7a22a2 7ilmi", "رح حقق حلمي", "ra7 7a22e2 7elmi", ""],
    ["goal", "Goal / aim", "هدف", "hadaf", "هدف", "hadaf", ""],
    ["who-knows", "Who knows?", "مين عارف؟", "miin 3aarif?", "مين بيعرف؟", "miin bya3ref?", ""],
    ["step-by-step", "Step by step", "خطوة خطوة", "khaTwa khaTwa", "خطوة خطوة", "khaTwa khaTwa", ""],
    ["fluently", "Fluently", "بطلاقة", "bi-Talaa2a", "بطلاقة", "b-Talaa2a", ""],
    ["settle", "Settle down", "أستقر", "asta2arr", "استقر", "sta2err", ""],
    ["not-impossible", "Nothing's impossible", "مفيش حاجة مستحيلة", "mafiish 7aaga musta7iila", "ما في شي مستحيل", "ma fi shi mista7iil", ""],
    ["when-older", "When I'm older", "لما أكبر", "lamma akbar", "لما اكبر", "lamma ikbar", ""]
  ],
  g: [
    ["Become: bi2i / Saar", "Egyptian bi2i (yib2a): 3aayiz ab2a doktoor, hab2a mudiir. Levantine Saar (ySiir): baddi Siir doktoor, ra7 Siir mudiir. This is one of the most frequent verbs in each dialect.",
      [["I want to become a teacher", "عايز أبقى مدرس — 3aayiz ab2a mudarris", "بدي صير معلم — baddi Siir m3allem"]]],
    ["Wishing: nifsi / bitmanna / ya reet", "Egyptian nifsi + verb (nifsi asaafir). Levantine bitmanna + verb (bitmanna saafer). Both: ya reet (if only).",
      [["I'd love to live by the sea", "نفسي أعيش جنب البحر — nifsi a3iish gamb il-ba7r", "بتمنى عيش حد البحر — bitmanna 3iish 7add il-ba7r"]]],
    ["Future recap: ha- / ra7", "Plans use the future (Day 12): ha7a22a2 / ra7 7a22e2, hasaafir / ra7 saafer, or naawi + verb (I intend to).",
      [["Next year I'm going to open a café", "السنة الجاية هفتح كافيه — is-sana ig-gayya haftaH kafeeh", "السنة الجاية رح افتح كافيه — is-sene ij-jaaye ra7 ifta7 kafeeh"]]]
  ],
  b: [
    ["My dream is to live abroad.", ["7ilmi inni a3iish barra", "حلمي اني اعيش بره"], ["7elmi inno 3iish barra", "حلمي انو عيش برا"], ["my-dream", "abroad"]],
    ["I want to become a doctor.", ["3aayiz ab2a doktoor", "3ayza ab2a doktoora", "عايز ابقى دكتور"], ["baddi Siir doktoor", "baddi Siir doktoora", "بدي صير دكتور"], ["become", "doctor"]],
    ["I'd love to speak Arabic fluently.", ["nifsi atkallim 3arabi bi-Talaa2a", "نفسي اتكلم عربي بطلاقه"], ["bitmanna i7ki 3arabi b-Talaa2a", "بتمنى احكي عربي بطلاقه"], ["i-wish", "fluently"]],
    ["In five years, I'll have my own business.", ["ba3d khamas siniin hayib2a 3andi mashruu3i il-khaaS", "ba3d khamas siniin ha-ykuun 3andi mashruu3i il-khaaS", "بعد خمس سنين هيبقى عندي مشروعي الخاص"], ["ba3d khams sniin ra7 ykuun 3andi mashruu3i il-khaaS", "بعد خمس سنين رح يكون عندي مشروعي الخاص"], ["in-years", "own-business"]],
    ["Who knows? Nothing's impossible.", ["miin 3aarif? mafiish 7aaga musta7iila", "مين عارف مفيش حاجه مستحيله"], ["miin bya3ref? ma fi shi mista7iil", "مين بيعرف ما في شي مستحيل"], ["who-knows", "not-impossible"]],
    ["Step by step, I'll achieve my dream.", ["khaTwa khaTwa, ha7a22a2 7ilmi", "خطوه خطوه هحقق حلمي"], ["khaTwa khaTwa, ra7 7a22e2 7elmi", "خطوه خطوه رح حقق حلمي"], ["step-by-step", "achieve"]]
  ],
  scen: "It's late, and you and a friend are talking about the future. Share your biggest dream, what you want to become, where you'll be in five years, and how you'll get there. Ask about their dreams and encourage them.",
  sp: {
    eg: [
      ["إيه حلمك؟", "eh 7ilmak?", "What's your dream?", ["7ilmi", "حلمي", "inni", "اني", "nifsi", "نفسي"], "7ilmi inni a3iish fil-qaahira w atkallim 3arabi bi-Talaa2a."],
      ["عايز تبقى إيه؟", "3aayiz tib2a eh?", "What do you want to become?", ["ab2a", "ابقى", "3aayiz", "عايز"], "3aayiz ab2a mudiir sharika kibiira."],
      ["تفتكر هتكون فين بعد خمس سنين؟", "tiftikir hatkuun feen ba3d khamas siniin?", "Where do you think you'll be in five years?", ["ba3d", "بعد", "hakuun", "هكون", "hab2a", "هبقى", "miin 3aarif", "مين عارف"], "miin 3aarif? bass nifsi ab2a 3aayish barra."],
      ["ده صعب أوي!", "da Sa3b awi!", "That's really hard!", ["mafiish", "مفيش", "musta7iil", "مستحيل", "khaTwa", "خطوه"], "Sa77, bass mafiish 7aaga musta7iila. khaTwa khaTwa."],
      ["ناوي تعمل إيه السنة الجاية؟", "naawi ti3mil eh is-sana ig-gayya?", "What are you planning to do next year?", ["naawi", "ناوي", "ha", "ه"], "naawi asaafir maSr w a7a22a2 7ilmi."]
    ],
    lv: [
      ["شو حلمك؟", "shu 7elmak?", "What's your dream?", ["7elmi", "حلمي", "inno", "انو", "bitmanna", "بتمنى"], "7elmi inno 3iish b-beeruut w i7ki 3arabi b-Talaa2a."],
      ["شو بدك تصير؟", "shu baddak tSiir?", "What do you want to become?", ["Siir", "صير", "baddi", "بدي"], "baddi Siir mudiir sharike kbiire."],
      ["وين بتتوقع تكون بعد خمس سنين؟", "ween btitwa22a3 tkuun ba3d khams sniin?", "Where do you expect to be in five years?", ["ba3d", "بعد", "ra7 kuun", "رح كون", "miin bya3ref", "مين بيعرف"], "miin bya3ref? bass bitmanna kuun 3aayesh barra."],
      ["هيدا كتير صعب!", "hayda ktiir Sa3b!", "That's really hard!", ["ma fi", "ما في", "mista7iil", "مستحيل", "khaTwa", "خطوه"], "Sa77, bass ma fi shi mista7iil. khaTwa khaTwa."],
      ["شو ناوي تعمل السنة الجاية؟", "shu naawi ta3mel is-sene ij-jaaye?", "What are you planning to do next year?", ["naawi", "ناوي", "ra7", "رح"], "naawi saafer 3a-libnaan w 7a22e2 7elmi."]
    ]
  },
  li: {
    eg: ["Late-night dreams", [
      ["Kariim", "سام، إنت عايز تبقى إيه بجد؟", "Sam, inta 3aayiz tib2a eh bi-gad?", "Sam, what do you really want to become?"],
      ["Sam", "نفسي أفتح مشروعي الخاص، مطعم صغير.", "nifsi aftaH mashruu3i il-khaaS, maT3am Sughayyar.", "I'd love to open my own business, a small restaurant."],
      ["Kariim", "فين؟ هنا ولا في لندن؟", "feen? hina walla fi landan?", "Where? Here or in London?"],
      ["Sam", "مين عارف؟ يمكن في القاهرة. وإنت؟", "miin 3aarif? yimkin fil-qaahira. w inta?", "Who knows? Maybe in Cairo. And you?"],
      ["Kariim", "أنا حلمي إني أبقى ممثل. عارف إنه صعب...", "ana 7ilmi inni ab2a mumassil. 3aarif innu Sa3b...", "My dream is to become an actor. I know it's hard..."],
      ["Sam", "مفيش حاجة مستحيلة يا كريم. خطوة خطوة!", "mafiish 7aaga musta7iila ya Kariim. khaTwa khaTwa!", "Nothing's impossible, Kariim. Step by step!"]
    ], [["What's Sam's dream?", ["A small restaurant", "Becoming an actor", "Living abroad", "Being a teacher"]], ["Where might it be?", ["Maybe in Cairo", "Definitely London", "Dubai", "Alexandria"]], ["What does Kariim want to be?", ["An actor", "A chef", "A doctor", "A footballer"]]]],
    lv: ["Late-night dreams", [
      ["Raami", "سام، شو بدك تصير عن جد؟", "Sam, shu baddak tSiir 3an jad?", "Sam, what do you really want to become?"],
      ["Sam", "بتمنى افتح مشروعي الخاص، مطعم زغير.", "bitmanna ifta7 mashruu3i il-khaaS, maT3am zghiir.", "I'd love to open my own business, a small restaurant."],
      ["Raami", "وين؟ هون ولا بلندن؟", "ween? hon willa b-landan?", "Where? Here or in London?"],
      ["Sam", "مين بيعرف؟ يمكن ببيروت. وإنت؟", "miin bya3ref? yimkin b-beeruut. w inte?", "Who knows? Maybe in Beirut. And you?"],
      ["Raami", "أنا حلمي إنو صير ممثل. بعرف إنو صعب...", "ana 7elmi inno Siir mumassel. ba3ref inno Sa3b...", "My dream is to become an actor. I know it's hard..."],
      ["Sam", "ما في شي مستحيل يا رامي. خطوة خطوة!", "ma fi shi mista7iil ya Raami. khaTwa khaTwa!", "Nothing's impossible, Raami. Step by step!"]
    ], [["\"baddak tSiir\" means…", ["You want to become", "You want to go", "You want to stay", "You want to see"]], ["Where might Sam's restaurant be?", ["Maybe in Beirut", "Definitely London", "Dubai", "Damascus"]], ["\"bitmanna\" means…", ["I wish / I'd love to", "I'm planning", "I'm afraid", "I'm sure"]]]]
  },
  pairs: [["I want to become", "3aayiz ab2a", "baddi Siir"], ["I'd love to", "nifsi", "bitmanna"], ["one day", "fi yoom mil-ayyaam", "shi yoom"], ["Who knows?", "miin 3aarif?", "miin bya3ref?"], ["Nothing's impossible", "mafiish 7aaga musta7iila", "ma fi shi mista7iil"], ["my dream is that I", "7ilmi inni", "7elmi inno"], ["it will be", "hayib2a / hayikuun", "ra7 ykuun"], ["Where do you think…?", "tiftikir…?", "btitwa22a3…?"]],
  sounds: ["bi2i (Egypt) vs Saar (Levant): become / get. Watch for it everywhere.", "Egyptian nifsi = I'd love to (literally \"my soul\").", "Levantine shi yoom = some day; shi also means \"some\"."],
  sort: [["عايز أبقى", "3aayiz ab2a", "eg"], ["بدي صير", "baddi Siir", "lv"], ["نفسي", "nifsi", "eg"], ["بتمنى", "bitmanna", "lv"], ["شي يوم", "shi yoom", "lv"], ["في يوم من الأيام", "fi yoom mil-ayyaam", "eg"], ["مين عارف؟", "miin 3aarif?", "eg"], ["مين بيعرف؟", "miin bya3ref?", "lv"], ["هيبقى", "hayib2a", "eg"], ["رح يصير", "ra7 ySiir", "lv"]],
  sw: [["eg", "عايز أبقى مدرس", "3aayiz ab2a mudarris", "I want to become a teacher", ["baddi Siir m3allem", "بدي صير معلم", "baddi Siir mudarris"]], ["eg", "نفسي أسافر", "nifsi asaafir", "I'd love to travel", ["bitmanna saafer", "بتمنى سافر"]], ["lv", "شي يوم", "shi yoom", "One day", ["fi yoom mil-ayyaam", "في يوم من الايام", "yoom min il-ayyaam"]], ["lv", "مين بيعرف؟", "miin bya3ref?", "Who knows?", ["miin 3aarif", "مين عارف"]], ["eg", "مفيش حاجة مستحيلة", "mafiish 7aaga musta7iila", "Nothing's impossible", ["ma fi shi mista7iil", "ما في شي مستحيل"]], ["lv", "رح صير مدير", "ra7 Siir mudiir", "I'll become a manager", ["hab2a mudiir", "هبقى مدير"]]],
  extra: ["Describe your life in five years for two minutes in each dialect.", "Say ten sentences with bi2i (Egyptian) and ten with Saar (Levantine).", "Interview your AI partner about their dreams like a journalist."]
});

arDef(46, {
  title: "Family life: arguments and opinions",
  goal: "Talk about family dynamics: strict parents, nagging, marriage pressure, and the generation gap.",
  targets: ["Describe family members' attitudes: strict, spoiled, old-fashioned", "Talk about what you argue about", "Handle the classic question: when are you getting married?", "Defend your independence politely"],
  v: [
    ["strict", "Strict", "شديد", "shadiid", "شديد", "shdiid", ""],
    ["spoiled", "Spoiled (child)", "مدلع", "mdalla3", "مدلل", "mdallal", "Woman: mdalla3a / mdallale."],
    ["interfere", "They interfere in everything", "بيدخلوا في كل حاجة", "biyidkhulu fi kull 7aaga", "بيتدخلوا بكل شي", "byitdakhkhalu b-kill shi", ""],
    ["old-fashioned", "Old-fashioned", "دقة قديمة", "da22a 2adiima", "عقلية قديمة", "3a2liyye 2adiime", ""],
    ["generation", "Generation", "جيل", "giil", "جيل", "jiil", "Egyptian g, Levantine j."],
    ["nags", "She nags", "بتزن", "bitzinn", "بتنق", "bitni22", "Egyptian zann = to nag (like a buzzing fly). Levantine na22."],
    ["when-married", "When are you getting married?", "هتتجوز إمتى؟", "hatitgawwiz imta?", "أيمتى رح تتجوز؟", "aymta ra7 titjawwaz?", "The question every family asks."],
    ["mind-business", "Mind your own business", "خليك في حالك", "khalliik fi 7aalak", "خليك بحالك", "khalliik b-7aalak", "Not to your mum!"],
    ["argue-about", "We argue about…", "بنتخانق على …", "binitkhaani2 3ala …", "منتخانق على …", "mnitkhaana2 3ala …", ""],
    ["they-right", "They're right, in a way", "عندهم حق شوية", "3anduhum 7a22 shwayya", "معهن حق شوي", "ma3on 7a22 shway", ""],
    ["freedom", "Freedom", "حرية", "7urriyya", "حرية", "7urriyye", ""],
    ["independent", "Independent", "مستقل", "musta2ill", "مستقل", "mista2ell", ""],
    ["respect-elders", "We must respect our elders", "لازم نحترم الكبير", "laazim ni7tirim il-kibiir", "لازم نحترم الكبير", "laazem ni7tirem il-kbiir", ""],
    ["worry-about", "They worry about me", "بيخافوا عليا", "biykhaafu 3alayya", "بيخافوا علي", "bikhaafu 3layyi", "Fear FOR someone = khaaf 3ala."],
    ["back-home", "Come home before ten", "ارجع قبل عشرة", "irga3 2abl 3ashara", "ارجع قبل العشرة", "irja3 2abel il-3ashra", ""],
    ["meddler", "Nosy", "حشري", "7ashari", "حشري", "7ishri", ""]
  ],
  g: [
    ["They: -u verbs + humma / hinne", "They-verbs end in -u in both: biyidkhulu / byitdakhkhalu, biykhaafu / bikhaafu. Their / them: -hum (Egypt), -on (Levant): 3anduhum 7a22 / ma3on 7a22.",
      [["My parents love me but they're strict", "أهلي بيحبوني بس شديدين — ahli bi7ibbuuni bass shadidiin", "أهلي بيحبوني بس شديدين — ahli bi7ibbuuni bass shdiidiin"]]],
    ["Fear for: khaaf 3ala", "khaaf min = afraid of; khaaf 3ala = worried for. Mum biykhaaf 3alayya / bikhaaf 3layyi = Mum worries about me.",
      [["My mum worries about me a lot", "ماما بتخاف عليا أوي — maama bitkhaaf 3alayya awi", "ماما كتير بتخاف علي — maama ktiir btkhaaf 3layyi"]]],
    ["Polite disagreement with family", "Soften with: 3andak 7a22, bass… / ma3ak 7a22, bass… and ana fahim / ana faahem (I understand), bass dah 7ayaati / hayde 7ayaati (but it's my life).",
      [["I understand, but it's my life", "أنا فاهم، بس دي حياتي — ana faahim, bass di 7ayaati", "أنا فاهم، بس هيدي حياتي — ana faahem, bass hayde 7ayaati"]]]
  ],
  b: [
    ["When are you getting married?", ["hatitgawwiz imta", "هتتجوز امتى"], ["aymta ra7 titjawwaz", "ايمتى رح تتجوز"], ["when-married"]],
    ["My mum nags me every day.", ["maama bitzinn 3alayya kull yoom", "ماما بتزن عليا كل يوم"], ["maama bitni22 3layyi kill yoom", "ماما بتنق علي كل يوم"], ["nags"]],
    ["They're right in a way, but I want freedom.", ["3anduhum 7a22 shwayya, bass ana 3aayiz 7urriyya", "عندهم حق شويه بس انا عايز حريه"], ["ma3on 7a22 shway, bass ana baddi 7urriyye", "معهن حق شوي بس انا بدي حريه"], ["they-right", "freedom"]],
    ["They interfere in everything.", ["biyidkhulu fi kull 7aaga", "بيدخلوا في كل حاجه"], ["byitdakhkhalu b-kill shi", "بيتدخلوا بكل شي"], ["interfere"]],
    ["My parents worry about me.", ["ahli biykhaafu 3alayya", "اهلي بيخافوا عليا"], ["ahli bikhaafu 3layyi", "اهلي بيخافوا علي"], ["worry-about"]],
    ["My little brother is spoiled.", ["akhuuya iS-Sughayyar mdalla3", "اخويا الصغير مدلع"], ["khayyi iz-zghiir mdallal", "خيي الزغير مدلل"], ["spoiled", "brother"]]
  ],
  scen: "Your AI partner plays your nosy auntie at a family lunch. She asks when you're getting married, why you live alone, and why you don't visit more. Answer politely, defend your choices, and keep her happy.",
  sp: {
    eg: [
      ["هتتجوز إمتى يا حبيبي؟", "hatitgawwiz imta ya 7abiibi?", "When are you getting married, dear?", ["lissa", "لسه", "in shaa2", "ان شاء", "lamma", "لما", "ya TanT", "يا طنط"], "lissa ya TanT, in shaa2 allaah lamma al2a il-insaana il-munaasba."],
      ["ليه ساكن لوحدك؟ أهلك زعلانين!", "leeh saakin li-wa7dak? ahlak za3laniin!", "Why do you live alone? Your parents are upset!", ["musta2ill", "مستقل", "7urriyya", "حريه", "faahim", "فاهم", "bass", "بس"], "ana faahim, bass ana 3aayiz ab2a musta2ill."],
      ["مامتك بتقول إنك مش بتزورها.", "mamtak bit2uul innak mish bitzurha.", "Your mum says you don't visit her.", ["3andaha 7a22", "عندها حق", "hazurha", "هزورها", "ma3lesh", "معلش"], "3andaha 7a22, ma3lesh. hazurha il-usbuu3 da."],
      ["الجيل ده مش بيسمع الكلام!", "ig-giil da mish biysma3 il-kalaam!", "This generation doesn't listen!", ["ig-giil", "الجيل", "bass", "بس", "3andik 7a22", "عندك حق"], "3andik 7a22 shwayya, bass ig-giil da 3aayiz 7urriyya."],
      ["عيلتك بتتخانقوا على إيه؟", "3eeltak bititkhaan2u 3ala eh?", "What does your family argue about?", ["binitkhaani2", "بنتخانق", "3ala", "على"], "binitkhaani2 3ala is-siyaasa w ig-gawaaz!"]
    ],
    lv: [
      ["أيمتى رح تتجوز يا حبيبي؟", "aymta ra7 titjawwaz ya 7abiibi?", "When are you getting married, dear?", ["lissa", "لسا", "in shaa2", "ان شاء", "lamma", "لما", "ya khaalto", "يا خالتو"], "lissa ya khaalto, in shaa2 alla lamma la2i il-insaane il-mnaasbe."],
      ["ليش ساكن لحالك؟ أهلك زعلانين!", "leesh saaken la-7aalak? ahlak za3laniin!", "Why do you live alone? Your parents are upset!", ["mista2ell", "مستقل", "7urriyye", "حريه", "faahem", "فاهم", "bass", "بس"], "ana faahem, bass baddi kuun mista2ell."],
      ["إمك عم تقول إنك ما بتزورها.", "immak 3am t2uul innak ma bitzuura.", "Your mum says you don't visit her.", ["ma3a 7a22", "معها حق", "ra7 zuura", "رح زورها", "ma3leesh", "معليش"], "ma3a 7a22, ma3leesh. ra7 zuura hal-jim3a."],
      ["هالجيل ما بيسمع الكلمة!", "hal-jiil ma byisma3 il-kilme!", "This generation doesn't listen!", ["ij-jiil", "الجيل", "bass", "بس", "ma3ik 7a22", "معك حق"], "ma3ik 7a22 shway, bass hal-jiil baddo 7urriyye."],
      ["على شو بتتخانقو بالعيلة؟", "3ala shu btitkhaan2u bil-3eele?", "What does your family argue about?", ["mnitkhaana2", "منتخانق", "3ala", "على"], "mnitkhaana2 3ala is-siyaase w ij-jawaaz!"]
    ]
  },
  li: {
    eg: ["Sunday lunch", [
      ["Auntie", "إزيك يا سام؟ لسه مش متجوز؟", "izzayyak ya Sam? lissa mish mitgawwiz?", "How are you, Sam? Still not married?"],
      ["Sam", "لسه يا طنط. إن شاء الله قريب.", "lissa ya TanT. in shaa2 allaah 2urayyib.", "Not yet, auntie. Soon, God willing."],
      ["Auntie", "وساكن لوحدك ليه؟ أمك بتخاف عليك.", "w saakin li-wa7dak leeh? ummak bitkhaaf 3aleek.", "And why do you live alone? Your mother worries about you."],
      ["Sam", "أنا فاهم، بس أنا عايز أبقى مستقل.", "ana faahim, bass ana 3aayiz ab2a musta2ill.", "I understand, but I want to be independent."],
      ["Auntie", "الجيل ده كله كده! زمان كنا بنسمع الكلام.", "ig-giil da kullu kida! zamaan kunna binisma3 il-kalaam.", "This whole generation is like that! In our day we did as we were told."],
      ["Sam", "عندك حق يا طنط. ممكن شوية محشي كمان؟", "3andik 7a22 ya TanT. mumkin shwayyit ma7shi kamaan?", "You're right, auntie. Could I have a bit more stuffed veg?"]
    ], [["What's the auntie's first question?", ["Why he's not married", "Where he works", "How his mum is", "If he's hungry"]], ["Why does Sam live alone?", ["He wants to be independent", "His parents moved", "It's near work", "He argued with his family"]], ["How does Sam end the argument?", ["He agrees and asks for more food", "He leaves", "He gets angry", "He changes the subject to football"]]]],
    lv: ["Sunday lunch", [
      ["Auntie", "كيفك يا سام؟ لسا مش متجوز؟", "kiifak ya Sam? lissa mish mjawwaz?", "How are you, Sam? Still not married?"],
      ["Sam", "لسا يا خالتو. إن شاء الله قريبا.", "lissa ya khaalto. in shaa2 alla 2ariiban.", "Not yet, auntie. Soon, God willing."],
      ["Auntie", "وليش ساكن لحالك؟ إمك بتخاف عليك.", "w leesh saaken la-7aalak? immak btkhaaf 3aleek.", "And why do you live alone? Your mother worries about you."],
      ["Sam", "أنا فاهم، بس بدي كون مستقل.", "ana faahem, bass baddi kuun mista2ell.", "I understand, but I want to be independent."],
      ["Auntie", "هالجيل كلو هيك! زمان كنا نسمع الكلمة.", "hal-jiil killo heek! zamaan kinna nisma3 il-kilme.", "This whole generation is like that! In our day we did as we were told."],
      ["Sam", "معك حق يا خالتو. فيني آخد شوي كبة كمان؟", "ma3ik 7a22 ya khaalto. fiini aakhod shway kibbe kamaan?", "You're right, auntie. Could I have a bit more kibbeh?"]
    ], [["\"lissa mish mjawwaz?\" means…", ["Still not married?", "Not married yet, right?", "Are you engaged?", "Are you hungry?"]], ["Why does Sam live alone?", ["He wants to be independent", "His parents moved", "It's near work", "He argued with his family"]], ["\"kinna nisma3 il-kilme\" means…", ["We did as we were told", "We listened to music", "We heard the news", "We spoke a lot"]]]]
  },
  pairs: [["spoiled", "mdalla3", "mdallal"], ["She nags", "bitzinn", "bitni22"], ["When are you getting married?", "hatitgawwiz imta?", "aymta ra7 titjawwaz?"], ["generation", "giil", "jiil"], ["Mind your own business", "khalliik fi 7aalak", "khalliik b-7aalak"], ["They're right", "3anduhum 7a22", "ma3on 7a22"], ["alone", "li-wa7dak", "la-7aalak"], ["auntie", "TanT", "khaalto"], ["do as told", "yisma3 il-kalaam", "yisma3 il-kilme"]],
  sounds: ["\"Alone\": Egyptian li-wa7d- (li-wa7di = by myself), Levantine la-7aal- (la-7aali).", "Married: Egyptian mitgawwiz (g), Levantine mjawwaz (j).", "Levantine them/their -on vs Egyptian -hum."],
  sort: [["بتزن", "bitzinn", "eg"], ["بتنق", "bitni22", "lv"], ["مدلع", "mdalla3", "eg"], ["مدلل", "mdallal", "lv"], ["لوحدك", "li-wa7dak", "eg"], ["لحالك", "la-7aalak", "lv"], ["عندهم حق", "3anduhum 7a22", "eg"], ["معهن حق", "ma3on 7a22", "lv"], ["متجوز", "mitgawwiz", "eg"], ["متجوز", "mjawwaz", "lv"]],
  sw: [["eg", "هتتجوز إمتى؟", "hatitgawwiz imta?", "When are you getting married?", ["aymta ra7 titjawwaz", "ايمتى رح تتجوز"]], ["eg", "ساكن لوحدي", "saakin li-wa7di", "I live alone", ["saaken la-7aali", "ساكن لحالي"]], ["lv", "بتنق علي", "bitni22 3layyi", "She nags me", ["bitzinn 3alayya", "بتزن عليا"]], ["lv", "معهن حق", "ma3on 7a22", "They're right", ["3anduhum 7a22", "عندهم حق"]], ["eg", "مدلع", "mdalla3", "Spoiled", ["mdallal", "مدلل"]], ["lv", "خليك بحالك", "khalliik b-7aalak", "Mind your own business", ["khalliik fi 7aalak", "خليك في حالك"]]],
  extra: ["Describe each person in your family's attitude in two sentences per dialect.", "Role-play the nosy auntie with your AI partner twice: once Egyptian, once Levantine.", "Practise alone: li-wa7di vs la-7aali in ten sentences."]
});

arDef(47, {
  title: "Travel stories: what went wrong",
  goal: "Tell a dramatic travel story: missed flights, getting lost, things stolen, and how it all worked out.",
  targets: ["Describe travel disasters in the past tense", "Use \"we had to\" and \"we ended up\"", "Use the it- / n- passive: got stolen, got cancelled", "Tell a 2-minute travel story with a happy ending"],
  v: [
    ["missed-flight", "I missed the flight", "الطيارة فاتتني", "iT-Tayyaara faatitni", "الطيارة راحت علي", "iT-Tayyaara raa7et 3layyi", "Egyptian: the plane \"passed me\". Levantine: it \"went on me\"."],
    ["got-lost", "We got lost", "تهنا", "tuhna", "ضعنا", "Di3na", ""],
    ["wallet-stolen", "My wallet got stolen", "المحفظة اتسرقت", "il-ma7faZa itsara2it", "الجزدان انسرق", "ij-jizdaan nsara2", "Wallet: Egyptian ma7faZa, Levantine jizdaan."],
    ["cancelled", "It got cancelled", "اتلغت", "itlaghit", "انلغت", "nlaghet", ""],
    ["car-broke", "The car broke down", "العربية عطلت", "il-3arabiyya 3iTlit", "السيارة تعطلت", "is-sayyaara t3aTTalet", "Car: Egyptian 3arabiyya, Levantine sayyaara."],
    ["had-to", "We had to…", "اضطرينا …", "iDTarreena …", "اضطرينا …", "DTarreena …", ""],
    ["slept-airport", "We spent the night at the airport", "بتنا في المطار", "bitna fil-maTaar", "نمنا بالمطار", "nimna bil-maTaar", ""],
    ["full", "It was full", "كان مليان", "kaan malyaan", "كان مليان", "kaan malyaan", "Feminine: malyaana / malyaane."],
    ["worst-trip", "The worst trip", "أوحش سفرية", "aw7ash safariyya", "أسوأ سفرة", "aswa2 safra", ""],
    ["nightmare", "A nightmare", "كابوس", "kabuus", "كابوس", "kaabuus", ""],
    ["laugh-now", "Now we laugh about it", "دلوقتي بنضحك عليها", "dilwa2ti binD7ak 3aleeha", "هلق منضحك عليها", "hala2 mniD7ak 3aleeha", ""],
    ["plane", "Plane", "الطيارة", "iT-Tayyaara", "الطيارة", "iT-Tayyaara", ""],
    ["missed-bus", "The bus left without us", "الأتوبيس مشي من غيرنا", "il-utubiis mishi min gheerna", "الباص فل بلانا", "il-baaS fall balaana", "Without: Egyptian min gheer, Levantine bala."],
    ["sunburn", "I got sunburnt", "اتحرقت من الشمس", "it7ara2t min ish-shams", "انحرقت من الشمس", "n7ara2t min ish-shams", ""],
    ["food-poison", "I got food poisoning", "جالي تسمم", "gaali tasammum", "إجاني تسمم", "ijaani tasammum", "\"It came to me\": gaali / ijaani."],
    ["ended-up", "In the end it worked out", "في الآخر اتحلت", "fil-aakhir it7allit", "بالآخر انحلت", "bil-aakher n7allet", ""]
  ],
  g: [
    ["Passive again: it- / n-", "Egyptian it-: itsara2 (stolen), itlagha (cancelled), it7ara2 (burnt). Levantine n-: nsara2, nlagha, n7ara2. Feminine adds -it / -et.",
      [["The flight got cancelled", "الرحلة اتلغت — ir-ri7la itlaghit", "الرحلة انلغت — ir-ri7le nlaghet"]]],
    ["Without: min gheer / bala", "Egyptian min gheer (or min ghiir): min gheer filuus. Levantine bala: bala maSaari. Both + pronoun: min gheeri / balaani (without me).",
      [["We left without a map", "مشينا من غير خريطة — mishiina min gheer khariiTa", "فلينا بلا خريطة — falleena bala khariiTa"]]],
    ["It happened to me: gaali / ijaani", "Illness and bad luck \"came to\" you: gaali bard / ijaani rash7, gaali tasammum / ijaani tasammum.",
      [["I got a fever on the trip", "جالي سخونية في السفرية — gaali sukhuniyya fis-safariyya", "إجاني حرارة بالسفرة — ijaani 7araara bis-safra"]]]
  ],
  b: [
    ["I missed the flight!", ["iT-Tayyaara faatitni", "الطياره فاتتني"], ["iT-Tayyaara raa7et 3layyi", "الطياره راحت علي"], ["missed-flight"]],
    ["We got lost and the car broke down.", ["tuhna w il-3arabiyya 3iTlit", "تهنا والعربيه عطلت"], ["Di3na w is-sayyaara t3aTTalet", "ضعنا والسياره تعطلت"], ["got-lost", "car-broke"]],
    ["My wallet got stolen.", ["il-ma7faZa itsara2it", "il-ma7faZa bitaa3ti itsara2it", "المحفظه اتسرقت"], ["ij-jizdaan nsara2", "ij-jizdaan taba3i nsara2", "الجزدان انسرق"], ["wallet-stolen"]],
    ["We had to spend the night at the airport.", ["iDTarreena nbaat fil-maTaar", "iDTarreena ninaam fil-maTaar", "اضطرينا نبات في المطار"], ["DTarreena nnaam bil-maTaar", "اضطرينا ننام بالمطار"], ["had-to", "slept-airport"]],
    ["It was the worst trip, a nightmare!", ["kaanit aw7ash safariyya, kabuus", "كانت اوحش سفريه كابوس"], ["kaanet aswa2 safra, kaabuus", "كانت اسوأ سفره كابوس"], ["worst-trip", "nightmare"]],
    ["But now we laugh about it.", ["bass dilwa2ti binD7ak 3aleeha", "بس دلوقتي بنضحك عليها"], ["bass hala2 mniD7ak 3aleeha", "بس هلق منضحك عليها"], ["laugh-now"]]
  ],
  scen: "Tell your friend about your worst trip ever (real or invented). Missed connections, lost bags, getting lost, illness: the more drama the better. Your partner will ask questions and react. End with how it worked out.",
  sp: {
    eg: [
      ["إيه أوحش سفرية سافرتها؟", "eh aw7ash safariyya safirtaha?", "What's the worst trip you've ever been on?", ["aw7ash", "اوحش", "marra", "مره", "kunt", "كنت"], "aw7ash safariyya kaanit li-aswaan. kull 7aaga 7aSalit!"],
      ["حصل إيه؟", "7aSal eh?", "What happened?", ["faatitni", "فاتتني", "tuhna", "تهنا", "itsara2it", "اتسرقت", "il-awwil", "الاول"], "il-awwil iT-Tayyaara faatitni, w ba3deen il-ma7faZa itsara2it."],
      ["يا نهار! وعملت إيه؟", "ya nahaar! w 3amalt eh?", "Oh no! And what did you do?", ["iDTarreet", "اضطريت", "iDTarreena", "اضطرينا", "kallimt", "كلمت"], "iDTarreet akallim abuuya yib3atli filuus."],
      ["وفي الآخر؟", "w fil-aakhir?", "And in the end?", ["fil-aakhir", "في الاخر", "it7allit", "اتحلت"], "fil-aakhir it7allit, w kaanit ri7la gamiila."],
      ["هتسافر هناك تاني؟", "hatsaafir hinaak taani?", "Would you go back there?", ["aywa", "la2", "ايوه", "لا", "hasaafir", "هسافر", "akiid", "اكيد"], "aywa akiid! dilwa2ti binD7ak 3aleeha."]
    ],
    lv: [
      ["شو أسوأ سفرة سافرتها؟", "shu aswa2 safra safarta?", "What's the worst trip you've ever been on?", ["aswa2", "اسوأ", "marra", "مره", "kint", "كنت"], "aswa2 safra kaanet 3a-l-batra. kill shi Saar!"],
      ["شو صار؟", "shu Saar?", "What happened?", ["raa7et 3layyi", "راحت علي", "Di3na", "ضعنا", "nsara2", "انسرق", "bil-awwal", "بالاول"], "bil-awwal iT-Tayyaara raa7et 3layyi, w ba3deen ij-jizdaan nsara2."],
      ["يا ويلي! وشو عملت؟", "ya weeli! w shu 3milt?", "Oh no! And what did you do?", ["DTarreet", "اضطريت", "DTarreena", "اضطرينا", "da22eet", "دقيت"], "DTarreet di22 la-bayyi ta yib3atli maSaari."],
      ["وبالآخر؟", "w bil-aakher?", "And in the end?", ["bil-aakher", "بالاخر", "n7allet", "انحلت"], "bil-aakher n7allet, w kaanet safra 7ilwe."],
      ["رح ترجع تسافر لهونيك؟", "ra7 terja3 tsaafer la-honiik?", "Would you go back there?", ["ee", "la2", "اي", "لا", "ra7 saafer", "رح سافر", "akiid", "اكيد"], "ee akiid! hala2 mniD7ak 3aleeha."]
    ]
  },
  li: {
    eg: ["The trip to Aswan", [
      ["Sam", "السفرية لأسوان كانت كابوس! الأتوبيس مشي من غيرنا.", "is-safariyya li-aswaan kaanit kabuus! il-utubiis mishi min gheerna.", "The trip to Aswan was a nightmare! The bus left without us."],
      ["Mona", "يا نهار أبيض! وعملتوا إيه؟", "ya nahaar abyaD! w 3amaltu eh?", "Oh no! And what did you do?"],
      ["Sam", "اضطرينا ناخد تاكسي، وفي الطريق العربية عطلت.", "iDTarreena naakhud taksi, w fiT-Tarii2 il-3arabiyya 3iTlit.", "We had to take a taxi, and on the way the car broke down."],
      ["Mona", "لأ! وبعدين؟", "la2! w ba3deen?", "No! And then?"],
      ["Sam", "وصلنا الساعة تلاتة الفجر، والفندق كان مليان!", "wiSilna is-saa3a talaata il-fagr, wil-fundu2 kaan malyaan!", "We arrived at three in the morning, and the hotel was full!"],
      ["Sam", "بس في الآخر صاحب الفندق عزمنا في بيته. دلوقتي بنضحك عليها.", "bass fil-aakhir SaaHib il-fundu2 3azamna fi beetu. dilwa2ti binD7ak 3aleeha.", "But in the end the hotel owner invited us to his home. Now we laugh about it."]
    ], [["What happened first?", ["The bus left without them", "Their flight was cancelled", "They got lost", "Sam got ill"]], ["What happened to the taxi?", ["It broke down", "It got lost", "It was too expensive", "It never came"]], ["How did it end?", ["The hotel owner hosted them", "They slept outside", "They went home", "They found another hotel"]]]],
    lv: ["The trip to Petra", [
      ["Sam", "السفرة عالبترا كانت كابوس! الباص فل بلانا.", "is-safra 3al-batra kaanet kaabuus! il-baaS fall balaana.", "The trip to Petra was a nightmare! The bus left without us."],
      ["Lina", "يا ويلي! وشو عملتو؟", "ya weeli! w shu 3miltu?", "Oh no! And what did you do?"],
      ["Sam", "اضطرينا ناخد تاكسي، وعالطريق السيارة تعطلت.", "DTarreena naakhod taksi, w 3aT-Tarii2 is-sayyaara t3aTTalet.", "We had to take a taxi, and on the way the car broke down."],
      ["Lina", "لا! وبعدين؟", "la2! w ba3deen?", "No! And then?"],
      ["Sam", "وصلنا الساعة تلاتة الفجر، والأوتيل كان مليان!", "wSilna is-se3a tlete il-fajr, wil-oteel kaan malyaan!", "We arrived at three in the morning, and the hotel was full!"],
      ["Sam", "بس بالآخر صاحب الأوتيل عزمنا عبيته. هلق منضحك عليها.", "bass bil-aakher SaaHeb il-oteel 3azamna 3a-beeto. hala2 mniD7ak 3aleeha.", "But in the end the hotel owner invited us to his home. Now we laugh about it."]
    ], [["\"il-baaS fall balaana\" means…", ["The bus left without us", "The bus broke down", "The bus was full", "We left the bus"]], ["\"is-sayyaara t3aTTalet\" means…", ["The car broke down", "The car was late", "The car got lost", "The car was stolen"]], ["How did it end?", ["The hotel owner hosted them", "They slept outside", "They went home", "They found another hotel"]]]]
  },
  pairs: [["I missed the flight", "iT-Tayyaara faatitni", "iT-Tayyaara raa7et 3layyi"], ["We got lost", "tuhna", "Di3na"], ["wallet", "ma7faZa", "jizdaan"], ["car", "3arabiyya", "sayyaara"], ["bus", "utubiis", "baaS"], ["without us", "min gheerna", "balaana"], ["It got cancelled", "itlaghit", "nlaghet"], ["the worst", "aw7ash", "aswa2"], ["dawn", "il-fagr", "il-fajr"]],
  sounds: ["Transport words are big markers: 3arabiyya / utubiis vs sayyaara / baaS.", "\"Without\": Egyptian min gheer, Levantine bala.", "Getting lost: Egyptian taah (tuht), Levantine Daa3 (Di3t)."],
  sort: [["تهنا", "tuhna", "eg"], ["ضعنا", "Di3na", "lv"], ["المحفظة", "il-ma7faZa", "eg"], ["الجزدان", "ij-jizdaan", "lv"], ["العربية", "il-3arabiyya", "eg"], ["السيارة", "is-sayyaara", "lv"], ["من غيرنا", "min gheerna", "eg"], ["بلانا", "balaana", "lv"], ["اتلغت", "itlaghit", "eg"], ["انلغت", "nlaghet", "lv"]],
  sw: [["eg", "تهنا", "tuhna", "We got lost", ["Di3na", "ضعنا"]], ["eg", "العربية عطلت", "il-3arabiyya 3iTlit", "The car broke down", ["is-sayyaara t3aTTalet", "السياره تعطلت"]], ["lv", "الجزدان انسرق", "ij-jizdaan nsara2", "The wallet got stolen", ["il-ma7faZa itsara2it", "المحفظه اتسرقت"]], ["lv", "الطيارة راحت علي", "iT-Tayyaara raa7et 3layyi", "I missed the flight", ["iT-Tayyaara faatitni", "الطياره فاتتني"]], ["eg", "من غير فلوس", "min gheer filuus", "Without money", ["bala maSaari", "بلا مصاري"]], ["lv", "أسوأ سفرة", "aswa2 safra", "The worst trip", ["aw7ash safariyya", "اوحش سفريه"]]],
  extra: ["Tell your real worst-trip story for two minutes in each dialect.", "Make it worse: add three more disasters with the it- / n- passive.", "Ask your AI partner for their worst trip and react to every twist."]
});

arDef(48, {
  title: "Humour basics: teasing and banter",
  goal: "Join in the banter: tease and be teased, tell a simple joke, and know when it's all in fun.",
  targets: ["Tease and respond to teasing", "Tell a short joke and react to one", "Use the classic comebacks: so what? look who's talking", "Show it's friendly: don't take it to heart"],
  v: [
    ["teasing", "You're making fun of me", "بتتريق عليا", "bititraya2 3alayya", "عم تتمسخر علي", "3am titmaskhar 3layyi", ""],
    ["joke", "Joke", "نكتة", "nukta", "نكتة", "nikte", ""],
    ["tell-joke", "Tell me a joke", "قولي نكتة", "2uulli nukta", "احكيلي نكتة", "i7kiili nikte", ""],
    ["so-what", "So what?", "وإيه يعني؟", "w eh ya3ni?", "وشو يعني؟", "w shu ya3ni?", "A perfect comeback in either dialect."],
    ["look-who", "Look who's talking!", "شوف مين بيتكلم!", "shuuf miin biyitkallim!", "شوف مين عم يحكي!", "shuuf miin 3am yi7ki!", ""],
    ["stop-it", "Stop it!", "بطل بقى!", "baTTal ba2a!", "حاج!", "7aaj!", "Levantine 7aaj = enough. Egyptian ba2a adds impatience."],
    ["crazy", "You're crazy!", "إنت مجنون!", "inta magnuun!", "إنت مجنون!", "inte majnuun!", "Egyptian g, Levantine j."],
    ["show-off", "Show-off", "فشار", "fashshaar", "شوفة حال", "shoofet 7aal", "Egyptian fashshaar = someone who makes things up to impress."],
    ["dont-take", "Don't take it to heart", "ما تاخدش على خاطرك", "mataakhudsh 3ala khaaTrak", "لا تاخد عخاطرك", "la taakhod 3a-khaaTrak", ""],
    ["when-pigs-fly", "In your dreams!", "في المشمش", "fil-mishmish", "بالمشمش", "bil-mishmish", "Literally \"in apricot season\", which is very short."],
    ["lol", "That's hilarious", "ده يموت", "da yimawwit", "هيدا بيموت", "hayda bimawwet", ""],
    ["laughed", "I laughed so much", "ضحكت أوي", "Di7ikt awi", "ضحكت كتير", "D7ikt ktiir", ""],
    ["cheapskate", "Stingy", "بخيل", "bikhiil", "بخيل", "bkhiil", "A classic target for teasing."],
    ["your-face", "Look at your face!", "بص لوشك!", "buSS li-wishshak!", "شوف وجك!", "shuuf wijjak!", "Egyptian wishsh, Levantine wijj (face)."],
    ["just-joking", "It was just a joke", "دي كانت نكتة بس", "di kaanit nukta bass", "كانت نكتة بس", "kaanet nikte bass", ""],
    ["funny-guy", "You think you're funny?", "فاكر نفسك دمك خفيف؟", "faakir nafsak dammak khafiif?", "مفكر حالك دمك خفيف؟", "mfakker 7aalak dammak khafiif?", "faakir / mfakker nafs / 7aal = you think you're…"]
  ],
  g: [
    ["You think you're…: faakir nafsak / mfakker 7aalak", "Egyptian faakir nafsak + adjective; Levantine mfakker 7aalak + adjective: faakir nafsak shaaTir? / mfakker 7aalak shaaTer? (you think you're clever?)",
      [["He thinks he's Messi!", "فاكر نفسه ميسي! — faakir nafsu Messi!", "مفكر حاله ميسي! — mfakker 7aalo Messi!"]]],
    ["Joke structure", "Arabic jokes often start with marra waa7id / marra wa7ad (one time, a guy…), or about a Sa3iidi (Egypt) / a 7omSi (Syria): it's tradition, not insult. Punchline, then wait: hahaha!",
      [["One time, a guy went to the doctor…", "مرة واحد راح للدكتور… — marra waa7id raa7 lid-doktoor…", "مرة واحد راح عالدكتور… — marra wa7ad raa7 3ad-doktoor…"]]],
    ["Softening the tease", "Add ya 7abiibi / ya 7ilw at the end, or bahazzar ma3aak / 3am imza7 ma3ak (I'm kidding with you) to keep it friendly.",
      [["I'm kidding with you, mate", "بهزر معاك يا عم — bahazzar ma3aak ya 3amm", "عم امزح معك يا زلمة — 3am imza7 ma3ak ya zalame"]]]
  ],
  b: [
    ["You're making fun of me!", ["bititraya2 3alayya", "انت بتتريق عليا", "بتتريق عليا"], ["3am titmaskhar 3layyi", "عم تتمسخر علي"], ["teasing"]],
    ["So what? Look who's talking!", ["w eh ya3ni? shuuf miin biyitkallim", "وايه يعني شوف مين بيتكلم"], ["w shu ya3ni? shuuf miin 3am yi7ki", "وشو يعني شوف مين عم يحكي"], ["so-what", "look-who"]],
    ["Stop it! You're crazy!", ["baTTal ba2a! inta magnuun", "بطل بقى انت مجنون"], ["7aaj! inte majnuun", "حاج انت مجنون"], ["stop-it", "crazy"]],
    ["Don't take it to heart, it was just a joke.", ["mataakhudsh 3ala khaaTrak, di kaanit nukta bass", "ما تاخدش على خاطرك دي كانت نكته بس"], ["la taakhod 3a-khaaTrak, kaanet nikte bass", "لا تاخد عخاطرك كانت نكته بس"], ["dont-take", "just-joking"]],
    ["You want me to pay? In your dreams!", ["3aayizni adfa3? fil-mishmish", "عايزني ادفع في المشمش"], ["baddak yaani idfa3? bil-mishmish", "بدك ياني ادفع بالمشمش"], ["when-pigs-fly", "pay"]],
    ["Tell me a joke.", ["2uulli nukta", "قولي نكته"], ["i7kiili nikte", "احكيلي نكته"], ["tell-joke"]]
  ],
  scen: "Your friend loves to tease you about everything: your accent, your football team, your cooking. Give it back, tell them a joke, and make sure it stays friendly at the end.",
  sp: {
    eg: [
      ["إنت بتتكلم عربي زي الخواجات!", "inta bititkallim 3arabi zayy il-khawagaat!", "You speak Arabic like a foreigner!", ["w eh ya3ni", "وايه يعني", "shuuf miin", "شوف مين", "bititraya2", "بتتريق"], "w eh ya3ni? a7san min il-ingiliizi bitaa3ak!"],
      ["فريقك ده ولا حاجة!", "farii2ak da wala 7aaga!", "Your team is rubbish!", ["fil-mishmish", "في المشمش", "baTTal", "بطل", "shuuf miin", "شوف مين"], "baTTal ba2a! farii2ak inta kisib imta?"],
      ["قولي نكتة.", "2uulli nukta.", "Tell me a joke.", ["marra", "مره", "waa7id", "واحد"], "marra waa7id ga3aan geh il-maT3am, 2aal: 3aayiz akl. 2aaluulu: Tab ma da maT3am!"],
      ["إنت فاكر نفسك دمك خفيف؟", "inta faakir nafsak dammak khafiif?", "You think you're funny?", ["aywa", "ايوه", "akiid", "اكيد", "w eh ya3ni", "وايه يعني"], "aywa, akiid! w eh ya3ni?"],
      ["إنت زعلت؟", "inta zi3ilt?", "Are you upset?", ["la2", "لا", "bahazzar", "بهزر", "mataakhudsh", "ما تاخدش"], "la2 Tab3an, bahazzar ma3aak. w inta mataakhudsh 3ala khaaTrak."]
    ],
    lv: [
      ["إنت بتحكي عربي متل الأجانب!", "inte bti7ki 3arabi mitl il-ajaaneb!", "You speak Arabic like a foreigner!", ["w shu ya3ni", "وشو يعني", "shuuf miin", "شوف مين", "3am titmaskhar", "عم تتمسخر"], "w shu ya3ni? a7san min l-ingliizi taba3ak!"],
      ["فريقك ولا شي!", "farii2ak wala shi!", "Your team is rubbish!", ["bil-mishmish", "بالمشمش", "7aaj", "حاج", "shuuf miin", "شوف مين"], "7aaj! farii2ak inte aymta ribi7?"],
      ["احكيلي نكتة.", "i7kiili nikte.", "Tell me a joke.", ["marra", "مره", "wa7ad", "واحد"], "marra wa7ad juu3aan ija 3al-maT3am, 2aal: baddi akl. 2aalulo: Tayyeb ma hayda maT3am!"],
      ["إنت مفكر حالك دمك خفيف؟", "inte mfakker 7aalak dammak khafiif?", "You think you're funny?", ["ee", "اي", "akiid", "اكيد", "w shu ya3ni", "وشو يعني"], "ee, akiid! w shu ya3ni?"],
      ["زعلت؟", "zi3ilt?", "Are you upset?", ["la2", "لا", "3am imza7", "عم امزح", "la taakhod", "لا تاخد"], "la2 akiid, 3am imza7 ma3ak. w inte la taakhod 3a-khaaTrak."]
    ]
  },
  li: {
    eg: ["Banter at the café", [
      ["Kariim", "إيه ده يا سام؟ إنت لابس إيه؟ ههههه!", "eh da ya Sam? inta laabis eh? hahaha!", "What's this, Sam? What are you wearing? Hahaha!"],
      ["Sam", "وإيه يعني؟ ده أحدث موضة!", "w eh ya3ni? da a7das muuDa!", "So what? This is the latest fashion!"],
      ["Kariim", "موضة؟ في المشمش! ده زي هدوم جدي.", "muuDa? fil-mishmish! da zayy huduum geddi.", "Fashion? In your dreams! It's like my grandad's clothes."],
      ["Sam", "شوف مين بيتكلم! إنت فاكر نفسك عمرو دياب؟", "shuuf miin biyitkallim! inta faakir nafsak 3amr diyaab?", "Look who's talking! You think you're Amr Diab?"],
      ["Kariim", "هههه، ماشي، ماشي، بطل بقى!", "hahaha, maashi maashi, baTTal ba2a!", "Haha, OK, OK, stop it!"],
      ["Sam", "بهزر معاك يا عم. القهوة عليك النهارده!", "bahazzar ma3aak ya 3amm. il-ahwa 3aleek innahaarda!", "I'm kidding with you, mate. Coffee's on you today!"]
    ], [["What is Kariim teasing Sam about?", ["His clothes", "His Arabic", "His team", "His cooking"]], ["What does Kariim compare it to?", ["His grandad's clothes", "A uniform", "A child's clothes", "A film costume"]], ["How does Sam end it?", ["Says he's kidding and Kariim pays for coffee", "Gets upset and leaves", "Changes his clothes", "Pays for coffee"]]]],
    lv: ["Banter at the café", [
      ["Raami", "شو هيدا يا سام؟ شو لابس؟ ههههه!", "shu hayda ya Sam? shu laabes? hahaha!", "What's this, Sam? What are you wearing? Hahaha!"],
      ["Sam", "وشو يعني؟ هيدي آخر موضة!", "w shu ya3ni? hayde aakher mooDa!", "So what? This is the latest fashion!"],
      ["Raami", "موضة؟ بالمشمش! هيدا متل تياب جدي.", "mooDa? bil-mishmish! hayda mitl tyaab jeddi.", "Fashion? In your dreams! It's like my grandad's clothes."],
      ["Sam", "شوف مين عم يحكي! إنت مفكر حالك راغب علامة؟", "shuuf miin 3am yi7ki! inte mfakker 7aalak Raaghib 3alaame?", "Look who's talking! You think you're Ragheb Alama?"],
      ["Raami", "هههه، ماشي، ماشي، حاج!", "hahaha, maashi maashi, 7aaj!", "Haha, OK, OK, enough!"],
      ["Sam", "عم امزح معك يا زلمة. القهوة عليك اليوم!", "3am imza7 ma3ak ya zalame. il-2ahwe 3aleek il-yoom!", "I'm kidding with you, mate. Coffee's on you today!"]
    ], [["\"bil-mishmish!\" means…", ["In your dreams!", "Very fashionable!", "With apricots!", "Cheap!"]], ["\"tyaab\" means…", ["Clothes", "Shoes", "Hats", "Songs"]], ["\"7aaj!\" means…", ["Enough!", "Come here!", "Hurry!", "Really?"]]]]
  },
  pairs: [["You're teasing me", "bititraya2 3alayya", "3am titmaskhar 3layyi"], ["joke", "nukta", "nikte"], ["So what?", "w eh ya3ni?", "w shu ya3ni?"], ["Stop it!", "baTTal ba2a!", "7aaj!"], ["You think you're…", "faakir nafsak…", "mfakker 7aalak…"], ["In your dreams", "fil-mishmish", "bil-mishmish"], ["clothes", "huduum", "tyaab"], ["face", "wishsh", "wijj"], ["crazy", "magnuun", "majnuun"]],
  sounds: ["Self: Egyptian nafs, Levantine 7aal (Day 25 again).", "Clothes: Egyptian huduum, Levantine tyaab.", "Levantine 7aaj! is a short, sharp \"enough!\"."],
  sort: [["بتتريق عليا", "bititraya2 3alayya", "eg"], ["عم تتمسخر علي", "3am titmaskhar 3layyi", "lv"], ["بطل بقى!", "baTTal ba2a!", "eg"], ["حاج!", "7aaj!", "lv"], ["فاكر نفسك", "faakir nafsak", "eg"], ["مفكر حالك", "mfakker 7aalak", "lv"], ["هدوم", "huduum", "eg"], ["تياب", "tyaab", "lv"], ["فشار", "fashshaar", "eg"], ["شوفة حال", "shoofet 7aal", "lv"]],
  sw: [["eg", "وإيه يعني؟", "w eh ya3ni?", "So what?", ["w shu ya3ni", "وشو يعني"]], ["eg", "بطل بقى!", "baTTal ba2a!", "Stop it!", ["7aaj", "حاج"]], ["lv", "عم تتمسخر علي", "3am titmaskhar 3layyi", "You're making fun of me", ["bititraya2 3alayya", "بتتريق عليا"]], ["lv", "مفكر حالك ذكي؟", "mfakker 7aalak zaki?", "You think you're clever?", ["faakir nafsak zaki", "فاكر نفسك ذكي", "faakir nafsak shaaTir"]], ["eg", "في المشمش", "fil-mishmish", "In your dreams", ["bil-mishmish", "بالمشمش"]], ["lv", "احكيلي نكتة", "i7kiili nikte", "Tell me a joke", ["2uulli nukta", "قولي نكته"]]],
  extra: ["Learn one short joke in each dialect and tell it three times until the timing is right.", "Ask your AI partner to tease you, and give a comeback every time.", "Tomorrow is the Week 7 exam. Review Days 43–48."]
});

arDef(50, {
  title: "Connected speech: how natives really say it",
  goal: "Understand and use the squashed, fast forms people actually say, so real speech stops sounding like a blur.",
  targets: ["Hear and say the short forms: 3ayzeh, shbaddak, mba3ref", "Stack endings: tell him, give it to me", "Use natural fillers: isn't it?, I'm telling you", "Shadow fast lines until you can match the speed"],
  v: [
    ["what-want-fast", "What do you want? (fast)", "عايز إيه؟", "3ayz-eh?", "شو بدك؟", "sh-baddak?", "Written in full, said as one word: 3ayzeh / shbaddak."],
    ["dont-know", "I don't know", "مش عارف", "msh-3aarif", "ما بعرف", "m-ba3ref", "Said almost as one word. Woman: msh-3arfa."],
    ["ill-tell", "I'll tell you", "هقولك", "ha2ullak", "بقلك", "b2illak", "Levantine b- for a promise: b2illak ba3deen = I'll tell you later."],
    ["im-telling", "I'm telling you…", "بقولك …", "ba2ullak …", "عم قلك …", "3am 2illak …", "A filler to grab attention, like \"listen…\"."],
    ["tell-him", "Tell him", "قوله", "2uulu", "قلو", "2illo", ""],
    ["give-it", "Give it to me", "اديهولي", "iddihuuli", "عطيني ياه", "3Tiini yaah", "Egyptian stacks it + me on the verb; Levantine uses yaah for \"it\"."],
    ["show-me", "Show me / let me see", "وريني", "warriini", "فرجيني", "farjiini", ""],
    ["come-here", "Come here", "تعالى هنا", "ta3aala hina", "تعا لهون", "ta3a la-hon", ""],
    ["isnt-it", "…isn't it? / right?", "مش كده؟", "mish kida?", "مش هيك؟", "mish heek?", "Tag at the end of a sentence."],
    ["why-not", "Why not?", "ليه لأ؟", "leeh la2?", "ليش لا؟", "leesh la2?", ""],
    ["what-saying", "What's he saying?", "بيقول إيه؟", "bi2uul eh?", "شو عم يقول؟", "shu 3am y2uul?", ""],
    ["where-going", "Where are you going?", "رايح فين؟", "raay7 feen?", "لوين رايح؟", "la-ween raayi7?", "Levantine adds la- (to) on ween."],
    ["no-nothing", "There's nothing", "مفيش حاجة", "mafiish 7aaga", "مافي شي", "maafi shi", "mafiish = ma + fii + shi, squashed together."],
    ["what-for", "What for?", "ليه بقى؟", "leeh ba2a?", "لشو؟", "la-shu?", ""],
    ["thats-it", "That's it / that's all", "بس كده", "bass kida", "بس هيك", "bass heek", ""]
  ],
  g: [
    ["Vowels disappear", "Short vowels drop between consonants in fast speech: mish 3aarif → msh3aarif, ma ba3ref → mba3ref, shu baddak → shbaddak. Listen for the consonant skeleton.",
      [["I don't know what he wants", "مش عارف عايز إيه — msh3aarif 3ayzeh", "ما بعرف شو بدو — mba3ref shbaddo"]]],
    ["Stacked endings", "Egyptian stacks object + \"to me / him\": iddihuuli (give it to me), 2ulhaalu (tell it to him). Levantine uses yaah: 3Tiini yaah, 2illo yaah.",
      [["Send it to me", "ابعتهولي — ib3athuuli", "بعتلي ياه — ba3atli yaah"]]],
    ["Tags and fillers", "mish kida? / mish heek? (right?), ya3ni (I mean), ba2ullak / 3am 2illak (I'm telling you), Tab / Tayyeb (so, OK). Use them to sound natural and buy thinking time.",
      [["I mean, it's expensive, right?", "يعني غالي، مش كده؟ — ya3ni gaali, mish kida?", "يعني غالي، مش هيك؟ — ya3ni ghaali, mish heek?"]]]
  ],
  b: [
    ["What do you want?", ["3ayzeh", "3aayiz eh", "عايز ايه"], ["shbaddak", "shu baddak", "شو بدك"], ["what-want-fast"]],
    ["I don't know.", ["msh 3aarif", "mish 3aarif", "mish 3arfa", "مش عارف"], ["mba3ref", "ma ba3ref", "مبعرف", "ما بعرف"], ["dont-know"]],
    ["Give it to me.", ["iddihuuli", "اديهولي"], ["3Tiini yaah", "عطيني ياه"], ["give-it"]],
    ["Tell him I'll come.", ["2uulu inni gaay", "2uulu haagi", "قوله اني جاي"], ["2illo inni jaaye", "2illo ra7 iiji", "قلو اني جايي"], ["tell-him"]],
    ["Show me, come here.", ["warriini, ta3aala hina", "وريني تعالى هنا"], ["farjiini, ta3a la-hon", "فرجيني تعا لهون"], ["show-me", "come-here"]],
    ["That's all, right?", ["bass kida, mish kida", "بس كده مش كده"], ["bass heek, mish heek", "بس هيك مش هيك"], ["thats-it", "isnt-it"]]
  ],
  scen: "Your AI partner will talk to you FAST, like a real friend, with short forms and fillers. Keep up: answer quickly, ask them to repeat only when you truly need to, and use at least five short forms yourself.",
  sp: {
    eg: [
      ["عايز إيه تاكل؟", "3ayzeh taakul?", "What do you want to eat?", ["3aayiz", "عايز", "msh 3aarif", "mish 3aarif", "مش عارف"], "msh 3aarif... ya3ni, ayy 7aaga."],
      ["رايح فين كده؟", "raay7 feen kida?", "Where are you off to like that?", ["raayi7", "رايح", "raay7", "مشوار"], "raayi7 il-ma7aTTa, ba2ullak, ana mista3gil!"],
      ["بيقول إيه ده؟", "bi2uul eh da?", "What's this guy saying?", ["bi2uul", "بيقول", "msh 3aarif", "مش عارف"], "msh 3aarif, mish faahim 7aaga."],
      ["اديهولي أشوفه.", "iddihuuli ashuufu.", "Give it to me, let me see.", ["itfaDDal", "اتفضل", "khud", "خد", "aho", "اهو"], "itfaDDal, aho."],
      ["بس كده؟", "bass kida?", "That's it?", ["bass kida", "بس كده", "aywa", "ايوه", "la2", "لا"], "aywa, bass kida. ba2ullak, mafiish 7aaga tanya."]
    ],
    lv: [
      ["شو بدك تاكل؟", "shbaddak taakol?", "What do you want to eat?", ["baddi", "بدي", "mba3ref", "ma ba3ref", "ما بعرف", "مبعرف"], "mba3ref... ya3ni, ayya shi."],
      ["لوين رايح هيك؟", "la-ween raayi7 heek?", "Where are you off to like that?", ["raayi7", "رايح", "3a", "ع"], "raayi7 3al-maw2af, 3am 2illak, ana mista3jel!"],
      ["شو عم يقول هيدا؟", "shu 3am y2uul hayda?", "What's this guy saying?", ["3am y2uul", "عم يقول", "mba3ref", "ما بعرف"], "mba3ref, mish faahem shi."],
      ["عطيني ياه شوفو.", "3Tiini yaah shuufo.", "Give it to me, let me see.", ["tfaDDal", "تفضل", "khod", "خود", "hayyaa", "هياه"], "tfaDDal, hayyaa."],
      ["بس هيك؟", "bass heek?", "That's it?", ["bass heek", "بس هيك", "ee", "اي", "la2", "لا"], "ee, bass heek. 3am 2illak, maafi shi tene."]
    ]
  },
  li: {
    eg: ["Fast and real", [
      ["Kariim", "إيه يا عم، رايح فين؟", "eh ya 3amm, raay7 feen?", "Hey man, where are you going?"],
      ["Sam", "مشوار. مش عارف هرجع إمتى.", "mishwaar. msh3aarif harga3 imta.", "Errand. Dunno when I'll be back."],
      ["Kariim", "طب استنى، وريني الموبايل. ده الجديد؟", "Tab istanna, warriini il-mobaayl. da ig-gidiid?", "Wait, show me the phone. Is that the new one?"],
      ["Sam", "آه. خد، بس اديهولي بسرعة، مستعجل.", "aah. khud, bass iddihuuli bi-sur3a, mista3gil.", "Yeah. Here, but give it back quick, I'm in a hurry."],
      ["Kariim", "حلو، مش كده؟ غالي يعني؟", "7ilw, mish kida? gaali ya3ni?", "Nice, isn't it? Expensive, I bet?"],
      ["Sam", "بقولك إيه، هقولك بالليل. يلا سلام!", "ba2ullak eh, ha2ullak bil-leel. yalla salaam!", "Listen, I'll tell you tonight. OK, bye!"]
    ], [["What does Sam not know?", ["When he'll be back", "Where he's going", "The price", "Kariim's number"]], ["What does Kariim want to see?", ["Sam's new phone", "Sam's car", "A photo", "The bill"]], ["\"ha2ullak bil-leel\" means…", ["I'll tell you tonight", "Tell me tonight", "I told you last night", "Call me tonight"]]]],
    lv: ["Fast and real", [
      ["Raami", "شو يا زلمة، لوين رايح؟", "shu ya zalame, la-ween raayi7?", "Hey man, where are you going?"],
      ["Sam", "مشوار. مبعرف أيمتى راجع.", "mishwaar. mba3ref aymta raaje3.", "Errand. Dunno when I'll be back."],
      ["Raami", "طيب استنى، فرجيني التلفون. هيدا الجديد؟", "Tayyeb stanna, farjiini it-telefoon. hayda ij-jdiid?", "Wait, show me the phone. Is that the new one?"],
      ["Sam", "إي. خود، بس رجعلي ياه بسرعة، مستعجل.", "ee. khood, bass rajji3li yaah b-sur3a, mista3jel.", "Yeah. Here, but give it back quick, I'm in a hurry."],
      ["Raami", "حلو، مش هيك؟ غالي يعني؟", "7ilu, mish heek? ghaali ya3ni?", "Nice, isn't it? Expensive, I bet?"],
      ["Sam", "عم قلك، بقلك بالليل. يلا باي!", "3am 2illak, b2illak bil-leel. yalla baay!", "Listen, I'll tell you tonight. OK, bye!"]
    ], [["\"mba3ref\" means…", ["I don't know", "I know", "I'll find out", "Who knows"]], ["\"farjiini\" means…", ["Show me", "Give me", "Tell me", "Call me"]], ["\"rajji3li yaah\" means…", ["Give it back to me", "Bring me another", "Call me back", "Return it to the shop"]]]]
  },
  pairs: [["What do you want?", "3ayzeh?", "shbaddak?"], ["I don't know", "msh3aarif", "mba3ref"], ["I'll tell you", "ha2ullak", "b2illak"], ["Give it to me", "iddihuuli", "3Tiini yaah"], ["Show me", "warriini", "farjiini"], ["right?", "mish kida?", "mish heek?"], ["That's all", "bass kida", "bass heek"], ["What for?", "leeh ba2a?", "la-shu?"], ["Where to?", "raay7 feen?", "la-ween?"]],
  sounds: ["Real speech squashes: listen for the consonants, not every vowel.", "Egyptian stacks endings on the verb; Levantine adds a separate yaah.", "kida / heek appear in dozens of fixed phrases: bass kida / bass heek, mish kida / mish heek."],
  sort: [["مبعرف", "mba3ref", "lv"], ["مش عارف", "msh3aarif", "eg"], ["وريني", "warriini", "eg"], ["فرجيني", "farjiini", "lv"], ["اديهولي", "iddihuuli", "eg"], ["عطيني ياه", "3Tiini yaah", "lv"], ["بس هيك", "bass heek", "lv"], ["بس كده", "bass kida", "eg"], ["عم قلك", "3am 2illak", "lv"], ["بقولك", "ba2ullak", "eg"]],
  sw: [["eg", "مش عارف", "msh3aarif", "I don't know", ["mba3ref", "ma ba3ref", "مبعرف", "ما بعرف"]], ["eg", "وريني", "warriini", "Show me", ["farjiini", "فرجيني"]], ["lv", "عطيني ياه", "3Tiini yaah", "Give it to me", ["iddihuuli", "اديهولي"]], ["lv", "شو بدك؟", "shbaddak?", "What do you want?", ["3ayzeh", "3aayiz eh", "عايز ايه"]], ["eg", "مش كده؟", "mish kida?", "Right?", ["mish heek", "مش هيك"]], ["lv", "لوين رايح؟", "la-ween raayi7?", "Where are you going?", ["raayi7 feen", "رايح فين"]]],
  extra: ["Shadow every dialogue line today at full speed, three times each, until you're not slower than the audio.", "Ask your AI partner to speak to you as fast as a native for five minutes.", "Write down five short forms you heard today and say them in a sentence."]
});

arDef(51, {
  title: "Weddings, births and occasions",
  goal: "Say exactly the right thing at weddings, births, graduations and funerals, and describe the celebrations.",
  targets: ["Congratulate and reply: mabruuk → allaah yibaarik fiik", "Know the wedding, engagement and birth words", "Use 3u2baalak (may it be your turn next)", "Offer condolences correctly"],
  v: [
    ["wedding", "Wedding", "فرح", "fara7", "عرس", "3irs", "Egyptian fara7 also means joy."],
    ["bride", "The bride", "العروسة", "il-3aruusa", "العروس", "il-3aruus", ""],
    ["groom", "The groom", "العريس", "il-3ariis", "العريس", "il-3ariis", ""],
    ["engagement", "Engagement (party)", "خطوبة", "khuTuuba", "خطبة", "khuTbe", ""],
    ["congrats-reply", "(reply to mabruuk) God bless you", "الله يبارك فيك", "allaah yibaarik fiik", "الله يبارك فيك", "alla ybaarik fiik", ""],
    ["your-turn", "May you be next! (to a single man)", "عقبالك", "3u2baalak", "عقبالك", "3o2baalak", "Said to unmarried friends at weddings. Woman: 3u2baalik."],
    ["had-baby", "She had a baby", "ولدت", "wildit", "خلفت", "khallfet", ""],
    ["new-baby", "Congratulations on the baby", "مبروك ما جالك", "mabruuk ma gaalak", "مبروك ما إجاك", "mabruuk ma ijaak", "\"Congrats on what came to you.\""],
    ["birthday", "Birthday", "عيد ميلاد", "3iid milaad", "عيد ميلاد", "3iid miilaad", ""],
    ["graduation", "Graduation", "تخرج", "takharrug", "تخرج", "takharroj", ""],
    ["happy-for", "I'm so happy for you", "فرحتلك أوي", "fir7itlak awi", "كتير فرحتلك", "ktiir fra7tillak", ""],
    ["ululation", "Ululation (celebratory trill)", "زغروطة", "zaghruuTa", "زلغوطة", "zalghuuTa", ""],
    ["condolence", "My condolences", "البقية في حياتك", "il-ba2iyya fi 7ayaatak", "العوض بسلامتك", "il-3awaD b-salaamtak", "Reply: 7ayaatak il-ba2iyya / alla ysallmak."],
    ["rip-he", "May God have mercy on him", "الله يرحمه", "allaah yir7amu", "الله يرحمه", "alla yir7amo", ""],
    ["present", "Present", "هدية", "hidiyya", "هدية", "hdiyye", ""],
    ["dress-up", "We dressed up", "لبسنا شيك", "libisna shiik", "لبسنا شيك", "lbisna shiik", "shiik (from French chic) in both."]
  ],
  g: [
    ["The occasion pairs", "mabruuk → allaah yibaarik fiik. 3u2baalak → 3u2baal il-kull / ya rabb (and to everyone). il-ba2iyya fi 7ayaatak → 7ayaatak il-ba2iyya. il-3awaD b-salaamtak → alla ysallmak.",
      [["Congratulations! — God bless you!", "مبروك! — الله يبارك فيك! (mabruuk! — allaah yibaarik fiik!)", "مبروك! — الله يبارك فيك! (mabruuk! — alla ybaarik fiik!)"]]],
    ["\"May it be your turn\": 3u2baal + ending", "3u2baalak (you, man), 3u2baalik (you, woman), 3u2baal-na (us), 3u2baal il-kull (everyone). At weddings, graduations, even someone's new car!",
      [["May it be your turn, and your kids'!", "عقبالك وعقبال ولادك! — 3u2baalak w 3u2baal wlaadak!", "عقبالك وعقبال ولادك! — 3o2baalak w 3o2baal wleedak!"]]],
    ["Talking about a past celebration", "Past tense + kaan fiih / kaan fi: kaan fiih mazziika w ra2S / kaan fi musii2a w ra2S (there was music and dancing).",
      [["The wedding was amazing, everyone danced", "الفرح كان تحفة، كل الناس رقصت — il-fara7 kaan tu7fa, kull in-naas ra2aSit", "العرس كان بيجنن، كل الناس رقصت — il-3irs kaan bijannen, kill in-naas ra2aSet"]]]
  ],
  b: [
    ["Congratulations! — God bless you.", ["mabruuk! allaah yibaarik fiik", "mabruuk allaah yibaarik fiik", "مبروك الله يبارك فيك"], ["mabruuk! alla ybaarik fiik", "mabruuk alla ybaarik fiik", "مبروك الله يبارك فيك"], ["congrats-reply"]],
    ["May you be next!", ["3u2baalak", "3u2baalik", "عقبالك"], ["3o2baalak", "3o2baalik", "عقبالك"], ["your-turn"]],
    ["The wedding is on Thursday.", ["il-fara7 yoom il-khamiis", "الفرح يوم الخميس"], ["il-3irs yoom il-khamiis", "العرس يوم الخميس"], ["wedding", "thursday"]],
    ["She had a baby girl.", ["wildit bint", "ولدت بنت"], ["khallfet bint", "خلفت بنت"], ["had-baby"]],
    ["My condolences.", ["il-ba2iyya fi 7ayaatak", "البقيه في حياتك"], ["il-3awaD b-salaamtak", "العوض بسلامتك"], ["condolence"]],
    ["I'm so happy for you!", ["fir7itlak awi", "fir7itlik awi", "فرحتلك اوي"], ["ktiir fra7tillak", "ktiir fra7tillik", "كتير فرحتلك"], ["happy-for"]]
  ],
  scen: "Your friend has news after news: they're engaged, their sister had a baby, a cousin graduated, and sadly an old neighbour passed away. Say exactly the right thing each time, then ask about the wedding plans.",
  sp: {
    eg: [
      ["أنا اتخطبت!", "ana itkhaTabt!", "I got engaged!", ["mabruuk", "مبروك", "alf mabruuk", "الف مبروك"], "alf mabruuk! fir7itlak awi!"],
      ["أختي ولدت امبارح.", "ukhti wildit imbaari7.", "My sister had a baby yesterday.", ["mabruuk", "مبروك", "ma gaalak", "ما جالك", "wild", "بنت", "walad"], "mabruuk ma gaalkum! walad walla bint?"],
      ["الله يبارك فيك. عقبالك!", "allaah yibaarik fiik. 3u2baalak!", "Thank you. May you be next!", ["ya rabb", "يا رب", "3u2baal", "عقبال"], "ya rabb! 3u2baal il-kull."],
      ["جارنا القديم مات الأسبوع اللي فات.", "gaarna il-2adiim maat il-usbuu3 illi faat.", "Our old neighbour died last week.", ["il-ba2iyya", "البقيه", "yir7amu", "يرحمه"], "allaah yir7amu. il-ba2iyya fi 7ayaatak."],
      ["الفرح هيبقى فين؟", "il-fara7 hayib2a feen?", "Where will the wedding be?", ["fi", "في", "il-fara7", "الفرح", "hayib2a", "هيبقى", "fundu2", "فندق"], "hayib2a fi fundu2 3ala n-niil, w inta ma3zuum!"]
    ],
    lv: [
      ["أنا خطبت!", "ana khaTabt!", "I got engaged!", ["mabruuk", "مبروك", "alf mabruuk", "الف مبروك"], "alf mabruuk! ktiir fra7tillak!"],
      ["أختي خلفت مبارح.", "ikhti khallfet mbaare7.", "My sister had a baby yesterday.", ["mabruuk", "مبروك", "ma ijaakon", "ما اجاكن", "Sabi", "صبي", "bint", "بنت"], "mabruuk ma ijaakon! Sabi willa bint?"],
      ["الله يبارك فيك. عقبالك!", "alla ybaarik fiik. 3o2baalak!", "Thank you. May you be next!", ["ya rabb", "يا رب", "3o2baal", "عقبال"], "ya rabb! 3o2baal il-kill."],
      ["جارنا القديم توفى الجمعة الماضية.", "jaarna il-2adiim twaffa ij-jim3a il-maaDye.", "Our old neighbour passed away last week.", ["il-3awaD", "العوض", "yir7amo", "يرحمه"], "alla yir7amo. il-3awaD b-salaamtak."],
      ["العرس وين رح يكون؟", "il-3irs ween ra7 ykuun?", "Where will the wedding be?", ["b", "ب", "il-3irs", "العرس", "ra7 ykuun", "رح يكون", "oteel", "اوتيل"], "ra7 ykuun b-oteel 3al-ba7r, w inte ma3zuum!"]
    ]
  },
  li: {
    eg: ["Wedding news", [
      ["Mona", "سام! خمن إيه؟ أخويا هيتجوز الشهر الجاي!", "Sam! khamman eh? akhuuya hayitgawwiz ish-shahr ig-gaay!", "Sam! Guess what? My brother's getting married next month!"],
      ["Sam", "ألف مبروك! فرحتلكم أوي. الفرح فين؟", "alf mabruuk! fir7itlukum awi. il-fara7 feen?", "Congratulations! I'm so happy for you all. Where's the wedding?"],
      ["Mona", "الله يبارك فيك. في قاعة جنب النيل، وإنت معزوم طبعا!", "allaah yibaarik fiik. fi 2aa3a gamb in-niil, w inta ma3zuum Tab3an!", "Thank you. In a hall by the Nile, and you're invited of course!"],
      ["Sam", "يا سلام! هلبس شيك وأرقص طول الليل.", "ya salaam! halbis shiik w ar2uS Tuul il-leel.", "Brilliant! I'll dress up and dance all night."],
      ["Mona", "وهتسمع زغاريط كتير! عقبالك يا سام.", "w hatisma3 zaghariiT kitiir! 3u2baalak ya Sam.", "And you'll hear lots of ululations! May you be next, Sam."],
      ["Sam", "هههه، يا رب! عقبال الكل.", "hahaha, ya rabb! 3u2baal il-kull.", "Haha, I hope so! And everyone else."]
    ], [["Who is getting married?", ["Mona's brother", "Mona", "Kariim", "Mona's sister"]], ["Where's the wedding?", ["In a hall by the Nile", "In a hotel", "At home", "In Alexandria"]], ["What does Mona wish Sam?", ["That he's next to marry", "A safe trip", "Good luck at work", "Happy birthday"]]]],
    lv: ["Wedding news", [
      ["Lina", "سام! خمن شو؟ خيي رح يتجوز الشهر الجاي!", "Sam! khamman shu? khayyi ra7 yitjawwaz ish-shahr ij-jaaye!", "Sam! Guess what? My brother's getting married next month!"],
      ["Sam", "ألف مبروك! كتير فرحتلكن. وين العرس؟", "alf mabruuk! ktiir fra7tilkon. ween il-3irs?", "Congratulations! I'm so happy for you all. Where's the wedding?"],
      ["Lina", "الله يبارك فيك. بصالة عالبحر، وإنت معزوم أكيد!", "alla ybaarik fiik. b-Saale 3al-ba7r, w inte ma3zuum akiid!", "Thank you. In a hall by the sea, and you're invited of course!"],
      ["Sam", "يا سلام! رح البس شيك وارقص طول الليل.", "ya salaam! ra7 ilbos shiik w ur2oS Tuul il-leel.", "Brilliant! I'll dress up and dance all night."],
      ["Lina", "ورح تسمع زلاغيط كتير! عقبالك يا سام.", "w ra7 tisma3 zalaghiiT ktiir! 3o2baalak ya Sam.", "And you'll hear lots of ululations! May you be next, Sam."],
      ["Sam", "هههه، يا رب! عقبال الكل.", "hahaha, ya rabb! 3o2baal il-kill.", "Haha, I hope so! And everyone else."]
    ], [["\"il-3irs\" means…", ["The wedding", "The bride", "The party", "The engagement"]], ["Where's the wedding?", ["In a hall by the sea", "In a hotel", "At home", "In Damascus"]], ["\"3o2baalak\" means…", ["May you be next", "Congratulations", "Good luck", "See you there"]]]]
  },
  pairs: [["wedding", "fara7", "3irs"], ["bride", "il-3aruusa", "il-3aruus"], ["engagement", "khuTuuba", "khuTbe"], ["She had a baby", "wildit", "khallfet"], ["Congrats on the baby", "mabruuk ma gaalak", "mabruuk ma ijaak"], ["condolences", "il-ba2iyya fi 7ayaatak", "il-3awaD b-salaamtak"], ["ululation", "zaghruuTa", "zalghuuTa"], ["baby boy", "walad", "Sabi"], ["I'm happy for you", "fir7itlak", "fra7tillak"]],
  sounds: ["fara7 vs 3irs: the single most important wedding word.", "Levantine Sabi = boy (also young man); Egyptian walad.", "Condolence phrases differ completely: il-ba2iyya fi 7ayaatak vs il-3awaD b-salaamtak."],
  sort: [["فرح", "fara7", "eg"], ["عرس", "3irs", "lv"], ["ولدت", "wildit", "eg"], ["خلفت", "khallfet", "lv"], ["البقية في حياتك", "il-ba2iyya fi 7ayaatak", "eg"], ["العوض بسلامتك", "il-3awaD b-salaamtak", "lv"], ["زغروطة", "zaghruuTa", "eg"], ["زلغوطة", "zalghuuTa", "lv"], ["مبروك ما جالك", "mabruuk ma gaalak", "eg"], ["مبروك ما إجاك", "mabruuk ma ijaak", "lv"]],
  sw: [["eg", "الفرح", "il-fara7", "The wedding", ["il-3irs", "العرس"]], ["eg", "البقية في حياتك", "il-ba2iyya fi 7ayaatak", "My condolences", ["il-3awaD b-salaamtak", "العوض بسلامتك"]], ["lv", "خلفت صبي", "khallfet Sabi", "She had a boy", ["wildit walad", "ولدت ولد"]], ["lv", "مبروك ما إجاك", "mabruuk ma ijaak", "Congrats on the baby", ["mabruuk ma gaalak", "مبروك ما جالك"]], ["eg", "فرحتلك أوي", "fir7itlak awi", "I'm so happy for you", ["ktiir fra7tillak", "كتير فرحتلك"]], ["lv", "الخطبة", "il-khuTbe", "The engagement", ["il-khuTuuba", "الخطوبه"]]],
  extra: ["Go through every occasion phrase with its reply until they're automatic.", "Describe the best wedding or party you've been to, in both dialects.", "Have your AI partner announce five pieces of news; respond to each one correctly."]
});

arDef(52, {
  title: "News in simple dialect",
  goal: "Pass on news and rumours in dialect: what happened, what people are saying, and whether it's true.",
  targets: ["Report: did you hear? they say that…", "Ask if something is true or just a rumour", "Talk about prices, weather and events in the news", "Give your reaction and opinion"],
  v: [
    ["did-hear", "Did you hear?", "سمعت؟", "simi3t?", "سمعت؟", "smi3et?", ""],
    ["they-say", "They say that…", "بيقولوا إن …", "bi2uulu inn …", "عم يقولوا إنو …", "3am y2uulu inno …", ""],
    ["is-true", "Is it true?", "الكلام ده صحيح؟", "il-kalaam da Sa7ii7?", "هالحكي صحيح؟", "hal-7aki Sa7ii7?", "Talk: Egyptian kalaam, Levantine 7aki."],
    ["rumour", "Rumour", "إشاعة", "ishaa3a", "إشاعة", "ishaa3a", ""],
    ["news", "The news", "الأخبار", "il-akhbaar", "الأخبار", "il-akhbaar", ""],
    ["government", "The government", "الحكومة", "il-7ukuuma", "الحكومة", "il-7ukuume", ""],
    ["accident", "Accident", "حادثة", "7adsa", "حادث", "7aades", ""],
    ["storm", "Storm", "عاصفة", "3aaSfa", "عاصفة", "3aaSfe", ""],
    ["elections", "Elections", "الانتخابات", "il-intikhabaat", "الانتخابات", "il-intikhabaat", ""],
    ["on-tv", "On TV", "في التلفزيون", "fit-tilivizyoon", "عالتلفزيون", "3at-talfizyoon", ""],
    ["people-upset", "People are fed up", "الناس متضايقة", "in-naas mitDay2a", "الناس معصبة", "in-naas m3aSSbe", ""],
    ["dont-follow", "I don't follow the news", "مش بتابع الأخبار", "mish bataabi3 il-akhbaar", "ما بتابع الأخبار", "ma bitaabe3 il-akhbaar", ""],
    ["nothing-new", "Nothing new", "مفيش جديد", "mafiish gidiid", "ما في شي جديد", "ma fi shi jdiid", ""],
    ["politics", "Politics", "السياسة", "is-siyaasa", "السياسة", "is-siyaase", "Tread carefully: many people prefer not to talk politics with strangers."],
    ["apparently", "Apparently", "على ما يبدو", "3ala ma yibdu", "على ما يبدو", "3ala ma yibdo", "Also Egyptian: ish-shakl kida; Levantine: ish-shakl heek."],
    ["what-happened-q", "What's happened?", "إيه اللي حصل؟", "eh illi 7aSal?", "شو اللي صار؟", "shu lli Saar?", ""]
  ],
  g: [
    ["Reporting: bi2uulu / 3am y2uulu", "\"They say\" uses the they-form with no subject: bi2uulu inn il-as3aar hatighla / 3am y2uulu inno il-as3aar ra7 tighla (they say prices will go up).",
      [["They say it'll rain tomorrow", "بيقولوا إن الدنيا هتمطر بكرة — bi2uulu inn id-dunya hatmaTTar bukra", "عم يقولوا إنو رح تشتي بكرا — 3am y2uulu inno ra7 tshatti bukra"]]],
    ["Talk: kalaam vs 7aki", "Egyptian il-kalaam da (this talk / what's being said), Levantine hal-7aki. Also: da kalaam faaDi / hayda 7aki faaDi = that's nonsense.",
      [["That's just talk", "ده كلام فاضي — da kalaam faaDi", "هيدا حكي فاضي — hayda 7aki faaDi"]]],
    ["Hedging", "Show doubt: ish-shakl kida / ish-shakl heek (it seems so), 3ala ma yibdu (apparently), mish mit2akkid / mish m2akkad (I'm not sure).",
      [["Apparently there was an accident", "الظاهر إنه كان فيه حادثة — iZ-Zaahir innu kaan fiih 7adsa", "الظاهر إنو كان في حادث — iZ-Zaaher inno kaan fi 7aades"]]]
  ],
  b: [
    ["Did you hear? They say prices are going up.", ["simi3t? bi2uulu inn il-as3aar hatighla", "سمعت بيقولوا ان الاسعار هتغلى"], ["smi3et? 3am y2uulu inno il-as3aar ra7 tighla", "سمعت عم يقولوا انو الاسعار رح تغلى"], ["did-hear", "they-say"]],
    ["Is it true or a rumour?", ["il-kalaam da Sa7ii7 walla ishaa3a", "الكلام ده صحيح ولا اشاعه"], ["hal-7aki Sa7ii7 willa ishaa3a", "هالحكي صحيح ولا اشاعه"], ["is-true", "rumour"]],
    ["There was an accident on the road.", ["kaan fiih 7adsa fiT-Tarii2", "كان فيه حادثه في الطريق"], ["kaan fi 7aades 3aT-Tarii2", "كان في حادث عالطريق"], ["accident", "there-was"]],
    ["I don't follow the news.", ["mish bataabi3 il-akhbaar", "مش بتابع الاخبار"], ["ma bitaabe3 il-akhbaar", "ما بتابع الاخبار"], ["dont-follow"]],
    ["What's happened?", ["eh illi 7aSal", "ايه اللي حصل"], ["shu lli Saar", "شو اللي صار"], ["what-happened-q"]],
    ["People are fed up with the prices.", ["in-naas mitDay2a mil-as3aar", "الناس متضايقه من الاسعار"], ["in-naas m3aSSbe min il-as3aar", "الناس معصبه من الاسعار"], ["people-upset"]]
  ],
  scen: "You and your friend swap the latest news over coffee: a storm, rising prices, a famous singer's scandal. Report what you heard, question whether it's true, react, and share your opinion (keep it light).",
  sp: {
    eg: [
      ["سمعت عن العاصفة؟", "simi3t 3an il-3aaSfa?", "Did you hear about the storm?", ["simi3t", "سمعت", "la2", "aywa", "لا", "ايوه", "bi2uulu", "بيقولوا"], "aywa simi3t, bi2uulu innaha hatiigi bukra."],
      ["بيقولوا إن الأسعار هتغلى تاني.", "bi2uulu inn il-as3aar hatighla taani.", "They say prices will go up again.", ["Sa7ii7", "صحيح", "ishaa3a", "اشاعه", "ya nahaar", "يا نهار", "in-naas", "الناس"], "ya nahaar abyaD! il-kalaam da Sa7ii7 walla ishaa3a?"],
      ["إنت بتتابع الأخبار؟", "inta bititaabi3 il-akhbaar?", "Do you follow the news?", ["bataabi3", "بتابع", "mish", "مش", "saa3aat", "ساعات"], "saa3aat bass, il-akhbaar bitza33alni."],
      ["إيه اللي حصل في الماتش امبارح؟", "eh illi 7aSal fil-matsh imbaari7?", "What happened in the match yesterday?", ["kisib", "كسب", "khisir", "خسر", "ta3aadul", "تعادل", "iZ-Zaahir", "الظاهر"], "iZ-Zaahir il-ahli kisib, bass mashuftuush."],
      ["الكلام ده صحيح؟", "il-kalaam da Sa7ii7?", "Is that true?", ["mish mit2akkid", "مش متأكد", "ishaa3a", "اشاعه", "kalaam faaDi", "كلام فاضي"], "mish mit2akkid, mumkin ishaa3a."]
    ],
    lv: [
      ["سمعت عن العاصفة؟", "smi3et 3an il-3aaSfe?", "Did you hear about the storm?", ["smi3et", "سمعت", "la2", "ee", "لا", "اي", "3am y2uulu", "عم يقولوا"], "ee smi3et, 3am y2uulu inna ra7 tiiji bukra."],
      ["عم يقولوا إنو الأسعار رح تغلى كمان.", "3am y2uulu inno il-as3aar ra7 tighla kamaan.", "They say prices will go up again.", ["Sa7ii7", "صحيح", "ishaa3a", "اشاعه", "ya weeli", "يا ويلي", "in-naas", "الناس"], "ya weeli! hal-7aki Sa7ii7 willa ishaa3a?"],
      ["بتتابع الأخبار؟", "btitaabe3 il-akhbaar?", "Do you follow the news?", ["bitaabe3", "بتابع", "ma", "ما", "marraat", "مرات"], "marraat bass, il-akhbaar bitza33elni."],
      ["شو اللي صار بالماتش مبارح؟", "shu lli Saar bil-maatsh mbaare7?", "What happened in the match yesterday?", ["ribi7", "ربح", "khisir", "خسر", "ta3aadol", "تعادل", "iZ-Zaaher", "الظاهر"], "iZ-Zaaher il-faysali ribi7, bass ma shifto."],
      ["هالحكي صحيح؟", "hal-7aki Sa7ii7?", "Is that true?", ["mish m2akkad", "مش متأكد", "ishaa3a", "اشاعه", "7aki faaDi", "حكي فاضي"], "mish m2akkad, mumkin ishaa3a."]
    ]
  },
  li: {
    eg: ["The big news", [
      ["Kariim", "سمعت؟ بيقولوا إن البنزين هيغلى الشهر الجاي.", "simi3t? bi2uulu inn il-banziin hayighla ish-shahr ig-gaay.", "Did you hear? They say petrol's going up next month."],
      ["Sam", "تاني؟ الكلام ده صحيح؟", "taani? il-kalaam da Sa7ii7?", "Again? Is that true?"],
      ["Kariim", "قالوها في التلفزيون امبارح. الناس متضايقة أوي.", "2aluuha fit-tilivizyoon imbaari7. in-naas mitDay2a awi.", "They said it on TV yesterday. People are really fed up."],
      ["Sam", "معاهم حق. كل حاجة غليت.", "ma3aahum 7a22. kull 7aaga ghilyit.", "They have a point. Everything's gone up."],
      ["Kariim", "وكمان فيه عاصفة جاية على إسكندرية، على ما يبدو.", "w kamaan fiih 3aaSfa gayya 3ala iskandariyya, 3ala ma yibdu.", "And there's a storm coming to Alexandria too, apparently."],
      ["Sam", "يا ساتر! أنا مش هتابع الأخبار تاني، بتقلقني!", "ya saatir! ana mish hataabi3 il-akhbaar taani, bit2alla2ni!", "Good grief! I'm not following the news any more, it worries me!"]
    ], [["What's going up?", ["Petrol", "Bread", "Rent", "Phone bills"]], ["Where did Kariim hear it?", ["On TV", "From a friend", "Online", "On the radio"]], ["What's coming to Alexandria?", ["A storm", "Elections", "A festival", "A heatwave"]]]],
    lv: ["The big news", [
      ["Raami", "سمعت؟ عم يقولوا إنو البنزين رح يغلى الشهر الجاي.", "smi3et? 3am y2uulu inno il-banziin ra7 yighla ish-shahr ij-jaaye.", "Did you hear? They say petrol's going up next month."],
      ["Sam", "كمان مرة؟ هالحكي صحيح؟", "kamaan marra? hal-7aki Sa7ii7?", "Again? Is that true?"],
      ["Raami", "قالوها عالتلفزيون مبارح. الناس كتير معصبة.", "2aluuha 3at-talfizyoon mbaare7. in-naas ktiir m3aSSbe.", "They said it on TV yesterday. People are really fed up."],
      ["Sam", "معهن حق. كل شي غلي.", "ma3on 7a22. kill shi ghili.", "They have a point. Everything's gone up."],
      ["Raami", "وكمان في عاصفة جاية على بيروت، على ما يبدو.", "w kamaan fi 3aaSfe jaaye 3ala beeruut, 3ala ma yibdo.", "And there's a storm coming to Beirut too, apparently."],
      ["Sam", "يا الله! أنا ما رح تابع الأخبار بعد اليوم، بتقلقني!", "ya alla! ana ma ra7 taabe3 il-akhbaar ba3d il-yoom, bit2all2ni!", "Good grief! I'm not following the news any more, it worries me!"]
    ], [["\"hal-7aki Sa7ii7?\" means…", ["Is that true?", "Is that new?", "Did you say that?", "Is that serious?"]], ["\"kill shi ghili\" means…", ["Everything's gone up", "Everything's cheap", "Everything's fine", "Everything's closed"]], ["Where's the storm heading?", ["Beirut", "Damascus", "Amman", "Cairo"]]]]
  },
  pairs: [["Did you hear?", "simi3t?", "smi3et?"], ["They say that", "bi2uulu inn", "3am y2uulu inno"], ["this talk / what's said", "il-kalaam da", "hal-7aki"], ["That's nonsense", "kalaam faaDi", "7aki faaDi"], ["accident", "7adsa", "7aades"], ["on TV", "fit-tilivizyoon", "3at-talfizyoon"], ["apparently", "iZ-Zaahir", "iZ-Zaaher"], ["What happened?", "eh illi 7aSal?", "shu lli Saar?"], ["They have a point", "ma3aahum 7a22", "ma3on 7a22"]],
  sounds: ["kalaam (Egypt) vs 7aki (Levant) for talk / what's being said.", "Egyptian 7aSal vs Levantine Saar for \"happened\" (Day 13).", "Levantine 3am y2uulu: the news is \"being said\" right now."],
  sort: [["الكلام ده", "il-kalaam da", "eg"], ["هالحكي", "hal-7aki", "lv"], ["بيقولوا", "bi2uulu", "eg"], ["عم يقولوا", "3am y2uulu", "lv"], ["حادثة", "7adsa", "eg"], ["حادث", "7aades", "lv"], ["إيه اللي حصل؟", "eh illi 7aSal?", "eg"], ["شو اللي صار؟", "shu lli Saar?", "lv"], ["كلام فاضي", "kalaam faaDi", "eg"], ["حكي فاضي", "7aki faaDi", "lv"]],
  sw: [["eg", "الكلام ده صحيح؟", "il-kalaam da Sa7ii7?", "Is that true?", ["hal-7aki Sa7ii7", "هالحكي صحيح"]], ["eg", "بيقولوا إن…", "bi2uulu inn…", "They say that…", ["3am y2uulu inno…", "عم يقولوا انو…"]], ["lv", "شو اللي صار؟", "shu lli Saar?", "What happened?", ["eh illi 7aSal", "ايه اللي حصل"]], ["lv", "حكي فاضي", "7aki faaDi", "Nonsense", ["kalaam faaDi", "كلام فاضي"]], ["eg", "في التلفزيون", "fit-tilivizyoon", "On TV", ["3at-talfizyoon", "عالتلفزيون"]], ["lv", "ما في شي جديد", "ma fi shi jdiid", "Nothing new", ["mafiish gidiid", "مفيش جديد"]]],
  extra: ["Read three headlines in English and retell each one in dialect: \"simi3t? bi2uulu inn…\".", "Listen to two minutes of an Egyptian or Lebanese news-chat show and note five phrases.", "Discuss a (non-political) news story with your AI partner."]
});

arDef(53, {
  title: "Shopping disputes and returns",
  goal: "Return or exchange things, argue about sizes, faults and discounts, and get what you're owed.",
  targets: ["Explain what's wrong: it doesn't fit, it arrived broken", "Ask for an exchange, a refund or a discount", "Deal with \"no returns\" and push back", "Use the right words: receipt, guarantee, sale"],
  v: [
    ["receipt", "Receipt", "الإيصال", "il-iiSaal", "الفاتورة", "il-faatuura", "Egyptians also say il-faatuura."],
    ["guarantee", "Guarantee / warranty", "ضمان", "Damaan", "كفالة", "kafaale", ""],
    ["doesnt-fit", "It doesn't fit me", "مش مقاسي", "mish ma2aasi", "مش قياسي", "mish 2yaasi", ""],
    ["bigger-size", "A bigger size", "مقاس أكبر", "ma2aas akbar", "قياس أكبر", "2yaas akbar", ""],
    ["arrived-broken", "It arrived broken", "وصل مكسور", "wiSil maksuur", "وصل مكسور", "wiSil maksuur", ""],
    ["no-returns", "We don't take returns", "مش بنرجع حاجة", "mish binraga3 7aaga", "ما منرجع شي", "ma mnraje3 shi", ""],
    ["discount", "Discount", "خصم", "khaSm", "حسم", "7asm", ""],
    ["sale", "The sales", "الأوكازيون", "il-okazyoon", "التنزيلات", "it-tanziilaat", ""],
    ["another-colour", "Another colour", "لون تاني", "loon taani", "لون تاني", "loon tene", ""],
    ["still-new", "It's still new", "لسه جديد", "lissa gidiid", "لسا جديد", "lissa jdiid", ""],
    ["didnt-use", "I didn't use it", "ما استعملتهوش", "masta3maltuush", "ما استعملتو", "ma sta3malto", ""],
    ["bad-quality", "The quality is bad", "الخامة وحشة", "il-khaama wi7sha", "النوعية مش منيحة", "in-naw3iyye mish mnii7a", ""],
    ["fake", "It's fake", "ده تقليد", "da ta2liid", "هيدا تقليد", "hayda ta2liid", ""],
    ["bought-it", "I bought it here yesterday", "اشتريته من هنا امبارح", "ishtareetu min hina imbaari7", "اشتريتو من هون مبارح", "shtareeto min hon mbaare7", ""],
    ["exchange-it", "Can I exchange it?", "ممكن أبدله؟", "mumkin abaddilu?", "فيني بدلو؟", "fiini baddlo?", ""],
    ["refund", "A refund", "أسترجع فلوسي", "astarga3 filuusi", "رجعلي مصرياتي", "rajji3li maSriyyaati", ""]
  ],
  g: [
    ["Telling the story of the problem", "Use past + description: ishtareetu imbaari7, w lamma fata7tu la2eetu maksuur / shtareeto mbaare7, w lamma fata7to la2eeto maksuur (I bought it yesterday and when I opened it I found it broken).",
      [["When I got home I found it was too small", "لما روحت لقيته صغير — lamma rawwa7t la2eetu Sughayyar", "لما رجعت عالبيت لقيتو زغير — lamma rja3et 3al-beet la2eeto zghiir"]]],
    ["\"It\" on the verb", "Egyptian -u (ishtareetu, abaddilu), feminine -ha. Levantine -o (shtareeto, baddlo), feminine -a. Negative Egyptian: masta3maltuush (ma…-u-sh).",
      [["I didn't wear it", "ما لبستهوش — malbistuush", "ما لبستو — ma lbisto"]]],
    ["Pushing back politely", "ana faahim, bass… / ana faahem, bass… (I understand, but…), then a reason: lissa fiih Damaan / lissa fi kafaale (it's still under guarantee).",
      [["I understand, but it's still under guarantee", "أنا فاهم، بس لسه عليه ضمان — ana faahim, bass lissa 3aleeh Damaan", "أنا فاهم، بس لسا عليه كفالة — ana faahem, bass lissa 3alee kafaale"]]]
  ],
  b: [
    ["It doesn't fit me, I want a bigger size.", ["mish ma2aasi, 3aayiz ma2aas akbar", "مش مقاسي عايز مقاس اكبر"], ["mish 2yaasi, baddi 2yaas akbar", "مش قياسي بدي قياس اكبر"], ["doesnt-fit", "bigger-size"]],
    ["It arrived broken.", ["wiSil maksuur", "وصل مكسور"], ["wiSil maksuur", "وصل مكسور"], ["arrived-broken"]],
    ["Can I exchange it? Here's the receipt.", ["mumkin abaddilu? itfaDDal il-iiSaal", "ممكن ابدله اتفضل الايصال"], ["fiini baddlo? tfaDDal il-faatuura", "فيني بدلو تفضل الفاتوره"], ["exchange-it", "receipt"]],
    ["Is there a discount in the sales?", ["fiih khaSm fil-okazyoon", "فيه خصم في الاوكازيون"], ["fi 7asm bit-tanziilaat", "في حسم بالتنزيلات"], ["discount", "sale"]],
    ["I didn't use it, it's still new.", ["masta3maltuush, lissa gidiid", "ما استعملتهوش لسه جديد"], ["ma sta3malto, lissa jdiid", "ما استعملتو لسا جديد"], ["didnt-use", "still-new"]],
    ["I bought it here yesterday.", ["ishtareetu min hina imbaari7", "اشتريته من هنا امبارح"], ["shtareeto min hon mbaare7", "اشتريتو من هون مبارح"], ["bought-it"]]
  ],
  scen: "You bought a jacket and a phone case that both have problems. Your AI partner is a shop assistant who keeps saying \"no returns\". Explain, show the receipt, argue politely, and walk out with an exchange, refund or discount.",
  sp: {
    eg: [
      ["أي خدمة؟", "ayy khidma?", "Can I help you?", ["ishtareet", "اشتريت", "mish ma2aasi", "مش مقاسي", "mumkin", "ممكن"], "ishtareet il-jakitta di imbaari7 w mish ma2aasi. mumkin abaddilha?"],
      ["معاك الإيصال؟", "ma3aak il-iiSaal?", "Have you got the receipt?", ["aywa", "ايوه", "itfaDDal", "اتفضل", "il-iiSaal", "الايصال"], "aywa, itfaDDal il-iiSaal."],
      ["معلش، إحنا مش بنرجع حاجة.", "ma3lesh, i7na mish binraga3 7aaga.", "Sorry, we don't do returns.", ["faahim", "فاهم", "bass", "بس", "abaddil", "ابدل", "Damaan", "ضمان"], "ana faahim, bass ana mish 3aayiz arga3ha, 3aayiz abaddilha bas."],
      ["وده ماله؟", "w da maalu?", "And what's wrong with this one?", ["wiSil", "وصل", "maksuur", "مكسور", "ta2liid", "تقليد"], "wiSil maksuur, w shaklu ta2liid kamaan."],
      ["طب ممكن أديك خصم عشرين في المية.", "Tab mumkin addiik khaSm 3ishriin fil-miyya.", "Well, I can give you 20% off.", ["maashi", "ماشي", "tamaam", "تمام", "khamsiin", "خمسين", "la2", "لا"], "khamsiin fil-miyya w ittafa2na!"]
    ],
    lv: [
      ["أهلا، كيف فيني ساعدك؟", "ahla, kiif fiini saa3dak?", "Hello, how can I help you?", ["shtareet", "اشتريت", "mish 2yaasi", "مش قياسي", "fiini", "فيني"], "shtareet haj-jakeet mbaare7 w mish 2yaasi. fiini baddlo?"],
      ["معك الفاتورة؟", "ma3ak il-faatuura?", "Have you got the receipt?", ["ee", "اي", "tfaDDal", "تفضل", "il-faatuura", "الفاتوره"], "ee, tfaDDal il-faatuura."],
      ["معليش، نحنا ما منرجع شي.", "ma3leesh, ni7na ma mnraje3 shi.", "Sorry, we don't do returns.", ["faahem", "فاهم", "bass", "بس", "baddel", "بدل", "kafaale", "كفاله"], "ana faahem, bass ana mish baddi rajj3o, baddi baddlo bass."],
      ["وهيدا شو بو؟", "w hayda shu bo?", "And what's wrong with this one?", ["wiSil", "وصل", "maksuur", "مكسور", "ta2liid", "تقليد"], "wiSil maksuur, w shaklo ta2liid kamaan."],
      ["طيب فيني اعطيك حسم عشرين بالمية.", "Tayyeb fiini a3Tiik 7asm 3ishriin bil-miyye.", "Well, I can give you 20% off.", ["maashi", "ماشي", "tamaam", "تمام", "khamsiin", "خمسين", "la2", "لا"], "khamsiin bil-miyye w ttafa2na!"]
    ]
  },
  li: {
    eg: ["The jacket", [
      ["Sam", "لو سمحت، اشتريت الجاكتة دي امبارح ومش مقاسي.", "law sama7t, ishtareet ig-jakitta di imbaari7 w mish ma2aasi.", "Excuse me, I bought this jacket yesterday and it doesn't fit me."],
      ["Assistant", "معلش يا فندم، إحنا مش بنرجع حاجة في الأوكازيون.", "ma3lesh ya fandim, i7na mish binraga3 7aaga fil-okazyoon.", "Sorry, sir, we don't take returns in the sale."],
      ["Sam", "أنا مش عايز فلوسي، عايز مقاس أكبر بس.", "ana mish 3aayiz filuusi, 3aayiz ma2aas akbar bass.", "I don't want my money back, I just want a bigger size."],
      ["Assistant", "آه، تبديل ماشي. معاك الإيصال؟", "aah, tabdiil maashi. ma3aak il-iiSaal?", "Ah, an exchange is fine. Have you got the receipt?"],
      ["Sam", "اتفضل. وما لبستهاش خالص، لسه جديدة.", "itfaDDal. w malbistahaash khaaliS, lissa gidiida.", "Here. And I haven't worn it at all, it's still new."],
      ["Assistant", "تمام. المقاس الأكبر لونه أزرق بس، ينفع؟", "tamaam. il-ma2aas il-akbar loonu azra2 bass, yinfa3?", "OK. The bigger size only comes in blue, is that OK?"]
    ], [["What's the problem with the jacket?", ["It doesn't fit", "It's broken", "It's fake", "Wrong colour"]], ["What does Sam actually want?", ["A bigger size", "A refund", "A discount", "Another jacket"]], ["What's the catch at the end?", ["The bigger size is only in blue", "There's no bigger size", "He has to pay more", "He needs a new receipt"]]]],
    lv: ["The jacket", [
      ["Sam", "لو سمحت، اشتريت هالجاكيت مبارح ومش قياسي.", "law sama7t, shtareet haj-jakeet mbaare7 w mish 2yaasi.", "Excuse me, I bought this jacket yesterday and it doesn't fit me."],
      ["Assistant", "معليش أستاذ، ما منرجع شي بالتنزيلات.", "ma3leesh asteez, ma mnraje3 shi bit-tanziilaat.", "Sorry, sir, we don't take returns in the sale."],
      ["Sam", "أنا مش بدي مصرياتي، بدي قياس أكبر بس.", "ana mish baddi maSriyyaati, baddi 2yaas akbar bass.", "I don't want my money back, I just want a bigger size."],
      ["Assistant", "آه، التبديل ماشي. معك الفاتورة؟", "aah, it-tabdiil maashi. ma3ak il-faatuura?", "Ah, an exchange is fine. Have you got the receipt?"],
      ["Sam", "تفضل. وما لبستو أبدا، لسا جديد.", "tfaDDal. w ma lbisto abadan, lissa jdiid.", "Here. And I haven't worn it at all, it's still new."],
      ["Assistant", "تمام. القياس الأكبر بس باللون الأزرق، بيمشي؟", "tamaam. il-2yaas il-akbar bass bil-loon il-azra2, byimshi?", "OK. The bigger size only comes in blue, does that work?"]
    ], [["\"mish 2yaasi\" means…", ["It doesn't fit me", "It isn't mine", "It isn't new", "It's too expensive"]], ["\"it-tanziilaat\" means…", ["The sales", "The returns", "The changing rooms", "The receipts"]], ["\"byimshi?\" here means…", ["Does that work?", "Does it walk?", "Shall we go?", "Is it moving?"]]]]
  },
  pairs: [["receipt", "il-iiSaal", "il-faatuura"], ["guarantee", "Damaan", "kafaale"], ["size", "ma2aas", "2yaas"], ["discount", "khaSm", "7asm"], ["the sales", "il-okazyoon", "it-tanziilaat"], ["Can I exchange it?", "mumkin abaddilu?", "fiini baddlo?"], ["Does that work?", "yinfa3?", "byimshi?"], ["We don't take returns", "mish binraga3 7aaga", "ma mnraje3 shi"]],
  sounds: ["Shopping words are full of pairs: ma2aas / 2yaas, khaSm / 7asm, Damaan / kafaale.", "yinfa3? (Egypt) vs byimshi? (Levant) for \"is that OK / does it work?\"", "\"it\" object: Egyptian -u, Levantine -o."],
  sort: [["مقاسي", "ma2aasi", "eg"], ["قياسي", "2yaasi", "lv"], ["خصم", "khaSm", "eg"], ["حسم", "7asm", "lv"], ["الأوكازيون", "il-okazyoon", "eg"], ["التنزيلات", "it-tanziilaat", "lv"], ["ضمان", "Damaan", "eg"], ["كفالة", "kafaale", "lv"], ["ينفع؟", "yinfa3?", "eg"], ["بيمشي؟", "byimshi?", "lv"]],
  sw: [["eg", "مش مقاسي", "mish ma2aasi", "It doesn't fit me", ["mish 2yaasi", "مش قياسي"]], ["eg", "فيه خصم؟", "fiih khaSm?", "Is there a discount?", ["fi 7asm", "في حسم"]], ["lv", "فيني بدلو؟", "fiini baddlo?", "Can I exchange it?", ["mumkin abaddilu", "ممكن ابدله"]], ["lv", "الفاتورة", "il-faatuura", "The receipt", ["il-iiSaal", "الايصال", "il-faatuura"]], ["eg", "ينفع؟", "yinfa3?", "Is that OK?", ["byimshi", "بيمشي"]], ["lv", "عليه كفالة", "3alee kafaale", "It's under guarantee", ["3aleeh Damaan", "عليه ضمان"]]],
  extra: ["Role-play returning three different items with your AI partner. Get a result every time.", "Describe something you bought that went wrong, start to finish, in both dialects.", "Learn the shopping pairs as flashcards: ma2aas / 2yaas, khaSm / 7asm, Damaan / kafaale."]
});

arDef(54, {
  title: "Neighbours and the street",
  goal: "Handle life in a building and on your street: neighbours, the doorman, power and water cuts, parking and the corner shop.",
  targets: ["Name the building: block, floor, lift, stairs, doorman", "Report a cut: no water, no electricity", "Ask a neighbour for a favour", "Talk about parking and the corner shop"],
  v: [
    ["neighbour", "My neighbour", "جاري", "gaari", "جاري", "jaari", "Egyptian g, Levantine j."],
    ["building", "The building (block of flats)", "العمارة", "il-3imaara", "البناية", "il-binaaye", ""],
    ["doorman", "The doorman / caretaker", "البواب", "il-bawwaab", "الناطور", "in-naaTuur", "A very important person in both places!"],
    ["lift", "The lift", "الأسانسير", "il-asansiir", "المصعد", "il-maS3ad", ""],
    ["stairs", "The stairs", "السلم", "is-sillim", "الدرج", "id-daraj", ""],
    ["water-cut", "The water's off", "المية قاطعة", "il-mayya 2aT3a", "المي مقطوعة", "il-mayy ma2Tuu3a", ""],
    ["power-cut", "The power's off", "النور قاطع", "in-nuur 2aaTi3", "الكهربا مقطوعة", "il-kahraba ma2Tuu3a", "Egyptians say \"the light\" for electricity."],
    ["parked", "I parked the car", "ركنت العربية", "rakant il-3arabiyya", "صفيت السيارة", "Saffeet is-sayyaara", ""],
    ["no-parking", "There's nowhere to park", "مفيش مكان أركن", "mafiish makaan arkin", "ما في محل صف", "ma fi ma7all Siff", ""],
    ["corner-shop", "The corner shop", "البقال", "il-ba22aal", "الدكانة", "id-dikkaane", ""],
    ["rubbish", "The rubbish", "الزبالة", "iz-zibaala", "الزبالة", "iz-zbaale", ""],
    ["borrow-sugar", "Can I borrow some sugar?", "ممكن شوية سكر؟", "mumkin shwayyit sukkar?", "فيني آخد شوي سكر؟", "fiini aakhod shway sikkar?", ""],
    ["new-here", "We've just moved in", "لسه ساكنين جديد", "lissa saknin gidiid", "لسا ساكنين جديد", "lissa saakniin jdiid", ""],
    ["upstairs", "Upstairs / the people above", "اللي فوق", "illi foo2", "يلي فوق", "yalli foo2", ""],
    ["knock", "Someone's knocking", "حد بيخبط", "7add biykhabbaT", "حدا عم يدق", "7ada 3am yidi22", "Someone: Egyptian 7add, Levantine 7ada."],
    ["keys", "Keys", "المفاتيح", "il-mafatii7", "المفاتيح", "il-mfatii7", ""]
  ],
  g: [
    ["Someone, no one: 7add / 7ada", "Egyptian 7add (someone), ma7addish (no one). Levantine 7ada, ma 7ada / 7ada ma… Same idea, different shape.",
      [["No one answered", "محدش رد — ma7addish radd", "ما حدا رد — ma 7ada radd"]]],
    ["Cut off: 2aaTi3 / ma2Tuu3", "Egyptian uses an -ing form: in-nuur 2aaTi3, il-mayya 2aT3a. Levantine uses the passive participle: il-kahraba ma2Tuu3a, il-mayy ma2Tuu3a.",
      [["The internet's been off since this morning", "النت قاطع من الصبح — in-net 2aaTi3 min iS-Sub7", "النت مقطوع من الصبح — in-net ma2Tuu3 min iS-Sub7"]]],
    ["Being a good neighbour", "Small talk on the stairs: SabaaH il-kheer ya gaari / ya jaari, izzayyak? / kiifak? Offer help: law i7tagt 7aaga, ana foo2 / iza baddak shi, ana foo2.",
      [["If you need anything, I'm upstairs", "لو احتجت حاجة، أنا فوق — law i7tagt 7aaga, ana foo2", "إذا بدك شي، أنا فوق — iza baddak shi, ana foo2"]]]
  ],
  b: [
    ["The power's off and the lift isn't working.", ["in-nuur 2aaTi3 w il-asansiir mish shaghghaal", "النور قاطع والاسانسير مش شغال"], ["il-kahraba ma2Tuu3a w il-maS3ad m3aTTal", "الكهربا مقطوعه والمصعد معطل"], ["power-cut", "lift", "broken"]],
    ["I'll take the stairs.", ["haTla3 is-sillim", "هطلع السلم", "hakhud is-sillim"], ["ra7 iTla3 3ad-daraj", "رح اطلع عالدرج"], ["stairs"]],
    ["Can I borrow some sugar?", ["mumkin shwayyit sukkar", "ممكن شويه سكر"], ["fiini aakhod shway sikkar", "فيني اخد شوي سكر"], ["borrow-sugar"]],
    ["There's nowhere to park.", ["mafiish makaan arkin", "مفيش مكان اركن"], ["ma fi ma7all Siff", "ما في محل صف"], ["no-parking"]],
    ["Someone's knocking on the door.", ["7add biykhabbaT 3al-baab", "حد بيخبط على الباب"], ["7ada 3am yidi22 3al-baab", "حدا عم يدق عالباب"], ["knock"]],
    ["Ask the doorman.", ["is2al il-bawwaab", "اسال البواب"], ["is2al in-naaTuur", "اسال الناطور"], ["doorman"]]
  ],
  scen: "You've just moved into a new building. Meet your neighbour on the stairs, ask about the doorman, the water and power cuts, parking and where the corner shop is. Then knock on their door to borrow something.",
  sp: {
    eg: [
      ["أهلا، إنت الساكن الجديد؟", "ahlan, inta is-saakin ig-gidiid?", "Hi, are you the new tenant?", ["aywa", "ايوه", "lissa", "لسه", "saakin", "ساكن", "ana Sam", "انا سام"], "aywa, ana Sam, lissa saakin gidiid fid-door it-taalit."],
      ["المية بتقطع كتير هنا، خلي بالك.", "il-mayya bit2aTTa3 kitiir hina, khalli baalak.", "The water goes off a lot here, watch out.", ["bi-gad", "بجد", "imta", "امتى", "leeh", "ليه", "il-bawwaab", "البواب"], "bi-gad? Tab a3mil eh lamma ti2Ta3?"],
      ["بتركن عربيتك فين؟", "bitirkin 3arabiitak feen?", "Where do you park your car?", ["barkin", "بركن", "mafiish", "مفيش", "fish-shaari3", "في الشارع"], "barkin fish-shaari3, bass saa3aat mafiish makaan."],
      ["فيه بقال قريب؟", "fiih ba22aal 2urayyib?", "Is there a corner shop nearby?", ["aywa", "ايوه", "fiih", "فيه", "il-ba22aal", "البقال", "2uSaad", "قصاد", "gamb", "جنب"], "aywa, fiih ba22aal 2uSaad il-3imaara."],
      ["مين بيخبط؟", "miin biykhabbaT?", "Who's knocking?", ["ana", "انا", "gaarak", "جارك", "mumkin", "ممكن"], "ana gaarak Sam. mumkin shwayyit sukkar?"]
    ],
    lv: [
      ["أهلين، إنت الساكن الجديد؟", "ahlein, inte is-saaken ij-jdiid?", "Hi, are you the new tenant?", ["ee", "اي", "lissa", "لسا", "saaken", "ساكن", "ana Sam", "انا سام"], "ee, ana Sam, lissa saaken jdiid biT-Taabe2 it-taalet."],
      ["المي بتنقطع كتير هون، دير بالك.", "il-mayy btin2iTi3 ktiir hon, diir baalak.", "The water goes off a lot here, watch out.", ["3an jad", "عن جد", "aymta", "ايمتى", "leesh", "ليش", "in-naaTuur", "الناطور"], "3an jad? Tayyeb shu ba3mel lamma tin2iTi3?"],
      ["وين بتصف سيارتك؟", "ween bitSiff sayyaartak?", "Where do you park your car?", ["bSiff", "بصف", "ma fi", "ما في", "bish-shaare3", "بالشارع"], "bSiff bish-shaare3, bass marraat ma fi ma7all."],
      ["في دكانة قريبة؟", "fi dikkaane 2riibe?", "Is there a corner shop nearby?", ["ee", "اي", "fi", "في", "id-dikkaane", "الدكانه", "2baal", "قبال", "7add", "حد"], "ee, fi dikkaane 2baal il-binaaye."],
      ["مين عم يدق؟", "miin 3am yidi22?", "Who's knocking?", ["ana", "انا", "jaarak", "جارك", "fiini", "فيني"], "ana jaarak Sam. fiini aakhod shway sikkar?"]
    ]
  },
  li: {
    eg: ["Meeting the neighbour", [
      ["Neighbour", "صباح الخير! إنت الساكن الجديد في التالت؟", "SabaaH il-kheer! inta is-saakin ig-gidiid fit-taalit?", "Good morning! Are you the new tenant on the third floor?"],
      ["Sam", "أيوه، أنا سام. الأسانسير مش شغال؟", "aywa, ana Sam. il-asansiir mish shaghghaal?", "Yes, I'm Sam. Is the lift not working?"],
      ["Neighbour", "النور قاطع من الصبح. اطلع السلم، معلش.", "in-nuur 2aaTi3 min iS-Sub7. iTla3 is-sillim, ma3lesh.", "The power's been off since this morning. Take the stairs, sorry."],
      ["Sam", "ولا يهمك. والبواب فين؟ عايز أسأله عن الركنة.", "wala yhimmak. wil-bawwaab feen? 3aayiz as2alu 3an ir-rakna.", "No worries. And where's the doorman? I want to ask him about parking."],
      ["Neighbour", "عم محمد بيبقى قدام العمارة. ولو احتجت حاجة، أنا ساكن فوقك.", "3amm Ma7muud biyib2a 2uddaam il-3imaara. w law i7tagt 7aaga, ana saakin foo2ak.", "Uncle Mahmoud is usually in front of the building. And if you need anything, I live above you."],
      ["Sam", "شكرا يا جاري، ده كرم منك.", "shukran ya gaari, da karam minnak.", "Thanks, neighbour, that's kind of you."]
    ], [["Why isn't the lift working?", ["The power's off", "It's broken", "It's being cleaned", "No reason given"]], ["What does Sam want to ask the doorman?", ["About parking", "About the rent", "About the water", "About the keys"]], ["Where does the neighbour live?", ["Above Sam", "Below Sam", "Next door", "Across the street"]]]],
    lv: ["Meeting the neighbour", [
      ["Neighbour", "صباح الخير! إنت الساكن الجديد بالتالت؟", "SabaaH il-kheer! inte is-saaken ij-jdiid bit-taalet?", "Good morning! Are you the new tenant on the third floor?"],
      ["Sam", "إي، أنا سام. المصعد معطل؟", "ee, ana Sam. il-maS3ad m3aTTal?", "Yes, I'm Sam. Is the lift broken?"],
      ["Neighbour", "الكهربا مقطوعة من الصبح. اطلع عالدرج، معليش.", "il-kahraba ma2Tuu3a min iS-Sub7. iTla3 3ad-daraj, ma3leesh.", "The power's been off since this morning. Take the stairs, sorry."],
      ["Sam", "ولا يهمك. ووين الناطور؟ بدي اسألو عن الصفة.", "wala yhimmak. w ween in-naaTuur? baddi is2alo 3an iS-Saffe.", "No worries. And where's the caretaker? I want to ask him about parking."],
      ["Neighbour", "أبو محمد دايما قدام البناية. وإذا بدك شي، أنا ساكن فوقك.", "abu Mu7ammad dayman 2iddaam il-binaaye. w iza baddak shi, ana saaken foo2ak.", "Abu Mohammad is always in front of the building. And if you need anything, I live above you."],
      ["Sam", "شكرا يا جاري، كتير لطيف منك.", "shukran ya jaari, ktiir laTiif minnak.", "Thanks, neighbour, that's very kind of you."]
    ], [["\"il-kahraba ma2Tuu3a\" means…", ["The power's off", "The water's off", "The lift's broken", "The bill's due"]], ["\"in-naaTuur\" is…", ["The caretaker", "The neighbour", "The landlord", "The plumber"]], ["\"iza baddak shi\" means…", ["If you need anything", "If you want to come", "If it breaks", "If you see him"]]]]
  },
  pairs: [["building", "il-3imaara", "il-binaaye"], ["doorman", "il-bawwaab", "in-naaTuur"], ["lift", "il-asansiir", "il-maS3ad"], ["stairs", "is-sillim", "id-daraj"], ["The power's off", "in-nuur 2aaTi3", "il-kahraba ma2Tuu3a"], ["I parked", "rakant", "Saffeet"], ["corner shop", "il-ba22aal", "id-dikkaane"], ["someone", "7add", "7ada"], ["no one", "ma7addish", "ma 7ada"]],
  sounds: ["Building vocabulary is almost entirely different: learn it as pairs.", "Egyptians call the electricity in-nuur (the light).", "7add vs 7ada: one letter, but a clear marker."],
  sort: [["العمارة", "il-3imaara", "eg"], ["البناية", "il-binaaye", "lv"], ["البواب", "il-bawwaab", "eg"], ["الناطور", "in-naaTuur", "lv"], ["الأسانسير", "il-asansiir", "eg"], ["المصعد", "il-maS3ad", "lv"], ["ركنت", "rakant", "eg"], ["صفيت", "Saffeet", "lv"], ["محدش", "ma7addish", "eg"], ["ما حدا", "ma 7ada", "lv"]],
  sw: [["eg", "النور قاطع", "in-nuur 2aaTi3", "The power's off", ["il-kahraba ma2Tuu3a", "الكهربا مقطوعه"]], ["eg", "ركنت العربية", "rakant il-3arabiyya", "I parked the car", ["Saffeet is-sayyaara", "صفيت السياره"]], ["lv", "الناطور", "in-naaTuur", "The caretaker", ["il-bawwaab", "البواب"]], ["lv", "ما حدا رد", "ma 7ada radd", "No one answered", ["ma7addish radd", "محدش رد"]], ["eg", "الأسانسير", "il-asansiir", "The lift", ["il-maS3ad", "المصعد"]], ["lv", "الدرج", "id-daraj", "The stairs", ["is-sillim", "السلم"]]],
  extra: ["Describe your own building or street with today's words, in both dialects.", "Role-play a power cut with your AI partner as the neighbour.", "Learn the building pairs as a set: 3imaara / binaaye, bawwaab / naaTuur, asansiir / maS3ad, sillim / daraj."]
});

arDef(55, {
  title: "Slang pack 2: Masri vs Shami street talk",
  goal: "Sound like you belong on the street in Cairo and in Beirut or Damascus, with the slang locals use every day.",
  targets: ["Use 10 Egyptian street words", "Use 10 Levantine street words", "Know which slang is friendly and which is rude", "Switch slang sets instantly by dialect"],
  v: [
    ["cool-ok", "Cool / OK / sorted", "أشطة", "ashTa", "زابط", "zaabeT", "Egyptian ashTa = cool, fine. Levantine zaabeT = it works, fine."],
    ["forget-it", "Forget it / drop it", "فكك", "fukkak", "خليها", "khalliiha", "Egyptian fukkak minnu = forget him."],
    ["whats-story", "What's going on? / What's the story?", "إيه الحكاية؟", "eh il-7ikaaya?", "شو القصة؟", "shu l-2iSSa?", ""],
    ["beg-you", "Please, I'm begging you", "أبوس إيدك", "abuus iidak", "دخيلك", "dakhiilak", "Egyptian: \"I'll kiss your hand\". Levantine dakhiilak: \"I'm under your protection\"."],
    ["aw-sweet", "Aw, you're so sweet", "يا عسل", "ya 3asal", "تقبرني", "to2burni", "Levantine to2burni (\"may you bury me\") = I love you so much. Very Levantine!"],
    ["bro", "Bro", "يا صاحبي", "ya Sa7bi", "خيو", "khayyo", ""],
    ["man-excl", "Man! / Come on, man!", "يا راجل!", "ya raagil!", "ولك!", "walak!", "Levantine walak / wlek: an emotional \"hey!\". Careful with tone."],
    ["right-exactly", "Exactly right", "مظبوط", "maZbuuT", "مزبوط", "mazbuuT", ""],
    ["normal", "It's normal / no big deal", "عادي", "3aadi", "عادي", "3aadi", "The most useful shrug word in Arabic."],
    ["over", "Over the top / too much", "أوفر", "oovar", "أوفر", "oovar", "From English \"over\"."],
    ["scandal", "How embarrassing!", "يا فضيحتي!", "ya faDi7ti!", "يا عيب الشوم!", "ya 3eeb ish-shoom!", ""],
    ["no-mood", "I can't be bothered", "مليش مزاج", "maliish mazaag", "ما إلي خلق", "ma ili khil2", ""],
    ["great-guy", "What a legend!", "يا جامد!", "ya gaamid!", "يا بطل!", "ya baTal!", "Both use ya baTal too."],
    ["sorted", "Done deal", "خلصانة", "khalSaana", "خلصت", "khilSet", ""],
    ["no-chance", "No chance", "ولا في الأحلام", "wala fil-a7laam", "ولا بالحلم", "wala bil-7elm", ""],
    ["whatever-said", "Whatever you say", "اللي تشوفه", "illi tshuufu", "متل ما بدك", "mitl ma baddak", ""]
  ],
  g: [
    ["Two slang sets, zero overlap", "Street slang is where people judge your dialect fastest. ashTa, fukkak, ya raagil = Cairo. zaabeT, dakhiilak, to2burni, walak = Levant. Never mix them in one sentence.",
      [["Cool, forget it, mate", "أشطة، فكك يا صاحبي — ashTa, fukkak ya Sa7bi", "زابط، خليها خيو — zaabeT, khalliiha khayyo"]]],
    ["Affection that sounds violent", "Levantine to2burni / yi2burni (may you / he bury me) means \"I love you so much I'd want to die before you\". It's sweet, not morbid. Egyptians say ya 3asal, ya 7abiibi, ya ro7i.",
      [["Your daughter is so cute!", "بنتك عسل! — bintak 3asal!", "بنتك بتقبر! — bintak bto2bor!"]]],
    ["Rude vs friendly", "walak and ya raagil can be warm or aggressive depending on tone. Start with the safe ones: 3aadi, ashTa / zaabeT, ya baTal. Learn the rest by listening first.",
      [["Relax, it's no big deal", "روق، عادي — rawwa2, 3aadi", "روق، عادي — rawwe2, 3aadi"]]]
  ],
  b: [
    ["Cool, forget it.", ["ashTa, fukkak", "اشطه فكك"], ["zaabeT, khalliiha", "زابط خليها"], ["cool-ok", "forget-it"]],
    ["What's going on, bro?", ["eh il-7ikaaya ya Sa7bi", "ايه الحكايه يا صاحبي"], ["shu l-2iSSa khayyo", "شو القصه خيو"], ["whats-story", "bro"]],
    ["Please, I'm begging you!", ["abuus iidak", "ابوس ايدك"], ["dakhiilak", "دخيلك"], ["beg-you"]],
    ["How embarrassing!", ["ya faDi7ti", "يا فضيحتي"], ["ya 3eeb ish-shoom", "يا عيب الشوم"], ["scandal"]],
    ["I can't be bothered today.", ["maliish mazaag innahaarda", "مليش مزاج النهارده"], ["ma ili khil2 il-yoom", "ما الي خلق اليوم"], ["no-mood"]],
    ["Man! That's over the top!", ["ya raagil! da oovar", "يا راجل ده اوفر"], ["walak! hayda oovar", "ولك هيدا اوفر"], ["man-excl", "over"]]
  ],
  scen: "Hang out with your AI partner like a local friend: chat, gossip, complain, beg them for a favour and react to everything. Use only street slang from one dialect, then switch and do it again in the other.",
  sp: {
    eg: [
      ["إيه الحكاية؟ مالك؟", "eh il-7ikaaya? maalak?", "What's going on? What's up with you?", ["maliish mazaag", "مليش مزاج", "3aadi", "عادي", "mafiish", "مفيش"], "mafiish 7aaga, maliish mazaag bass."],
      ["تيجي نخرج بالليل؟", "tiigi nukhrug bil-leel?", "Fancy going out tonight?", ["ashTa", "اشطه", "maliish", "مليش", "yalla", "يلا"], "ashTa, yalla!"],
      ["ممكن تسلفني عربيتك؟", "mumkin tisallifni 3arabiitak?", "Can you lend me your car?", ["wala fil-a7laam", "ولا في الاحلام", "fukkak", "فكك", "ya raagil", "يا راجل"], "ya raagil! wala fil-a7laam!"],
      ["أبوس إيدك! مرة واحدة بس!", "abuus iidak! marra wa7da bass!", "I'm begging you! Just once!", ["ashTa", "اشطه", "illi tshuufu", "اللي تشوفه", "maashi", "ماشي"], "maashi, illi tshuufu. bass khalli baalak 3aleeha!"],
      ["أنا وقعت قدام كل الناس امبارح!", "ana wi2i3t 2uddaam kull in-naas imbaari7!", "I fell over in front of everyone yesterday!", ["ya faDi7ti", "يا فضيحتي", "3aadi", "عادي", "hahaha", "ههه"], "ya faDi7ti! hahaha, 3aadi, 7aSal kheer."]
    ],
    lv: [
      ["شو القصة؟ شو بك؟", "shu l-2iSSa? shu bak?", "What's going on? What's up with you?", ["ma ili khil2", "ما الي خلق", "3aadi", "عادي", "wala shi", "ولا شي"], "wala shi, ma ili khil2 bass."],
      ["بتجي نطلع بالليل؟", "btiiji niTla3 bil-leel?", "Fancy going out tonight?", ["zaabeT", "زابط", "ma ili", "ما الي", "yalla", "يلا"], "zaabeT, yalla!"],
      ["فيك تدينّي سيارتك؟", "fiik tdayyenni sayyaartak?", "Can you lend me your car?", ["wala bil-7elm", "ولا بالحلم", "khalliiha", "خليها", "walak", "ولك"], "walak! wala bil-7elm!"],
      ["دخيلك! مرة وحدة بس!", "dakhiilak! marra wa7de bass!", "I'm begging you! Just once!", ["zaabeT", "زابط", "mitl ma baddak", "متل ما بدك", "maashi", "ماشي"], "maashi, mitl ma baddak. bass diir baalak 3alayha!"],
      ["أنا وقعت قدام كل الناس مبارح!", "ana w2i3et 2iddaam kill in-naas mbaare7!", "I fell over in front of everyone yesterday!", ["ya 3eeb ish-shoom", "يا عيب الشوم", "3aadi", "عادي", "hahaha", "ههه"], "ya 3eeb ish-shoom! hahaha, 3aadi, ma Saar shi."]
    ]
  },
  li: {
    eg: ["Cairo street talk", [
      ["Kariim", "يا صاحبي! إيه الحكاية؟ مختفي ليه؟", "ya Sa7bi! eh il-7ikaaya? mikhtifi leeh?", "Bro! What's the story? Why have you disappeared?"],
      ["Sam", "مليش مزاج أخرج الأسبوع ده، الشغل كتير.", "maliish mazaag akhrug il-usbuu3 da, ish-shughl kitiir.", "I couldn't be bothered to go out this week, loads of work."],
      ["Kariim", "فكك من الشغل! أبوس إيدك تعالى الحفلة بكرة.", "fukkak mish-shughl! abuus iidak ta3aala il-7afla bukra.", "Forget work! I'm begging you, come to the party tomorrow."],
      ["Sam", "ماشي، اللي تشوفه. هلبس إيه؟", "maashi, illi tshuufu. halbis eh?", "OK, whatever you say. What shall I wear?"],
      ["Kariim", "عادي، أي حاجة. بس مش البدلة دي، أوفر أوي!", "3aadi, ayy 7aaga. bass mish il-badla di, oovar awi!", "Whatever, anything. But not that suit, it's way over the top!"],
      ["Sam", "أشطة يا جامد، خلصانة.", "ashTa ya gaamid, khalSaana.", "Cool, legend, done deal."]
    ], [["Why hasn't Sam gone out?", ["He couldn't be bothered, lots of work", "He was ill", "He was travelling", "He had no money"]], ["What does Kariim beg Sam to do?", ["Come to the party tomorrow", "Lend him money", "Help at work", "Wear a suit"]], ["What does Kariim say about the suit?", ["It's over the top", "It's perfect", "It's too small", "It's old"]]]],
    lv: ["Beirut street talk", [
      ["Raami", "خيو! شو القصة؟ ليش مختفي؟", "khayyo! shu l-2iSSa? leesh mikhtifi?", "Bro! What's the story? Why have you disappeared?"],
      ["Sam", "ما إلي خلق اطلع هالجمعة، الشغل كتير.", "ma ili khil2 iTla3 hal-jim3a, ish-shighl ktiir.", "I couldn't be bothered to go out this week, loads of work."],
      ["Raami", "خليها للشغل! دخيلك تعا عالحفلة بكرا.", "khalliiha lish-shighl! dakhiilak ta3a 3al-7afle bukra.", "Forget work! I'm begging you, come to the party tomorrow."],
      ["Sam", "ماشي، متل ما بدك. شو البس؟", "maashi, mitl ma baddak. shu ilbos?", "OK, whatever you say. What shall I wear?"],
      ["Raami", "عادي، أي شي. بس مش هالبدلة، أوفر كتير!", "3aadi, ayya shi. bass mish hal-badle, oovar ktiir!", "Whatever, anything. But not that suit, it's way over the top!"],
      ["Sam", "زابط يا بطل، خلصت.", "zaabeT ya baTal, khilSet.", "Cool, legend, done deal."]
    ], [["\"ma ili khil2\" means…", ["I can't be bothered", "I have no time", "I'm not well", "I have no money"]], ["\"dakhiilak\" means…", ["I'm begging you", "Come inside", "Thank you", "Excuse me"]], ["\"zaabeT\" means…", ["Cool / sorted", "Correct", "Strict", "Angry"]]]]
  },
  pairs: [["cool / OK", "ashTa", "zaabeT"], ["Forget it", "fukkak", "khalliiha"], ["What's going on?", "eh il-7ikaaya?", "shu l-2iSSa?"], ["I'm begging you", "abuus iidak", "dakhiilak"], ["Aw, so sweet", "ya 3asal", "to2burni"], ["bro", "ya Sa7bi", "khayyo"], ["Man!", "ya raagil!", "walak!"], ["How embarrassing!", "ya faDi7ti!", "ya 3eeb ish-shoom!"], ["I can't be bothered", "maliish mazaag", "ma ili khil2"]],
  sounds: ["Egyptian mazaag (mood) vs Levantine khil2 (patience / mood).", "Levantine to2burni is the most iconic Levantine endearment.", "Notice Levantine il-2iSSa (the story) vs Egyptian il-7ikaaya (Day 29)."],
  sort: [["أشطة", "ashTa", "eg"], ["زابط", "zaabeT", "lv"], ["فكك", "fukkak", "eg"], ["دخيلك", "dakhiilak", "lv"], ["تقبرني", "to2burni", "lv"], ["يا عسل", "ya 3asal", "eg"], ["خيو", "khayyo", "lv"], ["يا صاحبي", "ya Sa7bi", "eg"], ["مليش مزاج", "maliish mazaag", "eg"], ["ما إلي خلق", "ma ili khil2", "lv"]],
  sw: [["eg", "أشطة", "ashTa", "Cool", ["zaabeT", "زابط"]], ["eg", "إيه الحكاية؟", "eh il-7ikaaya?", "What's going on?", ["shu l-2iSSa", "شو القصه"]], ["lv", "دخيلك", "dakhiilak", "I'm begging you", ["abuus iidak", "ابوس ايدك"]], ["lv", "ما إلي خلق", "ma ili khil2", "I can't be bothered", ["maliish mazaag", "مليش مزاج"]], ["eg", "يا فضيحتي!", "ya faDi7ti!", "How embarrassing!", ["ya 3eeb ish-shoom", "يا عيب الشوم"]], ["lv", "خيو", "khayyo", "Bro", ["ya Sa7bi", "يا صاحبي"]]],
  extra: ["Spend one hour \"being Egyptian\" (only Egyptian slang in your head), then one hour \"being Levantine\".", "Ask your AI partner for five more slang words in each dialect and when to use them.", "Tomorrow is the Week 8 exam. Review Days 50–55."]
});

arDef(57, {
  title: "Explaining a process step by step",
  goal: "Explain how to do something clearly: a recipe, a form, an app, directions, in order and with warnings.",
  targets: ["Give instructions with commands to a man and a woman", "Order steps: first, then, after that, finally", "Add warnings: be careful, don't…", "Check understanding: got it? / clear?"],
  v: [
    ["step-one", "The first step", "أول خطوة", "awwil khaTwa", "أول خطوة", "awwal khaTwa", ""],
    ["put", "Put", "حط", "7uTT", "حط", "7uTT", "To a woman: 7uTTi."],
    ["mix", "Mix", "اخلط", "ukhluT", "خلط", "khalleT", ""],
    ["cut", "Cut / chop", "قطع", "2aTTa3", "قطع", "2aTTe3", ""],
    ["pour", "Pour", "صب", "Subb", "كب", "kubb", ""],
    ["leave-it", "Leave it (for a while)", "سيبه", "sibu", "اتركو", "truko", ""],
    ["press", "Press (a button)", "دوس على", "duus 3ala", "كبس على", "kbuus 3ala", ""],
    ["fill-form", "Fill in the form", "املا الاستمارة", "imla il-istimaara", "عبي الاستمارة", "3abbi il-istimaara", ""],
    ["careful", "Be careful!", "خلي بالك!", "khalli baalak!", "انتبه!", "ntibih!", "Also Levantine: diir baalak (Day 19)."],
    ["like-this", "Like this", "كده", "kida", "هيك", "heek", ""],
    ["got-it", "Got it? / Understand?", "فهمت؟", "fihimt?", "فهمت؟", "fhimt?", "Also: waaDi7? (is it clear?) in both."],
    ["until-ready", "Until it's ready", "لحد ما يستوي", "li-7add ma yistiwi", "لحد ما يستوي", "la-7atta yistiwi", ""],
    ["finally", "Finally / at the end", "وفي الآخر", "w fil-aakhir", "وبالآخر", "w bil-aakher", ""],
    ["the-trick", "The trick is…", "السر إن …", "is-sirr inn …", "السر إنو …", "is-sirr inno …", ""],
    ["boil", "Boil the water", "غلي المية", "ghalli il-mayya", "غلي المي", "ghalli il-mayy", ""],
    ["download-app", "Download the app", "نزل الأبليكيشن", "nazzil il-ablikeeshan", "نزل التطبيق", "nazzel it-taTbii2", ""]
  ],
  g: [
    ["Commands: man, woman, group", "Man: base form (7uTT, ukhluT / khalleT). Woman: add -i (7uTTi, ukhluTi / khalleTi). Group: add -u (7uTTu). Negative: mat7uTTish / la t7uTT.",
      [["Put it in the oven (to a woman)", "حطيه في الفرن — 7uTTiih fil-furn", "حطيه بالفرن — 7uTTii bil-furn"]]],
    ["Sequencing", "il-awwil / bil-awwal (first), w ba3deen (then), ba3d kida / ba3d heek (after that), w fil-aakhir / w bil-aakher (finally). Keep every step short.",
      [["First cut the onion, after that put it in the pan", "الأول قطع البصل، بعد كده حطه في الطاسة — il-awwil 2aTTa3 il-baSal, ba3d kida 7uTTu fiT-Taasa", "بالأول قطع البصل، بعد هيك حطو بالمقلاية — bil-awwal 2aTTe3 il-baSal, ba3d heek 7uTTo bil-ma2laaye"]]],
    ["Until: li-7add ma / la-7atta", "Egyptian li-7add ma + verb; Levantine la-7atta or la-7add ma + verb: li-7add ma yighli / la-7atta yighli (until it boils).",
      [["Stir until it thickens", "قلب لحد ما يتقل — 2allib li-7add ma yit2al", "حرك لحتى يتقل — 7arrek la-7atta yit2al"]]]
  ],
  b: [
    ["First, boil the water.", ["il-awwil, ghalli il-mayya", "الاول غلي الميه"], ["bil-awwal, ghalli il-mayy", "بالاول غلي المي"], ["first", "boil"]],
    ["Put the rice and leave it for ten minutes.", ["7uTT ir-ruzz w sibu 3ashar da2aayi2", "حط الرز وسيبه عشر دقايق"], ["7uTT ir-rizz w truko 3ashr da2aayi2", "حط الرز واتركو عشر دقايق"], ["put", "leave-it", "rice"]],
    ["Be careful, it's hot!", ["khalli baalak, sukhn", "خلي بالك سخن"], ["ntibih, sukhn", "انتبه سخن"], ["careful"]],
    ["Press here, like this. Got it?", ["duus hina, kida. fihimt", "دوس هنا كده فهمت"], ["kbuus hon, heek. fhimt", "كبوس هون هيك فهمت"], ["press", "like-this", "got-it"]],
    ["Fill in the form, and finally sign.", ["imla il-istimaara, w fil-aakhir imDi", "املا الاستماره وفي الاخر امضي"], ["3abbi il-istimaara, w bil-aakher waqqe3", "عبي الاستماره وبالاخر وقع"], ["fill-form", "finally"]],
    ["The trick is not to stir too much.", ["is-sirr inn matu2allibsh kitiir", "السر ان ما تقلبش كتير"], ["is-sirr inno ma t7arrek ktiir", "السر انو ما تحرك كتير"], ["the-trick"]]
  ],
  scen: "Teach your AI partner how to do three things, step by step: make your favourite drink or dish, use an app on your phone, and get from the station to your home. Check they've understood after each step.",
  sp: {
    eg: [
      ["إزاي أعمل شاي بالنعناع؟", "izzaay a3mil shaay bin-ni3naa3?", "How do I make mint tea?", ["il-awwil", "الاول", "ghalli", "غلي", "7uTT", "حط"], "il-awwil ghalli il-mayya, w ba3deen 7uTT ish-shaay w in-ni3naa3 w sibu khamas da2aayi2."],
      ["وبعدين؟", "w ba3deen?", "And then?", ["ba3d kida", "بعد كده", "fil-aakhir", "في الاخر", "7uTT", "حط"], "ba3d kida 7uTT sukkar, w fil-aakhir ishrab!"],
      ["إزاي أنزل الأبليكيشن؟", "izzaay anazzil il-ablikeeshan?", "How do I download the app?", ["duus", "دوس", "nazzil", "نزل", "iftaH", "افتح"], "iftaH il-store, w duus 3ala ''nazzil''. kida!"],
      ["إزاي أوصل بيتك من المحطة؟", "izzaay awSal beetak mil-ma7aTTa?", "How do I get to yours from the station?", ["ga7ad", "imshi", "امشي", "khud", "خد", "yimiin", "يمين", "shimaal", "شمال"], "imshi 3ala Tuul, w ba3deen khud awwil shaari3 yimiin."],
      ["مش فاهم.", "mish faahim.", "I don't understand.", ["ma3lesh", "معلش", "tani", "taani", "تاني", "ha2uul", "هقول", "kida", "كده"], "ma3lesh, ha2ullak taani bi-raa7a."]
    ],
    lv: [
      ["كيف بعمل شاي بالنعنع؟", "kiif ba3mel shaay bin-na3na3?", "How do I make mint tea?", ["bil-awwal", "بالاول", "ghalli", "غلي", "7uTT", "حط"], "bil-awwal ghalli il-mayy, w ba3deen 7uTT ish-shaay win-na3na3 w truko khams da2aayi2."],
      ["وبعدين؟", "w ba3deen?", "And then?", ["ba3d heek", "بعد هيك", "bil-aakher", "بالاخر", "7uTT", "حط"], "ba3d heek 7uTT sikkar, w bil-aakher shrab!"],
      ["كيف بنزل التطبيق؟", "kiif bnazzel it-taTbii2?", "How do I download the app?", ["kbuus", "كبوس", "nazzel", "نزل", "ifta7", "افتح"], "ifta7 il-store, w kbuus 3ala ''nazzel''. heek!"],
      ["كيف بوصل لعندك من المحطة؟", "kiif booSal la-3andak min il-ma7aTTa?", "How do I get to yours from the station?", ["mshi", "امشي", "khood", "خود", "yamiin", "يمين", "shmaal", "شمال"], "mshi dighri, w ba3deen khood awwal shaare3 3al-yamiin."],
      ["مش فاهم.", "mish faahem.", "I don't understand.", ["ma3leesh", "معليش", "kamaan marra", "كمان مره", "b2illak", "بقلك", "heek", "هيك"], "ma3leesh, b2illak kamaan marra 3a-mahli."]
    ]
  },
  li: {
    eg: ["How to make koshari (the short version)", [
      ["Mona", "عايز تتعلم الكشري؟ بص، أول خطوة: اسلق العدس والرز.", "3aayiz tit3allim il-kushari? buSS, awwil khaTwa: isli2 il-3ads wir-ruzz.", "Want to learn koshari? Look, first step: boil the lentils and rice."],
      ["Sam", "مع بعض؟", "ma3a ba3D?", "Together?"],
      ["Mona", "آه، وسيبهم لحد ما يستووا. وفي نفس الوقت اسلق المكرونة.", "aah, w sibhum li-7add ma yistiwu. w fi nafs il-wa2t isli2 il-makaruuna.", "Yes, and leave them until they're cooked. At the same time, boil the pasta."],
      ["Sam", "وبعد كده؟", "w ba3d kida?", "And after that?"],
      ["Mona", "حمر البصل لحد ما يبقى بني، بس خلي بالك ما يتحرقش!", "7ammar il-baSal li-7add ma yib2a bunni, bass khalli baalak ma yit7ira2sh!", "Fry the onions until they're brown, but be careful they don't burn!"],
      ["Mona", "وفي الآخر حط الصلصة. السر إن الصلصة تبقى حراقة شوية. فهمت؟", "w fil-aakhir 7uTT iS-SalSa. is-sirr inn iS-SalSa tib2a 7araa2a shwayya. fihimt?", "Finally add the tomato sauce. The trick is for the sauce to be a bit spicy. Got it?"]
    ], [["What's the first step?", ["Boil the lentils and rice", "Fry the onions", "Make the sauce", "Boil the pasta"]], ["What's the warning?", ["Don't burn the onions", "Don't add salt", "Don't stir", "Don't use too much rice"]], ["What's the trick?", ["A slightly spicy sauce", "Lots of onions", "Cooking it slowly", "Using butter"]]]],
    lv: ["How to make hummus (the short version)", [
      ["Lina", "بدك تتعلم الحمص؟ شوف، أول خطوة: نقع الحمص بالمي ليلة كاملة.", "baddak tit3allam il-7ummuS? shuuf, awwal khaTwa: na22e3 il-7ummuS bil-mayy leele kaamle.", "Want to learn hummus? Look, first step: soak the chickpeas in water for a whole night."],
      ["Sam", "ليلة كاملة؟", "leele kaamle?", "A whole night?"],
      ["Lina", "إي، وبعدين اسلقو لحتى يصير كتير طري.", "ee, w ba3deen sla2o la-7atta ySiir ktiir Tari.", "Yes, and then boil them until they're really soft."],
      ["Sam", "وبعد هيك؟", "w ba3d heek?", "And after that?"],
      ["Lina", "حطو بالخلاط مع طحينة وليمون وتوم. بس انتبه، شوي توم بس!", "7uTTo bil-khallaaT ma3 T7iine w laymuun w toom. bass ntibih, shway toom bass!", "Put them in the blender with tahini, lemon and garlic. But careful, just a little garlic!"],
      ["Lina", "وبالآخر كب زيت زيتون فوقو. السر إنو تحط شوي تلج. فهمت؟", "w bil-aakher kubb zeet zeetuun foo2o. is-sirr inno t7uTT shway talj. fhimt?", "Finally pour olive oil on top. The trick is to add a bit of ice. Got it?"]
    ], [["How long do you soak the chickpeas?", ["A whole night", "An hour", "Ten minutes", "Two days"]], ["\"ntibih\" means…", ["Be careful", "Wait", "Look", "Stir"]], ["What's the trick?", ["Adding a bit of ice", "Lots of garlic", "Hot water", "No lemon"]]]]
  },
  pairs: [["Mix", "ukhluT", "khalleT"], ["Pour", "Subb", "kubb"], ["Leave it", "sibu", "truko"], ["Press", "duus", "kbuus"], ["Fill in", "imla", "3abbi"], ["Be careful!", "khalli baalak!", "ntibih!"], ["until", "li-7add ma", "la-7atta"], ["after that", "ba3d kida", "ba3d heek"], ["straight on", "3ala Tuul", "dighri"]],
  sounds: ["Leave: Egyptian saab (sibu), Levantine tarak (truko).", "Pour: Egyptian Subb, Levantine kubb (which means \"throw away\" in Egypt!).", "Press: Egyptian daas (duus), Levantine kabas (kbuus)."],
  sort: [["سيبه", "sibu", "eg"], ["اتركو", "truko", "lv"], ["دوس", "duus", "eg"], ["كبوس", "kbuus", "lv"], ["املا", "imla", "eg"], ["عبي", "3abbi", "lv"], ["خلي بالك", "khalli baalak", "eg"], ["انتبه", "ntibih", "lv"], ["لحد ما", "li-7add ma", "eg"], ["لحتى", "la-7atta", "lv"]],
  sw: [["eg", "سيبه عشر دقايق", "sibu 3ashar da2aayi2", "Leave it ten minutes", ["truko 3ashr da2aayi2", "اتركو عشر دقايق"]], ["eg", "دوس هنا", "duus hina", "Press here", ["kbuus hon", "كبوس هون"]], ["lv", "عبي الاستمارة", "3abbi il-istimaara", "Fill in the form", ["imla il-istimaara", "املا الاستماره"]], ["lv", "انتبه!", "ntibih!", "Be careful!", ["khalli baalak", "خلي بالك"]], ["eg", "بعد كده", "ba3d kida", "After that", ["ba3d heek", "بعد هيك"]], ["lv", "كب الزيت", "kubb iz-zeet", "Pour the oil", ["Subb iz-zeet", "صب الزيت"]]],
  extra: ["Explain how to make your morning drink, step by step, in both dialects.", "Teach your AI partner to use one app on your phone using only Arabic.", "Explain the route from the nearest station to your home in both dialects."]
});

arDef(58, {
  title: "Pros and cons: weighing choices",
  goal: "Weigh up a decision out loud: advantages, disadvantages, what matters most, and your final choice.",
  targets: ["List pros and cons: the good thing is… the problem is…", "Balance: but at the same time, on the other hand", "Say you're torn, then decide", "Use either… or and the comparatives from Day 22"],
  v: [
    ["advantage", "Advantage / plus", "ميزة", "miiza", "ميزة", "miize", ""],
    ["disadvantage", "Disadvantage / downside", "عيب", "3eeb", "سلبية", "salbiyye", ""],
    ["good-thing", "The good thing is…", "الحلو إن …", "il-7ilw inn …", "المنيح إنو …", "il-mnii7 inno …", ""],
    ["problem-is", "The problem is…", "المشكلة إن …", "il-mushkila inn …", "المشكلة إنو …", "il-mushkle inno …", ""],
    ["same-time", "But at the same time", "بس في نفس الوقت", "bass fi nafs il-wa2t", "بس بنفس الوقت", "bass b-nafs il-wa2t", ""],
    ["torn", "I'm torn / can't decide", "أنا محتار", "ana mi7taar", "أنا محتار", "ana m7taar", "Woman: mi7taara / m7taara."],
    ["decided", "I've decided", "قررت", "2arrart", "قررت", "2arraret", ""],
    ["choose", "Choose", "أختار", "akhtaar", "اختار", "ikhtaar", ""],
    ["either-or", "Either… or…", "يا … يا …", "ya … ya …", "يا … يا …", "ya … ya …", "ya nruu7 bukra ya ba3d bukra."],
    ["risk", "Risk", "مخاطرة", "mukhaTra", "مخاطرة", "mkhaaTara", ""],
    ["worth", "Worth it", "يستاهل", "yistaahil", "بيستاهل", "byistaahel", ""],
    ["matters", "What matters to me is…", "اللي يهمني …", "illi yhimmini …", "يلي بيهمني …", "yalli byhimmni …", ""],
    ["long-term", "In the long run", "على المدى البعيد", "3ala l-mada il-ba3iid", "عالمدى البعيد", "3al-mada l-b3iid", ""],
    ["safer", "Safer", "أضمن", "aDman", "أضمن", "aDman", "Literally \"more guaranteed\"."],
    ["final-answer", "My final answer", "آخر كلام", "aakhir kalaam", "آخر حكي", "aakher 7aki", "kalaam vs 7aki again (Day 52)."],
    ["no-harm", "There's no harm in trying", "مفيهاش حاجة لو جربت", "mafihaash 7aaga law garrabt", "ما فيها شي إذا جربت", "ma fiiha shi iza jarrabt", ""]
  ],
  g: [
    ["The good thing / the problem", "Frame each side: il-7ilw inn… / il-mnii7 inno… and il-mushkila inn… / il-mushkle inno… Then: bass fi nafs il-wa2t / bass b-nafs il-wa2t.",
      [["The good thing is it's cheap, the problem is it's far", "الحلو إنه رخيص، المشكلة إنه بعيد — il-7ilw innu rikhiiS, il-mushkila innu bi3iid", "المنيح إنو رخيص، المشكلة إنو بعيد — il-mnii7 inno rkhiiS, il-mushkle inno b3iid"]]],
    ["Either… or: ya… ya", "Both dialects: ya + option + ya + option. walla / willa = or (in questions). aw = or (in statements).",
      [["Either we buy it now or we forget it", "يا نشتريه دلوقتي يا ننساه — ya nishtiriih dilwa2ti ya ninsaah", "يا منشتريه هلق يا منتساه — ya mnishtriih hala2 ya mninsaah"]]],
    ["What matters: illi yhimmini / yalli byhimmni", "Literally \"what concerns me\": illi yhimmini il-murattab / yalli byhimmni il-ma3aash. Also: il-muhimm 3andi / il-mhimm 3andi.",
      [["What matters to me is my family", "اللي يهمني عيلتي — illi yhimmini 3eelti", "يلي بيهمني عيلتي — yalli byhimmni 3eelti"]]]
  ],
  b: [
    ["The good thing is it's close, but the problem is it's expensive.", ["il-7ilw innu 2urayyib, bass il-mushkila innu gaali", "الحلو انه قريب بس المشكله انه غالي"], ["il-mnii7 inno 2riib, bass il-mushkle inno ghaali", "المنيح انو قريب بس المشكله انو غالي"], ["good-thing", "problem-is"]],
    ["I'm torn, I can't choose.", ["ana mi7taar, mish 3aarif akhtaar", "ana mi7taara mish 3arfa akhtaar", "انا محتار مش عارف اختار"], ["ana m7taar, ma ba3ref ikhtaar", "ana m7taara ma ba3ref ikhtaar", "انا محتار ما بعرف اختار"], ["torn", "choose"]],
    ["Either London or Cairo.", ["ya landan ya il-qaahira", "يا لندن يا القاهره"], ["ya landan ya il-qaahira", "يا لندن يا القاهره"], ["either-or"]],
    ["It's a risk, but it's worth it.", ["hiyya mukhaTra, bass tistaahil", "di mukhaTra bass tistaahil", "هي مخاطره بس تستاهل"], ["hiyye mkhaaTara, bass btistaahel", "هي مخاطره بس بتستاهل"], ["risk", "worth"]],
    ["What matters to me is the salary.", ["illi yhimmini il-murattab", "اللي يهمني المرتب"], ["yalli byhimmni il-ma3aash", "يلي بيهمني المعاش"], ["matters", "salary"]],
    ["I've decided. That's my final answer.", ["2arrart. da aakhir kalaam", "قررت ده اخر كلام"], ["2arraret. hayda aakher 7aki", "قررت هيدا اخر حكي"], ["decided", "final-answer"]]
  ],
  scen: "You have a big decision: a job in Dubai with a great salary vs staying at home near family and friends. Talk it through with your AI partner: list the pros and cons, say what matters to you, and make your final decision.",
  sp: {
    eg: [
      ["إيه الحلو في الشغل الجديد؟", "eh il-7ilw fish-shughl ig-gidiid?", "What's good about the new job?", ["il-7ilw", "الحلو", "il-murattab", "المرتب", "miiza", "ميزه"], "il-7ilw inn il-murattab a7san bi-kitiir."],
      ["وإيه المشكلة؟", "w eh il-mushkila?", "And what's the problem?", ["il-mushkila", "المشكله", "bi3iid", "بعيد", "ahli", "اهلي"], "il-mushkila innu bi3iid 3an ahli w S7aabi."],
      ["طب إيه اللي يهمك أكتر؟", "Tab eh illi yhimmak aktar?", "So what matters to you most?", ["illi yhimmini", "اللي يهمني", "il-muhimm", "المهم"], "illi yhimmini aktar 3eelti, bass il-filuus muhimma kamaan."],
      ["يعني قررت؟", "ya3ni 2arrart?", "So have you decided?", ["2arrart", "قررت", "mi7taar", "محتار", "lissa", "لسه"], "lissa mi7taar... bass ana shaayif inn il-mukhaTra tistaahil."],
      ["آخر كلام؟", "aakhir kalaam?", "Final answer?", ["aakhir kalaam", "اخر كلام", "hasaafir", "هسافر", "ha2a3ud", "هقعد"], "aakhir kalaam: hasaafir sana w nshuuf."]
    ],
    lv: [
      ["شو المنيح بالشغل الجديد؟", "shu l-mnii7 bish-shighl ij-jdiid?", "What's good about the new job?", ["il-mnii7", "المنيح", "il-ma3aash", "المعاش", "miize", "ميزه"], "il-mnii7 inno il-ma3aash a7san b-ktiir."],
      ["وشو المشكلة؟", "w shu l-mushkle?", "And what's the problem?", ["il-mushkle", "المشكله", "b3iid", "بعيد", "ahli", "اهلي"], "il-mushkle inno b3iid 3an ahli w rif2aati."],
      ["طيب شو يلي بيهمك أكتر؟", "Tayyeb shu yalli byhimmak aktar?", "So what matters to you most?", ["yalli byhimmni", "يلي بيهمني", "il-mhimm", "المهم"], "yalli byhimmni aktar 3eelti, bass il-maSaari mhimme kamaan."],
      ["يعني قررت؟", "ya3ni 2arraret?", "So have you decided?", ["2arraret", "قررت", "m7taar", "محتار", "lissa", "لسا"], "lissa m7taar... bass bZunn inno il-mkhaaTara btistaahel."],
      ["آخر حكي؟", "aakher 7aki?", "Final answer?", ["aakher 7aki", "اخر حكي", "ra7 saafer", "رح سافر", "ra7 Dall", "رح ضل"], "aakher 7aki: ra7 saafer sene w mnshuuf."]
    ]
  },
  li: {
    eg: ["Car or no car?", [
      ["Kariim", "أنا محتار. أشتري عربية ولا لأ؟", "ana mi7taar. ashtiri 3arabiyya walla la2?", "I'm torn. Should I buy a car or not?"],
      ["Sam", "الحلو إنك هتبقى حر، تروح أي مكان.", "il-7ilw innak hatib2a 7urr, truu7 ayy makaan.", "The good thing is you'll be free, you can go anywhere."],
      ["Kariim", "آه، بس المشكلة إن البنزين غالي والركنة صعبة.", "aah, bass il-mushkila inn il-banziin gaali wir-rakna Sa3ba.", "Yeah, but the problem is petrol's expensive and parking's hard."],
      ["Sam", "صح. بس في نفس الوقت، المترو زحمة أوي.", "Sa77. bass fi nafs il-wa2t, il-metro za7ma awi.", "True. But at the same time, the metro is really crowded."],
      ["Kariim", "اللي يهمني إني أوصل الشغل بدري.", "illi yhimmini inni awSal ish-shughl badri.", "What matters to me is getting to work early."],
      ["Sam", "يبقى خلاص: يا تشتري عربية يا تصحى بدري كل يوم!", "yib2a khalaaS: ya tishtiri 3arabiyya ya tiS7a badri kull yoom!", "Then that's it: either buy a car or get up early every day!"]
    ], [["What's Kariim's dilemma?", ["Whether to buy a car", "Whether to move house", "Which job to take", "Where to travel"]], ["What are the downsides?", ["Petrol and parking", "Insurance and repairs", "Traffic and noise", "The price of the car"]], ["What matters most to Kariim?", ["Getting to work early", "Saving money", "Being free", "Comfort"]]]],
    lv: ["Car or no car?", [
      ["Raami", "أنا محتار. بشتري سيارة ولا لا؟", "ana m7taar. bishtiri sayyaara willa la2?", "I'm torn. Should I buy a car or not?"],
      ["Sam", "المنيح إنك رح تكون حر، بتروح لأي محل.", "il-mnii7 innak ra7 tkuun 7urr, btruu7 la-ayya ma7all.", "The good thing is you'll be free, you can go anywhere."],
      ["Raami", "إي، بس المشكلة إنو البنزين غالي والصفة صعبة.", "ee, bass il-mushkle inno il-banziin ghaali wiS-Saffe Sa3be.", "Yeah, but the problem is petrol's expensive and parking's hard."],
      ["Sam", "صح. بس بنفس الوقت، الباصات عجقة كتير.", "Sa77. bass b-nafs il-wa2t, il-baaSaat 3aj2a ktiir.", "True. But at the same time, the buses are really crowded."],
      ["Raami", "يلي بيهمني إني وصل عالشغل بكير.", "yalli byhimmni inni ooSal 3ash-shighl bakkiir.", "What matters to me is getting to work early."],
      ["Sam", "يعني خلص: يا بتشتري سيارة يا بتفيق بكير كل يوم!", "ya3ni khalaS: ya btishtiri sayyaara ya btfii2 bakkiir kill yoom!", "Then that's it: either buy a car or get up early every day!"]
    ], [["\"il-mnii7 inno\" means…", ["The good thing is", "The problem is", "The trick is", "The truth is"]], ["\"yalli byhimmni\" means…", ["What matters to me", "What worries me", "What I want", "What I heard"]], ["What's Sam's conclusion?", ["Buy a car or get up early", "Don't buy a car", "Take the bus", "Move closer to work"]]]]
  },
  pairs: [["The good thing is", "il-7ilw inn", "il-mnii7 inno"], ["The problem is", "il-mushkila inn", "il-mushkle inno"], ["downside", "3eeb", "salbiyye"], ["I'm torn", "mi7taar", "m7taar"], ["What matters to me", "illi yhimmini", "yalli byhimmni"], ["final answer", "aakhir kalaam", "aakher 7aki"], ["wake up", "aS7a", "fii2"], ["It's worth it", "yistaahil", "byistaahel"]],
  sounds: ["\"Good\" as a noun: Egyptian il-7ilw, Levantine il-mnii7.", "Wake up: Egyptian Si7i (aS7a), Levantine fe2 (fii2).", "kalaam vs 7aki keeps coming back."],
  sort: [["الحلو إن", "il-7ilw inn", "eg"], ["المنيح إنو", "il-mnii7 inno", "lv"], ["اللي يهمني", "illi yhimmini", "eg"], ["يلي بيهمني", "yalli byhimmni", "lv"], ["آخر كلام", "aakhir kalaam", "eg"], ["آخر حكي", "aakher 7aki", "lv"], ["بتفيق بكير", "btfii2 bakkiir", "lv"], ["تصحى بدري", "tiS7a badri", "eg"], ["المشكلة إن", "il-mushkila inn", "eg"], ["المشكلة إنو", "il-mushkle inno", "lv"]],
  sw: [["eg", "الحلو إنه رخيص", "il-7ilw innu rikhiiS", "The good thing is it's cheap", ["il-mnii7 inno rkhiiS", "المنيح انو رخيص"]], ["eg", "اللي يهمني", "illi yhimmini", "What matters to me", ["yalli byhimmni", "يلي بيهمني"]], ["lv", "آخر حكي", "aakher 7aki", "Final answer", ["aakhir kalaam", "اخر كلام"]], ["lv", "بفيق بكير", "bfii2 bakkiir", "I wake up early", ["baS7a badri", "بصحى بدري"]], ["eg", "أنا محتار", "ana mi7taar", "I'm torn", ["ana m7taar", "انا محتار"]], ["lv", "المشكلة إنو بعيد", "il-mushkle inno b3iid", "The problem is it's far", ["il-mushkila innu bi3iid", "المشكله انه بعيد"]]],
  extra: ["Pick a real decision you're facing and talk through pros and cons for two minutes in each dialect.", "Debate city vs countryside life with your AI partner.", "Practise ya… ya…: make five either/or sentences."]
});

arDef(59, {
  title: "Telling a long story with suspense",
  goal: "Hold someone's attention for three minutes: build suspense, describe feelings in the moment, and land the ending.",
  targets: ["Hook the listener: you won't believe what happened", "Build suspense: at that moment, suddenly, my heart stopped", "Describe reactions: I screamed, I froze, I nearly died of fear", "Land the ending: the funny thing is… I'll never forget"],
  v: [
    ["wont-believe", "You won't believe what happened", "مش هتصدق اللي حصل", "mish hatSadda2 illi 7aSal", "ما رح تصدق شو صار", "ma ra7 tSadde2 shu Saar", ""],
    ["listen-this", "Listen to this", "اسمع دي", "isma3 di", "اسمع هيدي", "sma3 hayde", ""],
    ["wait-more", "Wait, there's more", "استنى، لسه", "istanna, lissa", "استنى، لسا ما خلصت", "stanna, lissa ma khallaSt", ""],
    ["that-moment", "At that moment", "في اللحظة دي", "fil-la7Za di", "بهاللحظة", "b-hal-la7Za", ""],
    ["heart-stopped", "My heart stopped", "قلبي وقف", "2albi wi2if", "قلبي وقف", "2albi wi2ef", ""],
    ["froze", "I froze on the spot", "اتسمرت مكاني", "itsammart makaani", "تسمرت محلي", "tsammart ma7alli", ""],
    ["scared-death", "I nearly died of fear", "كنت هموت من الخوف", "kunt hamuut mil-khoof", "كنت رح موت من الخوف", "kint ra7 muut min il-khoof", ""],
    ["knock-door", "Someone knocked on the door", "حد خبط على الباب", "7add khabaT 3al-baab", "حدا دق عالباب", "7ada da22 3al-baab", ""],
    ["shouted", "I shouted", "زعقت", "za3a2t", "عيطت", "3ayyaTt", "Careful: in Egypt 3ayyaT means CRY; in the Levant it means shout."],
    ["cried", "I cried", "عيطت", "3ayyaTt", "بكيت", "bkiit", "The famous false friend!"],
    ["funny-thing", "The funny thing is…", "والمضحك إن …", "wil-muD7ik inn …", "والمضحك إنو …", "wil-muD7ek inno …", ""],
    ["never-forget", "I'll never forget it", "عمري ما هنساها", "3umri ma hansaaha", "عمري ما رح انساها", "3omri ma ra7 insaaha", ""],
    ["guess-who", "Guess who it was!", "تخيل مين كان!", "tikhayyal miin kaan!", "تخيل مين كان!", "tkhayyal miin kaan!", ""],
    ["dark", "It was pitch dark", "كانت الدنيا ضلمة", "kaanit id-dunya Dalma", "كانت الدنيا عتمة", "kaanet id-dinye 3atme", ""],
    ["slowly", "Slowly / quietly", "بالراحة", "bir-raa7a", "عمهل", "3a-mahl", ""],
    ["imagine", "Imagine!", "تخيل!", "tikhayyal!", "تخيل!", "tkhayyal!", ""]
  ],
  g: [
    ["Pacing: past background + sudden action", "Set the scene with kunt / kint + -ing (kunt naayim / kint naayem = I was asleep), then hit with a single past verb: w fag2a 7add khabaT / w faj2a 7ada da22.",
      [["I was asleep, and suddenly the phone rang", "كنت نايم، وفجأة الموبايل رن — kunt naayim, w fag2a il-mobaayl rann", "كنت نايم، وفجأة التلفون رن — kint naayem, w faj2a it-telefoon rann"]]],
    ["False friends: 3ayyaT", "Egyptian 3ayyaT = cry. Levantine 3ayyaT = shout (cry = biki). Mixing these makes a sad story funny or a funny story sad!",
      [["The child started crying", "العيل بدأ يعيط — il-3ayyil bada2 y3ayyaT", "الولد بلش يبكي — il-walad ballash yibki"]]],
    ["Hooks and cliffhangers", "Open: mish hatSadda2 / ma ra7 tSadde2. Pause: w ba3deen? istanna! / stanna! Close: wil-muD7ik inn… / 3umri ma hansaaha.",
      [["And guess who was at the door?", "وتخيل مين كان على الباب؟ — w tikhayyal miin kaan 3al-baab?", "وتخيل مين كان عالباب؟ — w tkhayyal miin kaan 3al-baab?"]]]
  ],
  b: [
    ["You won't believe what happened!", ["mish hatSadda2 illi 7aSal", "مش هتصدق اللي حصل"], ["ma ra7 tSadde2 shu Saar", "ما رح تصدق شو صار"], ["wont-believe"]],
    ["It was pitch dark, and someone knocked on the door.", ["kaanit id-dunya Dalma, w 7add khabaT 3al-baab", "كانت الدنيا ضلمه وحد خبط على الباب"], ["kaanet id-dinye 3atme, w 7ada da22 3al-baab", "كانت الدنيا عتمه وحدا دق عالباب"], ["dark", "knock-door"]],
    ["At that moment my heart stopped.", ["fil-la7Za di 2albi wi2if", "في اللحظه دي قلبي وقف"], ["b-hal-la7Za 2albi wi2ef", "بهاللحظه قلبي وقف"], ["that-moment", "heart-stopped"]],
    ["I nearly died of fear!", ["kunt hamuut mil-khoof", "كنت هموت من الخوف"], ["kint ra7 muut min il-khoof", "كنت رح موت من الخوف"], ["scared-death"]],
    ["The funny thing is it was my neighbour!", ["wil-muD7ik inn kaan gaari", "والمضحك ان كان جاري", "wil-muD7ik innu kaan gaari"], ["wil-muD7ek inno kaan jaari", "والمضحك انو كان جاري"], ["funny-thing", "neighbour"]],
    ["I'll never forget it.", ["3umri ma hansaaha", "عمري ما هنساها"], ["3omri ma ra7 insaaha", "عمري ما رح انساها"], ["never-forget"]]
  ],
  scen: "Tell your AI partner a long story (three minutes) with real suspense: a strange noise at night, a mystery at work, or a surprise that went wrong. Build it slowly, describe how you felt in each moment, and save the twist for the end.",
  sp: {
    eg: [
      ["احكيلي حاجة غريبة حصلتلك.", "i7kiili 7aaga ghariiba 7aSalitlak.", "Tell me about something strange that happened to you.", ["mish hatSadda2", "مش هتصدق", "marra", "مره", "kunt", "كنت"], "mish hatSadda2! marra kunt li-wa7di fil-beet bil-leel..."],
      ["وبعدين؟ كمل!", "w ba3deen? kammil!", "And then? Go on!", ["fag2a", "فجأة", "7add", "حد", "khabaT", "خبط", "fil-la7Za", "في اللحظه"], "w fag2a 7add khabaT 3al-baab. is-saa3a itneen bil-leel!"],
      ["يا نهار! وعملت إيه؟", "ya nahaar! w 3amalt eh?", "Oh no! What did you do?", ["itsammart", "اتسمرت", "kunt hamuut", "كنت هموت", "2albi", "قلبي"], "itsammart makaani. kunt hamuut mil-khoof!"],
      ["مين كان؟", "miin kaan?", "Who was it?", ["tikhayyal", "تخيل", "wil-muD7ik", "والمضحك", "kaan", "كان"], "tikhayyal! kaan gaari, nisi il-mafatii7 bitaa3tu!"],
      ["هههه! حصلتلك حاجة زي كده تاني؟", "hahaha! 7aSalitlak 7aaga zayy kida taani?", "Haha! Has anything like that happened to you again?", ["la2", "لا", "3umri ma", "عمري ما", "il-7amdu", "الحمد"], "la2, il-7amdu lillaah. bass 3umri ma hansaaha!"]
    ],
    lv: [
      ["احكيلي شي غريب صار معك.", "i7kiili shi ghariib Saar ma3ak.", "Tell me about something strange that happened to you.", ["ma ra7 tSadde2", "ما رح تصدق", "marra", "مره", "kint", "كنت"], "ma ra7 tSadde2! marra kint la-7aali bil-beet bil-leel..."],
      ["وبعدين؟ كمل!", "w ba3deen? kammel!", "And then? Go on!", ["faj2a", "فجأة", "7ada", "حدا", "da22", "دق", "b-hal-la7Za", "بهاللحظه"], "w faj2a 7ada da22 3al-baab. is-se3a tinteen bil-leel!"],
      ["يا ويلي! وشو عملت؟", "ya weeli! w shu 3milt?", "Oh no! What did you do?", ["tsammart", "تسمرت", "kint ra7 muut", "كنت رح موت", "2albi", "قلبي"], "tsammart ma7alli. kint ra7 muut min il-khoof!"],
      ["مين كان؟", "miin kaan?", "Who was it?", ["tkhayyal", "تخيل", "wil-muD7ek", "والمضحك", "kaan", "كان"], "tkhayyal! kaan jaari, nisi il-mfatii7 taba3o!"],
      ["هههه! صار معك شي متل هيك كمان؟", "hahaha! Saar ma3ak shi mitl heek kamaan?", "Haha! Has anything like that happened to you again?", ["la2", "لا", "3omri ma", "عمري ما", "il-7amdilla", "الحمدلله"], "la2, il-7amdilla. bass 3omri ma ra7 insaaha!"]
    ]
  },
  li: {
    eg: ["The night visitor", [
      ["Sam", "مش هتصدق اللي حصل امبارح. كنت نايم لوحدي، والدنيا ضلمة.", "mish hatSadda2 illi 7aSal imbaari7. kunt naayim li-wa7di, wid-dunya Dalma.", "You won't believe what happened yesterday. I was asleep alone, and it was pitch dark."],
      ["Sam", "وفجأة سمعت حد بيفتح الباب بالراحة...", "w fag2a simi3t 7add biyiftaH il-baab bir-raa7a...", "And suddenly I heard someone opening the door slowly..."],
      ["Mona", "يا ساتر! وبعدين؟", "ya saatir! w ba3deen?", "Good grief! And then?"],
      ["Sam", "في اللحظة دي قلبي وقف. اتسمرت مكاني، وزعقت بأعلى صوتي!", "fil-la7Za di 2albi wi2if. itsammart makaani, w za3a2t bi-a3la Sooti!", "At that moment my heart stopped. I froze, and I shouted at the top of my voice!"],
      ["Mona", "ومين كان؟!", "w miin kaan?!", "And who was it?!"],
      ["Sam", "والمضحك إنه كان أخويا! جه من السفر بدري ونسي يقولي. عمري ما هنساها!", "wil-muD7ik innu kaan akhuuya! geh mis-safar badri w nisi y2ulli. 3umri ma hansaaha!", "The funny thing is it was my brother! He came back from his trip early and forgot to tell me. I'll never forget it!"]
    ], [["What was Sam doing?", ["Sleeping alone", "Watching TV", "Cooking", "Working late"]], ["What did Sam do when he heard the door?", ["Froze and shouted", "Called the police", "Hid", "Cried"]], ["Who was it?", ["His brother", "A thief", "His neighbour", "His friend Kariim"]]]],
    lv: ["The night visitor", [
      ["Sam", "ما رح تصدق شو صار مبارح. كنت نايم لحالي، والدنيا عتمة.", "ma ra7 tSadde2 shu Saar mbaare7. kint naayem la-7aali, wid-dinye 3atme.", "You won't believe what happened yesterday. I was asleep alone, and it was pitch dark."],
      ["Sam", "وفجأة سمعت حدا عم يفتح الباب عمهل...", "w faj2a smi3et 7ada 3am yifta7 il-baab 3a-mahl...", "And suddenly I heard someone opening the door slowly..."],
      ["Lina", "يا الله! وبعدين؟", "ya alla! w ba3deen?", "Oh my God! And then?"],
      ["Sam", "بهاللحظة قلبي وقف. تسمرت محلي، وعيطت بأعلى صوتي!", "b-hal-la7Za 2albi wi2ef. tsammart ma7alli, w 3ayyaTt b-a3la Sooti!", "At that moment my heart stopped. I froze, and I shouted at the top of my voice!"],
      ["Lina", "ومين كان؟!", "w miin kaan?!", "And who was it?!"],
      ["Sam", "والمضحك إنو كان خيي! إجا من السفر بكير ونسي يقلي. عمري ما رح انساها!", "wil-muD7ek inno kaan khayyi! ija min is-safar bakkiir w nisi y2illi. 3omri ma ra7 insaaha!", "The funny thing is it was my brother! He came back from his trip early and forgot to tell me. I'll never forget it!"]
    ], [["\"3ayyaTt\" in this Levantine story means…", ["I shouted", "I cried", "I laughed", "I ran"]], ["\"3a-mahl\" means…", ["Slowly", "Loudly", "Suddenly", "Quickly"]], ["Who was it?", ["His brother", "A thief", "His neighbour", "His friend Raami"]]]]
  },
  pairs: [["You won't believe it", "mish hatSadda2", "ma ra7 tSadde2"], ["at that moment", "fil-la7Za di", "b-hal-la7Za"], ["I froze", "itsammart makaani", "tsammart ma7alli"], ["Someone knocked", "7add khabaT", "7ada da22"], ["I shouted", "za3a2t", "3ayyaTt"], ["I cried", "3ayyaTt", "bkiit"], ["dark", "Dalma", "3atme"], ["slowly", "bir-raa7a", "3a-mahl"], ["I'll never forget it", "3umri ma hansaaha", "3omri ma ra7 insaaha"]],
  sounds: ["The 3ayyaT false friend: Egyptian = cry, Levantine = shout.", "Knock: Egyptian khabaT, Levantine da22 (which is also \"ring\" on the phone).", "Dark: Egyptian Dalma, Levantine 3atme."],
  sort: [["زعقت", "za3a2t", "eg"], ["بكيت", "bkiit", "lv"], ["ضلمة", "Dalma", "eg"], ["عتمة", "3atme", "lv"], ["حد خبط", "7add khabaT", "eg"], ["حدا دق", "7ada da22", "lv"], ["بالراحة", "bir-raa7a", "eg"], ["عمهل", "3a-mahl", "lv"], ["مش هتصدق", "mish hatSadda2", "eg"], ["ما رح تصدق", "ma ra7 tSadde2", "lv"]],
  sw: [["eg", "مش هتصدق", "mish hatSadda2", "You won't believe it", ["ma ra7 tSadde2", "ما رح تصدق"]], ["eg", "عيطت", "3ayyaTt", "I cried", ["bkiit", "بكيت"]], ["lv", "عيطت", "3ayyaTt", "I shouted", ["za3a2t", "زعقت"]], ["lv", "حدا دق عالباب", "7ada da22 3al-baab", "Someone knocked on the door", ["7add khabaT 3al-baab", "حد خبط على الباب"]], ["eg", "الدنيا ضلمة", "id-dunya Dalma", "It's dark", ["id-dinye 3atme", "الدنيا عتمه"]], ["lv", "بهاللحظة", "b-hal-la7Za", "At that moment", ["fil-la7Za di", "في اللحظه دي"]]],
  extra: ["Tell a three-minute story with at least two cliffhangers, in each dialect.", "Record it and check: did 3ayyaT mean the right thing in each version?", "Tomorrow is the Phase 2 test: a 15–20 minute conversation. Rest, review your mistake log, and sleep well."]
});

arDef(61, {
  title: "Fast talk: natural speed listening",
  goal: "Keep up with natives at full speed by recognising the little words that glue fast speech together.",
  targets: ["Recognise 15 discourse words at speed", "Ask someone to repeat or slow down naturally", "Use fillers to hold your turn", "Shadow fast speech without falling behind"],
  v: [
    ["so-well", "So / well then", "طب", "Tab", "طيب", "Tayyeb", "The most common sentence-starter in each dialect."],
    ["then-so", "So, in that case", "يبقى", "yib2a", "معناتا", "ma3naata", "Egyptian yib2a = \"then / so\": yib2a nruu7 bukra."],
    ["you-know", "You know…", "إنت عارف", "inta 3aarif", "بتعرف", "bta3ref", "Filler to pull the listener in."],
    ["basically", "Basically / in short", "باختصار", "bikhtiSaar", "باختصار", "b-ikhtiSaar", ""],
    ["like-filler", "Like, you know (filler)", "زي ما تقول", "zayy ma t2uul", "متل ما بتقول", "mitl ma bt2uul", ""],
    ["whatever-any", "Whatever / anything", "أي كلام", "ayy kalaam", "أي شي", "ayya shi", ""],
    ["come-on", "Come on (impatient)", "يلا بقى", "yalla ba2a", "يلا عاد", "yalla 3aad", "Levantine 3aad adds emphasis or impatience."],
    ["say-again", "Say that again", "قول تاني", "2uul taani", "عيد", "3iid", "Levantine 3iid = repeat."],
    ["slow-down", "Slow down (speaking)", "براحة", "bi-raa7a", "شوي شوي", "shway shway", ""],
    ["didnt-catch", "I didn't catch that", "ما سمعتش", "masmi3tish", "ما سمعت", "ma smi3et", ""],
    ["by-the-way", "By the way", "على فكرة", "3ala fikra", "عفكرة", "3a-fikra", ""],
    ["the-point", "The point is…", "المقصود …", "il-ma2Suud …", "القصد …", "il-2aSd …", ""],
    ["ok-then", "Alright then", "خلاص ماشي", "khalaaS maashi", "خلص ماشي", "khalaS maashi", ""],
    ["exactly-fast", "That's it exactly", "هو ده", "huwwa da", "هيدا هو", "hayda huwwe", ""],
    ["really-really", "Really? (surprised)", "بجد والله؟", "bi-gad wallaahi?", "عن جد والله؟", "3an jad walla?", ""]
  ],
  g: [
    ["Glue words carry the meaning", "In fast speech you won't catch every word, but Tab / Tayyeb (so), yib2a / ma3naata (in that case), ya3ni (I mean), bass (but) tell you where the sentence is going. Train your ear to grab them.",
      [["So, in that case, we'll go tomorrow", "طب، يبقى نروح بكرة — Tab, yib2a nruu7 bukra", "طيب، معناتا منروح بكرا — Tayyeb, ma3naata mnruu7 bukra"]]],
    ["Asking for a repeat like a native", "Not \"please repeat\": just ha? / naa3am? then 2uul taani / 3iid, or bi-raa7a shwayya / shway shway.",
      [["Sorry? Say that again, slowly", "نعم؟ قول تاني براحة — naa3am? 2uul taani bi-raa7a", "نعم؟ عيد شوي شوي — na3am? 3iid shway shway"]]],
    ["Holding your turn", "While you think, use fillers: ya3ni…, Tab…, zayy ma t2uul… / ya3ni…, Tayyeb…, mitl ma bt2uul… Silence feels like you've finished.",
      [["I mean... like... it's complicated", "يعني... زي ما تقول... معقدة — ya3ni... zayy ma t2uul... m3a22ada", "يعني... متل ما بتقول... معقدة — ya3ni... mitl ma bt2uul... m3a22ade"]]]
  ],
  b: [
    ["So, in that case, we'll go tomorrow.", ["Tab, yib2a nruu7 bukra", "طب يبقى نروح بكره"], ["Tayyeb, ma3naata mnruu7 bukra", "طيب معناتا منروح بكرا"], ["so-well", "then-so"]],
    ["I didn't catch that, say it again.", ["masmi3tish, 2uul taani", "ما سمعتش قول تاني"], ["ma smi3et, 3iid", "ما سمعت عيد"], ["didnt-catch", "say-again"]],
    ["Slow down, please.", ["bi-raa7a law sama7t", "براحه لو سمحت"], ["shway shway law sama7t", "شوي شوي لو سمحت"], ["slow-down"]],
    ["By the way, the point is the price.", ["3ala fikra, il-ma2Suud is-si3r", "على فكره المقصود السعر"], ["3a-fikra, il-2aSd is-si3r", "عفكره القصد السعر"], ["by-the-way", "the-point"]],
    ["Come on, basically we're late!", ["yalla ba2a, bikhtiSaar i7na mit2akhkhariin", "يلا بقى باختصار احنا متأخرين"], ["yalla 3aad, b-ikhtiSaar ni7na m2akhkhariin", "يلا عاد باختصار نحنا متأخرين"], ["come-on", "basically"]],
    ["That's exactly it!", ["huwwa da", "هو ده"], ["hayda huwwe", "هيدا هو"], ["exactly-fast"]]
  ],
  scen: "Your AI partner will speak at full native speed, packed with fillers and glue words. Don't stop them unless you must. Catch the gist, react, ask them to repeat only once, and answer at speed.",
  sp: {
    eg: [
      ["بص يا سيدي، باختصار، الحكاية إن الشغل كتير والمدير زي ما تقول مش فاهم حاجة.", "buSS ya siidi, bikhtiSaar, il-7ikaaya inn ish-shughl kitiir wil-mudiir zayy ma t2uul mish faahim 7aaga.", "Look, basically, the thing is there's loads of work and the boss, like, doesn't get anything.", ["yib2a", "يبقى", "ya3ni", "يعني", "il-mudiir", "المدير", "Tab", "طب"], "Tab yib2a laazim titkallim ma3aah, ya3ni."],
      ["طب يلا بقى، هنتأخر!", "Tab yalla ba2a, hanit2akhkhar!", "Come on then, we'll be late!", ["yalla", "يلا", "maashi", "ماشي", "khalaaS", "خلاص", "gaay", "جاي"], "khalaaS maashi, ana gaay!"],
      ["على فكرة، شفت منى امبارح وقالتلي إنها هتسافر الأسبوع الجاي ومش هترجع غير بعد شهرين.", "3ala fikra, shuft Mona imbaari7 w 2alitli innaha hatsaafir il-usbuu3 ig-gaay w mish harga3 gheer ba3d shahreen.", "By the way, I saw Mona yesterday and she told me she's travelling next week and won't be back for two months.", ["masmi3tish", "ما سمعتش", "2uul taani", "قول تاني", "shahreen", "شهرين", "bi-gad", "بجد"], "bi-gad? masmi3tish kwayyis, 2uul taani: shahreen?"],
      ["فاهم قصدي؟", "faahim 2aSdi?", "Get what I mean?", ["faahim", "فاهم", "aywa", "ايوه", "huwwa da", "هو ده"], "aywa faahim, huwwa da bi-ZZabT."],
      ["يبقى هنعمل إيه؟", "yib2a hani3mil eh?", "So what are we going to do?", ["Tab", "طب", "yib2a", "يبقى", "ha", "ه"], "Tab, yib2a nistanna li-bukra w nshuuf."]
    ],
    lv: [
      ["شوف يا سيدي، باختصار، القصة إنو الشغل كتير والمدير متل ما بتقول ما عم يفهم شي.", "shuuf ya siidi, b-ikhtiSaar, il-2iSSa inno ish-shighl ktiir wil-mudiir mitl ma bt2uul ma 3am yifham shi.", "Look, basically, the thing is there's loads of work and the boss, like, doesn't get anything.", ["ma3naata", "معناتا", "ya3ni", "يعني", "il-mudiir", "المدير", "Tayyeb", "طيب"], "Tayyeb ma3naata laazem ti7ki ma3o, ya3ni."],
      ["طيب يلا عاد، رح نتأخر!", "Tayyeb yalla 3aad, ra7 nit2akhkhar!", "Come on then, we'll be late!", ["yalla", "يلا", "maashi", "ماشي", "khalaS", "خلص", "jaaye", "جايي"], "khalaS maashi, ana jaaye!"],
      ["عفكرة، شفت لينا مبارح وقالتلي إنها رح تسافر الجمعة الجاية وما رح ترجع إلا بعد شهرين.", "3a-fikra, shift Lina mbaare7 w 2aaletli inna ra7 tsaafer ij-jim3a ij-jaaye w ma ra7 terja3 illa ba3d shahrein.", "By the way, I saw Lina yesterday and she told me she's travelling next week and won't be back for two months.", ["ma smi3et", "ما سمعت", "3iid", "عيد", "shahrein", "شهرين", "3an jad", "عن جد"], "3an jad? ma smi3et mnii7, 3iid: shahrein?"],
      ["فهمان علي؟", "fahmaan 3layyi?", "Get what I mean?", ["fahmaan", "فهمان", "ee", "اي", "hayda huwwe", "هيدا هو"], "ee fahmaan, hayda huwwe bizZabT."],
      ["معناتا شو منعمل؟", "ma3naata shu mna3mel?", "So what are we going to do?", ["Tayyeb", "طيب", "ma3naata", "معناتا", "mn", "من"], "Tayyeb, ma3naata mnistanna la-bukra w mnshuuf."]
    ]
  },
  li: {
    eg: ["At full speed", [
      ["Kariim", "بص بقى، أنا كلمت المدير، وقالي يبقى نأجل الاجتماع لبكرة، فاهم؟", "buSS ba2a, ana kallimt il-mudiir, w 2alli yib2a n2aggil il-igtimaa3 li-bukra, faahim?", "Look, I spoke to the boss, and he said we'll postpone the meeting to tomorrow then, get it?"],
      ["Sam", "ما سمعتش كويس، قول تاني براحة.", "masmi3tish kwayyis, 2uul taani bi-raa7a.", "I didn't catch that, say it again slowly."],
      ["Kariim", "الاجتماع. اتأجل. لبكرة. خلاص؟", "il-igtimaa3. it2aggil. li-bukra. khalaaS?", "The meeting. Postponed. To tomorrow. OK?"],
      ["Sam", "آه! يبقى النهارده فاضيين؟", "aah! yib2a innahaarda faDyiin?", "Ah! So we're free today?"],
      ["Kariim", "بالظبط، هو ده. وعلى فكرة، عازمك على الغدا.", "bi-ZZabT, huwwa da. w 3ala fikra, 3aazmak 3al-ghada.", "Exactly, that's it. And by the way, lunch is on me."],
      ["Sam", "يلا بقى، مستني إيه؟", "yalla ba2a, mistanni eh?", "Come on then, what are you waiting for?"]
    ], [["What happened to the meeting?", ["It was postponed to tomorrow", "It was cancelled", "It's starting now", "It moved to another room"]], ["How does Sam ask for a repeat?", ["\"masmi3tish, 2uul taani bi-raa7a\"", "\"mish faahim\"", "\"eh?\"", "He doesn't"]], ["What does Kariim offer?", ["Lunch", "A lift", "Coffee", "A day off"]]]],
    lv: ["At full speed", [
      ["Raami", "شوف عاد، أنا حكيت مع المدير، وقلي معناتا منأجل الاجتماع لبكرا، فهمان؟", "shuuf 3aad, ana 7akeet ma3 il-mudiir, w 2alli ma3naata mn2ajjel il-ijtimaa3 la-bukra, fahmaan?", "Look, I spoke to the boss, and he said we'll postpone the meeting to tomorrow then, get it?"],
      ["Sam", "ما سمعت منيح، عيد شوي شوي.", "ma smi3et mnii7, 3iid shway shway.", "I didn't catch that, say it again slowly."],
      ["Raami", "الاجتماع. تأجل. لبكرا. خلص؟", "il-ijtimaa3. t2ajjal. la-bukra. khalaS?", "The meeting. Postponed. To tomorrow. OK?"],
      ["Sam", "آه! معناتا اليوم فاضيين؟", "aah! ma3naata il-yoom faDyiin?", "Ah! So we're free today?"],
      ["Raami", "بالزبط، هيدا هو. وعفكرة، عازمك عالغدا.", "bizZabT, hayda huwwe. w 3a-fikra, 3aazmak 3al-ghada.", "Exactly, that's it. And by the way, lunch is on me."],
      ["Sam", "يلا عاد، شو ناطر؟", "yalla 3aad, shu naaTer?", "Come on then, what are you waiting for?"]
    ], [["\"3iid shway shway\" means…", ["Say it again slowly", "Come back later", "Wait a bit", "Talk quietly"]], ["\"ma3naata\" means…", ["So / in that case", "Meaning of the word", "Tomorrow", "Exactly"]], ["What does Raami offer?", ["Lunch", "A lift", "Coffee", "A day off"]]]]
  },
  pairs: [["So / well", "Tab", "Tayyeb"], ["in that case", "yib2a", "ma3naata"], ["Say it again", "2uul taani", "3iid"], ["Slow down", "bi-raa7a", "shway shway"], ["I didn't catch it", "masmi3tish", "ma smi3et"], ["By the way", "3ala fikra", "3a-fikra"], ["Come on!", "yalla ba2a", "yalla 3aad"], ["The point is", "il-ma2Suud", "il-2aSd"], ["Get it?", "faahim?", "fahmaan 3layyi?"]],
  sounds: ["Egyptian ba2a and Levantine 3aad are emphasis particles: listen for them at the end of commands.", "yib2a (Egypt) and ma3naata (Levant) both mean \"so, then\".", "Fast Levantine merges 3am + verb: 3amyi7ki."],
  sort: [["طب", "Tab", "eg"], ["طيب", "Tayyeb", "lv"], ["يبقى", "yib2a", "eg"], ["معناتا", "ma3naata", "lv"], ["قول تاني", "2uul taani", "eg"], ["عيد", "3iid", "lv"], ["يلا بقى", "yalla ba2a", "eg"], ["يلا عاد", "yalla 3aad", "lv"], ["المقصود", "il-ma2Suud", "eg"], ["القصد", "il-2aSd", "lv"]],
  sw: [["eg", "يبقى نروح بكرة", "yib2a nruu7 bukra", "So we'll go tomorrow", ["ma3naata mnruu7 bukra", "معناتا منروح بكرا"]], ["eg", "قول تاني", "2uul taani", "Say it again", ["3iid", "عيد"]], ["lv", "شوي شوي", "shway shway", "Slowly", ["bi-raa7a", "براحه"]], ["lv", "يلا عاد", "yalla 3aad", "Come on!", ["yalla ba2a", "يلا بقى"]], ["eg", "على فكرة", "3ala fikra", "By the way", ["3a-fikra", "عفكره"]], ["lv", "فهمان علي؟", "fahmaan 3layyi?", "Get what I mean?", ["faahim 2aSdi", "فاهم قصدي", "faahim"]]],
  extra: ["Listen to two minutes of a fast Egyptian podcast or vlog and write down every glue word you hear.", "Shadow today's dialogues at 1x speed until you can keep up, then try to go faster.", "Ask your AI partner to talk fast for five minutes; only interrupt once."]
});

arDef(62, {
  title: "Sarcasm and irony",
  goal: "Recognise when someone means the opposite of what they say, and use a little sarcasm yourself.",
  targets: ["Spot sarcastic tone in both dialects", "Use sarcastic stock phrases: just what I needed, bravo", "Respond to sarcasm without taking offence", "Know when sarcasm is too much"],
  v: [
    ["just-needed", "Just what I needed!", "ده اللي كان ناقص!", "da illi kaan naa2iS!", "هيدا يلي كان ناقص!", "hayda yalli kaan naa2eS!", "Said when something else goes wrong."],
    ["bravo", "Well done! (sarcastic)", "برافو عليك!", "baraavo 3aleek!", "برافو عليك!", "braavo 3aleek!", "Tone decides whether it's praise or not."],
    ["what-to-me", "What's it to me?", "وأنا مالي؟", "w ana maali?", "وأنا شو خصني؟", "w ana shu khaSSni?", ""],
    ["obviously", "Oh, obviously (eye-roll)", "طبعا طبعا", "Tab3an Tab3an", "أكيد أكيد", "akiid akiid", ""],
    ["you-dont-say", "You don't say!", "لا والله؟", "la wallaahi?", "لا والله؟", "la walla?", ""],
    ["genius", "What a genius!", "يا عبقري!", "ya 3ab2ari!", "يا عبقري!", "ya 3ab2ari!", ""],
    ["wake-up", "Wake up! (get real)", "اصحى!", "iS7a!", "فيق!", "fii2!", ""],
    ["were-doomed", "We're done for", "رحنا في داهية", "ru7na fi daahya", "رحنا فيها", "ri7na fiiha", ""],
    ["sure-believe", "Sure, I totally believe you", "آه طبعا، مصدقك", "aah Tab3an, mSadda2ak", "إي أكيد، مصدقك", "ee akiid, mSadd2ak", ""],
    ["am-i-free", "Do I look like I've got time?", "هو أنا فاضي؟", "huwwa ana faaDi?", "مفكرني فاضي؟", "mfakkerni faaDi?", ""],
    ["how-nice", "How lovely (not)", "يا حلاوة!", "ya 7alaawa!", "يا حلو!", "ya 7ilu!", "Egyptian ya 7alaawa is very often sarcastic."],
    ["great-timing", "Perfect timing (not)", "جيت في وقتك", "geet fi wa2tak", "إجيت بوقتك", "jiit b-wa2tak", ""],
    ["thanks-lot", "Thanks a lot (ironic)", "كتر خيرك", "kattar kheerak", "كتر خيرك", "kattir kheerak", "Genuine or ironic: tone again."],
    ["joking-q", "Are you serious?!", "إنت بتتكلم جد؟!", "inta bititkallim gadd?!", "إنت عم تحكي جد؟!", "inte 3am ti7ki jadd?!", ""],
    ["no-big-deal", "Oh, no big deal (it is)", "ولا حاجة يعني", "wala 7aaga ya3ni", "ولا شي يعني", "wala shi ya3ni", ""]
  ],
  g: [
    ["Tone is everything", "baraavo 3aleek!, ya salaam!, kattar kheerak are praise or sarcasm depending on the melody: drawn out and flat = sarcastic. Listen to the dialogues twice: once for words, once for tone.",
      [["Oh wonderful, the power's off again", "يا سلام! النور قطع تاني — ya salaam! in-nuur 2aTa3 taani", "يا سلام! الكهربا قطعت كمان مرة — ya salaam! il-kahraba 2aTa3et kamaan marra"]]],
    ["Rhetorical questions", "huwwa ana faaDi? / mfakkerni faaDi? (am I free?), huwwa ana ba3mil eh? / shu ana 3am a3mel? (what do you think I'm doing?). They're not real questions.",
      [["Do you think I'm made of money?", "هو أنا بنك؟ — huwwa ana bank?", "مفكرني بنك؟ — mfakkerni bank?"]]],
    ["Answering sarcasm", "Laugh it off: hahaha, maashi ya 3ab2ari / ya 3ab2ari. Or turn it back: w inta ba2a? / w inte shu? (and what about you?).",
      [["OK genius, and what about you?", "ماشي يا عبقري، وإنت بقى؟ — maashi ya 3ab2ari, w inta ba2a?", "ماشي يا عبقري، وإنت شو؟ — maashi ya 3ab2ari, w inte shu?"]]]
  ],
  b: [
    ["The car broke down. Just what I needed!", ["il-3arabiyya 3iTlit. da illi kaan naa2iS", "العربيه عطلت ده اللي كان ناقص"], ["is-sayyaara t3aTTalet. hayda yalli kaan naa2eS", "السياره تعطلت هيدا يلي كان ناقص"], ["just-needed", "car-broke"]],
    ["What's it to me?", ["w ana maali", "وانا مالي"], ["w ana shu khaSSni", "وانا شو خصني"], ["what-to-me"]],
    ["Sure, I totally believe you.", ["aah Tab3an, mSadda2ak", "اه طبعا مصدقك"], ["ee akiid, mSadd2ak", "اي اكيد مصدقك"], ["sure-believe"]],
    ["Do I look like I've got time?", ["huwwa ana faaDi", "هو انا فاضي"], ["mfakkerni faaDi", "مفكرني فاضي"], ["am-i-free"]],
    ["Wake up! We're done for.", ["iS7a! ru7na fi daahya", "اصحى رحنا في داهيه"], ["fii2! ri7na fiiha", "فيق رحنا فيها"], ["wake-up", "were-doomed"]],
    ["Are you serious?!", ["inta bititkallim gadd", "انت بتتكلم جد"], ["inte 3am ti7ki jadd", "انت عم تحكي جد"], ["joking-q"]]
  ],
  scen: "Your AI partner is having a terrible day and is very sarcastic about everything. Work out what they really mean, play along with a bit of sarcasm yourself, then cheer them up.",
  sp: {
    eg: [
      ["يا سلام! المطر نزل وأنا من غير شمسية. يوم حلو أوي.", "ya salaam! il-maTar nizil w ana min gheer shamsiyya. yoom 7ilw awi.", "Oh wonderful! It's raining and I've no umbrella. What a great day.", ["da illi kaan naa2iS", "ده اللي كان ناقص", "ma3lesh", "معلش", "hahaha", "ههه"], "hahaha, da illi kaan naa2iS! ma3lesh, khud shamsiyyiti."],
      ["المدير قالي أشتغل يوم الجمعة. كتر خيره!", "il-mudiir 2alli ashtaghal yoom il-gum3a. kattar kheeru!", "The boss told me to work Friday. Thanks a lot to him!", ["bravo", "baraavo", "برافو", "huwwa", "هو", "faaDi", "فاضي"], "baraavo 3alee! huwwa faakir inn ma3andaksh 7ayaa?"],
      ["أنا هعمل دايت من بكرة.", "ana ha3mil dayet min bukra.", "I'm starting a diet tomorrow.", ["mSadda2ak", "مصدقك", "Tab3an", "طبعا", "la wallaahi", "لا والله"], "aah Tab3an, mSadda2ak! zayy il-usbuu3 illi faat?"],
      ["ممكن تساعدني أنقل الشقة النهارده؟", "mumkin tsaa3idni an2il ish-sha22a innahaarda?", "Can you help me move flat today?", ["faaDi", "فاضي", "huwwa ana", "هو انا", "ma3lesh", "معلش"], "huwwa ana faaDi? hahaha, bahazzar, haagi."],
      ["الامتحان كان سهل أوي... أخدت خمسة من عشرين.", "il-imti7aan kaan sahl awi... akhatt khamsa min 3ishriin.", "The exam was really easy... I got five out of twenty.", ["baraavo", "برافو", "ya 3ab2ari", "يا عبقري", "ma3lesh", "معلش"], "ya 3ab2ari! ma3lesh, il-marra ig-gayya a7san."]
    ],
    lv: [
      ["يا سلام! عم تشتي وأنا بلا شمسية. يوم كتير حلو.", "ya salaam! 3am tshatti w ana bala shamsiyye. yoom ktiir 7ilu.", "Oh wonderful! It's raining and I've no umbrella. What a great day.", ["hayda yalli kaan naa2eS", "هيدا يلي كان ناقص", "ma3leesh", "معليش", "hahaha", "ههه"], "hahaha, hayda yalli kaan naa2eS! ma3leesh, khood shamsiyti."],
      ["المدير قلي اشتغل يوم الجمعة. كتر خيرو!", "il-mudiir 2alli ishtighel yoom ij-jum3a. kattir kheiro!", "The boss told me to work Friday. Thanks a lot to him!", ["braavo", "برافو", "mfakker", "مفكر", "faaDi", "فاضي"], "braavo 3alee! mfakker inno ma 3andak 7ayaat?"],
      ["أنا رح اعمل دايت من بكرا.", "ana ra7 a3mel dayet min bukra.", "I'm starting a diet tomorrow.", ["mSadd2ak", "مصدقك", "akiid", "اكيد", "la walla", "لا والله"], "ee akiid, mSadd2ak! mitl ij-jim3a l-maaDye?"],
      ["فيك تساعدني انقل الشقة اليوم؟", "fiik tsaa3edni in2ol ish-sha22a il-yoom?", "Can you help me move flat today?", ["faaDi", "فاضي", "mfakkerni", "مفكرني", "ma3leesh", "معليش"], "mfakkerni faaDi? hahaha, 3am imza7, ra7 iiji."],
      ["الامتحان كان كتير سهل... أخدت خمسة من عشرين.", "il-imti7aan kaan ktiir sahl... akhadt khamse min 3ishriin.", "The exam was really easy... I got five out of twenty.", ["braavo", "برافو", "ya 3ab2ari", "يا عبقري", "ma3leesh", "معليش"], "ya 3ab2ari! ma3leesh, il-marra ij-jaaye a7san."]
    ]
  },
  li: {
    eg: ["A great day (not)", [
      ["Mona", "يا سلام! الأتوبيس فاتني، والموبايل فصل شحن. يوم تحفة!", "ya salaam! il-utubiis faatni, wil-mobaayl faSal sha7n. yoom tu7fa!", "Oh wonderful! I missed the bus and my phone died. What a day!"],
      ["Sam", "وأنا كمان المدير زعقلي. ده اللي كان ناقص.", "w ana kamaan il-mudiir za3a2li. da illi kaan naa2iS.", "And my boss shouted at me too. Just what I needed."],
      ["Mona", "برافو عليه! وإنت عملت إيه؟", "baraavo 3alee! w inta 3amalt eh?", "Well done him! And what did you do?"],
      ["Sam", "ولا حاجة يعني، نسيت ملف مهم في البيت بس.", "wala 7aaga ya3ni, nisiit malaff muhimm fil-beet bass.", "Oh, nothing much, I just forgot an important file at home."],
      ["Mona", "ولا حاجة؟ هههه، يا عبقري! رحنا في داهية إحنا الاتنين.", "wala 7aaga? hahaha, ya 3ab2ari! ru7na fi daahya i7na l-itneen.", "Nothing much? Haha, genius! We're both done for."],
      ["Sam", "يلا، تعالي نشرب قهوة. على الأقل القهوة مش بتزعق.", "yalla, ta3aali nishrab ahwa. 3ala l-a2all il-ahwa mish bitiz3a2.", "Come on, let's get a coffee. At least coffee doesn't shout."]
    ], [["Is Mona really having a great day?", ["No, she's being sarcastic", "Yes", "She doesn't say", "It's her birthday"]], ["What did Sam forget?", ["An important file", "His phone", "His keys", "His lunch"]], ["What's Sam's solution?", ["Get a coffee", "Go home", "Call the boss", "Take a taxi"]]]],
    lv: ["A great day (not)", [
      ["Lina", "يا سلام! الباص راح علي، والتلفون فصل. يوم بيجنن!", "ya salaam! il-baaS raa7 3layyi, wit-telefoon faSal. yoom bijannen!", "Oh wonderful! I missed the bus and my phone died. What a day!"],
      ["Sam", "وأنا كمان المدير صرخ علي. هيدا يلي كان ناقص.", "w ana kamaan il-mudiir Sarakh 3layyi. hayda yalli kaan naa2eS.", "And my boss shouted at me too. Just what I needed."],
      ["Lina", "برافو عليه! وإنت شو عملت؟", "braavo 3alee! w inte shu 3milt?", "Well done him! And what did you do?"],
      ["Sam", "ولا شي يعني، نسيت ملف مهم بالبيت بس.", "wala shi ya3ni, nsiit malaff mhimm bil-beet bass.", "Oh, nothing much, I just forgot an important file at home."],
      ["Lina", "ولا شي؟ هههه، يا عبقري! رحنا فيها نحنا التنين.", "wala shi? hahaha, ya 3ab2ari! ri7na fiiha ni7na t-tneen.", "Nothing much? Haha, genius! We're both done for."],
      ["Sam", "يلا، تعي نشرب قهوة. عالأقل القهوة ما بتصرخ.", "yalla, ta3i nishrab 2ahwe. 3al-a2all il-2ahwe ma btiSrokh.", "Come on, let's get a coffee. At least coffee doesn't shout."]
    ], [["\"yoom bijannen!\" here means…", ["What an awful day (sarcastic)", "What a great day", "What a crazy day", "What a long day"]], ["\"ri7na fiiha\" means…", ["We're done for", "We went in", "We're there", "We got it"]], ["What's Sam's solution?", ["Get a coffee", "Go home", "Call the boss", "Take a taxi"]]]]
  },
  pairs: [["Just what I needed", "da illi kaan naa2iS", "hayda yalli kaan naa2eS"], ["What's it to me?", "w ana maali?", "w ana shu khaSSni?"], ["Wake up!", "iS7a!", "fii2!"], ["We're done for", "ru7na fi daahya", "ri7na fiiha"], ["Do I look free?", "huwwa ana faaDi?", "mfakkerni faaDi?"], ["Sure, I believe you", "mSadda2ak", "mSadd2ak"], ["Are you serious?", "bititkallim gadd?", "3am ti7ki jadd?"], ["obviously", "Tab3an Tab3an", "akiid akiid"]],
  sounds: ["Sarcasm uses the same words as praise: listen for a flat, drawn-out tone.", "Egyptian huwwa ana…? opens many rhetorical questions.", "Wake up: Egyptian Si7i, Levantine fe2 (Day 58)."],
  sort: [["ده اللي كان ناقص", "da illi kaan naa2iS", "eg"], ["هيدا يلي كان ناقص", "hayda yalli kaan naa2eS", "lv"], ["وأنا مالي؟", "w ana maali?", "eg"], ["وأنا شو خصني؟", "w ana shu khaSSni?", "lv"], ["رحنا في داهية", "ru7na fi daahya", "eg"], ["رحنا فيها", "ri7na fiiha", "lv"], ["هو أنا فاضي؟", "huwwa ana faaDi?", "eg"], ["مفكرني فاضي؟", "mfakkerni faaDi?", "lv"], ["اصحى!", "iS7a!", "eg"], ["فيق!", "fii2!", "lv"]],
  sw: [["eg", "وأنا مالي؟", "w ana maali?", "What's it to me?", ["w ana shu khaSSni", "وانا شو خصني"]], ["eg", "هو أنا فاضي؟", "huwwa ana faaDi?", "Do I look free?", ["mfakkerni faaDi", "مفكرني فاضي"]], ["lv", "رحنا فيها", "ri7na fiiha", "We're done for", ["ru7na fi daahya", "رحنا في داهيه"]], ["lv", "فيق!", "fii2!", "Wake up!", ["iS7a", "اصحى"]], ["eg", "ده اللي كان ناقص", "da illi kaan naa2iS", "Just what I needed", ["hayda yalli kaan naa2eS", "هيدا يلي كان ناقص"]], ["lv", "عم تحكي جد؟", "3am ti7ki jadd?", "Are you serious?", ["bititkallim gadd", "بتتكلم جد"]]],
  extra: ["Say five sarcastic lines about your own day, then the same lines sincerely, and hear the difference.", "Ask your AI partner to be sarcastic and spot every time they mean the opposite.", "Watch a scene from an Egyptian comedy and count the sarcastic lines."]
});

arDef(64, {
  title: "Idioms pack 1",
  goal: "Understand and use the everyday idioms and proverbs that make speech colourful.",
  targets: ["Learn 12 idioms with their dialect versions", "Know which situations call for each one", "Use two idioms naturally in conversation", "Understand an idiom from context"],
  v: [
    ["two-birds", "Two birds with one stone", "عصفورين بحجر", "3aSfureen bi-7agar", "عصفورين بحجر", "3aSfuurein b-7ajar", ""],
    ["stubborn", "He's so stubborn", "دماغه ناشفة", "dimaaghu nashfa", "راسه يابس", "raaso yaabes", "Egyptian \"his brain is dry\", Levantine \"his head is dry\"."],
    ["gladly", "Gladly / with pleasure", "من عينيا", "min 3enayya", "على راسي", "3a-raasi", "\"From my eyes\" / \"on my head\": I'd be delighted."],
    ["kind-heart", "He's got a heart of gold", "قلبه أبيض", "2albu abyaD", "قلبه أبيض", "2albo abyaD", "Literally \"his heart is white\"."],
    ["rude-tongue", "He's got a sharp tongue", "لسانه طويل", "lisaanu Tawiil", "لسانه طويل", "lsaano Tawiil", ""],
    ["fooled-me", "He conned me", "ضحك عليا", "Di7ik 3alayya", "ضحك علي", "Di7ek 3layyi", "\"He laughed on me.\""],
    ["wasta", "Connections / pulling strings", "واسطة", "wasTa", "واسطة", "waasTa", "Who you know matters, everywhere."],
    ["teamwork", "You can't do it alone", "إيد لوحدها ما تسقفش", "iid li-wa7daha matsa22afsh", "إيد وحدة ما بتزقف", "iid wa7de ma btza22if", "\"One hand can't clap.\""],
    ["mothers-eye", "Beauty is in the eye of the (mother)", "القرد في عين أمه غزال", "il-2ird fi 3een ummu ghazaal", "القرد بعين إمه غزال", "il-2ird b-3ein immo ghazaal", "\"To his mother, a monkey is a gazelle.\""],
    ["delay-good", "Every delay is for the best", "كل تأخيرة فيها خيرة", "kull ta2khiira fiiha khiira", "كل تأخيرة فيها خيرة", "kill ta2khiira fiiha khiira", ""],
    ["out-sight", "Out of sight, out of mind", "البعيد عن العين بعيد عن القلب", "il-bi3iid 3an il-3een bi3iid 3an il-2alb", "البعيد عن العين بعيد عن القلب", "il-b3iid 3an il-3ein b3iid 3an il-2alb", ""],
    ["patience", "Patience pays off", "الصبر مفتاح الفرج", "iS-Sabr muftaa7 il-farag", "الصبر مفتاح الفرج", "iS-Sabr muftaa7 il-faraj", "\"Patience is the key to relief.\" Egyptian g, Levantine j."],
    ["on-my-eye", "No problem, consider it done", "على عيني وراسي", "3ala 3eeni w raasi", "على عيني وراسي", "3a-3eeni w raasi", ""],
    ["heavy-hand", "He spends freely / generous", "إيده فرطة", "iidu farTa", "إيدو مبخوشة", "iido mabkhuushe", "Egyptian \"his hand is loose\", Levantine \"his hand has a hole\"."]
  ],
  g: [
    ["Idioms change pronouns", "Body idioms take the right ending: dimaaghi / dimaaghak / dimaaghha nashfa; raasi / raasak / raasa yaabes.",
      [["She's so stubborn", "دماغها ناشفة — dimaaghha nashfa", "راسها يابس — raasa yaabes"]]],
    ["Proverbs are quoted whole", "Proverbs stay fixed: you drop them as a comment. Start with: zayy ma bi2uulu… / mitl ma bi2uulu… (as they say…).",
      [["As they say, patience pays off", "زي ما بيقولوا، الصبر مفتاح الفرج — zayy ma bi2uulu, iS-Sabr muftaa7 il-farag", "متل ما بيقولوا، الصبر مفتاح الفرج — mitl ma bi2uulu, iS-Sabr muftaa7 il-faraj"]]],
    ["Accepting a request with style", "Instead of maashi: min 3enayya (Egypt), 3a-raasi (Levant), or 3ala 3eeni w raasi (both). It makes the other person feel valued.",
      [["Can you help me? — With pleasure!", "ممكن تساعدني؟ — من عينيا! (mumkin tsaa3idni? — min 3enayya!)", "فيك تساعدني؟ — على راسي! (fiik tsaa3edni? — 3a-raasi!)"]]]
  ],
  b: [
    ["He's so stubborn!", ["dimaaghu nashfa", "دماغه ناشفه"], ["raaso yaabes", "راسه يابس", "راسو يابس"], ["stubborn"]],
    ["With pleasure!", ["min 3enayya", "من عينيا"], ["3a-raasi", "على راسي"], ["gladly"]],
    ["He's got a heart of gold.", ["2albu abyaD", "قلبه ابيض"], ["2albo abyaD", "قلبه ابيض"], ["kind-heart"]],
    ["The shop conned me.", ["il-ma7all Di7ik 3alayya", "المحل ضحك عليا"], ["il-ma7all Di7ek 3layyi", "المحل ضحك علي"], ["fooled-me"]],
    ["Two birds with one stone!", ["3aSfureen bi-7agar", "عصفورين بحجر"], ["3aSfuurein b-7ajar", "عصفورين بحجر"], ["two-birds"]],
    ["As they say, every delay is for the best.", ["zayy ma bi2uulu, kull ta2khiira fiiha khiira", "زي ما بيقولوا كل تأخيره فيها خيره"], ["mitl ma bi2uulu, kill ta2khiira fiiha khiira", "متل ما بيقولوا كل تأخيره فيها خيره"], ["delay-good"]]
  ],
  scen: "Chat with your AI partner about people and situations in your life, and drop in at least four idioms where they fit. They'll use idioms too: guess what each one means from context.",
  sp: {
    eg: [
      ["أبويا مش عايز يغير رأيه أبدا.", "abuuya mish 3aayiz yighayyar ra2yu abadan.", "My dad never wants to change his mind.", ["dimaaghu nashfa", "دماغه ناشفه", "nashfa", "ناشفه"], "dimaaghu nashfa zayy kull il-abbahaat!"],
      ["ممكن تجيبلي قهوة وإنت راجع؟", "mumkin tgibli ahwa w inta raagi3?", "Can you bring me a coffee on your way back?", ["min 3enayya", "من عينيا", "3ala 3eeni", "على عيني"], "min 3enayya!"],
      ["الطيارة اتأخرت وقابلت صاحبي القديم في المطار!", "iT-Tayyaara it2akhkharit w 2aabilt Saa7bi il-2adiim fil-maTaar!", "My flight was delayed and I met my old friend at the airport!", ["kull ta2khiira", "كل تأخيره", "khiira", "خيره"], "shuft? kull ta2khiira fiiha khiira!"],
      ["إزاي لقى الشغل ده بسرعة كده؟", "izzaay li2i ish-shughl da bi-sur3a kida?", "How did he find this job so fast?", ["wasTa", "واسطه"], "akiid bil-wasTa!"],
      ["كريم دايما بيساعد الناس.", "Kariim dayman biysaa3id in-naas.", "Kariim always helps people.", ["2albu abyaD", "قلبه ابيض", "gada3", "جدع"], "aywa, 2albu abyaD w gada3 awi."]
    ],
    lv: [
      ["بيي ما بدو يغير رأيه أبدا.", "bayyi ma baddo yghayyer ra2yo abadan.", "My dad never wants to change his mind.", ["raaso yaabes", "راسه يابس", "yaabes", "يابس"], "raaso yaabes mitl kill il-bayyaat!"],
      ["فيك تجبلي قهوة وإنت راجع؟", "fiik tjibli 2ahwe w inte raaje3?", "Can you bring me a coffee on your way back?", ["3a-raasi", "على راسي", "3a-3eeni", "على عيني"], "3a-raasi!"],
      ["الطيارة تأخرت وشفت رفيقي القديم بالمطار!", "iT-Tayyaara t2akhkharet w shift rfii2i il-2adiim bil-maTaar!", "My flight was delayed and I met my old friend at the airport!", ["kill ta2khiira", "كل تأخيره", "khiira", "خيره"], "shift? kill ta2khiira fiiha khiira!"],
      ["كيف لقى هالشغل بهالسرعة؟", "kiif la2a hash-shighl b-has-sur3a?", "How did he find this job so fast?", ["waasTa", "واسطه"], "akiid bil-waasTa!"],
      ["رامي دايما بيساعد الناس.", "Raami dayman bisaa3ed in-naas.", "Raami always helps people.", ["2albo abyaD", "قلبه ابيض", "aadami", "ادمي"], "ee, 2albo abyaD w ktiir aadami."]
    ]
  },
  li: {
    eg: ["The stubborn uncle", [
      ["Mona", "خالي دماغه ناشفة! مش عايز يبيع العربية القديمة.", "khaali dimaaghu nashfa! mish 3aayiz yibii3 il-3arabiyya il-2adiima.", "My uncle is so stubborn! He won't sell his old car."],
      ["Sam", "ما هو كل واحد بيحب حاجته. القرد في عين أمه غزال!", "ma huwwa kull waa7id bi7ibb 7agtu. il-2ird fi 3een ummu ghazaal!", "Well, everyone loves their own things. Beauty's in the eye of the beholder!"],
      ["Mona", "هههه، بس العربية دي ضحكت عليه، كل يوم بتعطل.", "hahaha, bass il-3arabiyya di Di7kit 3alee, kull yoom bit3aTTal.", "Haha, but that car has conned him, it breaks down every day."],
      ["Sam", "طب ما تكلميه إنتي وأمك سوا؟ إيد لوحدها ما تسقفش.", "Tab ma tkallimiih inti w ummik sawa? iid li-wa7daha matsa22afsh.", "Why don't you and your mum talk to him together? One hand can't clap."],
      ["Mona", "فكرة! ونعزمه على الغدا كمان، عصفورين بحجر.", "fikra! w ni3zimu 3al-ghada kamaan, 3aSfureen bi-7agar.", "Good idea! And we'll invite him to lunch too, two birds with one stone."],
      ["Sam", "بالظبط. والصبر مفتاح الفرج!", "bi-ZZabT. wiS-Sabr muftaa7 il-farag!", "Exactly. And patience pays off!"]
    ], [["What won't the uncle do?", ["Sell his old car", "Buy a new house", "Visit the family", "Stop smoking"]], ["What does \"iid li-wa7daha matsa22afsh\" mean here?", ["Do it together", "Don't hit him", "Give up", "Clap for him"]], ["What's the \"two birds\"?", ["Talk to him and have lunch", "Sell the car and buy another", "Visit him twice", "Call and text"]]]],
    lv: ["The stubborn uncle", [
      ["Lina", "خالي راسه يابس! ما بدو يبيع السيارة القديمة.", "khaali raaso yaabes! ma baddo ybii3 is-sayyaara il-2adiime.", "My uncle is so stubborn! He won't sell his old car."],
      ["Sam", "ما كل واحد بيحب غراضه. القرد بعين إمه غزال!", "ma kill wa7ad bi7ibb ghraaDo. il-2ird b-3ein immo ghazaal!", "Well, everyone loves their own things. Beauty's in the eye of the beholder!"],
      ["Lina", "هههه، بس هالسيارة ضحكت عليه، كل يوم بتتعطل.", "hahaha, bass has-sayyaara Di7ket 3alee, kill yoom btit3aTTal.", "Haha, but that car has conned him, it breaks down every day."],
      ["Sam", "طيب ليش ما تحكي معه إنتي وإمك سوا؟ إيد وحدة ما بتزقف.", "Tayyeb leesh ma ti7ki ma3o inti w immik sawa? iid wa7de ma btza22if.", "Why don't you and your mum talk to him together? One hand can't clap."],
      ["Lina", "فكرة! ومنعزمه عالغدا كمان، عصفورين بحجر.", "fikra! w mni3zmo 3al-ghada kamaan, 3aSfuurein b-7ajar.", "Good idea! And we'll invite him to lunch too, two birds with one stone."],
      ["Sam", "بالزبط. والصبر مفتاح الفرج!", "bizZabT. wiS-Sabr muftaa7 il-faraj!", "Exactly. And patience pays off!"]
    ], [["\"raaso yaabes\" means…", ["He's stubborn", "He's bald", "He's tired", "He's clever"]], ["\"Di7ket 3alee\" here means…", ["It conned him", "It made him laugh", "It laughed at him", "It pleased him"]], ["What's the \"two birds\"?", ["Talk to him and have lunch", "Sell the car and buy another", "Visit him twice", "Call and text"]]]]
  },
  pairs: [["stubborn", "dimaaghu nashfa", "raaso yaabes"], ["With pleasure", "min 3enayya", "3a-raasi"], ["One hand can't clap", "iid li-wa7daha matsa22afsh", "iid wa7de ma btza22if"], ["generous / spends freely", "iidu farTa", "iido mabkhuushe"], ["as they say", "zayy ma bi2uulu", "mitl ma bi2uulu"], ["my stuff", "7agti", "ghraaDi"], ["relief", "farag", "faraj"], ["stone", "7agar", "7ajar"]],
  sounds: ["Many proverbs are shared; only the sounds change (g / j, u / o).", "Levantine ghraaD = things, stuff; Egyptian 7agaat.", "Accepting with style: Egyptian min 3enayya, Levantine 3a-raasi."],
  sort: [["دماغه ناشفة", "dimaaghu nashfa", "eg"], ["راسه يابس", "raaso yaabes", "lv"], ["من عينيا", "min 3enayya", "eg"], ["على راسي", "3a-raasi", "lv"], ["ما تسقفش", "matsa22afsh", "eg"], ["ما بتزقف", "ma btza22if", "lv"], ["زي ما بيقولوا", "zayy ma bi2uulu", "eg"], ["متل ما بيقولوا", "mitl ma bi2uulu", "lv"], ["حاجته", "7agtu", "eg"], ["غراضه", "ghraaDo", "lv"]],
  sw: [["eg", "دماغه ناشفة", "dimaaghu nashfa", "He's stubborn", ["raaso yaabes", "راسه يابس", "راسو يابس"]], ["eg", "من عينيا", "min 3enayya", "With pleasure", ["3a-raasi", "على راسي"]], ["lv", "إيد وحدة ما بتزقف", "iid wa7de ma btza22if", "One hand can't clap", ["iid li-wa7daha matsa22afsh", "ايد لوحدها ما تسقفش"]], ["lv", "متل ما بيقولوا", "mitl ma bi2uulu", "As they say", ["zayy ma bi2uulu", "زي ما بيقولوا"]], ["eg", "ضحك عليا", "Di7ik 3alayya", "He conned me", ["Di7ek 3layyi", "ضحك علي"]], ["lv", "غراضي", "ghraaDi", "My stuff", ["7agti", "حاجتي", "7agaati"]]],
  extra: ["Use three idioms in real conversation today (with your AI partner if no one else).", "Match each idiom to a real person or situation in your life.", "Ask your AI partner for three more Egyptian and three more Levantine idioms."]
});

arDef(65, {
  title: "Unfamiliar topics: talking around words you don't know",
  goal: "Never get stuck: describe the thing, the person or the place when the word won't come.",
  targets: ["Use \"the thing that…\", \"the person who…\", \"the place where…\"", "Describe by use, shape, material and opposites", "Ask \"what do you call…?\"", "Keep the conversation flowing while you search"],
  v: [
    ["what-call", "What do you call…?", "اسمه إيه …؟", "ismu eh …?", "شو اسمو …؟", "shu ismo …?", ""],
    ["thing-that", "The thing that…", "الحاجة اللي …", "il-7aaga illi …", "الشي يلي …", "ish-shi yalli …", ""],
    ["person-who", "The guy who…", "الراجل اللي …", "ir-raagil illi …", "الزلمة يلي …", "iz-zalame yalli …", ""],
    ["place-where", "The place where…", "المكان اللي …", "il-makaan illi …", "المحل يلي …", "il-ma7all yalli …", ""],
    ["thingy", "Thingy / whatsit", "البتاع", "il-bitaa3", "الشغلة", "ish-shaghle", "Lifesavers. Feminine Egyptian: il-bita3a."],
    ["use-it-for", "You use it to…", "بتستعمله عشان …", "bitista3milu 3ashaan …", "بتستعملو لـ …", "btista3mlo la- …", ""],
    ["kind-of", "It's a kind of…", "نوع من …", "noo3 min …", "نوع من …", "noo3 min …", ""],
    ["something-like", "Something like that", "حاجة زي كده", "7aaga zayy kida", "شي متل هيك", "shi mitl heek", ""],
    ["forgot-word", "I've forgotten the word", "نسيت الكلمة", "nisiit il-kilma", "نسيت الكلمة", "nsiit il-kilme", ""],
    ["tip-tongue", "It's on the tip of my tongue", "على طرف لساني", "3ala Taraf lisaani", "عطرف لساني", "3a-Taraf lsaani", ""],
    ["how-say", "How do you say … in Arabic?", "إزاي تقول … بالعربي؟", "izzaay t2uul … bil-3arabi?", "كيف بتقول … بالعربي؟", "kiif bt2uul … bil-3arabi?", ""],
    ["opposite-of", "The opposite of…", "عكس …", "3aks …", "عكس …", "3aks …", ""],
    ["find-it-in", "You find it in…", "بتلاقيه في …", "bitla2iih fi …", "بتلاقيه بـ …", "btla2ii b- …", ""],
    ["made-of", "It's made of…", "معمول من …", "ma3muul min …", "معمول من …", "ma3muul min …", ""],
    ["understand-me", "Do you know what I mean?", "فاهم قصدي؟", "faahim 2aSdi?", "فهمان علي؟", "fahmaan 3layyi?", ""]
  ],
  g: [
    ["Relative clauses: illi / yalli", "illi (Egypt) / yalli (Levant) + sentence: il-7aaga illi bitiftaH biiha il-izaaza / ish-shi yalli btifta7 fii il-2anniine (the thing you open the bottle with = a bottle opener).",
      [["The person who fixes cars", "الراجل اللي بيصلح العربيات — ir-raagil illi biySalla7 il-3arabiyyaat", "الزلمة يلي بيصلح السيارات — iz-zalame yalli biSalle7 is-sayyaaraat"]]],
    ["Describe in four ways", "Use: what it's for (bitista3milu 3ashaan / btista3mlo la-), what it's like (zayy / mitl), what it's made of (ma3muul min), and its opposite (3aks).",
      [["It's like a chair, but long, you sleep on it", "زي الكرسي بس طويل، بتنام عليه — zayy il-kursi bass Tawiil, bitnaam 3alee", "متل الكرسي بس طويل، بتنام عليه — mitl il-kirsi bass Tawiil, btnaam 3alee"]]],
    ["Fill the silence", "While you search: ismu eh… il-bitaa3… / shu ismo… ish-shaghle… Everyone does it, natives included.",
      [["Pass me the... whatsit... the thing you cut with", "إديني البتاع... اللي بنقطع بيه — iddiini il-bitaa3... illi bin2aTTa3 bii", "عطيني الشغلة... يلي منقطع فيها — 3Tiini ish-shaghle... yalli mn2aTTe3 fiiha"]]]
  ],
  b: [
    ["What do you call the thing you open the door with?", ["ismu eh il-7aaga illi bitiftaH biiha il-baab", "اسمه ايه الحاجه اللي بتفتح بيها الباب"], ["shu ismo ish-shi yalli btifta7 fii il-baab", "شو اسمو الشي يلي بتفتح فيه الباب"], ["what-call", "thing-that"]],
    ["The guy who works at the bank.", ["ir-raagil illi biyishtaghal fil-bank", "الراجل اللي بيشتغل في البنك"], ["iz-zalame yalli bishtighel bil-bank", "الزلمه يلي بيشتغل بالبنك"], ["person-who"]],
    ["It's on the tip of my tongue!", ["3ala Taraf lisaani", "على طرف لساني"], ["3a-Taraf lsaani", "عطرف لساني"], ["tip-tongue"]],
    ["Something like that.", ["7aaga zayy kida", "حاجه زي كده"], ["shi mitl heek", "شي متل هيك"], ["something-like"]],
    ["Pass me the thingy.", ["iddiini il-bitaa3", "اديني البتاع"], ["3Tiini ish-shaghle", "عطيني الشغله"], ["thingy"]],
    ["Do you know what I mean?", ["faahim 2aSdi", "فاهم قصدي"], ["fahmaan 3layyi", "فهمان علي"], ["understand-me"]]
  ],
  scen: "Play \"describe it\": your AI partner gives you objects, jobs and places you probably don't know the Arabic for (a stapler, a plumber, a pharmacy queue, a dishwasher). Describe each one in dialect until they guess it. Then swap.",
  sp: {
    eg: [
      ["اشرحلي \"dishwasher\" من غير ما تقول الكلمة.", "ishra7li ''dishwasher'' min gheer ma t2uul il-kilma.", "Explain \"dishwasher\" without saying the word.", ["il-7aaga illi", "الحاجه اللي", "il-bitaa3", "البتاع", "bitighsil", "بتغسل", "il-aTbaa2", "الاطباق"], "di il-7aaga illi bitighsil il-aTbaa2 lew7daha fil-maTbakh."],
      ["طب \"plumber\"؟", "Tab ''plumber''?", "What about \"plumber\"?", ["ir-raagil illi", "الراجل اللي", "biySalla7", "بيصلح", "il-mayya", "الميه"], "ir-raagil illi biySalla7 il-mawasiir lamma il-mayya tinzil."],
      ["و\"library\"؟", "w ''library''?", "And \"library\"?", ["il-makaan illi", "المكان اللي", "kutub", "كتب", "bitista3ir", "بتستعير"], "il-makaan illi fiih kutub kitiir w bitista3ir minnu."],
      ["إيه اسم ده بالعربي؟ \"stapler\".", "eh ism da bil-3arabi? ''stapler''.", "What's this in Arabic? \"stapler\".", ["mish 3aarif", "مش عارف", "il-bitaa3", "البتاع", "bitista3milu", "بتستعمله", "il-wara2", "الورق"], "mish 3aarif ismu, bass da il-bitaa3 illi bitista3milu 3ashaan tilza2 il-wara2."],
      ["فاهم قصدي؟", "faahim 2aSdi?", "Know what I mean?", ["faahim", "فاهم", "aywa", "ايوه", "zayy", "زي", "ya3ni", "يعني"], "aywa faahim, ya3ni 7aaga zayy kida."]
    ],
    lv: [
      ["اشرحلي \"dishwasher\" بلا ما تقول الكلمة.", "shra7li ''dishwasher'' bala ma t2uul il-kilme.", "Explain \"dishwasher\" without saying the word.", ["ish-shi yalli", "الشي يلي", "ish-shaghle", "الشغله", "btighsel", "بتغسل", "is-S7uun", "الصحون"], "hayda ish-shi yalli btighsel iS-S7uun la-7aala bil-maTbakh."],
      ["طيب \"plumber\"؟", "Tayyeb ''plumber''?", "What about \"plumber\"?", ["iz-zalame yalli", "الزلمه يلي", "biSalle7", "بيصلح", "il-mayy", "المي"], "iz-zalame yalli biSalle7 l-qasaliin lamma tinzal il-mayy."],
      ["و\"library\"؟", "w ''library''?", "And \"library\"?", ["il-ma7all yalli", "المحل يلي", "kutob", "كتب", "btista3ir", "بتستعير"], "il-ma7all yalli fii kutob ktiir w btista3ir minno."],
      ["شو اسم هيدا بالعربي؟ \"stapler\".", "shu ism hayda bil-3arabi? ''stapler''.", "What's this in Arabic? \"stapler\".", ["ma ba3ref", "ما بعرف", "ish-shaghle", "الشغله", "btista3mla", "بتستعملها", "il-wara2", "الورق"], "ma ba3ref ismo, bass hayde ish-shaghle yalli btista3mla la-tluz2 il-wara2."],
      ["فهمان علي؟", "fahmaan 3layyi?", "Know what I mean?", ["fahmaan", "فهمان", "ee", "اي", "mitl", "متل", "ya3ni", "يعني"], "ee fahmaan, ya3ni shi mitl heek."]
    ]
  },
  li: {
    eg: ["At the hardware shop", [
      ["Sam", "لو سمحت، عايز... اسمه إيه... البتاع اللي بتعلق بيه الصور على الحيطة.", "law sama7t, 3aayiz... ismu eh... il-bitaa3 illi bit3alla2 bii iS-Suwar 3al-7eeTa.", "Excuse me, I want... what's it called... the thing you hang pictures on the wall with."],
      ["Shopkeeper", "مسمار؟", "musmaar?", "A nail?"],
      ["Sam", "لأ، مش مسمار. حاجة زي كده، بس بلاستيك وبتلزق.", "la2, mish musmaar. 7aaga zayy kida, bass blastik w bitilza2.", "No, not a nail. Something like that, but plastic and it sticks."],
      ["Shopkeeper", "آه! الشماعة اللي بتلزق. اتفضل.", "aah! ish-shammaa3a illi bitilza2. itfaDDal.", "Ah! A sticky hook. Here you go."],
      ["Sam", "هي دي! وكمان الراجل اللي بيصلح الحنفية، تعرف حد؟", "hiyya di! w kamaan ir-raagil illi biySalla7 il-7anafiyya, ti3raf 7add?", "That's it! And also the guy who fixes taps, do you know anyone?"],
      ["Shopkeeper", "السباك؟ آه، عم سيد، ساكن في الشارع ده.", "is-sabbaak? aah, 3amm Sayyid, saakin fish-shaari3 da.", "A plumber? Yes, Mr Sayyid, he lives on this street."]
    ], [["What did Sam want first?", ["A sticky hook", "A nail", "A hammer", "A picture frame"]], ["What's a sabbaak?", ["A plumber", "An electrician", "A painter", "A builder"]], ["How did Sam describe the plumber?", ["The guy who fixes taps", "The man with tools", "The neighbour", "The water man"]]]],
    lv: ["At the hardware shop", [
      ["Sam", "لو سمحت، بدي... شو اسمو... الشغلة يلي بتعلق فيها الصور عالحيط.", "law sama7t, baddi... shu ismo... ish-shaghle yalli bit3alle2 fiiha iS-Suwar 3al-7eeT.", "Excuse me, I want... what's it called... the thing you hang pictures on the wall with."],
      ["Shopkeeper", "مسمار؟", "mismaar?", "A nail?"],
      ["Sam", "لا، مش مسمار. شي متل هيك، بس بلاستيك وبتلزق.", "la2, mish mismaar. shi mitl heek, bass blastik w btilza2.", "No, not a nail. Something like that, but plastic and it sticks."],
      ["Shopkeeper", "آه! العلاقة يلي بتلزق. تفضل.", "aah! il-3allaa2a yalli btilza2. tfaDDal.", "Ah! A sticky hook. Here you go."],
      ["Sam", "هيدي هي! وكمان الزلمة يلي بيصلح الحنفية، بتعرف حدا؟", "hayde hiyye! w kamaan iz-zalame yalli biSalle7 il-7anafiyye, bta3ref 7ada?", "That's it! And also the guy who fixes taps, do you know anyone?"],
      ["Shopkeeper", "السمكري؟ إي، أبو جورج، ساكن بهالشارع.", "is-samkari? ee, abu Joorj, saaken b-hash-shaare3.", "A plumber? Yes, Abu George, he lives on this street."]
    ], [["What did Sam want first?", ["A sticky hook", "A nail", "A hammer", "A picture frame"]], ["Levantine \"is-samkari\" is…", ["A plumber", "An electrician", "A painter", "A builder"]], ["\"ish-shaghle yalli…\" means…", ["The thing that…", "The job that…", "The shop that…", "The man who…"]]]]
  },
  pairs: [["What's it called?", "ismu eh?", "shu ismo?"], ["the thing that", "il-7aaga illi", "ish-shi yalli"], ["the guy who", "ir-raagil illi", "iz-zalame yalli"], ["the place where", "il-makaan illi", "il-ma7all yalli"], ["thingy", "il-bitaa3", "ish-shaghle"], ["something like that", "7aaga zayy kida", "shi mitl heek"], ["plumber", "sabbaak", "samkari"], ["wall", "7eeTa", "7eeT"]],
  sounds: ["il-bitaa3 (Egypt) and ish-shaghle (Levant): your rescue words.", "Relative \"that / who\": illi vs yalli.", "7aaga (thing) is Egyptian; shi is Levantine."],
  sort: [["البتاع", "il-bitaa3", "eg"], ["الشغلة", "ish-shaghle", "lv"], ["الحاجة اللي", "il-7aaga illi", "eg"], ["الشي يلي", "ish-shi yalli", "lv"], ["الراجل اللي", "ir-raagil illi", "eg"], ["الزلمة يلي", "iz-zalame yalli", "lv"], ["اسمه إيه؟", "ismu eh?", "eg"], ["شو اسمو؟", "shu ismo?", "lv"], ["حاجة زي كده", "7aaga zayy kida", "eg"], ["شي متل هيك", "shi mitl heek", "lv"]],
  sw: [["eg", "البتاع", "il-bitaa3", "The thingy", ["ish-shaghle", "الشغله"]], ["eg", "الحاجة اللي", "il-7aaga illi", "The thing that", ["ish-shi yalli", "الشي يلي"]], ["lv", "الزلمة يلي", "iz-zalame yalli", "The guy who", ["ir-raagil illi", "الراجل اللي"]], ["lv", "شو اسمو؟", "shu ismo?", "What's it called?", ["ismu eh", "اسمه ايه"]], ["eg", "حاجة زي كده", "7aaga zayy kida", "Something like that", ["shi mitl heek", "شي متل هيك"]], ["lv", "المحل يلي", "il-ma7all yalli", "The place where", ["il-makaan illi", "المكان اللي"]]],
  extra: ["Pick ten objects around you whose Arabic you don't know. Describe each one in dialect.", "Play \"describe it\" with your AI partner for ten minutes without using English.", "Note the words you described today and look up five of them afterwards."]
});

arDef(66, {
  title: "Debate: defending your opinion",
  goal: "Hold your ground in a real argument: make your case, give evidence, interrupt politely and concede gracefully.",
  targets: ["State and defend a position with reasons and examples", "Interrupt and refuse interruption: let me finish", "Challenge: prove it, that's not logical, you're exaggerating", "Concede: you've convinced me / I see your point, but…"],
  v: [
    ["let-finish", "Let me finish", "سيبني أكمل", "sibni akammil", "خليني كمل", "khalliini kammel", ""],
    ["not-listening", "You're not listening to me", "إنت مش بتسمعني", "inta mish bitisma3ni", "إنت ما عم تسمعني", "inte ma 3am tisma3ni", ""],
    ["not-point", "That's not the point", "مش ده الموضوع", "mish da il-mawDuu3", "مش هيدا الموضوع", "mish hayda il-mawDuu3", ""],
    ["for-example", "For example", "مثلا", "masalan", "مثلا", "masalan", ""],
    ["the-proof", "And the proof is…", "والدليل إن …", "wid-daliil inn …", "والدليل إنو …", "wid-daliil inno …", ""],
    ["not-logical", "That's not logical", "ده مش منطقي", "da mish manTi2i", "هيدا مش منطقي", "hayda mish manTi2i", ""],
    ["exaggerating", "You're exaggerating", "إنت بتبالغ", "inta bitbaalagh", "إنت عم تبالغ", "inte 3am tbaalegh", ""],
    ["who-said", "Who said that?", "مين قال كده؟", "miin 2aal kida?", "مين قال هيك؟", "miin 2aal heek?", ""],
    ["on-contrary", "On the contrary", "بالعكس", "bil-3aks", "بالعكس", "bil-3aks", ""],
    ["i-see-point", "I see your point, but…", "فاهم وجهة نظرك، بس …", "faahim wughit naZarak, bass …", "فاهم وجهة نظرك، بس …", "faahem wijhet naZarak, bass …", "Egyptian g in wugha, Levantine j in wijhe."],
    ["convinced-me", "You've convinced me", "إقنعتني", "a2na3tini", "قنعتني", "2na3tni", ""],
    ["im-sure", "I'm completely sure", "أنا متأكد مية في المية", "ana mit2akkid miyya fil-miyya", "أنا متأكد مية بالمية", "ana m2akkad miyye bil-miyye", ""],
    ["fact-is", "The truth is…", "الحقيقة إن …", "il-7a2ii2a inn …", "الحقيقة إنو …", "il-7a2ii2a inno …", ""],
    ["lets-agree", "Let's agree that…", "خلينا نتفق إن …", "khalliina nittifi2 inn …", "خلينا نتفق إنو …", "khalliina nittfe2 inno …", ""],
    ["fair-enough", "Fair enough", "ماشي، عندك حق", "maashi, 3andak 7a22", "ماشي، معك حق", "maashi, ma3ak 7a22", ""]
  ],
  g: [
    ["Structure of an argument", "Claim (ana shaayif inn / bZunn inno) + reason (3ashaan / la2anno) + example (masalan…) + proof (wid-daliil inn / inno…). Then invite: eh ra2yak? / shu ra2yak?",
      [["I think public transport is better, because it's cheaper, for example the metro", "أنا شايف إن المواصلات أحسن عشان أرخص، مثلا المترو — ana shaayif inn il-muwaSlaat a7san 3ashaan arkhaS, masalan il-metro", "بظن إنو النقل العام أحسن لأنو أرخص، مثلا الباص — bZunn inno in-na2l il-3aamm a7san la2anno arkhaS, masalan il-baaS"]]],
    ["Interrupting and holding the floor", "To interrupt: ma3lesh, bass… / ma3leesh, bass… To keep your turn: sibni akammil! / khalliini kammel! Soften with law sama7t.",
      [["Sorry, but let me finish", "معلش، بس سيبني أكمل — ma3lesh, bass sibni akammil", "معليش، بس خليني كمل — ma3leesh, bass khalliini kammel"]]],
    ["Conceding gracefully", "faahim wughit naZarak, bass… (partial), maashi, 3andak 7a22 / ma3ak 7a22 (fair enough), a2na3tini / 2na3tni (you've convinced me).",
      [["OK, you've convinced me, but only a little", "ماشي، إقنعتني، بس شوية — maashi, a2na3tini, bass shwayya", "ماشي، قنعتني، بس شوي — maashi, 2na3tni, bass shway"]]]
  ],
  b: [
    ["Let me finish, you're not listening to me!", ["sibni akammil, inta mish bitisma3ni", "سيبني اكمل انت مش بتسمعني"], ["khalliini kammel, inte ma 3am tisma3ni", "خليني كمل انت ما عم تسمعني"], ["let-finish", "not-listening"]],
    ["That's not logical, you're exaggerating.", ["da mish manTi2i, inta bitbaalagh", "ده مش منطقي انت بتبالغ"], ["hayda mish manTi2i, inte 3am tbaalegh", "هيدا مش منطقي انت عم تبالغ"], ["not-logical", "exaggerating"]],
    ["I see your point, but on the contrary…", ["faahim wughit naZarak, bass bil-3aks", "فاهم وجهة نظرك بس بالعكس"], ["faahem wijhet naZarak, bass bil-3aks", "فاهم وجهة نظرك بس بالعكس"], ["i-see-point", "on-contrary"]],
    ["Who said that? That's not the point.", ["miin 2aal kida? mish da il-mawDuu3", "مين قال كده مش ده الموضوع"], ["miin 2aal heek? mish hayda il-mawDuu3", "مين قال هيك مش هيدا الموضوع"], ["who-said", "not-point"]],
    ["OK, you've convinced me.", ["maashi, a2na3tini", "ماشي اقنعتني"], ["maashi, 2na3tni", "ماشي قنعتني"], ["convinced-me"]],
    ["The truth is, I'm completely sure.", ["il-7a2ii2a inn ana mit2akkid miyya fil-miyya", "الحقيقه ان انا متأكد ميه في الميه"], ["il-7a2ii2a inno ana m2akkad miyye bil-miyye", "الحقيقه انو انا متأكد ميه بالميه"], ["fact-is", "im-sure"]]
  ],
  scen: "Debate with your AI partner: \"Is it better to live in a big city or a small town?\" They'll take the opposite side and push hard. Make your case with reasons and examples, interrupt politely, and only concede if they really convince you.",
  sp: {
    eg: [
      ["أنا شايف إن المدن الكبيرة أحسن بكتير. فيها شغل وكل حاجة.", "ana shaayif inn il-mudun il-kibiira a7san bi-kitiir. fiiha shughl w kull 7aaga.", "I think big cities are much better. There's work and everything.", ["faahim", "فاهم", "bass", "بس", "bil-3aks", "بالعكس", "masalan", "مثلا"], "faahim wughit naZarak, bass bil-3aks, il-mudun iS-Sughayyara arwa2 w arkhaS."],
      ["ده مش منطقي! الناس كلها بتروح القاهرة.", "da mish manTi2i! in-naas kullaha bitruu7 il-qaahira.", "That's not logical! Everyone moves to Cairo.", ["bitbaalagh", "بتبالغ", "mish kull", "مش كل", "wid-daliil", "والدليل"], "inta bitbaalagh. mish kull in-naas, wid-daliil inn naas kitiir birga3u il-balad."],
      ["طب والمواصلات؟ الزحمة؟", "Tab wil-muwaSlaat? iz-za7ma?", "What about transport? The traffic?", ["da", "ده", "il-mushkila", "المشكله", "sibni", "سيبني"], "da bi-ZZabT illi ba2uulu! iz-za7ma fil-mudun il-kibiira kabuus."],
      ["لأ، استنى، أنا عايز أقول...", "la2, istanna, ana 3aayiz a2uul...", "No, wait, I want to say...", ["sibni akammil", "سيبني اكمل", "law sama7t", "لو سمحت", "ma3lesh", "معلش"], "ma3lesh, sibni akammil il-awwil law sama7t."],
      ["ماشي، يمكن عندك حق.", "maashi, yimkin 3andak 7a22.", "OK, maybe you're right.", ["a2na3tak", "اقنعتك", "shukran", "شكرا", "khalliina", "خلينا"], "khalliina nittifi2 inn kull makaan liih mizaayaa."]
    ],
    lv: [
      ["بظن إنو المدن الكبيرة أحسن بكتير. فيها شغل وكل شي.", "bZunn inno il-mudun il-kbiire a7san b-ktiir. fiiha shighl w kill shi.", "I think big cities are much better. There's work and everything.", ["faahem", "فاهم", "bass", "بس", "bil-3aks", "بالعكس", "masalan", "مثلا"], "faahem wijhet naZarak, bass bil-3aks, il-mudun iz-zghiire arwa2 w arkhaS."],
      ["هيدا مش منطقي! كل الناس عم تروح عبيروت.", "hayda mish manTi2i! kill in-naas 3am truu7 3a-beeruut.", "That's not logical! Everyone moves to Beirut.", ["3am tbaalegh", "عم تبالغ", "mish kill", "مش كل", "wid-daliil", "والدليل"], "inte 3am tbaalegh. mish kill in-naas, wid-daliil inno naas ktiir 3am yirja3u 3aD-Dee3a."],
      ["طيب والمواصلات؟ العجقة؟", "Tayyeb wil-muwaSalaat? il-3aj2a?", "What about transport? The traffic?", ["hayda", "هيدا", "il-mushkle", "المشكله", "khalliini", "خليني"], "hayda bizZabT yalli 3am 2uulo! il-3aj2a bil-mudun il-kbiire kaabuus."],
      ["لا، استنى، بدي قول...", "la2, stanna, baddi 2uul...", "No, wait, I want to say...", ["khalliini kammel", "خليني كمل", "law sama7t", "لو سمحت", "ma3leesh", "معليش"], "ma3leesh, khalliini kammel bil-awwal law sama7t."],
      ["ماشي، يمكن معك حق.", "maashi, yimkin ma3ak 7a22.", "OK, maybe you're right.", ["2na3tak", "قنعتك", "shukran", "شكرا", "khalliina", "خلينا"], "khalliina nittfe2 inno kill ma7all ilo mizaaya."]
    ]
  },
  li: {
    eg: ["Phones at the dinner table", [
      ["Mona", "أنا شايفة إن الموبايلات ممنوعة على الأكل. خلاص!", "ana shayfa inn il-mobaylaat mamnuu3a 3al-akl. khalaaS!", "I think phones should be banned at meals. Full stop!"],
      ["Sam", "إنتي بتبالغي. ساعات محتاجين نرد على الشغل، مثلا.", "inti bitbalghi. saa3aat me7tagiin nrudd 3ash-shughl, masalan.", "You're exaggerating. Sometimes we need to answer work, for example."],
      ["Mona", "سيبني أكمل! الدليل إن العيلة مش بتتكلم مع بعض خالص.", "sibni akammil! id-daliil inn il-3eela mish bititkallim ma3a ba3D khaaliS.", "Let me finish! The proof is the family doesn't talk to each other at all."],
      ["Sam", "فاهم وجهة نظرك، بس مش ده الموضوع. الموضوع إننا نتحكم في نفسنا.", "faahim wughit naZarik, bass mish da il-mawDuu3. il-mawDuu3 inn i7na nit7akkim fi nafsina.", "I see your point, but that's not the point. The point is controlling ourselves."],
      ["Mona", "طب خلينا نتفق: الموبايل ممنوع، إلا لو حاجة مهمة.", "Tab khalliina nittifi2: il-mobaayl mamnuu3, illa law 7aaga muhimma.", "OK, let's agree: phones banned, unless it's something important."],
      ["Sam", "ماشي، إقنعتيني.", "maashi, a2na3tiini.", "Fine, you've convinced me."]
    ], [["What's Mona's position?", ["Ban phones at meals", "Allow phones always", "Ban phones at work", "Buy new phones"]], ["What's Sam's example?", ["Answering work", "Emergencies", "Taking photos", "Music"]], ["What do they agree?", ["Banned unless important", "Allowed always", "Banned completely", "They don't agree"]]]],
    lv: ["Phones at the dinner table", [
      ["Lina", "بظن إنو التلفونات ممنوعة عالأكل. خلص!", "bZunn inno it-telefonaat mamnuu3a 3al-akl. khalaS!", "I think phones should be banned at meals. Full stop!"],
      ["Sam", "إنتي عم تبالغي. مرات منحتاج نرد عالشغل، مثلا.", "inti 3am tbaalghi. marraat mni7taaj nrudd 3ash-shighl, masalan.", "You're exaggerating. Sometimes we need to answer work, for example."],
      ["Lina", "خليني كمل! الدليل إنو العيلة ما عادت تحكي مع بعض أبدا.", "khalliini kammel! id-daliil inno il-3eele ma 3aadet ti7ki ma3 ba3D abadan.", "Let me finish! The proof is the family doesn't talk to each other any more."],
      ["Sam", "فاهم وجهة نظرك، بس مش هيدا الموضوع. الموضوع إنو نتحكم بحالنا.", "faahem wijhet naZarik, bass mish hayda il-mawDuu3. il-mawDuu3 inno nit7akkam b-7aalna.", "I see your point, but that's not the point. The point is controlling ourselves."],
      ["Lina", "طيب خلينا نتفق: التلفون ممنوع، إلا إذا في شي مهم.", "Tayyeb khalliina nittfe2: it-telefoon mamnuu3, illa iza fi shi mhimm.", "OK, let's agree: phones banned, unless it's something important."],
      ["Sam", "ماشي، قنعتيني.", "maashi, 2na3tiini.", "Fine, you've convinced me."]
    ], [["\"khalliini kammel\" means…", ["Let me finish", "Let me go", "Let me eat", "Let me think"]], ["\"ma 3aadet ti7ki\" means…", ["Doesn't talk any more", "Talks again", "Never talked", "Talks too much"]], ["What do they agree?", ["Banned unless important", "Allowed always", "Banned completely", "They don't agree"]]]]
  },
  pairs: [["Let me finish", "sibni akammil", "khalliini kammel"], ["You're not listening", "mish bitisma3ni", "ma 3am tisma3ni"], ["That's not the point", "mish da il-mawDuu3", "mish hayda il-mawDuu3"], ["You're exaggerating", "bitbaalagh", "3am tbaalegh"], ["point of view", "wughit naZar", "wijhet naZar"], ["You've convinced me", "a2na3tini", "2na3tni"], ["100%", "miyya fil-miyya", "miyye bil-miyye"], ["not any more", "mabaa2aash", "ma 3aad"]],
  sounds: ["Levantine ma 3aad = not any more; Egyptian mab2aash.", "Egyptian g in wugha, Levantine j in wijhe.", "Levantine 3am for an ongoing action: 3am tbaalegh (you're exaggerating right now)."],
  sort: [["سيبني أكمل", "sibni akammil", "eg"], ["خليني كمل", "khalliini kammel", "lv"], ["بتبالغ", "bitbaalagh", "eg"], ["عم تبالغ", "3am tbaalegh", "lv"], ["مش ده الموضوع", "mish da il-mawDuu3", "eg"], ["مش هيدا الموضوع", "mish hayda il-mawDuu3", "lv"], ["إقنعتني", "a2na3tini", "eg"], ["قنعتني", "2na3tni", "lv"], ["مية في المية", "miyya fil-miyya", "eg"], ["مية بالمية", "miyye bil-miyye", "lv"]],
  sw: [["eg", "سيبني أكمل", "sibni akammil", "Let me finish", ["khalliini kammel", "خليني كمل"]], ["eg", "إنت بتبالغ", "inta bitbaalagh", "You're exaggerating", ["inte 3am tbaalegh", "انت عم تبالغ"]], ["lv", "مش هيدا الموضوع", "mish hayda il-mawDuu3", "That's not the point", ["mish da il-mawDuu3", "مش ده الموضوع"]], ["lv", "قنعتني", "2na3tni", "You've convinced me", ["a2na3tini", "اقنعتني"]], ["eg", "مين قال كده؟", "miin 2aal kida?", "Who said that?", ["miin 2aal heek", "مين قال هيك"]], ["lv", "ما عم تسمعني", "ma 3am tisma3ni", "You're not listening to me", ["mish bitisma3ni", "مش بتسمعني"]]],
  extra: ["Debate three topics with your AI partner, one side each time, for five minutes each.", "Record yourself arguing one position for two minutes without stopping.", "Practise the interruption lines until they come out naturally."]
});

arDef(67, {
  title: "Explaining a complicated feeling",
  goal: "Put mixed, hard-to-name feelings into words: lonely, guilty, relieved, confused, proud, under pressure.",
  targets: ["Name 12 complex feelings in both dialects", "Explain mixed feelings: on one hand… on the other", "Say what's causing the feeling", "Ask for and give emotional support"],
  v: [
    ["mixed", "Mixed feelings / all over the place", "مشاعري متلخبطة", "mashaa3ri mitlakhbaTa", "مشاعري ملخبطة", "mashaa3ri mlakhbaTa", ""],
    ["cant-explain", "I don't know how to explain it", "مش عارف أشرحها إزاي", "mish 3aarif ashra7ha izzaay", "ما بعرف كيف إشرحها", "ma ba3ref kiif ishra7a", ""],
    ["lonely", "I feel lonely", "حاسس بالوحدة", "7aasis bil-wa7da", "حاسس حالي وحيد", "7aases 7aali w7iid", ""],
    ["under-pressure", "Under pressure", "مضغوط", "maDghuuT", "مضغوط", "maDghuuT", ""],
    ["guilty", "I feel guilty", "حاسس بالذنب", "7aasis biz-zanb", "حاسس بالذنب", "7aases biz-zanb", ""],
    ["relieved", "I'm so relieved", "ارتحت أوي", "irta7t awi", "ارتحت كتير", "rta7t ktiir", ""],
    ["disappointed", "Disappointed", "محبط", "mu7baT", "محبط", "m7baT", ""],
    ["confused", "Confused", "متلخبط", "mitlakhbaT", "ملخبط", "mlakhbaT", ""],
    ["proud", "Proud", "فخور", "fakhuur", "فخور", "fakhuur", ""],
    ["suffocated", "Fed up / suffocating", "مخنوق", "makhnuu2", "مخنوق", "makhnuu2", "Fed up with life, stuck. Common in both."],
    ["not-myself", "I'm not myself", "مش على بعضي", "mish 3ala ba3Di", "ماني منيح", "maani mnii7", "Egyptian: \"not all together\". Levantine (Syrian) maani = I'm not."],
    ["bothering", "Something's bothering me", "فيه حاجة مضايقاني", "fiih 7aaga mDay2aani", "في شي مضايقني", "fi shi mDaay2ni", ""],
    ["need-talk", "I need to talk", "محتاج أتكلم", "me7taag atkallim", "بدي احكي", "baddi i7ki", ""],
    ["strange-feeling", "It's a strange feeling", "إحساس غريب", "i7saas ghariib", "إحساس غريب", "i7saas ghariib", ""],
    ["im-here", "I'm here for you", "أنا جنبك", "ana gambak", "أنا حدك", "ana 7addak", ""],
    ["take-time", "Take your time", "خد وقتك", "khud wa2tak", "خود وقتك", "khood wa2tak", ""]
  ],
  g: [
    ["I feel: 7aasis / 7aases", "Egyptian 7aasis bi- + noun (7aasis bil-wa7da) or 7aasis inni + sentence. Levantine 7aases 7aali + adjective (7aases 7aali w7iid) or 7aases bi- + noun.",
      [["I feel like nobody understands me", "حاسس إن محدش فاهمني — 7aasis inn ma7addish fahimni", "حاسس إنو ما حدا فاهمني — 7aases inno ma 7ada faahemni"]]],
    ["Mixed: min na7ya / min jihha (Day 23)", "Use both sides: min na7ya mabsuuT, w min na7ya tanya khaayif / min jihha mabsuuT, w min jihha tenye khaayef.",
      [["I'm happy, but at the same time sad", "مبسوط، بس في نفس الوقت زعلان — mabsuuT, bass fi nafs il-wa2t za3laan", "مبسوط، بس بنفس الوقت زعلان — mabsuuT, bass b-nafs il-wa2t za3laan"]]],
    ["Supporting someone", "Listen and validate: ana faahmak / ana faahmak (I understand you), da Tabii3i / hayda Tabii3i (that's normal), ana gambak / ana 7addak (I'm here for you), khud wa2tak / khood wa2tak.",
      [["That's normal, take your time", "ده طبيعي، خد وقتك — da Tabii3i, khud wa2tak", "هيدا طبيعي، خود وقتك — hayda Tabii3i, khood wa2tak"]]]
  ],
  b: [
    ["My feelings are all over the place.", ["mashaa3ri mitlakhbaTa", "مشاعري متلخبطه"], ["mashaa3ri mlakhbaTa", "مشاعري ملخبطه"], ["mixed"]],
    ["I feel lonely and under pressure.", ["7aasis bil-wa7da w maDghuuT", "7assa bil-wa7da w maDghuuTa", "حاسس بالوحده ومضغوط"], ["7aases 7aali w7iid w maDghuuT", "7aasse 7aali w7iide w maDghuuTa", "حاسس حالي وحيد ومضغوط"], ["lonely", "under-pressure"]],
    ["Something's bothering me, I need to talk.", ["fiih 7aaga mDay2aani, me7taag atkallim", "فيه حاجه مضايقاني محتاج اتكلم"], ["fi shi mDaay2ni, baddi i7ki", "في شي مضايقني بدي احكي"], ["bothering", "need-talk"]],
    ["I'm not myself today.", ["mish 3ala ba3Di innahaarda", "مش على بعضي النهارده"], ["maani mnii7 il-yoom", "ماني منيح اليوم"], ["not-myself"]],
    ["I'm here for you, take your time.", ["ana gambak, khud wa2tak", "انا جنبك خد وقتك"], ["ana 7addak, khood wa2tak", "انا حدك خود وقتك"], ["im-here", "take-time"]],
    ["I'm relieved, but I feel guilty.", ["irta7t, bass 7aasis biz-zanb", "ارتحت بس حاسس بالذنب"], ["rta7t, bass 7aases biz-zanb", "ارتحت بس حاسس بالذنب"], ["relieved", "guilty"]]
  ],
  scen: "Your friend can tell something's off. Explain a complicated feeling (a big change, leaving a place, a decision you regret, success that feels strange). Your AI partner will ask gentle questions; go deeper than \"I'm sad\".",
  sp: {
    eg: [
      ["مالك؟ شكلك مش على بعضك.", "maalak? shaklak mish 3ala ba3Dak.", "What's up? You don't seem yourself.", ["mish 3ala ba3Di", "مش على بعضي", "fiih 7aaga", "فيه حاجه", "mitlakhbaT", "متلخبط"], "aywa, mish 3ala ba3Di. fiih 7aaga mDay2aani."],
      ["إيه اللي مضايقك؟", "eh illi mDay2ak?", "What's bothering you?", ["7aasis", "حاسس", "3ashaan", "عشان", "mish 3aarif", "مش عارف"], "mish 3aarif ashra7ha izzaay... 7aasis bil-wa7da min sa3it ma sibt landan."],
      ["بس إنت كنت عايز تسافر!", "bass inta kunt 3aayiz tsaafir!", "But you wanted to move!", ["min na7ya", "من ناحيه", "fi nafs il-wa2t", "في نفس الوقت", "mabsuuT", "مبسوط"], "Sa77. min na7ya mabsuuT, w min na7ya tanya waHishni ahli."],
      ["حاسس بالذنب؟", "7aasis biz-zanb?", "Do you feel guilty?", ["shwayya", "شويه", "aywa", "ايوه", "biz-zanb", "بالذنب"], "shwayya. 7aasis biz-zanb 3ashaan ummi li-wa7daha."],
      ["أنا جنبك. ده طبيعي.", "ana gambak. da Tabii3i.", "I'm here for you. It's normal.", ["shukran", "شكرا", "irta7t", "ارتحت", "rabbina", "ربنا"], "shukran. irta7t lamma itkallimt ma3aak."]
    ],
    lv: [
      ["شو بك؟ شكلك مانك منيح.", "shu bak? shaklak maanak mnii7.", "What's up? You don't seem yourself.", ["maani mnii7", "ماني منيح", "fi shi", "في شي", "mlakhbaT", "ملخبط"], "ee, maani mnii7. fi shi mDaay2ni."],
      ["شو يلي مضايقك؟", "shu yalli mDaay2ak?", "What's bothering you?", ["7aases", "حاسس", "la2anno", "لانو", "ma ba3ref", "ما بعرف"], "ma ba3ref kiif ishra7a... 7aases 7aali w7iid min wa2et ma tarakt landan."],
      ["بس إنت كنت بدك تسافر!", "bass inte kint baddak tsaafer!", "But you wanted to move!", ["min jihha", "من جهه", "b-nafs il-wa2t", "بنفس الوقت", "mabsuuT", "مبسوط"], "Sa77. min jihha mabsuuT, w min jihha tenye mishtaa2 la-ahli."],
      ["حاسس بالذنب؟", "7aases biz-zanb?", "Do you feel guilty?", ["shway", "شوي", "ee", "اي", "biz-zanb", "بالذنب"], "shway. 7aases biz-zanb la2anno immi la-7aala."],
      ["أنا حدك. هيدا طبيعي.", "ana 7addak. hayda Tabii3i.", "I'm here for you. It's normal.", ["shukran", "شكرا", "rta7t", "ارتحت", "alla", "الله"], "shukran. rta7t lamma 7akeet ma3ak."]
    ]
  },
  li: {
    eg: ["A strange feeling", [
      ["Mona", "أنا اتقبلت في الشغل الجديد... بس مش عارفة، إحساس غريب.", "ana it2abalt fish-shughl ig-gidiid... bass mish 3arfa, i7saas ghariib.", "I got the new job... but I don't know, it's a strange feeling."],
      ["Sam", "إزاي؟ المفروض تبقي مبسوطة!", "izzaay? il-mafruuD tib2i mabsuuTa!", "How so? You should be happy!"],
      ["Mona", "من ناحية فخورة بنفسي، ومن ناحية تانية حاسة بالذنب عشان هسيب زمايلي.", "min na7ya fakhuura bi-nafsi, w min na7ya tanya 7assa biz-zanb 3ashaan hasiib zumaayli.", "On one hand I'm proud of myself, on the other I feel guilty because I'm leaving my colleagues."],
      ["Sam", "فاهمك. ده طبيعي جدا.", "fahmik. da Tabii3i giddan.", "I understand. That's completely normal."],
      ["Mona", "وكمان مضغوطة. مشاعري متلخبطة خالص.", "w kamaan maDghuuTa. mashaa3ri mitlakhbaTa khaaliS.", "And I'm under pressure too. My feelings are all over the place."],
      ["Sam", "خدي وقتك. وأنا جنبك في أي حاجة.", "khudi wa2tik. w ana gambik fi ayy 7aaga.", "Take your time. And I'm here for you, whatever you need."]
    ], [["What's Mona's news?", ["She got a new job", "She lost her job", "She's moving abroad", "She's getting married"]], ["Why does she feel guilty?", ["She's leaving her colleagues", "She lied", "She forgot something", "She's late"]], ["How does Sam support her?", ["Says it's normal and he's there for her", "Tells her to stay", "Changes the subject", "Gives advice to quit"]]]],
    lv: ["A strange feeling", [
      ["Lina", "أنا انقبلت بالشغل الجديد... بس ما بعرف، إحساس غريب.", "ana n2abalt bish-shighl ij-jdiid... bass ma ba3ref, i7saas ghariib.", "I got the new job... but I don't know, it's a strange feeling."],
      ["Sam", "كيف يعني؟ المفروض تكوني مبسوطة!", "kiif ya3ni? il-mafruuD tkuuni mabsuuTa!", "How so? You should be happy!"],
      ["Lina", "من جهة فخورة بحالي، ومن جهة تانية حاسة بالذنب لأنو رح اترك زملائي.", "min jihha fakhuura b-7aali, w min jihha tenye 7aasse biz-zanb la2anno ra7 itrok zumalaa2i.", "On one hand I'm proud of myself, on the other I feel guilty because I'm leaving my colleagues."],
      ["Sam", "فاهمك. هيدا كتير طبيعي.", "faahmik. hayda ktiir Tabii3i.", "I understand. That's completely normal."],
      ["Lina", "وكمان مضغوطة. مشاعري ملخبطة كتير.", "w kamaan maDghuuTa. mashaa3ri mlakhbaTa ktiir.", "And I'm under pressure too. My feelings are all over the place."],
      ["Sam", "خدي وقتك. وأنا حدك بأي شي.", "khudi wa2tik. w ana 7addik b-ayya shi.", "Take your time. And I'm here for you, whatever you need."]
    ], [["\"7aasse biz-zanb\" means…", ["I feel guilty", "I feel proud", "I feel lonely", "I feel sick"]], ["\"mashaa3ri mlakhbaTa\" means…", ["My feelings are mixed up", "My feelings are hurt", "I have no feelings", "My feelings are clear"]], ["\"ana 7addik\" means…", ["I'm here for you", "I'm next door", "I'm on your side in a fight", "I'm with someone"]]]]
  },
  pairs: [["mixed up", "mitlakhbaT", "mlakhbaT"], ["I feel lonely", "7aasis bil-wa7da", "7aases 7aali w7iid"], ["I'm not myself", "mish 3ala ba3Di", "maani mnii7"], ["Something's bothering me", "fiih 7aaga mDay2aani", "fi shi mDaay2ni"], ["I'm here for you", "ana gambak", "ana 7addak"], ["Take your time", "khud wa2tak", "khood wa2tak"], ["I need to talk", "me7taag atkallim", "baddi i7ki"], ["since (I left)", "min saa3it ma", "min wa2et ma"]],
  sounds: ["7aases 7aali (Levant) uses \"myself\" where Egyptian uses a noun: 7aasis bil-wa7da.", "Syrian maani / maanak = I'm not / you're not.", "\"Since\": Egyptian min saa3it ma, Levantine min wa2et ma."],
  sort: [["مش على بعضي", "mish 3ala ba3Di", "eg"], ["ماني منيح", "maani mnii7", "lv"], ["متلخبط", "mitlakhbaT", "eg"], ["ملخبط", "mlakhbaT", "lv"], ["أنا جنبك", "ana gambak", "eg"], ["أنا حدك", "ana 7addak", "lv"], ["حاسس بالوحدة", "7aasis bil-wa7da", "eg"], ["حاسس حالي وحيد", "7aases 7aali w7iid", "lv"], ["محتاج أتكلم", "me7taag atkallim", "eg"], ["بدي احكي", "baddi i7ki", "lv"]],
  sw: [["eg", "مش على بعضي", "mish 3ala ba3Di", "I'm not myself", ["maani mnii7", "ماني منيح"]], ["eg", "أنا جنبك", "ana gambak", "I'm here for you", ["ana 7addak", "انا حدك"]], ["lv", "حاسس حالي وحيد", "7aases 7aali w7iid", "I feel lonely", ["7aasis bil-wa7da", "حاسس بالوحده"]], ["lv", "في شي مضايقني", "fi shi mDaay2ni", "Something's bothering me", ["fiih 7aaga mDay2aani", "فيه حاجه مضايقاني"]], ["eg", "مشاعري متلخبطة", "mashaa3ri mitlakhbaTa", "My feelings are mixed up", ["mashaa3ri mlakhbaTa", "مشاعري ملخبطه"]], ["lv", "بدي احكي", "baddi i7ki", "I need to talk", ["me7taag atkallim", "محتاج اتكلم", "3aayiz atkallim"]]],
  extra: ["Describe a real mixed feeling you've had this year for two minutes in each dialect.", "Ask your AI partner to share a feeling and practise supporting them.", "Write five sentences starting with 7aasis inn… / 7aases inno…"]
});

arDef(68, {
  title: "Dialect switching under pressure",
  goal: "Hold one dialect cleanly at speed, then switch on command without mixing.",
  targets: ["Produce the 15 core switch words instantly in both dialects", "Answer fast questions without slipping into the other dialect", "Switch a whole sentence on command", "Notice and repair a slip mid-sentence"],
  v: [
    ["sw-what", "What?", "إيه؟", "eh?", "شو؟", "shu?", ""],
    ["sw-where", "Where?", "فين؟", "feen?", "وين؟", "ween?", ""],
    ["sw-now", "Now", "دلوقتي", "dilwa2ti", "هلق", "halla2", ""],
    ["sw-want", "I want", "عايز", "3aayiz", "بدي", "baddi", "Egyptian is an adjective (3aayiz/3ayza), Levantine takes endings (baddi, baddak)."],
    ["sw-very", "Very / really", "أوي", "awi", "كتير", "ktiir", "awi comes after the word; ktiir can go before or after."],
    ["sw-good", "Good / fine", "كويس", "kwayyis", "منيح", "mnii7", ""],
    ["sw-how", "How?", "إزاي؟", "izzaay?", "كيف؟", "kiif?", ""],
    ["sw-this", "This (masc.)", "ده", "da", "هيدا", "hayda", "Syrian: haad."],
    ["sw-like", "Like", "زي", "zayy", "متل", "mitl", ""],
    ["sw-so", "Like this / so", "كده", "kida", "هيك", "heek", ""],
    ["sw-here", "Here", "هنا", "hina", "هون", "hon", ""],
    ["sw-why", "Why?", "ليه؟", "leeh?", "ليش؟", "leesh?", ""],
    ["sw-when", "When?", "إمتى؟", "imta?", "إيمتى؟", "aymta?", ""],
    ["sw-we", "We", "إحنا", "i7na", "نحنا", "ni7na", ""],
    ["sw-little", "A little", "شوية", "shwayya", "شوي", "shway", ""]
  ],
  g: [
    ["Lock the dialect with the first word", "Your first word sets the track. Start with feen / eh / izzaay and stay Egyptian; start with ween / shu / kiif and stay Levantine. Most slips happen in the second half of a sentence, so finish on the same track.",
      [["Where are you now?", "إنت فين دلوقتي؟ — inta feen dilwa2ti?", "وين إنت هلق؟ — ween inte halla2?"]]],
    ["The future gives you away", "Egyptian future is ha- on the verb (haruu7). Levantine uses ra7 before it (ra7 ruu7). Mixing them is the commonest slip under pressure.",
      [["I'll arrive in ten minutes", "هوصل كمان عشر دقايق — hawSal kamaan 3ashar da2aayi2", "رح اوصل بعد عشر دقايق — ra7 ooSal ba3ed 3ashr d2ee2"]]],
    ["Repairing a slip", "If you slip, don't stop. Say the right word straight after: ana 3aayiz... ya3ni baddi... Native speakers do this too. Then stay on the new track.",
      [["I mean…", "قصدي… — 2aSdi…", "قصدي… — 2aSdi…"]]]
  ],
  b: [
    ["Where are you now?", ["inta feen dilwa2ti", "انت فين دلوقتي", "feen inta dilwa2ti"], ["ween inte halla2", "وين انت هلق", "inte ween halla2"], ["sw-where", "sw-now"]],
    ["What do you want?", ["3aayiz eh", "عايز ايه", "inta 3aayiz eh"], ["shu baddak", "شو بدك", "inte shu baddak"], ["sw-what", "sw-want"]],
    ["This is really good.", ["da kwayyis awi", "ده كويس اوي"], ["hayda mnii7 ktiir", "هيدا منيح كتير", "hayda ktiir mnii7"], ["sw-this", "sw-good", "sw-very"]],
    ["Why like this?", ["leeh kida", "ليه كده"], ["leesh heek", "ليش هيك"], ["sw-why", "sw-so"]],
    ["We're here now.", ["i7na hina dilwa2ti", "احنا هنا دلوقتي"], ["ni7na hon halla2", "نحنا هون هلق"], ["sw-we", "sw-here", "sw-now"]],
    ["A little, like this.", ["shwayya kida", "شويه كده"], ["shway heek", "شوي هيك"], ["sw-little", "sw-so"]]
  ],
  scen: "Speed round. Your AI partner fires quick questions and calls out \"Masri!\" or \"Shami!\" without warning. Answer in the dialect called, keep going at speed, and repair any slip on the spot with 2aSdi.",
  sp: {
    eg: [
      ["إنت فين دلوقتي؟", "inta feen dilwa2ti?", "Where are you now?", ["fil-beet", "في البيت", "fish-shughl", "في الشغل", "hina", "هنا"], "ana fil-beet dilwa2ti."],
      ["عايز تاكل إيه؟", "3aayiz taakul eh?", "What do you want to eat?", ["3aayiz", "عايز"], "3aayiz aakul koshari."],
      ["إزاي الامتحان؟ كان صعب؟", "izzaay il-imti7aan? kaan Sa3b?", "How was the exam? Was it hard?", ["Sa3b", "صعب", "sahl", "سهل", "kwayyis", "كويس"], "kaan Sa3b shwayya, bass 3amalt kwayyis."],
      ["ليه اتأخرت كده؟", "leeh it2akhkhart kida?", "Why were you so late?", ["3ashaan", "عشان", "za7ma", "زحمه"], "3ashaan iz-za7ma kaanit fazii3a."],
      ["هنتقابل إمتى؟", "hanit2aabil imta?", "When are we meeting?", ["bukra", "بكره", "is-saa3a", "الساعه"], "bukra is-saa3a khamsa."]
    ],
    lv: [
      ["وين إنت هلق؟", "ween inte halla2?", "Where are you now?", ["bil-beit", "بالبيت", "bish-shighl", "بالشغل", "hon", "هون"], "ana bil-beit halla2."],
      ["شو بدك تاكل؟", "shu baddak taakol?", "What do you want to eat?", ["baddi", "بدي"], "baddi kol shawarma."],
      ["كيف كان الامتحان؟ كان صعب؟", "kiif kaan il-imti7aan? kaan Sa3b?", "How was the exam? Was it hard?", ["Sa3b", "صعب", "sahl", "سهل", "mnii7", "منيح"], "kaan Sa3b shway, bass 3milt mnii7."],
      ["ليش تأخرت هيك؟", "leesh t2akhkhart heek?", "Why were you so late?", ["la2anno", "لأنو", "3aj2a", "عجقه"], "la2anno il-3aj2a kaanet ktiir."],
      ["إيمتى رح نلتقي؟", "aymta ra7 nilti2i?", "When are we meeting?", ["bukra", "بكرا", "is-saa3a", "الساعه"], "bukra is-saa3a khamse."]
    ]
  },
  li: {
    eg: ["Running late", [
      ["Hany", "ألو! إنت فين؟ إحنا مستنيينك من بدري!", "alo! inta feen? i7na mistanyiinak min badri!", "Hello! Where are you? We've been waiting for you for ages!"],
      ["Sam", "أنا جاي دلوقتي، الزحمة فظيعة.", "ana gaay dilwa2ti, iz-za7ma fazii3a.", "I'm coming now, the traffic is awful."],
      ["Hany", "طب عايز نطلبلك إيه؟", "Tab 3aayiz nuTlublak eh?", "OK, what do you want us to order for you?"],
      ["Sam", "أي حاجة... لا لا، كشري. وشوية عيش.", "ayy 7aaga... la la, koshari. w shwayyit 3eesh.", "Anything... no no, koshari. And a bit of bread."],
      ["Hany", "ماشي. هتوصل إمتى بالظبط؟", "maashi. hatiwSal imta biZ-Zabt?", "OK. When exactly will you get here?"],
      ["Sam", "عشر دقايق. أنا قريب أوي.", "3ashar da2aayi2. ana 2urayyib awi.", "Ten minutes. I'm really close."]
    ], [["Why is Sam late?", ["The traffic", "He forgot", "He overslept", "His car broke down"]], ["What does Sam order?", ["Koshari and bread", "Falafel", "Just tea", "Nothing"]], ["When will he get there?", ["In ten minutes", "In an hour", "Tomorrow", "He's already there"]]]],
    lv: ["Running late", [
      ["Rami", "ألو! وينك؟ نحنا ناطرينك من زمان!", "alo! weenak? ni7na naaTriinak min zamaan!", "Hello! Where are you? We've been waiting for you for ages!"],
      ["Sam", "أنا جاي هلق، العجقة كتير.", "ana jaaye halla2, il-3aj2a ktiir.", "I'm coming now, the traffic is awful."],
      ["Rami", "طيب شو بدك نطلبلك؟", "Tayyeb shu baddak nuTlublak?", "OK, what do you want us to order for you?"],
      ["Sam", "أي شي... لا لا، شاورما. وشوي خبز.", "ayya shi... la la, shawarma. w shway khebez.", "Anything... no no, shawarma. And a bit of bread."],
      ["Rami", "ماشي. إيمتى رح توصل بالزبط؟", "maashi. aymta ra7 tooSal biz-zabT?", "OK. When exactly will you get here?"],
      ["Sam", "عشر دقايق. أنا كتير قريب.", "3ashr d2ee2. ana ktiir 2riib.", "Ten minutes. I'm really close."]
    ], [["\"weenak?\" means…", ["Where are you?", "How are you?", "Who are you?", "What do you want?"]], ["\"il-3aj2a\" means…", ["The traffic / crowds", "The food", "The weather", "The bill"]], ["What does Sam order?", ["Shawarma and bread", "Koshari", "Just coffee", "Nothing"]]]]
  },
  pairs: [["I'm coming", "ana gaay", "ana jaaye"], ["traffic", "za7ma", "3aj2a"], ["Where are you?", "inta feen?", "weenak?"], ["Wait!", "istanna!", "nTor!"], ["What happened?", "eh illi 7aSal?", "shu Saar?"], ["bread", "3eesh", "khebez"], ["anything", "ayy 7aaga", "ayya shi"], ["I mean…", "2aSdi…", "2aSdi…"]],
  sounds: ["Lock the dialect with your first word: feen or ween sets everything after it.", "Egyptian g (gaay) vs Levantine j (jaaye).", "Egyptian future ha- (hatiwSal) vs Levantine ra7 (ra7 tooSal)."],
  sort: [["فين", "feen", "eg"], ["وين", "ween", "lv"], ["دلوقتي", "dilwa2ti", "eg"], ["هلق", "halla2", "lv"], ["زحمة", "za7ma", "eg"], ["عجقة", "3aj2a", "lv"], ["عيش", "3eesh", "eg"], ["خبز", "khebez", "lv"], ["كده", "kida", "eg"], ["هيك", "heek", "lv"]],
  sw: [["eg", "إنت فين دلوقتي؟", "inta feen dilwa2ti?", "Where are you now?", ["ween inte halla2", "وين انت هلق", "weenak halla2", "وينك هلق"]], ["lv", "شو بدك؟", "shu baddak?", "What do you want?", ["3aayiz eh", "عايز ايه", "inta 3aayiz eh"]], ["eg", "ده كويس أوي", "da kwayyis awi", "This is really good", ["hayda mnii7 ktiir", "هيدا منيح كتير"]], ["lv", "ليش هيك؟", "leesh heek?", "Why like this?", ["leeh kida", "ليه كده"]], ["eg", "إحنا هنا", "i7na hina", "We're here", ["ni7na hon", "نحنا هون"]], ["lv", "أنا جاي هلق", "ana jaaye halla2", "I'm coming now", ["ana gaay dilwa2ti", "انا جاي دلوقتي"]]],
  extra: ["Set a timer for 3 minutes and answer random questions, switching dialect every 30 seconds.", "Record yourself and count your slips. Aim to halve them tomorrow.", "Say the 15 switch words both ways, as fast as you can, three times."]
});

arDef(69, {
  title: "Idioms pack 2",
  goal: "Use proverbs and character idioms that make you sound local.",
  targets: ["Learn 14 more idioms and proverbs in both dialects", "React to news and gossip with the right proverb", "Describe people with character idioms", "Use min gheer / bala (without) correctly"],
  v: [
    ["past-gone", "What's past is past", "اللي فات مات", "illi faat maat", "اللي مضى مضى", "yalli maDa maDa", ""],
    ["walls-ears", "The walls have ears", "الحيطان ليها ودان", "il-7iTaan liiha widaan", "الحيطان إلها دنين", "il-7iTaan ilha dneen", "Egyptian widn/widaan, Levantine idn/dneen (ear/ears)."],
    ["deaf-ear", "He's ignoring it on purpose", "ودن من طين وودن من عجين", "widn min Tiin w widn min 3agiin", "أدن من طين وأدن من عجين", "idn min Tiin w idn min 3ajiin", "\"One ear of mud, one ear of dough.\""],
    ["like-father", "Like father, like son", "ابن الوز عوام", "ibn il-wizz 3awwaam", "هالشبل من هالأسد", "hash-shibl min hal-asad", "Egyptian \"the duckling swims\", Levantine \"this cub is from this lion\"."],
    ["better-nothing", "Better than nothing", "أحسن من مفيش", "a7san min mafiish", "أحسن من بلا", "a7san min bala", ""],
    ["reap-sow", "You reap what you sow", "زي ما تزرع تحصد", "zayy ma tizra3 ti7Sud", "متل ما بتزرع بتحصد", "mitl ma btizra3 bti7Sod", ""],
    ["no-smoke", "No smoke without fire", "مفيش دخان من غير نار", "mafiish dukhkhaan min gheer naar", "ما في دخان بلا نار", "ma fi dkhaan bala naar", ""],
    ["cat-away", "When the cat's away, the mice will play", "غاب القط العب يا فار", "ghaab il-2uTT il3ab ya faar", "غاب القط العب يا فار", "ghaab il-2aTT il3ab ya faar", ""],
    ["empty-talk", "All talk / nonsense", "كلام فاضي", "kalaam faaDi", "حكي فاضي", "7aki faaDi", "Egyptian kalaam, Levantine 7aki."],
    ["no-point", "There's no point", "مفيش فايدة", "mafiish fayda", "ما في فايدة", "ma fi faaydi", ""],
    ["chill", "Relaxed, in a good mood", "رايق", "raaye2", "رايق", "raaye2", ""],
    ["funny", "He's funny / likeable", "دمه خفيف", "dammu khafiif", "دمه خفيف", "dammo khfiif", "Opposite: dammu ti2iil / dammo t2iil."],
    ["my-luck", "Just my luck!", "حظي كده", "7aZZi kida", "حظي هيك", "7aZZi heek", ""],
    ["bless-hands", "Bless your hands (after a meal)", "تسلم إيدك", "tislam iidak", "تسلم إيدك", "tislam iidak", "Reply: w iidak / tislam."]
  ],
  g: [
    ["Proverbs keep the dialect's verb", "Even fixed sayings follow the dialect: Egyptian drops b- after zayy ma (tizra3 ti7Sud), Levantine keeps it (btizra3 bti7Sod).",
      [["You reap what you sow", "زي ما تزرع تحصد — zayy ma tizra3 ti7Sud", "متل ما بتزرع بتحصد — mitl ma btizra3 bti7Sod"]]],
    ["Without: min gheer / bala", "Egyptian says min gheer (or bidoon), Levantine says bala. Both work with nouns.",
      [["Coffee without sugar", "قهوة من غير سكر — ahwa min gheer sukkar", "قهوة بلا سكر — 2ahwe bala sikkar"]]],
    ["Describing character with the body", "Arabic describes people through body parts: dammu khafiif (light blood = funny), 2albu abyaD (white heart = kind), lisaanu Tawiil (long tongue = rude). Change the ending for the person.",
      [["She's so funny", "دمها خفيف أوي — dammaha khafiif awi", "دمها كتير خفيف — damma ktiir khfiif"]]]
  ],
  b: [
    ["What's past is past.", ["illi faat maat", "اللي فات مات"], ["yalli maDa maDa", "اللي مضى مضى", "illi maDa maDa"], ["past-gone"]],
    ["Careful, the walls have ears.", ["khalli baalak, il-7iTaan liiha widaan", "خلي بالك الحيطان ليها ودان"], ["diir baalak, il-7iTaan ilha dneen", "دير بالك الحيطان الها دنين"], ["walls-ears"]],
    ["Like father, like son!", ["ibn il-wizz 3awwaam", "ابن الوز عوام"], ["hash-shibl min hal-asad", "هالشبل من هالاسد"], ["like-father"]],
    ["That's all talk.", ["da kalaam faaDi", "ده كلام فاضي"], ["hayda 7aki faaDi", "هيدا حكي فاضي"], ["empty-talk"]],
    ["He's really funny.", ["dammu khafiif awi", "دمه خفيف اوي"], ["dammo ktiir khfiif", "دمه كتير خفيف", "دمو كتير خفيف", "dammo khfiif ktiir"], ["funny"]],
    ["There's no point.", ["mafiish fayda", "مفيش فايده"], ["ma fi faaydi", "ما في فايده"], ["no-point"]]
  ],
  scen: "Your AI partner shares office gossip and family news. React to each piece with the proverb or idiom that fits, then explain in your own words why you chose it.",
  sp: {
    eg: [
      ["اتخانقت مع صاحبي من سنة، بس لسه زعلان.", "itkhaani2t ma3a Saa7bi min sana, bass lissa za3laan.", "I fell out with my friend a year ago, but I'm still upset.", ["illi faat maat", "اللي فات مات", "faat maat"], "ya 3amm, illi faat maat. kallimu."],
      ["ابن صاحبي بيرسم حلو زي أبوه بالظبط.", "ibn Saa7bi biyirsim 7ilw zayy abuuh biZ-Zabt.", "My friend's son draws beautifully, just like his dad.", ["ibn il-wizz", "ابن الوز", "3awwaam", "عوام"], "Tab3an, ibn il-wizz 3awwaam!"],
      ["الناس بيقولوا إن المدير هيمشي.", "in-naas biy2uulu inn il-mudiir hayimshi.", "People are saying the manager is leaving.", ["dukhkhaan", "دخان", "naar", "نار"], "mafiish dukhkhaan min gheer naar."],
      ["بقالي ساعة بكلمه وهو مش بيرد.", "ba2aali saa3a bakallimu w huwwa mish biyrudd.", "I've been talking to him for an hour and he won't answer.", ["widn min Tiin", "ودن من طين", "3agiin", "عجين"], "3aamil widn min Tiin w widn min 3agiin!"],
      ["مرتبي زاد مية جنيه بس.", "murattabi zaad miit gineeh bass.", "My salary only went up by 100 pounds.", ["a7san min mafiish", "احسن من مفيش"], "a7san min mafiish!"]
    ],
    lv: [
      ["تخانقت مع رفيقي من سنة، بس بعدني زعلان.", "tkhaana2t ma3 rfii2i min sene, bass ba3edni za3laan.", "I fell out with my friend a year ago, but I'm still upset.", ["yalli maDa maDa", "اللي مضى مضى", "maDa maDa"], "yalli maDa maDa. 7aakii."],
      ["ابن رفيقي بيرسم حلو متل بيو بالزبط.", "ibn rfii2i birsom 7ilu mitl bayyo biz-zabT.", "My friend's son draws beautifully, just like his dad.", ["hash-shibl", "هالشبل", "hal-asad", "هالاسد"], "akiid, hash-shibl min hal-asad!"],
      ["الناس عم يقولوا إنو المدير رح يفل.", "in-naas 3am y2uulu inno il-mudiir ra7 yfill.", "People are saying the manager is leaving.", ["dkhaan", "دخان", "naar", "نار"], "ma fi dkhaan bala naar."],
      ["صرلي ساعة عم احكيه وهو ما عم يرد.", "Sarli saa3a 3am i7kii w huwwe ma 3am yrudd.", "I've been talking to him for an hour and he won't answer.", ["idn min Tiin", "ادن من طين", "3ajiin", "عجين"], "3aamel idn min Tiin w idn min 3ajiin!"],
      ["معاشي زاد مية دولار بس.", "ma3aashi zaad miit dolaar bass.", "My salary only went up by 100 dollars.", ["a7san min bala", "احسن من بلا"], "a7san min bala!"]
    ]
  },
  li: {
    eg: ["Office gossip", [
      ["Nour", "سمعت؟ بيقولوا إن أحمد هيسيب الشركة.", "simi3t? biy2uulu inn A7mad hayisiib ish-shirka.", "Did you hear? They say Ahmed is leaving the company."],
      ["Sam", "بجد؟ مين قالك؟", "bi-gadd? miin 2aalik?", "Really? Who told you?"],
      ["Nour", "مش مهم. بس مفيش دخان من غير نار.", "mish muhimm. bass mafiish dukhkhaan min gheer naar.", "Doesn't matter. But there's no smoke without fire."],
      ["Sam", "وطي صوتك! الحيطان ليها ودان.", "waTTi Sootik! il-7iTaan liiha widaan.", "Lower your voice! The walls have ears."],
      ["Nour", "ماشي... بس لو مشي، أحسن من مفيش، هاخد مكتبه!", "maashi... bass law mishi, a7san min mafiish, haakhud maktabu!", "OK... but if he goes, better than nothing, I'll take his office!"],
      ["Sam", "دمك خفيف أوي!", "dammik khafiif awi!", "You're so funny!"]
    ], [["What's the rumour?", ["Ahmed is leaving the company", "Ahmed got promoted", "Nour is leaving", "The office is closing"]], ["Why does Sam tell her to lower her voice?", ["The walls have ears", "The café is quiet", "The boss is on the phone", "He has a headache"]], ["What does Nour want?", ["Ahmed's office", "Ahmed's job", "A pay rise", "A holiday"]]]],
    lv: ["Office gossip", [
      ["Rana", "سمعت؟ عم يقولوا إنو أحمد رح يترك الشركة.", "sme3et? 3am y2uulu inno A7mad ra7 yitrok ish-shirke.", "Did you hear? They say Ahmed is leaving the company."],
      ["Sam", "عنجد؟ مين قلك؟", "3anjadd? miin 2allik?", "Really? Who told you?"],
      ["Rana", "مش مهم. بس ما في دخان بلا نار.", "mish muhimm. bass ma fi dkhaan bala naar.", "Doesn't matter. But there's no smoke without fire."],
      ["Sam", "وطي صوتك! الحيطان إلها دنين.", "waTTi Sootik! il-7iTaan ilha dneen.", "Lower your voice! The walls have ears."],
      ["Rana", "ماشي... بس إذا فل، أحسن من بلا، باخد مكتبه!", "maashi... bass iza fall, a7san min bala, baakhod maktabo!", "OK... but if he goes, better than nothing, I'll take his office!"],
      ["Sam", "دمك كتير خفيف!", "dammik ktiir khfiif!", "You're so funny!"]
    ], [["\"ma fi dkhaan bala naar\" means…", ["No smoke without fire", "Don't play with fire", "It's too hot", "There's no gas"]], ["\"il-7iTaan ilha dneen\" means…", ["The walls have ears", "The walls are thin", "The house is old", "Listen carefully"]], ["\"a7san min bala\" means…", ["Better than nothing", "Better than before", "Much better", "Not good enough"]]]]
  },
  pairs: [["What's past is past", "illi faat maat", "yalli maDa maDa"], ["without", "min gheer", "bala"], ["all talk", "kalaam faaDi", "7aki faaDi"], ["There's no point", "mafiish fayda", "ma fi faaydi"], ["Really?", "bi-gadd?", "3anjadd?"], ["he's leaving (a job)", "hayimshi", "ra7 yfill"], ["salary", "murattab", "ma3aash"], ["ears", "widaan", "dneen"]],
  sounds: ["Egyptian widn/widaan vs Levantine idn/dneen (ear/ears).", "Proverbs keep the dialect's verb form: Egyptian tizra3 ti7Sud, Levantine btizra3 bti7Sod.", "\"Without\": Egyptian min gheer, Levantine bala."],
  sort: [["اللي فات مات", "illi faat maat", "eg"], ["اللي مضى مضى", "yalli maDa maDa", "lv"], ["ابن الوز عوام", "ibn il-wizz 3awwaam", "eg"], ["هالشبل من هالأسد", "hash-shibl min hal-asad", "lv"], ["أحسن من مفيش", "a7san min mafiish", "eg"], ["أحسن من بلا", "a7san min bala", "lv"], ["كلام فاضي", "kalaam faaDi", "eg"], ["حكي فاضي", "7aki faaDi", "lv"], ["مفيش فايدة", "mafiish fayda", "eg"], ["ما في فايدة", "ma fi faaydi", "lv"]],
  sw: [["eg", "اللي فات مات", "illi faat maat", "What's past is past", ["yalli maDa maDa", "اللي مضى مضى", "illi maDa maDa"]], ["lv", "حكي فاضي", "7aki faaDi", "All talk", ["kalaam faaDi", "كلام فاضي"]], ["eg", "مفيش دخان من غير نار", "mafiish dukhkhaan min gheer naar", "No smoke without fire", ["ma fi dkhaan bala naar", "ما في دخان بلا نار"]], ["lv", "أحسن من بلا", "a7san min bala", "Better than nothing", ["a7san min mafiish", "احسن من مفيش"]], ["eg", "ابن الوز عوام", "ibn il-wizz 3awwaam", "Like father, like son", ["hash-shibl min hal-asad", "هالشبل من هالاسد"]], ["lv", "عنجد؟", "3anjadd?", "Really?", ["bi-gadd", "بجد"]]],
  extra: ["Tell your AI partner three pieces of real news and react to each with a proverb.", "Describe three people you know using body idioms (dammu khafiif, 2albu abyaD, raaso yaabes).", "Write the 14 idioms on cards: English on one side, both dialects on the other."]
});

arDef(71, {
  title: "Society and change",
  goal: "Talk about how life, prices and people have changed, and give your opinion.",
  targets: ["Compare the past and now with kaan + habitual verbs", "Say something \"became\" (ba2a / Saar)", "Give and defend an opinion about society", "Talk about prices, generations and emigration"],
  v: [
    ["soc-society", "Society", "المجتمع", "il-mugtama3", "المجتمع", "il-mujtama3", "Egyptian g, Levantine j."],
    ["soc-generation", "Generation", "الجيل", "ig-geel", "الجيل", "ij-jiil", ""],
    ["soc-changed", "It changed", "اتغير", "itghayyar", "تغير", "tghayyar", ""],
    ["soc-traditions", "Customs / traditions", "العادات", "il-3aadaat", "العادات", "il-3aadaat", ""],
    ["soc-prices", "Prices", "الأسعار", "il-as3aar", "الأسعار", "il-as3aar", ""],
    ["soc-cost", "The high cost of living", "الغلا", "il-ghala", "الغلا", "il-ghala", ""],
    ["soc-youth", "Young people", "الشباب", "ish-shabaab", "الشباب", "ish-shabaab", ""],
    ["soc-emigrate", "To emigrate", "يهاجر", "yihaagir", "يهاجر", "yhaajer", ""],
    ["soc-chance", "Opportunity", "فرصة", "furSa", "فرصة", "furSa", "Plural furaS."],
    ["soc-nowadays", "Nowadays", "الأيام دي", "il-ayyaam di", "هالأيام", "hal-ayyaam", ""],
    ["soc-became", "It became", "بقى", "ba2a", "صار", "Saar", "Feminine: ba2it / Saaret."],
    ["soc-worse", "Worse", "أوحش", "aw7ash", "أسوأ", "aswa2", ""],
    ["soc-marriage", "Marriage", "الجواز", "ig-gawaaz", "الزواج", "iz-zawaaj", ""],
    ["soc-i-think", "I think that…", "أنا شايف إن…", "ana shaayif inn…", "أنا شايف إنو…", "ana shaayef inno…", "Women: shayfa / shaayfe."]
  ],
  g: [
    ["Then and now", "\"Used to\" is kaan + present verb. Egyptian keeps b- (kunna bnu23ud), Levantine usually drops it (kinna ni23od). Contrast with zamaan… / dilwa2ti… or halla2…",
      [["We used to sit together every day", "كنا بنقعد مع بعض كل يوم — kunna bnu23ud ma3a ba3D kull yoom", "كنا نقعد سوا كل يوم — kinna ni23od sawa kill yoom"]]],
    ["It became: ba2a / Saar", "For change over time, Egyptian uses ba2a, Levantine uses Saar. Both agree with the subject: ba2it / Saaret for feminine.",
      [["Everything became expensive", "كل حاجة بقت غالية — kull 7aaga ba2it ghalya", "كل شي صار غالي — kill shi Saar ghaali"]]],
    ["Giving an opinion", "Start with ana shaayif inn… (Egypt) or ana shaayef inno… (Levant), or fi ra2yi / b-ra2yi (in my opinion). Then give a reason with 3ashaan / la2anno.",
      [["In my opinion, life was simpler", "في رأيي الحياة كانت أبسط — fi ra2yi il-7ayaa kaanit absaT", "برأيي الحياة كانت أبسط — b-ra2yi il-7ayaa kaanet absaT"]]]
  ],
  b: [
    ["Prices have gone up a lot.", ["il-as3aar ghilyit awi", "الاسعار غليت اوي", "il-as3aar zaadit awi"], ["il-as3aar ghilyet ktiir", "الاسعار غليت كتير", "il-as3aar zaadet ktiir"], ["soc-prices"]],
    ["The new generation is different.", ["ig-geel ig-gidiid mukhtalif", "الجيل الجديد مختلف"], ["ij-jiil ij-jdiid mukhtalif", "الجيل الجديد مختلف", "ij-jiil ij-jdiid mkhtilef"], ["soc-generation"]],
    ["Everything became expensive.", ["kull 7aaga ba2it ghalya", "كل حاجه بقت غاليه"], ["kill shi Saar ghaali", "كل شي صار غالي"], ["soc-became"]],
    ["Young people want to emigrate.", ["ish-shabaab 3ayziin yihagru", "الشباب عايزين يهاجروا"], ["ish-shabaab baddhon yhaajru", "الشباب بدهم يهاجروا"], ["soc-youth", "soc-emigrate"]],
    ["Customs are changing.", ["il-3aadaat bititghayyar", "العادات بتتغير"], ["il-3aadaat 3am titghayyar", "العادات عم تتغير"], ["soc-traditions"]],
    ["I think society has changed.", ["ana shaayif inn il-mugtama3 itghayyar", "انا شايف ان المجتمع اتغير"], ["ana shaayef inno il-mujtama3 tghayyar", "انا شايف انو المجتمع تغير"], ["soc-i-think", "soc-society", "soc-changed"]]
  ],
  scen: "Your AI partner plays an older relative who thinks everything was better in the past. Compare then and now (prices, phones, marriage, jobs), agree on some points and push back on others with reasons.",
  sp: {
    eg: [
      ["إيه أكتر حاجة اتغيرت في بلدك؟", "eh aktar 7aaga itghayyarit fi baladak?", "What has changed most in your country?", ["itghayyar", "اتغير", "as3aar", "اسعار", "ghala", "غلا"], "il-as3aar itghayyarit khaaliS, kull 7aaga ba2it ghalya."],
      ["الجيل الجديد مختلف عن جيلك؟", "ig-geel ig-gidiid mukhtalif 3an geelak?", "Is the new generation different from yours?", ["mukhtalif", "مختلف", "geel", "جيل"], "aywa, mukhtalif khaaliS. 3ayshiin 3ala il-mobaayil."],
      ["تفتكر الشباب ليه بيهاجروا؟", "tiftikir ish-shabaab leeh biyhagru?", "Why do you think young people emigrate?", ["furSa", "فرصه", "furaS", "فرص", "shughl", "شغل"], "3ashaan mafiish furaS shughl kifaaya."],
      ["زمان كان أحسن ولا دلوقتي؟", "zamaan kaan a7san walla dilwa2ti?", "Was it better in the past or now?", ["a7san", "احسن", "zamaan", "زمان"], "fiih 7agaat zamaan kaanit a7san, w fiih 7agaat dilwa2ti a7san."],
      ["رأيك إيه في السوشيال ميديا؟", "ra2yak eh fis-soshyal midya?", "What do you think of social media?", ["shaayif", "شايف", "ra2yi", "رايي", "midya", "ميديا"], "ana shaayif innaha mufiida bass bitDayya3 wa2t."]
    ],
    lv: [
      ["شو أكتر شي تغير ببلدك؟", "shu aktar shi tghayyar b-baladak?", "What has changed most in your country?", ["tghayyar", "تغير", "as3aar", "اسعار", "ghala", "غلا"], "il-as3aar tghayyaret ktiir, kill shi Saar ghaali."],
      ["الجيل الجديد مختلف عن جيلك؟", "ij-jiil ij-jdiid mukhtalif 3an jiilak?", "Is the new generation different from yours?", ["mukhtalif", "مختلف", "jiil", "جيل"], "ee, ktiir mukhtalif. 3aayshiin 3al-mobaayl."],
      ["ليش برأيك الشباب عم يهاجروا؟", "leesh b-ra2yak ish-shabaab 3am yhaajru?", "Why do you think young people emigrate?", ["furSa", "فرصه", "furaS", "فرص", "shighl", "شغل"], "la2anno ma fi furaS shighl kfaaye."],
      ["زمان كان أحسن ولا هلق؟", "zamaan kaan a7san walla halla2?", "Was it better in the past or now?", ["a7san", "احسن", "zamaan", "زمان"], "fi shaghlaat zamaan kaanet a7san, w fi shaghlaat halla2 a7san."],
      ["شو رأيك بالسوشيال ميديا؟", "shu ra2yak bis-soshyal midya?", "What do you think of social media?", ["shaayef", "شايف", "b-ra2yi", "برايي", "midya", "ميديا"], "ana shaayef inna mfiide bass bitDayye3 wa2t."]
    ]
  },
  li: {
    eg: ["Grandma and the phone", [
      ["Teta", "زمان يا حبيبي كنا بنقعد مع بعض كل يوم.", "zamaan ya 7abiibi kunna bnu23ud ma3a ba3D kull yoom.", "In the old days, dear, we used to sit together every day."],
      ["Sam", "ودلوقتي يا تيتا؟", "w dilwa2ti ya teta?", "And now, Grandma?"],
      ["Teta", "دلوقتي كل واحد ماسك موبايله.", "dilwa2ti kull waa7id maasik mobaylu.", "Now everyone's holding their phone."],
      ["Sam", "بس الموبايل بيخليني أكلم ولاد عمي برا.", "bass il-mobaayil biykhalliini akallim wilaad 3ammi barra.", "But the phone lets me talk to my cousins abroad."],
      ["Teta", "عندك حق. بس الأسعار كمان! كيلو اللحمة بقى نار.", "3andak 7a2. bass il-as3aar kamaan! kiilu il-la7ma ba2a naar.", "You're right. But the prices too! A kilo of meat costs a fortune now."],
      ["Sam", "فعلا، الدنيا اتغيرت أوي.", "fi3lan, id-dunya itghayyarit awi.", "True, the world has changed a lot."]
    ], [["What did people do in the past, according to Grandma?", ["Sat together every day", "Travelled a lot", "Worked less", "Ate out"]], ["What's good about the phone, for Sam?", ["Talking to cousins abroad", "Watching films", "Playing games", "Work"]], ["\"ba2a naar\" here means…", ["It's become really expensive", "It's on fire", "It's spicy", "It's hot weather"]]]],
    lv: ["Grandma and the phone", [
      ["Teta", "زمان يا حبيبي كنا نقعد سوا كل يوم.", "zamaan ya 7abiibi kinna ni23od sawa kill yoom.", "In the old days, dear, we used to sit together every day."],
      ["Sam", "وهلق يا تيتا؟", "w halla2 ya teta?", "And now, Grandma?"],
      ["Teta", "هلق كل واحد ماسك تلفونه.", "halla2 kill waa7ed maasek telefoono.", "Now everyone's holding their phone."],
      ["Sam", "بس التلفون بيخليني احكي ولاد عمي برا.", "bass it-telefon bikhalliini i7ki wleed 3ammi barra.", "But the phone lets me talk to my cousins abroad."],
      ["Teta", "معك حق. بس الأسعار كمان! كيلو اللحمة صار نار.", "ma3ak 7a22. bass il-as3aar kamaan! kiilo il-la7me Saar naar.", "You're right. But the prices too! A kilo of meat costs a fortune now."],
      ["Sam", "عنجد، الدنيا تغيرت كتير.", "3anjadd, id-dinye tghayyaret ktiir.", "True, the world has changed a lot."]
    ], [["\"kinna ni23od sawa\" means…", ["We used to sit together", "We will sit together", "We're sitting now", "We never sat"]], ["\"ma3ak 7a22\" means…", ["You're right", "You're wrong", "You have money", "You owe me"]], ["\"Saar naar\" here means…", ["It's become really expensive", "It caught fire", "It's spicy", "It's hot weather"]]]]
  },
  pairs: [["it became", "ba2a", "Saar"], ["You're right", "3andak 7a2", "ma3ak 7a22"], ["together", "ma3a ba3D", "sawa"], ["we used to sit", "kunna bnu23ud", "kinna ni23od"], ["in my opinion", "fi ra2yi", "b-ra2yi"], ["the world", "id-dunya", "id-dinye"], ["phone", "mobaayil", "telefon"], ["things", "7agaat", "shaghlaat"]],
  sounds: ["Habitual past: Egyptian kunna bnu23ud (with b-), Levantine kinna ni23od (usually without).", "\"Became\": Egyptian ba2a, Levantine Saar.", "Egyptian g in geel and mugtama3, Levantine j in jiil and mujtama3."],
  sort: [["بقى غالي", "ba2a ghaali", "eg"], ["صار غالي", "Saar ghaali", "lv"], ["عندك حق", "3andak 7a2", "eg"], ["معك حق", "ma3ak 7a22", "lv"], ["مع بعض", "ma3a ba3D", "eg"], ["سوا", "sawa", "lv"], ["في رأيي", "fi ra2yi", "eg"], ["برأيي", "b-ra2yi", "lv"], ["الدنيا اتغيرت", "id-dunya itghayyarit", "eg"], ["الدنيا تغيرت", "id-dinye tghayyaret", "lv"]],
  sw: [["eg", "الأسعار بقت نار", "il-as3aar ba2it naar", "Prices are sky-high", ["il-as3aar Saaret naar", "الاسعار صارت نار"]], ["lv", "معك حق", "ma3ak 7a22", "You're right", ["3andak 7a2", "عندك حق"]], ["eg", "كنا بنقعد مع بعض", "kunna bnu23ud ma3a ba3D", "We used to sit together", ["kinna ni23od sawa", "كنا نقعد سوا"]], ["lv", "برأيي", "b-ra2yi", "In my opinion", ["fi ra2yi", "في رايي"]], ["eg", "الجيل الجديد", "ig-geel ig-gidiid", "The new generation", ["ij-jiil ij-jdiid", "الجيل الجديد"]], ["lv", "الدنيا تغيرت كتير", "id-dinye tghayyaret ktiir", "The world has changed a lot", ["id-dunya itghayyarit awi", "الدنيا اتغيرت اوي"]]],
  extra: ["Talk for three minutes in each dialect: \"How my city has changed in ten years\".", "Ask your AI partner for the opposite opinion on social media and argue back.", "Write five then-and-now sentences using kaan + verb and ba2a / Saar."]
});

arDef(72, {
  title: "Work and ambition: a job interview",
  goal: "Get through a job interview: introduce yourself, sell your experience and talk about goals.",
  targets: ["Introduce your background and experience", "Name your strengths and a weakness honestly", "Say how long you've been doing something (ba2aali / Sarli)", "Talk about salary and five-year goals politely"],
  v: [
    ["int-interview", "Job interview", "مقابلة شغل", "mu2ablit shughl", "مقابلة شغل", "mu2aablet shighl", ""],
    ["int-experience", "Experience", "خبرة", "khibra", "خبرة", "khibra", ""],
    ["int-strength", "Strength", "نقطة قوة", "no2Tit 2uwwa", "نقطة قوة", "no2Tet 2iwwe", ""],
    ["int-weakness", "Weakness", "نقطة ضعف", "no2Tit Da3f", "نقطة ضعف", "no2Tet Da3f", ""],
    ["int-salary", "Salary", "مرتب", "murattab", "معاش", "ma3aash", "Levant also says raatib."],
    ["int-team", "Team", "فريق", "fari2", "فريق", "fari2", ""],
    ["int-goal", "Goal", "هدف", "hadaf", "هدف", "hadaf", ""],
    ["int-company", "Company", "شركة", "shirka", "شركة", "shirke", ""],
    ["int-in-charge", "In charge / responsible", "مسؤول", "mas2uul", "مسؤول", "mas2uul", ""],
    ["int-hire", "To hire", "يعين", "yi3ayyin", "يوظف", "ywaZZef", ""],
    ["int-why-you", "Why should we choose you?", "ليه نختارك؟", "leeh nikhtaarak?", "ليش نختارك؟", "leesh nikhtaarak?", ""],
    ["int-five-years", "In five years", "بعد خمس سنين", "ba3d khamas siniin", "بعد خمس سنين", "ba3ed khams sniin", ""],
    ["int-polite-you", "You (polite)", "حضرتك", "HaDritak", "حضرتك", "HaDirtak", "Used with interviewers, officials and older people."],
    ["int-excited", "Excited", "متحمس", "mit7ammis", "متحمس", "mit7ammes", ""]
  ],
  g: [
    ["Polite you: HaDritak", "In an interview, the interviewer may call you HaDritak (Egypt) / HaDirtak (Levant). Use it back to show respect. The verb stays in the normal \"you\" form.",
      [["Where have you worked before?", "حضرتك اشتغلت فين قبل كده؟ — HaDritak ishtaghalt feen 2abl kida?", "حضرتك وين اشتغلت قبل؟ — HaDirtak ween shtaghalt 2abel?"]]],
    ["I've been … for: ba2aali / Sarli", "Egyptian ba2aali + time + verb (bashtaghal). Levantine Sarli + time + 3am + verb (3am ishtighil). The ending changes for the person: ba2aalak / Sarlak.",
      [["I've been working for three years", "بقالي تلت سنين بشتغل — ba2aali talat siniin bashtaghal", "صرلي تلت سنين عم اشتغل — Sarli tlett sniin 3am ishtighil"]]],
    ["Goals: nifsi / baddi", "Egyptian nifsi ab2a… (I'd love to become…), Levantine baddi Siir… (I want to become…). Both can add inshalla.",
      [["I'd love to become a manager", "نفسي أبقى مدير — nifsi ab2a mudiir", "بدي صير مدير — baddi Siir mudiir"]]]
  ],
  b: [
    ["I have five years of experience.", ["3andi khibra khamas siniin", "عندي خبره خمس سنين"], ["3andi khibra khams sniin", "عندي خبره خمس سنين"], ["int-experience"]],
    ["My strength is working in a team.", ["no2Tit 2uwwiti ish-shughl fi fari2", "نقطه قوتي الشغل في فريق"], ["no2Tet 2iwweti ish-shighl b-fari2", "نقطه قوتي الشغل بفريق"], ["int-strength", "int-team"]],
    ["How much is the salary?", ["il-murattab kaam", "المرتب كام"], ["2addeesh il-ma3aash", "قديش المعاش"], ["int-salary"]],
    ["Why should we choose you?", ["leeh nikhtaarak", "ليه نختارك"], ["leesh nikhtaarak", "ليش نختارك"], ["int-why-you"]],
    ["In five years I want to be a manager.", ["ba3d khamas siniin 3aayiz ab2a mudiir", "بعد خمس سنين عايز ابقى مدير", "ba3d khamas siniin nifsi ab2a mudiir"], ["ba3ed khams sniin baddi Siir mudiir", "بعد خمس سنين بدي صير مدير"], ["int-five-years"]],
    ["I'm really excited about the company.", ["ana mit7ammis awi lish-shirka", "انا متحمس اوي للشركه"], ["ana ktiir mit7ammes lish-shirke", "انا كتير متحمس للشركه"], ["int-excited", "int-company"]]
  ],
  scen: "Your AI partner interviews you for a job you'd really want. Introduce yourself, sell your experience, handle the weakness question, ask about the team, and finish with your five-year goal. Use HaDritak / HaDirtak once or twice.",
  sp: {
    eg: [
      ["عرفني بنفسك.", "3arrafni bi-nafsak.", "Tell me about yourself.", ["ismi", "اسمي", "ishtaghalt", "اشتغلت", "khibra", "خبره"], "ismi Sam, w 3andi khibra talat siniin fil-mabii3aat."],
      ["إيه نقطة قوتك؟", "eh no2Tit 2uwwitak?", "What's your strength?", ["2uwwiti", "قوتي", "fari2", "فريق"], "no2Tit 2uwwiti inni bashtaghal kwayyis fi fari2."],
      ["وإيه نقطة ضعفك؟", "w eh no2Tit Da3fak?", "And your weakness?", ["Da3fi", "ضعفي", "Da3f", "ضعف"], "no2Tit Da3fi inni ba7ibb kull 7aaga tib2a mazbuuTa."],
      ["ليه عايز تشتغل معانا؟", "leeh 3aayiz tishtaghal ma3aana?", "Why do you want to work with us?", ["shirka", "شركه", "3ashaan", "عشان"], "3ashaan ish-shirka kibiira w fiiha furaS."],
      ["شايف نفسك فين بعد خمس سنين؟", "shaayif nafsak feen ba3d khamas siniin?", "Where do you see yourself in five years?", ["mudiir", "مدير", "ab2a", "ابقى", "mas2uul", "مسؤول"], "nifsi ab2a mudiir fari2."]
    ],
    lv: [
      ["عرفني عن حالك.", "3arrefni 3an 7aalak.", "Tell me about yourself.", ["ismi", "اسمي", "shtaghalt", "اشتغلت", "khibra", "خبره"], "ismi Sam, w 3andi khibra tlett sniin bil-mabii3aat."],
      ["شو نقطة قوتك؟", "shu no2Tet 2iwwtak?", "What's your strength?", ["2iwweti", "قوتي", "fari2", "فريق"], "no2Tet 2iwweti inni bishtighil mnii7 b-fari2."],
      ["وشو نقطة ضعفك؟", "w shu no2Tet Da3fak?", "And your weakness?", ["Da3fi", "ضعفي", "Da3f", "ضعف"], "no2Tet Da3fi inni b7ibb kill shi ykuun mazbuuT."],
      ["ليش بدك تشتغل معنا؟", "leesh baddak tishtighil ma3na?", "Why do you want to work with us?", ["shirke", "شركه", "la2anno", "لانو"], "la2anno ish-shirke kbiire w fiya furaS."],
      ["وين شايف حالك بعد خمس سنين؟", "ween shaayef 7aalak ba3ed khams sniin?", "Where do you see yourself in five years?", ["mudiir", "مدير", "Siir", "صير", "mas2uul", "مسؤول"], "baddi Siir mudiir fari2."]
    ]
  },
  li: {
    eg: ["The interview", [
      ["HR", "أهلا بحضرتك. اتفضل اقعد.", "ahlan bi-HaDritak. itfaDDal u23ud.", "Welcome. Please, have a seat."],
      ["Sam", "شكرا. أنا متحمس أوي للفرصة دي.", "shukran. ana mit7ammis awi lil-furSa di.", "Thanks. I'm really excited about this opportunity."],
      ["HR", "حضرتك اشتغلت فين قبل كده؟", "HaDritak ishtaghalt feen 2abl kida?", "Where have you worked before?"],
      ["Sam", "اشتغلت تلت سنين في شركة سياحة، كنت مسؤول عن فريق.", "ishtaghalt talat siniin fi sharikit siyaa7a, kunt mas2uul 3an fari2.", "I worked three years at a tourism company. I was in charge of a team."],
      ["HR", "حلو. ومتوقع مرتب كام؟", "7ilw. w mitwa22a3 murattab kaam?", "Nice. And what salary are you expecting?"],
      ["Sam", "حوالي عشرين ألف، بس الخبرة أهم عندي.", "7awaali 3ishriin alf, bass il-khibra ahamm 3andi.", "Around twenty thousand, but the experience matters more to me."]
    ], [["Where did Sam work before?", ["A tourism company", "A bank", "A school", "A hospital"]], ["What was Sam in charge of?", ["A team", "The accounts", "Sales calls", "The website"]], ["What salary does Sam expect?", ["Around twenty thousand", "Around two thousand", "Two hundred thousand", "He won't say"]]]],
    lv: ["The interview", [
      ["HR", "أهلا وسهلا. تفضل اقعد.", "ahla w sahla. tfaDDal 2o3od.", "Welcome. Please, have a seat."],
      ["Sam", "شكرا. أنا كتير متحمس لهالفرصة.", "shukran. ana ktiir mit7ammes la-hal-furSa.", "Thanks. I'm really excited about this opportunity."],
      ["HR", "وين اشتغلت قبل؟", "ween shtaghalt 2abel?", "Where have you worked before?"],
      ["Sam", "اشتغلت تلت سنين بشركة سياحة، كنت مسؤول عن فريق.", "shtaghalt tlett sniin b-sharket siyaa7a, kint mas2uul 3an fari2.", "I worked three years at a tourism company. I was in charge of a team."],
      ["HR", "حلو. وقديش متوقع معاش؟", "7ilu. w 2addeesh mitwa22e3 ma3aash?", "Nice. And what salary are you expecting?"],
      ["Sam", "شي ألف ومية دولار، بس الخبرة أهم عندي.", "shi alf w miit dolaar, bass il-khibra ahamm 3andi.", "About eleven hundred dollars, but the experience matters more to me."]
    ], [["\"2addeesh mitwa22e3 ma3aash?\" means…", ["What salary do you expect?", "How long have you worked?", "When can you start?", "Where do you live?"]], ["\"kint mas2uul 3an fari2\" means…", ["I was in charge of a team", "I was part of a team", "I left the team", "I built a team website"]], ["How much does Sam expect?", ["About 1,100 dollars", "About 100 dollars", "About 11,000 dollars", "He won't say"]]]]
  },
  pairs: [["salary", "murattab", "ma3aash"], ["I've been working for…", "ba2aali … bashtaghal", "Sarli … 3am ishtighil"], ["Tell me about yourself", "3arrafni bi-nafsak", "3arrefni 3an 7aalak"], ["How much?", "kaam?", "2addeesh?"], ["I'd love to become…", "nifsi ab2a…", "baddi Siir…"], ["before", "2abl kida", "2abel"], ["company", "shirka", "shirke"], ["Please sit", "itfaDDal u23ud", "tfaDDal 2o3od"]],
  sounds: ["Egyptian ba2aali vs Levantine Sarli: \"I've been … for\".", "Egyptian kaam vs Levantine 2addeesh for \"how much\".", "Final -a in Egypt (shirka) often sounds -e in Lebanon (shirke)."],
  sort: [["مرتب", "murattab", "eg"], ["معاش", "ma3aash", "lv"], ["بقالي", "ba2aali", "eg"], ["صرلي", "Sarli", "lv"], ["كام", "kaam", "eg"], ["قديش", "2addeesh", "lv"], ["عرفني بنفسك", "3arrafni bi-nafsak", "eg"], ["عرفني عن حالك", "3arrefni 3an 7aalak", "lv"], ["أبقى مدير", "ab2a mudiir", "eg"], ["صير مدير", "Siir mudiir", "lv"]],
  sw: [["eg", "المرتب كام؟", "il-murattab kaam?", "How much is the salary?", ["2addeesh il-ma3aash", "قديش المعاش"]], ["lv", "صرلي سنتين عم اشتغل", "Sarli santein 3am ishtighil", "I've been working for two years", ["ba2aali sanateen bashtaghal", "بقالي سنتين بشتغل"]], ["eg", "عرفني بنفسك", "3arrafni bi-nafsak", "Tell me about yourself", ["3arrefni 3an 7aalak", "عرفني عن حالك"]], ["lv", "ليش نختارك؟", "leesh nikhtaarak?", "Why should we choose you?", ["leeh nikhtaarak", "ليه نختارك"]], ["eg", "نقطة قوتي", "no2Tit 2uwwiti", "My strength", ["no2Tet 2iwweti", "نقطه قوتي"]], ["lv", "بدي صير مدير", "baddi Siir mudiir", "I want to become a manager", ["3aayiz ab2a mudiir", "عايز ابقى مدير", "nifsi ab2a mudiir"]]],
  extra: ["Prepare a 60-second \"tell me about yourself\" in each dialect and record it.", "Ask your AI partner to interview you for your dream job, then a job you'd hate.", "Write your strength, your weakness and your five-year goal in both dialects."]
});

arDef(73, {
  title: "Arguing and making up",
  goal: "Hold your ground in an argument, then calm things down and make up.",
  targets: ["Complain and defend yourself without being rude", "Use past negatives (makansh / ma kaan)", "Calm someone down and apologise", "Make up and move on"],
  v: [
    ["arg-fight", "A row / fight", "خناقة", "khinaa2a", "مشكل", "mashkal", "Syrian: mashkle."],
    ["arg-upset", "Upset", "زعلان", "za3laan", "زعلان", "za3laan", "Women: za3laana / za3laane."],
    ["arg-shout", "To shout", "يزعق", "yiza33a2", "يصرخ", "yiSrakh", ""],
    ["arg-fault", "My fault", "غلطتي", "ghalTiti", "غلطتي", "ghalTti", ""],
    ["arg-sorry", "I'm sorry", "أنا آسف", "ana aasif", "أنا آسف", "ana aasef", "Women: aasfa / aasfe."],
    ["arg-not-mean", "I didn't mean it", "مكنش قصدي", "makansh 2aSdi", "ما كان قصدي", "ma kaan 2aSdi", ""],
    ["arg-calm", "Calm down", "اهدى", "ihda", "روق", "rawwe2", "Also in the Levant: hadde 7aalak."],
    ["arg-listen", "Listen to me", "اسمعني", "isma3ni", "اسمعني", "sma3ni", ""],
    ["arg-make-up", "We make up", "نتصالح", "nitSaala7", "منتصالح", "mnitSaala7", ""],
    ["arg-forgive", "Forgive me", "سامحني", "saami7ni", "سامحني", "saame7ni", "To a woman: sam7iini / saam7iini."],
    ["arg-exaggerate", "You're making a big deal of it", "إنت بتكبر الموضوع", "inta bitkabbar il-mawDuu3", "إنت عم تكبر الموضوع", "inte 3am tkabbir il-mawDuu3", ""],
    ["arg-enough", "Enough / OK, done", "خلاص", "khalaaS", "خلص", "khalaS", ""],
    ["arg-get-me", "You don't understand me", "إنت مش فاهمني", "inta mish fahimni", "إنت مش فاهمني", "inte mish faahemni", ""],
    ["arg-never-mind", "Never mind / sorry", "معلش", "ma3lesh", "معلش", "ma3lesh", ""]
  ],
  g: [
    ["Softening the blow", "Start complaints with ana za3laan 3ashaan… / ana za3laan la2anno… instead of attacking. Apologise with ana aasif + makansh 2aSdi / ma kaan 2aSdi.",
      [["I'm sorry, I didn't mean it", "أنا آسف، مكنش قصدي — ana aasif, makansh 2aSdi", "أنا آسف، ما كان قصدي — ana aasef, ma kaan 2aSdi"]]],
    ["Past negatives", "Egyptian wraps the verb: ma…sh (ma2ultish, makansh). Levantine puts ma in front: ma 2elt, ma kaan.",
      [["I didn't say that!", "مقلتش كده! — ma2ultish kida!", "ما قلت هيك! — ma 2elt heek!"]]],
    ["\"You always…\"", "Complaints use dayman (both dialects) + present or adjective. To defend: mish dayman! (not always!).",
      [["You're always late!", "إنت دايما متأخر! — inta dayman mit2akhkhar!", "إنت دايما متأخر! — inte dayman mit2akhkher!"]]]
  ],
  b: [
    ["I'm sorry, I didn't mean it.", ["ana aasif, makansh 2aSdi", "انا اسف مكنش قصدي"], ["ana aasef, ma kaan 2aSdi", "انا اسف ما كان قصدي"], ["arg-sorry", "arg-not-mean"]],
    ["Calm down a bit.", ["ihda shwayya", "اهدى شويه"], ["rawwe2 shway", "روق شوي"], ["arg-calm"]],
    ["You're making a big deal of it.", ["inta bitkabbar il-mawDuu3", "انت بتكبر الموضوع"], ["inte 3am tkabbir il-mawDuu3", "انت عم تكبر الموضوع"], ["arg-exaggerate"]],
    ["It's not my fault!", ["di mish ghalTiti", "دي مش غلطتي", "mish ghalTiti"], ["mish ghalTti", "مش غلطتي", "hayde mish ghalTti"], ["arg-fault"]],
    ["Forgive me.", ["saami7ni", "سامحني"], ["saame7ni", "سامحني"], ["arg-forgive"]],
    ["Listen to me, you don't understand me.", ["isma3ni, inta mish fahimni", "اسمعني انت مش فاهمني"], ["sma3ni, inte mish faahemni", "اسمعني انت مش فاهمني"], ["arg-listen", "arg-get-me"]]
  ],
  scen: "Your AI partner is a friend who's upset with you (you cancelled plans twice). Defend yourself at first, then listen, apologise properly and make up. Keep it real: don't give in on the first line.",
  sp: {
    eg: [
      ["إنت اتأخرت تاني! دايما كده!", "inta it2akhkhart taani! dayman kida!", "You're late again! Always like this!", ["aasif", "اسف", "ma3lesh", "معلش", "za7ma", "زحمه"], "ana aasif, ma3lesh. iz-za7ma kaanit fazii3a."],
      ["ليه ما رديتش على تليفوني؟", "leeh ma radditsh 3ala tilifooni?", "Why didn't you answer my call?", ["makansh", "مكنش", "naayim", "نايم", "mashghuul", "مشغول"], "kunt mashghuul, makansh 2aSdi."],
      ["إنت مش فاهمني خالص!", "inta mish fahimni khaaliS!", "You don't understand me at all!", ["isma3ni", "اسمعني", "afhamak", "افهمك", "2ulli", "قولي"], "Tab isma3ni, ana 3aayiz afhamak. 2ulli eh illi za33alak."],
      ["إنت بتكبر الموضوع.", "inta bitkabbar il-mawDuu3.", "You're making a big deal of it.", ["mish", "مش", "za3laan", "زعلان", "ma3lesh", "معلش"], "mish bakabbar, ana bass za3laan shwayya."],
      ["خلاص، نتصالح؟", "khalaaS, nitSaala7?", "OK, shall we make up?", ["maashi", "ماشي", "nitSaala7", "نتصالح", "khalaaS", "خلاص"], "maashi, khalaaS. ana kamaan aasif."]
    ],
    lv: [
      ["تأخرت مرة تانية! دايما هيك!", "t2akhkhart marra tenye! dayman heek!", "You're late again! Always like this!", ["aasef", "اسف", "ma3lesh", "معلش", "3aj2a", "عجقه"], "ana aasef, ma3lesh. il-3aj2a kaanet ktiir."],
      ["ليش ما رديت على تلفوني؟", "leesh ma raddeit 3a-telefooni?", "Why didn't you answer my call?", ["ma kaan", "ما كان", "naayem", "نايم", "mashghuul", "مشغول"], "kint mashghuul, ma kaan 2aSdi."],
      ["إنت مش فاهمني أبدا!", "inte mish faahemni abadan!", "You don't understand me at all!", ["sma3ni", "اسمعني", "efhamak", "افهمك", "2elli", "قلي"], "Tayyeb sma3ni, baddi efhamak. 2elli shu za33alak."],
      ["إنت عم تكبر الموضوع.", "inte 3am tkabbir il-mawDuu3.", "You're making a big deal of it.", ["mish", "مش", "za3laan", "زعلان", "ma3lesh", "معلش"], "mish 3am kabbir, ana bass za3laan shway."],
      ["خلص، منتصالح؟", "khalaS, mnitSaala7?", "OK, shall we make up?", ["maashi", "ماشي", "mnitSaala7", "منتصالح", "khalaS", "خلص"], "maashi, khalaS. ana kamaan aasef."]
    ]
  },
  li: {
    eg: ["The forgotten birthday", [
      ["Yasmine", "إنت نسيت عيد ميلادي!", "inta nisiit 3iid miilaadi!", "You forgot my birthday!"],
      ["Sam", "لا لا، مكنش قصدي، كنت مضغوط في الشغل.", "la la, makansh 2aSdi, kunt maDghuuT fish-shughl.", "No no, I didn't mean it, I was stressed at work."],
      ["Yasmine", "دايما الشغل! أنا مش مهمة عندك؟", "dayman ish-shughl! ana mish muhimma 3andak?", "Always work! Don't I matter to you?"],
      ["Sam", "إنتي أهم حاجة عندي. أنا آسف بجد. سامحيني.", "inti ahamm 7aaga 3andi. ana aasif bi-gadd. sam7iini.", "You're the most important thing to me. I'm really sorry. Forgive me."],
      ["Yasmine", "ماشي... بس هتعزمني على العشا!", "maashi... bass hati3zimni 3ala il-3asha!", "OK... but you're taking me out to dinner!"],
      ["Sam", "من عينيا! خلاص، اتصالحنا؟", "min 3enayya! khalaaS, itSaala7na?", "Gladly! So, are we good?"]
    ], [["Why is Yasmine upset?", ["Sam forgot her birthday", "Sam was late", "Sam lied", "Sam broke her phone"]], ["What excuse does Sam give?", ["He was stressed at work", "He was ill", "He was travelling", "He lost his phone"]], ["How do they make up?", ["Sam takes her out to dinner", "Sam buys a present", "They watch a film", "They don't make up"]]]],
    lv: ["The forgotten birthday", [
      ["Yasmine", "إنت نسيت عيد ميلادي!", "inte nsiit 3iid miilaadi!", "You forgot my birthday!"],
      ["Sam", "لا لا، ما كان قصدي، كنت مضغوط بالشغل.", "la la, ma kaan 2aSdi, kint maDghuuT bish-shighl.", "No no, I didn't mean it, I was stressed at work."],
      ["Yasmine", "دايما الشغل! أنا مش مهمة عندك؟", "dayman ish-shighl! ana mish muhimme 3andak?", "Always work! Don't I matter to you?"],
      ["Sam", "إنتي أهم شي عندي. أنا آسف عنجد. سامحيني.", "inti ahamm shi 3andi. ana aasef 3anjadd. saam7iini.", "You're the most important thing to me. I'm really sorry. Forgive me."],
      ["Yasmine", "ماشي... بس رح تعزمني على العشا!", "maashi... bass ra7 ti3zimni 3al-3asha!", "OK... but you're taking me out to dinner!"],
      ["Sam", "على راسي! خلص، تصالحنا؟", "3a-raasi! khalaS, tSaala7na?", "Gladly! So, are we good?"]
    ], [["\"ma kaan 2aSdi\" means…", ["I didn't mean it", "I didn't want it", "I wasn't there", "It wasn't mine"]], ["\"saam7iini\" means…", ["Forgive me (to a woman)", "Listen to me", "Help me", "Leave me alone"]], ["\"tSaala7na?\" means…", ["Have we made up?", "Did we fight?", "Are we late?", "Did we agree on a price?"]]]]
  },
  pairs: [["Calm down", "ihda", "rawwe2"], ["I didn't mean it", "makansh 2aSdi", "ma kaan 2aSdi"], ["a row", "khinaa2a", "mashkal"], ["to shout", "yiza33a2", "yiSrakh"], ["really (sincerely)", "bi-gadd", "3anjadd"], ["OK, enough", "khalaaS", "khalaS"], ["I didn't say that", "ma2ultish kida", "ma 2elt heek"], ["we make up", "nitSaala7", "mnitSaala7"]],
  sounds: ["Egyptian past negative wraps the verb (ma2ultish); Levantine just puts ma in front (ma 2elt).", "Levantine khalaS is short; Egyptian khalaaS is long.", "Levantine \"we\" present takes mn-: mnitSaala7."],
  sort: [["خناقة", "khinaa2a", "eg"], ["مشكل", "mashkal", "lv"], ["اهدى", "ihda", "eg"], ["روق", "rawwe2", "lv"], ["مكنش قصدي", "makansh 2aSdi", "eg"], ["ما كان قصدي", "ma kaan 2aSdi", "lv"], ["بيزعق", "biyza33a2", "eg"], ["عم يصرخ", "3am yiSrakh", "lv"], ["مقلتش كده", "ma2ultish kida", "eg"], ["ما قلت هيك", "ma 2elt heek", "lv"]],
  sw: [["eg", "مكنش قصدي", "makansh 2aSdi", "I didn't mean it", ["ma kaan 2aSdi", "ما كان قصدي"]], ["lv", "روق شوي", "rawwe2 shway", "Calm down a bit", ["ihda shwayya", "اهدى شويه"]], ["eg", "إنت بتكبر الموضوع", "inta bitkabbar il-mawDuu3", "You're making a big deal of it", ["inte 3am tkabbir il-mawDuu3", "انت عم تكبر الموضوع"]], ["lv", "ما قلت هيك", "ma 2elt heek", "I didn't say that", ["ma2ultish kida", "مقلتش كده"]], ["eg", "أنا آسف بجد", "ana aasif bi-gadd", "I'm really sorry", ["ana aasef 3anjadd", "انا اسف عنجد"]], ["lv", "خلص، تصالحنا", "khalaS, tSaala7na", "OK, we've made up", ["khalaaS, itSaala7na", "خلاص اتصالحنا"]]],
  extra: ["Role-play a whole argument with your AI partner: three complaints, three defences, then make up.", "Write five \"I didn't…\" sentences in both dialects (ma…sh vs ma).", "Practise apologising to a man and to a woman: saami7ni / sam7iini."]
});

arDef(74, {
  title: "Detailed experiences: the best and worst day",
  goal: "Tell a detailed story about the best and worst days of your life, with feelings and a twist.",
  targets: ["Structure a story: at first, then, suddenly, in the end", "Set the scene with \"while I was…\"", "Describe how you felt at each moment", "Use \"I'll never…\" (3umri ma / 3omri ma)"],
  v: [
    ["exp-best-day", "The best day", "أحلى يوم", "a7la yoom", "أحلى يوم", "a7la yoom", ""],
    ["exp-worst-day", "The worst day", "أوحش يوم", "aw7ash yoom", "أسوأ يوم", "aswa2 yoom", ""],
    ["exp-remember", "I remember", "فاكر", "faakir", "متذكر", "mitzakkir", "Women: fakra / mitzakkra."],
    ["exp-suddenly", "Suddenly", "فجأة", "fag2a", "فجأة", "faj2a", ""],
    ["exp-happened", "It happened", "حصل", "7aSal", "صار", "Saar", ""],
    ["exp-at-first", "At first", "في الأول", "fil-awwil", "بالأول", "bil-awwal", ""],
    ["exp-in-the-end", "In the end", "في الآخر", "fil-aakhir", "بالآخر", "bil-aakher", ""],
    ["exp-never-forget", "I'll never forget", "عمري ما هنسى", "3umri ma hansa", "عمري ما رح انسى", "3omri ma ra7 insa", ""],
    ["exp-felt", "I felt", "حسيت", "7asseet", "حسيت", "7aseet", ""],
    ["exp-lucky", "Lucky", "محظوظ", "ma7Zuuz", "محظوظ", "ma7Zuuz", ""],
    ["exp-cried", "I cried", "عيطت", "3ayyaTt", "بكيت", "bkiit", ""],
    ["exp-laughed", "I laughed", "ضحكت", "Di7ikt", "ضحكت", "Di7ekt", ""],
    ["exp-while", "While I was walking", "وأنا ماشي", "w ana maashi", "وأنا عم إمشي", "w ana 3am imshi", ""],
    ["exp-oh-no", "Oh no! / My goodness!", "يا نهار أبيض!", "ya nahaar abyaD!", "يا ويلي!", "ya wayli!", ""]
  ],
  g: [
    ["Story skeleton", "Hang the story on four hooks: fil-awwil… ba3deen… fag2a… fil-aakhir (Egypt) / bil-awwal… ba3dein… faj2a… bil-aakher (Levant).",
      [["At first I was scared, in the end I laughed", "في الأول كنت خايف، وفي الآخر ضحكت — fil-awwil kunt khaayif, w fil-aakhir Di7ikt", "بالأول كنت خايف، وبالآخر ضحكت — bil-awwal kint khaayef, w bil-aakher Di7ekt"]]],
    ["Setting the scene: w ana…", "\"While I was…\" is w ana + participle or 3am-verb. Egyptian: w ana raayi7 / w ana maashi. Levantine: w ana raaye7 / w ana 3am imshi.",
      [["While I was going to work, it rained", "وأنا رايح الشغل، الدنيا مطرت — w ana raayi7 ish-shughl, id-dinya maTTarit", "وأنا رايح عالشغل، صارت تشتي — w ana raaye7 3ash-shighl, Saaret tshatti"]]],
    ["Never: 3umri ma / 3omri ma", "\"I've never…\" and \"I'll never…\" both use 3umri ma (literally \"my life, not\"). Add the future for \"I'll never\": hansa / ra7 insa.",
      [["I've never seen anything like it", "عمري ما شفت حاجة زي كده — 3umri ma shuft 7aaga zayy kida", "عمري ما شفت شي متل هيك — 3omri ma shift shi mitl heek"]]]
  ],
  b: [
    ["The best day of my life was my graduation.", ["a7la yoom fi 7ayaati kaan yoom it-takharrug", "احلى يوم في حياتي كان يوم التخرج"], ["a7la yoom b-7ayaati kaan yoom it-takharroj", "احلى يوم بحياتي كان يوم التخرج"], ["exp-best-day"]],
    ["Suddenly, it started raining.", ["fag2a id-dinya maTTarit", "فجأه الدنيا مطرت"], ["faj2a Saaret tshatti", "فجأه صارت تشتي"], ["exp-suddenly"]],
    ["At first I was scared, in the end I laughed.", ["fil-awwil kunt khaayif, w fil-aakhir Di7ikt", "في الاول كنت خايف وفي الاخر ضحكت"], ["bil-awwal kint khaayef, w bil-aakher Di7ekt", "بالاول كنت خايف وبالاخر ضحكت"], ["exp-at-first", "exp-in-the-end", "exp-laughed"]],
    ["I'll never forget that day.", ["3umri ma hansa il-yoom da", "عمري ما هنسى اليوم ده"], ["3omri ma ra7 insa hal-yoom", "عمري ما رح انسى هاليوم"], ["exp-never-forget"]],
    ["What happened?", ["eh illi 7aSal", "ايه اللي حصل"], ["shu Saar", "شو صار"], ["exp-happened"]],
    ["I was really lucky.", ["kunt ma7Zuuz awi", "كنت محظوظ اوي"], ["kint ktiir ma7Zuuz", "كنت كتير محظوظ"], ["exp-lucky"]]
  ],
  scen: "Tell your AI partner about the best day and the worst day of your life, two minutes each. They'll interrupt with \"and then?\" and \"how did you feel?\". Use all four story hooks and at least one \"w ana…\".",
  sp: {
    eg: [
      ["إيه أحلى يوم في حياتك؟", "eh a7la yoom fi 7ayaatak?", "What's the best day of your life?", ["a7la yoom", "احلى يوم", "kaan", "كان"], "a7la yoom kaan lamma ru7t il-ba7r ma3a 3eelti."],
      ["وإيه أوحش يوم؟", "w eh aw7ash yoom?", "And the worst day?", ["aw7ash", "اوحش", "7aSal", "حصل"], "aw7ash yoom lamma 7aSal 7adsa w ana raayi7 ish-shughl."],
      ["حسيت بإيه ساعتها؟", "7asseet bi-eh sa3it-ha?", "How did you feel at the time?", ["7asseet", "حسيت", "khaayif", "خايف", "za3laan", "زعلان"], "7asseet inni khaayif awi."],
      ["وحصل إيه في الآخر؟", "w 7aSal eh fil-aakhir?", "And what happened in the end?", ["fil-aakhir", "في الاخر", "kwayyis", "كويس", "khalaaS", "خلاص"], "fil-aakhir kull 7aaga ba2it kwayyisa."],
      ["فاكر أول يوم في المدرسة؟", "faakir awwil yoom fil-madrasa?", "Do you remember your first day at school?", ["faakir", "فاكر", "3ayyaTt", "عيطت"], "aywa faakir, 3ayyaTt Tuul il-yoom!"]
    ],
    lv: [
      ["شو أحلى يوم بحياتك؟", "shu a7la yoom b-7ayaatak?", "What's the best day of your life?", ["a7la yoom", "احلى يوم", "kaan", "كان"], "a7la yoom kaan lamma ri7t 3al-ba7r ma3 3ayilti."],
      ["وشو أسوأ يوم؟", "w shu aswa2 yoom?", "And the worst day?", ["aswa2", "اسوأ", "Saar", "صار"], "aswa2 yoom lamma Saar ma3i 7aades w ana raaye7 3ash-shighl."],
      ["شو حسيت وقتها؟", "shu 7aseet wa2ta?", "How did you feel at the time?", ["7aseet", "حسيت", "khaayef", "خايف", "za3laan", "زعلان"], "7aseet 7aali ktiir khaayef."],
      ["وشو صار بالآخر؟", "w shu Saar bil-aakher?", "And what happened in the end?", ["bil-aakher", "بالاخر", "mnii7", "منيح", "khalaS", "خلص"], "bil-aakher kill shi Saar mnii7."],
      ["متذكر أول يوم بالمدرسة؟", "mitzakkir awwal yoom bil-madrase?", "Do you remember your first day at school?", ["mitzakkir", "متذكر", "bkiit", "بكيت"], "ee mitzakkir, bkiit kill il-yoom!"]
    ]
  },
  li: {
    eg: ["The worst and best day", [
      ["Karim", "عمري ما هنسى اليوم ده. كان أوحش يوم وأحلى يوم في نفس الوقت.", "3umri ma hansa il-yoom da. kaan aw7ash yoom w a7la yoom fi nafs il-wa2t.", "I'll never forget that day. It was the worst and the best day at the same time."],
      ["Sam", "إزاي؟ إيه اللي حصل؟", "izzaay? eh illi 7aSal?", "How? What happened?"],
      ["Karim", "في الأول ضيعت شنطتي في المطار، وفيها الباسبور.", "fil-awwil Dayya3t shanTiti fil-maTaar, w fiiha il-basbor.", "First I lost my bag at the airport, with my passport in it."],
      ["Sam", "يا نهار أبيض! وبعدين؟", "ya nahaar abyaD! w ba3deen?", "Oh my goodness! And then?"],
      ["Karim", "فجأة واحدة جت وقالتلي: دي شنطتك؟ كانت لاقياها.", "fag2a wa7da gat w 2alitli: di shanTitak? kaanit la2yaaha.", "Suddenly a woman came up and said: Is this your bag? She'd found it."],
      ["Karim", "وفي الآخر... بقت مراتي!", "w fil-aakhir... ba2it miraati!", "And in the end... she became my wife!"]
    ], [["What did Karim lose?", ["His bag with his passport", "His phone", "His ticket", "His wallet"]], ["Who found it?", ["A woman", "A police officer", "His friend", "The airline"]], ["How does the story end?", ["She became his wife", "He missed his flight", "He never got it back", "He went home"]]]],
    lv: ["The worst and best day", [
      ["Karim", "عمري ما رح انسى هاليوم. كان أسوأ يوم وأحلى يوم بنفس الوقت.", "3omri ma ra7 insa hal-yoom. kaan aswa2 yoom w a7la yoom b-nafs il-wa2et.", "I'll never forget that day. It was the worst and the best day at the same time."],
      ["Sam", "كيف؟ شو صار؟", "kiif? shu Saar?", "How? What happened?"],
      ["Karim", "بالأول ضيعت شنتايتي بالمطار، وفيها الباسبور.", "bil-awwal Dayya3t shanTaayti bil-maTaar, w fiya il-basbor.", "First I lost my bag at the airport, with my passport in it."],
      ["Sam", "يا ويلي! وبعدين؟", "ya wayli! w ba3dein?", "Oh no! And then?"],
      ["Karim", "فجأة إجت وحدة وقالتلي: هيدي شنتايتك؟ كانت لاقيتها.", "faj2a ijet wa7de w 2alitli: haydi shanTaaytak? kaanet laa2yeta.", "Suddenly a woman came up and said: Is this your bag? She'd found it."],
      ["Karim", "وبالآخر... صارت مرتي!", "w bil-aakher... Saaret marti!", "And in the end... she became my wife!"]
    ], [["\"ya wayli!\" expresses…", ["Shock or worry", "Joy", "Boredom", "Agreement"]], ["\"faj2a\" means…", ["Suddenly", "Finally", "Slowly", "Again"]], ["\"Saaret marti\" means…", ["She became my wife", "She became my friend", "She left me", "She went home"]]]]
  },
  pairs: [["What happened?", "eh illi 7aSal?", "shu Saar?"], ["I remember", "faakir", "mitzakkir"], ["At first", "fil-awwil", "bil-awwal"], ["In the end", "fil-aakhir", "bil-aakher"], ["I cried", "3ayyaTt", "bkiit"], ["bag", "shanTa", "shanTaaye"], ["Oh my goodness!", "ya nahaar abyaD!", "ya wayli!"], ["my wife", "miraati", "marti"]],
  sounds: ["\"Happened\": Egyptian 7aSal, Levantine Saar (the same verb as \"became\").", "Egyptian faakir vs Levantine mitzakkir for \"I remember\".", "Egyptian fag2a with g, Levantine faj2a with j."],
  sort: [["فاكر", "faakir", "eg"], ["متذكر", "mitzakkir", "lv"], ["إيه اللي حصل؟", "eh illi 7aSal?", "eg"], ["شو صار؟", "shu Saar?", "lv"], ["في الآخر", "fil-aakhir", "eg"], ["بالآخر", "bil-aakher", "lv"], ["بقت مراتي", "ba2it miraati", "eg"], ["صارت مرتي", "Saaret marti", "lv"], ["يا نهار أبيض", "ya nahaar abyaD", "eg"], ["يا ويلي", "ya wayli", "lv"]],
  sw: [["eg", "إيه اللي حصل؟", "eh illi 7aSal?", "What happened?", ["shu Saar", "شو صار"]], ["lv", "متذكر", "mitzakkir", "I remember", ["faakir", "فاكر"]], ["eg", "في الأول كنت خايف", "fil-awwil kunt khaayif", "At first I was scared", ["bil-awwal kint khaayef", "بالاول كنت خايف"]], ["lv", "عمري ما رح انسى", "3omri ma ra7 insa", "I'll never forget", ["3umri ma hansa", "عمري ما هنسى"]], ["eg", "كنت محظوظ أوي", "kunt ma7Zuuz awi", "I was really lucky", ["kint ktiir ma7Zuuz", "كنت كتير محظوظ"]], ["lv", "بالآخر صار منيح", "bil-aakher Saar mnii7", "In the end it was fine", ["fil-aakhir ba2a kwayyis", "في الاخر بقى كويس"]]],
  extra: ["Record your best-day story in Egyptian and your worst-day story in Levantine, then swap.", "Ask your AI partner to tell you their \"worst day\" and react with ya nahaar abyaD! / ya wayli!", "Write ten \"3umri ma…\" sentences about things you've never done."]
});

arDef(75, {
  title: "Humour: jokes and comebacks",
  goal: "Banter like a friend: tease, take a joke, fire back, and say you're only kidding.",
  targets: ["Tell a short joke with marra wa7id…", "Say you're joking and ask if they're serious", "Fire back friendly comebacks", "React to good and lame jokes"],
  v: [
    ["hum-joke", "A joke", "نكتة", "nukta", "نكتة", "nikte", ""],
    ["hum-kidding", "I'm joking", "بهزر", "bahazzar", "عم امزح", "3am imza7", ""],
    ["hum-seriously", "Seriously?", "بجد؟", "bi-gadd?", "عنجد؟", "3anjadd?", ""],
    ["hum-makes-laugh", "It makes me laugh", "بيضحكني", "biyDa77akni", "بيضحكني", "biDa77ekni", ""],
    ["hum-lame", "Lame (joke)", "بايخة", "bayKha", "بايخة", "baayKhe", ""],
    ["hum-heavy", "He's not funny / annoying", "دمه تقيل", "dammu ti2iil", "دمه تقيل", "dammo t2iil", ""],
    ["hum-dying", "You had me dying laughing", "موتني من الضحك", "mawwittni min iD-Di7k", "موتني من الضحك", "mawwatni mn iD-D7ik", ""],
    ["hum-man", "Come on, man!", "يا راجل!", "ya raagil!", "يا زلمة!", "ya zalame!", "Friendly, between friends."],
    ["hum-at-me", "You're laughing at me", "بتضحك عليا", "bitiD7ak 3alayya", "عم تضحك علي", "3am tiD7ak 3layyi", "Also means \"you're fooling me\"."],
    ["hum-who-asked", "Who asked you?", "حد سألك؟", "7add sa2alak?", "حدا سألك؟", "7ada sa2alak?", "Playful, not rude, between friends."],
    ["hum-once", "Once there was a guy…", "مرة واحد…", "marra wa7id…", "مرة واحد…", "marra wa7ed…", "How every joke starts."],
    ["hum-caught", "Got you!", "مسكتك!", "misiktak!", "مسكتك!", "masaktak!", ""],
    ["hum-not-funny", "It's not funny", "مش بيضحك", "mish biyDa77ak", "ما بتضحك", "ma bitDa77ek", ""]
  ],
  g: [
    ["Starting a joke", "Jokes open with marra wa7id… (once a guy…) or fii wa7id… / fi wa7ed… (there's a guy…), then go straight into the past tense.",
      [["Once a guy went to the doctor…", "مرة واحد راح للدكتور… — marra wa7id raa7 lid-doktoor…", "مرة واحد راح عالدكتور… — marra wa7ed raa7 3ad-doktoor…"]]],
    ["Just kidding", "Egyptian bahazzar (I'm kidding), bithazzar? (are you kidding?). Levantine 3am imza7, 3am timza7? Add ma3aak / ma3ak: with you.",
      [["I'm kidding with you!", "بهزر معاك! — bahazzar ma3aak!", "عم امزح معك! — 3am imza7 ma3ak!"]]],
    ["Friendly comebacks", "Throw back the same pattern with w inta kamaan / w inte kamaan (and you too), or ya raagil! / ya zalame! Tone does the work: smile.",
      [["And you look no better!", "وإنت كمان شكلك مش أحسن حاجة! — w inta kamaan shaklak mish a7san 7aaga!", "وإنت كمان شكلك مش أحلى شي! — w inte kamaan shaklak mish a7la shi!"]]]
  ],
  b: [
    ["Tell me a joke.", ["2ulli nukta", "قولي نكته"], ["2elli nikte", "قلي نكته"], ["hum-joke"]],
    ["I'm joking!", ["bahazzar", "بهزر", "ana bahazzar"], ["3am imza7", "عم امزح", "ana 3am imza7"], ["hum-kidding"]],
    ["Seriously?", ["bi-gadd", "بجد"], ["3anjadd", "عنجد"], ["hum-seriously"]],
    ["That joke is lame.", ["in-nukta di bayKha", "النكته دي بايخه"], ["han-nikte baayKhe", "هالنكته بايخه"], ["hum-joke", "hum-lame"]],
    ["You had me dying laughing!", ["mawwittni min iD-Di7k", "موتني من الضحك"], ["mawwatni mn iD-D7ik", "موتني من الضحك"], ["hum-dying"]],
    ["Who asked you?", ["7add sa2alak", "حد سالك"], ["7ada sa2alak", "حدا سالك"], ["hum-who-asked"]]
  ],
  scen: "Your AI partner is a cheeky friend who teases you about your clothes, your cooking and your Arabic. Fire back, tell one joke of your own, and say you're kidding when it goes too far.",
  sp: {
    eg: [
      ["عندك نكتة حلوة؟", "3andak nukta 7ilwa?", "Got a good joke?", ["marra", "مره", "nukta", "نكته", "wa7id", "واحد"], "aywa, marra wa7id baKhiil... la la, nukta bayKha!"],
      ["إنت شكلك تعبان النهارده!", "inta shaklak ta3baan innaharda!", "You look tired today!", ["shukran", "شكرا", "kamaan", "كمان", "ya raagil", "يا راجل"], "shukran ya raagil, w inta kamaan shaklak mish a7san 7aaga!"],
      ["أنا أحسن واحد في الكورة في الدنيا.", "ana a7san waa7id fil-kora fid-dunya.", "I'm the best footballer in the world.", ["bi-gadd", "بجد", "ya raagil", "يا راجل", "bithazzar", "بتهزر"], "ya raagil! inta bithazzar, Sa7?"],
      ["أنا كنت بهزر، إنت زعلت؟", "ana kunt bahazzar, inta zi3ilt?", "I was joking, did you get upset?", ["la2", "لا", "mish", "مش", "3aadi", "عادي"], "la2 3aadi, ana 3aarif innak bithazzar."],
      ["إيه أكتر حاجة بتضحكك؟", "eh aktar 7aaga bitDa77akak?", "What makes you laugh most?", ["bitDa77akni", "بتضحكني", "aflaam", "افلام"], "il-aflaam il-kumidi bitDa77akni giddan."]
    ],
    lv: [
      ["عندك نكتة حلوة؟", "3andak nikte 7ilwe?", "Got a good joke?", ["marra", "مره", "nikte", "نكته", "wa7ed", "واحد"], "ee, marra wa7ed bakhiil... la la, nikte baayKhe!"],
      ["شكلك تعبان اليوم!", "shaklak ta3baan il-yoom!", "You look tired today!", ["shukran", "شكرا", "kamaan", "كمان", "ya zalame", "يا زلمه"], "shukran ya zalame, w inte kamaan shaklak mish a7la shi!"],
      ["أنا أحسن واحد بالفوتبول بالعالم.", "ana a7san wa7ed bil-football bil-3aalam.", "I'm the best footballer in the world.", ["3anjadd", "عنجد", "ya zalame", "يا زلمه", "timza7", "تمزح"], "ya zalame! 3am timza7, Sa7?"],
      ["كنت عم امزح، زعلت؟", "kint 3am imza7, z3elt?", "I was joking, did you get upset?", ["la2", "لا", "mish", "مش", "3aadi", "عادي"], "la2 3aadi, ba3ref innak 3am timza7."],
      ["شو أكتر شي بيضحكك؟", "shu aktar shi biDa77kak?", "What makes you laugh most?", ["biDa77ekni", "بيضحكني", "aflaam", "افلام"], "il-aflaam il-kumidi ktiir biDa77ekni."]
    ]
  },
  li: {
    eg: ["The new haircut", [
      ["Omar", "إنت شفت شعرك النهارده؟ إيه ده؟", "inta shuft sha3rak innaharda? eh da?", "Have you seen your hair today? What's that?"],
      ["Sam", "ده ستايل جديد يا راجل! إنت مش فاهم في الموضة.", "da stayl gidiid ya raagil! inta mish faahim fil-mooDa.", "It's a new style, man! You don't get fashion."],
      ["Omar", "موضة إيه؟ شكلك زي العصفورة!", "mooDa eh? shaklak zayy il-3aSfuura!", "What fashion? You look like a bird!"],
      ["Sam", "وإنت دمك تقيل زي كل يوم.", "w inta dammak ti2iil zayy kull yoom.", "And you're as unfunny as ever."],
      ["Omar", "هههه، بهزر معاك! بس بجد، حلو.", "hahaha, bahazzar ma3aak! bass bi-gadd, 7ilw.", "Haha, I'm kidding! But seriously, it's nice."],
      ["Sam", "حد سألك؟", "7add sa2alak?", "Who asked you?"]
    ], [["What is Omar teasing Sam about?", ["His hair", "His clothes", "His car", "His accent"]], ["What does Sam say Omar doesn't get?", ["Fashion", "Football", "Jokes", "Music"]], ["What does Omar really think?", ["The haircut looks nice", "It's terrible", "He doesn't care", "It's too long"]]]],
    lv: ["The new haircut", [
      ["Omar", "شفت شعرك اليوم؟ شو هيدا؟", "shift sha3rak il-yoom? shu hayda?", "Have you seen your hair today? What's that?"],
      ["Sam", "هيدا ستايل جديد يا زلمة! إنت ما بتفهم بالموضة.", "hayda stayl jdiid ya zalame! inte ma btifham bil-mooDa.", "It's a new style, man! You don't get fashion."],
      ["Omar", "موضة شو؟ شكلك متل العصفور!", "mooDa shu? shaklak mitl il-3aSfuur!", "What fashion? You look like a bird!"],
      ["Sam", "وإنت دمك تقيل متل كل يوم.", "w inte dammak t2iil mitl kill yoom.", "And you're as unfunny as ever."],
      ["Omar", "ههههه، عم امزح معك! بس عنجد، حلو.", "hahaha, 3am imza7 ma3ak! bass 3anjadd, 7ilu.", "Haha, I'm kidding! But seriously, it's nice."],
      ["Sam", "حدا سألك؟", "7ada sa2alak?", "Who asked you?"]
    ], [["\"3am imza7 ma3ak\" means…", ["I'm joking with you", "I'm angry with you", "I'm coming with you", "I'm talking to you"]], ["\"dammak t2iil\" means…", ["You're not funny", "You're heavy", "You're funny", "You're tired"]], ["\"7ada sa2alak?\" means…", ["Who asked you?", "Did someone call you?", "Did you ask anyone?", "Who are you?"]]]]
  },
  pairs: [["I'm joking", "bahazzar", "3am imza7"], ["seriously", "bi-gadd", "3anjadd"], ["man! (to a friend)", "ya raagil!", "ya zalame!"], ["joke", "nukta", "nikte"], ["someone", "7add", "7ada"], ["it makes me laugh", "biyDa77akni", "biDa77ekni"], ["Are you kidding?", "inta bithazzar?", "3am timza7?"], ["the world", "id-dunya", "il-3aalam"]],
  sounds: ["\"Someone\": Egyptian 7add, Levantine 7ada.", "Egyptian u in nukta, Levantine i in nikte.", "ya raagil (Egypt) and ya zalame (Levant) are the go-to friendly \"man!\"."],
  sort: [["بهزر", "bahazzar", "eg"], ["عم امزح", "3am imza7", "lv"], ["بجد", "bi-gadd", "eg"], ["عنجد", "3anjadd", "lv"], ["يا راجل", "ya raagil", "eg"], ["يا زلمة", "ya zalame", "lv"], ["حد سألك؟", "7add sa2alak?", "eg"], ["حدا سألك؟", "7ada sa2alak?", "lv"], ["النكتة دي", "in-nukta di", "eg"], ["هالنكتة", "han-nikte", "lv"]],
  sw: [["eg", "بهزر معاك", "bahazzar ma3aak", "I'm kidding with you", ["3am imza7 ma3ak", "عم امزح معك"]], ["lv", "حدا سألك؟", "7ada sa2alak?", "Who asked you?", ["7add sa2alak", "حد سالك"]], ["eg", "يا راجل!", "ya raagil!", "Come on, man!", ["ya zalame", "يا زلمه"]], ["lv", "عنجد؟", "3anjadd?", "Seriously?", ["bi-gadd", "بجد"]], ["eg", "قولي نكتة", "2ulli nukta", "Tell me a joke", ["2elli nikte", "قلي نكته"]], ["lv", "هالنكتة بايخة", "han-nikte baayKhe", "This joke is lame", ["in-nukta di bayKha", "النكته دي بايخه"]]],
  extra: ["Learn one short joke by heart and tell it in both dialects.", "Have a five-minute teasing session with your AI partner; never let a jab go unanswered.", "Write five comebacks starting w inta kamaan… / w inte kamaan…"]
});

arDef(76, {
  title: "Your recurring mistakes clinic",
  goal: "Fix the mistakes learners make most: negation, gender, the future and \"there is\".",
  targets: ["Negate verbs, adjectives and the past correctly in each dialect", "Make adjectives and verbs agree with women", "Keep the future clean: ha- vs ra7", "Go through your own mistake log and redo every item"],
  v: [
    ["mc-dont-know", "I don't know", "مش عارف", "mish 3aarif", "ما بعرف", "ma ba3ref", "Egyptian uses the participle (mish); Levantine the verb (ma)."],
    ["mc-dont-want", "I don't want", "مش عايز", "mish 3aayiz", "ما بدي", "ma baddi", ""],
    ["mc-there-is", "There is", "فيه", "fiih", "في", "fi", ""],
    ["mc-there-isnt", "There isn't", "مفيش", "mafiish", "ما في", "ma fi", ""],
    ["mc-dont-have", "I don't have", "معنديش", "ma3andiish", "ما عندي", "ma 3andi", ""],
    ["mc-not-on-me", "I haven't got it on me", "معاييش", "ma3ayiish", "ما معي", "ma ma3i", ""],
    ["mc-doesnt-eat", "He doesn't eat", "مبياكلش", "mabyakulsh", "ما بياكل", "ma byaakol", ""],
    ["mc-will-go", "I'll go", "هروح", "haruu7", "رح روح", "ra7 ruu7", "After ra7 the verb loses b-."],
    ["mc-she-tired", "She's tired", "هي تعبانة", "hiyya ta3baana", "هي تعبانة", "hiyye ta3baane", "Feminine adjective: -a / -e."],
    ["mc-she-works", "She works", "هي بتشتغل", "hiyya bitishtaghal", "هي بتشتغل", "hiyye btishtighil", "\"She\" takes ti- like \"you\" (masc.)."],
    ["mc-was", "I was", "كنت", "kunt", "كنت", "kint", ""],
    ["mc-didnt-go", "I didn't go", "مرحتش", "maru7tish", "ما رحت", "ma ri7t", ""],
    ["mc-dont-do", "Don't do that", "متعملش كده", "mat3milsh kida", "لا تعمل هيك", "la ta3mel heek", ""],
    ["mc-money", "Money", "فلوس", "fluus", "مصاري", "maSaari", ""]
  ],
  g: [
    ["The negation map", "Present verb: Egyptian ma-b-…-sh (mabakulsh), Levantine ma b- (ma bekol). Past: ma…sh (maru7tish) vs ma (ma ri7t). Adjectives and participles: mish in both (mish ta3baan, mish 3aarif).",
      [["I didn't go and I don't know", "مرحتش ومش عارف — maru7tish w mish 3aarif", "ما رحت وما بعرف — ma ri7t w ma ba3ref"]]],
    ["She: agreement", "With a woman, adjectives add -a (Egypt) / -a or -e (Levant), and present verbs start with ti-: hiyya bitishtaghal / hiyye btishtighil. The most frequent learner slip.",
      [["My friend (f) is tired", "صاحبتي تعبانة — Sa7biti ta3baana", "رفيقتي تعبانة — rfii2ti ta3baane"]]],
    ["Keep the future clean", "Egyptian: ha- glued to the verb (haruu7). Levantine: ra7 + verb without b- (ra7 ruu7). Never ra7 in Egyptian, never ha- in Levantine, never ra7 b-.",
      [["I'll see you tomorrow", "هشوفك بكره — hashuufak bukra", "رح شوفك بكرا — ra7 shuufak bukra"]]]
  ],
  b: [
    ["I don't know.", ["mish 3aarif", "مش عارف"], ["ma ba3ref", "ما بعرف", "ma b3ref"], ["mc-dont-know"]],
    ["There's no time.", ["mafiish wa2t", "مفيش وقت"], ["ma fi wa2et", "ما في وقت", "ma fi wa2t"], ["mc-there-isnt"]],
    ["I don't have money.", ["ma3andiish fluus", "معنديش فلوس"], ["ma 3andi maSaari", "ما عندي مصاري"], ["mc-dont-have", "mc-money"]],
    ["He doesn't eat meat.", ["mabyakulsh la7ma", "مبياكلش لحمه", "huwwa mabyakulsh la7ma"], ["ma byaakol la7me", "ما بياكل لحمه", "huwwe ma byaakol la7me"], ["mc-doesnt-eat"]],
    ["She's tired.", ["hiyya ta3baana", "هي تعبانه"], ["hiyye ta3baane", "هي تعبانه"], ["mc-she-tired"]],
    ["Don't do that!", ["mat3milsh kida", "متعملش كده"], ["la ta3mel heek", "لا تعمل هيك"], ["mc-dont-do"]]
  ],
  scen: "Clinic session. Your AI partner asks questions designed to make you negate, talk about a woman, and use the future. They stop you at every mistake; you repeat the sentence correctly before moving on. Then read three entries from your mistake log aloud and fix them.",
  sp: {
    eg: [
      ["عارف الطريق؟", "3aarif iT-Tarii2?", "Do you know the way?", ["mish 3aarif", "مش عارف"], "la2, mish 3aarif. ma3lesh."],
      ["فيه لبن في التلاجة؟", "fiih laban fit-tallaaga?", "Is there milk in the fridge?", ["mafiish", "مفيش"], "la2, mafiish laban."],
      ["معاك فلوس؟", "ma3aak fluus?", "Have you got money on you?", ["ma3ayiish", "معاييش", "ma3andiish", "معنديش"], "la2, ma3ayiish fluus dilwa2ti."],
      ["أختك بتشتغل فين؟", "ukhtak bitishtaghal feen?", "Where does your sister work?", ["bitishtaghal", "بتشتغل"], "hiyya bitishtaghal fi bank."],
      ["هتعمل إيه بكره؟", "hati3mil eh bukra?", "What will you do tomorrow?", ["haruu7", "هروح", "ha3mil", "هعمل"], "haruu7 ish-shughl w ba3deen ha2aabil Su7aabi."]
    ],
    lv: [
      ["بتعرف الطريق؟", "bta3ref iT-Tarii2?", "Do you know the way?", ["ma ba3ref", "ما بعرف"], "la2, ma ba3ref. ma3lesh."],
      ["في حليب بالبراد؟", "fi 7aliib bil-barraad?", "Is there milk in the fridge?", ["ma fi", "ما في"], "la2, ma fi 7aliib."],
      ["معك مصاري؟", "ma3ak maSaari?", "Have you got money on you?", ["ma ma3i", "ما معي", "ma 3andi", "ما عندي"], "la2, ma ma3i maSaari halla2."],
      ["أختك وين بتشتغل؟", "ukhtak ween btishtighil?", "Where does your sister work?", ["btishtighil", "بتشتغل"], "hiyye btishtighil b-bank."],
      ["شو رح تعمل بكرا؟", "shu ra7 ta3mel bukra?", "What will you do tomorrow?", ["ra7", "رح"], "ra7 ruu7 3ash-shighl w ba3dein ra7 shuuf rfee2i."]
    ]
  },
  li: {
    eg: ["Mona the coach", [
      ["Sam", "صاحبتي تعبان النهارده.", "Sa7biti ta3baan innaharda.", "My friend (f) is tired today. (a mistake!)"],
      ["Mona", "تعبانة! هي بنت، يبقى تعبانة.", "ta3baana! hiyya bint, yib2a ta3baana.", "Ta3baana! She's a girl, so ta3baana."],
      ["Sam", "آه صح. وأنا معرفش ليه بغلط فيها.", "aah Sa7. w ana ma3rafsh leeh baghlaT fiiha.", "Oh right. And I don't know why I get it wrong."],
      ["Mona", "عادي. ومتقولش هبروح، هـ بس.", "3aadi. w mat2ulsh habruu7, ha- bass.", "That's normal. And don't say habruu7, just ha-."],
      ["Sam", "فهمت. مفيش مشكلة، هصلح غلطاتي.", "fihimt. mafiish mushkila, haSalla7 ghalTaati.", "Got it. No problem, I'll fix my mistakes."],
      ["Mona", "برافو! كده تمام.", "braavo! kida tamaam.", "Bravo! That's perfect."]
    ], [["What was Sam's first mistake?", ["Masculine adjective for a woman", "Wrong verb", "Wrong name", "Wrong tense"]], ["What future form does Mona correct?", ["habruu7 should be haruu7", "ra7 should be ha-", "haruu7 should be baruu7", "None"]], ["How does Sam react?", ["He'll fix his mistakes", "He gets annoyed", "He gives up", "He laughs at her"]]]],
    lv: ["Lina the coach", [
      ["Sam", "رفيقتي تعبان اليوم.", "rfii2ti ta3baan il-yoom.", "My friend (f) is tired today. (a mistake!)"],
      ["Lina", "تعبانة! هي بنت، يعني تعبانة.", "ta3baane! hiyye binet, ya3ni ta3baane.", "Ta3baane! She's a girl, so ta3baane."],
      ["Sam", "إي صح. وما بعرف ليش بغلط فيها.", "ee Sa77. w ma ba3ref leesh bighlaT fiya.", "Oh right. And I don't know why I get it wrong."],
      ["Lina", "عادي. وما تقول رح بروح، قول رح روح.", "3aadi. w ma t2uul ra7 bruu7, 2uul ra7 ruu7.", "That's normal. And don't say ra7 bruu7, say ra7 ruu7."],
      ["Sam", "فهمت. ما في مشكلة، رح صلح غلطاتي.", "fhemt. ma fi mushkle, ra7 Salle7 ghalTaati.", "Got it. No problem, I'll fix my mistakes."],
      ["Lina", "برافو! هيك تمام.", "braavo! heek tamaam.", "Bravo! That's perfect."]
    ], [["\"ta3baane\" is used because…", ["The friend is a woman", "It's the past", "It's plural", "It's polite"]], ["After ra7, the verb…", ["Drops the b-", "Takes b-", "Takes ha-", "Goes into the past"]], ["\"ra7 Salle7 ghalTaati\" means…", ["I'll fix my mistakes", "I made mistakes", "I forgot my mistakes", "My mistakes are fine"]]]]
  },
  pairs: [["I don't know", "mish 3aarif", "ma ba3ref"], ["there isn't", "mafiish", "ma fi"], ["I don't have", "ma3andiish", "ma 3andi"], ["I haven't got it on me", "ma3ayiish", "ma ma3i"], ["I didn't go", "maru7tish", "ma ri7t"], ["I'll go", "haruu7", "ra7 ruu7"], ["money", "fluus", "maSaari"], ["Don't say…", "mat2ulsh…", "ma t2uul…"]],
  sounds: ["After ra7 the Levantine verb drops b-: ra7 ruu7, never ra7 bruu7.", "Egyptian negative present: ma-b-…-sh (mabakulsh). Levantine: ma b- (ma bekol).", "Feminine adjectives end in -a in Egypt, often -e in Lebanon: ta3baana / ta3baane."],
  sort: [["مش عارف", "mish 3aarif", "eg"], ["ما بعرف", "ma ba3ref", "lv"], ["مفيش", "mafiish", "eg"], ["ما في", "ma fi", "lv"], ["معنديش", "ma3andiish", "eg"], ["ما عندي", "ma 3andi", "lv"], ["هروح", "haruu7", "eg"], ["رح روح", "ra7 ruu7", "lv"], ["متعملش كده", "mat3milsh kida", "eg"], ["لا تعمل هيك", "la ta3mel heek", "lv"]],
  sw: [["eg", "مش عارف", "mish 3aarif", "I don't know", ["ma ba3ref", "ما بعرف"]], ["lv", "ما في وقت", "ma fi wa2et", "There's no time", ["mafiish wa2t", "مفيش وقت"]], ["eg", "معنديش فلوس", "ma3andiish fluus", "I don't have money", ["ma 3andi maSaari", "ما عندي مصاري"]], ["lv", "رح روح بكرا", "ra7 ruu7 bukra", "I'll go tomorrow", ["haruu7 bukra", "هروح بكره"]], ["eg", "مبياكلش لحمة", "mabyakulsh la7ma", "He doesn't eat meat", ["ma byaakol la7me", "ما بياكل لحمه"]], ["lv", "لا تعمل هيك", "la ta3mel heek", "Don't do that", ["mat3milsh kida", "متعملش كده"]]],
  extra: ["Open your mistake log and say each of your top three mistakes correctly ten times, out loud.", "Ask your AI partner to catch every gender and negation slip for ten minutes.", "Write the negation map (present, past, adjective, there is) for both dialects from memory."]
});

arDef(78, {
  title: "Hypotheticals: what would you do",
  goal: "Imagine, wish and give advice with \"if\" and \"would\".",
  targets: ["Build imagined if-sentences: law + past, kunt/kint + verb", "Say \"if I were you\"", "Make wishes with yaret / ya reit", "Answer \"what would you do?\" with a reason"],
  v: [
    ["hyp-if", "If (imagined)", "لو", "law", "لو", "law", "For likely conditions the Levant prefers iza."],
    ["hyp-if-real", "If (likely)", "لو", "law", "إذا", "iza", ""],
    ["hyp-would-travel", "I would travel", "كنت هسافر", "kunt hasaafir", "كنت بسافر", "kint bsaafer", "Egyptian kunt + ha-, Levantine kint + b-."],
    ["hyp-lottery", "The lottery", "اليانصيب", "il-yanaSiib", "اليانصيب", "il-yanaSiib", ""],
    ["hyp-won", "I won", "كسبت", "kisibt", "ربحت", "rbe7t", ""],
    ["hyp-in-your-place", "If I were you", "لو مكانك", "law makaanak", "لو محلك", "law ma7allak", ""],
    ["hyp-imagine", "Imagine!", "اتخيل!", "itkhayyal!", "تخيل!", "tkhayyal!", ""],
    ["hyp-what-would", "What would you do?", "كنت هتعمل إيه؟", "kunt hati3mil eh?", "شو كنت بتعمل؟", "shu kint bta3mel?", ""],
    ["hyp-wish", "I wish", "ياريت", "yaret", "ياريت", "ya reit", ""],
    ["hyp-if-i-can", "If I could", "لو أقدر", "law a2dar", "لو فيي", "law fiyyi", ""],
    ["hyp-back-in-time", "Go back in time", "أرجع بالزمن", "arga3 biz-zaman", "إرجع بالزمن", "irja3 biz-zaman", ""],
    ["hyp-choose", "I'd choose", "كنت هختار", "kunt hakhtaar", "كنت بختار", "kint bikhtaar", ""],
    ["hyp-had-known", "If I had known", "لو كنت أعرف", "law kunt a3raf", "لو كنت بعرف", "law kint ba3ref", ""],
    ["hyp-depends", "It depends", "على حسب", "3ala 7asab", "حسب", "7asab", ""]
  ],
  g: [
    ["Imagined if", "law + past, then kunt + ha-verb (Egypt) or kint + b-verb (Levant). The past after law doesn't mean past time; it means \"imagined\".",
      [["If I had money, I'd travel", "لو معايا فلوس كنت هسافر — law ma3aaya fluus kunt hasaafir", "لو معي مصاري كنت بسافر — law ma3i maSaari kint bsaafer"]]],
    ["Likely if", "For things that may really happen, Egyptian still says law; Levantine says iza. Follow with an order or the future.",
      [["If you come, tell me", "لو جيت قولي — law geet 2ulli", "إذا إجيت خبرني — iza jiit khabberni"]]],
    ["Wishes", "yaret / ya reit + kunt/kint + verb for \"I wish I…\". yaret alone works as a reply: \"I wish!\"",
      [["I wish I knew", "ياريت كنت أعرف — yaret kunt a3raf", "ياريت كنت بعرف — ya reit kint ba3ref"]]]
  ],
  b: [
    ["If I won the lottery, I'd travel.", ["law kisibt il-yanaSiib kunt hasaafir", "لو كسبت اليانصيب كنت هسافر"], ["law rbe7t il-yanaSiib kint bsaafer", "لو ربحت اليانصيب كنت بسافر"], ["hyp-won", "hyp-lottery", "hyp-would-travel"]],
    ["If I were you…", ["law makaanak", "لو مكانك"], ["law ma7allak", "لو محلك"], ["hyp-in-your-place"]],
    ["Imagine!", ["itkhayyal", "اتخيل"], ["tkhayyal", "تخيل"], ["hyp-imagine"]],
    ["What would you do?", ["kunt hati3mil eh", "كنت هتعمل ايه"], ["shu kint bta3mel", "شو كنت بتعمل"], ["hyp-what-would"]],
    ["I wish I knew.", ["yaret kunt a3raf", "ياريت كنت اعرف"], ["ya reit kint ba3ref", "ياريت كنت بعرف"], ["hyp-wish"]],
    ["It depends.", ["3ala 7asab", "على حسب"], ["7asab", "حسب"], ["hyp-depends"]]
  ],
  scen: "Your AI partner plays \"what would you do?\": a million in the bank, one day invisible, a time machine, a job offer abroad. Answer each with law… kunt… / law… kint…, give a reason, and ask them the same question back.",
  sp: {
    eg: [
      ["لو كسبت مليون جنيه، كنت هتعمل إيه؟", "law kisibt milyoon gineeh, kunt hati3mil eh?", "If you won a million pounds, what would you do?", ["hashtiri", "هشتري", "hasaafir", "هسافر"], "kunt hashtiri beet w hasaafir il-3aalam kullu."],
      ["لو تقدر ترجع بالزمن، ترجع لإمتى؟", "law ti2dar tirga3 biz-zaman, tirga3 li-imta?", "If you could go back in time, when would you go back to?", ["arga3", "ارجع", "kunt", "كنت"], "kunt arga3 li-ayyaam il-madrasa."],
      ["لو مكاني، كنت هتقبل الشغل ده؟", "law makaani, kunt hati2bal ish-shughl da?", "If you were me, would you take this job?", ["law makaanak", "لو مكانك", "3ala 7asab", "على حسب"], "3ala 7asab il-murattab. law makaanak, kunt ha2bal."],
      ["تحب تعيش فين لو تقدر تختار؟", "ti7ibb ti3iish feen law ti2dar tikhtaar?", "Where would you live if you could choose?", ["a3iish", "اعيش", "akhtaar", "اختار"], "law a2dar akhtaar, a3iish 3ala il-ba7r fi iskindiriyya."],
      ["ياريت إيه؟ قول أمنية واحدة.", "yaret eh? 2uul umniyya wa7da.", "Wish for what? Name one wish.", ["yaret", "ياريت"], "yaret a2dar atkallim 3arabi zayy il-maSriyyiin."]
    ],
    lv: [
      ["لو ربحت مليون دولار، شو كنت بتعمل؟", "law rbe7t malyoon dolaar, shu kint bta3mel?", "If you won a million dollars, what would you do?", ["bishtiri", "بشتري", "bsaafer", "بسافر"], "kint bishtiri beit w bsaafer il-3aalam kello."],
      ["لو فيك ترجع بالزمن، لإيمتى بترجع؟", "law fiik tirja3 biz-zaman, la-aymta btirja3?", "If you could go back in time, when would you go back to?", ["birja3", "برجع", "kint", "كنت"], "kint birja3 la-ayyaam il-madrase."],
      ["لو محلي، كنت بتقبل هالشغل؟", "law ma7alli, kint bti2bal hash-shighl?", "If you were me, would you take this job?", ["law ma7allak", "لو محلك", "7asab", "حسب"], "7asab il-ma3aash. law ma7allak, kint ba2bal."],
      ["وين بتحب تعيش لو فيك تختار؟", "ween bt7ibb t3iish law fiik tikhtaar?", "Where would you live if you could choose?", ["bi3iish", "بعيش", "ikhtaar", "اختار"], "law fiyyi ikhtaar, bi3iish 3al-ba7r b-Beirut."],
      ["ياريت شو؟ قول أمنية وحدة.", "ya reit shu? 2uul umniyye wa7de.", "Wish for what? Name one wish.", ["ya reit", "ياريت"], "ya reit fiyyi i7ki 3arabi mitl il-libnaaniyye."]
    ]
  },
  li: {
    eg: ["Famous for a day", [
      ["Hana", "تعالى نلعب: لو تقدر تبقى مشهور يوم واحد، تبقى مين؟", "ta3aala nil3ab: law ti2dar tib2a mash-huur yoom wa7id, tib2a miin?", "Let's play: if you could be famous for one day, who would you be?"],
      ["Sam", "كنت هبقى محمد صلاح طبعا!", "kunt hab2a Mo7ammad Salaa7 Tab3an!", "I'd be Mohamed Salah, of course!"],
      ["Hana", "ليه؟", "leeh?", "Why?"],
      ["Sam", "عشان كنت هلعب قدام ستين ألف واحد. وإنتي؟", "3ashaan kunt hal3ab 2uddaam sittiin alf waa7id. w inti?", "Because I'd play in front of sixty thousand people. And you?"],
      ["Hana", "أنا؟ كنت هختار أم كلثوم، وأغني في الأوبرا.", "ana? kunt hakhtaar Umm Kalsuum, w aghanni fil-obra.", "Me? I'd choose Umm Kulthum, and sing at the opera."],
      ["Sam", "ياريت كان صوتي حلو زيك!", "yaret kaan Sooti 7ilw zayyik!", "I wish my voice were as nice as yours!"]
    ], [["Who would Sam be for a day?", ["Mohamed Salah", "Umm Kulthum", "A president", "An actor"]], ["Why?", ["To play in front of 60,000 people", "To be rich", "To travel", "To sing"]], ["What does Sam wish?", ["That his voice were nice", "That he were rich", "That he were taller", "That he spoke French"]]]],
    lv: ["Famous for a day", [
      ["Hana", "تعا نلعب: لو فيك تكون مشهور يوم واحد، مين بتكون؟", "ta3a nil3ab: law fiik tkuun mash-huur yoom wa7ad, miin btkuun?", "Let's play: if you could be famous for one day, who would you be?"],
      ["Sam", "كنت بكون ميسي أكيد!", "kint bkuun Messi akiid!", "I'd be Messi, for sure!"],
      ["Hana", "ليش؟", "leesh?", "Why?"],
      ["Sam", "لأنو كنت بلعب قدام ستين ألف واحد. وإنتي؟", "la2anno kint bil3ab 2eddaam sittiin alf wa7ed. w inti?", "Because I'd play in front of sixty thousand people. And you?"],
      ["Hana", "أنا؟ كنت بختار فيروز، وبغني ببعلبك.", "ana? kint bikhtaar Fayruuz, w bghanni b-Ba3labakk.", "Me? I'd choose Fairuz, and sing at Baalbek."],
      ["Sam", "يا ريت كان صوتي حلو متلك!", "ya reit kaan Sooti 7ilu mitlik!", "I wish my voice were as nice as yours!"]
    ], [["\"kint bkuun Messi\" means…", ["I'd be Messi", "I was Messi", "I'll be Messi", "I saw Messi"]], ["\"kint bikhtaar\" means…", ["I'd choose", "I chose", "I'm choosing", "I won't choose"]], ["\"ya reit\" means…", ["I wish", "Maybe", "Of course", "Never"]]]]
  },
  pairs: [["If I were you", "law makaanak", "law ma7allak"], ["I would travel", "kunt hasaafir", "kint bsaafer"], ["I wish", "yaret", "ya reit"], ["It depends", "3ala 7asab", "7asab"], ["If I could", "law a2dar", "law fiyyi"], ["Come on, let's play", "ta3aala nil3ab", "ta3a nil3ab"], ["I won", "kisibt", "rbe7t"], ["If (likely)", "law", "iza"]],
  sounds: ["Egyptian \"would\": kunt + ha- (kunt hasaafir). Levantine: kint + b- (kint bsaafer).", "\"If I can\": Egyptian law a2dar, Levantine law fiyyi.", "\"In your place\": Egyptian makaan, Levantine ma7all."],
  sort: [["لو مكانك", "law makaanak", "eg"], ["لو محلك", "law ma7allak", "lv"], ["كنت هسافر", "kunt hasaafir", "eg"], ["كنت بسافر", "kint bsaafer", "lv"], ["لو أقدر", "law a2dar", "eg"], ["لو فيي", "law fiyyi", "lv"], ["كسبت", "kisibt", "eg"], ["ربحت", "rbe7t", "lv"], ["كنت هتعمل إيه؟", "kunt hati3mil eh?", "eg"], ["شو كنت بتعمل؟", "shu kint bta3mel?", "lv"]],
  sw: [["eg", "لو مكانك", "law makaanak", "If I were you", ["law ma7allak", "لو محلك"]], ["lv", "كنت بسافر", "kint bsaafer", "I would travel", ["kunt hasaafir", "كنت هسافر"]], ["eg", "كنت هتعمل إيه؟", "kunt hati3mil eh?", "What would you do?", ["shu kint bta3mel", "شو كنت بتعمل"]], ["lv", "لو فيي", "law fiyyi", "If I could", ["law a2dar", "لو اقدر"]], ["eg", "ياريت كنت أعرف", "yaret kunt a3raf", "I wish I knew", ["ya reit kint ba3ref", "ياريت كنت بعرف"]], ["lv", "تعا نلعب", "ta3a nil3ab", "Come on, let's play", ["ta3aala nil3ab", "تعالى نلعب"]]],
  extra: ["Answer five \"what would you do?\" questions in each dialect, with a reason every time.", "Give your AI partner advice on a real dilemma using law makaanak / law ma7allak.", "Write five wishes starting yaret / ya reit."]
});

arDef(79, {
  title: "Persuading someone",
  goal: "Talk a reluctant friend into something: answer objections, promise, and close the deal.",
  targets: ["Push gently with trust me / just try it", "Answer money, time and doubt objections", "Use \"for my sake\" and \"you won't regret it\"", "Close with a deal: ittafa2na / ttafa2na"],
  v: [
    ["per-trust-me", "Trust me", "صدقني", "Sadda2ni", "صدقني", "Sadde2ni", ""],
    ["per-try", "Try (it)!", "جرب!", "garrab!", "جرب!", "jarreb!", ""],
    ["per-worth", "It's worth it", "يستاهل", "yistaahil", "بيستاهل", "byistaahel", "Feminine: tistaahil / btistaahel."],
    ["per-no-regret", "You won't regret it", "مش هتندم", "mish hatindam", "ما رح تندم", "ma ra7 tindam", ""],
    ["per-my-sake", "For my sake", "عشان خاطري", "3ashaan khaaTri", "كرمالي", "karmaali", ""],
    ["per-at-least", "At least", "على الأقل", "3ala il-a2all", "عالأقل", "3al-a2all", ""],
    ["per-lose", "What have you got to lose?", "هتخسر إيه؟", "hatikhsar eh?", "شو رح تخسر؟", "shu ra7 tikhsar?", ""],
    ["per-convinced", "Convinced", "مقتنع", "mi2tini3", "مقتنع", "mi2tine3", ""],
    ["per-wont-work", "It won't work / I can't", "مش هينفع", "mish hayinfa3", "ما بيزبط", "ma byizbaT", ""],
    ["per-promise", "I promise you", "أوعدك", "aw3idak", "بوعدك", "bwi3dak", ""],
    ["per-amazing", "Amazing", "تحفة", "tu7fa", "بيجنن", "bijannen", "Literally \"a masterpiece\" / \"drives you crazy\"."],
    ["per-deal", "Deal!", "اتفقنا!", "ittafa2na!", "اتفقنا!", "ttafa2na!", ""],
    ["per-come-on", "Oh come on!", "يلا بقى!", "yalla ba2a!", "يلا!", "yalla!", ""],
    ["per-split", "We'll split it", "هنقسمها", "hani2simha", "منقسمها", "mni2sum-ha", ""]
  ],
  g: [
    ["Soft pushes", "Lead with an invitation, not an order: ma tiigi ma3aana? (Egypt) / leesh ma btiji ma3na? (Levant): why don't you come with us?",
      [["Why don't you come with us?", "ما تيجي معانا؟ — ma tiigi ma3aana?", "ليش ما بتجي معنا؟ — leesh ma btiji ma3na?"]]],
    ["Answering objections", "Agree first, then flip: Sa7, bass… / Sa77, bass… (true, but…). Add 3ala il-a2all / 3al-a2all (at least) for a small win.",
      [["True, but at least you'll rest", "صح، بس على الأقل هترتاح — Sa7, bass 3ala il-a2all hatirtaa7", "صح، بس عالأقل بترتاح — Sa77, bass 3al-a2all btirtaa7"]]],
    ["Closing", "Promise and close: aw3idak… mish hatindam! / bwi3dak… ma ra7 tindam! Then lock it: ittafa2na? / ttafa2na?",
      [["I promise, you won't regret it", "أوعدك، مش هتندم — aw3idak, mish hatindam", "بوعدك، ما رح تندم — bwi3dak, ma ra7 tindam"]]]
  ],
  b: [
    ["Trust me, it's worth it.", ["Sadda2ni, yistaahil", "صدقني يستاهل"], ["Sadde2ni, byistaahel", "صدقني بيستاهل"], ["per-trust-me", "per-worth"]],
    ["Just try it.", ["garrab bass", "جرب بس"], ["jarreb bass", "جرب بس"], ["per-try"]],
    ["You won't regret it.", ["mish hatindam", "مش هتندم"], ["ma ra7 tindam", "ما رح تندم"], ["per-no-regret"]],
    ["For my sake!", ["3ashaan khaaTri", "عشان خاطري"], ["karmaali", "كرمالي"], ["per-my-sake"]],
    ["What have you got to lose?", ["hatikhsar eh", "هتخسر ايه"], ["shu ra7 tikhsar", "شو رح تخسر"], ["per-lose"]],
    ["Deal!", ["ittafa2na", "اتفقنا"], ["ttafa2na", "اتفقنا"], ["per-deal"]]
  ],
  scen: "Your AI partner is a friend who doesn't want to come on a weekend trip. They'll object with work, money and laziness. Answer each objection, make a promise, and don't stop until you get \"ittafa2na\" / \"ttafa2na\".",
  sp: {
    eg: [
      ["مش عايز أروح الحفلة، أنا تعبان.", "mish 3aayiz aruu7 il-7afla, ana ta3baan.", "I don't want to go to the party, I'm tired.", ["3ashaan khaaTri", "عشان خاطري", "Sadda2ni", "صدقني"], "yalla ba2a, 3ashaan khaaTri. Sadda2ni, hatinbiSiT."],
      ["الأكل ده شكله غريب.", "il-akl da shaklu ghariib.", "This food looks weird.", ["garrab", "جرب", "mish hatindam", "مش هتندم"], "garrab bass, mish hatindam!"],
      ["الرحلة غالية أوي.", "ir-ri7la ghalya awi.", "The trip is really expensive.", ["yistaahil", "tistaahil", "تستاهل", "3ala il-a2all", "على الاقل"], "Sa7, bass tistaahil. w 3ala il-a2all hanit3allim 7agaat gidiida."],
      ["أنا مش مقتنع.", "ana mish mi2tini3.", "I'm not convinced.", ["hatikhsar eh", "هتخسر ايه", "aw3idak", "اوعدك"], "Tab hatikhsar eh? aw3idak law ma 3agabaksh, mish ha2ullak 7aaga taani."],
      ["ماشي، هجرب.", "maashi, hagarrab.", "OK, I'll try.", ["ittafa2na", "اتفقنا", "braavo", "برافو"], "braavo! ittafa2na."]
    ],
    lv: [
      ["ما بدي روح عالحفلة، أنا تعبان.", "ma baddi ruu7 3al-7afle, ana ta3baan.", "I don't want to go to the party, I'm tired.", ["karmaali", "كرمالي", "Sadde2ni", "صدقني"], "yalla, karmaali. Sadde2ni, ra7 tinbiSeT."],
      ["هالأكل شكله غريب.", "hal-akel shaklo ghariib.", "This food looks weird.", ["jarreb", "جرب", "ma ra7 tindam", "ما رح تندم"], "jarreb bass, ma ra7 tindam!"],
      ["الرحلة كتير غالية.", "ir-ri7le ktiir ghaalye.", "The trip is really expensive.", ["btistaahel", "بتستاهل", "3al-a2all", "عالاقل"], "Sa77, bass btistaahel. w 3al-a2all ra7 nit3allam shaghlaat jdiide."],
      ["أنا مش مقتنع.", "ana mish mi2tine3.", "I'm not convinced.", ["shu ra7 tikhsar", "شو رح تخسر", "bwi3dak", "بوعدك"], "Tayyeb shu ra7 tikhsar? bwi3dak iza ma 3ajabak, ma ra7 2illak shi tenye."],
      ["ماشي، رح جرب.", "maashi, ra7 jarreb.", "OK, I'll try.", ["ttafa2na", "اتفقنا", "braavo", "برافو"], "braavo! ttafa2na."]
    ]
  },
  li: {
    eg: ["The Dahab trip", [
      ["Sam", "يلا تعالى معانا دهب الأسبوع الجاي!", "yalla ta3aala ma3aana Dahab il-usbuu3 ig-gaay!", "Come with us to Dahab next week!"],
      ["Ali", "مش هينفع، أنا مضغوط في الشغل.", "mish hayinfa3, ana maDghuuT fish-shughl.", "Can't, I'm swamped at work."],
      ["Sam", "يومين بس! صدقني يستاهل، البحر هناك تحفة.", "yomeen bass! Sadda2ni yistaahil, il-ba7r hinaak tu7fa.", "Just two days! Trust me, it's worth it, the sea there is amazing."],
      ["Ali", "والفلوس؟ الرحلة غالية.", "w il-fluus? ir-ri7la ghalya.", "And the money? The trip is expensive."],
      ["Sam", "هنقسم العربية والشقة. على الأقل هترتاح شوية. عشان خاطري!", "hani2sim il-3arabiyya wish-sha22a. 3ala il-a2all hatirtaa7 shwayya. 3ashaan khaaTri!", "We'll split the car and the flat. At least you'll get a bit of rest. For my sake!"],
      ["Ali", "خلاص ماشي، إنت كسبت. اتفقنا!", "khalaaS maashi, inta kisibt. ittafa2na!", "OK fine, you win. Deal!"]
    ], [["Where does Sam want to go?", ["Dahab", "Alexandria", "Luxor", "Beirut"]], ["What's Ali's first excuse?", ["Work", "Money", "He's ill", "His family"]], ["How does Sam solve the money problem?", ["Split the car and the flat", "Pay for everything", "Take the bus", "Go for one day"]]]],
    lv: ["The Batroun trip", [
      ["Sam", "يلا تعا معنا عالبترون الجمعة الجاية!", "yalla ta3a ma3na 3al-Batroun ij-jim3a ij-jeye!", "Come with us to Batroun next week!"],
      ["Ali", "ما بيزبط، أنا مضغوط بالشغل.", "ma byizbaT, ana maDghuuT bish-shighl.", "Can't, I'm swamped at work."],
      ["Sam", "يومين بس! صدقني بيستاهل، البحر هونيك بيجنن.", "yoomein bass! Sadde2ni byistaahel, il-ba7r honiik bijannen.", "Just two days! Trust me, it's worth it, the sea there is amazing."],
      ["Ali", "والمصاري؟ الرحلة غالية.", "w il-maSaari? ir-ri7le ghaalye.", "And the money? The trip is expensive."],
      ["Sam", "منقسم السيارة والشقة. عالأقل بترتاح شوي. كرمالي!", "mni2sum is-sayyaara wish-sha22a. 3al-a2all btirtaa7 shway. karmaali!", "We'll split the car and the flat. At least you'll get a bit of rest. For my sake!"],
      ["Ali", "خلص ماشي، ربحت. اتفقنا!", "khalaS maashi, rbe7t. ttafa2na!", "OK fine, you win. Deal!"]
    ], [["\"ma byizbaT\" means…", ["It won't work / I can't", "It's perfect", "It's broken", "It's far"]], ["\"karmaali\" means…", ["For my sake", "For your sake", "Let's go", "Thank you"]], ["\"bijannen\" here means…", ["Amazing", "Dangerous", "Boring", "Cold"]]]]
  },
  pairs: [["For my sake", "3ashaan khaaTri", "karmaali"], ["It's worth it", "yistaahil", "byistaahel"], ["You won't regret it", "mish hatindam", "ma ra7 tindam"], ["It won't work", "mish hayinfa3", "ma byizbaT"], ["Try!", "garrab!", "jarreb!"], ["I promise you", "aw3idak", "bwi3dak"], ["amazing", "tu7fa", "bijannen"], ["car", "3arabiyya", "sayyaara"]],
  sounds: ["Egyptian g in garrab, Levantine j in jarreb.", "\"It won't work\": Egyptian mish hayinfa3, Levantine ma byizbaT.", "\"We'll split\": Egyptian hani2sim (ha-), Levantine mni2sum (mn-)."],
  sort: [["عشان خاطري", "3ashaan khaaTri", "eg"], ["كرمالي", "karmaali", "lv"], ["مش هينفع", "mish hayinfa3", "eg"], ["ما بيزبط", "ma byizbaT", "lv"], ["تحفة", "tu7fa", "eg"], ["بيجنن", "bijannen", "lv"], ["مش هتندم", "mish hatindam", "eg"], ["ما رح تندم", "ma ra7 tindam", "lv"], ["عربية", "3arabiyya", "eg"], ["سيارة", "sayyaara", "lv"]],
  sw: [["eg", "عشان خاطري", "3ashaan khaaTri", "For my sake", ["karmaali", "كرمالي"]], ["lv", "ما رح تندم", "ma ra7 tindam", "You won't regret it", ["mish hatindam", "مش هتندم"]], ["eg", "مش هينفع", "mish hayinfa3", "It won't work", ["ma byizbaT", "ما بيزبط"]], ["lv", "شو رح تخسر؟", "shu ra7 tikhsar?", "What have you got to lose?", ["hatikhsar eh", "هتخسر ايه"]], ["eg", "صدقني يستاهل", "Sadda2ni yistaahil", "Trust me, it's worth it", ["Sadde2ni byistaahel", "صدقني بيستاهل"]], ["lv", "بوعدك", "bwi3dak", "I promise you", ["aw3idak", "اوعدك"]]],
  extra: ["Persuade your AI partner to try your favourite food, then a film, then a trip.", "Write three objections and three answers in each dialect.", "Record a 60-second sales pitch for your city, once per dialect."]
});

arDef(80, {
  title: "Culture: Egypt vs the Levant",
  goal: "Compare food, weddings, hospitality and daily life in Egypt and the Levant, in both dialects.",
  targets: ["Compare with more / less / cheaper than", "Name the same thing two ways (Ta3meyya / falaafel, fara7 / 3irs)", "Describe hospitality and invitations", "Say \"in Egypt they say… in Lebanon they say…\""],
  v: [
    ["cul-wedding", "Wedding", "فرح", "fara7", "عرس", "3irs", ""],
    ["cul-bride", "Bride", "عروسة", "3aruusa", "عروس", "3aruus", ""],
    ["cul-breakfast", "Breakfast", "فطار", "fiTaar", "ترويقة", "tirwii2a", ""],
    ["cul-invite", "Dinner invitation / feast", "عزومة", "3izuuma", "عزيمة", "3aziime", ""],
    ["cul-guest", "Guest", "ضيف", "Deef", "ضيف", "Deif", ""],
    ["cul-generosity", "Generosity / hospitality", "الكرم", "il-karam", "الكرم", "il-karam", ""],
    ["cul-falafel", "Falafel", "طعمية", "Ta3meyya", "فلافل", "falaafel", "Egyptian Ta3meyya is made with fava beans, Levantine falafel with chickpeas."],
    ["cul-bon-appetit", "Bon appetit", "بالهنا والشفا", "bil-hana wish-shifa", "صحتين", "Sa77tein", "Both are heard everywhere, but these are the most typical."],
    ["cul-neighbourhood", "The neighbourhood", "الحتة", "il-7itta", "الحي", "il-7ayy", ""],
    ["cul-family-gathering", "Family get-together", "لمة العيلة", "lammit il-3eela", "لمة العيلة", "lammet il-3ayle", ""],
    ["cul-custom", "Custom / habit", "عادة", "3aada", "عادة", "3aade", ""],
    ["cul-there", "There", "هناك", "hinaak", "هونيك", "honiik", ""],
    ["cul-mountain", "Mountain(s)", "الجبل", "ig-gabal", "الجبل", "ij-jabal", ""],
    ["cul-cheaper", "Cheaper", "أرخص", "arkhaS", "أرخص", "arkhaS", ""]
  ],
  g: [
    ["Comparing", "Comparatives don't change for gender: arkhaS min, aghla min, a7san min, aktar min. Egyptian fi maSr, Levantine b-maSr.",
      [["Food in Egypt is cheaper than in Lebanon", "الأكل في مصر أرخص من لبنان — il-akl fi maSr arkhaS min libnaan", "الأكل بمصر أرخص من لبنان — il-akel b-maSr arkhaS min libnaan"]]],
    ["As for… (amma)", "Use amma to switch topics in a comparison: amma fi libnaan… / amma b-libnaan… (as for Lebanon…).",
      [["As for Lebanon, breakfast is man2uushe", "أما في لبنان، الفطار مناقيش — amma fi libnaan, il-fiTaar manaa2iish", "أما بلبنان، الترويقة مناقيش — amma b-libnaan, it-tirwii2a manaa2iish"]]],
    ["We say, they say", "Egyptian i7na bin2uul… humma biy2uulu… Levantine ni7na mn2uul… hinne bi2uulu…",
      [["We say it differently", "إحنا بنقولها غير — i7na bin2uulha gheer", "نحنا منقولها غير — ni7na mn2uula gheir"]]]
  ],
  b: [
    ["Breakfast in Egypt is foul and Ta3meyya.", ["il-fiTaar fi maSr fuul w Ta3meyya", "الفطار في مصر فول وطعميه"], ["it-tirwii2a b-maSr fuul w falaafel", "الترويقه بمصر فول وفلافل"], ["cul-breakfast", "cul-falafel"]],
    ["The wedding was huge.", ["il-fara7 kaan kibiir awi", "الفرح كان كبير اوي"], ["il-3irs kaan ktiir kbiir", "العرس كان كتير كبير"], ["cul-wedding"]],
    ["The people there are really generous.", ["in-naas hinaak kuramaa2 awi", "الناس هناك كرما اوي"], ["in-naas honiik ktiir kirama", "الناس هونيك كتير كرما"], ["cul-there", "cul-generosity"]],
    ["Bon appetit!", ["bil-hana wish-shifa", "بالهنا والشفا"], ["Sa77tein", "صحتين"], ["cul-bon-appetit"]],
    ["We've got a dinner invitation.", ["3andina 3izuuma", "عندنا عزومه"], ["3inna 3aziime", "عنا عزيمه"], ["cul-invite"]],
    ["It's a custom here.", ["di 3aada hina", "دي عاده هنا"], ["hayde 3aade hon", "هيدي عاده هون"], ["cul-custom"]]
  ],
  scen: "Your AI partner has never been to Egypt or the Levant. Compare the two for them: breakfast, weddings, how guests are treated, prices and the scenery. Do the Egypt half in Egyptian and the Levant half in Levantine.",
  sp: {
    eg: [
      ["إيه الفرق بين الفطار في مصر ولبنان؟", "eh il-far2 been il-fiTaar fi maSr w libnaan?", "What's the difference between breakfast in Egypt and Lebanon?", ["fuul", "فول", "Ta3meyya", "طعميه", "manaa2iish", "مناقيش"], "fi maSr fuul w Ta3meyya, w fi libnaan manaa2iish."],
      ["الأفراح في مصر عاملة إزاي؟", "il-afraa7 fi maSr 3amla izzaay?", "What are weddings like in Egypt?", ["fara7", "فرح", "ra2S", "رقص", "zaffa", "زفه"], "il-fara7 kibiir, fiih zaffa w ra2S li-7add iS-Sub7."],
      ["تحب الأكل المصري ولا اللبناني أكتر؟", "ti7ibb il-akl il-maSri walla il-libnaani aktar?", "Do you prefer Egyptian or Lebanese food?", ["ba7ibb", "بحب", "aktar", "اكتر"], "ba7ibb il-itneen, bass il-koshari a7san 7aaga!"],
      ["لو ضيف جالك البيت، تعمل إيه؟", "law Deef gaalak il-beet, ti3mil eh?", "If a guest came to your house, what would you do?", ["ahwa", "قهوه", "itfaDDal", "اتفضل", "akl", "اكل"], "a2ullu itfaDDal, w a3millu ahwa w akl."],
      ["إيه أكتر حاجة عجبتك في الثقافة المصرية؟", "eh aktar 7aaga 3agabitak fis-sa2aafa il-maSriyya?", "What did you like most about Egyptian culture?", ["3agabni", "عجبني", "in-naas", "الناس"], "3agabni inn in-naas dammaha khafiif w biyhazzaru dayman."]
    ],
    lv: [
      ["شو الفرق بين الترويقة بمصر ولبنان؟", "shu il-far2 bein it-tirwii2a b-maSr w libnaan?", "What's the difference between breakfast in Egypt and Lebanon?", ["fuul", "فول", "manaa2iish", "مناقيش", "falaafel", "فلافل"], "b-maSr fuul w falaafel, w b-libnaan manaa2iish."],
      ["كيف الأعراس بلبنان؟", "kiif il-a3raas b-libnaan?", "What are weddings like in Lebanon?", ["3irs", "عرس", "dabke", "دبكه", "zaffe", "زفه"], "il-3irs kbiir, fi zaffe w dabke la-SSib7."],
      ["بتحب الأكل اللبناني ولا المصري أكتر؟", "bt7ibb il-akel il-libnaani walla il-maSri aktar?", "Do you prefer Lebanese or Egyptian food?", ["b7ibb", "بحب", "aktar", "اكتر"], "b7ibb it-tneen, bass it-tabbuule a7la shi!"],
      ["إذا إجاك ضيف عالبيت، شو بتعمل؟", "iza ijaak Deif 3al-beit, shu bta3mel?", "If a guest comes to your house, what do you do?", ["2ahwe", "قهوه", "tfaDDal", "تفضل", "akel", "اكل"], "b2illo tfaDDal, w ba3mallo 2ahwe w akel."],
      ["شو أكتر شي عجبك بالثقافة اللبنانية؟", "shu aktar shi 3ajabak bis-sa2aafe il-libnaaniyye?", "What did you like most about Lebanese culture?", ["3ajabni", "عجبني", "karam", "كرم"], "3ajabni karam in-naas, kill 7ada bi3zmak 3al-akel."]
    ]
  },
  li: {
    eg: ["Two countries", [
      ["Mahmoud", "إنت عشت في مصر ولبنان، إيه الفرق؟", "inta 3isht fi maSr w libnaan, eh il-far2?", "You've lived in Egypt and Lebanon, what's the difference?"],
      ["Sam", "في مصر الدنيا زحمة طول الوقت، بس الناس دمها خفيف أوي.", "fi maSr id-dunya za7ma Tuul il-wa2t, bass in-naas dammaha khafiif awi.", "In Egypt it's crowded all the time, but people are really funny."],
      ["Mahmoud", "وفي لبنان؟", "w fi libnaan?", "And in Lebanon?"],
      ["Sam", "لبنان هادي أكتر، والجبل جميل. والناس بيحبوا العزومات.", "libnaan haadi aktar, w ig-gabal gamiil. w in-naas bi7ibbu il-3uzumaat.", "Lebanon is calmer, and the mountains are beautiful. And people love inviting you over."],
      ["Mahmoud", "ما إحنا كمان بنحب العزومات! بس الأكل عندنا أرخص.", "ma i7na kamaan bin7ibb il-3uzumaat! bass il-akl 3andina arkhaS.", "Well, we love inviting people too! But food here is cheaper."],
      ["Sam", "ده أكيد. الطعمية بجنيهات!", "da akiid. iT-Ta3meyya bi-gneehaat!", "That's for sure. Ta3meyya costs next to nothing!"]
    ], [["What does Sam say about Egypt?", ["Crowded, but people are funny", "Quiet and calm", "Expensive", "Cold"]], ["What does Sam like about Lebanon?", ["The mountains and the invitations", "The traffic", "The desert", "The prices"]], ["What does Mahmoud say is better in Egypt?", ["Food is cheaper", "The weather is cooler", "People are calmer", "Houses are bigger"]]]],
    lv: ["Two countries", [
      ["Rami", "إنت عشت بمصر ولبنان، شو الفرق؟", "inte 3isht b-maSr w libnaan, shu il-far2?", "You've lived in Egypt and Lebanon, what's the difference?"],
      ["Sam", "بمصر في عجقة طول الوقت، بس الناس دمها كتير خفيف.", "b-maSr fi 3aj2a Tuul il-wa2et, bass in-naas damma ktiir khfiif.", "In Egypt it's crowded all the time, but people are really funny."],
      ["Rami", "وبلبنان؟", "w b-libnaan?", "And in Lebanon?"],
      ["Sam", "لبنان أهدى، والجبل بيجنن. والناس بيحبوا العزايم.", "libnaan ahda, w ij-jabal bijannen. w in-naas bi7ibbu il-3azaayem.", "Lebanon is calmer, and the mountains are amazing. And people love inviting you over."],
      ["Rami", "أكيد! بس الأكل بمصر أرخص.", "akiid! bass il-akel b-maSr arkhaS.", "Of course! But food in Egypt is cheaper."],
      ["Sam", "هيدا أكيد. الفلافل هونيك ببلاش!", "hayda akiid. il-falaafel honiik bi-balaash!", "That's for sure. Falafel there is practically free!"]
    ], [["\"3aj2a\" means…", ["Crowds / traffic", "Mountains", "Food", "Noise"]], ["\"il-3azaayem\" means…", ["Invitations / dinner parties", "Weddings", "Mountains", "Prices"]], ["\"bi-balaash\" means…", ["For free / dirt cheap", "Expensive", "Delicious", "Far away"]]]]
  },
  pairs: [["wedding", "fara7", "3irs"], ["breakfast", "fiTaar", "tirwii2a"], ["dinner invitation", "3izuuma", "3aziime"], ["Bon appetit", "bil-hana wish-shifa", "Sa77tein"], ["falafel", "Ta3meyya", "falaafel"], ["mountain", "gabal", "jabal"], ["there", "hinaak", "honiik"], ["we have", "3andina", "3inna"]],
  sounds: ["Same dish, different name: Egyptian Ta3meyya (fava beans), Levantine falaafel (chickpeas).", "Egyptian g in gabal, Levantine j in jabal.", "\"There\": Egyptian hinaak, Lebanese honiik."],
  sort: [["فرح", "fara7", "eg"], ["عرس", "3irs", "lv"], ["فطار", "fiTaar", "eg"], ["ترويقة", "tirwii2a", "lv"], ["عزومة", "3izuuma", "eg"], ["عزيمة", "3aziime", "lv"], ["هناك", "hinaak", "eg"], ["هونيك", "honiik", "lv"], ["طعمية", "Ta3meyya", "eg"], ["فلافل", "falaafel", "lv"]],
  sw: [["eg", "الفرح كان حلو", "il-fara7 kaan 7ilw", "The wedding was lovely", ["il-3irs kaan 7ilu", "العرس كان حلو"]], ["lv", "صحتين", "Sa77tein", "Bon appetit", ["bil-hana wish-shifa", "بالهنا والشفا"]], ["eg", "الفطار جاهز", "il-fiTaar gaahiz", "Breakfast is ready", ["it-tirwii2a jaahze", "الترويقه جاهزه"]], ["lv", "الناس هونيك كرما", "in-naas honiik kirama", "The people there are generous", ["in-naas hinaak kuramaa2", "الناس هناك كرما"]], ["eg", "عندنا عزومة", "3andina 3izuuma", "We've got a dinner invitation", ["3inna 3aziime", "عنا عزيمه"]], ["lv", "الجبل بيجنن", "ij-jabal bijannen", "The mountains are amazing", ["ig-gabal tu7fa", "الجبل تحفه"]]],
  extra: ["Give a two-minute talk: \"Egypt vs Lebanon\", the Egypt half in Egyptian, the Lebanon half in Levantine.", "List ten things with different names in each country (Ta3meyya / falaafel…).", "Ask your AI partner about a custom from each country and retell it."]
});

arDef(81, {
  title: "Long free conversation (Egyptian)",
  goal: "Hold a 20-minute conversation in Egyptian: keep it going, change topic and recover when you lose the thread.",
  targets: ["Keep a long chat going with follow-up questions", "Use fillers to think without switching to English", "Change topic smoothly with 3ala fikra and il-muhimm", "Recover when you lose your thread"],
  v: [
    ["conv-by-the-way", "By the way", "على فكرة", "3ala fikra", "على فكرة", "3a-fikra", ""],
    ["conv-anyway", "Anyway / the main thing", "المهم", "il-muhimm", "المهم", "il-muhimm", ""],
    ["conv-you-know", "You know…", "إنت عارف…", "inta 3aarif…", "بتعرف…", "bta3ref…", ""],
    ["conv-well", "Well… / OK so…", "طب…", "Tab…", "طيب…", "Tayyeb…", ""],
    ["conv-and-then", "And then?", "وبعدين؟", "w ba3deen?", "وبعدين؟", "w ba3dein?", ""],
    ["conv-tell-me", "Tell me", "قولي", "2ulli", "قلي", "2elli", ""],
    ["conv-tell-story", "Tell me (all about it)", "احكيلي", "i7kiili", "احكيلي", "i7kiili", ""],
    ["conv-for-example", "For example", "يعني مثلا", "ya3ni masalan", "يعني مثلا", "ya3ni masalan", ""],
    ["conv-what-else", "What else?", "إيه كمان؟", "eh kamaan?", "شو كمان؟", "shu kamaan?", ""],
    ["conv-where-was-i", "What was I saying?", "كنت بقول إيه؟", "kunt ba2uul eh?", "شو كنت عم قول؟", "shu kint 3am 2uul?", ""],
    ["conv-same-here", "Same here", "وأنا كمان", "w ana kamaan", "وأنا كمان", "w ana kamaan", ""],
    ["conv-whats-it-called", "What's it called…", "اسمه إيه…", "ismu eh…", "شو اسمه…", "shu ismo…", "Use it when a word escapes you."],
    ["conv-ages", "I haven't seen you in ages", "بقالي كتير مشفتكش", "ba2aali kitiir mashuftaksh", "صرلي زمان ما شفتك", "Sarli zamaan ma shiftak", ""],
    ["conv-lets-talk", "Let's talk", "يلا نتكلم", "yalla nitkallim", "يلا نحكي", "yalla ni7ki", ""]
  ],
  g: [
    ["Keep it going", "Every answer earns a follow-up: w ba3deen? (and then?), eh kamaan? (what else?), izzaay ya3ni? (how do you mean?). In the Levant: w ba3dein? shu kamaan? kiif ya3ni?",
      [["How do you mean?", "إزاي يعني؟ — izzaay ya3ni?", "كيف يعني؟ — kiif ya3ni?"]]],
    ["Thinking out loud", "Never go silent or into English. Buy time with ya3ni…, Tab…, ismu eh… (what's it called…). Levantine: ya3ni…, Tayyeb…, shu ismo…",
      [["It's, what's it called… the thing for coffee", "ده، اسمه إيه… الحاجة بتاعة القهوة — da, ismu eh… il-7aaga bitaa3it il-ahwa", "هيدا، شو اسمه… الشي تبع القهوة — hayda, shu ismo… ish-shi taba3 il-2ahwe"]]],
    ["Changing topic and recovering", "3ala fikra… starts a new topic; il-muhimm… brings you back. Lost? Say kunt ba2uul eh? (Egypt) / shu kint 3am 2uul? (Levant) and carry on.",
      [["Anyway, what was I saying?", "المهم، كنت بقول إيه؟ — il-muhimm, kunt ba2uul eh?", "المهم، شو كنت عم قول؟ — il-muhimm, shu kint 3am 2uul?"]]]
  ],
  b: [
    ["By the way, I'm going to Cairo.", ["3ala fikra, ana msaafir il-2aahira", "على فكره انا مسافر القاهره", "3ala fikra, ana raayi7 maSr"], ["3a-fikra, ana msaafer 3al-2aahira", "على فكره انا مسافر عالقاهره"], ["conv-by-the-way"]],
    ["Anyway, what's new?", ["il-muhimm, eh ig-gidiid", "المهم ايه الجديد"], ["il-muhimm, shu ij-jdiid", "المهم شو الجديد"], ["conv-anyway"]],
    ["And then?", ["w ba3deen", "وبعدين"], ["w ba3dein", "وبعدين"], ["conv-and-then"]],
    ["Tell me more.", ["2ulli aktar", "قولي اكتر"], ["2elli aktar", "قلي اكتر"], ["conv-tell-me"]],
    ["What was I saying?", ["kunt ba2uul eh", "كنت بقول ايه"], ["shu kint 3am 2uul", "شو كنت عم قول"], ["conv-where-was-i"]],
    ["Same here!", ["w ana kamaan", "وانا كمان"], ["w ana kamaan", "وانا كمان"], ["conv-same-here"]]
  ],
  scen: "Twenty minutes, Egyptian only. Your AI partner is a Cairo friend you haven't seen in ages. Catch up on work, family, plans and a film you liked. Ask at least ten follow-up questions, change topic twice with 3ala fikra, and never switch to English: use ismu eh… when a word escapes you.",
  sp: {
    eg: [
      ["احكيلي عن يومك من الصبح لحد دلوقتي.", "i7kiili 3an yoomak min iS-Sub7 li-7add dilwa2ti.", "Tell me about your day from the morning until now.", ["S7iit", "صحيت", "ba3deen", "بعدين", "ru7t", "رحت"], "S7iit badri, ba3deen ru7t ish-shughl, w dilwa2ti ana ta3baan shwayya."],
      ["إيه آخر فيلم شفته؟ كان عن إيه؟", "eh aakhir film shuftu? kaan 3an eh?", "What's the last film you saw? What was it about?", ["film", "فيلم", "kaan 3an", "كان عن"], "aakhir film shuftu kaan 3an wa7id biysaafir il-faDa."],
      ["لو هتعزم حد على العشا، هتعزم مين وليه؟", "law hati3zim 7add 3ala il-3asha, hati3zim miin w leeh?", "If you invited someone to dinner, who would it be and why?", ["ha3zim", "هعزم", "3ashaan", "عشان"], "ha3zim gaddi, 3ashaan 3umri ma shuftu w 3aayiz as2alu 3an 7ayaatu."],
      ["إيه أكتر حاجة بتحبها في الصيف؟", "eh aktar 7aaga bit7ibbaha fiS-Seef?", "What do you love most about summer?", ["ba7ibb", "بحب", "ba7r", "بحر"], "ba7ibb il-ba7r w is-sahar ma3a Su7aabi."],
      ["على فكرة، إنت بتتكلم مصري حلو أوي! اتعلمته إزاي؟", "3ala fikra, inta bititkallim maSri 7ilw awi! it3allimtu izzaay?", "By the way, you speak great Egyptian! How did you learn it?", ["it3allimt", "اتعلمت", "kull yoom", "كل يوم"], "shukran! it3allimt kull yoom, tis3iin yoom bi-talat saa3aat."]
    ],
    lv: [
      ["احكيلي عن نهارك من الصبح لهلق.", "i7kiili 3an nhaarak min iS-Sib7 la-halla2.", "Tell me about your day from the morning until now.", ["fi2t", "فقت", "ba3dein", "بعدين", "ri7t", "رحت"], "fi2t bakkiir, ba3dein ri7t 3ash-shighl, w halla2 ana ta3baan shway."],
      ["شو آخر فيلم حضرته؟ عن شو كان؟", "shu aakher film 7Dirto? 3an shu kaan?", "What's the last film you saw? What was it about?", ["film", "فيلم", "kaan 3an", "كان عن"], "aakher film 7Dirto kaan 3an wa7ed 3am ysaafer 3al-faDa."],
      ["إذا بدك تعزم حدا عالعشا، مين بتعزم وليش؟", "iza baddak ti3zom 7ada 3al-3asha, miin bti3zom w leesh?", "If you invited someone to dinner, who would it be and why?", ["b3zom", "بعزم", "la2anno", "لانو"], "b3zom jeddi, la2anno 3omri ma shifto w baddi is2alo 3an 7ayaato."],
      ["شو أكتر شي بتحبه بالصيف؟", "shu aktar shi bt7ibbo biS-Seif?", "What do you love most about summer?", ["b7ibb", "بحب", "ba7r", "بحر"], "b7ibb il-ba7r w is-sahra ma3 rfee2i."],
      ["على فكرة، إنت بتحكي شامي كتير حلو! كيف تعلمته؟", "3a-fikra, inte bti7ki shaami ktiir 7ilu! kiif t3allamto?", "By the way, you speak great Levantine! How did you learn it?", ["t3allamt", "تعلمت", "kill yoom", "كل يوم"], "shukran! t3allamt kill yoom, tis3iin yoom b-tlett saa3aat."]
    ]
  },
  li: {
    eg: ["Catching up", [
      ["Dina", "ها، إيه الأخبار؟ بقالي كتير مشفتكش!", "ha, eh il-akhbaar? ba2aali kitiir mashuftaksh!", "So, what's the news? I haven't seen you in ages!"],
      ["Sam", "والله مشغول. على فكرة، غيرت شغلي!", "walla mashghuul. 3ala fikra, ghayyart shughli!", "Honestly, busy. By the way, I changed jobs!"],
      ["Dina", "بجد؟ قولي أكتر! وبعدين؟", "bi-gadd? 2ulli aktar! w ba3deen?", "Really? Tell me more! And?"],
      ["Sam", "الشغل الجديد في شركة سياحة، والناس دمهم خفيف... كنت بقول إيه؟ آه، والمرتب أحسن.", "ish-shughl ig-gidiid fi sharikit siyaa7a, w in-naas dammuhum khafiif... kunt ba2uul eh? aah, w il-murattab a7san.", "The new job's at a tourism company, and the people are fun... what was I saying? Oh yes, and the pay's better."],
      ["Dina", "وأنا كمان عايزة أغير شغلي، بس خايفة.", "w ana kamaan 3ayza aghayyar shughli, bass khayfa.", "I want to change jobs too, but I'm scared."],
      ["Sam", "المهم تكوني مبسوطة. يلا نشرب حاجة ونتكلم.", "il-muhimm tikuuni mabsuuTa. yalla nishrab 7aaga w nitkallim.", "The main thing is that you're happy. Come on, let's get a drink and talk."]
    ], [["What's Sam's news?", ["He changed jobs", "He moved house", "He got married", "He's travelling"]], ["What did Sam lose mid-sentence?", ["What he was saying", "Dina's name", "The company's name", "His salary"]], ["How does Dina feel about changing jobs?", ["She wants to but she's scared", "She already did", "She doesn't care", "She loves her job"]]]],
    lv: ["Catching up", [
      ["Dina", "هاه، شو الأخبار؟ صرلي زمان ما شفتك!", "haa, shu il-akhbaar? Sarli zamaan ma shiftak!", "So, what's the news? I haven't seen you in ages!"],
      ["Sam", "والله مشغول. على فكرة، غيرت شغلي!", "walla mashghuul. 3a-fikra, ghayyart shighli!", "Honestly, busy. By the way, I changed jobs!"],
      ["Dina", "عنجد؟ قلي أكتر! وبعدين؟", "3anjadd? 2elli aktar! w ba3dein?", "Really? Tell me more! And?"],
      ["Sam", "الشغل الجديد بشركة سياحة، والناس دمهم خفيف... شو كنت عم قول؟ إي، والمعاش أحسن.", "ish-shighl ij-jdiid b-sharket siyaa7a, w in-naas dammon khfiif... shu kint 3am 2uul? ee, w il-ma3aash a7san.", "The new job's at a tourism company, and the people are fun... what was I saying? Oh yes, and the pay's better."],
      ["Dina", "وأنا كمان بدي غير شغلي، بس خايفة.", "w ana kamaan baddi ghayyer shighli, bass khaayfe.", "I want to change jobs too, but I'm scared."],
      ["Sam", "المهم تكوني مبسوطة. يلا نشرب شي ونحكي.", "il-muhimm tkuuni mabsuuTa. yalla nishrab shi w ni7ki.", "The main thing is that you're happy. Come on, let's get a drink and talk."]
    ], [["\"Sarli zamaan ma shiftak\" means…", ["I haven't seen you in ages", "I saw you yesterday", "I've been waiting", "I'm late"]], ["\"shu kint 3am 2uul?\" means…", ["What was I saying?", "What did you say?", "What are you saying?", "Say it again"]], ["\"il-muhimm\" means…", ["The main thing / anyway", "The problem", "The boss", "Of course"]]]]
  },
  pairs: [["By the way", "3ala fikra", "3a-fikra"], ["Tell me more", "2ulli aktar", "2elli aktar"], ["What was I saying?", "kunt ba2uul eh?", "shu kint 3am 2uul?"], ["Well…", "Tab…", "Tayyeb…"], ["How do you mean?", "izzaay ya3ni?", "kiif ya3ni?"], ["You know…", "inta 3aarif…", "bta3ref…"], ["What else?", "eh kamaan?", "shu kamaan?"], ["Let's talk", "yalla nitkallim", "yalla ni7ki"]],
  sounds: ["Egyptian Tab is the go-to thinking word; the Levant stretches it to Tayyeb.", "Talk: Egyptian itkallim, Levantine 7aka. Both say i7kiili for \"tell me (the story)\".", "Egyptian nitkallim vs Levantine ni7ki: \"let's talk\"."],
  sort: [["طب", "Tab", "eg"], ["إنت عارف", "inta 3aarif", "eg"], ["بتعرف", "bta3ref", "lv"], ["قولي", "2ulli", "eg"], ["قلي", "2elli", "lv"], ["كنت بقول إيه؟", "kunt ba2uul eh?", "eg"], ["شو كنت عم قول؟", "shu kint 3am 2uul?", "lv"], ["نتكلم", "nitkallim", "eg"], ["نحكي", "ni7ki", "lv"], ["شو كمان؟", "shu kamaan?", "lv"]],
  sw: [["eg", "قولي أكتر", "2ulli aktar", "Tell me more", ["2elli aktar", "قلي اكتر"]], ["lv", "شو كنت عم قول؟", "shu kint 3am 2uul?", "What was I saying?", ["kunt ba2uul eh", "كنت بقول ايه"]], ["eg", "إزاي يعني؟", "izzaay ya3ni?", "How do you mean?", ["kiif ya3ni", "كيف يعني"]], ["lv", "يلا نحكي", "yalla ni7ki", "Let's talk", ["yalla nitkallim", "يلا نتكلم"]], ["eg", "إيه كمان؟", "eh kamaan?", "What else?", ["shu kamaan", "شو كمان"]], ["lv", "المهم، شو الجديد؟", "il-muhimm, shu ij-jdiid?", "Anyway, what's new?", ["il-muhimm, eh ig-gidiid", "المهم ايه الجديد"]]],
  extra: ["Have a full 20-minute Egyptian-only chat with your AI partner and record it.", "Listen back and count every English word. Learn the Arabic for each one.", "Prepare five topics on a card so you never run out of things to say."]
});

arDef(82, {
  title: "Long free conversation (Levantine)",
  goal: "Hold a 20-minute conversation in Levantine: make plans, say what you feel like, and sound relaxed.",
  targets: ["Keep a long chat going in Levantine only", "Use shi for \"something / about\"", "Say what you feel like with khaaTri b-", "Make and agree plans: shu bt2uul? leesh la2?"],
  v: [
    ["lc-exactly", "Exactly", "بالظبط", "biZ-Zabt", "بالزبط", "biz-zabT", ""],
    ["lc-like-that", "Something like that", "حاجة زي كده", "7aaga zayy kida", "شي هيك", "shi heek", ""],
    ["lc-about", "About (ten)", "حوالي عشرة", "7awaali 3ashara", "شي عشرة", "shi 3ashra", ""],
    ["lc-so-much", "This much / so much", "قد كده", "2add kida", "هالقد", "hal-2add", ""],
    ["lc-dunno-what-say", "I don't know what to tell you", "مش عارف أقولك إيه", "mish 3aarif a2ullak eh", "ما بعرف شو بدي قلك", "ma ba3ref shu baddi 2illak", ""],
    ["lc-no-problem", "No problem", "مش مشكلة", "mish mushkila", "مش مشكلة", "mish mushkle", ""],
    ["lc-as-you-like", "As you like", "اللي تشوفه", "illi tshuufu", "متل ما بدك", "mitl ma baddak", ""],
    ["lc-feel-like", "I feel like…", "نفسي في…", "nifsi fi…", "خاطري ب…", "khaaTri b-…", ""],
    ["lc-what-say", "What do you say? / How about…?", "إيه رأيك؟", "eh ra2yak?", "شو بتقول؟", "shu bt2uul?", ""],
    ["lc-why-not", "Why not?", "ليه لأ؟", "leeh la2?", "ليش لأ؟", "leesh la2?", ""],
    ["lc-go-out", "Let's go out", "يلا نخرج", "yalla nukhrug", "يلا نطلع", "yalla niTla3", ""],
    ["lc-bored", "I'm bored (of it)", "زهقت", "zihi2t", "زهقت", "zhe2t", ""],
    ["lc-next-to", "Next to", "جنب", "gamb", "حد", "7add", ""],
    ["lc-thats-it", "Done, that's it", "خلاص كده", "khalaaS kida", "خلص هيك", "khalaS heek", ""]
  ],
  g: [
    ["Levantine shi", "shi does three jobs: something (shi 7ilu), any (ayya shi), and about (shi 3ashra = about ten). Egyptian splits these into 7aaga and 7awaali.",
      [["About a quarter of an hour", "حوالي ربع ساعة — 7awaali rub3 saa3a", "شي ربع ساعة — shi rub3 saa3a"]]],
    ["I feel like…", "Egyptian nifsi fi + noun / nifsi + verb. Levantine khaaTri b- + noun / khaaTri + verb.",
      [["I feel like going out", "نفسي أخرج — nifsi akhrug", "خاطري اطلع — khaaTri iTla3"]]],
    ["Making plans", "Suggest with eh ra2yak…? / shu bt2uul…?, accept with leeh la2! / leesh la2!, close with khalaaS kida / khalaS heek.",
      [["How about the beach? Why not!", "إيه رأيك نروح البحر؟ ليه لأ! — eh ra2yak nruu7 il-ba7r? leeh la2!", "شو بتقول نروح عالبحر؟ ليش لأ! — shu bt2uul nruu7 3al-ba7r? leesh la2!"]]]
  ],
  b: [
    ["Something like that.", ["7aaga zayy kida", "حاجه زي كده"], ["shi heek", "شي هيك"], ["lc-like-that"]],
    ["About ten minutes.", ["7awaali 3ashar da2aayi2", "حوالي عشر دقايق"], ["shi 3ashr d2ee2", "شي عشر دقايق"], ["lc-about"]],
    ["I feel like shawarma.", ["nifsi fi shawerma", "نفسي في شاورما"], ["khaaTri b-shawarma", "خاطري بشاورما"], ["lc-feel-like"]],
    ["What do you say? Why not!", ["eh ra2yak? leeh la2", "ايه رايك ليه لا"], ["shu bt2uul? leesh la2", "شو بتقول ليش لا"], ["lc-what-say", "lc-why-not"]],
    ["I'm bored of the house.", ["zihi2t mil-beet", "زهقت من البيت"], ["zhe2t mn il-beit", "زهقت من البيت"], ["lc-bored"]],
    ["Let's go out tonight.", ["yalla nukhrug innaharda bil-leel", "يلا نخرج النهارده بالليل"], ["yalla niTla3 il-leile", "يلا نطلع الليله"], ["lc-go-out"]]
  ],
  scen: "Twenty minutes, Levantine only. Your AI partner is a Beirut friend who's bored at home. Plan an evening out together: where, what you feel like eating, how long it takes, who else to invite. Then chat about your week. Ask at least ten follow-up questions and never switch to English.",
  sp: {
    eg: [
      ["زهقان؟ تحب نعمل إيه النهارده؟", "zah2aan? ti7ibb ni3mil eh innaharda?", "Bored? What do you want to do today?", ["nukhrug", "نخرج", "nifsi", "نفسي"], "nifsi nukhrug nit3ashsha barra."],
      ["نفسك في إيه دلوقتي؟", "nifsak fi eh dilwa2ti?", "What do you feel like right now?", ["nifsi fi", "نفسي في"], "nifsi fi koshari w kubbaayit shaay."],
      ["هتتأخر قد إيه؟", "hatit2akhkhar 2add eh?", "How late will you be?", ["7awaali", "حوالي", "rub3", "ربع"], "7awaali rub3 saa3a, mish aktar."],
      ["إيه رأيك نسافر الساحل الشهر الجاي؟", "eh ra2yak nisaafir is-saa7il ish-shahr ig-gaay?", "How about going to the North Coast next month?", ["leeh la2", "ليه لا", "maashi", "ماشي"], "leeh la2! fikra 7ilwa."],
      ["احكيلي حاجة حلوة حصلتلك الأسبوع ده.", "i7kiili 7aaga 7ilwa 7aSalitlak il-usbuu3 da.", "Tell me something nice that happened to you this week.", ["7aSalitli", "حصلتلي", "7aSal", "حصل"], "7aSalitli 7aaga 7ilwa: Saa7bi il-2adiim kallimni ba3d sana."]
    ],
    lv: [
      ["زهقان؟ شو بدك نعمل اليوم؟", "zah2aan? shu baddak na3mel il-yoom?", "Bored? What do you want to do today?", ["niTla3", "نطلع", "khaaTri", "خاطري"], "khaaTri niTla3 nit3ashsha barra."],
      ["خاطرك بشي هلق؟", "khaaTrak b-shi halla2?", "Do you feel like anything right now?", ["khaaTri", "خاطري"], "khaaTri b-man2uushe w kibbeyet shaay."],
      ["قديش رح تتأخر؟", "2addeesh ra7 tit2akhkhar?", "How late will you be?", ["shi", "شي", "rub3", "ربع"], "shi rub3 saa3a, mish aktar."],
      ["شو بتقول نسافر عالجبل الشهر الجاي؟", "shu bt2uul nsaafer 3aj-jabal ish-shahr ij-jeye?", "How about going to the mountains next month?", ["leesh la2", "ليش لا", "maashi", "ماشي"], "leesh la2! fikra ktiir 7ilwe."],
      ["احكيلي شي حلو صار معك هالجمعة.", "i7kiili shi 7ilu Saar ma3ak hal-jim3a.", "Tell me something nice that happened to you this week.", ["Saar", "صار"], "Saar ma3i shi 7ilu: rfii2i il-2adiim 7akaani ba3ed sene."]
    ]
  },
  li: {
    eg: ["Bored at home", [
      ["Mai", "أنا زهقت من البيت. إيه رأيك نخرج؟", "ana zihi2t mil-beet. eh ra2yak nukhrug?", "I'm bored of the house. How about going out?"],
      ["Sam", "ليه لأ؟ نفسك في إيه؟", "leeh la2? nifsik fi eh?", "Why not? What do you feel like?"],
      ["Mai", "نفسي في حاجة حلوة... كنافة أو حاجة زي كده.", "nifsi fi 7aaga 7ilwa... kunaafa aw 7aaga zayy kida.", "I feel like something sweet... kunafa or something like that."],
      ["Sam", "فيه محل تحفة جنب الكورنيش. حوالي ربع ساعة من هنا.", "fiih ma7all tu7fa gamb il-korniish. 7awaali rub3 saa3a min hina.", "There's a great place by the Corniche. About fifteen minutes from here."],
      ["Mai", "بالظبط اللي محتاجاه! يلا بينا.", "biZ-Zabt illi me7tagaah! yalla biina.", "Exactly what I need! Let's go."],
      ["Sam", "خلاص كده. هجيب العربية.", "khalaaS kida. hagiib il-3arabiyya.", "Done. I'll get the car."]
    ], [["Why does Mai want to go out?", ["She's bored of the house", "It's her birthday", "She needs dinner", "She wants to shop"]], ["What does she feel like?", ["Something sweet like kunafa", "Pizza", "Coffee", "Fish"]], ["How far is the place?", ["About fifteen minutes", "An hour", "Five minutes", "Next door"]]]],
    lv: ["Bored at home", [
      ["Mai", "أنا زهقت من البيت. شو بتقول نطلع؟", "ana zhe2t mn il-beit. shu bt2uul niTla3?", "I'm bored of the house. How about going out?"],
      ["Sam", "ليش لأ؟ خاطرك بشي؟", "leesh la2? khaaTrik b-shi?", "Why not? Do you feel like anything?"],
      ["Mai", "خاطري بشي حلو... كنافة أو شي هيك.", "khaaTri b-shi 7ilu... knaafe aw shi heek.", "I feel like something sweet... kunafa or something like that."],
      ["Sam", "في محل بيجنن حد الكورنيش. شي ربع ساعة من هون.", "fi ma7all bijannen 7add il-korniish. shi rub3 saa3a min hon.", "There's an amazing place by the Corniche. About fifteen minutes from here."],
      ["Mai", "بالزبط اللي بدي ياه! يلا.", "biz-zabT yalli baddi yaah! yalla.", "Exactly what I want! Let's go."],
      ["Sam", "خلص هيك. رح جيب السيارة.", "khalaS heek. ra7 jiib is-sayyaara.", "Done. I'll get the car."]
    ], [["\"khaaTri b-shi 7ilu\" means…", ["I feel like something sweet", "I remember something nice", "I have something nice", "I made something sweet"]], ["\"shi rub3 saa3a\" means…", ["About a quarter of an hour", "Exactly an hour", "A quarter past", "Something at one"]], ["\"7add il-korniish\" means…", ["Next to the Corniche", "Far from the Corniche", "On the Corniche bridge", "Until the Corniche"]]]]
  },
  pairs: [["I feel like…", "nifsi fi…", "khaaTri b-…"], ["about (ten)", "7awaali", "shi"], ["something like that", "7aaga zayy kida", "shi heek"], ["exactly", "biZ-Zabt", "biz-zabT"], ["next to", "gamb", "7add"], ["Let's go out", "yalla nukhrug", "yalla niTla3"], ["How about…?", "eh ra2yak…?", "shu bt2uul…?"], ["Done, that's it", "khalaaS kida", "khalaS heek"]],
  sounds: ["Levantine shi does three jobs: something, any, about (shi 3ashra = about ten).", "\"Next to\": Egyptian gamb, Levantine 7add.", "Egyptian nukhrug (go out) vs Levantine niTla3."],
  sort: [["نفسي في", "nifsi fi", "eg"], ["خاطري ب", "khaaTri b-", "lv"], ["حوالي عشرة", "7awaali 3ashara", "eg"], ["شي عشرة", "shi 3ashra", "lv"], ["حاجة زي كده", "7aaga zayy kida", "eg"], ["شي هيك", "shi heek", "lv"], ["جنب", "gamb", "eg"], ["حد", "7add", "lv"], ["نخرج", "nukhrug", "eg"], ["نطلع", "niTla3", "lv"]],
  sw: [["eg", "نفسي في كشري", "nifsi fi koshari", "I feel like koshari", ["khaaTri b-koshari", "خاطري بكشري"]], ["lv", "شي هيك", "shi heek", "Something like that", ["7aaga zayy kida", "حاجه زي كده"]], ["eg", "حوالي ربع ساعة", "7awaali rub3 saa3a", "About a quarter of an hour", ["shi rub3 saa3a", "شي ربع ساعه"]], ["lv", "شو بتقول نطلع؟", "shu bt2uul niTla3?", "How about going out?", ["eh ra2yak nukhrug", "ايه رايك نخرج"]], ["eg", "جنب البيت", "gamb il-beet", "Next to the house", ["7add il-beit", "حد البيت"]], ["lv", "خلص هيك", "khalaS heek", "Done, that's it", ["khalaaS kida", "خلاص كده"]]],
  extra: ["Have a full 20-minute Levantine-only chat with your AI partner and record it.", "Plan a real weekend out loud in Levantine: where, when, with whom, what you'll eat.", "Use shi in ten different sentences: something, any, about."]
});

arDef(83, {
  title: "Three-way chat: one Egyptian and one Levantine friend",
  goal: "Talk to an Egyptian and a Levantine friend at once: answer each in their dialect and relay what the other said.",
  targets: ["Switch dialect depending on who you're facing", "Report speech: he says that… in both dialects", "Explain a word one friend doesn't know", "Say you didn't understand and ask again"],
  v: [
    ["tw-he-says", "He says that…", "بيقول إن…", "biy2uul inn…", "عم يقول إنو…", "3am y2uul inno…", ""],
    ["tw-she-says", "She says that…", "بتقول إن…", "bit2uul inn…", "عم تقول إنو…", "3am t2uul inno…", ""],
    ["tw-what-said", "What did he say?", "قال إيه؟", "2aal eh?", "شو قال؟", "shu 2aal?", ""],
    ["tw-he-means", "He means…", "قصده…", "2aSdu…", "قصده…", "2aSdo…", ""],
    ["tw-we-say", "We say…", "إحنا بنقول…", "i7na bin2uul…", "نحنا منقول…", "ni7na mn2uul…", ""],
    ["tw-you-pl-say", "You (all) say…", "إنتو بتقولوا…", "intu bit2uulu…", "إنتو بتقولوا…", "intu bt2uulu…", ""],
    ["tw-same", "The same thing", "نفس الحاجة", "nafs il-7aaga", "نفس الشي", "nafs ish-shi", ""],
    ["tw-didnt-get", "I didn't understand", "مفهمتش", "mafhimtish", "ما فهمت", "ma fhemt", ""],
    ["tw-again", "Again", "تاني", "taani", "مرة تانية", "marra tenye", ""],
    ["tw-both", "Both of you", "إنتو الاتنين", "intu il-itneen", "إنتو التنين", "intu it-tneen", ""],
    ["tw-tell-him", "Tell him", "قوله", "2ullu", "قلو", "2illo", ""],
    ["tw-word", "Word", "كلمة", "kilma", "كلمة", "kilme", ""],
    ["tw-difference", "The difference", "الفرق", "il-far2", "الفرق", "il-far2", ""],
    ["tw-dialects", "Dialects", "اللهجات", "il-lahgaat", "اللهجات", "il-lahjaat", ""]
  ],
  g: [
    ["Reporting speech", "Egyptian biy2uul inn… / 2aal inn… Levantine 3am y2uul inno… / 2aal inno… The reported part keeps the speaker's meaning, in your current dialect.",
      [["He says he's tired", "بيقول إنه تعبان — biy2uul innu ta3baan", "عم يقول إنو تعبان — 3am y2uul inno ta3baan"]]],
    ["Face the person, pick the dialect", "Answer the Egyptian friend in Egyptian and the Levantine friend in Levantine. When you turn, switch fully: your first word (feen / ween, eh / shu) locks it in.",
      [["Did you understand?", "إنت فهمت؟ — inta fihimt?", "إنت فهمت؟ — inte fhemt?"]]],
    ["Explaining a word", "To explain: X ya3ni Y (X means Y), or i7na bin2uul X w humma biy2uulu Y / ni7na mn2uul X w hinne bi2uulu Y.",
      [["He means the same thing", "قصده نفس الحاجة — 2aSdu nafs il-7aaga", "قصده نفس الشي — 2aSdo nafs ish-shi"]]]
  ],
  b: [
    ["What did he say?", ["2aal eh", "قال ايه"], ["shu 2aal", "شو قال"], ["tw-what-said"]],
    ["He says he's tired.", ["biy2uul innu ta3baan", "بيقول انه تعبان"], ["3am y2uul inno ta3baan", "عم يقول انو تعبان"], ["tw-he-says"]],
    ["We say the same thing.", ["bin2uul nafs il-7aaga", "بنقول نفس الحاجه", "i7na bin2uul nafs il-7aaga"], ["mn2uul nafs ish-shi", "منقول نفس الشي", "ni7na mn2uul nafs ish-shi"], ["tw-we-say", "tw-same"]],
    ["I didn't understand, say it again.", ["mafhimtish, 2uul taani", "مفهمتش قول تاني"], ["ma fhemt, 2uul marra tenye", "ما فهمت قول مره تانيه"], ["tw-didnt-get", "tw-again"]],
    ["He means the same thing.", ["2aSdu nafs il-7aaga", "قصده نفس الحاجه"], ["2aSdo nafs ish-shi", "قصده نفس الشي"], ["tw-he-means", "tw-same"]],
    ["You're both right.", ["intu il-itneen 3andoku 7a2", "انتو الاتنين عندكو حق"], ["intu it-tneen ma3kon 7a22", "انتو التنين معكن حق"], ["tw-both"]]
  ],
  scen: "Your AI partner plays two friends at once: Ahmed from Cairo and Rami from Beirut. Answer each one in his own dialect, pass on what one said to the other, and explain any word one of them doesn't get. Your partner will label each line [Ahmed] or [Rami].",
  sp: {
    eg: [
      ["هو قال إيه؟ مفهمتش!", "huwwa 2aal eh? mafhimtish!", "What did he say? I didn't get it!", ["biy2uul", "بيقول", "2aal", "قال"], "biy2uul innu 3aayiz yitghadda dilwa2ti."],
      ["إنتو بتتكلموا عن إيه؟", "intu bititkallimu 3an eh?", "What are you two talking about?", ["bnitkallim", "بنتكلم", "3an", "عن"], "bnitkallim 3an il-far2 been il-lahgaat."],
      ["إنت فهمت كلامه كله؟", "inta fihimt kalaamu kullu?", "Did you understand everything he said?", ["fihimt", "فهمت", "mafhimtish", "مفهمتش"], "fihimt aghlabu, bass fiih kilma mafhimtihaash."],
      ["إنتو الاتنين بتختلفوا في الأكل؟", "intu il-itneen bitikhtilfu fil-akl?", "Do you two disagree about food?", ["nafs il-7aaga", "نفس الحاجه", "mukhtalif", "مختلف"], "la2, bin7ibb nafs il-7aaga, bass bin2uulha mukhtalif."],
      ["مين أسهل، المصري ولا الشامي؟", "miin ashal, il-maSri walla ish-shaami?", "Which is easier, Egyptian or Levantine?", ["ashal", "اسهل", "3ala 7asab", "على حسب"], "3ala 7asab, bass il-maSri ashal fil-aflaam."]
    ],
    lv: [
      ["شو قال؟ ما فهمت!", "shu 2aal? ma fhemt!", "What did he say? I didn't get it!", ["3am y2uul", "عم يقول", "2aal", "قال"], "3am y2uul inno baddo yitghadda halla2."],
      ["عن شو عم تحكوا؟", "3an shu 3am t7ku?", "What are you two talking about?", ["3am ni7ki", "عم نحكي", "3an", "عن"], "3am ni7ki 3an il-far2 bein il-lahjaat."],
      ["فهمت كل حكيه؟", "fhemt kill 7akyo?", "Did you understand everything he said?", ["fhemt", "فهمت", "ma fhemt", "ما فهمت"], "fhemt aktaro, bass fi kilme ma fhemta."],
      ["إنتو التنين مختلفين بالأكل؟", "intu it-tneen mkhtelfiin bil-akel?", "Do you two disagree about food?", ["nafs ish-shi", "نفس الشي", "mukhtalif", "مختلف"], "la2, mn7ibb nafs ish-shi, bass mn2uulo b-shakel mukhtalif."],
      ["مين أسهل، الشامي ولا المصري؟", "miin ashal, ish-shaami walla il-maSri?", "Which is easier, Levantine or Egyptian?", ["ashal", "اسهل", "7asab", "حسب"], "7asab, bass ish-shaami ashal bil-musalsalaat."]
    ]
  },
  li: {
    eg: ["Passing it on (to Ahmed)", [
      ["Ahmed", "رامي كان بيقول إيه من شوية؟", "Raami kaan biy2uul eh min shwayya?", "What was Rami saying a moment ago?"],
      ["Sam", "كان بيقول إنه عايز يعزمنا على العشا بكره.", "kaan biy2uul innu 3aayiz yi3zimna 3ala il-3asha bukra.", "He was saying he wants to invite us to dinner tomorrow."],
      ["Ahmed", "بجد؟ ده جدع أوي! فين؟", "bi-gadd? da gada3 awi! feen?", "Really? He's such a good guy! Where?"],
      ["Sam", "في مطعم لبناني جنب بيته. قال إن التبولة هناك تحفة.", "fi maT3am libnaani gamb beetu. 2aal inn it-tabbuula hinaak tu7fa.", "At a Lebanese restaurant near his place. He said the tabbouleh there is amazing."],
      ["Ahmed", "طب قوله إحنا جايين. وأنا هجيب الحلويات.", "Tab 2ullu i7na gayyiin. w ana hagiib il-7alawiyyaat.", "Well, tell him we're coming. And I'll bring dessert."],
      ["Sam", "حاضر، هقوله دلوقتي.", "7aaDir, ha2ullu dilwa2ti.", "Sure, I'll tell him now."]
    ], [["What did Rami want?", ["To invite them to dinner", "To borrow money", "To go to the cinema", "To move house"]], ["Where's the dinner?", ["A Lebanese restaurant near his place", "At Ahmed's house", "In a hotel", "At the beach"]], ["What will Ahmed bring?", ["Dessert", "Drinks", "Bread", "Nothing"]]]],
    lv: ["Passing it on (to Rami)", [
      ["Rami", "شو كان عم يقول أحمد من شوي؟", "shu kaan 3am y2uul A7mad min shway?", "What was Ahmed saying a moment ago?"],
      ["Sam", "كان عم يقول إنو بدو يجي معنا عالبحر السبت.", "kaan 3am y2uul inno baddo yiji ma3na 3al-ba7r is-sabt.", "He was saying he wants to come with us to the beach on Saturday."],
      ["Rami", "عنجد؟ منيح! بس عندو سيارة؟", "3anjadd? mnii7! bass 3indo sayyaara?", "Really? Great! But does he have a car?"],
      ["Sam", "إي، وقال إنو فينا نروح كلنا بسيارته.", "ee, w 2aal inno fiina nruu7 killna b-sayyaarto.", "Yes, and he said we can all go in his car."],
      ["Rami", "تمام. قلو إنو أنا بجيب الأكل.", "tamaam. 2illo inno ana bjiib il-akel.", "Perfect. Tell him I'll bring the food."],
      ["Sam", "ماشي، هلق بقلو.", "maashi, halla2 b2illo.", "OK, I'll tell him now."]
    ], [["\"kaan 3am y2uul inno…\" means…", ["He was saying that…", "He will say that…", "He didn't say…", "He asked if…"]], ["\"fiina nruu7 killna\" means…", ["We can all go", "We must all go", "We all went", "We can't go"]], ["\"2illo\" means…", ["Tell him", "Tell me", "Ask him", "Call him"]]]]
  },
  pairs: [["He says that…", "biy2uul inn…", "3am y2uul inno…"], ["What did he say?", "2aal eh?", "shu 2aal?"], ["I didn't understand", "mafhimtish", "ma fhemt"], ["Tell him", "2ullu", "2illo"], ["the same thing", "nafs il-7aaga", "nafs ish-shi"], ["again", "taani", "marra tenye"], ["both of you", "intu il-itneen", "intu it-tneen"], ["We can (all go)", "ni2dar", "fiina"]],
  sounds: ["Reported speech: Egyptian inn / innu, Levantine inno.", "\"Tell him\": Egyptian 2ullu, Levantine 2illo.", "\"The two\": Egyptian il-itneen, Levantine it-tneen."],
  sort: [["بيقول إن", "biy2uul inn", "eg"], ["عم يقول إنو", "3am y2uul inno", "lv"], ["قال إيه؟", "2aal eh?", "eg"], ["شو قال؟", "shu 2aal?", "lv"], ["مفهمتش", "mafhimtish", "eg"], ["ما فهمت", "ma fhemt", "lv"], ["نفس الحاجة", "nafs il-7aaga", "eg"], ["نفس الشي", "nafs ish-shi", "lv"], ["الاتنين", "il-itneen", "eg"], ["التنين", "it-tneen", "lv"]],
  sw: [["eg", "قال إيه؟", "2aal eh?", "What did he say?", ["shu 2aal", "شو قال"]], ["lv", "عم يقول إنو تعبان", "3am y2uul inno ta3baan", "He says he's tired", ["biy2uul innu ta3baan", "بيقول انه تعبان"]], ["eg", "مفهمتش، قول تاني", "mafhimtish, 2uul taani", "I didn't get it, say it again", ["ma fhemt, 2uul marra tenye", "ما فهمت قول مره تانيه"]], ["lv", "قصده نفس الشي", "2aSdo nafs ish-shi", "He means the same thing", ["2aSdu nafs il-7aaga", "قصده نفس الحاجه"]], ["eg", "قوله إحنا جايين", "2ullu i7na gayyiin", "Tell him we're coming", ["2illo ni7na jaayiin", "قلو نحنا جايين"]], ["lv", "إنتو التنين معكن حق", "intu it-tneen ma3kon 7a22", "You're both right", ["intu il-itneen 3andoku 7a2", "انتو الاتنين عندكو حق"]]],
  extra: ["Ask your AI partner to play Ahmed and Rami for 15 minutes; never answer one in the other's dialect.", "Relay five things between them: biy2uul inn… / 3am y2uul inno…", "Explain three words each friend wouldn't know (feen/ween, fara7/3irs, Ta3meyya/falaafel)."]
});

arDef(85, {
  title: "Final review: vocabulary gaps",
  goal: "Fill the everyday gaps: still, enough, so that, and the household verbs that differ between dialects.",
  targets: ["Say still / not yet (lissa / ba3ed)", "Use so that (3ashaan / mishaan)", "Master the household verbs: close, turn on, wake up", "Talk about mood and pace: slowly, quickly, not in the mood"],
  v: [
    ["gap-still", "Still / not yet", "لسه", "lissa", "بعد", "ba3ed", "Levantine takes endings: ba3dni (I'm still), ba3dak (you're still)."],
    ["gap-enough", "Enough", "كفاية", "kifaaya", "بيكفي", "bikaffi", ""],
    ["gap-anyway", "In general / anyway", "على العموم", "3ala il-3umuum", "عالعموم", "3al-3umuum", ""],
    ["gap-on-purpose", "On purpose", "متعمد", "mit3ammid", "متعمد", "mit3ammed", ""],
    ["gap-whole", "The whole thing / all of it", "كله", "kullu", "كله", "kello", ""],
    ["gap-so-that", "So that / because of", "عشان", "3ashaan", "مشان", "mishaan", "Levant also says la-."],
    ["gap-slowly", "Slowly / gently", "بالراحة", "bir-raa7a", "عمهل", "3a-mahl", ""],
    ["gap-quickly", "Quickly", "بسرعة", "bi-sur3a", "بسرعة", "b-sir3a", ""],
    ["gap-lately", "Lately", "اليومين دول", "il-yomeen dool", "هاليومين", "hal-yoomein", ""],
    ["gap-mood", "Mood", "مزاج", "mazaag", "مزاج", "mazaaj", "Not in the mood: ma-liish mazaag / ma-li mazaaj."],
    ["gap-stuff", "Stuff / things", "حاجات", "7agaat", "أغراض", "aghraaD", ""],
    ["gap-woke-up", "I woke up", "صحيت", "S7iit", "فقت", "fi2t", ""],
    ["gap-close", "Close (it)", "اقفل", "i2fil", "سكر", "sakker", ""],
    ["gap-turn-on", "Turn on (the light)", "ولع", "walla3", "ضوي", "Dawwi", ""]
  ],
  g: [
    ["Still / not yet", "Egyptian lissa + negative = not yet (lissa magaash). Levantine ba3ed with an ending (ba3do ma ija), though lissa is also heard.",
      [["He hasn't come yet", "لسه مجاش — lissa magaash", "بعده ما إجا — ba3do ma ija"]]],
    ["So that", "Egyptian 3ashaan + verb. Levantine mishaan or la- + verb. The verb after it has no b-.",
      [["I'm studying so I can speak", "بذاكر عشان أقدر أتكلم — bazaakir 3ashaan a2dar atkallim", "عم إدرس مشان إقدر إحكي — 3am idros mishaan i2dar i7ki"]]],
    ["Household verbs", "Three everyday pairs that give you away: close i2fil / sakker, turn on walla3 / Dawwi, wake up S7iit / fi2t.",
      [["Close the window and turn on the light", "اقفل الشباك وولع النور — i2fil ish-shibbaak w walla3 in-nuur", "سكر الشباك وضوي الضو — sakker ish-shibbaak w Dawwi iD-Daw"]]]
  ],
  b: [
    ["He hasn't come yet.", ["lissa magaash", "لسه مجاش"], ["ba3do ma ija", "بعده ما اجا", "lissa ma ija"], ["gap-still"]],
    ["That's enough!", ["kifaaya", "كفايه"], ["bikaffi", "بيكفي", "khalaS bikaffi"], ["gap-enough"]],
    ["Close the door.", ["i2fil il-baab", "اقفل الباب"], ["sakker il-baab", "سكر الباب"], ["gap-close"]],
    ["Turn on the light.", ["walla3 in-nuur", "ولع النور"], ["Dawwi iD-Daw", "ضوي الضو"], ["gap-turn-on"]],
    ["Slowly, please.", ["bir-raa7a, law sama7t", "بالراحه لو سمحت"], ["3a-mahl, iza bitriid", "عمهل اذا بتريد", "3a-mahlak, iza bitriid"], ["gap-slowly"]],
    ["I'm not in the mood.", ["ma-liish mazaag", "ماليش مزاج"], ["ma-li mazaaj", "ما الي مزاج"], ["gap-mood"]]
  ],
  scen: "Your AI partner walks you through an ordinary day at home: waking up, chores, plans, moods. They'll deliberately use the words you've missed most. Ask about every word you don't know, in Arabic.",
  sp: {
    eg: [
      ["صحيت إمتى النهارده؟", "S7iit imta innaharda?", "When did you wake up today?", ["S7iit", "صحيت"], "S7iit is-saa3a sab3a."],
      ["لسه بتذاكر؟", "lissa bitzaakir?", "Are you still studying?", ["lissa", "لسه", "khallaSt", "خلصت"], "aywa, lissa bazaakir, khallaSt nuSS bass."],
      ["إيه مزاجك النهارده؟", "eh mazaagak innaharda?", "What's your mood today?", ["mazaag", "مزاج", "raaye2", "رايق", "ta3baan", "تعبان"], "mazaagi 7ilw, ana raaye2 awi."],
      ["الجو برد، أعمل إيه؟", "ig-gaww bard, a3mil eh?", "It's cold, what should I do?", ["i2fil", "اقفل", "shibbaak", "الشباك"], "i2fil ish-shibbaak w ilbis 7aaga ti2iila."],
      ["ليه بتتعلم عربي؟", "leeh bitit3allim 3arabi?", "Why are you learning Arabic?", ["3ashaan", "عشان"], "3ashaan a2dar atkallim ma3a Su7aabi w 3eelti."]
    ],
    lv: [
      ["إيمتى فقت اليوم؟", "aymta fi2t il-yoom?", "When did you wake up today?", ["fi2t", "فقت"], "fi2t is-saa3a sab3a."],
      ["بعدك عم تدرس؟", "ba3dak 3am tidros?", "Are you still studying?", ["ba3dni", "بعدني", "khallaSt", "خلصت"], "ee, ba3dni 3am idros, khallaSt nuSS bass."],
      ["كيف مزاجك اليوم؟", "kiif mazaajak il-yoom?", "What's your mood today?", ["mazaaj", "مزاج", "raaye2", "رايق", "ta3baan", "تعبان"], "mazaaji 7ilu, ana ktiir raaye2."],
      ["الدنيا برد، شو بعمل؟", "id-dinye bard, shu ba3mel?", "It's cold, what should I do?", ["sakker", "سكر", "shibbaak", "الشباك"], "sakker ish-shibbaak w ilbas shi t2iil."],
      ["ليش عم تتعلم عربي؟", "leesh 3am tit3allam 3arabi?", "Why are you learning Arabic?", ["mishaan", "مشان"], "mishaan i2dar i7ki ma3 rfee2i w 3ayilti."]
    ]
  },
  li: {
    eg: ["Mum's morning orders", [
      ["Mama", "يا سام، إنت لسه نايم؟ الساعة تسعة!", "ya Sam, inta lissa naayim? is-saa3a tis3a!", "Sam, are you still asleep? It's nine o'clock!"],
      ["Sam", "صحيت يا ماما، بس ماليش مزاج أقوم.", "S7iit ya maama, bass ma-liish mazaag a2uum.", "I'm awake, Mum, but I'm not in the mood to get up."],
      ["Mama", "طب قوم بسرعة وولع النور، الأوضة ضلمة.", "Tab 2uum bi-sur3a w walla3 in-nuur, il-ooDa Dalma.", "Well, get up quickly and turn on the light, the room's dark."],
      ["Sam", "حاضر. بالراحة عليا شوية!", "7aaDir. bir-raa7a 3alayya shwayya!", "OK. Go easy on me a bit!"],
      ["Mama", "واقفل الشباك عشان البرد.", "w i2fil ish-shibbaak 3ashaan il-bard.", "And close the window because of the cold."],
      ["Sam", "كفاية أوامر يا ماما!", "kifaaya awaamir ya maama!", "Enough orders, Mum!"]
    ], [["What time is it?", ["Nine o'clock", "Seven o'clock", "Noon", "Midnight"]], ["What does Mum ask him to turn on?", ["The light", "The TV", "The heater", "The kettle"]], ["Why close the window?", ["Because of the cold", "Because of the noise", "Because of the dust", "Because of the rain"]]]],
    lv: ["Mum's morning orders", [
      ["Mama", "يا سام، بعدك نايم؟ الساعة تسعة!", "ya Sam, ba3dak naayem? is-saa3a tis3a!", "Sam, are you still asleep? It's nine o'clock!"],
      ["Sam", "فقت يا ماما، بس ما إلي جلد قوم.", "fi2t ya maama, bass ma-li jalad 2uum.", "I'm awake, Mum, but I can't face getting up."],
      ["Mama", "طيب قوم بسرعة وضوي الضو، الأوضة عتمة.", "Tayyeb 2uum b-sir3a w Dawwi iD-Daw, il-ooDa 3atme.", "Well, get up quickly and turn on the light, the room's dark."],
      ["Sam", "حاضر. عمهلك علي شوي!", "7aaDer. 3a-mahlik 3layyi shway!", "OK. Go easy on me a bit!"],
      ["Mama", "وسكر الشباك مشان البرد.", "w sakker ish-shibbaak mishaan il-bard.", "And close the window because of the cold."],
      ["Sam", "بيكفي أوامر يا ماما!", "bikaffi awaamer ya maama!", "Enough orders, Mum!"]
    ], [["\"Dawwi iD-Daw\" means…", ["Turn on the light", "Turn off the light", "Open the door", "Close the curtains"]], ["\"sakker ish-shibbaak\" means…", ["Close the window", "Open the window", "Clean the window", "Look out of the window"]], ["\"bikaffi\" means…", ["Enough", "Again", "Please", "Quickly"]]]]
  },
  pairs: [["still / not yet", "lissa", "ba3ed"], ["enough", "kifaaya", "bikaffi"], ["close", "i2fil", "sakker"], ["turn on (the light)", "walla3", "Dawwi"], ["slowly", "bir-raa7a", "3a-mahl"], ["so that", "3ashaan", "mishaan"], ["I woke up", "S7iit", "fi2t"], ["stuff / things", "7agaat", "aghraaD"]],
  sounds: ["\"Still\": Egyptian lissa, Levantine ba3ed with endings (ba3dni, ba3dak).", "Egyptian i2fil vs Levantine sakker: both \"close\".", "\"So that\": Egyptian 3ashaan, Levantine mishaan (or la-)."],
  sort: [["لسه", "lissa", "eg"], ["بعدني", "ba3dni", "lv"], ["كفاية", "kifaaya", "eg"], ["بيكفي", "bikaffi", "lv"], ["اقفل", "i2fil", "eg"], ["سكر", "sakker", "lv"], ["ولع النور", "walla3 in-nuur", "eg"], ["ضوي الضو", "Dawwi iD-Daw", "lv"], ["بالراحة", "bir-raa7a", "eg"], ["عمهل", "3a-mahl", "lv"]],
  sw: [["eg", "لسه مجاش", "lissa magaash", "He hasn't come yet", ["ba3do ma ija", "بعده ما اجا"]], ["lv", "سكر الباب", "sakker il-baab", "Close the door", ["i2fil il-baab", "اقفل الباب"]], ["eg", "ولع النور", "walla3 in-nuur", "Turn on the light", ["Dawwi iD-Daw", "ضوي الضو"]], ["lv", "بيكفي", "bikaffi", "That's enough", ["kifaaya", "كفايه"]], ["eg", "صحيت بدري", "S7iit badri", "I woke up early", ["fi2t bakkiir", "فقت بكير"]], ["lv", "مشان هيك", "mishaan heek", "That's why", ["3ashaan kida", "عشان كده"]]],
  extra: ["Go through your word bank and mark every word you hesitate on. Say each one in a sentence.", "Describe your home and morning routine for three minutes per dialect.", "Ask your AI partner for ten everyday words you haven't learned yet."]
});

arDef(86, {
  title: "Final review: speaking speed",
  goal: "Speak faster by firing whole chunks, contracting naturally and linking words.",
  targets: ["Say quick-fire chunks without pausing", "Contract like a native (ma3rafsh, mat2la2sh)", "Link il- to sun letters (in-nuur, iT-Tarii2)", "Answer in under two seconds"],
  v: [
    ["spd-whats-up", "What's up?", "إيه الأخبار؟", "eh il-akhbaar?", "شو الأخبار؟", "shu il-akhbaar?", ""],
    ["spd-dunno", "Dunno", "معرفش", "ma3rafsh", "ما بعرف", "ma ba3ref", "Egyptian contracts mish 3aarif to ma3rafsh in fast speech."],
    ["spd-one-sec", "One second", "ثانية واحدة", "sanya wa7da", "لحظة", "la7Za", ""],
    ["spd-come-here", "Come here", "تعالى هنا", "ta3aala hina", "تعا لهون", "ta3a la-hon", ""],
    ["spd-whats-wrong", "What's wrong (with you)?", "مالك؟", "maalak?", "شو بك؟", "shu bak?", ""],
    ["spd-show-me", "Show me", "وريني", "warriini", "فرجيني", "farjiini", ""],
    ["spd-give-me", "Give me", "هات", "haat", "عطيني", "3Tiini", ""],
    ["spd-dont-worry", "Don't worry", "متقلقش", "mat2la2sh", "لا تعتل هم", "la ti3tal hamm", ""],
    ["spd-on-my-way", "On my way", "في السكة", "fis-sikka", "عالطريق", "3aT-Tarii2", ""],
    ["spd-a-moment-ago", "A moment ago", "من شوية", "min shwayya", "من شوي", "min shway", ""],
    ["spd-hold-on", "Hold on / wait", "استنى", "istanna", "نطر", "nTor", ""],
    ["spd-hurry", "Hurry up", "يلا بسرعة", "yalla bsur3a", "يلا بسرعة", "yalla b-sir3a", ""],
    ["spd-starting", "It's starting", "هيبدأ", "hayibda2", "رح يبلش", "ra7 yballesh", ""]
  ],
  g: [
    ["Contract it", "Fast Egyptian squeezes negatives into one word: ma3rafsh, ma-liish, mat2la2sh, mafiish. Levantine keeps ma separate but quick: ma b3ref, ma fi.",
      [["I don't know, don't worry", "معرفش، متقلقش — ma3rafsh, mat2la2sh", "ما بعرف، لا تعتل هم — ma ba3ref, la ti3tal hamm"]]],
    ["Link il- to sun letters", "Before t, d, s, sh, S, D, T, Z, r, z, n, l the l of il- becomes that letter: in-nuur, ish-shughl, iT-Tarii2. Say it as one word with a double consonant.",
      [["The light, the road", "النور، الطريق — in-nuur, iT-Tarii2", "الضو، الطريق — iD-Daw, iT-Tarii2"]]],
    ["Think in chunks", "Don't build sentences word by word. Store 3–4 word chunks (eh il-akhbaar?, ana fis-sikka, sanya wa7da) and fire them whole.",
      [["One second, I'm on my way", "ثانية واحدة، أنا في السكة — sanya wa7da, ana fis-sikka", "لحظة، أنا عالطريق — la7Za, ana 3aT-Tarii2"]]]
  ],
  b: [
    ["What's wrong with you?", ["maalak", "مالك"], ["shu bak", "شو بك"], ["spd-whats-wrong"]],
    ["One second!", ["sanya wa7da", "ثانيه واحده"], ["la7Za", "لحظه"], ["spd-one-sec"]],
    ["Come here!", ["ta3aala hina", "تعالى هنا"], ["ta3a la-hon", "تعا لهون"], ["spd-come-here"]],
    ["Show me.", ["warriini", "وريني"], ["farjiini", "فرجيني"], ["spd-show-me"]],
    ["Don't worry.", ["mat2la2sh", "متقلقش"], ["la ti3tal hamm", "لا تعتل هم"], ["spd-dont-worry"]],
    ["I'm on my way.", ["ana fis-sikka", "انا في السكه"], ["ana 3aT-Tarii2", "انا عالطريق"], ["spd-on-my-way"]]
  ],
  scen: "Speed drill. Your AI partner fires short everyday lines (where are you, what's wrong, show me, hurry up) and you must answer within two seconds, in the dialect of the question. Then repeat the round faster.",
  sp: {
    eg: [
      ["إيه الأخبار؟", "eh il-akhbaar?", "What's up?", ["tamaam", "تمام", "il-7amdu lillaah", "الحمد لله", "kwayyis", "كويس"], "kullu tamaam, il-7amdu lillaah."],
      ["مالك؟ شكلك متضايق.", "maalak? shaklak mitDaayi2.", "What's wrong? You look upset.", ["mafiish", "مفيش", "ta3baan", "تعبان"], "mafiish 7aaga, ana bass ta3baan."],
      ["إنت فين؟ اتأخرت!", "inta feen? it2akhkhart!", "Where are you? You're late!", ["fis-sikka", "في السكه", "gaay", "جاي"], "ana fis-sikka, gaay 7aalan."],
      ["فين الموبايل الجديد؟ وريني!", "feen il-mobaayil ig-gidiid? warriini!", "Where's the new phone? Show me!", ["ahu", "اهو", "sanya", "ثانيه"], "sanya wa7da... ahu!"],
      ["أنا قلقان من الامتحان.", "ana 2al2aan min il-imti7aan.", "I'm worried about the exam.", ["mat2la2sh", "متقلقش"], "mat2la2sh, inta zaakirt kwayyis."]
    ],
    lv: [
      ["شو الأخبار؟", "shu il-akhbaar?", "What's up?", ["tamaam", "تمام", "il-7amdilla", "الحمدلله", "mnii7", "منيح"], "kello tamaam, il-7amdilla."],
      ["شو بك؟ شكلك متضايق.", "shu bak? shaklak mitDaayi2.", "What's wrong? You look upset.", ["ma fi", "ما في", "ta3baan", "تعبان"], "ma fi shi, ana bass ta3baan."],
      ["وينك؟ تأخرت!", "weenak? t2akhkhart!", "Where are you? You're late!", ["3aT-Tarii2", "عالطريق", "jaaye", "جايي"], "ana 3aT-Tarii2, jaaye halla2."],
      ["وين التلفون الجديد؟ فرجيني!", "ween it-telefon ij-jdiid? farjiini!", "Where's the new phone? Show me!", ["la7Za", "لحظه", "hayyo", "هيو"], "la7Za... hayyo!"],
      ["أنا قلقان من الامتحان.", "ana 2al2aan min il-imti7aan.", "I'm worried about the exam.", ["la ti3tal hamm", "لا تعتل هم"], "la ti3tal hamm, inte darast mnii7."]
    ]
  },
  li: {
    eg: ["Running late (fast)", [
      ["Ziad", "ألو، إنت فين؟", "alo, inta feen?", "Hello, where are you?"],
      ["Sam", "في السكة، ثانية واحدة.", "fis-sikka, sanya wa7da.", "On my way, one second."],
      ["Ziad", "مالك؟ صوتك غريب.", "maalak? Sootak ghariib.", "What's up with you? Your voice sounds odd."],
      ["Sam", "مفيش، الزحمة بس. متقلقش.", "mafiish, iz-za7ma bass. mat2la2sh.", "Nothing, just the traffic. Don't worry."],
      ["Ziad", "طب يلا بسرعة، الفيلم هيبدأ.", "Tab yalla bsur3a, il-film hayibda2.", "OK hurry up, the film's about to start."],
      ["Sam", "خمس دقايق وأكون عندك.", "khamas da2aayi2 w akuun 3andak.", "Five minutes and I'll be there."]
    ], [["Where is Sam?", ["On his way", "At home", "At the cinema", "At work"]], ["Why does Sam sound odd?", ["The traffic", "He's ill", "He's sad", "He's running"]], ["What's about to start?", ["The film", "The match", "The class", "Dinner"]]]],
    lv: ["Running late (fast)", [
      ["Ziad", "ألو، وينك؟", "alo, weenak?", "Hello, where are you?"],
      ["Sam", "عالطريق، لحظة.", "3aT-Tarii2, la7Za.", "On my way, one second."],
      ["Ziad", "شو بك؟ صوتك غريب.", "shu bak? Sootak ghariib.", "What's up with you? Your voice sounds odd."],
      ["Sam", "ما في شي، العجقة بس. لا تعتل هم.", "ma fi shi, il-3aj2a bass. la ti3tal hamm.", "Nothing, just the traffic. Don't worry."],
      ["Ziad", "طيب يلا بسرعة، الفيلم رح يبلش.", "Tayyeb yalla b-sir3a, il-film ra7 yballesh.", "OK hurry up, the film's about to start."],
      ["Sam", "خمس دقايق وبكون عندك.", "khams d2ee2 w bkuun 3andak.", "Five minutes and I'll be there."]
    ], [["\"shu bak?\" means…", ["What's wrong with you?", "Where are you?", "What do you want?", "Who's with you?"]], ["\"la ti3tal hamm\" means…", ["Don't worry", "Don't be late", "Don't hang up", "Don't come"]], ["\"ra7 yballesh\" means…", ["It's about to start", "It's about to end", "It's cancelled", "It's sold out"]]]]
  },
  pairs: [["What's wrong?", "maalak?", "shu bak?"], ["One second", "sanya wa7da", "la7Za"], ["On my way", "fis-sikka", "3aT-Tarii2"], ["Show me", "warriini", "farjiini"], ["Give me", "haat", "3Tiini"], ["Don't worry", "mat2la2sh", "la ti3tal hamm"], ["Hold on", "istanna", "nTor"], ["It's starting", "hayibda2", "ra7 yballesh"]],
  sounds: ["Say contractions as one word: ma3rafsh, ma-liish, mat2la2sh.", "Sun letters merge with il-: in-nuur, ish-shughl, iT-Tarii2. Never \"il-nuur\".", "Levantine ballash / yballesh = start; Egyptian yibda2."],
  sort: [["مالك؟", "maalak?", "eg"], ["شو بك؟", "shu bak?", "lv"], ["في السكة", "fis-sikka", "eg"], ["عالطريق", "3aT-Tarii2", "lv"], ["وريني", "warriini", "eg"], ["فرجيني", "farjiini", "lv"], ["متقلقش", "mat2la2sh", "eg"], ["لا تعتل هم", "la ti3tal hamm", "lv"], ["معرفش", "ma3rafsh", "eg"], ["ما بعرف", "ma ba3ref", "lv"]],
  sw: [["eg", "مالك؟", "maalak?", "What's wrong?", ["shu bak", "شو بك"]], ["lv", "لحظة", "la7Za", "One second", ["sanya wa7da", "ثانيه واحده"]], ["eg", "أنا في السكة", "ana fis-sikka", "I'm on my way", ["ana 3aT-Tarii2", "انا عالطريق"]], ["lv", "فرجيني", "farjiini", "Show me", ["warriini", "وريني"]], ["eg", "متقلقش", "mat2la2sh", "Don't worry", ["la ti3tal hamm", "لا تعتل هم"]], ["lv", "تعا لهون", "ta3a la-hon", "Come here", ["ta3aala hina", "تعالى هنا"]]],
  extra: ["Read today's dialogue aloud three times, faster each time. Time yourself.", "Shadow a native clip at full speed for five minutes without pausing it.", "Say 20 chunks from your word bank as fast as you can, both dialects."]
});

arDef(87, {
  title: "Final review: listening at native speed",
  goal: "Follow fast native speech: catch the key facts, ask for repairs, and summarise.",
  targets: ["Pick out who, what, when and where from fast speech", "Ask for a repeat or a slower version politely", "Ask what a word means", "Summarise with min il-aakhir / b-ikhtiSaar"],
  v: [
    ["lis-pardon", "Pardon?", "نعم؟", "na3am?", "عفوا؟", "3afwan?", ""],
    ["lis-slower", "A bit slower", "بالراحة شوية", "bir-raa7a shwayya", "شوي شوي", "shway shway", ""],
    ["lis-repeat", "Can you repeat?", "ممكن تعيد؟", "mumkin ti3iid?", "فيك تعيد؟", "fiik t3iid?", ""],
    ["lis-what-mean", "What does … mean?", "يعني إيه…؟", "ya3ni eh…?", "شو يعني…؟", "shu ya3ni…?", ""],
    ["lis-got-it", "Got it", "فهمت", "fihimt", "فهمت", "fhemt", ""],
    ["lis-didnt-catch", "I didn't catch it", "ملحقتش", "mal7a2tish", "ما لحقت", "ma l7i2t", ""],
    ["lis-louder", "Speak up", "علي صوتك", "3alli Sootak", "علي صوتك", "3alli Sawtak", ""],
    ["lis-meaning", "What does it mean?", "معناها إيه؟", "ma3naaha eh?", "شو معناتا؟", "shu ma3naata?", ""],
    ["lis-write-it", "Write it for me", "اكتبهالي", "iktibhaali", "كتبلي ياها", "ktibli yaaha", ""],
    ["lis-gist", "The gist / bottom line", "الخلاصة", "il-khulaaSa", "الزبدة", "iz-zibde", "Lebanese slang, literally \"the cream\"."],
    ["lis-in-short", "In short", "من الآخر", "min il-aakhir", "باختصار", "b-ikhtiSaar", ""],
    ["lis-didnt-hear", "Sorry, I didn't hear", "آسف، مسمعتش", "aasif, masmi3tish", "عفوا، ما سمعت", "3afwan, ma sme3t", ""],
    ["lis-fast", "You're speaking fast", "بتتكلم بسرعة", "bititkallim bi-sur3a", "عم تحكي بسرعة", "3am ti7ki b-sir3a", ""],
    ["lis-accent", "Accent / dialect", "لهجة", "lahga", "لهجة", "lahje", ""]
  ],
  g: [
    ["Asking for repair", "Never fake it. Egyptian: mal7a2tish, mumkin ti3iid bir-raa7a? Levantine: ma l7i2t, fiik t3iid shway shway? Natives are happy to slow down.",
      [["I didn't catch it, can you repeat slowly?", "ملحقتش، ممكن تعيد بالراحة؟ — mal7a2tish, mumkin ti3iid bir-raa7a?", "ما لحقت، فيك تعيد شوي شوي؟ — ma l7i2t, fiik t3iid shway shway?"]]],
    ["Fast-speech squeezes", "Natives drop vowels and merge words. Egyptian 3ashaan → 3ashan, ana mish → ana msh. Levantine shu ismo → shismo, shu baddak → shbaddak.",
      [["What's his name? (fast)", "اسمه إيه؟ — ismu eh? → ismeh?", "شو اسمه؟ — shu ismo? → shismo?"]]],
    ["Catch the skeleton, then summarise", "Listen first for who, when and where. Then check by summarising: min il-aakhir… (Egypt) / b-ikhtiSaar… (Levant).",
      [["So, in short: seven, at the station", "يعني من الآخر: سبعة، عند المحطة — ya3ni min il-aakhir: sab3a, 3and il-ma7aTTa", "يعني باختصار: سبعة، حد المحطة — ya3ni b-ikhtiSaar: sab3a, 7add il-ma7aTTa"]]]
  ],
  b: [
    ["Can you repeat that?", ["mumkin ti3iid", "ممكن تعيد"], ["fiik t3iid", "فيك تعيد"], ["lis-repeat"]],
    ["A bit slower.", ["bir-raa7a shwayya", "بالراحه شويه"], ["shway shway", "شوي شوي"], ["lis-slower"]],
    ["I didn't catch it.", ["mal7a2tish", "ملحقتش"], ["ma l7i2t", "ما لحقت"], ["lis-didnt-catch"]],
    ["What does it mean?", ["ma3naaha eh", "معناها ايه"], ["shu ma3naata", "شو معناتا", "shu ma3naaha"], ["lis-meaning"]],
    ["You're speaking fast.", ["inta bititkallim bi-sur3a", "انت بتتكلم بسرعه"], ["inte 3am ti7ki b-sir3a", "انت عم تحكي بسرعه"], ["lis-fast"]],
    ["In short, what's the bottom line?", ["min il-aakhir, eh il-khulaaSa", "من الاخر ايه الخلاصه"], ["b-ikhtiSaar, shu iz-zibde", "باختصار شو الزبده"], ["lis-in-short", "lis-gist"]]
  ],
  scen: "Your AI partner talks at full native speed: plans, gossip, directions, a voice note. After each burst, summarise it in one line with min il-aakhir / b-ikhtiSaar. Ask for a repeat at most once per burst.",
  sp: {
    eg: [
      ["أنا كنت عايز أقولك إن المعاد بتاع بكره اتغير.", "ana kunt 3aayiz a2ullak inn il-mi3aad bitaa3 bukra itghayyar.", "(said fast) I wanted to tell you tomorrow's appointment has changed.", ["mal7a2tish", "ملحقتش", "mumkin ti3iid", "ممكن تعيد"], "mal7a2tish, mumkin ti3iid bir-raa7a?"],
      ["المعاد بتاع بكره اتغير للساعة خمسة.", "il-mi3aad bitaa3 bukra itghayyar lis-saa3a khamsa.", "Tomorrow's appointment has moved to five o'clock.", ["khamsa", "خمسه", "fihimt", "فهمت"], "fihimt, is-saa3a khamsa. maashi."],
      ["الواد ده مش هييجي عشان عربيته عطلت في السكة.", "il-waad da mish hayiigi 3ashaan 3arabiyyitu 3iTlit fis-sikka.", "That guy isn't coming because his car broke down on the way.", ["3arabiyya", "عربيه", "mish gaay", "مش جاي"], "ya3ni mish gaay 3ashaan il-3arabiyya 3iTlit."],
      ["يعني إيه \"من الآخر\"؟", "ya3ni eh \"min il-aakhir\"?", "What does \"min il-aakhir\" mean?", ["il-khulaaSa", "الخلاصه"], "ya3ni il-khulaaSa, min gheer laff."],
      ["إنت فهمت اللهجة الصعيدي؟", "inta fihimt il-lahga iS-Sa3iidi?", "Did you understand the Upper Egyptian accent?", ["shwayya", "شويه", "fihimt", "فهمت"], "fihimt shwayya bass, kaan biyitkallim bi-sur3a."]
    ],
    lv: [
      ["كنت بدي قلك إنو الموعد تبع بكرا تغير.", "kint baddi 2illak inno il-maw3ad taba3 bukra tghayyar.", "(said fast) I wanted to tell you tomorrow's appointment has changed.", ["ma l7i2t", "ما لحقت", "fiik t3iid", "فيك تعيد"], "ma l7i2t, fiik t3iid shway shway?"],
      ["الموعد تبع بكرا صار الساعة خمسة.", "il-maw3ad taba3 bukra Saar is-saa3a khamse.", "Tomorrow's appointment is now at five.", ["khamse", "خمسه", "fhemt", "فهمت"], "fhemt, is-saa3a khamse. maashi."],
      ["هالشب ما رح يجي لأنو سيارته علقت عالطريق.", "hash-shabb ma ra7 yiji la2anno sayyaarto 3il2et 3aT-Tarii2.", "That guy isn't coming because his car got stuck on the way.", ["sayyaarto", "سيارته", "ma ra7 yiji", "ما رح يجي"], "ya3ni ma ra7 yiji la2anno sayyaarto 3il2et."],
      ["شو يعني \"الزبدة\"؟", "shu ya3ni \"iz-zibde\"?", "What does \"iz-zibde\" mean?", ["il-khulaaSa", "الخلاصه", "b-ikhtiSaar", "باختصار"], "ya3ni b-ikhtiSaar, il-khulaaSa."],
      ["فهمت اللهجة السورية؟", "fhemt il-lahje is-suuriyye?", "Did you understand the Syrian accent?", ["shway", "شوي", "fhemt", "فهمت"], "fhemt shway bass, kaan 3am yi7ki b-sir3a."]
    ]
  },
  li: {
    eg: ["The voice note", [
      ["Nada", "بص يا سيدي، الخلاصة: بكره الساعة سبعة، عند محطة المترو، ومتتأخرش!", "buSS ya siidi, il-khulaaSa: bukra is-saa3a sab3a, 3and ma7aTTit il-metro, w matit2akhkharsh!", "Look, bottom line: tomorrow at seven, at the metro station, and don't be late!"],
      ["Sam", "ثانية، بالراحة شوية. الساعة كام؟", "sanya, bir-raa7a shwayya. is-saa3a kaam?", "Wait, a bit slower. What time?"],
      ["Nada", "سبعة! وهنروح الحفلة مع بعض، وبعدها نتعشى في وسط البلد.", "sab3a! w hanruu7 il-7afla ma3a ba3D, w ba3daha nit3ashsha fi wisT il-balad.", "Seven! We'll go to the concert together, then have dinner downtown."],
      ["Sam", "فهمت. ومين جاي معانا؟", "fihimt. w miin gaay ma3aana?", "Got it. And who's coming with us?"],
      ["Nada", "كريم ومراته، بس هو قال ممكن يتأخر شوية.", "Kariim w miraatu, bass huwwa 2aal mumkin yit2akhkhar shwayya.", "Karim and his wife, but he said he might be a bit late."],
      ["Sam", "ماشي، من الآخر: سبعة، المترو، ومتأخرش. تمام!", "maashi, min il-aakhir: sab3a, il-metro, w mat2akhkharsh. tamaam!", "OK, bottom line: seven, the metro, and I won't be late. Perfect!"]
    ], [["What time do they meet?", ["Seven", "Five", "Nine", "Eleven"]], ["Where do they meet?", ["At the metro station", "At the cinema", "At Nada's house", "Downtown"]], ["Who might be late?", ["Karim", "Nada", "Sam", "Karim's wife"]]]],
    lv: ["The voice note", [
      ["Nada", "اسمع، الزبدة: بكرا الساعة سبعة، حد محطة الباص، ولا تتأخر!", "sma3, iz-zibde: bukra is-saa3a sab3a, 7add ma7aTTet il-baaS, w la tit2akhkhar!", "Listen, bottom line: tomorrow at seven, by the bus station, and don't be late!"],
      ["Sam", "لحظة، شوي شوي. الساعة قديش؟", "la7Za, shway shway. is-saa3a 2addeesh?", "Wait, a bit slower. What time?"],
      ["Nada", "سبعة! ورح نروح عالحفلة سوا، وبعدين منتعشى بوسط البلد.", "sab3a! w ra7 nruu7 3al-7afle sawa, w ba3dein mnit3ashsha b-wasT il-balad.", "Seven! We'll go to the concert together, then have dinner downtown."],
      ["Sam", "فهمت. ومين جايي معنا؟", "fhemt. w miin jaaye ma3na?", "Got it. And who's coming with us?"],
      ["Nada", "كريم ومرتو، بس هو قال يمكن يتأخر شوي.", "Kariim w marto, bass huwwe 2aal yimken yit2akhkhar shway.", "Karim and his wife, but he said he might be a bit late."],
      ["Sam", "ماشي، باختصار: سبعة، الباص، وما منتأخر. تمام!", "maashi, b-ikhtiSaar: sab3a, il-baaS, w ma mnit2akhkhar. tamaam!", "OK, in short: seven, the bus station, and no being late. Perfect!"]
    ], [["\"iz-zibde\" means…", ["The bottom line", "The menu", "The problem", "Plan B"]], ["\"shway shway\" here means…", ["Slower, please", "A little", "Later", "Quietly"]], ["\"yimken yit2akhkhar\" means…", ["He might be late", "He'll be early", "He can't come", "He's already there"]]]]
  },
  pairs: [["Pardon?", "na3am?", "3afwan?"], ["A bit slower", "bir-raa7a shwayya", "shway shway"], ["Can you repeat?", "mumkin ti3iid?", "fiik t3iid?"], ["I didn't catch it", "mal7a2tish", "ma l7i2t"], ["bottom line", "min il-aakhir", "iz-zibde"], ["What does it mean?", "ma3naaha eh?", "shu ma3naata?"], ["accent", "lahga", "lahje"], ["I didn't hear", "masmi3tish", "ma sme3t"]],
  sounds: ["Fast Egyptian drops vowels: 3ashaan → 3ashan, ana mish → ana msh.", "Fast Levantine squeezes shu: shu ismo → shismo, shu baddak → shbaddak.", "Listen for the skeleton first: who, what time, where. Ask about the rest."],
  sort: [["نعم؟", "na3am?", "eg"], ["عفوا؟", "3afwan?", "lv"], ["ممكن تعيد؟", "mumkin ti3iid?", "eg"], ["فيك تعيد؟", "fiik t3iid?", "lv"], ["ملحقتش", "mal7a2tish", "eg"], ["ما لحقت", "ma l7i2t", "lv"], ["من الآخر", "min il-aakhir", "eg"], ["الزبدة", "iz-zibde", "lv"], ["معناها إيه؟", "ma3naaha eh?", "eg"], ["شو معناتا؟", "shu ma3naata?", "lv"]],
  sw: [["eg", "ممكن تعيد؟", "mumkin ti3iid?", "Can you repeat?", ["fiik t3iid", "فيك تعيد"]], ["lv", "ما لحقت", "ma l7i2t", "I didn't catch it", ["mal7a2tish", "ملحقتش"]], ["eg", "بالراحة شوية", "bir-raa7a shwayya", "A bit slower", ["shway shway", "شوي شوي"]], ["lv", "شو معناتا؟", "shu ma3naata?", "What does it mean?", ["ma3naaha eh", "معناها ايه"]], ["eg", "من الآخر", "min il-aakhir", "Bottom line", ["iz-zibde", "الزبده", "b-ikhtiSaar", "باختصار"]], ["lv", "عم تحكي بسرعة", "3am ti7ki b-sir3a", "You're talking fast", ["bititkallim bi-sur3a", "بتتكلم بسرعه"]]],
  extra: ["Play a native clip once at full speed and write a one-line summary before replaying.", "Ask your AI partner for three fast voice-note style messages and summarise each.", "Listen to five minutes of native Egyptian and five of Levantine with no transcript."]
});

arDef(88, {
  title: "Final review: switching and slang",
  goal: "Use real slang on the right side of the border and switch cleanly at speed.",
  targets: ["Use 10 slang expressions in the right dialect", "Avoid the false friend faZii3 (awesome vs awful)", "Address friends the local way", "Switch whole sentences, slang included"],
  v: [
    ["sl-awesome", "Awesome", "جامد", "gaamid", "فظيع", "faZii3", "Careful: in Egypt faZii3 means awful."],
    ["sl-bro", "Bro / mate", "يا معلم", "ya me3allim", "يا خيي", "ya khayyi", ""],
    ["sl-whatever", "Whatever / doesn't matter", "مش فارقة", "mish far2a", "ما بتفرق", "ma bitfri2", ""],
    ["sl-drop-it", "Forget him / ignore it", "فكك منه", "fukkak minnu", "طنش", "Tannesh", ""],
    ["sl-broke", "Broke (no money)", "مفلس", "mifallis", "طفران", "Tafraan", ""],
    ["sl-annoying", "Annoying (person)", "رخم", "rikhim", "غليظ", "ghaliiZ", ""],
    ["sl-good-guy", "A great guy / legend", "جدع", "gada3", "ابن حلال", "ibn 7alaal", ""],
    ["sl-deal", "What's the plan / story?", "إيه النظام؟", "eh in-nizaam?", "شو القصة؟", "shu il-2iSSa?", ""],
    ["sl-lets-go", "Let's go", "يلا بينا", "yalla biina", "يلا منمشي", "yalla mnimshi", ""],
    ["sl-starving", "I'm starving", "هموت من الجوع", "hamuut mil-guu3", "رح موت من الجوع", "ra7 muut mn ij-juu3", ""],
    ["sl-its-on-me", "It's on me", "أنا عازمك", "ana 3aazmak", "أنا عازمك", "ana 3aazmak", ""],
    ["sl-all-good", "It's all good", "كله تمام", "kullu tamaam", "كله تمام", "kello tamaam", ""],
    ["sl-dont-bring", "Don't bring (him)", "متجيبش", "matgibsh", "لا تجيب", "la tjiib", ""]
  ],
  g: [
    ["Slang is dialect-locked", "Slang gives you away fastest. gaamid is pure Egypt. faZii3 is praise in the Levant but means awful in Egypt. Keep each word on its side.",
      [["The film was awesome", "الفيلم كان جامد — il-film kaan gaamid", "الفيلم كان فظيع — il-film kaan faZii3"]]],
    ["Addressing friends", "Egyptians use titles: ya me3allim, ya basha, ya 3amm. Levantines use family: ya khayyi (my brother), ya zalame.",
      [["Let's go, mate!", "يلا بينا يا معلم! — yalla biina ya me3allim!", "يلا منمشي يا خيي! — yalla mnimshi ya khayyi!"]]],
    ["Switch the whole line", "When you switch, switch everything: the slang, the future (ha- / ra7), the negation and the address word.",
      [["I'm broke, forget it", "أنا مفلس، فكك — ana mifallis, fukkak", "أنا طفران، طنش — ana Tafraan, Tannesh"]]]
  ],
  b: [
    ["The film was awesome.", ["il-film kaan gaamid", "الفيلم كان جامد"], ["il-film kaan faZii3", "الفيلم كان فظيع"], ["sl-awesome"]],
    ["I'm broke.", ["ana mifallis", "انا مفلس"], ["ana Tafraan", "انا طفران"], ["sl-broke"]],
    ["Whatever, it doesn't matter.", ["mish far2a", "مش فارقه"], ["ma bitfri2", "ما بتفرق"], ["sl-whatever"]],
    ["What's the plan?", ["eh in-nizaam", "ايه النظام"], ["shu il-2iSSa", "شو القصه"], ["sl-deal"]],
    ["I'm starving!", ["hamuut mil-guu3", "هموت من الجوع"], ["ra7 muut mn ij-juu3", "رح موت من الجوع"], ["sl-starving"]],
    ["Let's go, bro!", ["yalla biina ya me3allim", "يلا بينا يا معلم"], ["yalla mnimshi ya khayyi", "يلا منمشي يا خيي"], ["sl-lets-go", "sl-bro"]]
  ],
  scen: "Your AI partner is a slangy friend who switches between Cairo and Beirut mode without warning. Match their mode every time, slang included, and catch them if they use faZii3 the \"wrong\" way.",
  sp: {
    eg: [
      ["إيه النظام النهارده؟", "eh in-nizaam innaharda?", "What's the plan today?", ["in-nizaam", "النظام", "nukhrug", "نخرج"], "in-nizaam: hanukhrug nit3ashsha w ba3deen sinima."],
      ["الفيلم كان عامل إزاي؟", "il-film kaan 3aamil izzaay?", "How was the film?", ["gaamid", "جامد"], "kaan gaamid giddan, laazim tshuufu!"],
      ["تيجي نتغدى برا؟", "tiigi nitghadda barra?", "Fancy lunch out?", ["mifallis", "مفلس", "yalla", "يلا"], "nifsi, bass ana mifallis il-usbuu3 da."],
      ["الواد ده رخم أوي.", "il-waad da rikhim awi.", "That guy is really annoying.", ["fukkak", "فكك"], "fukkak minnu, mish far2a."],
      ["أنا جعان!", "ana ga3aan!", "I'm hungry!", ["hamuut", "هموت", "yalla biina", "يلا بينا"], "w ana hamuut mil-guu3! yalla biina."]
    ],
    lv: [
      ["شو القصة اليوم؟", "shu il-2iSSa il-yoom?", "What's the plan today?", ["il-2iSSa", "القصه", "mnimshi", "منمشي"], "il-2iSSa: mnimshi nit3ashsha w ba3dein sinema."],
      ["كيف كان الفيلم؟", "kiif kaan il-film?", "How was the film?", ["faZii3", "فظيع"], "kaan faZii3, laazim tshuufo!"],
      ["بتجي نتغدى برا؟", "btiji nitghadda barra?", "Fancy lunch out?", ["Tafraan", "طفران", "yalla", "يلا"], "b7ibb, bass ana Tafraan hal-jim3a."],
      ["هالشب كتير غليظ.", "hash-shabb ktiir ghaliiZ.", "That guy is really annoying.", ["Tannesh", "طنش"], "Tannesh, ma bitfri2."],
      ["أنا جوعان!", "ana juu3aan!", "I'm hungry!", ["ra7 muut", "رح موت", "mnimshi", "منمشي"], "w ana ra7 muut mn ij-juu3! yalla mnimshi."]
    ]
  },
  li: {
    eg: ["It's on me", [
      ["Hassan", "يا معلم! إيه النظام؟", "ya me3allim! eh in-nizaam?", "Hey boss! What's the plan?"],
      ["Sam", "ولا حاجة، أنا مفلس الأسبوع ده.", "wala 7aaga, ana mifallis il-usbuu3 da.", "Nothing, I'm broke this week."],
      ["Hassan", "مش فارقة، أنا عازمك. فيه مطعم جامد فتح جديد.", "mish far2a, ana 3aazmak. fiih maT3am gaamid fata7 gidiid.", "Doesn't matter, it's on me. There's an awesome new restaurant."],
      ["Sam", "إنت جدع والله! أنا هموت من الجوع.", "inta gada3 walla! ana hamuut mil-guu3.", "You're a legend, honestly! I'm starving."],
      ["Hassan", "يلا بينا. بس متجيبش أحمد، ده رخم.", "yalla biina. bass matgibsh A7mad, da rikhim.", "Let's go. But don't bring Ahmed, he's annoying."],
      ["Sam", "فكك منه. يلا!", "fukkak minnu. yalla!", "Forget him. Let's go!"]
    ], [["Why can't Sam go out at first?", ["He's broke", "He's ill", "He's busy", "He's tired"]], ["Who pays?", ["Hassan", "Sam", "Ahmed", "They split it"]], ["What does Hassan say about Ahmed?", ["He's annoying", "He's funny", "He's broke", "He's always late"]]]],
    lv: ["It's on me", [
      ["Hassan", "يا خيي! شو القصة؟", "ya khayyi! shu il-2iSSa?", "Hey bro! What's the plan?"],
      ["Sam", "ولا شي، أنا طفران هالجمعة.", "wala shi, ana Tafraan hal-jim3a.", "Nothing, I'm broke this week."],
      ["Hassan", "ما بتفرق، أنا عازمك. في مطعم فظيع فاتح جديد.", "ma bitfri2, ana 3aazmak. fi maT3am faZii3 faate7 jdiid.", "Doesn't matter, it's on me. There's an awesome new restaurant."],
      ["Sam", "إنت ابن حلال والله! أنا رح موت من الجوع.", "inte ibn 7alaal walla! ana ra7 muut mn ij-juu3.", "You're a good guy, honestly! I'm starving."],
      ["Hassan", "يلا منمشي. بس لا تجيب أحمد، كتير غليظ.", "yalla mnimshi. bass la tjiib A7mad, ktiir ghaliiZ.", "Let's go. But don't bring Ahmed, he's so annoying."],
      ["Sam", "طنش. يلا!", "Tannesh. yalla!", "Forget him. Let's go!"]
    ], [["\"Tafraan\" means…", ["Broke", "Hungry", "Tired", "Bored"]], ["\"faZii3\" in the Levant usually means…", ["Awesome", "Awful", "Expensive", "Far away"]], ["\"Tannesh\" means…", ["Ignore it / forget him", "Call him", "Wait for him", "Invite him"]]]]
  },
  pairs: [["awesome", "gaamid", "faZii3"], ["bro", "ya me3allim", "ya khayyi"], ["broke", "mifallis", "Tafraan"], ["annoying", "rikhim", "ghaliiZ"], ["Forget him", "fukkak minnu", "Tannesh"], ["What's the plan?", "eh in-nizaam?", "shu il-2iSSa?"], ["Let's go", "yalla biina", "yalla mnimshi"], ["Whatever", "mish far2a", "ma bitfri2"]],
  sounds: ["Danger word: faZii3 means awesome in the Levant but awful in Egypt.", "Egyptian slang loves titles (ya me3allim, ya basha); the Levant goes family (ya khayyi).", "Egyptian hamuut (ha- future), Levantine ra7 muut."],
  sort: [["جامد", "gaamid", "eg"], ["فظيع (حلو)", "faZii3", "lv"], ["يا معلم", "ya me3allim", "eg"], ["يا خيي", "ya khayyi", "lv"], ["مفلس", "mifallis", "eg"], ["طفران", "Tafraan", "lv"], ["رخم", "rikhim", "eg"], ["غليظ", "ghaliiZ", "lv"], ["إيه النظام؟", "eh in-nizaam?", "eg"], ["شو القصة؟", "shu il-2iSSa?", "lv"]],
  sw: [["eg", "الفيلم كان جامد", "il-film kaan gaamid", "The film was awesome", ["il-film kaan faZii3", "الفيلم كان فظيع"]], ["lv", "أنا طفران", "ana Tafraan", "I'm broke", ["ana mifallis", "انا مفلس"]], ["eg", "مش فارقة", "mish far2a", "Whatever", ["ma bitfri2", "ما بتفرق"]], ["lv", "شو القصة؟", "shu il-2iSSa?", "What's the plan?", ["eh in-nizaam", "ايه النظام"]], ["eg", "فكك منه", "fukkak minnu", "Forget him", ["Tannesh", "طنش"]], ["lv", "يلا منمشي يا خيي", "yalla mnimshi ya khayyi", "Let's go, bro", ["yalla biina ya me3allim", "يلا بينا يا معلم"]]],
  extra: ["Have a ten-minute slang chat where your AI partner switches dialect without warning.", "Make a two-column slang sheet (Cairo / Beirut) of everything you know.", "Retell today's dialogue in the other dialect, slang included."]
});

arDef(89, {
  title: "Rest, light conversation and confidence",
  goal: "Rest before the final, look back at how far you've come, and go in calm.",
  targets: ["Talk about your progress: at first… now…", "Say you're proud, nervous and ready", "Calm yourself and others down", "Give and answer good-luck wishes"],
  v: [
    ["cf-proud", "Proud of myself", "فخور بنفسي", "fakhuur bi-nafsi", "فخور بحالي", "fakhuur b-7aali", "Women: fakhuura."],
    ["cf-improved", "I've improved", "اتحسنت", "it7assint", "تحسنت", "t7assant", ""],
    ["cf-now-i-can", "Now I can", "دلوقتي أقدر", "dilwa2ti a2dar", "هلق فيي", "halla2 fiyyi", ""],
    ["cf-became", "I've become", "بقيت", "ba2eet", "صرت", "Sirt", ""],
    ["cf-ready", "Ready", "جاهز", "gaahiz", "جاهز", "jaahez", ""],
    ["cf-nervous", "Nervous", "متوتر", "mitwattar", "متوتر", "mitwatter", ""],
    ["cf-relax", "Relax (rest your head)", "ريح دماغك", "rayya7 dimaaghak", "ريح راسك", "rayye7 raasak", ""],
    ["cf-final-exam", "The final exam", "الامتحان النهائي", "il-imti7aan in-nihaa2i", "الامتحان النهائي", "il-imti7aan in-nihaa2i", ""],
    ["cf-did-it", "I did it", "عملتها", "3amaltaha", "عملتها", "3melta", ""],
    ["cf-step", "Step by step", "واحدة واحدة", "wa7da wa7da", "شوي شوي", "shway shway", ""],
    ["cf-keep-going", "Keep going", "كمل", "kammil", "كمل", "kammel", ""],
    ["cf-good-luck", "Good luck", "ربنا معاك", "rabbina ma3aak", "الله معك", "alla ma3ak", "Reply: w ma3aak / w ma3ak."],
    ["cf-sleep-early", "Sleep early", "نام بدري", "naam badri", "نام بكير", "naam bakkiir", ""],
    ["cf-thanks-all", "Thanks for everything", "شكرا على كل حاجة", "shukran 3ala kull 7aaga", "شكرا على كل شي", "shukran 3ala kill shi", ""]
  ],
  g: [
    ["Then and now", "Show progress with fil-awwil… dilwa2ti ba2eet… (Egypt) / bil-awwal… halla2 Sirt… (Levant).",
      [["At first I couldn't speak, now I can", "في الأول مكنتش بعرف أتكلم، دلوقتي بقيت أقدر — fil-awwil makuntish ba3raf atkallim, dilwa2ti ba2eet a2dar", "بالأول ما كنت أعرف إحكي، هلق صرت فيي — bil-awwal ma kint a3ref i7ki, halla2 Sirt fiyyi"]]],
    ["Calming down", "Egyptian rayya7 dimaaghak (rest your brain), wa7da wa7da. Levantine rayye7 raasak (rest your head), shway shway.",
      [["Relax, step by step", "ريح دماغك، واحدة واحدة — rayya7 dimaaghak, wa7da wa7da", "ريح راسك، شوي شوي — rayye7 raasak, shway shway"]]],
    ["Good-luck wishes", "Egyptian rabbina ma3aak → w ma3aak. Levantine alla ma3ak → w ma3ak. bit-tawfii2 (good luck) works everywhere; answer shukran.",
      [["Good luck tomorrow! — And you!", "ربنا معاك بكره! — ومعاك! (rabbina ma3aak bukra! — w ma3aak!)", "الله معك بكرا! — ومعك! (alla ma3ak bukra! — w ma3ak!)"]]]
  ],
  b: [
    ["I'm proud of myself.", ["ana fakhuur bi-nafsi", "انا فخور بنفسي"], ["ana fakhuur b-7aali", "انا فخور بحالي"], ["cf-proud"]],
    ["My Arabic has improved a lot.", ["il-3arabi bitaa3i it7assin awi", "العربي بتاعي اتحسن اوي"], ["il-3arabi taba3i t7assan ktiir", "العربي تبعي تحسن كتير"], ["cf-improved"]],
    ["Now I can speak.", ["dilwa2ti a2dar atkallim", "دلوقتي اقدر اتكلم"], ["halla2 fiyyi i7ki", "هلق فيي احكي"], ["cf-now-i-can"]],
    ["I'm ready for the exam.", ["ana gaahiz lil-imti7aan", "انا جاهز للامتحان"], ["ana jaahez lal-imti7aan", "انا جاهز للامتحان"], ["cf-ready"]],
    ["Relax, step by step.", ["rayya7 dimaaghak, wa7da wa7da", "ريح دماغك واحده واحده"], ["rayye7 raasak, shway shway", "ريح راسك شوي شوي"], ["cf-relax", "cf-step"]],
    ["Good luck!", ["rabbina ma3aak", "ربنا معاك"], ["alla ma3ak", "الله معك"], ["cf-good-luck"]]
  ],
  scen: "Light day. Have a relaxed chat with your AI partner about your 90 days: what was hardest, what you're proudest of, your favourite word in each dialect, and your plans after tomorrow. No pressure, no corrections unless you ask. Then sleep early.",
  sp: {
    eg: [
      ["إزيك؟ عامل إيه قبل الامتحان؟", "izzayyak? 3aamil eh 2abl il-imti7aan?", "How are you doing before the exam?", ["gaahiz", "جاهز", "mitwattar", "متوتر", "kwayyis", "كويس"], "ana kwayyis, mitwattar shwayya bass gaahiz."],
      ["إيه أكتر حاجة اتحسنت فيها؟", "eh aktar 7aaga it7assint fiiha?", "What have you improved at most?", ["it7assint", "اتحسنت"], "it7assint fil-kalaam, dilwa2ti a2dar atkallim min gheer khoof."],
      ["كان صعب في الأول؟", "kaan Sa3b fil-awwil?", "Was it hard at first?", ["fil-awwil", "في الاول", "Sa3b", "صعب"], "aywa, fil-awwil kaan Sa3b awi, bass dilwa2ti ba2a ashal."],
      ["هتعمل إيه بعد التسعين يوم؟", "hati3mil eh ba3d it-tis3iin yoom?", "What will you do after the ninety days?", ["hakammil", "هكمل", "hasaafir", "هسافر"], "hakammil atkallim kull yoom, w hasaafir maSr inshaalla."],
      ["ربنا معاك بكره!", "rabbina ma3aak bukra!", "Good luck tomorrow!", ["w ma3aak", "ومعاك", "shukran", "شكرا"], "shukran, w ma3aak!"]
    ],
    lv: [
      ["كيفك؟ شو وضعك قبل الامتحان؟", "kiifak? shu waD3ak 2abl il-imti7aan?", "How are you doing before the exam?", ["jaahez", "جاهز", "mitwatter", "متوتر", "mnii7", "منيح"], "ana mnii7, mitwatter shway bass jaahez."],
      ["شو أكتر شي تحسنت فيه؟", "shu aktar shi t7assant fii?", "What have you improved at most?", ["t7assant", "تحسنت"], "t7assant bil-7aki, halla2 fiyyi i7ki bala khoof."],
      ["كان صعب بالأول؟", "kaan Sa3b bil-awwal?", "Was it hard at first?", ["bil-awwal", "بالاول", "Sa3b", "صعب"], "ee, bil-awwal kaan ktiir Sa3b, bass halla2 Saar ashal."],
      ["شو رح تعمل بعد التسعين يوم؟", "shu ra7 ta3mel ba3ed it-tis3iin yoom?", "What will you do after the ninety days?", ["kammel", "كمل", "saafer", "سافر"], "ra7 kammel i7ki kill yoom, w ra7 saafer 3a-libnaan inshalla."],
      ["الله معك بكرا!", "alla ma3ak bukra!", "Good luck tomorrow!", ["w ma3ak", "ومعك", "shukran", "شكرا"], "shukran, w ma3ak!"]
    ]
  },
  li: {
    eg: ["The night before", [
      ["Mona", "بكره الامتحان النهائي. حاسس بإيه؟", "bukra il-imti7aan in-nihaa2i. 7aasis bi-eh?", "Tomorrow's the final exam. How do you feel?"],
      ["Sam", "متوتر شوية، بس فخور بنفسي. فاكرة أول يوم؟ مكنتش بعرف أقول \"إزيك\"!", "mitwattar shwayya, bass fakhuur bi-nafsi. fakra awwil yoom? makuntish ba3raf a2uul \"izzayyik\"!", "A bit nervous, but proud of myself. Remember day one? I couldn't even say \"izzayyik\"!"],
      ["Mona", "ودلوقتي بتتكلم زي المصريين! ريح دماغك النهارده.", "w dilwa2ti bititkallim zayy il-maSriyyiin! rayya7 dimaaghak innaharda.", "And now you talk like an Egyptian! Rest your brain today."],
      ["Sam", "طب أعمل إيه يعني؟", "Tab a3mil eh ya3ni?", "So what should I do?"],
      ["Mona", "اتفرج على فيلم، كلم صاحبك، ونام بدري.", "itfarrag 3ala film, kallim Saa7bak, w naam badri.", "Watch a film, chat to a friend, and sleep early."],
      ["Sam", "ماشي. ربنا يخليكي، شكرا على كل حاجة.", "maashi. rabbina yikhalliiki, shukran 3ala kull 7aaga.", "OK. Bless you, thanks for everything."]
    ], [["How does Sam feel?", ["Nervous but proud", "Totally calm", "Ready to quit", "Angry"]], ["What couldn't Sam say on day one?", ["izzayyik (how are you)", "shukran", "ma3a is-salaama", "ana"]], ["What does Mona advise?", ["A film, a chat and an early night", "Study all night", "Three mock exams", "Skip the exam"]]]],
    lv: ["The night before", [
      ["Lina", "بكرا الامتحان النهائي. شو حاسس؟", "bukra il-imti7aan in-nihaa2i. shu 7aases?", "Tomorrow's the final exam. How do you feel?"],
      ["Sam", "متوتر شوي، بس فخور بحالي. متذكرة أول يوم؟ ما كنت أعرف قول \"كيفك\"!", "mitwatter shway, bass fakhuur b-7aali. mitzakkra awwal yoom? ma kint a3ref 2uul \"kiifik\"!", "A bit nervous, but proud of myself. Remember day one? I couldn't even say \"kiifik\"!"],
      ["Lina", "وهلق عم تحكي متل اللبنانيين! ريح راسك اليوم.", "w halla2 3am ti7ki mitl il-libnaaniyye! rayye7 raasak il-yoom.", "And now you talk like a Lebanese! Rest your head today."],
      ["Sam", "طيب شو بعمل يعني؟", "Tayyeb shu ba3mel ya3ni?", "So what should I do?"],
      ["Lina", "حضر فيلم، احكي رفيقك، ونام بكير.", "7aDDer film, i7ki rfii2ak, w naam bakkiir.", "Watch a film, chat to a friend, and sleep early."],
      ["Sam", "ماشي. يسلمو، شكرا على كل شي.", "maashi. yislamu, shukran 3ala kill shi.", "OK. Thanks so much, thanks for everything."]
    ], [["\"fakhuur b-7aali\" means…", ["Proud of myself", "Tired of myself", "Sure of myself", "By myself"]], ["\"rayye7 raasak\" means…", ["Relax / rest your head", "Use your head", "Shake your head", "Cover your head"]], ["\"naam bakkiir\" means…", ["Sleep early", "Wake up early", "Sleep late", "Take a nap"]]]]
  },
  pairs: [["proud of myself", "fakhuur bi-nafsi", "fakhuur b-7aali"], ["Relax", "rayya7 dimaaghak", "rayye7 raasak"], ["step by step", "wa7da wa7da", "shway shway"], ["Good luck", "rabbina ma3aak", "alla ma3ak"], ["Now I can", "dilwa2ti a2dar", "halla2 fiyyi"], ["I've become", "ba2eet", "Sirt"], ["early", "badri", "bakkiir"], ["keep going", "kammil", "kammel"]],
  sounds: ["Egyptian dimaagh (brain) vs Levantine raas (head) in \"relax\".", "\"I've become\": Egyptian ba2eet, Levantine Sirt.", "Egyptian badri vs Levantine bakkiir: early."],
  sort: [["فخور بنفسي", "fakhuur bi-nafsi", "eg"], ["فخور بحالي", "fakhuur b-7aali", "lv"], ["ريح دماغك", "rayya7 dimaaghak", "eg"], ["ريح راسك", "rayye7 raasak", "lv"], ["ربنا معاك", "rabbina ma3aak", "eg"], ["الله معك", "alla ma3ak", "lv"], ["دلوقتي أقدر", "dilwa2ti a2dar", "eg"], ["هلق فيي", "halla2 fiyyi", "lv"], ["نام بدري", "naam badri", "eg"], ["نام بكير", "naam bakkiir", "lv"]],
  sw: [["eg", "أنا فخور بنفسي", "ana fakhuur bi-nafsi", "I'm proud of myself", ["ana fakhuur b-7aali", "انا فخور بحالي"]], ["lv", "ريح راسك", "rayye7 raasak", "Relax", ["rayya7 dimaaghak", "ريح دماغك"]], ["eg", "دلوقتي أقدر أتكلم", "dilwa2ti a2dar atkallim", "Now I can speak", ["halla2 fiyyi i7ki", "هلق فيي احكي"]], ["lv", "الله معك", "alla ma3ak", "Good luck", ["rabbina ma3aak", "ربنا معاك"]], ["eg", "واحدة واحدة", "wa7da wa7da", "Step by step", ["shway shway", "شوي شوي"]], ["lv", "نام بكير", "naam bakkiir", "Sleep early", ["naam badri", "نام بدري"]]],
  extra: ["Re-listen to your Day 1 recording, then record the same introduction today. Compare.", "Write down three things you're proud of from these 90 days.", "No drilling tonight. Watch something in Arabic for fun and sleep early."]
});
