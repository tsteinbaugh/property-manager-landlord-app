// Legal-change watcher -- per-state legal-change tripwire.
//
// Reads lease-clause-citations-<STATE>.csv, pulls out every distinct statute
// section number that a shipped clause/education row actually depends on,
// asks LegiScan (https://legiscan.com/legiscan, free tier: 10,000 queries a
// month and about 2 requests a second from 2026-10-01) whether any bill has
// been enacted that touches that section since we last checked, and emails a
// summary if anything looks worth a human review. Each state runs once
// every four months, from the daily job's queue (queue.js, legal-watch-daily.yml).
//
// When LegiScan's monthly limit runs out, or a run nears the workflow's time
// limit, the run pauses instead of failing (2026-12-16): what was checked is
// saved, the checks left are kept in the state file (`paused`), and
// legal-watch-daily.yml finishes them once the limit resets (or the next day).
//
// A bill is re-checked until it is final: every bill seen still pending is
// kept with LegiScan's change marker, and fetched again only when that marker
// changes (added 2026-09-29; before that, a bill first seen while pending was
// never looked at again, so its later enactment was never flagged).
//
// A state or section with no history seeds itself: its first run records
// what it finds without emailing, so no manual seed-baseline is needed.
//
// This is a TRIPWIRE, not a source of truth: it never edits clause content
// itself, and a hit here means "go verify against primary text," not "the
// law is confirmed to have changed." Per the project's own state-law-research
// discipline, only Claude Browser (or Taylor reading primary text) resolves
// what a flagged change actually means.
//
// LegiScan only sees LEGISLATIVE bills. It cannot see administrative/
// regulatory changes, federal agency guidance, or incorporated model codes
// (see CLAUDE.md's known-issues history: the CFR 36.104 version-trap finding,
// ND's incorporated fire code) -- those categories need their own mechanism,
// deliberately out of scope for this first pass. See stateConfig.js for which
// specific citations in each state fall into that gap and are knowingly left
// unmonitored.
//
// Statute-numbering FORMATS genuinely differ state to state (Colorado/Wyoming/
// North Dakota use a 3-part hyphenated form; Kansas/Nebraska use 2-part with
// occasional comma-continuation numbering; Minnesota uses no hyphens at all).
// A regex tuned to one state's format will silently mis-extract or miss
// citations in another -- see stateConfig.js for the per-state pattern, each
// validated against that state's own citations file before shipping.
//
// Usage:
//   node checkCitations.js --state=CO                -- real run: query, diff, email if needed, update state
//   node checkCitations.js --state=CO --dry-run       -- query and print findings, touch nothing
//   node checkCitations.js --state=CO --dry-run --verbose  -- also dump raw LegiScan responses, for tuning queries
//   node checkCitations.js --state=CO --test-email    -- send one canned test email via Resend, no LegiScan call at all
//                                               (for validating the email path independently, e.g. while a
//                                               LegiScan API key application is still pending)
//   node checkCitations.js --state=CO --notify-failure -- email a "this run failed" notice via Resend (the
//                                               workflow calls it when a step fails)
//   node checkCitations.js --list-paused             -- print the states whose pause is over, one per line
//   node checkCitations.js --state=CO --resume        -- finish a paused run: only the checks it left
//   node checkCitations.js --state=CO --seed-baseline -- real LegiScan/eCFR queries, writes state, but never emails.
//                                               Run this once before ever running a real (unqualified) check
//                                               for the first time: every bill/regulation LegiScan and eCFR
//                                               already know about predates this tool and is already reflected
//                                               in the current clause library, so it should be recorded as
//                                               "already seen," not reported as a new finding. Only genuinely
//                                               new activity after the baseline should ever trigger an email.
//                                               --state defaults to CO if omitted, for backward compatibility.

const fs = require("fs");
const path = require("path");
const { STATE_NAMES, STATE_CONFIG } = require("./stateConfig");
const { roundOf, monthOf } = require("./queue");

if (process.argv.includes("--list-paused")) {
  const dir = path.join(__dirname, "state");
  const now = new Date().toISOString().slice(0, 10);
  for (const f of fs.readdirSync(dir).filter((n) => /^[A-Z]{2}\.json$/.test(n)).sort()) {
    const { paused } = JSON.parse(fs.readFileSync(path.join(dir, f), "utf8"));
    if (paused && paused.until <= now) console.log(f.slice(0, 2));
  }
  process.exit(0);
}

const stateArg = process.argv.find((a) => a.startsWith("--state="));
const STATE_CODE = stateArg ? stateArg.slice("--state=".length).toUpperCase() : "CO";
const STATE_NAME = STATE_NAMES[STATE_CODE];
const CONFIG = STATE_CONFIG[STATE_CODE];
if (!CONFIG) {
  console.error(`Unknown --state=${STATE_CODE}. Known states: ${Object.keys(STATE_CONFIG).join(", ")}`);
  process.exit(1);
}

const CITATIONS_CSV = path.join(__dirname, "..", "..", "lease-clause-library", "citations", `lease-clause-citations-${STATE_CODE}.csv`);
const STATE_FILE = path.join(__dirname, "state", `${STATE_CODE}.json`);

const LEGISCAN_API_KEY = process.env.LEGISCAN_API_KEY;
const RESEND_API_KEY = process.env.RESEND_API_KEY;
const ALERT_EMAIL_TO = process.env.ALERT_EMAIL_TO;

const DRY_RUN = process.argv.includes("--dry-run");
const VERBOSE = process.argv.includes("--verbose");
const SEED_BASELINE = process.argv.includes("--seed-baseline");
const RESUME = process.argv.includes("--resume");

// ---------- minimal RFC4180 CSV parser (no dependency needed) ----------

function parseCsv(text) {
  const rows = [];
  let row = [];
  let field = "";
  let inQuotes = false;
  let i = 0;
  const len = text.length;

  function pushField() {
    row.push(field);
    field = "";
  }
  function pushRow() {
    pushField();
    rows.push(row);
    row = [];
  }

  while (i < len) {
    const c = text[i];
    if (inQuotes) {
      if (c === '"') {
        if (text[i + 1] === '"') {
          field += '"';
          i += 2;
        } else {
          inQuotes = false;
          i += 1;
        }
      } else {
        field += c;
        i += 1;
      }
    } else if (c === '"') {
      inQuotes = true;
      i += 1;
    } else if (c === ",") {
      pushField();
      i += 1;
    } else if (c === "\r") {
      if (text[i + 1] === "\n") {
        pushRow();
        i += 2;
      } else {
        pushRow();
        i += 1;
      }
    } else if (c === "\n") {
      pushRow();
      i += 1;
    } else {
      field += c;
      i += 1;
    }
  }
  if (field.length > 0 || row.length > 0) pushRow();
  if (rows.length && rows[rows.length - 1].length === 1 && rows[rows.length - 1][0] === "") rows.pop();
  return rows;
}

function readCitationsRows() {
  const rows = parseCsv(fs.readFileSync(CITATIONS_CSV, "utf8"));
  const header = rows[0];
  const idx = (name) => header.indexOf(name);
  return rows.slice(1).map((r) => ({
    clauseId: r[idx("clause_id")],
    citation: r[idx("citation")],
    citationStatus: r[idx("citation_status")],
  }));
}

// ---------- section-number extraction ----------
//
// Extraction pattern, admin-code/K.A.R.-style strip patterns, and a small
// hand-curated alias list (for citations that abbreviate a shared prefix,
// e.g. a slash-separated list) all come from the active state's entry in
// stateConfig.js -- see that file for why each state needs its own pattern.

function extractSections(citationText) {
  if (!citationText) return [];
  let text = citationText;
  for (const strip of CONFIG.stripPatterns || []) {
    text = text.replace(strip, "");
  }
  // A state whose citations can't be reduced to a bare section number (CA:
  // the same number exists in several codes) supplies its own extractor.
  if (CONFIG.extractSections) return [...new Set(CONFIG.extractSections(text))];
  const matches = text.match(CONFIG.sectionPattern) || [];
  return [...new Set(matches)];
}

// Build { sectionNumber: Set<clauseId> } across all monitorable rows.
function buildSectionMap(rows) {
  const map = new Map();
  const MONITORABLE = new Set(["CITED", "PARTIAL"]);
  const aliases = CONFIG.extraSectionAliases || {};

  function addSection(section, clauseId) {
    if (!map.has(section)) map.set(section, new Set());
    map.get(section).add(clauseId);
  }

  rows.forEach((row) => {
    if (!MONITORABLE.has(row.citationStatus)) return;
    extractSections(row.citation).forEach((section) => addSection(section, row.clauseId));
    (aliases[row.clauseId] || []).forEach((section) => addSection(section, row.clauseId));
  });
  return map;
}

// ---------- non-statute references (CFR, federal USC, case law / agency guidance) ----------
//
// A handful of rows in most states cite something other than a plain statute
// section -- found by grepping each state's own citations file for CFR/
// U.S.C./case-law/agency-guidance markers. Each kind needs a genuinely
// different monitoring approach, so these are short, hand-curated lists per
// state (same "read it, don't regex-guess it" discipline as the citation
// extraction itself), not a generic multi-format citation parser -- a
// handful of rows per state doesn't justify one.
//
// - CFR sections: automatable for real. eCFR.gov's public versioner API
//   (no key needed) returns every amendment date for a section.
// - Select federal statutes: automatable by reusing LegiScan against
//   Congress (state=US) instead of a state legislature.
// - Case law and HUD sub-regulatory guidance: NOT automatable for free.
//   "Is this case still good law" is the actual paid feature of Westlaw
//   KeyCite / Lexis Shepard's -- free tools like CourtListener only give raw
//   citation counts, too noisy to trust as a real signal. These get a
//   periodic manual-recheck REMINDER instead of a detection attempt, and the
//   report/email must never present a reminder as if it were a real finding.
const CFR_CHECKS = CONFIG.cfrChecks || [];
const FEDERAL_STATUTE_CHECKS = CONFIG.federalStatuteChecks || [];
const MANUAL_RECHECK_ITEMS = CONFIG.manualRecheckItems || [];
// Official-source checks (added 2026-11-21 for the territories, which LegiScan
// doesn't cover): each reads an official website directly; see
// officialSources.js. A jurisdiction with `legiscanSections: false` skips the
// LegiScan section search, since LegiScan has none of its bills.
const SOURCE_CHECKS = CONFIG.sourceChecks || [];
const LEGISCAN_SECTIONS = CONFIG.legiscanSections !== false;
const MANUAL_RECHECK_INTERVAL_DAYS = 180;
// Every request gets a timeout (added 2026-09-28). Without one, a single hung
// LegiScan request left North Carolina's first dry-run stalled indefinitely.
// A timed-out request throws like any other failed check, so it's counted as
// an errored check (and an all-errored run still fails loudly).
const FETCH_TIMEOUT_MS = 30000;
// LegiScan's rate limit from 2026-10-01 was documented as about 2 requests a
// second, but Colorado's 2026-10-01 run got HTTP 429 on 15 of 37 searches at
// 600 ms spacing with no other workflow running. So: one call a second, and a
// 429 or 503 is retried with backoff (honoring Retry-After) before it counts
// as an errored check.
const LEGISCAN_MIN_INTERVAL_MS = 1000;
const LEGISCAN_RETRY_DELAYS_MS = [2000, 5000, 15000, 30000];
let lastLegiscanCall = 0;
let legiscanCalls = 0;

// Set once when the run has to stop asking LegiScan: { reason, until }.
let pause = null;
const RUN_STARTED = Date.now();
// The workflow stops a run at 60 minutes, losing everything it found (Kansas,
// 2026-12-04), so stop before that. LEGISCAN_MAX_MINUTES is for testing.
const MAX_RUN_MS = Number(process.env.LEGISCAN_MAX_MINUTES || 45) * 60_000;
const LIMIT_REACHED = /exceeded maximum query count/i;
class PausedError extends Error {}
function pauseRun(reason) {
  const d = new Date();
  const until = reason === "limit" ? new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + 1, 1)) : new Date(d.getTime() + 86_400_000);
  pause ||= { reason, until: until.toISOString().slice(0, 10) };
  throw new PausedError(reason === "limit" ? "LegiScan's monthly limit is used up" : "out of time for this run");
}
// LegiScan's answer, checked: the limit running out pauses the run.
function checkAnswer(data, what) {
  if (data.status === "OK") return;
  const message = data.alert?.message || `unexpected LegiScan response for ${what}`;
  if (LIMIT_REACHED.test(message)) pauseRun("limit");
  throw new Error(message);
}

async function legiscanFetch(url) {
  if (Date.now() - RUN_STARTED > MAX_RUN_MS) pauseRun("time");
  for (let attempt = 0; ; attempt++) {
    const wait = lastLegiscanCall + LEGISCAN_MIN_INTERVAL_MS - Date.now();
    if (wait > 0) await new Promise((r) => setTimeout(r, wait));
    lastLegiscanCall = Date.now();
    legiscanCalls++;
    const res = await fetch(url, { signal: AbortSignal.timeout(FETCH_TIMEOUT_MS) });
    if ((res.status !== 429 && res.status !== 503) || attempt >= LEGISCAN_RETRY_DELAYS_MS.length) return res;
    const retryAfter = Number(res.headers.get("retry-after"));
    const delay = Number.isFinite(retryAfter) && retryAfter > 0 ? retryAfter * 1000 : LEGISCAN_RETRY_DELAYS_MS[attempt];
    console.log(`  LegiScan HTTP ${res.status}; retrying in ${Math.round(delay / 1000)}s`);
    await new Promise((r) => setTimeout(r, delay));
    lastLegiscanCall = Date.now();
  }
}
// Bills recorded before 2026-09-29 carry no change marker. On the first run
// after the upgrade, one whose last action is on or after this date is
// fetched once, in case it was enacted after it was first seen.
const LEGACY_RECHECK_FROM = "2026-09-01";

// ---------- eCFR ----------

async function ecfrLastAmended(title, section) {
  const url = `https://www.ecfr.gov/api/versioner/v1/versions/title-${title}.json?section=${section}`;
  const res = await fetch(url, { signal: AbortSignal.timeout(FETCH_TIMEOUT_MS) });
  if (!res.ok) throw new Error(`eCFR versions lookup failed for ${title} CFR ${section}: HTTP ${res.status}`);
  const data = await res.json();
  if (VERBOSE) {
    console.log(`\n--- raw eCFR versions(${title} CFR ${section}) ---`);
    console.log(JSON.stringify(data, null, 2));
  }
  const versions = data.content_versions || [];
  if (versions.length === 0) throw new Error(`eCFR returned no versions for ${title} CFR ${section}`);
  // Versions are returned oldest-first; the last entry is the most recent amendment.
  return versions[versions.length - 1].amendment_date;
}

// ---------- LegiScan ----------

async function legiscanSearch(section, jurisdiction = STATE_CODE) {
  // year=1 = all years. LegiScan's getSearch defaults to the CURRENT session
  // only if year is omitted -- confirmed empirically 2026-09-14: searching
  // "38-12-105"/"38-12-103" with no year param returned 0 hits, hiding
  // SB21-173 and HB25-1249 entirely. Without this, the tool could only ever
  // notice a change in the exact session it happened to run during.
  // Most states search the bare section number; a state with its own
  // `buildQuery` (CA) turns its section key into a narrower boolean query.
  const query = jurisdiction === STATE_CODE && CONFIG.buildQuery ? CONFIG.buildQuery(section) : section;
  const url = `https://api.legiscan.com/?key=${LEGISCAN_API_KEY}&op=getSearch&state=${jurisdiction}&year=1&query=${encodeURIComponent(query)}`;
  const res = await legiscanFetch(url);
  if (!res.ok) throw new Error(`LegiScan search failed for ${section}: HTTP ${res.status}`);
  const data = await res.json();
  if (VERBOSE) {
    console.log(`\n--- raw getSearch(${section}) ---`);
    console.log(JSON.stringify(data, null, 2));
  }
  checkAnswer(data, `${section}`);
  const result = data.searchresult || {};
  return Object.keys(result)
    .filter((k) => k !== "summary")
    .map((k) => result[k]);
}

// Subject watch (added 2026-11-20): new laws on subjects the library may not
// cite yet. The section checks above only see bills that touch a section the
// citations file already names, so a brand-new landlord-tenant law in a new
// section would pass unnoticed. This runs a subject query (CONFIG.subjectWatch)
// and pages through the results. It deliberately passes year=3 ("recent"), not
// year=1: an all-years subject search returns thousands of old bills, and only
// new activity matters here (the section searches keep year=1).
async function legiscanSubjectSearch(query, page) {
  const url = `https://api.legiscan.com/?key=${LEGISCAN_API_KEY}&op=getSearch&state=${STATE_CODE}&year=3&page=${page}&query=${encodeURIComponent(query)}`;
  const res = await legiscanFetch(url);
  if (!res.ok) throw new Error(`LegiScan subject search failed for "${query}" page ${page}: HTTP ${res.status}`);
  const data = await res.json();
  if (VERBOSE) {
    console.log(`\n--- raw getSearch(subject "${query}", page ${page}) ---`);
    console.log(JSON.stringify(data, null, 2));
  }
  checkAnswer(data, `subject "${query}"`);
  const result = data.searchresult || {};
  const summary = result.summary || {};
  const hits = Object.keys(result)
    .filter((k) => k !== "summary")
    .map((k) => result[k]);
  return { hits, pageTotal: Number(summary.page_total) || 1 };
}

// A last action that may mean the bill became law; only these get a getBill call.
const ENACTMENT_HINT = /sign|chapter|act no|public act|became law|enact|approved by (the )?governor|effective without|law without|session law/i;

// One bill often matches many of a state's sections: fetch it once a run
// (2026-12-16; failed fetches aren't kept, so a later section tries again).
const billCache = new Map();
async function legiscanGetBill(billId) {
  if (billCache.has(billId)) return billCache.get(billId);
  const url = `https://api.legiscan.com/?key=${LEGISCAN_API_KEY}&op=getBill&id=${billId}`;
  const res = await legiscanFetch(url);
  if (!res.ok) throw new Error(`LegiScan getBill failed for ${billId}: HTTP ${res.status}`);
  const data = await res.json();
  if (VERBOSE) {
    console.log(`\n--- raw getBill(${billId}) ---`);
    console.log(JSON.stringify(data, null, 2));
  }
  checkAnswer(data, `bill ${billId}`);
  billCache.set(billId, data.bill);
  return data.bill;
}

// LegiScan status codes: 1 Introduced, 2 Engrossed, 3 Enrolled, 4 Passed, 5 Vetoed, 6 Failed/Dead.
// Treat Enrolled or Passed as "real enough to flag" -- matches this project's own
// "a bill is not evidence of enactment, check enrolled/enacted text" rule.
const ENACTED_STATUSES = new Set([3, 4]);
// Final: nothing more to watch. Enrolled counts as final because it has
// already been flagged; Vetoed and Failed end the bill.
const FINAL_STATUSES = new Set([3, 4, 5, 6]);
// What tells us a bill changed since we last looked: LegiScan's change_hash,
// or the last-action date if a result has no hash.
const changeMarker = (c) => c.change_hash || c.last_action_date || "";

// ---------- state (what we've already flagged, so we don't re-flag forever) ----------

let STATE_IS_NEW = false;
function loadState() {
  if (!fs.existsSync(STATE_FILE)) STATE_IS_NEW = true;
  try {
    const state = JSON.parse(fs.readFileSync(STATE_FILE, "utf8"));
    state.sections ||= {};
    state.federalSections ||= {};
    state.cfr ||= {};
    state.manualRecheck ||= {};
    state.subjects ||= {};
    state.sources ||= {};
    return state;
  } catch {
    return { sections: {}, federalSections: {}, cfr: {}, manualRecheck: {}, subjects: {}, sources: {} };
  }
}

function saveState(state) {
  fs.mkdirSync(path.dirname(STATE_FILE), { recursive: true });
  fs.writeFileSync(STATE_FILE, JSON.stringify(state, null, 2) + "\n");
}

// ---------- email ----------

// LegiScan data is licensed CC BY 4.0; every email credits it.
const ATTRIBUTION = `<p style="color:#666;font-size:12px">Legislative data from <a href="https://legiscan.com">LegiScan</a>, licensed under <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>. Federal regulation data from eCFR.gov.</p>`;

async function sendEmail(subject, html) {
  const res = await fetch("https://api.resend.com/emails", {
    signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
    method: "POST",
    headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from: "Steinoak Legal Watch <onboarding@resend.dev>", to: [ALERT_EMAIL_TO], subject, html }),
  });
  if (!res.ok) throw new Error(`Resend send failed: HTTP ${res.status} - ${await res.text()}`);
}

// Sent by the workflow when a run fails, in place of GitHub's own failure
// emails (turned off 2026-09-29 so everything arrives at the alert address).
async function sendFailureNotice() {
  const runUrl = process.env.GITHUB_RUN_ID
    ? `${process.env.GITHUB_SERVER_URL}/${process.env.GITHUB_REPOSITORY}/actions/runs/${process.env.GITHUB_RUN_ID}`
    : null;
  const html = `<p>The ${STATE_NAME} legal-watch run failed, so this check for ${STATE_NAME} did not complete and nothing was recorded.</p>${runUrl ? `<p>Run log: <a href="${runUrl}">${runUrl}</a></p>` : ""}<p>Common causes: LegiScan or eCFR is down, or the API key changed. Ask Claude Code to look at the run log.</p>`;
  await sendEmail(`[Steinoak] Legal watch failed: ${STATE_NAME}`, html);
}

// Sent by the run itself when some checks errored but not all (added
// 2026-10-01): the run still saves state for the checks that worked, so it
// doesn't fail, but the unchecked sections must not pass silently.
async function sendPartialNotice(unchecked) {
  const runUrl = process.env.GITHUB_RUN_ID
    ? `${process.env.GITHUB_SERVER_URL}/${process.env.GITHUB_REPOSITORY}/actions/runs/${process.env.GITHUB_RUN_ID}`
    : null;
  const html = `<p>The ${STATE_NAME} legal-watch run finished, but ${unchecked.length} check(s) failed and were not done: ${unchecked.map((u) => `<b>${u}</b>`).join(", ")}.</p><p>Everything else was checked and recorded. The failed ones keep their previous state and are tried again on the next run; a manual re-run now is safe.</p>${runUrl ? `<p>Run log: <a href="${runUrl}">${runUrl}</a></p>` : ""}<p>Ask Claude Code to look at the run log.</p>`;
  await sendEmail(`[Steinoak] Legal watch incomplete: ${STATE_NAME} (${unchecked.length} check(s) failed)`, html);
}

// A state's first check records bills without alerting, so a search that never
// matches anything would look fine. Say so once instead (2026-12-16).
async function sendNothingFoundNotice(count) {
  const html = `<p>The first ${STATE_NAME} legal-watch run searched ${count} statute sections and found no bill at all for any of them. That usually means the search is worded in a way LegiScan doesn't match, so ${STATE_NAME} may not really be watched.</p><p>Ask Claude Code to check ${STATE_NAME}'s search in stateConfig.js.</p>${ATTRIBUTION}`;
  await sendEmail(`[Steinoak] Legal watch needs a look: ${STATE_NAME} found no bills`, html);
}

// The limit ran out partway: not a failure, and nothing for anyone to do.
async function sendPausedNotice({ until, left }) {
  const day = new Date(`${until}T00:00:00Z`).toLocaleDateString("en-US", { timeZone: "UTC", month: "long", day: "numeric", year: "numeric" });
  const html = `<p>LegiScan's monthly search limit is used up, so the ${STATE_NAME} legal watch paused with ${left.length} check(s) left. Everything checked before that is saved.</p><p>It finishes by itself after the limit resets on ${day}. You don't need to do anything.</p>${ATTRIBUTION}`;
  await sendEmail(`[Steinoak] Legal watch paused until ${day}: ${STATE_NAME}`, html);
}

async function sendAlertEmail({ billFindings = [], cfrFindings = [], reminders = [], subjectFindings = [], sourceFindings = [] }) {
  const sections = [];

  if (sourceFindings.length > 0) {
    const lines = sourceFindings.map((f) => {
      const what = f.previous !== undefined ? `changed from <b>${f.previous || "(nothing recorded)"}</b> to <b>${f.item.text}</b>` : f.item.text;
      const ids = [...(f.item.clauseIds || [])];
      const affects = ids.length ? ` (affects: ${ids.slice(0, 8).join(", ")}${ids.length > 8 ? ` and ${ids.length - 8} more` : ""})` : "";
      const why = f.item.why ? ` <i>${f.item.why}</i>` : "";
      return `<li><b>${f.check.label}</b>: ${what}${affects}.${why}${f.item.url ? ` <a href="${f.item.url}">Source</a>` : ""}</li>`;
    });
    sections.push(
      `<h3>Changes on official sites</h3><p>Read directly from the official websites (LegiScan doesn't cover this jurisdiction). Each is new since the last run; check what it changes before touching a clause.</p><ul>${lines.join("")}</ul>`,
    );
  }

  if (subjectFindings.length > 0) {
    const lines = subjectFindings.map(
      (f) =>
        `<li><a href="${f.bill.url}">${f.bill.bill_number}</a>: ${f.bill.title || f.bill.last_action}. Status: ${f.statusLabel}. Last action ${f.bill.last_action_date}: ${f.bill.last_action}. (Matched subject search: ${f.query})</li>`,
    );
    sections.push(
      `<h3>New laws on landlord-tenant subjects (subject watch)</h3><p>These bills became law but touch no section the citations file names. Check whether each one creates a new rule the library should answer, or changes a topic under a section it doesn't cite yet.</p><ul>${lines.join("")}</ul>`,
    );
  }

  if (billFindings.length > 0) {
    const lines = billFindings.map(
      (f) =>
        `<li><b>${f.section}</b> (${f.jurisdiction}, affects: ${[...f.clauseIds].join(", ")}) — <a href="${f.bill.url}">${f.bill.bill_number}</a>: ${f.bill.title || f.bill.last_action}. Status: ${f.statusLabel}. Last action ${f.bill.last_action_date}: ${f.bill.last_action}.</li>`,
    );
    sections.push(`<h3>Possible law changes (LegiScan)</h3><ul>${lines.join("")}</ul>`);
  }

  if (cfrFindings.length > 0) {
    const lines = cfrFindings.map(
      (f) => `<li><b>${f.title} CFR ${f.section}</b> (affects: ${[...f.clauseIds].join(", ")}) — amended ${f.lastAmended}.</li>`,
    );
    sections.push(`<h3>Possible federal regulation changes (eCFR)</h3><ul>${lines.join("")}</ul>`);
  }

  if (reminders.length > 0) {
    const lines = reminders.map(
      (r) => `<li><b>${r.label}</b> (affects: ${r.clauseIds.join(", ")}) — no automated check exists for this; time to look again.</li>`,
    );
    sections.push(
      `<h3>Due for manual recheck (not an automated finding)</h3><p>These are case-law and agency-guidance citations with no reliable free automated signal -- "is this case still good law" is a paid Westlaw/Lexis feature. This is just a periodic nudge, not a detected change.</p><ul>${lines.join("")}</ul>`,
    );
  }

  const totalRealFindings = billFindings.length + cfrFindings.length + subjectFindings.length + sourceFindings.length;
  const html = `<p>${STATE_NAME} lease-clause legal watch -- verify anything below against primary text before touching a clause; nothing here is a verified finding.</p>${sections.join("")}<p><i>See lease-clause-citations-${STATE_CODE}.csv for what each clause currently asserts.</i></p>${ATTRIBUTION}`;

  await sendEmail(
    totalRealFindings > 0
      ? `[Steinoak] ${totalRealFindings} possible ${STATE_NAME} law change${totalRealFindings === 1 ? "" : "s"} to review`
      : `[Steinoak] ${reminders.length} ${STATE_NAME} citation${reminders.length === 1 ? "" : "s"} due for manual recheck`,
    html,
  );
}

// ---------- main ----------

async function main() {
  if (process.argv.includes("--notify-failure")) {
    if (!RESEND_API_KEY || !ALERT_EMAIL_TO) {
      console.error("Missing RESEND_API_KEY or ALERT_EMAIL_TO");
      process.exit(1);
    }
    await sendFailureNotice();
    console.log(`Failure notice sent to ${ALERT_EMAIL_TO}.`);
    return;
  }
  if (process.argv.includes("--test-email")) {
    if (!RESEND_API_KEY || !ALERT_EMAIL_TO) {
      console.error("Missing RESEND_API_KEY or ALERT_EMAIL_TO");
      process.exit(1);
    }
    await sendAlertEmail({
      billFindings: [
        {
          section: "TEST-SECTION",
          jurisdiction: STATE_CODE,
          clauseIds: new Set(["test-clause"]),
          bill: {
            bill_number: "TEST-0001",
            title: `This is a test email from the ${STATE_NAME} legal-watch workflow, not a real finding.`,
            url: "https://legiscan.com/",
            last_action: "Test run",
            last_action_date: new Date().toISOString().slice(0, 10),
          },
          statusLabel: "Test",
        },
      ],
    });
    console.log(`Test email sent to ${ALERT_EMAIL_TO}.`);
    return;
  }

  const needsLegiscan = LEGISCAN_SECTIONS || FEDERAL_STATUTE_CHECKS.length > 0 || CONFIG.subjectWatch;
  if (needsLegiscan && !LEGISCAN_API_KEY) {
    console.error("Missing LEGISCAN_API_KEY");
    process.exit(1);
  }

  const rows = readCitationsRows();
  const sectionMap = buildSectionMap(rows);
  const state = loadState();
  if (RESUME && !state.paused) {
    console.log(`${STATE_NAME} isn't paused; nothing to finish.`);
    return;
  }
  // A resumed run does only what the paused one left. A full run replaces it.
  const onlyLeft = RESUME ? new Set(state.paused.left) : null;
  const left = [];

  let checksAttempted = 0;
  let checksErrored = 0;

  // ---- stream 1: state statute sections, via LegiScan ----

  if (LEGISCAN_SECTIONS) console.log(`Checking ${sectionMap.size} distinct ${STATE_NAME} statute sections cited by ${STATE_CODE} clauses...`);
  const billFindings = [];

  let legiscanAttempted = 0;
  let legiscanErrored = 0;
  const unchecked = [];

  async function checkLegiscanSection(section, clauseIds, jurisdiction, stateBucket) {
    const key = `${jurisdiction} ${section}`;
    if (onlyLeft && !onlyLeft.has(key)) return;
    if (pause) {
      left.push(key);
      return;
    }
    checksAttempted++;
    // A section never checked before seeds itself: record, don't flag.
    const seeding = !stateBucket[section];
    const seen = stateBucket[section] || { billIds: [] };
    // `pending` (added 2026-09-29): bill id -> change marker, for bills not yet final.
    // Its absence means this section was recorded by the older script.
    const legacy = !seeding && !seen.pending;
    seen.pending ||= {};
    let candidates;
    legiscanAttempted++;
    try {
      candidates = await legiscanSearch(section, jurisdiction);
    } catch (err) {
      if (err instanceof PausedError) {
        left.push(key);
        return;
      }
      console.error(`  [${jurisdiction}] ${section}: search error - ${err.message}`);
      checksErrored++;
      legiscanErrored++;
      unchecked.push(`${jurisdiction} ${section}`);
      return;
    }

    // Only look closely at reasonably relevant hits -- LegiScan returns a
    // relevance score; low-relevance matches are usually noise (the section
    // number appearing incidentally in unrelated bill text).
    const relevant = candidates.filter((c) => Number(c.relevance) >= 50);
    if (VERBOSE) console.log(`  [${jurisdiction}] ${section}: ${candidates.length} raw hits, ${relevant.length} relevant`);

    for (const candidate of relevant) {
      const id = candidate.bill_id;
      const marker = changeMarker(candidate);
      const known = seen.billIds.includes(id);
      if (known) {
        if (legacy) {
          // Recorded by the older script, which kept no status. Fetch once only
          // if it has moved recently; otherwise just start tracking its marker.
          if (!(candidate.last_action_date && candidate.last_action_date >= LEGACY_RECHECK_FROM)) {
            seen.pending[id] = marker;
            continue;
          }
        } else if (!(id in seen.pending)) {
          continue; // final: already flagged, vetoed or failed
        } else if (seen.pending[id] === marker) {
          continue; // pending and unchanged since last look
        }
      }

      // A section's first run only records, and the search already gives the
      // change marker, so it costs no getBill (2026-12-16: fetching every bill
      // of every new section used up November's and December's query limits).
      // The bill is fetched if it moves later, and enacted ones flagged then.
      if (seeding) {
        if (!known) seen.billIds.push(id);
        seen.pending[id] = marker;
        continue;
      }

      let bill;
      try {
        bill = await legiscanGetBill(id);
      } catch (err) {
        if (err instanceof PausedError) {
          left.push(key); // the bills already looked at are recorded; the rest wait
          return;
        }
        console.error(`  [${jurisdiction}] ${section}: getBill error for ${id} - ${err.message}`);
        unchecked.push(`${jurisdiction} ${section} (bill ${id})`);
        continue;
      }
      if (!bill) continue;

      if (ENACTED_STATUSES.has(Number(bill.status))) {
        billFindings.push({
          section,
          jurisdiction,
          clauseIds,
          bill: {
            bill_id: bill.bill_id,
            bill_number: bill.bill_number,
            title: bill.title,
            url: bill.url,
            last_action: bill.status_date ? bill.last_action : candidate.last_action,
            last_action_date: bill.last_action_date || candidate.last_action_date,
          },
          statusLabel: Number(bill.status) === 4 ? "Passed" : "Enrolled",
        });
      }

      if (!known) seen.billIds.push(id);
      if (FINAL_STATUSES.has(Number(bill.status))) delete seen.pending[id];
      else seen.pending[id] = marker;
    }

    stateBucket[section] = seen;
  }

  if (LEGISCAN_SECTIONS) {
    for (const [section, clauseIds] of sectionMap) {
      await checkLegiscanSection(section, clauseIds, STATE_CODE, state.sections);
    }
  } else {
    console.log(`  (skipped: LegiScan doesn't cover ${STATE_NAME}; the official-source checks below stand in for it)`);
  }

  // ---- stream 2: the one federal statute citation, via LegiScan against Congress ----

  console.log(`\nChecking ${FEDERAL_STATUTE_CHECKS.length} federal statute section(s) via LegiScan (state=US)...`);
  for (const { section, clauseIds } of FEDERAL_STATUTE_CHECKS) {
    await checkLegiscanSection(section, new Set(clauseIds), "US", state.federalSections);
  }

  // ---- stream 2b: subject watch, new laws on subjects not yet cited (added 2026-11-20) ----

  const subjectFindings = [];
  const SUBJECT_WATCH = CONFIG.subjectWatch || null;
  if (SUBJECT_WATCH) {
    // Bills the section checks already follow are left to them.
    const sectionBills = new Set(Object.values(state.sections).flatMap((s) => s.billIds || []));
    const maxPages = SUBJECT_WATCH.maxPages || 10;
    for (const query of SUBJECT_WATCH.queries) {
      const key = `subject ${query}`;
      if (onlyLeft && !onlyLeft.has(key)) continue;
      if (pause) {
        left.push(key);
        continue;
      }
      checksAttempted++;
      const seeding = !state.subjects[query];
      const bucket = state.subjects[query] || { seen: {}, flagged: [] };
      let page = 1;
      let pageTotal = 1;
      let failed = false;
      const hits = [];
      do {
        legiscanAttempted++;
        try {
          const r = await legiscanSubjectSearch(query, page);
          hits.push(...r.hits);
          pageTotal = r.pageTotal;
        } catch (err) {
          failed = true;
          if (err instanceof PausedError) {
            left.push(key);
            break;
          }
          console.error(`  [subject] "${query}" page ${page}: search error - ${err.message}`);
          checksErrored++;
          legiscanErrored++;
          unchecked.push(`subject "${query}"`);
          break;
        }
        page++;
      } while (page <= Math.min(pageTotal, maxPages));
      if (failed) continue; // leave the bucket as it was; the next run retries
      if (pageTotal > maxPages) console.log(`  [subject] "${query}": ${pageTotal} pages, read the first ${maxPages} (most relevant first)`);

      const relevant = hits.filter((c) => Number(c.relevance) >= (SUBJECT_WATCH.minRelevance || 50));
      console.log(`  [subject] "${query}": ${hits.length} hit(s), ${relevant.length} relevant${seeding ? " (first run: recording, not flagging)" : ""}`);
      for (const c of relevant) {
        const id = String(c.bill_id);
        const marker = changeMarker(c);
        const changed = bucket.seen[id] !== marker;
        bucket.seen[id] = marker;
        if (seeding || !changed || bucket.flagged.includes(id) || sectionBills.has(c.bill_id)) continue;
        if (!ENACTMENT_HINT.test(c.last_action || "")) continue;
        let bill;
        try {
          bill = await legiscanGetBill(c.bill_id);
        } catch (err) {
          if (err instanceof PausedError) {
            delete bucket.seen[id];
            left.push(key);
            break;
          }
          console.error(`  [subject] getBill error for ${id} - ${err.message}`);
          unchecked.push(`subject "${query}" (bill ${id})`);
          delete bucket.seen[id]; // look again next run
          continue;
        }
        if (bill && ENACTED_STATUSES.has(Number(bill.status))) {
          bucket.flagged.push(id);
          subjectFindings.push({
            query,
            bill: {
              bill_number: bill.bill_number,
              title: bill.title,
              url: bill.url,
              last_action: bill.last_action || c.last_action,
              last_action_date: bill.last_action_date || c.last_action_date,
            },
            statusLabel: Number(bill.status) === 4 ? "Passed" : "Enrolled",
          });
        }
      }
      state.subjects[query] = bucket;
    }
  }

  // ---- stream 2c: official sources read directly (added 2026-11-21) ----

  const sourceFindings = [];
  // The paused run already did the checks that don't use LegiScan.
  const sourceChecks = RESUME ? [] : SOURCE_CHECKS;
  const cfrChecks = RESUME ? [] : CFR_CHECKS;
  if (sourceChecks.length) console.log(`\nChecking ${sourceChecks.length} official-source check(s)...`);
  for (const check of sourceChecks) {
    checksAttempted++;
    let items;
    // `memory` is the check's own state between runs (e.g. bills it is
    // following); it is saved only when the check succeeds.
    const memory = JSON.parse(JSON.stringify(state.sources[check.id]?.memory || {}));
    try {
      items = await check.run({ sectionMap, verbose: VERBOSE, memory });
    } catch (err) {
      console.error(`  [source] ${check.label}: error - ${err.message}`);
      checksErrored++;
      unchecked.push(check.label);
      continue;
    }
    // A page that parses to nothing has most likely changed its layout; that
    // must not pass as "nothing new".
    if (!Array.isArray(items) || items.length === 0) {
      console.error(`  [source] ${check.label}: parsed no items (has the page changed?)`);
      checksErrored++;
      unchecked.push(`${check.label} (the page parsed to nothing; its layout may have changed)`);
      continue;
    }
    const seeding = !state.sources[check.id];
    const bucket = state.sources[check.id] || { seen: [] };
    const seen = new Set(bucket.seen);
    const previous = bucket.seen[bucket.seen.length - 1];
    let fresh = 0;
    for (const item of items) {
      if (seen.has(item.key)) continue;
      fresh++;
      if (!seeding && item.relevant !== false) {
        sourceFindings.push({ check, item, previous: check.kind === "value" ? previous : undefined });
      }
      seen.add(item.key);
      bucket.seen.push(item.key);
    }
    if (check.kind === "value") bucket.seen = bucket.seen.slice(-20);
    if (Object.keys(memory).length) bucket.memory = memory;
    state.sources[check.id] = bucket;
    console.log(`  [source] ${check.label}: ${items.length} item(s), ${fresh} new${seeding ? " (first run: recording, not flagging)" : ""}`);
  }

  // ---- stream 3: federal regulation citations, via eCFR ----

  console.log(`\nChecking ${cfrChecks.length} CFR section(s) via eCFR...`);
  const cfrFindings = [];
  for (const { title, section, clauseIds } of cfrChecks) {
    checksAttempted++;
    const key = `${title}-${section}`;
    let lastAmended;
    try {
      lastAmended = await ecfrLastAmended(title, section);
    } catch (err) {
      console.error(`  ${title} CFR ${section}: eCFR error - ${err.message}`);
      checksErrored++;
      unchecked.push(`${title} CFR ${section}`);
      continue;
    }
    const seenAmendment = state.cfr[key]?.lastSeenAmendment;
    if (seenAmendment && seenAmendment !== lastAmended) {
      cfrFindings.push({ title, section, clauseIds, lastAmended });
    }
    state.cfr[key] = { lastSeenAmendment: lastAmended };
  }

  // A run where every real check errored out is a broken run, not a clean
  // "all clear" -- fail loudly rather than silently reporting 0 findings and
  // writing state, which would look identical to a real clean check and give
  // false confidence (e.g. an expired/revoked LegiScan key, or an outage
  // affecting both LegiScan and eCFR).
  // Same for LegiScan on its own (added 2026-09-28): when the monthly query
  // limit ran out, every LegiScan search failed but the eCFR checks still
  // worked, so the run reported "success" having checked no statutes at all.
  // A jurisdiction LegiScan doesn't cover (legiscanSections: false) makes
  // only the one federal search there, so a LegiScan outage alone doesn't
  // void its run: the failed search is reported as unchecked instead.
  if (LEGISCAN_SECTIONS && legiscanAttempted > 0 && legiscanErrored === legiscanAttempted) {
    console.error(`\nAll ${legiscanAttempted} LegiScan search(es) failed -- treating this as a failed run, not a clean result. Not sending an email, not updating state.`);
    process.exit(1);
  }
  if (checksAttempted > 0 && checksErrored === checksAttempted) {
    console.error(`\nAll ${checksAttempted} check(s) failed -- treating this as a failed run, not a clean result. Not sending an email, not updating state.`);
    process.exit(1);
  }

  // ---- stream 4: case law / agency guidance -- no live check, just a periodic reminder ----

  const today = new Date().toISOString().slice(0, 10);
  const daysSince = (dateStr) => (Date.now() - new Date(dateStr).getTime()) / 86_400_000;
  const reminders = [];
  for (const item of RESUME ? [] : MANUAL_RECHECK_ITEMS) {
    const lastReminded = state.manualRecheck[item.id]?.lastReminded;
    if (!lastReminded || daysSince(lastReminded) >= MANUAL_RECHECK_INTERVAL_DAYS) {
      reminders.push(item);
      state.manualRecheck[item.id] = { lastReminded: today };
    }
  }

  // For the queue: the round this state was checked in, and the month's calls.
  const runDay = new Date().toISOString().slice(0, 10);
  if (!RESUME) state.round = roundOf(runDay);
  const before = state.calls?.month === monthOf(runDay) ? state.calls.n : 0;
  state.calls = { month: monthOf(runDay), n: before + legiscanCalls };

  if (pause) {
    state.paused = { ...pause, left };
    console.log(`\nPaused until ${pause.until} (${pause.reason === "limit" ? "LegiScan's monthly limit is used up" : "out of time for this run"}): ${left.length} check(s) left, finished by legal-watch-daily.yml.`);
  } else delete state.paused;

  console.log(
    `\n${billFindings.length + cfrFindings.length + subjectFindings.length + sourceFindings.length} real finding(s), ${reminders.length} manual-recheck reminder(s) (${checksErrored}/${checksAttempted} live checks errored):`,
  );
  billFindings.forEach((f) => console.log(`  [bill] ${f.jurisdiction} ${f.section} -> ${f.bill.bill_number} (${f.statusLabel}), affects: ${[...f.clauseIds].join(", ")}`));
  cfrFindings.forEach((f) => console.log(`  [cfr] ${f.title} CFR ${f.section} amended ${f.lastAmended}, affects: ${[...f.clauseIds].join(", ")}`));
  subjectFindings.forEach((f) => console.log(`  [subject] ${f.bill.bill_number} (${f.statusLabel}): ${f.bill.title}`));
  sourceFindings.forEach((f) => console.log(`  [source] ${f.check.label}: ${f.previous !== undefined ? `${f.previous} -> ` : ""}${f.item.text}`));
  reminders.forEach((r) => console.log(`  [reminder] ${r.label}`));

  if (DRY_RUN) {
    console.log("\n--dry-run: not sending email, not writing state.");
    return;
  }

  // Out of time needs no e-mail: it finishes the next day.
  async function tellPaused() {
    if (pause?.reason === "limit" && RESEND_API_KEY && ALERT_EMAIL_TO) await sendPausedNotice(state.paused);
  }

  async function checkFirstRun() {
    const done = Object.values(state.sections);
    const bills = new Set(done.flatMap((x) => x.billIds || [])).size;
    console.log(`${done.length} section(s) recorded so far, ${bills} distinct bill(s).`);
    if (!pause && done.length > 0 && bills === 0 && RESEND_API_KEY && ALERT_EMAIL_TO) await sendNothingFoundNotice(done.length);
  }

  if (SEED_BASELINE || STATE_IS_NEW) {
    if (STATE_IS_NEW && !SEED_BASELINE) console.log("\nFirst run for this state: seeding itself (recording, not emailing).");
    console.log(
      `\n--seed-baseline: recording ${billFindings.length} bill(s), ${cfrFindings.length} regulation amendment date(s), and ${reminders.length} manual-recheck item(s) as an already-known baseline. NOT emailing -- everything above predates this tool and is already reflected in the current clause library. Future runs will only alert on genuinely new activity from here.`,
    );
    saveState(state);
    await tellPaused();
    await checkFirstRun();
    return;
  }

  if (billFindings.length > 0 || cfrFindings.length > 0 || subjectFindings.length > 0 || sourceFindings.length > 0 || reminders.length > 0) {
    if (!RESEND_API_KEY || !ALERT_EMAIL_TO) {
      console.error("Findings/reminders exist but RESEND_API_KEY/ALERT_EMAIL_TO not set -- skipping email.");
    } else {
      await sendAlertEmail({ billFindings, cfrFindings, reminders, subjectFindings, sourceFindings });
      console.log("Alert email sent.");
    }
  }

  saveState(state);
  await tellPaused();
  if (RESUME) await checkFirstRun();

  if (unchecked.length > 0) {
    console.error(`\n${unchecked.length} check(s) not done this run: ${unchecked.join(", ")}`);
    if (!RESEND_API_KEY || !ALERT_EMAIL_TO) {
      console.error("RESEND_API_KEY/ALERT_EMAIL_TO not set -- skipping the incomplete-run notice.");
    } else {
      await sendPartialNotice(unchecked);
      console.log("Incomplete-run notice sent.");
    }
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
