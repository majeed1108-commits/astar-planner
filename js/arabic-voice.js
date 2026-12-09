/* =======================================================================
   ARABIC VOICE: fairer microphone marking and better read-aloud.

   Speech recognition on phones is trained on standard Arabic and spells what
   it hears in standard spelling: a Cairo "2" (hamza for qaf) often comes back
   as ق, ج as ج whether you said g or j, emphatic letters swap with plain ones,
   and the ending ة/ه/ا varies. None of that is your pronunciation, so spoken
   answers are compared by sound, not spelling:
   - arPhon() turns Arabic script into a sound key that ignores those slips.
   - arSpokenCheck() matches every alternative the recogniser offered against
     every accepted answer, with a tolerance that grows with the length.
   - When the microphone clearly misheard (a wrong match), you get one free
     second go before anything is marked.
   - Feedback shows word by word which words came through and which didn't.
   Read-aloud picks the best Arabic voice on the device (an Egyptian or
   Levantine one where installed, network/neural voices first) and you can
   choose your own per dialect.
   ======================================================================= */

/* ---------- Sound keys ---------- */
// Letters folded together: what a phone's recogniser confuses, or what dialects merge.
const AR_PHON_MAP = {
  "أ": "ء", "إ": "ء", "آ": "ء", "ٱ": "ء", "ؤ": "ء", "ئ": "ء", "ا": "", "ى": "", "ي": "ي", "و": "و",
  "ق": "ء", "ع": "ع", "ة": "", "ه": "ه",
  "ص": "س", "ث": "س", "س": "س",
  "ض": "د", "ذ": "د", "د": "د",
  "ط": "ت", "ت": "ت",
  "ظ": "ز", "ز": "ز",
  "ح": "ح", "خ": "خ", "غ": "غ", "ج": "ج", "ك": "ك", "ل": "ل", "م": "م", "ن": "ن", "ر": "ر", "ب": "ب", "ف": "ف", "ش": "ش", "ء": "ء"
};
function arPhonWord(w) {
  w = w.replace(/[ً-ْٰـ]/g, "");
  w = w.replace(/^ال/, "ل").replace(/^(و|ف|ب)ال/, "$1ل");          // the article: il-/al- both fine
  let out = "";
  for (const ch of w) out += ch in AR_PHON_MAP ? AR_PHON_MAP[ch] : "";
  out = out.replace(/ه$/, "").replace(/ء+/g, "ء").replace(/^ء/, "").replace(/(.)\1+/g, "$1");
  return out;
}
const arPhon = (s) => String(s || "").split(/\s+/).map(arPhonWord).filter(Boolean).join(" ");
const arPhonFlat = (s) => arPhon(s).replace(/ /g, "");
// 0..1: how close two Arabic phrases sound.
function arSoundSim(a, b) {
  const x = arPhonFlat(a), y = arPhonFlat(b);
  if (!x || !y) return 0;
  return Math.max(0, 1 - arLev(x, y) / Math.max(x.length, y.length));
}

/* ---------- Marking a spoken answer ---------- */
// alts: what the recogniser heard (best first). answers/others: accepted forms, and forms
// from the other dialect. Returns { res, said, sim }.
function arSpokenCheck(alts, answers, others = []) {
  const arAns = answers.filter(a => AR_RE.test(a)), arOther = others.filter(a => AR_RE.test(a));
  let best = { res: "wrong", said: alts[0] || "", sim: 0 };
  const rank = { ok: 3, close: 2, mixed: 1, wrong: 0 };
  for (const said of alts) {
    // The plain check first (it also reads transliteration, if the recogniser wrote Latin).
    const plain = arCheck(said, answers, others);
    let res = plain.res, sim = 0;
    if (AR_RE.test(said) && arAns.length) {
      const flat = arPhonFlat(said);
      for (const a of arAns) {
        const key = arPhonFlat(a), s = arSoundSim(said, a); sim = Math.max(sim, s);
        if (rank[res] < 3 && key === flat) res = "ok";
        else if (rank[res] < 2) {
          const tol = Math.max(1, Math.round(key.length * 0.22));
          if (arLev(flat, key) <= tol) res = "close";
        }
      }
      if (rank[res] < 2) for (const o of arOther) if (arSoundSim(said, o) >= 0.85) { res = "mixed"; break; }
    }
    if (rank[res] > rank[best.res] || (rank[res] === rank[best.res] && sim > best.sim)) best = { res, said, sim };
  }
  return best;
}
// Free speaking answers: any accepted keyword heard, by sound.
function arSpokenFree(alts, accept, dl) {
  const rank = { ok: 3, close: 2, mixed: 1, wrong: 0 };
  let best = { res: "wrong", said: alts[0] || "" };
  for (const said of alts) {
    let r = arCheckFree(said, accept, dl);
    if (rank[r.res] < 2 && AR_RE.test(said)) {
      const words = arPhon(said).split(" "), flat = words.join("");
      const hit = accept.filter(k => AR_RE.test(k)).some(k => { const kk = arPhonFlat(k); return kk.length <= 2 ? words.includes(kk) : flat.includes(kk); });
      if (hit) r = { ...r, res: r.res === "mixed" ? "close" : "ok" };
    }
    if (rank[r.res] > rank[best.res]) best = { ...r, said };
  }
  return best;
}
// Word by word: which words of the model answer came through.
function arWordDiffHtml(said, model) {
  if (!said || !model || !AR_RE.test(said) || !AR_RE.test(model)) return "";
  const heard = arPhon(said).split(" ");
  const words = String(model).split(/\s+/).filter(Boolean);
  const marks = words.map(w => { const k = arPhonWord(w); const okw = !k || heard.some(h => h === k || (k.length >= 3 && arLev(h, k) <= 1));
    return `<span class="ar-w ${okw ? "hit" : "miss"}">${escapeHtml(w)}</span>`; });
  const missed = marks.filter(m => m.includes("miss")).length;
  return `<p class="ar-diff" lang="ar" dir="rtl">${marks.join(" ")}</p><p class="muted small">${missed ? `Words in red didn't come through. Say ${missed === 1 ? "that word" : "those words"} slowly, then the whole phrase.` : "Every word came through."}</p>`;
}

/* ---------- Listening: biasing the recogniser ---------- */
// Newer Chrome can be told which phrases to expect; elsewhere this does nothing.
function arBiasRecogniser(r, expect) {
  try {
    if (!expect?.length || !("phrases" in r) || typeof window.SpeechRecognitionPhrase !== "function") return;
    r.phrases = expect.filter(a => AR_RE.test(a)).slice(0, 10).map(p => new window.SpeechRecognitionPhrase(p, 5));
  } catch { /* not supported */ }
}

/* ---------- Read-aloud voices ---------- */
const AR_VOICE_PREF = { eg: ["ar-EG"], lv: ["ar-LB", "ar-SY", "ar-JO", "ar-PS"] };
// Higher is better: the right country first, then natural/neural/online voices.
function arVoiceScore(v, dl) {
  const lang = v.lang.replace("_", "-").toLowerCase(), pref = AR_VOICE_PREF[dl].map(x => x.toLowerCase());
  let s = pref.includes(lang) ? 100 - pref.indexOf(lang) : /^ar/.test(lang) ? 20 : 0;
  if (/natural|neural|online|premium|enhanced|wavenet|google/i.test(v.name)) s += 15;
  if (!v.localService) s += 3;
  if (/compact|eloquence/i.test(v.name)) s -= 10;
  return s;
}
function arBestVoice(dl) {
  const want = ar().setup?.voices?.[dl];
  if (want) { const v = _arVoices.find(x => x.name === want); if (v) return v; }
  return _arVoices.slice().sort((a, b) => arVoiceScore(b, dl) - arVoiceScore(a, dl))[0] || null;
}
const arHasDialectVoice = (dl) => _arVoices.some(v => AR_VOICE_PREF[dl].map(x => x.toLowerCase()).includes(v.lang.replace("_", "-").toLowerCase()));
function arVoiceCard() {
  if (!arCanSay()) return "";
  const opts = (dl) => {
    const best = arBestVoice(dl), chosen = ar().setup?.voices?.[dl] || "";
    return `<option value="">Best available${best ? ` (${escapeHtml(best.name)})` : ""}</option>` + _arVoices.slice().sort((a, b) => arVoiceScore(b, dl) - arVoiceScore(a, dl))
      .map(v => `<option value="${escapeHtml(v.name)}" ${v.name === chosen ? "selected" : ""}>${escapeHtml(v.name)} · ${escapeHtml(v.lang)}</option>`).join("");
  };
  const missing = ["eg", "lv"].filter(dl => !arHasDialectVoice(dl));
  return `<section class="ar-card"><h3>Read-aloud voices</h3>
    ${_arVoices.length ? ["eg", "lv"].map(dl => `<label class="field-label" for="ar-voice-${dl}">${AR_DL[dl].en}</label>
      <div class="row tight"><select id="ar-voice-${dl}" data-arvoice="${dl}">${opts(dl)}</select><button class="chip-btn" data-say="${dl === "eg" ? "إزيك؟ عامل إيه النهارده؟" : "كيفك؟ شو عم تعمل اليوم؟"}" data-dl="${dl}">Test</button></div>`).join("")
      : `<p>This device has no Arabic voice yet.</p>`}
    ${missing.length ? `<p class="muted small">No ${missing.map(d => AR_DL[d].en).join(" or ")} voice is installed, so ${missing.length > 1 ? "those use" : "it uses"} a general Arabic voice, which leans towards standard Arabic. For a closer accent, add one: on iPhone, Settings → Accessibility → Spoken Content → Voices → Arabic; on Android, Settings → Text-to-speech → Google → Install voice data → Arabic. Then reopen the app. The transliteration is always the dialect pronunciation to trust.</p>` : ""}</section>`;
}

/* ---------- Standard Arabic (Fusha) instead of dialect ---------- */
// Words that give away standard Arabic. Your placement said you read some Fusha, and
// it showed on Day 1 (كيف حالك for kiifak, ماذا, ما اسمك), so the feedback says so.
const AR_MSA = ["ماذا", "حالك", "حالكم", "اين", "أين", "الان", "الآن", "جدا", "جداً", "لماذا", "متى", "هل", "ليس", "سوف", "اريد", "أريد", "نعم", "عفوا", "شكرا جزيلا", "ما اسمك", "كيف حالك", "انا بخير"];
const _msaSet = new Set(AR_MSA.filter(w => !w.includes(" ")).map(arNormAr));
function arIsMsa(said) {
  if (!said || !AR_RE.test(said)) return null;
  const n = arNormAr(said);
  const phrase = AR_MSA.find(w => w.includes(" ") && n.includes(arNormAr(w)));
  if (phrase) return phrase;
  return n.split(" ").find(w => _msaSet.has(w)) || null;
}
