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
