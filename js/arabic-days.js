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
