/* =======================================================================
   SYNC: the same progress on your laptop and your phone.
   Your data is kept in a secret GitHub Gist on your own GitHub account,
   reached with a key (a GitHub token with only the "gist" permission) that
   you paste once on each device. No server of ours is involved.

   How it stays safe:
   - Every device keeps its full copy, so the app still works offline.
   - Syncing MERGES the two copies instead of overwriting: answers, study
     days, sessions and papers from both devices are kept. For a setting
     changed on both, the most recent change wins.
   - "Restore a backup" and "Clear all my data" start a new epoch, so the
     other device takes that copy instead of merging the old data back in.
   - A snapshot is taken before the first sync on a device.
   ======================================================================= */
const SYNC_STORE = "astar-sync";                 // this device's key and status; never synced or backed up
const SYNC_FILE = "astar-coach-sync.json";
const SYNC_DESC = "A* Coach sync data (private: do not delete)";
const SYNC_API = "https://api.github.com";
const SYNC_TOKEN_URL = "https://github.com/settings/tokens/new?scopes=gist&description=A*%20Coach%20sync";
// Fields that describe what this device is doing right now, not your progress.
// Everything else syncs: all subjects, the Arabic course, papers, plan, goals, theme, and the space you were last in
// (a subject or Arabic), so the other device opens where you left off. A mock you're partway through stays on its device.
const SYNC_LOCAL_ONLY = ["mock", "paperSit", "ladderSit", "lastBackup", "helpOpen"];

function syncConfig() { try { return JSON.parse(localStorage.getItem(SYNC_STORE) || "{}") || {}; } catch { return {}; } }
function syncSaveConfig(patch) {
  const cfg = Object.assign(syncConfig(), patch);
  try { localStorage.setItem(SYNC_STORE, JSON.stringify(cfg)); } catch {}
  return cfg;
}
const syncOn = () => !!syncConfig().token;

/* ---------- Merging two copies ---------- */
function stableStringify(v) {
  if (Array.isArray(v)) return "[" + v.map(stableStringify).join(",") + "]";
  if (v && typeof v === "object") return "{" + Object.keys(v).sort().filter(k => v[k] !== undefined).map(k => JSON.stringify(k) + ":" + stableStringify(v[k])).join(",") + "}";
  return JSON.stringify(v === undefined ? null : v);
}
const isObj = (v) => v && typeof v === "object" && !Array.isArray(v);
const itemTime = (x) => isObj(x) ? (x.d ?? x.date ?? x.at ?? x.time ?? x.start ?? x.finished ?? x.t ?? "") : "";
const timeCmp = (a, b) => typeof a === "number" && typeof b === "number" ? a - b : String(a).localeCompare(String(b));

// Paths are dot-joined keys; "*" matches any one key.
const SYNC_UNION = ["history.*", "papers", "mockLog", "adapt.sessions", "arabic.log", "arabic.ev", "arabic.chats", "events"];
// Lists whose items change after they're added: one item per key, the newer device's version
// (or, for a mistake, the one practised more or marked fixed).
const SYNC_KEYED = {
  "arabic.mistakes": { key: (x) => `${x.key}|${x.first}`, pick: (n, o) => (o.fixed && !n.fixed) || (!n.fixed && (o.n || 0) > (n.n || 0)) ? o : n },
  "arabic.exams": { key: (x) => x.day, pick: (n) => n }
};
const SYNC_ATOMIC = ["plan", "focusPlan", "coachDone", "examDates", "goals", "reminder", "mathsOptions", "furtherOptions", "form", "arabic.setup", "arabic.startScores"];
// Counters: the bigger count is the truer one (never add, or a day counts twice). A pattern also covers everything under it.
const SYNC_MAX = ["activity", "days", "trimmed", "arabic.day", "arabic.play", "arabic.words.*.box", "arabic.words.*.r", "arabic.words.*.c", "arabic.words.*.w"];
// Empty (null) here means "chosen to be off", so an empty value from the newer device wins.
const SYNC_NULL_WINS = ["furtherOptions"];
const underAny = (path, patterns) => patterns.some(p => { const a = p.split("."); return path.length >= a.length && a.every((k, i) => k === "*" || k === path[i]); });
function pathMatches(path, patterns) {
  return patterns.some(p => { const a = p.split("."); return a.length === path.length && a.every((k, i) => k === "*" || k === path[i]); });
}
function unionArrays(n, o) {
  const seen = new Set(n.map(stableStringify));
  const extra = o.filter(x => !seen.has(stableStringify(x)));
  if (!extra.length) return n.slice();
  const all = extra.concat(n);
  // Keep time order when the items carry a date, so "newest last" lists stay that way.
  if (all.every(x => itemTime(x) !== "")) all.sort((a, b) => timeCmp(itemTime(a), itemTime(b)));
  return all;
}
function keyedArrays(n, o, rule) {
  const map = new Map();
  for (const x of o) map.set(rule.key(x), x);
  for (const x of n) { const k = rule.key(x); map.set(k, map.has(k) ? rule.pick(x, map.get(k)) : x); }
  const all = [...map.values()];
  if (all.every(x => itemTime(x) !== "")) all.sort((a, b) => timeCmp(itemTime(a), itemTime(b)));
  return all;
}
function mergeValue(n, o, path) {
  if (n === undefined) return o;
  if (o === undefined) return n;
  // Something that exists on one device and is empty on the other (the Arabic course, a plan) is kept.
  if (n === null && o !== null && !pathMatches(path, SYNC_NULL_WINS)) return o;
  if (o === null) return n;
  if (pathMatches(path, SYNC_ATOMIC)) return n;
  if ((path[0] === "srs" || path[0] === "mix") && path.length === 2 && isObj(n) && isObj(o)) {
    // A review schedule belongs together: keep the one reviewed most recently.
    const ln = n.last || "", lo = o.last || "";
    if (ln === lo && !!n.v !== !!o.v) return n.v ? n : o;   // rebuilt from unassisted answers (js/hygiene.js) wins over the old one
    return lo > ln || (lo === ln && (o.reps || 0) > (n.reps || 0)) ? o : n;
  }
  // A star: the latest tap on that lesson wins, so an unstarred lesson stays unstarred. The same for why marks were lost.
  if (path[0] === "causeSets" && path.length === 2 && isObj(n) && isObj(o)) return (o.d || "") > (n.d || "") ? o : n;
  if (["stars", "skip", "lost", "retest", "reports", "parked"].includes(path[0]) && path.length === 2 && isObj(n) && isObj(o)) return (o.at || 0) > (n.at || 0) ? o : n;
  // A quiz started again: that run replaces the finished one on your other devices.
  if (path[0] === "qz" && path.length === 2 && isObj(n) && isObj(o) && (n.runs || 0) !== (o.runs || 0)) return (o.runs || 0) > (n.runs || 0) ? o : n;
  if (Array.isArray(n) && Array.isArray(o)) {
    const keyed = SYNC_KEYED[path.join(".")];
    if (keyed) return keyedArrays(n, o, keyed);
    return pathMatches(path, SYNC_UNION) ? unionArrays(n, o) : n;
  }
  // The placement check: the copy that got further.
  if (path[0] === "place" && path.length === 1 && isObj(n) && isObj(o) && (o.log || []).length > (n.log || []).length) return o;
  if (isObj(n) && isObj(o)) {
    const out = {};
    for (const k of new Set([...Object.keys(o), ...Object.keys(n)])) out[k] = mergeValue(n[k], o[k], path.concat(k));
    return out;
  }
  if (typeof n === "number" && typeof o === "number" && underAny(path, SYNC_MAX)) return Math.max(n, o);
  return n;
}
// Merge two saved states. `local` is this device's; the result keeps its device-only fields.
function syncMerge(local, remote) {
  if (!isObj(remote)) return local;
  const keepLocal = (s) => { for (const k of SYNC_LOCAL_ONLY) if (k in local) s[k] = local[k]; return s; };
  const le = local.syncEpoch || 0, re = remote.syncEpoch || 0;
  // A restore or a clear on one device starts a new epoch: the newer epoch replaces the older one outright.
  if (le !== re) return le > re ? local : keepLocal(JSON.parse(JSON.stringify(remote)));
  const remoteNewer = (remote.updatedAt || 0) > (local.updatedAt || 0);
  const [n, o] = remoteNewer ? [remote, local] : [local, remote];
  const out = mergeValue(n, o, []);
  // Papers you removed stay removed.
  out.tomb = Object.assign({}, o.tomb, n.tomb);
  if (Array.isArray(out.papers)) out.papers = out.papers.filter(p => !out.tomb[paperKey(p)]);
  // Each point keeps the same answers as on a single device (core.js trimHistory).
  let dropped = 0;
  for (const [id, h] of Object.entries(out.history || {})) if (Array.isArray(h)) dropped += trimHistory(h);
  if (dropped) out.trimmed = (out.trimmed || 0) + dropped;
  trimTries(out); trimLost(out);
  logTrim(out);   // both devices keep the same newest entries of the study log
  out.updatedAt = Math.max(local.updatedAt || 0, remote.updatedAt || 0);
  return keepLocal(out);
}
function paperKey(p) { const { topicMarks, weakTopics, id, timed, markedBy, questions, ...rest } = p || {}; return stableStringify(rest); }
// Called when a paper is removed (and undone) so the removal reaches your other device.
function syncTombstone(paper, on = true) {
  state.tomb ||= {};
  if (on) state.tomb[paperKey(paper)] = todayStr(); else delete state.tomb[paperKey(paper)];
}
// Called by restore and clear: this copy replaces the one on your other devices.
function syncNewEpoch() { state.syncEpoch = Date.now(); }

/* Version 6.19.0 could empty a part of your data that existed on only one
   device (the Arabic course, a study plan) when the other device synced as
   newer. The snapshot taken before syncing still has it: put it back, once. */
const SYNC_REPAIR = ["arabic", "plan"];
function syncRepair() {
  const cfg = syncConfig();
  if (cfg.repaired >= 1 || typeof snapshots !== "function") return false;
  let fixed = false;
  for (const k of SYNC_REPAIR) {
    if (state[k] != null) continue;
    for (const snap of snapshots()) {
      let d = null; try { d = JSON.parse(snap.data); } catch {}
      if (d && d[k] != null && !(d.syncEpoch > (state.syncEpoch || 0))) { state[k] = d[k]; fixed = true; break; }
    }
  }
  if (fixed) { try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch {} }
  syncSaveConfig({ repaired: 1 });
  return fixed;
}

/* ---------- Talking to GitHub ---------- */
class SyncError extends Error { constructor(msg, status) { super(msg); this.status = status; } }
async function gh(path, opts = {}, token = syncConfig().token) {
  let res;
  try {
    res = await fetch(SYNC_API + path, { cache: "no-store", ...opts, headers: {
      "Accept": "application/vnd.github+json", "X-GitHub-Api-Version": "2022-11-28",
      "Authorization": "Bearer " + token, ...(opts.body ? { "Content-Type": "application/json" } : {}) } });
  } catch { throw new SyncError("You're offline. Your progress is saved here and syncs when you're back online.", 0); }
  if (res.status === 401) throw new SyncError("GitHub didn't accept the sync key. It may have expired: make a new one and paste it below.", 401);
  if (res.status === 403 || res.status === 404) {
    const body = await res.json().catch(() => ({}));
    if (res.status === 404 && path.startsWith("/gists/")) throw new SyncError("The sync data on GitHub was deleted.", 404);
    throw new SyncError(/rate limit/i.test(body.message || "") ? "GitHub is busy. Sync will try again shortly." :
      "That key can't use Gists. When you make the key, tick the \"gist\" box.", res.status);
  }
  if (!res.ok) throw new SyncError(`GitHub had a problem (${res.status}). Sync will try again shortly.`, res.status);
  return res.status === 204 ? null : res.json();
}
// Every gist holding sync data, oldest first. Normally one; two devices that switched on
// sync at about the same time (or after a failed read) could each have made their own.
async function syncListGists(token) {
  const out = [];
  for (let page = 1; page <= 5; page++) {
    const list = await gh(`/gists?per_page=100&page=${page}`, {}, token);
    out.push(...list.filter(g => g.files && g.files[SYNC_FILE]));
    if (list.length < 100) break;
  }
  return out.sort((a, b) => String(a.created_at).localeCompare(String(b.created_at))).map(g => g.id);
}
// The one every device uses: the oldest. Null if there is none yet.
async function syncFindGist(token) { return (await syncListGists(token))[0] || null; }
let syncGistsChecked = false;
async function syncReadGist(id) {
  const g = await gh(`/gists/${id}`);
  const f = g.files?.[SYNC_FILE];
  if (!f) return null;
  let text = f.content;
  if (f.truncated || text == null) {
    const r = await fetch(f.raw_url, { cache: "no-store" }).catch(() => null);
    if (!r || !r.ok) throw new SyncError("Couldn't download the sync data from GitHub. Sync will try again shortly.", 0);
    text = await r.text();
  }
  try { const j = JSON.parse(text); return j && j.app === "astar-coach" ? j.data : null; } catch { return null; }
}
const syncPayload = (data) => JSON.stringify({ app: "astar-coach", version: typeof APP_VERSION !== "undefined" ? APP_VERSION : "", saved: new Date().toISOString(), data });
async function syncCreateGist(data) {
  const g = await gh("/gists", { method: "POST", body: JSON.stringify({ description: SYNC_DESC, public: false, files: { [SYNC_FILE]: { content: syncPayload(data) } } }) });
  return g.id;
}
async function syncWriteGist(id, data) {
  await gh(`/gists/${id}`, { method: "PATCH", body: JSON.stringify({ files: { [SYNC_FILE]: { content: syncPayload(data) } } }) });
}

/* ---------- The sync itself ---------- */
let syncRunning = null, syncTimer = null, syncAgain = false;
const syncListeners = new Set();
function syncStatusChanged() { syncListeners.forEach(f => { try { f(); } catch {} }); }

// Pull, merge, push. `apply(merged)` decides how a changed local copy is put in place.
async function syncCore(local, apply) {
  let cfg = syncConfig();
  if (!cfg.token) return { changed: false };
  // Once each time the app opens: make sure every device is on the same gist, and fold in any stray copies.
  let extra = [];
  if (!cfg.gistId || !syncGistsChecked) {
    const ids = await syncListGists(cfg.token);
    syncGistsChecked = true;
    if (cfg.gistId && ids.length && !ids.includes(cfg.gistId)) ids.push(cfg.gistId);
    extra = ids.slice(1);
    cfg = syncSaveConfig({ gistId: ids[0] || cfg.gistId || null });
  }
  let remote = null;
  if (cfg.gistId) {
    try { remote = await syncReadGist(cfg.gistId); }
    catch (err) { if (err.status !== 404) throw err; cfg = syncSaveConfig({ gistId: null }); }
  }
  for (const id of extra) {
    try { const d = await syncReadGist(id); if (d) remote = remote ? syncMerge(remote, d) : d; } catch {}
  }
  // Another device restored a backup or cleared its data: keep a snapshot of this copy before it's replaced.
  if (remote && (remote.syncEpoch || 0) > (local.syncEpoch || 0) && typeof takeSnapshot === "function") takeSnapshot("before sync replaced it", true);
  const merged = remote ? syncMerge(local, remote) : local;
  const localChanged = stableStringify(merged) !== stableStringify(local);
  if (localChanged) apply(merged);
  const strip = (s) => { const c = { ...s }; SYNC_LOCAL_ONLY.forEach(k => delete c[k]); return stableStringify(c); };
  if (!cfg.gistId) syncSaveConfig({ gistId: await syncCreateGist(merged), pushAt: Date.now() });
  else if (!remote || strip(merged) !== strip(remote)) { await syncWriteGist(cfg.gistId, merged); syncSaveConfig({ pushAt: Date.now() }); }
  syncSaveConfig({ last: Date.now(), error: null, joined: true });
  return { changed: localChanged, hadRemote: !!remote, first: !cfg.joined };
}

function syncRun(reason = "auto") {
  if (!syncOn()) return Promise.resolve(null);
  if (syncRunning) { syncAgain = true; return syncRunning; }
  syncRunning = (async () => {
    clearTimeout(syncTimer);
    // Changes from the other device are always taken in. While you're in the middle of something
    // (a quiz, a mock, an Arabic lesson, typed text) the screen isn't redrawn under you: it updates when you move on.
    const busy = typeof busyWithWork === "function" && busyWithWork();
    let deferred = false;
    try {
      if (syncRepair()) syncRerender();
      const firstHere = !syncConfig().joined;
      if (firstHere && typeof takeSnapshot === "function") takeSnapshot("before first sync", true);
      const r = await syncCore(JSON.parse(JSON.stringify(state)), (merged) => {
        syncApply(merged);
        syncSaveConfig({ pullAt: Date.now() });
        if (busy) deferred = true;
      });
      if (r.changed && !deferred) {
        syncRerender();
        toast(r.first ? "Sync is on. Progress from your other device has been merged in." : "Synced: progress from your other device is here.");
      } else if (reason === "manual") toast(r.first && r.hadRemote ? "Sync is on. Everything was already up to date." : r.first ? "Sync is on. Now connect your other device." : "Up to date.");
      if (deferred) toast("Synced: progress from your other device will show when you finish this.");
    } catch (err) {
      syncSaveConfig({ error: err.message, errorStatus: err.status || 0 });
      if (reason === "manual" || err.status === 401) toast(err.message, "error");
      if (err.status !== 401 && err.status !== 403) syncSoon(60000);
    } finally {
      syncRunning = null;
      syncStatusChanged();
      if (syncAgain) { syncAgain = false; syncSoon(1000); }
    }
  })();
  return syncRunning;
}
// Put a merged copy in place without counting it as a new change on this device.
function syncApply(merged) {
  const fresh = migrate(merged);
  for (const k of SYNC_LOCAL_ONLY) if (k in state) fresh[k] = state[k];   // keep live objects (a mock being sat) as they are
  for (const k of Object.keys(state)) if (!(k in fresh)) delete state[k];
  Object.assign(state, fresh);
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch {}
  if (typeof adaptCache !== "undefined") adaptCache = null;
}
function syncRerender() {
  try {
    if (typeof currentTab === "undefined" || !currentTab) return;
    renderLessonSelect(); renderLesson(); renderPaperForm(); renderUnitPicker();
    if (typeof renderPaperLog === "function") renderPaperLog();
    updateSwitch();
    showTab(currentTab, { fromHistory: true });
  } catch (err) { console.error(err); location.reload(); }
}
// After a change: sync a few seconds later, so a burst of answers goes up as one.
function syncSoon(ms = 4000) {
  if (!syncOn()) return;
  clearTimeout(syncTimer);
  syncTimer = setTimeout(() => { if (navigator.onLine !== false) syncRun(); }, ms);
}

/* Before the app first draws: bring in changes from your other device, so you
   see them straight away. Gives up after a few seconds (slow signal) or at once
   when offline; the app then starts with what's on this device. */
async function syncBeforeStart() {
  if (!syncOn() || navigator.onLine === false) return;
  load();
  syncRepair();
  const firstHere = !syncConfig().joined;
  if (firstHere && typeof takeSnapshot === "function") takeSnapshot("before first sync", true);
  let note = null, started = false, late = false;
  const work = syncCore(JSON.parse(JSON.stringify(state)), (merged) => {
    if (!started) {
      syncSaveConfig({ pullAt: Date.now() });
      state = migrate(merged); if (typeof attachVariants === "function") attachVariants();
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch {}
    } else late = true;   // the app has started meanwhile: the normal sync below brings it in safely
  }).then(r => {
    if (late) return;
    if (r.changed) note = r.first ? "Sync is on. Progress from your other device has been merged in." : "Synced: progress from your other device is here.";
    else if (r.first) note = r.hadRemote ? "Sync is on. Everything was already up to date." : "Sync is on. Now connect your other device.";
  }).catch(err => { syncSaveConfig({ error: err.message, errorStatus: err.status || 0 }); if (err.status === 401) note = err.message; });
  const timeout = new Promise(r => setTimeout(r, 3500));
  await Promise.race([work, timeout]);
  started = true;
  if (note) setTimeout(() => toast(note), 700);
  // If it's still going, let it finish in the background; a normal sync follows.
  work.finally(() => syncSoon(2000));
}

function initSync() {
  document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible") syncSoon(300); });
  addEventListener("online", () => syncSoon(500));
  addEventListener("focus", () => syncSoon(1000));
  syncSoon(30000);     // and every so often while the app stays open on screen
  setInterval(() => { if (document.visibilityState === "visible") syncSoon(500); }, 120000);
}

/* ---------- Manual overrides ----------
   For when you simply want one device's copy everywhere. */
async function syncSendReplace() {
  takeSnapshot("before sending to cloud", true);
  syncNewEpoch(); save();        // a new epoch: other devices take this copy instead of merging
  let cfg = syncConfig();
  if (!cfg.gistId) cfg = syncSaveConfig({ gistId: await syncFindGist(cfg.token) });
  if (cfg.gistId) await syncWriteGist(cfg.gistId, JSON.parse(JSON.stringify(state)));
  else syncSaveConfig({ gistId: await syncCreateGist(JSON.parse(JSON.stringify(state))) });
  syncSaveConfig({ pushAt: Date.now(), last: Date.now(), error: null, joined: true });
}
async function syncTakeCloud() {
  let cfg = syncConfig();
  const id = cfg.gistId || await syncFindGist(cfg.token);
  const remote = id ? await syncReadGist(id) : null;
  if (!remote) throw new SyncError("There's nothing in the cloud yet. Send your progress from the other device first.", 0);
  takeSnapshot("before taking cloud copy", true);
  const copy = JSON.parse(JSON.stringify(remote));
  syncApply(copy);               // keeps this device's mock in progress, replaces everything else
  syncSaveConfig({ gistId: id, pullAt: Date.now(), last: Date.now(), error: null, joined: true });
  syncRerender();
}

/* ---------- Joining from a link or QR code ----------
   The link puts the key after a # in the address, which browsers never send
   to any server. It is read here and removed from the address at once. */
function syncLink() {
  const base = location.origin + location.pathname;
  return base + "#sync=" + encodeURIComponent(syncConfig().token || "");
}
(function readJoinLink() {
  const m = /^#sync=([^&]+)/.exec(location.hash);
  if (!m) return;
  const token = decodeURIComponent(m[1]).trim();
  history.replaceState(null, "", location.pathname + location.search);
  if (!/^[A-Za-z0-9_]{20,255}$/.test(token)) return;
  const cfg = syncConfig();
  if (cfg.token !== token) syncSaveConfig({ token, gistId: null, joined: false, error: null, last: null });
})();

/* ---------- Settings card ---------- */
function syncAgo(t) {
  const s = Math.round((Date.now() - t) / 1000);
  if (s < 60) return "just now";
  if (s < 3600) return `${Math.round(s / 60)} min ago`;
  if (s < 86400) return `${Math.round(s / 3600)} h ago`;
  return niceDate(dateStr(new Date(t)));
}
let syncShowQr = false;
function syncCard() {
  const cfg = syncConfig();
  setTimeout(syncCheckVersion, 0);
  if (!cfg.token) return `<div class="card" id="sync-card"><h3>Sync between devices</h3>
    <p class="muted">Use the app on your laptop and your phone with the same progress. Your data is kept in a private Gist on your own GitHub account, and each device keeps its own copy so the app still works offline. Changes made on both devices are merged, not overwritten.</p>
    <ol class="sync-steps">
      <li><a class="btn" href="${SYNC_TOKEN_URL}" target="_blank" rel="noopener">Make a sync key on GitHub</a>
        <p class="muted small">Sign in, leave only the <strong>gist</strong> box ticked, set <strong>Expiration</strong> to <strong>No expiration</strong>, then press <strong>Generate token</strong> and copy it.</p></li>
      <li><label for="sync-token">Paste the key here</label>
        <div class="row"><input id="sync-token" type="password" autocomplete="off" spellcheck="false" placeholder="ghp_... (or the whole sync link)" class="grow"><button class="btn primary" id="sync-on">Turn on sync</button></div></li>
      <li><p class="muted small">Then show the QR code that appears here to your phone's camera, and it joins too.</p></li>
    </ol>
    <p class="muted small" id="sync-status" role="status"></p></div>`;
  const status = cfg.error ? `<span class="form-error">${escapeHtml(cfg.error)}</span>` :
    syncRunning ? "Syncing…" : cfg.last ? `${icon("check", 16)} Synced ${syncAgo(cfg.last)}.` : "Not synced yet.";
  let qr = "";
  if (syncShowQr) {
    try {
      const q = qrcode(0, "M"); q.addData(syncLink()); q.make();
      qr = `<div class="sync-qr"><div class="sync-qr-code">${q.createSvgTag({ cellSize: 5, margin: 3, scalable: true })}</div>
        <p class="muted small">On your phone, open the camera and point it at this code, then open the link. The phone keeps its own progress too: the two are merged. On an iPhone, open the link in Safari, then add it to your Home Screen from there.</p>
        <p class="muted small">This code contains your key: don't share it or post it anywhere.</p>
        <div class="row"><button class="btn" id="sync-copy-key">Copy the key</button><button class="btn" id="sync-copy">Copy link instead</button><button class="btn" id="sync-qr-hide">Hide code</button></div>
        <p class="muted small">If the phone app asks for a key, copy it here, send it to yourself (e.g. WhatsApp to yourself or email), then paste it into the phone app's Sync card and press Turn on sync.</p></div>`;
    } catch { qr = `<p class="muted">Couldn't draw the code. Use Copy link instead.</p><button class="btn" id="sync-copy">Copy link</button>`; }
  }
  const time = (t) => t ? new Date(t).toLocaleString(undefined, { weekday: "short", hour: "2-digit", minute: "2-digit" }) : "never";
  const A = state.arabic, words = A ? Object.values(A.words || {}).filter(w => (w.r || 0) + (w.c || 0) + (w.w || 0) > 0).length : 0;
  const answers = Object.values(state.history || {}).reduce((n, h) => n + h.length, 0);
  const diag = `This device: ${A && A.start ? `Arabic day ${A.day}, ${plural(words, "word")} practised, ${(A.log || []).length} Arabic ${(A.log || []).length === 1 ? "activity" : "activities"} logged` : "Arabic not started"}; ${plural(answers, "A level answer")}.
    Last sent to GitHub: ${time(cfg.pushAt)}. Last brought in from your other device: ${time(cfg.pullAt)}. Sync file …${escapeHtml(String(cfg.gistId || "none").slice(-6))} (the same on every device).`;
  return `<div class="card" id="sync-card"><h3>Sync between devices <span class="pill">On</span></h3>
    <p id="sync-status" role="status">${status}</p>
    <p class="muted small" id="sync-diag">${diag}</p>
    <p class="muted">Your progress is merged with your other devices whenever the app opens, after each change, and every couple of minutes while it's open. It is kept in a private Gist on your GitHub account (key ending ${escapeHtml(cfg.token.slice(-4))}). App version ${typeof APP_VERSION !== "undefined" ? APP_VERSION : ""}.</p>
    <div class="row"><button class="btn primary" id="sync-now">Sync now</button>${syncShowQr ? "" : `<button class="btn" id="sync-qr">Connect another device</button>`}<button class="btn" id="sync-off">Turn off on this device</button></div>
    ${qr}
    <p class="muted small" id="sync-update"></p>
    <details class="sync-force"><summary>Still different? Copy one device to the other</summary>
      <p class="muted small">Use these on the device that has the progress you want, then on the other one. A snapshot is kept first, so either can be undone from Backup and restore.</p>
      <div class="row"><button class="btn" id="sync-send">Send this device's progress to the cloud</button></div>
      <p class="muted small">Replaces the cloud copy with this device's. Your other devices then take it on their next sync.</p>
      <div class="row"><button class="btn" id="sync-take">Replace this device with the cloud copy</button></div>
      <p class="muted small">Replaces everything on this device with the copy in the cloud.</p></details>
    ${cfg.errorStatus === 401 || cfg.errorStatus === 403 ? `<div class="row"><input id="sync-token" type="password" autocomplete="off" spellcheck="false" placeholder="Paste a new key" class="grow"><button class="btn" id="sync-on">Use new key</button></div>
      <p class="muted small"><a href="${SYNC_TOKEN_URL}" target="_blank" rel="noopener">Make a new key</a> with only the gist box ticked and No expiration.</p>` : ""}</div>`;
}
function refreshSyncCard() { const c = $("sync-card"); if (c) c.outerHTML = syncCard(); syncCheckVersion(); }
// Is a newer version of the app published than the one running? Shown on the sync card,
// because two devices on different versions can't be expected to agree.
let syncLatest = null;
async function syncCheckVersion() {
  try {
    if (!syncLatest) {
      const r = await fetch("js/settings.js?v=" + Date.now(), { cache: "no-store" });
      syncLatest = (/APP_VERSION = "([\d.]+)"/.exec(await r.text()) || [])[1] || null;
    }
  } catch { return; }
  const el = $("sync-update");
  if (!el || !syncLatest || syncLatest === APP_VERSION) return;
  el.innerHTML = `<span class="form-error">Version ${escapeHtml(syncLatest)} is out, but this device is still on ${APP_VERSION}.</span> <button class="btn" id="sync-update-now">Update now</button>`;
}
// Fetch every file fresh and restart. Your progress is in local storage, which this never touches.
async function syncForceUpdate() {
  try { for (const k of await caches.keys()) await caches.delete(k); } catch {}
  try { for (const r of await navigator.serviceWorker.getRegistrations()) await r.unregister(); } catch {}
  sessionStorage.setItem("astar-updated", "1");
  location.reload();
}
syncListeners.add(refreshSyncCard);

function initSyncSettings(root) {
  root.addEventListener("click", async (e) => {
    const t = e.target.closest("button");
    if (!t) return;
    if (t.id === "sync-on") {
      // Accept the key on its own or the whole join link.
      const raw = $("sync-token").value.trim(), fromLink = /#sync=([^&\s]+)/.exec(raw);
      const token = fromLink ? decodeURIComponent(fromLink[1]) : raw;
      const say = (m) => { const s = $("sync-status"); if (s) s.innerHTML = `<span class="form-error">${escapeHtml(m)}</span>`; };
      if (!token) return say("Paste the key first.");
      if (!/^(ghp_|github_pat_|gho_)[A-Za-z0-9_]+$/.test(token)) return say("That doesn't look like a GitHub key (they start with ghp_ or github_pat_).");
      t.disabled = true; $("sync-status").textContent = "Checking the key…";
      try {
        const gistId = await syncFindGist(token);
        syncSaveConfig({ token, gistId, joined: false, error: null, errorStatus: 0, last: null });
        syncShowQr = true;
        await syncRun("manual");
      } catch (err) { say(err.message); t.disabled = false; return; }
      refreshSyncCard();
    }
    if (t.id === "sync-send" || t.id === "sync-take") {
      const send = t.id === "sync-send";
      if (!confirm(send ? "Send this device's progress to the cloud? It replaces the cloud copy, and your other devices take this one." :
        "Replace everything on this device with the cloud copy? A snapshot of this device is kept first.")) return;
      t.disabled = true;
      try { await (send ? syncSendReplace() : syncTakeCloud()); toast(send ? "Sent. Open the app on your other device (or press Sync now there) to get it." : "Done. This device now has the cloud copy."); }
      catch (err) { toast(err.message, "error"); }
      refreshSyncCard(); return;
    }
    if (t.id === "sync-update-now") { t.disabled = true; syncForceUpdate(); return; }
    if (t.id === "sync-now") { t.disabled = true; await syncRun("manual"); refreshSyncCard(); }
    if (t.id === "sync-qr") { syncShowQr = true; refreshSyncCard(); }
    if (t.id === "sync-qr-hide") { syncShowQr = false; refreshSyncCard(); }
    if (t.id === "sync-copy-key") {
      const key = syncConfig().token || "";
      try { await navigator.clipboard.writeText(key); toast("Key copied. Paste it into the Sync card on your other device. Keep it private."); }
      catch { prompt("Copy this key and paste it on your other device:", key); }
    }
    if (t.id === "sync-copy") {
      try { await navigator.clipboard.writeText(syncLink()); toast("Link copied. Open it on your other device. It contains your key, so keep it private."); }
      catch { prompt("Copy this link and open it on your other device:", syncLink()); }
    }
    if (t.id === "sync-off") {
      if (!confirm("Stop syncing on this device? Your progress stays here, and your other devices keep their copies.")) return;
      try { localStorage.removeItem(SYNC_STORE); } catch {}
      syncShowQr = false; refreshSyncCard(); toast("Sync turned off on this device.");
    }
  });
}
