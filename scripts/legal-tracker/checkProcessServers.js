// Monthly check of the Colorado process server list for the Legal Tracker
// (Taylor, 2026-12-03). The list comes from the NAPPS directory (National
// Association of Professional Process Servers, napps.org): its Colorado page
// links one page per city, and each city page lists the members there with
// their firm address, phones, email, website, services and counties served.
// Member ids (ProcessServers.aspx?id=N) appear only through the site's public
// ZIP search, so the script also runs one ZIP search covering Colorado
// (which gives each member's company) and, for a member not yet in the list,
// opens their page from the results to learn the id.
//
// Each run:
//   1. reads the state page, every city page and the ZIP search, one request
//      at a time, PAUSE_MS apart; it stops at the first 403, 429 or CAPTCHA;
//   2. rebuilds legal-tracker/research/process-servers-CO.csv (one row per
//      member) and process-servers-by-court-CO.csv (every court in
//      courts-CO.csv, linked to members through the counties each lists);
//   3. compares with the files as they were: members removed, members added,
//      and each changed field; writes both CSVs and a short change summary
//      (process-servers-CO-changes.txt);
//   4. emails the alert address when anything changed.
// Values are kept exactly as NAPPS lists them. NAPPS cuts long "Counties
// Served" text short (for example "Jefferso"), so counties_served holds only
// the entries that are whole Colorado county names; counties_as_listed keeps
// the text as shown. "State of COLORADO" sets statewide=Yes.
// Plain requests only: no changed user agent, nothing under /Members/, no login.
//
// Usage (from scripts/legal-tracker):
//   node checkProcessServers.js                    -- real run: writes the CSVs and summary, emails on a change
//   node checkProcessServers.js --dry-run          -- reads and diffs; writes and sends nothing
//   node checkProcessServers.js --from-dir=DIR     -- reads saved pages instead of the site
//                                                     (state-CO.html, city-*.html, zip-*-p*.html, member-*.html)
//   node checkProcessServers.js --notify-failure   -- emails a "this run failed" notice
//   --date=YYYY-MM-DD sets listed_on for new or changed rows (default: today, UTC).

const fs = require("fs");
const path = require("path");

const ROOT = path.join(__dirname, "..", "..");
const RESEARCH = path.join(ROOT, "legal-tracker", "research");
const MAIN_CSV = path.join(RESEARCH, "process-servers-CO.csv");
const COURT_CSV = path.join(RESEARCH, "process-servers-by-court-CO.csv");
const COURTS_CSV = path.join(RESEARCH, "courts-CO.csv");
const SUMMARY_FILE = path.join(RESEARCH, "process-servers-CO-changes.txt");

const BASE = "https://napps.org/";
const STATE_URL = `${BASE}process-server.aspx?State=CO`;
// One ZIP search covers Colorado: Fairplay (central Colorado), 260 miles,
// which reaches every corner of the state (and a little of its neighbors,
// whose rows are skipped).
const ZIP_CENTER = "80440";
const ZIP_RADIUS = "260";
const PAUSE_MS = 6000;
const FETCH_TIMEOUT_MS = 60000;

const DRY_RUN = process.argv.includes("--dry-run");
const FROM_DIR = (process.argv.find((a) => a.startsWith("--from-dir=")) || "").slice("--from-dir=".length) || null;
const TODAY = (process.argv.find((a) => a.startsWith("--date=")) || "").slice("--date=".length) || new Date().toISOString().slice(0, 10);
const { RESEND_API_KEY, ALERT_EMAIL_TO } = process.env;
const CREDIT = "Process server listings from NAPPS, napps.org.";

const MAIN_HEADER = ["napps_id", "name", "firm", "member_since", "counties_served", "statewide", "counties_as_listed", "mailing_address", "phone", "email", "website", "services", "cities_listed", "source_url", "listed_on"];
// Fields compared between runs (listed_on is the date of the read that gave
// the row its current values, so it isn't compared).
const COMPARED = MAIN_HEADER.filter((h) => h !== "listed_on" && h !== "napps_id");
const COURT_HEADER = ["court", "napps_id", "name", "why"];

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const escape = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

// ---------- CSV ----------

function parseCsv(text) {
  const rows = [];
  let row = [];
  let field = "";
  let q = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (q) {
      if (c === '"' && text[i + 1] === '"') (field += '"'), i++;
      else if (c === '"') q = false;
      else field += c;
    } else if (c === '"') q = true;
    else if (c === ",") row.push(field), (field = "");
    else if (c === "\n" || c === "\r") {
      if (c === "\r" && text[i + 1] === "\n") i++;
      row.push(field), rows.push(row), (row = []), (field = "");
    } else field += c;
  }
  if (field || row.length) row.push(field), rows.push(row);
  const [header, ...body] = rows;
  return body.filter((r) => r.length > 1 || r[0]).map((r) => Object.fromEntries(header.map((h, i) => [h, r[i] ?? ""])));
}

const csvField = (v) => (/[",\n\r]/.test(String(v)) ? `"${String(v).replace(/"/g, '""')}"` : String(v));
const toCsv = (header, rows) => [header, ...rows.map((r) => header.map((h) => r[h] ?? ""))].map((r) => r.map(csvField).join(",")).join("\n") + "\n";

// ---------- HTML ----------

function decode(s) {
  return s
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(+n))
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCharCode(parseInt(n, 16)))
    .replace(/&nbsp;/g, " ")
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&");
}
// Text of an HTML fragment: <br/> and </br> become line breaks, other tags go.
function text(fragment) {
  return decode(fragment.replace(/<\/?br\s*\/?>/gi, "\n").replace(/<[^>]*>/g, ""))
    .split("\n")
    .map((l) => l.replace(/\s+/g, " ").trim())
    .filter(Boolean);
}
const oneLine = (fragment) => text(fragment).join(" ");

function blocked(status, body) {
  if (status === 403 || status === 429) return `HTTP ${status}`;
  if (/captcha/i.test(body || "") && /g-recaptcha|hcaptcha|cf-chl|challenge-form/i.test(body)) return "CAPTCHA";
  return null;
}

// The city pages the state page links.
function cityLinks(html) {
  const seen = new Set();
  for (const m of html.matchAll(/href="(?:https?:\/\/(?:www\.)?napps\.org)?\/?(process-servers\/Colorado\/[^"#?]+)"/gi)) seen.add(m[1]);
  return [...seen].sort().map((p) => ({ url: BASE + p, city: decodeURIComponent(p.split("/").pop()) }));
}

// Each member listed on a city (or member) page.
function parseListings(html, pageCity) {
  const out = [];
  for (const block of html.split('class="panel panel-blue"').slice(1)) {
    const name = block.match(/<span class="membername">([\s\S]*?)<\/span>/);
    if (!name) continue;
    const field = (re) => {
      const m = block.match(re);
      return m ? m[1] : "";
    };
    const phones = [...field(/lblPhone_\d+">([\s\S]*?)<\/span>/).matchAll(/<a[^>]*>([\s\S]*?)<\/a>/g)].map((m) => oneLine(m[1]));
    out.push({
      pageCity,
      heading: oneLine(field(/Label4_\d+"[^>]*>([\s\S]*?)<\/span>/)),
      name: oneLine(name[1]),
      member_since: oneLine(field(/<b>Member Since:<\/b><\/td>\s*<td>([\s\S]*?)<\/td>/)),
      mailingLines: text(field(/lblAddress_\d+"><b>Mailing:<\/b><\/span>\s*<\/td>\s*<td>([\s\S]*?)<\/td>/)),
      phone: phones.length ? phones.join("; ") : oneLine(field(/lblPhone_\d+">([\s\S]*?)<\/span>/)),
      email: oneLine(field(/HplEmail_\d+"[^>]*>([\s\S]*?)<\/a>/)),
      website: oneLine(field(/HplWebsite_\d+"[^>]*>([\s\S]*?)<\/a>/)),
      services: oneLine(field(/<b>Services:<\/b><\/td>\s*<td>([\s\S]*?)<\/td>/)),
      countiesRaw: oneLine(field(/lblCountiesDisplay_\d+">([\s\S]*?)<\/span>/)),
      zip: (decode(field(/HiddenField1_\d+" value="([^"]*)"/)).match(/(\d{5})\s*$/) || [])[1] || "",
    });
  }
  return out;
}

// The ZIP search's result rows.
function parseGrid(html) {
  const rows = [];
  for (const m of html.matchAll(/<tr class="rg(?:Alt)?Row"[\s\S]*?<\/tr>/g)) {
    const target = (m[0].match(/__doPostBack\(&#39;([^&]*LinkButton1)&#39;/) || [])[1];
    const cells = [...m[0].matchAll(/<td[^>]*>([\s\S]*?)<\/td>/g)].map((c) => oneLine(c[1]));
    if (target && cells.length >= 6) rows.push({ target, name: cells[0], company: cells[1], since: cells[2], city: cells[3], state: cells[4], zip: cells[5] });
  }
  const info = html.match(/<strong>(\d+)<\/strong> items in <strong>(\d+)<\/strong> pages/);
  const next = html.match(/<button[^>]*name="([^"]*)"[^>]*onclick="javascript:__doPostBack[^>]*title="Next Page"/);
  return { rows, pages: info ? +info[2] : 1, next: next ? next[1] : null };
}

// The form fields a postback sends back.
function formFields(html) {
  const f = {};
  for (const m of html.matchAll(/<input[^>]*>/g)) {
    const name = m[0].match(/name="([^"]*)"/);
    if (!name) continue;
    const type = (m[0].match(/type="([^"]*)"/) || [])[1];
    if (["submit", "button", "image", "checkbox", "radio"].includes(type)) continue;
    f[decode(name[1])] = decode((m[0].match(/value="([^"]*)"/) || [])[1] || "");
  }
  return f;
}

// ---------- Counties ----------

function coloradoCounties() {
  const set = new Map();
  for (const c of parseCsv(fs.readFileSync(COURTS_CSV, "utf8"))) for (const n of c.counties_served.split("|").filter(Boolean)) set.set(n.toLowerCase(), n);
  return set;
}

// Whole Colorado county names in a "Counties Served" text, and whether it
// lists the whole state. A segment after another state's name ("NEW MEXICO:
// San Juan") is that state's; a "COLORADO:" prefix is dropped.
function readCounties(raw, counties) {
  const found = [];
  let statewide = false;
  for (let seg of raw.split(";")) {
    seg = seg.trim();
    if (/^states? of\b/i.test(seg)) {
      if (/\bcolorado\b/i.test(seg)) statewide = true;
      continue;
    }
    const prefix = seg.match(/^([A-Za-z ]+):\s*(.*)$/);
    if (prefix) {
      if (!/^colorado$/i.test(prefix[1].trim())) continue;
      seg = prefix[2];
    }
    for (const item of seg.split(",")) {
      const hit = counties.get(item.trim().replace(/\s+county$/i, "").toLowerCase());
      if (hit && !found.includes(hit)) found.push(hit);
    }
  }
  return { found, statewide };
}

// "Hartman, Jr., Larry" -> "Larry Hartman, Jr." (the ZIP search's order).
function firstLast(name) {
  const i = name.lastIndexOf(", ");
  return i < 0 ? name : `${name.slice(i + 2)} ${name.slice(0, i)}`;
}
const norm = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();

// ---------- Sources ----------

class LiveSource {
  constructor() {
    this.last = 0;
    this.cookies = new Map();
    this.requests = 0;
  }
  async request(url, form) {
    const wait = this.last + PAUSE_MS - Date.now();
    if (wait > 0) await sleep(wait);
    this.last = Date.now();
    this.requests++;
    const headers = {};
    if (this.cookies.size) headers.Cookie = [...this.cookies].map(([k, v]) => `${k}=${v}`).join("; ");
    if (form) headers["Content-Type"] = "application/x-www-form-urlencoded";
    const res = await fetch(url, { method: form ? "POST" : "GET", headers, body: form ? new URLSearchParams(form).toString() : undefined, redirect: "manual", signal: AbortSignal.timeout(FETCH_TIMEOUT_MS) });
    for (const c of res.headers.getSetCookie?.() || []) {
      const [kv] = c.split(";");
      const i = kv.indexOf("=");
      this.cookies.set(kv.slice(0, i).trim(), kv.slice(i + 1));
    }
    const body = await res.text();
    const why = blocked(res.status, body);
    if (why) throw new Error(`Stopped at ${url}: ${why} (no further requests made)`);
    const location = res.headers.get("location");
    if (res.status >= 400) throw new Error(`HTTP ${res.status} at ${url}`);
    return { status: res.status, body, location: location ? new URL(location, url).href : null };
  }
  // A page that must answer 200 (with a form, posted).
  async page(url, form) {
    const r = await this.request(url, form);
    if (r.status !== 200) throw new Error(`HTTP ${r.status} at ${url}${r.location ? ` (to ${r.location})` : ""}`);
    return r.body;
  }
  statePage() {
    return this.page(STATE_URL);
  }
  cityPage(link) {
    return this.page(link.url);
  }
  // Every result row of a ZIP search, each with the form fields its page
  // needs for opening the member.
  async zipSearch(zip, radius) {
    const start = await this.page(`${BASE}FindServer.aspx`);
    const post = await this.request(`${BASE}FindServer.aspx`, { ...formFields(start), __EVENTTARGET: "", __EVENTARGUMENT: "", "ctl00$ContentPlaceHolder1$txtZipCode": zip, "ctl00$ContentPlaceHolder1$txtRadius": radius, "ctl00$ContentPlaceHolder1$btnZipSearch": "Search" });
    if (!post.location || !/MembersByZip\.aspx/i.test(post.location)) throw new Error(`ZIP search didn't go to MembersByZip.aspx (HTTP ${post.status})`);
    let html = await this.page(post.location);
    // Sort by name first: in the default order (distance) rows with equal
    // distances move between pages, so paging can skip a member and repeat
    // another (seen 2026-12-03).
    const sort = html.match(/Grid\.Sort\([^)]*&#39;fullname&#39;\); return false;" title="Click here to sort" href="javascript:__doPostBack\(&#39;([^&]+)&#39;/);
    if (sort && parseGrid(html).pages > 1) html = await this.page(`${BASE}MembersByZip.aspx`, { ...formFields(html), __EVENTTARGET: sort[1], __EVENTARGUMENT: "" });
    const rows = [];
    for (let page = 1; ; page++) {
      const grid = parseGrid(html);
      const fields = formFields(html);
      rows.push(...grid.rows.map((r) => ({ ...r, fields })));
      if (!grid.next || page >= grid.pages) break;
      html = await this.page(`${BASE}MembersByZip.aspx`, { ...fields, __EVENTTARGET: grid.next, __EVENTARGUMENT: "" });
    }
    return rows;
  }
  async memberId(row) {
    const r = await this.request(`${BASE}MembersByZip.aspx`, { ...row.fields, __EVENTTARGET: row.target, __EVENTARGUMENT: "" });
    return ((r.location || "").match(/ProcessServers\.aspx\?id=(\d+)/i) || [])[1] || null;
  }
}
class DirSource {
  constructor(dir) {
    this.dir = dir;
    this.requests = 0;
    this.ids = new Map();
    for (const f of fs.readdirSync(dir).filter((f) => /^member-.*\.html$/.test(f))) {
      const html = fs.readFileSync(path.join(dir, f), "utf8");
      const id = (html.match(/action="\.\/ProcessServers\.aspx\?id=(\d+)"/) || [])[1];
      for (const l of parseListings(html, null)) if (id) this.ids.set(l.name, id);
    }
  }
  read(f) {
    return fs.readFileSync(path.join(this.dir, f), "utf8");
  }
  async statePage() {
    return this.read("state-CO.html");
  }
  async cityPage(link) {
    return this.read(`city-${link.city.replace(/ /g, "-")}.html`);
  }
  async zipSearch(zip, radius, optional) {
    const files = fs.readdirSync(this.dir).filter((f) => f.startsWith(`zip-${zip}-r${radius}-p`)).sort((a, b) => +a.match(/-p(\d+)/)[1] - +b.match(/-p(\d+)/)[1]);
    if (!files.length && optional) return [];
    if (!files.length) throw new Error(`no saved ZIP search zip-${zip}-r${radius}-p*.html in ${this.dir}`);
    return files.flatMap((f) => parseGrid(this.read(f)).rows);
  }
  async memberId(row, member) {
    return this.ids.get(member.name) || null;
  }
}

// ---------- Build ----------

async function gather(src, previous) {
  const counties = coloradoCounties();
  const links = cityLinks(await src.statePage());
  if (!links.length) throw new Error("no city links on the Colorado page");
  const listings = [];
  const cityProblems = [];
  for (const link of links) {
    const found = parseListings(await src.cityPage(link), link.city);
    if (!found.length) cityProblems.push(`${link.city}: no members found on the page`);
    listings.push(...found);
  }

  // One member per name, in the order first listed (cities alphabetical).
  const byName = new Map();
  for (const l of listings) {
    if (!byName.has(l.name)) byName.set(l.name, []);
    byName.get(l.name).push(l);
  }

  const grid = (await src.zipSearch(ZIP_CENTER, ZIP_RADIUS)).filter((r) => r.state === "CO");
  const prevByName = new Map(previous.map((r) => [r.name, r]));
  const notes = [...cityProblems];
  const members = [];
  for (const [name, ls] of byName) {
    const match = (r) => norm(r.name) === norm(firstLast(name));
    let gridRows = grid.filter(match);
    // Not in the statewide search: search the member's own ZIP code.
    const zip = ls.map((l) => l.zip).find(Boolean);
    if (!gridRows.length && zip) gridRows = (await src.zipSearch(zip, "10", true)).filter((r) => r.state === "CO" && match(r));
    const companies = [...new Set(gridRows.map((r) => r.company).filter(Boolean))].sort();
    // Sorted, so a member listed in several cities reads the same whatever order the pages come in.
    const uniq = (vals) => [...new Set(vals.filter(Boolean))].sort().join(" || ");
    // The firm leads the mailing lines when the member has one.
    const mailing = ls.map((l) => (companies.includes(l.mailingLines[0]) ? l.mailingLines.slice(1) : l.mailingLines).join("; "));
    const raw = [...new Set(ls.map((l) => l.countiesRaw).filter(Boolean))].sort();
    const found = [];
    let statewide = false;
    for (const r of raw) {
      const c = readCounties(r, counties);
      for (const n of c.found) if (!found.includes(n)) found.push(n);
      statewide = statewide || c.statewide;
    }
    let id = prevByName.get(name)?.napps_id || null;
    if (!id && gridRows.length) id = await src.memberId(gridRows[0], { name });
    if (!id) notes.push(`${name}: no member id found (${gridRows.length ? "opening their page from the ZIP search gave no id" : "not in the ZIP search's Colorado results"})`);
    members.push({
      napps_id: id || "",
      name,
      firm: companies.join(" || "),
      member_since: uniq(ls.map((l) => l.member_since)),
      counties_served: [...found].sort().join("|"),
      statewide: statewide ? "Yes" : "",
      counties_as_listed: raw.join(" || "),
      mailing_address: uniq(mailing),
      phone: uniq(ls.map((l) => l.phone)),
      email: uniq(ls.map((l) => l.email)),
      website: uniq(ls.map((l) => l.website)),
      services: uniq(ls.map((l) => l.services)),
      cities_listed: [...new Set(ls.map((l) => l.pageCity))].sort().join("|"),
      source_url: id ? `${BASE}ProcessServers.aspx?id=${id}` : `${BASE}process-servers/Colorado/${encodeURIComponent(ls[0].pageCity)}`,
    });
  }
  return { members, notes, cities: links.length, listings: listings.length };
}

function byCourt(members) {
  const out = [];
  for (const court of parseCsv(fs.readFileSync(COURTS_CSV, "utf8"))) {
    const cs = court.counties_served.split("|").filter(Boolean);
    const named = [];
    const covered = new Set();
    for (const m of members) {
      const served = m.counties_served.split("|").filter((c) => cs.includes(c));
      served.forEach((c) => covered.add(c));
      if (served.length) named.push({ court: court.court, napps_id: m.napps_id, name: m.name, why: `serves ${served.join(", ")}` });
    }
    const wide = members.filter((m) => m.statewide === "Yes" && !named.some((n) => n.name === m.name)).map((m) => ({ court: court.court, napps_id: m.napps_id, name: m.name, why: "serves all of Colorado (lists the State of Colorado)" }));
    const sort = (a, b) => a.name.localeCompare(b.name);
    out.push(...named.sort(sort));
    for (const c of cs) if (!covered.has(c)) out.push({ court: court.court, napps_id: "", name: "", why: `No NAPPS member lists this county (${c})` });
    out.push(...wide.sort(sort));
  }
  return out;
}

// The earlier row for a member: same napps_id, or (when either has no id)
// the same name.
function pairUp(previous, members) {
  const byId = new Map(previous.filter((r) => r.napps_id).map((r) => [r.napps_id, r]));
  const byName = new Map(previous.map((r) => [r.name, r]));
  const used = new Set();
  const pairs = members.map((m) => {
    let p = m.napps_id ? byId.get(m.napps_id) : null;
    if (!p) {
      const n = byName.get(m.name);
      if (n && (!n.napps_id || !m.napps_id)) p = n;
    }
    if (p && used.has(p)) p = null;
    if (p) used.add(p);
    return [m, p];
  });
  return { pairs, removed: previous.filter((r) => !used.has(r)) };
}

function diff(previous, members) {
  const { pairs, removed } = pairUp(previous, members);
  const added = pairs.filter(([, p]) => !p).map(([m]) => m);
  const changed = [];
  for (const [r, p] of pairs) {
    if (!p) continue;
    const fields = [...(p.napps_id !== r.napps_id ? ["napps_id"] : []), ...COMPARED].filter((f) => (p[f] ?? "") !== (r[f] ?? "")).map((f) => ({ field: f, was: p[f] ?? "", now: r[f] ?? "" }));
    if (fields.length) changed.push({ row: r, fields });
  }
  // listed_on: the date of the read that gave the row its current values.
  const changedRows = new Set(changed.map((c) => c.row));
  for (const [m, p] of pairs) m.listed_on = p && !changedRows.has(m) ? p.listed_on || TODAY : TODAY;
  return { removed, added, changed };
}

async function sendEmail(subject, html) {
  const res = await fetch("https://api.resend.com/emails", {
    signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
    method: "POST",
    headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from: "Steinoak Legal Watch <onboarding@resend.dev>", to: [ALERT_EMAIL_TO], subject, html }),
  });
  if (!res.ok) throw new Error(`Resend send failed: HTTP ${res.status} - ${await res.text()}`);
}

async function main() {
  if (process.argv.includes("--notify-failure")) {
    const runUrl = process.env.GITHUB_RUN_ID ? `${process.env.GITHUB_SERVER_URL}/${process.env.GITHUB_REPOSITORY}/actions/runs/${process.env.GITHUB_RUN_ID}` : null;
    await sendEmail("[Steinoak] Colorado process server check failed", `<p>This month's check of the Colorado process server list (NAPPS) didn't finish, so nothing was recorded.</p>${runUrl ? `<p>Run log: <a href="${runUrl}">${runUrl}</a></p>` : ""}<p>Ask Claude Code to look at the run log.</p><p>${escape(CREDIT)}</p>`);
    return;
  }

  const previous = fs.existsSync(MAIN_CSV) ? parseCsv(fs.readFileSync(MAIN_CSV, "utf8")) : [];
  const src = FROM_DIR ? new DirSource(FROM_DIR) : new LiveSource();
  const { members, notes, cities, listings } = await gather(src, previous);

  const { removed, added, changed } = diff(previous, members);
  members.sort((a, b) => a.name.localeCompare(b.name));
  const courtRows = byCourt(members);

  const lines = [
    `Colorado process servers (NAPPS), checked ${TODAY}${FROM_DIR ? ` from saved pages in ${FROM_DIR}` : ""}.`,
    `${cities} city pages, ${listings} listings, ${members.length} members; ${courtRows.length} court rows. ${src.requests} requests.`,
    `${added.length} added, ${removed.length} removed, ${changed.length} changed.`,
    ...added.map((r) => `ADDED ${r.name} (${r.napps_id || "no id"}): ${r.cities_listed}`),
    ...removed.map((r) => `REMOVED ${r.name} (${r.napps_id || "no id"})`),
    ...changed.flatMap((c) => c.fields.map((f) => `CHANGED ${c.row.name} (${c.row.napps_id}) ${f.field}: "${f.was}" -> "${f.now}"`)),
    ...notes.map((n) => `NOTE ${n}`),
    CREDIT,
  ];
  console.log(lines.join("\n"));
  if (DRY_RUN) return;

  fs.writeFileSync(MAIN_CSV, toCsv(MAIN_HEADER, members));
  fs.writeFileSync(COURT_CSV, toCsv(COURT_HEADER, courtRows));
  fs.writeFileSync(SUMMARY_FILE, lines.join("\n") + "\n");
  if (FROM_DIR || (!added.length && !removed.length && !changed.length && !notes.length)) return;

  const li = (items) => `<ul>${items.join("")}</ul>`;
  let html = `<p>${escape(lines[1])} ${escape(lines[2])}</p>`;
  if (added.length) html += `<h3>New members</h3>` + li(added.map((r) => `<li>${escape(r.name)}${r.firm ? `, ${escape(r.firm)}` : ""} (<a href="${escape(r.source_url)}">${escape(r.napps_id || "no id")}</a>): ${escape(r.counties_served || r.counties_as_listed)}</li>`));
  if (removed.length) html += `<h3>No longer listed</h3>` + li(removed.map((r) => `<li>${escape(r.name)}${r.firm ? `, ${escape(r.firm)}` : ""} (${escape(r.napps_id || "no id")})</li>`));
  if (changed.length) html += `<h3>Changed</h3>` + li(changed.map((c) => `<li><a href="${escape(c.row.source_url)}">${escape(c.row.name)}</a>: ${c.fields.map((f) => `${escape(f.field)} "${escape(f.was)}" to "${escape(f.now)}"`).join("; ")}</li>`));
  if (notes.length) html += `<h3>Notes</h3>` + li(notes.map((n) => `<li>${escape(n)}</li>`));
  html += `<p>The updated lists are committed (legal-tracker/research/process-servers-CO.csv and process-servers-by-court-CO.csv). Run scripts/legal-tracker/check-process-servers.py after any hand edit.</p><p>${escape(CREDIT)}</p>`;
  await sendEmail(`[Steinoak] Colorado process servers: ${added.length + removed.length + changed.length} changes`, html);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
