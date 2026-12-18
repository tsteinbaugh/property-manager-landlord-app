// Legal Tracker, phase 1 (docs/legal-tracker.md; Taylor, 2026-12-17): the
// court's own eviction notices, filled in from the lease, delivered and
// tracked. Colorado first: JDF 99 A (Demand for Compliance) and JDF 99 B
// (Notice to Terminate Tenancy).
//
// - Each violation is its own issue (LegalIssue): paying the rent closes the
//   rent issue only. One printed notice can serve several issues.
// - Reasons on a 99 A: unpaid rent, a lease term, disturbing conduct (one form).
//   A repeat of a term an earlier 99 A covered, or a serious (substantial)
//   violation, goes on its own 99 B; the landlord may add a 99 A for the other
//   reasons as a backup.
// - The move-out date is counted from the planned delivery day plus one, so a
//   second-day try still fits; a later delivery warns and offers a new notice.
// - The notice stays editable and reprintable until the first delivery try is
//   logged; then it's fixed for good.
// Everything warns; nothing blocks.
const fs = require("fs");
const path = require("path");
const prisma = require("./prisma");
const { noticeTimeline, fileAfter } = require("./courtTimeline");
const { living } = require("./leaseParties");
const { buildRentTracker, RENT_TRACKER_INCLUDE } = require("./rentTracker");
const { loadRentTrackerIncomes } = require("./rentTrackerIncomes");

const DAY = 86400000;
const ymd = (d) => (d == null ? null : (d instanceof Date ? d.toISOString() : new Date(d).toISOString()).slice(0, 10));
const addDays = (day, n) => ymd(new Date(new Date(`${ymd(day)}T00:00:00Z`).getTime() + n * DAY));
const longDay = (day) => new Date(`${ymd(day)}T12:00:00Z`).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });
const formDay = (day) => { const [y, m, d] = ymd(day).split("-"); return `${m}/${d}/${y}`; };
const money = (n) => `$${Number(n).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
const fullName = (t) => [t?.firstName, t?.lastName].filter(Boolean).join(" ");
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const AT_RE = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/;
const clean = (v, max = 4000) => (typeof v === "string" ? v.trim().slice(0, max) : "");

const FORMS_DIR = path.join(__dirname, "..", "..", "assets", "court-forms");
// The court's forms, as shipped. `pages`: what's printed (the 99 A's last page
// is "Info for Landlords"; the 99 B's last is the same).
const FORMS = {
  JDF_99A: { state: "CO", file: "CO/JDF99A-2025-09-04.pdf", version: "2025-09-04", revised: "R: September 4, 2025", name: "Demand for Compliance", number: "JDF 99 A", pages: 3, sha256: "4a80ba35f2e2d0b3154b923f0b6fe5f664b4c0dd5e47628ce4fcf1b8320f2345", source: "https://www.coloradojudicial.gov/sites/default/files/2026-02/JDF99A.pdf" },
  JDF_99B: { state: "CO", file: "CO/JDF99B-2025-05-01.pdf", version: "2025-05-01", revised: "R: May 1, 2025", name: "Notice to Terminate Tenancy", number: "JDF 99 B", pages: 2, sha256: "ed77fb3d6e03556c7d476829aa5caa72cac9b009245966fe1f945ececcf54845", source: "https://www.coloradojudicial.gov/sites/default/files/2025-05/JDF99B.pdf" },
};
const formLabel = (form) => `${FORMS[form].name} (${FORMS[form].number})`;
// The court's page with the form in other languages.
const LANGUAGES_PAGE = { JDF_99A: "https://www.coloradojudicial.gov/forms/jdf-99a", JDF_99B: "https://www.coloradojudicial.gov/forms/jdf-99b" };

// Each reason a notice can give. `timeline`: its rule in courtTimelineRules.js.
const REASONS = {
  RENT: { issueKind: "UNPAID_RENT", timeline: "UNPAID_RENT", form: "JDF_99A", label: "Unpaid rent" },
  TERM: { issueKind: "LEASE_TERM", timeline: "LEASE_VIOLATION", form: "JDF_99A", label: "Breaking a lease term" },
  CONDUCT: { issueKind: "CONDUCT", timeline: "NUISANCE_OR_DAMAGE", form: "JDF_99A", label: "Disturbing conduct" },
  REPEAT: { issueKind: "LEASE_TERM", timeline: "REPEAT_VIOLATION", form: "JDF_99B", label: "Breaking the same lease term again" },
  SUBSTANTIAL: { issueKind: "SUBSTANTIAL", timeline: "SUBSTANTIAL_VIOLATION", form: "JDF_99B", label: "Serious violation" },
};
const ISSUE_KINDS = { UNPAID_RENT: "Unpaid rent", LEASE_TERM: "Lease term", CONDUCT: "Disturbing conduct", SUBSTANTIAL: "Serious violation" };
// The 99 B's three kinds of substantial violation, as the form words them.
const SUBSTANTIAL_KINDS = {
  ENDANGERED: { label: "Willfully and substantially endangered the property or other tenants", option: "Endangered the property or other tenants." },
  FELONY: { label: "Committed a violent or drug-related felony", option: "The Tenant committed a violent or drug-related felony." },
  NUISANCE_CRIME: { label: "Committed a criminal act that was a public nuisance and could mean 180 days or more in jail", option: "The Tenant committed a criminal act that results in in at least 180 days in jail." },
};
const SIGNERS = { LANDLORD: "The Landlord", AGENT: "The Landlord's Agent", ATTORNEY: "The Landlord's Attorney" };
const CARES = ["YES", "NO", "UNSURE"];
// Delivery tries (C.R.S. 13-40-108).
const OUTCOMES = {
  HANDED: "Handed to the tenant",
  LEFT_WITH_RESIDENT: "Left with someone over 15 who lives there",
  NO_ONE_HOME: "No one home (or no one answered)",
  POSTED: "Posted on the door",
};
const DELIVERED = ["HANDED", "LEFT_WITH_RESIDENT", "POSTED"];
const CLOSED_HOW = { PAID: "Tenant paid", FIXED: "Tenant fixed it", MOVED_OUT: "Tenant moved out", DROPPED: "Dropped" };
const EXEMPT_CLAUSE = "exempt-residential-agreement-notice-co";

const tenantsOf = (lease) => living(lease.leaseTenants).filter((lt) => lt.role !== "GUARANTOR" && lt.tenant && !lt.tenant.deleted).map((lt) => lt.tenant);
const hasClause = (lease, id) => (lease.leaseClauses || []).some((c) => c.sourceTemplateId === id || c.standsInFor === id);
const normTerm = (t) => String(t || "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
const countyOf = (property) => String(property?.facts?.county || "").replace(/\s+county$/i, "").trim() || null;

const LEASE_INCLUDE = {
  property: { include: { entity: true } },
  leaseTenants: { include: { tenant: true } },
  leaseClauses: { select: { id: true, sourceTemplateId: true, standsInFor: true, title: true, group: true, order: true, frozenText: true, bodyText: true } },
};

// The court card for a property's county (legal-tracker/research), or null.
let CARDS = null;
function courtCard(property) {
  if (property?.state !== "CO") return null;
  if (!CARDS) {
    try {
      CARDS = JSON.parse(fs.readFileSync(path.join(__dirname, "..", "..", "..", "legal-tracker", "research", "court-cards-CO.json"), "utf8"));
    } catch {
      CARDS = [];
    }
  }
  const county = countyOf(property);
  return county ? CARDS.find((c) => c.county.toLowerCase() === county.toLowerCase()) || null : null;
}
const courtHours = (card) => (card ? { closedWeekdays: card.closedWeekdays || [], openWeeks: card.openWeeks || null, closedDates: card.closedDates || [] } : {});

// Whether the place has these notices.
const offeredFor = (lease) => lease?.property?.state === "CO" && lease.stage === "SIGNED";

// The lease terms the landlord can pick from: every clause on the signed lease,
// by section, then the property's rules.
function termsOf(lease) {
  const clauses = [...(lease.leaseClauses || [])]
    .sort((a, b) => a.order - b.order)
    .map((c) => ({ key: `clause:${c.standsInFor || c.sourceTemplateId || c.id}`, label: c.title, section: c.group, text: c.frozenText || c.bodyText }));
  const rules = (lease.property?.facts?.propertyRulesList || []).map((r) => String(r).trim()).filter(Boolean)
    .map((r, i) => ({ key: `rule:${normTerm(r).slice(0, 80)}`, label: `Property rule ${i + 1}`, section: "Property rules", text: r }));
  return [...clauses, ...rules];
}

// Rent owed now, from Rent Tracker: rent only (late fees are never rent owed).
async function rentOwed(lease, today) {
  const full = await prisma.lease.findUnique({ where: { id: lease.id }, include: RENT_TRACKER_INCLUDE });
  const [incomes, waivers] = await Promise.all([loadRentTrackerIncomes(lease.id), prisma.lateFeeWaiver.findMany({ where: { leaseId: lease.id } })]);
  const rows = buildRentTracker({ lease: full, incomes, waivers, today: new Date(`${today}T12:00:00Z`) }).filter((r) => ymd(r.dueDate) <= today);
  const unpaid = rows.filter((r) => r.rentBalance > 0);
  return {
    amount: Math.round(unpaid.reduce((s, r) => s + r.rentBalance, 0) * 100) / 100,
    dueDates: unpaid.map((r) => ymd(r.dueDate)),
    lateFees: Math.round(rows.reduce((s, r) => s + (r.feeBalance || 0), 0) * 100) / 100,
    rows: unpaid.map((r) => ({ dueDate: ymd(r.dueDate), rent: r.rentBalance })),
  };
}

// Earlier 99 A's for a lease term, on this property with any of these tenants:
// a repeat of the term can go on a 99 B.
async function earlierDemands(lease) {
  const tenantIds = tenantsOf(lease).map((t) => t.id);
  const issues = await prisma.legalIssue.findMany({
    where: { userId: lease.userId, propertyId: lease.propertyId, kind: "LEASE_TERM", lease: { leaseTenants: { some: { tenantId: { in: tenantIds } } } } },
    include: { notices: { include: { notice: true } } },
    orderBy: { createdAt: "asc" },
  });
  const out = [];
  for (const i of issues) {
    const served = i.notices.map((n) => n.notice).filter((n) => n.form === "JDF_99A" && n.servedOn && !n.cancelledAt);
    for (const n of served) out.push({ issueId: i.id, term: i.term, termKey: i.termKey, noticeId: n.id, servedOn: ymd(n.servedOn) });
  }
  return out;
}
const matchEarlier = (earlier, r) => {
  const hits = earlier.filter((e) => (r.termKey && e.termKey ? e.termKey === r.termKey : normTerm(e.term) === normTerm(r.term)));
  return hits.length ? hits.sort((a, b) => b.servedOn.localeCompare(a.servedOn))[0] : null;
};

// What the New notice form needs: terms, rent owed, earlier 99 A's, the
// property's answers.
async function options(lease, today) {
  const rent = await rentOwed(lease, today);
  return {
    offered: offeredFor(lease),
    forms: Object.fromEntries(Object.entries(FORMS).map(([k, f]) => [k, { label: formLabel(k), revised: f.revised, languages: LANGUAGES_PAGE[k] }])),
    terms: termsOf(lease),
    rent,
    earlier: await earlierDemands(lease),
    tenants: tenantsOf(lease).map((t) => ({ id: t.id, name: fullName(t) })),
    caresActCovered: lease.property.caresActCovered || null,
    county: countyOf(lease.property),
    tenantIsEmployee: lease.facts?.tenantIsEmployee ?? null,
    exemptClause: hasClause(lease, EXEMPT_CLAUSE),
    substantialKinds: Object.fromEntries(Object.entries(SUBSTANTIAL_KINDS).map(([k, v]) => [k, v.label])),
    signers: SIGNERS,
    outcomes: OUTCOMES,
    monthlyRent: lease.monthlyRent != null ? Number(lease.monthlyRent) : null,
  };
}

// The reasons as asked, checked and tidied: { reasons, error }.
function readReasons(body) {
  const list = Array.isArray(body?.reasons) ? body.reasons : [];
  if (!list.length) return { error: "Pick at least one reason." };
  const out = [];
  for (const r of list) {
    if (!["RENT", "TERM", "CONDUCT", "SUBSTANTIAL"].includes(r?.kind)) return { error: "Each reason's kind must be RENT, TERM, CONDUCT or SUBSTANTIAL." };
    if (r.kind === "RENT") {
      if (out.some((x) => x.kind === "RENT")) return { error: "Unpaid rent is one reason." };
      const amount = r.amount === "" || r.amount == null ? null : Number(r.amount);
      if (amount != null && !(amount >= 0)) return { error: "The rent owed must be an amount." };
      const dueDates = (Array.isArray(r.dueDates) ? r.dueDates : []).filter((d) => DATE_RE.test(d));
      out.push({ kind: "RENT", amount, dueDates });
    } else if (r.kind === "TERM") {
      const term = clean(r.term, 300);
      if (!term) return { error: "Pick the lease term that was broken, or write it in." };
      const repeat = r.repeat === "99B" ? "99B" : r.repeat === "99A" ? "99A" : null;
      out.push({ kind: "TERM", term, termKey: clean(r.termKey, 200) || null, description: clean(r.description), repeat });
    } else if (r.kind === "CONDUCT") {
      out.push({ kind: "CONDUCT", description: clean(r.description) });
    } else {
      const substantialKind = SUBSTANTIAL_KINDS[r.substantialKind] ? r.substantialKind : null;
      out.push({ kind: "SUBSTANTIAL", substantialKind, description: clean(r.description) });
    }
  }
  return { reasons: out };
}

// The notices a set of reasons makes: [{ form, reasons }]. A repeat term or a
// serious violation each on its own 99 B; the rest on one 99 A, which with a
// 99 B is a backup only if the landlord chose "both".
function group(reasons, earlier, backup) {
  const expanded = reasons.map((r) => {
    if (r.kind !== "TERM") return r;
    const e = matchEarlier(earlier, r);
    // An earlier 99 A for this term: a repeat 99 B unless the landlord gives another chance.
    return e && r.repeat !== "99A" ? { ...r, kind: "REPEAT", earlier: e } : { ...r, earlierOffer: e || null };
  });
  const terminate = expanded.filter((r) => r.kind === "REPEAT" || r.kind === "SUBSTANTIAL");
  const demand = expanded.filter((r) => !terminate.includes(r));
  const notices = terminate.map((r) => ({ form: "JDF_99B", reasons: [r] }));
  const backupNeeded = terminate.length > 0 && demand.length > 0;
  if (demand.length && (!backupNeeded || backup === "BOTH")) notices.push({ form: "JDF_99A", reasons: demand, backup: backupNeeded });
  return { notices, backupNeeded, dropped: backupNeeded && backup !== "BOTH" ? demand : [] };
}

// The answers about the home and tenancy that set the time.
function factsOf(answers, lease, reasons) {
  const cares = answers.caresActCovered;
  const onlyRent = reasons.every((r) => r.kind === "RENT");
  return {
    federallyCovered: cares === "NO" ? false : true,
    caresAnswer: cares || null,
    employerHousing: answers.employerHousing === true,
    // The lease's exempt agreement shortens only the rent demand (its own words).
    exemptAgreement: onlyRent && hasClause(lease, EXEMPT_CLAUSE),
  };
}

// The time a notice gives and the move-out date it states, counted from the
// day after the planned delivery day.
function timing(form, reasons, facts, plannedOn, court) {
  const served = addDays(plannedOn, 1);
  const lines = reasons.map((r) => noticeTimeline("CO", REASONS[r.kind].timeline, served, facts, court));
  const longest = lines.reduce((a, b) => (b.ends > a.ends ? b : a));
  let why;
  if (facts.federallyCovered && longest.days >= 30) why = facts.caresAnswer === "YES" ? "30 days: the property is covered by the CARES Act." : "30 days: you aren't sure whether the CARES Act covers the property, so the notice gives the longer time.";
  else if (facts.employerHousing && longest.days === 3) why = "3 days: the home is employer-provided housing.";
  else if (facts.exemptAgreement && longest.days === 5) why = "5 days: the lease is an exempt residential agreement (its five-day rent demand clause).";
  else why = `${longest.days} days${form === "JDF_99B" && reasons[0].kind === "SUBSTANTIAL" ? " for a serious violation" : ""}.`;
  let timeToComply = "The tenant had a regular residential agreement.";
  if (facts.federallyCovered) timeToComply = "The property is a 15 U.S.C. § 9058(a)(2) CARES Act property.";
  else if (facts.employerHousing) timeToComply = "The home was employer-provided housing.";
  else if (facts.exemptAgreement) timeToComply = "The tenant had an exempt residential agreement.";
  return { days: longest.days, moveOutOn: longest.ends, why: `${why} Counted from the day after ${longDay(plannedOn)}, so a try the next day still fits.`, timeToComply, cite: longest.cite };
}

// Warnings for a plan or a saved notice.
function warningsFor({ form, reasons, answers, lease }) {
  const w = [];
  if (answers.englishPrimary === false) w.push(`The notice must be in the tenant's primary language. The court publishes this form in 11 other languages (${LANGUAGES_PAGE[form]}); fill in that version by hand with the same answers.`);
  if (!answers.county) w.push("Add the county: the form's description of the home asks for it.");
  if (!answers.caresActCovered) w.push("Answer the CARES Act question. Until you do, the notice gives 30 days.");
  for (const r of reasons) {
    if (["TERM", "REPEAT", "CONDUCT", "SUBSTANTIAL"].includes(r.kind) && !r.description) w.push(`Describe what happened (${REASONS[r.kind].label.toLowerCase()}): the notice has to say specifically what the tenant did.`);
    if (r.kind === "RENT" && !(r.amount > 0)) w.push("Enter the rent owed.");
    if (r.kind === "RENT" && !r.dueDates?.length) w.push("Enter the rent due dates the demand covers.");
    if (r.kind === "SUBSTANTIAL" && !r.substantialKind) w.push("Pick which kind of serious violation it was.");
  }
  if (form === "JDF_99A" && reasons.some((r) => r.kind === "RENT") && lease.monthlyRent == null) w.push("The lease has no monthly rent recorded; the form asks for it.");
  return w;
}

const reasonView = (r) => ({ ...r, label: REASONS[r.kind].label });

// The whole plan for the New notice form's answers: the notices, their dates
// and what to know. No records are made.
async function plan(lease, body, today) {
  const { reasons, error } = readReasons(body);
  if (error) return { error };
  const plannedOn = DATE_RE.test(body?.plannedOn) ? body.plannedOn : null;
  if (!plannedOn) return { error: "Give the day you plan to deliver the notice." };
  const answers = answersFrom(body, lease);
  const earlier = await earlierDemands(lease);
  const grouped = group(reasons, earlier, body?.backup);
  const court = courtHours(courtCard(lease.property));
  const notices = grouped.notices.map((n) => {
    const facts = factsOf(answers, lease, n.reasons);
    const t = timing(n.form, n.reasons, facts, plannedOn, court);
    return { form: n.form, formLabel: formLabel(n.form), backup: Boolean(n.backup), reasons: n.reasons.map(reasonView), ...t, warnings: warningsFor({ form: n.form, reasons: n.reasons, answers, lease }) };
  });
  const notes = [];
  if (grouped.backupNeeded) {
    notes.push("The Notice to Terminate Tenancy starts the eviction by itself: the tenant can't fix it by paying or stopping. The court complaint names one notice and can still ask for the rent owed and damages.");
    notes.push("A Demand for Compliance for the other reasons is a backup: if the eviction on the Notice to Terminate fails, you can file a second case on it. The tenant can end the Demand by paying or fixing the problem, and taking rent after a Notice to Terminate can be argued to waive it (receipts will say you reserve your rights).");
  }
  if (plannedOn < today) notes.push("The planned delivery day has passed. Pick the day you'll actually deliver it, so the move-out date gives enough time.");
  return { plannedOn, answers, notices, backupNeeded: grouped.backupNeeded, dropped: grouped.dropped.map(reasonView), notes, offers: reasons.filter((r) => r.kind === "TERM").map((r) => ({ term: r.term, earlier: matchEarlier(earlier, r) })).filter((o) => o.earlier) };
}

// The answers kept on a notice (besides its reasons).
function answersFrom(body, lease) {
  return {
    caresActCovered: CARES.includes(body?.caresActCovered) ? body.caresActCovered : lease.property.caresActCovered || null,
    employerHousing: body?.employerHousing === true ? true : body?.employerHousing === false ? false : null,
    englishPrimary: body?.englishPrimary === false ? false : body?.englishPrimary === true ? true : null,
    county: clean(body?.county, 80).replace(/\s+county$/i, "") || countyOf(lease.property),
    signer: SIGNERS[body?.signer] ? body.signer : "LANDLORD",
    victimSurvivor: body?.victimSurvivor === true,
  };
}

// Make the issues and notices for a plan.
async function createNotices(lease, body, today) {
  const p = await plan(lease, body, today);
  if (p.error) return { status: 400, error: p.error };
  if (p.backupNeeded && !["BOTH", "TERMINATE_ONLY"].includes(body?.backup)) return { status: 400, error: "Choose: the Notice to Terminate only, or both notices (the Demand for Compliance as a backup)." };
  const { answers } = p;
  const made = await prisma.$transaction(async (tx) => {
    // The property's answers are asked once and kept on the property.
    const facts = lease.property.facts || {};
    await tx.property.update({
      where: { id: lease.propertyId },
      data: { ...(answers.caresActCovered ? { caresActCovered: answers.caresActCovered } : {}), ...(answers.county && !countyOf(lease.property) ? { facts: { ...facts, county: answers.county } } : {}) },
    });
    const ids = [];
    for (const n of p.notices) {
      const issueIds = [];
      const stored = [];
      for (const r of n.reasons) {
        const issue = await tx.legalIssue.create({
          data: {
            userId: lease.userId, propertyId: lease.propertyId, leaseId: lease.id, kind: REASONS[r.kind].issueKind,
            term: r.term || null, termKey: r.termKey || null, description: r.description || null, repeatOfId: r.earlier?.issueId || null,
          },
        });
        issueIds.push({ issueId: issue.id, ground: r.kind });
        const { label, earlierOffer, ...keep } = r;
        stored.push({ ...keep, issueId: issue.id });
      }
      const notice = await tx.legalNotice.create({
        data: {
          userId: lease.userId, leaseId: lease.id, form: n.form, formVersion: FORMS[n.form].version,
          answers: { ...answers, reasons: stored, backup: n.backup },
          plannedOn: new Date(`${p.plannedOn}T00:00:00Z`), moveOutOn: new Date(`${n.moveOutOn}T00:00:00Z`),
          issues: { create: issueIds },
        },
      });
      ids.push(notice.id);
    }
    return ids;
  });
  return { noticeIds: made };
}

const NOTICE_INCLUDE = { issues: { include: { issue: true } }, attempts: { orderBy: { at: "asc" } }, lease: { include: LEASE_INCLUDE } };

async function loadNotice(id, userId) {
  const n = await prisma.legalNotice.findUnique({ where: { id }, include: NOTICE_INCLUDE });
  if (!n || n.userId !== userId || n.lease.deleted) return null;
  return n;
}

// Change an unlocked notice: its delivery day, answers or reasons' details.
async function updateNotice(notice, body, today) {
  if (notice.lockedAt) return { status: 409, error: "This notice was delivered or a delivery was tried, so it can't change. Start a new notice instead." };
  if (notice.cancelledAt) return { status: 409, error: "This notice was cancelled." };
  const lease = notice.lease;
  const old = notice.answers || {};
  const plannedOn = DATE_RE.test(body?.plannedOn) ? body.plannedOn : ymd(notice.plannedOn);
  const merged = { ...old, ...answersFrom({ ...old, ...body }, lease) };
  const byIssue = new Map((Array.isArray(body?.reasons) ? body.reasons : []).map((r) => [r.issueId, r]));
  const reasons = (old.reasons || []).map((r) => {
    const c = byIssue.get(r.issueId);
    if (!c) return r;
    const next = { ...r };
    if (c.description !== undefined) next.description = clean(c.description);
    if (r.kind === "RENT" && c.amount !== undefined) next.amount = c.amount === "" || c.amount == null ? null : Number(c.amount);
    if (r.kind === "RENT" && Array.isArray(c.dueDates)) next.dueDates = c.dueDates.filter((d) => DATE_RE.test(d));
    if (r.kind === "SUBSTANTIAL" && c.substantialKind !== undefined) next.substantialKind = SUBSTANTIAL_KINDS[c.substantialKind] ? c.substantialKind : null;
    return next;
  });
  const t = timing(notice.form, reasons, factsOf(merged, lease, reasons), plannedOn, courtHours(courtCard(lease.property)));
  await prisma.$transaction(async (tx) => {
    await tx.legalNotice.update({ where: { id: notice.id }, data: { answers: { ...merged, reasons }, plannedOn: new Date(`${plannedOn}T00:00:00Z`), moveOutOn: new Date(`${t.moveOutOn}T00:00:00Z`) } });
    for (const r of reasons) if (byIssue.has(r.issueId) && r.description !== undefined) await tx.legalIssue.update({ where: { id: r.issueId }, data: { description: r.description || null } });
    if (merged.caresActCovered && merged.caresActCovered !== lease.property.caresActCovered) await tx.property.update({ where: { id: lease.propertyId }, data: { caresActCovered: merged.caresActCovered } });
  });
  return {};
}

// Log a delivery try. The first one fixes the notice for good.
async function addAttempt(notice, body) {
  if (notice.cancelledAt) return { status: 409, error: "This notice was cancelled." };
  if (notice.servedOn) return { status: 409, error: "This notice was already delivered." };
  if (!AT_RE.test(body?.at || "")) return { status: 400, error: "Give the day and time of the try." };
  if (!OUTCOMES[body?.outcome]) return { status: 400, error: `outcome must be one of: ${Object.keys(OUTCOMES).join(", ")}` };
  const at = new Date(`${body.at}:00Z`);
  const day = body.at.slice(0, 10);
  const person = clean(body.person, 200) || null;
  const data = { lockedAt: notice.lockedAt || new Date() };
  if (DELIVERED.includes(body.outcome)) {
    data.servedOn = new Date(`${day}T00:00:00Z`);
    data.serviceMethod = body.outcome === "POSTED" ? "POSTING" : "PERSONAL";
  }
  if (body.outcome === "POSTED" && notice.answers?.victimSurvivor && DATE_RE.test(body.mailedOn || "")) data.mailedOn = new Date(`${body.mailedOn}T00:00:00Z`);
  await prisma.$transaction([
    prisma.noticeAttempt.create({ data: { noticeId: notice.id, at, outcome: body.outcome, person, note: clean(body.note, 2000) || null } }),
    prisma.legalNotice.update({ where: { id: notice.id }, data }),
  ]);
  return {};
}

// What the delivery log says now: the warnings and the next step.
function deliveryView(notice) {
  const attempts = notice.attempts || [];
  const misses = [...new Set(attempts.filter((a) => a.outcome === "NO_ONE_HOME").map((a) => ymd(a.at)))];
  const serious = notice.form === "JDF_99B" && (notice.answers?.reasons || []).some((r) => r.kind === "SUBSTANTIAL");
  const victim = notice.answers?.victimSurvivor === true;
  const needed = serious ? 1 : victim ? 3 : 2;
  const warnings = [];
  const posted = attempts.find((a) => a.outcome === "POSTED");
  if (posted) {
    const before = misses.filter((d) => d <= ymd(posted.at)).length;
    if (before < needed) warnings.push(`It was posted after ${before} tr${before === 1 ? "y" : "ies"} with no one home. Posting is allowed after ${needed === 1 ? "one try" : `${needed} tries on separate days`}${serious ? " for a serious violation" : ""}.`);
    if (victim && !notice.mailedOn) warnings.push("For a victim-survivor tenant, also send a copy by certified mail with return receipt (or a commercial carrier with a receipt), and log the day.");
  }
  let next = null;
  if (notice.cancelledAt) next = null;
  else if (!notice.servedOn) {
    if (!attempts.length) next = `Deliver it on ${longDay(notice.plannedOn)}: hand it to the tenant or someone over 15 who lives there, and log each try.`;
    else if (misses.length >= needed) next = `No one was home ${misses.length === 1 ? "once" : `on ${misses.length} days`}. You can post it on the door now, and log that.`;
    else next = `No one was home. Try again ${needed - misses.length === 1 ? "on another day" : "on other days"}; after ${needed === 1 ? "one try" : `${needed} tries on separate days`} you can post it on the door.`;
  }
  // A delivery later than planned can leave too little time.
  let late = null;
  if (notice.servedOn) {
    const reasons = notice.answers?.reasons || [];
    const facts = factsOf(notice.answers || {}, notice.lease, reasons);
    const court = courtHours(courtCard(notice.lease.property));
    const needs = reasons.map((r) => noticeTimeline("CO", REASONS[r.kind].timeline, ymd(notice.servedOn), facts, court).ends).sort().pop();
    if (needs > ymd(notice.moveOutOn)) {
      late = needs;
      warnings.push(`It was delivered ${longDay(notice.servedOn)}, so the move-out date it states (${longDay(notice.moveOutOn)}) is too early: the law gives the tenant until ${longDay(needs)}. Start a new notice with a later date.`);
    }
  }
  return { needed, misses, next, warnings, late };
}

// The issue's state in words, and the earliest safe day to file.
function issueStatus(issue, notice, today) {
  const label = ISSUE_KINDS[issue.kind];
  if (issue.status === "CLOSED") return { tone: "done", line: `Closed: ${CLOSED_HOW[issue.closedHow] || "closed"}${issue.closedAt ? ` ${longDay(issue.closedAt)}` : ""}.`, fileFrom: null };
  if (!notice) return { tone: "todo", line: `No notice yet for this ${label.toLowerCase()}.`, fileFrom: null };
  const d = deliveryView(notice);
  if (!notice.printedAt && !notice.lockedAt) return { tone: "todo", line: `Print the ${FORMS[notice.form].name} and deliver it on ${longDay(notice.plannedOn)}.`, fileFrom: null };
  if (!notice.servedOn) return { tone: "todo", line: d.next, fileFrom: null };
  const court = courtHours(courtCard(notice.lease.property));
  const end = [ymd(notice.moveOutOn), d.late].filter(Boolean).sort().pop();
  const fileFrom = fileAfter("CO", end, court);
  const what = notice.form === "JDF_99B" ? "move out" : issue.kind === "UNPAID_RENT" ? "pay the rent or move out" : "fix it or move out";
  if (today <= end) return { tone: "wait", line: `Delivered ${longDay(notice.servedOn)}. The tenant has until ${longDay(end)} at 11:59 PM to ${what}.`, fileFrom, why: `The day after the notice's move-out date${fileFrom !== addDays(end, 1) ? ", on a day the court is open" : ""}.` };
  const fixed = notice.form === "JDF_99B" ? "moved out" : issue.kind === "UNPAID_RENT" ? "paid" : "fixed it";
  return { tone: "act", line: `The tenant's time ran out ${longDay(end)}. If they haven't ${fixed}, you can file from ${longDay(fileFrom)}.`, fileFrom, why: "The day after the notice's move-out date, on a day the court is open." };
}

// The newest notice (not cancelled) for an issue.
const currentNotice = (issue) =>
  (issue.notices || []).map((l) => l.notice).filter((n) => !n.cancelledAt).sort((a, b) => b.createdAt - a.createdAt)[0] || null;

function noticeView(n) {
  const d = deliveryView(n);
  return {
    id: n.id, form: n.form, formLabel: formLabel(n.form), formVersion: n.formVersion, revised: FORMS[n.form]?.revised,
    plannedOn: ymd(n.plannedOn), moveOutOn: ymd(n.moveOutOn), printedAt: n.printedAt, lockedAt: n.lockedAt, servedOn: ymd(n.servedOn), serviceMethod: n.serviceMethod,
    mailedOn: ymd(n.mailedOn), cancelledAt: n.cancelledAt, createdAt: n.createdAt,
    answers: n.answers, reasons: (n.answers?.reasons || []).map(reasonView),
    issueIds: (n.issues || []).map((l) => l.issueId),
    attempts: (n.attempts || []).map((a) => ({ id: a.id, at: a.at.toISOString().slice(0, 16), outcome: a.outcome, outcomeLabel: OUTCOMES[a.outcome], person: a.person, note: a.note })),
    delivery: d,
    warnings: [...warningsFor({ form: n.form, reasons: n.answers?.reasons || [], answers: n.answers || {}, lease: n.lease }), ...d.warnings],
  };
}

const ISSUE_INCLUDE = {
  notices: { include: { notice: { include: { attempts: { orderBy: { at: "asc" } }, issues: true, lease: { include: LEASE_INCLUDE } } } } },
  lease: { include: LEASE_INCLUDE },
  property: true,
};

function issueSummary(issue, today) {
  const notice = currentNotice(issue);
  const status = issueStatus(issue, notice, today);
  const tenants = tenantsOf(issue.lease).map(fullName).join(", ");
  const p = issue.property;
  return {
    id: issue.id, kind: issue.kind, kindLabel: ISSUE_KINDS[issue.kind], term: issue.term, description: issue.description,
    title: issue.kind === "LEASE_TERM" ? `Lease term: ${issue.term}` : ISSUE_KINDS[issue.kind],
    status: issue.status, closedHow: issue.closedHow, closedAt: issue.closedAt, repeatOfId: issue.repeatOfId,
    leaseId: issue.leaseId, propertyId: issue.propertyId, tenants,
    address: [p.address1, p.address2].filter(Boolean).join(", ") + `, ${p.city}`,
    createdAt: issue.createdAt, form: notice?.form || null, line: status.line, tone: status.tone, fileFrom: status.fileFrom, fileWhy: status.why || null,
  };
}

async function listIssues(where, today) {
  const issues = await prisma.legalIssue.findMany({ where: { ...where, lease: { deleted: false } }, include: ISSUE_INCLUDE, orderBy: { createdAt: "desc" } });
  return issues.map((i) => issueSummary(i, today));
}

// Payments received since a Notice to Terminate was delivered, with their receipts.
async function issueDetail(issue, today) {
  const summary = issueSummary(issue, today);
  const notices = (issue.notices || []).map((l) => l.notice).sort((a, b) => a.createdAt - b.createdAt).map(noticeView);
  const [repeatOf, repeats] = await Promise.all([
    issue.repeatOfId ? prisma.legalIssue.findUnique({ where: { id: issue.repeatOfId }, include: ISSUE_INCLUDE }) : null,
    prisma.legalIssue.findMany({ where: { repeatOfId: issue.id }, include: ISSUE_INCLUDE }),
  ]);
  // Other issues on the same notices.
  const siblingIds = [...new Set(notices.flatMap((n) => n.issueIds))].filter((id) => id !== issue.id);
  const siblings = siblingIds.length ? await prisma.legalIssue.findMany({ where: { id: { in: siblingIds } }, include: ISSUE_INCLUDE }) : [];
  const clause = issue.termKey?.startsWith("clause:") ? termsOf(issue.lease).find((t) => t.key === issue.termKey) : issue.termKey?.startsWith("rule:") ? termsOf(issue.lease).find((t) => t.key === issue.termKey) : null;
  const money = issue.kind === "UNPAID_RENT" ? await rentOwed(issue.lease, today) : null;
  const terminate = notices.find((n) => n.form === "JDF_99B" && n.servedOn && !n.cancelledAt);
  const receipts = terminate
    ? (await prisma.paymentReceipt.findMany({ where: { leaseId: issue.leaseId, createdAt: { gte: new Date(`${terminate.servedOn}T00:00:00Z`) } }, orderBy: { createdAt: "asc" } }))
        .filter((r) => (r.text?.notes || []).some((x) => x.startsWith("Accepted with reservation of rights")))
        .map((r) => ({ id: r.id, number: r.number, createdAt: r.createdAt, note: r.text.notes.find((x) => x.startsWith("Accepted with reservation of rights")) }))
    : [];
  const card = courtCard(issue.lease.property);
  return {
    ...summary,
    notices,
    clauseText: clause?.text || null,
    clauseSection: clause?.section || null,
    repeatOf: repeatOf ? issueSummary(repeatOf, today) : null,
    repeats: repeats.map((r) => issueSummary(r, today)),
    related: siblings.map((s) => issueSummary(s, today)),
    money,
    receipts,
    court: card ? { court: card.court, county: card.county, locations: card.locations, file: card.file, selfHelp: card.selfHelp || null } : null,
    proofWarning: issue.kind !== "UNPAID_RENT" ? "Keep proof of what happened (photos, messages, a neighbor's written account): the court will ask for it." : null,
  };
}

async function closeIssue(issue, body) {
  if (issue.status === "CLOSED") return { status: 409, error: "This issue is already closed." };
  if (!CLOSED_HOW[body?.how]) return { status: 400, error: `how must be one of: ${Object.keys(CLOSED_HOW).join(", ")}` };
  await prisma.legalIssue.update({ where: { id: issue.id }, data: { status: "CLOSED", closedHow: body.how, closedNote: clean(body.note, 2000) || null, closedAt: new Date() } });
  return {};
}

// Cancel a notice. One never delivered or tried takes its issues with it, unless
// another notice serves them.
async function cancelNotice(notice) {
  if (notice.cancelledAt) return { status: 409, error: "Already cancelled." };
  await prisma.$transaction(async (tx) => {
    await tx.legalNotice.update({ where: { id: notice.id }, data: { cancelledAt: new Date() } });
    if (notice.lockedAt) return;
    for (const l of notice.issues) {
      const others = await tx.legalNoticeIssue.count({ where: { issueId: l.issueId, noticeId: { not: notice.id }, notice: { cancelledAt: null } } });
      if (!others) await tx.legalIssue.update({ where: { id: l.issueId }, data: { status: "CLOSED", closedHow: "DROPPED", closedNote: "The notice was cancelled before it was delivered.", closedAt: new Date() } });
    }
  });
  return {};
}

// A new notice for the same issues with a later delivery day (the first one
// was delivered too late, or never got delivered).
async function redoNotice(notice, body) {
  if (!DATE_RE.test(body?.plannedOn || "")) return { status: 400, error: "Give the day you plan to deliver the new notice." };
  const lease = notice.lease;
  const reasons = notice.answers?.reasons || [];
  const t = timing(notice.form, reasons, factsOf(notice.answers || {}, lease, reasons), body.plannedOn, courtHours(courtCard(lease.property)));
  const made = await prisma.$transaction(async (tx) => {
    await tx.legalNotice.update({ where: { id: notice.id }, data: { cancelledAt: new Date() } });
    for (const l of notice.issues) await tx.legalIssue.update({ where: { id: l.issueId }, data: { status: "OPEN", closedHow: null, closedAt: null, closedNote: null } });
    return tx.legalNotice.create({
      data: {
        userId: notice.userId, leaseId: notice.leaseId, form: notice.form, formVersion: FORMS[notice.form].version, answers: notice.answers,
        plannedOn: new Date(`${body.plannedOn}T00:00:00Z`), moveOutOn: new Date(`${t.moveOutOn}T00:00:00Z`),
        issues: { create: notice.issues.map((l) => ({ issueId: l.issueId, ground: l.ground })) },
      },
    });
  });
  return { noticeId: made.id };
}

// ---- The court's PDF, filled in ----

async function fillForm(notice) {
  const { PDFDocument } = require("pdf-lib");
  const f = FORMS[notice.form];
  const doc = await PDFDocument.load(fs.readFileSync(path.join(FORMS_DIR, f.file)));
  const form = doc.getForm();
  const lease = notice.lease;
  const p = lease.property;
  const a = notice.answers || {};
  const reasons = a.reasons || [];
  const text = (name, v) => v != null && v !== "" && form.getTextField(name).setText(String(v));
  const check = (name, on = true) => on && form.getCheckBox(name).check();
  const radio = (name, v) => v && form.getRadioGroup(name).select(v);
  const facts = factsOf(a, lease, reasons);

  text("0.0", tenantsOf(lease).map(fullName).join(", "));
  check("0.1");
  const premises = { street: [p.address1, p.address2].filter(Boolean).join(", "), city: p.city, county: a.county || countyOf(p) || "" };
  const signer = SIGNERS[a.signer] || SIGNERS.LANDLORD;
  const attempts = notice.attempts || [];
  const misses = attempts.filter((x) => x.outcome === "NO_ONE_HOME").map((x) => formDay(x.at));
  const service = () => {
    if (!notice.servedOn) return;
    text("7.1", formDay(notice.servedOn));
    radio("Group6.0", notice.serviceMethod === "POSTING" ? "By Posting on the property.  Enter the date personal service was attempted in the space provided." : "By Personal Service");
    if (notice.serviceMethod === "POSTING") text("7.2", misses.join(", "));
  };

  if (notice.form === "JDF_99A") {
    const t = timing("JDF_99A", reasons, facts, ymd(notice.plannedOn), {});
    radio("Group3.0", t.timeToComply);
    const rent = reasons.find((r) => r.kind === "RENT");
    if (rent) {
      check("1A.0");
      if (rent.amount != null) text("1A.1", Number(rent.amount).toFixed(2));
      text("1A.2", (rent.dueDates || []).map(formDay).join(", "));
    }
    const terms = reasons.filter((r) => r.kind === "TERM");
    if (terms.length) {
      check("1B.0");
      text("1B.1", terms.map((r) => r.term).join("; "));
      text("1B.2", terms.map((r) => (terms.length > 1 ? `${r.term}: ${r.description || ""}` : r.description || "")).join("\n"));
    }
    const conduct = reasons.find((r) => r.kind === "CONDUCT");
    if (conduct) {
      check("1C.0");
      text("1C.1", conduct.description);
    }
    text("4.1", premises.street);
    text("4.2", premises.city);
    text("4.3", premises.county);
    if (lease.monthlyRent != null) {
      text("4.7", Number(lease.monthlyRent).toFixed(2));
      form.getDropdown("4.8").select("Month");
    }
    text("0.2", formDay(notice.moveOutOn));
    text("0.3", "11:59");
    radio("Group4.0", "PM");
    radio("Group5.0", signer);
    service();
  } else {
    const r = reasons[0];
    text("1.1", formDay(notice.moveOutOn));
    text("1.2", "11:59");
    radio("Group1.0", "PM");
    if (r.kind === "SUBSTANTIAL") {
      radio("Group2.0", "Becuase of a substantial lease violation.  Explain in the space provided.");
      if (r.substantialKind) radio("2B.0", SUBSTANTIAL_KINDS[r.substantialKind].option);
      text("3.0", r.description);
    } else {
      radio("Group2.0", "Becuase of repeat violation of a material lease term.");
      if (r.earlier?.servedOn) text("2C.2", formDay(r.earlier.servedOn));
      check("2C.1", facts.federallyCovered);
      text("3.0", [`Lease term violated: ${r.term}.`, r.description].filter(Boolean).join(" "));
    }
    text("4.1", premises.street);
    text("4.2", premises.city);
    text("4.3", premises.county);
    radio("Group5.0", signer);
    service();
  }
  // Draw each filled field's appearance, so every viewer shows the same.
  form.updateFieldAppearances();
  while (doc.getPageCount() > f.pages) doc.removePage(doc.getPageCount() - 1);
  return Buffer.from(await doc.save({ updateFieldAppearances: false }));
}

// ---- Receipts while a Notice to Terminate is pending ----

// The reservation of rights a receipt carries while a delivered Notice to
// Terminate Tenancy on the lease is still open (Taylor, 2026-12-17).
async function reservationNote(leaseId, { amount, paidOn, appliedTo }) {
  const notices = await prisma.legalNotice.findMany({
    where: { leaseId, form: "JDF_99B", cancelledAt: null, servedOn: { not: null }, issues: { some: { issue: { status: "OPEN" } } } },
    orderBy: { servedOn: "desc" },
  });
  if (!notices.length) return null;
  return `Accepted with reservation of rights. This payment of ${money(amount)}, received ${longDay(paidOn)}, is applied to ${appliedTo || "the amounts owed under the lease"}. Accepting it does not withdraw or waive the Notice to Terminate Tenancy served ${longDay(notices[0].servedOn)}, does not create a new tenancy, and does not give up the Landlord's right to go ahead with an eviction.`;
}

// ---- Needs attention ----

async function legalReminders(userId, today) {
  const notices = await prisma.legalNotice.findMany({
    where: { userId, cancelledAt: null, lease: { deleted: false }, issues: { some: { issue: { status: "OPEN" } } } },
    include: { ...NOTICE_INCLUDE, issues: { include: { issue: true } } },
  });
  const out = [];
  for (const n of notices) {
    const lease = n.lease;
    const place = [lease.property.address1, lease.property.address2].filter(Boolean).join(", ");
    const issue = n.issues.find((l) => l.issue.status === "OPEN")?.issue;
    const base = { propertyId: lease.propertyId, leaseId: lease.id, tenantIds: tenantsOf(lease).map((t) => t.id), link: `/legal/${issue.id}` };
    const name = FORMS[n.form].name;
    const d = deliveryView(n);
    if (!n.servedOn) {
      if (!n.attempts.length && ymd(n.plannedOn) > today) continue;
      const key = `legal-deliver:${n.id}:${n.attempts.length}`;
      const text = !n.attempts.length ? `${place}: deliver the ${name} (planned ${longDay(n.plannedOn)}) and log each try.` : `${place}: ${d.next}`;
      out.push({ ...base, key, kind: "LEGAL_DELIVER", at: ymd(n.plannedOn), urgent: true, text, notify: { kind: "LEGAL_DELIVER", title: text, dedupeKey: key } });
      continue;
    }
    const s = issueStatus(issue, n, today);
    if (s.tone === "act") {
      const key = `legal-expired:${n.id}`;
      out.push({ ...base, key, kind: "LEGAL_TIME_UP", at: ymd(n.moveOutOn), urgent: false, text: `${place}: ${s.line}`, notify: { kind: "LEGAL_TIME_UP", title: `${place}: ${s.line}`, dedupeKey: key } });
    }
  }
  return out;
}

module.exports = {
  FORMS, REASONS, ISSUE_KINDS, OUTCOMES, CLOSED_HOW, SIGNERS, SUBSTANTIAL_KINDS, LEASE_INCLUDE, ISSUE_INCLUDE,
  offeredFor, options, plan, createNotices, loadNotice, updateNotice, addAttempt, cancelNotice, redoNotice, fillForm,
  noticeView, issueDetail, listIssues, closeIssue, reservationNote, legalReminders, termsOf, ymd, longDay,
};
