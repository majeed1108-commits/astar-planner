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
