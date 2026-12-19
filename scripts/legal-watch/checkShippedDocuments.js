// Monthly check of the official forms and pamphlets the app ships for "Give
// the tenant" (Taylor, 2026-11-30) and "Give with this notice" (2026-12-18). The app serves its own copies
// (frontend/public/tenant-documents), each recorded in
// backend/src/lib/tenantDocumentsData.js with the official file it came from
// (`source`) and its SHA-256 fingerprint. Each month this script:
//   1. downloads every source and compares its fingerprint with the recorded
//      one: a difference means the agency changed the file, so the shipped
//      copy may be out of date;
//   2. reads each item's official page (`download`, type "page", and any
//      shipped file's `watchPage`) and lists
//      the document links on it: a new link can mean a new edition under a
//      new file name (Virginia's and Maryland's change yearly). The first run
//      records the links without emailing;
//      (A notice document's copies are in backend/src/lib/noticeDocuments.js.)
//   3. emails one summary to the alert address when anything changed or
//      couldn't be checked.
// It never replaces a shipped copy itself: on an alert, ask Claude Code to
// read the new version, re-download it and update the fingerprint.
// Plain requests only (no changed user agent, no workarounds): a site that
// refuses is reported as "couldn't check".
//
// Usage (from scripts/legal-watch):
//   node checkShippedDocuments.js              -- real run: writes state, emails if needed
//   node checkShippedDocuments.js --dry-run    -- prints findings, writes and sends nothing
//   node checkShippedDocuments.js --notify-failure -- emails a "this run failed" notice

const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

const { TENANT_DOCUMENTS } = require("../../backend/src/lib/tenantDocumentsData");
// The city papers given with a lease violation notice (Taylor, 2026-12-18)
// are watched the same way.
const { NOTICE_DOCUMENTS } = require("../../backend/src/lib/noticeDocuments");
const DOCUMENTS = [...TENANT_DOCUMENTS, ...NOTICE_DOCUMENTS];

const STATE_FILE = path.join(__dirname, "state", "shipped-documents.json");
const DRY_RUN = process.argv.includes("--dry-run");
const { RESEND_API_KEY, ALERT_EMAIL_TO } = process.env;
const FETCH_TIMEOUT_MS = 60000;
const PAUSE_MS = 1000;

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const escape = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

async function sendEmail(subject, html) {
  const res = await fetch("https://api.resend.com/emails", {
    signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
    method: "POST",
    headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from: "Steinoak Legal Watch <onboarding@resend.dev>", to: [ALERT_EMAIL_TO], subject, html }),
  });
  if (!res.ok) throw new Error(`Resend send failed: HTTP ${res.status} - ${await res.text()}`);
}

async function get(url) {
  const res = await fetch(url, { signal: AbortSignal.timeout(FETCH_TIMEOUT_MS), redirect: "follow" });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return Buffer.from(await res.arrayBuffer());
}

// The document links on an official page, as absolute URLs.
function documentLinks(html, base) {
  const links = new Set();
  for (const m of html.matchAll(/href\s*=\s*["']([^"'#]+)["']/gi)) {
    let u;
    try {
      u = new URL(m[1].replace(/&amp;/g, "&"), base);
    } catch {
      continue;
    }
    // Files by extension, plus the content-system file paths agencies use
    // (mass.gov's /doc/.../download, Maryland's /media/490).
    if (/\.(pdf|docx?)$/i.test(u.pathname) || /\/download\/?$/i.test(u.pathname) || /\/media\/\d+\/?$/.test(u.pathname)) links.add(u.href);
  }
  return [...links].sort();
}

async function main() {
  if (process.argv.includes("--notify-failure")) {
    const runUrl = process.env.GITHUB_RUN_ID ? `${process.env.GITHUB_SERVER_URL}/${process.env.GITHUB_REPOSITORY}/actions/runs/${process.env.GITHUB_RUN_ID}` : null;
    await sendEmail("[Steinoak] Shipped documents check failed", `<p>This month's check of the official forms the app ships didn't finish, so nothing was recorded.</p>${runUrl ? `<p>Run log: <a href="${runUrl}">${runUrl}</a></p>` : ""}<p>Ask Claude Code to look at the run log.</p>`);
    return;
  }

  const state = fs.existsSync(STATE_FILE) ? JSON.parse(fs.readFileSync(STATE_FILE, "utf8")) : { files: {}, pages: {} };
  const now = new Date().toISOString();

  // Each shipped file's source once, with the documents that use it.
  const sources = new Map();
  const pages = new Map();
  for (const d of DOCUMENTS) {
    // A source whose site refuses plain requests (`browserOnly`) is checked
    // by hand in Chrome instead (docs/backlog.md), so it isn't reported here
    // as unreadable every month.
    if ((d.shipped || []).some((f) => f.browserOnly)) continue;
    for (const f of d.shipped || []) {
      const s = sources.get(f.source) || { sha256: f.sha256, names: new Set(), ids: new Set() };
      s.names.add(f.name);
      s.ids.add(d.id);
      sources.set(f.source, s);
    }
    // The item's official page, and any other page a shipped file is
    // linked from (`watchPage`, when the file sits a page deeper; that page is watched
    // instead).
    const deeper = (d.shipped || []).some((f) => f.watchPage);
    const watch = [d.download?.type === "page" && d.shipped?.length && !deeper && [d.download.url, d.download.label], ...(d.shipped || []).filter((f) => f.watchPage).map((f) => [f.watchPage, f.name])].filter(Boolean);
    for (const [url, label] of watch) {
      const pg = pages.get(url) || { label, ids: new Set() };
      pg.ids.add(d.id);
      pages.set(url, pg);
    }
  }

  const changed = [];
  const newLinks = [];
  const unchecked = [];

  for (const [url, s] of sources) {
    try {
      const sha = crypto.createHash("sha256").update(await get(url)).digest("hex");
      const prev = state.files[url] || {};
      if (sha !== s.sha256) {
        const since = prev.changedSince || now;
        changed.push({ url, ...s, since });
        state.files[url] = { sha256: sha, changedSince: since, checkedAt: now };
      } else state.files[url] = { sha256: sha, checkedAt: now };
    } catch (err) {
      unchecked.push({ url, what: [...s.names].join("; "), why: err.message });
    }
    await sleep(PAUSE_MS);
  }

  for (const [url, pg] of pages) {
    try {
      const links = documentLinks((await get(url)).toString("utf8"), url);
      // A page with no file links can't show a new edition: say so.
      if (!links.length) throw new Error("no document links found on the page");
      const prev = state.pages[url];
      if (prev) {
        const added = links.filter((l) => !prev.links.includes(l));
        if (added.length) newLinks.push({ url, ...pg, added });
      }
      state.pages[url] = { links, checkedAt: now, seededAt: prev?.seededAt || now };
    } catch (err) {
      unchecked.push({ url, what: pg.label, why: err.message });
    }
    await sleep(PAUSE_MS);
  }

  const summary = `${sources.size} files and ${pages.size} pages checked: ${changed.length} changed, ${newLinks.length} pages with new links, ${unchecked.length} couldn't be checked.`;
  console.log(summary);
  for (const c of changed) console.log(`CHANGED ${c.url} (${[...c.ids].join(", ")})`);
  for (const p of newLinks) console.log(`NEW LINKS ${p.url}: ${p.added.join(" ")}`);
  for (const u of unchecked) console.log(`UNCHECKED ${u.url}: ${u.why}`);
  if (DRY_RUN) return;

  fs.writeFileSync(STATE_FILE, JSON.stringify(state, null, 2) + "\n");
  if (!changed.length && !newLinks.length && !unchecked.length) return;

  const li = (items) => `<ul>${items.join("")}</ul>`;
  let html = `<p>${escape(summary)}</p>`;
  if (changed.length)
    html += `<h3>Changed at the source: the shipped copy may be out of date</h3>` + li(changed.map((c) => `<li><a href="${escape(c.url)}">${escape([...c.names].join("; "))}</a> (${escape([...c.ids].join(", "))}), changed since ${c.since.slice(0, 10)}</li>`));
  if (newLinks.length)
    html += `<h3>New documents on an official page: maybe a new edition</h3>` + li(newLinks.map((p) => `<li><a href="${escape(p.url)}">${escape(p.label)}</a> (${escape([...p.ids].join(", "))}): ${p.added.map((a) => `<a href="${escape(a)}">${escape(a.split("/").pop())}</a>`).join(", ")}</li>`));
  if (unchecked.length) html += `<h3>Couldn't be checked</h3>` + li(unchecked.map((u) => `<li><a href="${escape(u.url)}">${escape(u.what)}</a>: ${escape(u.why)}</li>`));
  html += `<p>Ask Claude Code to read the new version, update the shipped copy and its fingerprint in tenantDocumentsData.js (or noticeDocuments.js), and check the item's text still matches.</p>`;
  await sendEmail(`[Steinoak] Shipped documents: ${changed.length + newLinks.length} to review`, html);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
