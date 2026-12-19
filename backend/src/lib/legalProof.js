// Proof on a Legal Tracker issue (phase 2, part 1; Taylor, 2026-12-18).
// Each piece the landlord adds carries the day (and optionally the time) it
// happened or was sent, never the upload date. Proof the app made itself is
// listed beside it without a stored row: each notice's delivery and the Rent
// Tracker ledger. A formal notice the app sent is picked as APP_NOTICE.
// Everything warns, nothing blocks: a piece without a date saves, flagged.
const prisma = require("./prisma");

// people: the label for who was involved, by kind (null hides the box).
// said: the description's label.
const PROOF_KINDS = {
  PHOTO: { label: "Photo", people: null, said: "What it shows" },
  VIDEO: { label: "Video", people: null, said: "What it shows" },
  EMAIL: { label: "E-mail", people: "From and to", said: "What it says" },
  TEXT: { label: "Text message", people: "From and to", said: "What it says" },
  VOICEMAIL: { label: "Voicemail", people: "From", said: "What was said" },
  PHONE_CALL: { label: "Phone call", people: "Who was on the call", said: "What was said" },
  IN_PERSON: { label: "In person", people: "Who was there", said: "What happened" },
  LETTER: { label: "Letter or paper", people: "From and to", said: "What it says" },
  POLICE_REPORT: { label: "Police report", people: "Agency and report number", said: "What it says" },
  WITNESS: { label: "Witness account", people: "Witness's name and how to reach them", said: "What they saw or heard" },
  APP_NOTICE: { label: "A notice sent from the app", people: null, said: "Why it matters" },
  OTHER: { label: "Other", people: "Who was involved", said: "Description" },
};

// Photos, videos, voicemails, PDFs, saved e-mails and plain text.
const FILE_TYPE_RE = /^(image\/[a-z0-9.+-]+|video\/[a-z0-9.+-]+|audio\/[a-z0-9.+-]+|application\/pdf|text\/plain|message\/rfc822)$/i;
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const TIME_RE = /^([01]\d|2[0-3]):[0-5]\d$/;
const clean = (v, max = 4000) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const ymd = (d) => (d ? new Date(d).toISOString().slice(0, 10) : null);

const filePrefix = (issue, proofId) => `leases/${issue.leaseId}/legal-issues/${issue.id}/proof/${proofId}/`;

// The tenants a piece can be about: the lease's, not guarantors.
const leaseTenants = (lease) =>
  (lease.leaseTenants || []).filter((lt) => lt.role !== "GUARANTOR" && lt.tenant && !lt.tenant.deleted).map((lt) => ({ id: lt.tenant.id, name: [lt.tenant.firstName, lt.tenant.lastName].filter(Boolean).join(" ") }));

// Checks and cleans a body for create (all fields) or update (only those given).
async function fields(issue, body, { partial }) {
  const b = body || {};
  const data = {};
  const has = (k) => !partial || Object.prototype.hasOwnProperty.call(b, k);
  if (has("kind")) {
    if (!PROOF_KINDS[b.kind]) return { error: `kind must be one of: ${Object.keys(PROOF_KINDS).join(", ")}` };
    data.kind = b.kind;
  }
  if (has("happenedOn")) {
    if (b.happenedOn && !DATE_RE.test(b.happenedOn)) return { error: "happenedOn must be a date (YYYY-MM-DD)." };
    data.happenedOn = b.happenedOn ? new Date(`${b.happenedOn}T00:00:00Z`) : null;
  }
  if (has("happenedTime")) {
    if (b.happenedTime && !TIME_RE.test(b.happenedTime)) return { error: "happenedTime must be a time (HH:MM)." };
    data.happenedTime = b.happenedTime || null;
  }
  if (has("description")) data.description = clean(b.description) || null;
  if (has("people")) data.people = clean(b.people, 500) || null;
  if (has("tenantIds")) {
    const ok = new Set(leaseTenants(issue.lease).map((t) => t.id));
    const ids = Array.isArray(b.tenantIds) ? [...new Set(b.tenantIds)] : [];
    if (ids.some((id) => !ok.has(id))) return { error: "A tenant picked isn't on this lease." };
    data.tenantIds = ids;
  }
  const kind = data.kind || (partial ? undefined : b.kind);
  if (kind === "APP_NOTICE") {
    const sent = b.sentNoticeId ? await prisma.sentNotice.findUnique({ where: { id: String(b.sentNoticeId) } }) : null;
    if (!sent || sent.leaseId !== issue.leaseId) return { error: "Pick a notice sent on this lease." };
    data.sentNoticeId = sent.id;
    // Its date is the day it was sent.
    data.happenedOn = new Date(`${placeDay(sent.sentAt)}T00:00:00Z`);
    data.happenedTime = placeTime(sent.sentAt);
  } else if (has("kind")) data.sentNoticeId = null;
  return { data };
}

// The issue's place is Colorado (the Legal Tracker is Colorado-only so far).
const parts = (d) => Object.fromEntries(new Intl.DateTimeFormat("en-US", { timeZone: "America/Denver", hourCycle: "h23", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit" }).formatToParts(d).map((x) => [x.type, x.value]));
const placeDay = (d) => {
  const p = parts(new Date(d));
  return `${p.year}-${p.month}-${p.day}`;
};
const placeTime = (d) => {
  const p = parts(new Date(d));
  return `${p.hour}:${p.minute}`;
};

async function addProof(issue, body) {
  const f = await fields(issue, body, { partial: false });
  if (f.error) return { status: 400, error: f.error };
  const row = await prisma.legalProof.create({ data: { issueId: issue.id, ...f.data } });
  return { proofId: row.id };
}

async function loadProof(issue, proofId) {
  const p = await prisma.legalProof.findUnique({ where: { id: proofId } });
  return p && p.issueId === issue.id && !p.deletedAt ? p : null;
}

async function updateProof(issue, proofId, body) {
  const p = await loadProof(issue, proofId);
  if (!p) return { status: 404, error: "Proof not found" };
  const merged = { kind: p.kind, ...body };
  if (merged.kind === "APP_NOTICE" && !merged.sentNoticeId) merged.sentNoticeId = p.sentNoticeId;
  const f = await fields(issue, merged, { partial: true });
  if (f.error) return { status: 400, error: f.error };
  await prisma.legalProof.update({ where: { id: p.id }, data: f.data });
  return {};
}

// Removed from the list, kept in the database.
async function removeProof(issue, proofId) {
  const p = await loadProof(issue, proofId);
  if (!p) return { status: 404, error: "Proof not found" };
  await prisma.legalProof.update({ where: { id: p.id }, data: { deletedAt: new Date() } });
  return {};
}

async function addFile(issue, proofId, body) {
  const p = await loadProof(issue, proofId);
  if (!p) return { status: 404, error: "Proof not found" };
  const { key, name, contentType } = body || {};
  if (typeof key !== "string" || !key.startsWith(filePrefix(issue, p.id))) return { status: 400, error: "That file doesn't belong to this proof." };
  if (!FILE_TYPE_RE.test(contentType || "")) return { status: 400, error: "That kind of file can't be added." };
  if ((p.files || []).some((f) => f.key === key)) return {};
  await prisma.legalProof.update({ where: { id: p.id }, data: { files: [...(p.files || []), { key, name: clean(name, 200) || "File", contentType }] } });
  return {};
}

async function removeFile(issue, proofId, key) {
  const p = await loadProof(issue, proofId);
  if (!p) return { status: 404, error: "Proof not found" };
  if (!(p.files || []).some((f) => f.key === key)) return { status: 404, error: "File not found" };
  await prisma.legalProof.update({ where: { id: p.id }, data: { files: p.files.filter((f) => f.key !== key) } });
  return {};
}

const sortKey = (x) => (x.happenedOn ? `${x.happenedOn}T${x.happenedTime || "00:00"}` : "9999");

// What the issue page shows: the landlord's proof by when it happened
// (undated last), and what the app made itself.
async function proofView(issue, notices) {
  const rows = await prisma.legalProof.findMany({ where: { issueId: issue.id, deletedAt: null }, orderBy: { createdAt: "asc" } });
  const tenants = leaseTenants(issue.lease);
  const sentIds = rows.map((r) => r.sentNoticeId).filter(Boolean);
  const sent = await prisma.sentNotice.findMany({ where: { leaseId: issue.leaseId }, orderBy: { sentAt: "desc" }, select: { id: true, title: true, sentAt: true } });
  const sentById = Object.fromEntries(sent.map((s) => [s.id, s]));
  const items = rows
    .map((r) => ({
      id: r.id, kind: r.kind, kindLabel: PROOF_KINDS[r.kind]?.label || r.kind,
      happenedOn: ymd(r.happenedOn), happenedTime: r.happenedTime, description: r.description, people: r.people,
      tenantIds: r.tenantIds || [], tenantNames: tenants.filter((t) => (r.tenantIds || []).includes(t.id)).map((t) => t.name),
      files: (r.files || []).map((f) => ({ key: f.key, name: f.name, contentType: f.contentType })),
      sentNoticeId: r.sentNoticeId, sentNoticeTitle: r.sentNoticeId ? sentById[r.sentNoticeId]?.title || "A notice sent from the app" : null,
      addedAt: r.createdAt,
      warning: r.happenedOn ? null : "Add the day it happened or was sent.",
    }))
    .sort((a, b) => sortKey(a).localeCompare(sortKey(b)));
  const fromApp = [];
  for (const n of notices.filter((x) => !x.cancelledAt || x.servedOn)) {
    for (const a of n.attempts) fromApp.push({ key: `attempt:${a.id}`, at: a.at, text: `${n.formLabel}: ${a.outcomeLabel}${a.tenantName ? `, ${a.tenantName}` : a.person ? `, ${a.person}` : ""}${a.photoCount ? ` (${a.photoCount} photo${a.photoCount === 1 ? "" : "s"})` : ""}`, noticeId: n.id });
  }
  if (issue.kind === "UNPAID_RENT") fromApp.push({ key: "ledger", at: null, text: "The Rent Tracker ledger for this lease", link: `/leases/${issue.leaseId}#rent-payment` });
  fromApp.sort((a, b) => String(a.at || "9999").localeCompare(String(b.at || "9999")));
  return {
    items,
    fromApp,
    kinds: Object.entries(PROOF_KINDS).map(([id, k]) => ({ id, ...k })),
    tenants,
    // Formal notices on this lease not yet added.
    sentNotices: sent.filter((s) => !sentIds.includes(s.id)).map((s) => ({ id: s.id, title: s.title, sentOn: placeDay(s.sentAt) })),
    warning: issue.kind !== "UNPAID_RENT" && items.length === 0 ? "No proof added yet. The court will ask for it: photos, messages, a neighbor's written account." : null,
  };
}

module.exports = { PROOF_KINDS, FILE_TYPE_RE, filePrefix, addProof, updateProof, removeProof, addFile, removeFile, loadProof, proofView };
