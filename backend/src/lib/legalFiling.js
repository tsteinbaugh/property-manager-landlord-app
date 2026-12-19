// Filing the eviction case (Legal Tracker phase 2, part 3; Taylor, 2026-12-18;
// docs/legal-tracker.md, "Proposed: phase 2"). From an issue whose notice was
// delivered, the landlord prepares one filing for it and the other open issues
// on the same notice; the app fills in the court's own forms, each its own file:
// the complaint (JDF 101), its attachments (the signed lease, the notice as
// delivered, the earlier Demand for a repeat), the summons (JDF 102, the
// clerk fills in the return date) and an affidavit of service (JDF 98) for
// each defendant. The blank answer (JDF 103) and request for documents (JDF
// 108) are linked, not printed (Taylor: the clerk usually hands them over).
// Everything warns, nothing blocks: filing early, mediation not settled, a
// military status unknown.
const fs = require("fs");
const path = require("path");
const prisma = require("./prisma");
const L = require("./legalNotices");
const M = require("./mediation");

const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const ymd = (d) => (d == null ? null : new Date(d).toISOString().slice(0, 10));
const round2 = (n) => Math.round(Number(n) * 100) / 100;

// The court's forms, as shipped (checked against the court's site 2026-12-18).
const FILING_FORMS = {
  JDF_101: { file: "CO/JDF101-2024-11-22.pdf", number: "JDF 101", name: "Eviction Complaint", revised: "R: November 22, 2024", pages: 6, sha256: "e6d15ad281e4f65fd9b3a87bd972f58b40a691591c55d6a96e3e524595544bee", source: "https://www.coloradojudicial.gov/sites/default/files/2024-12/JDF101.pdf" },
  JDF_102: { file: "CO/JDF102-2025-08-08.pdf", number: "JDF 102", name: "Eviction Summons", revised: "R: August 8, 2025", pages: 4, sha256: "f146a53e1f2fd6b338d43365b02b0e02a523472d8a0999f26a479d45199e123d", source: "https://www.coloradojudicial.gov/sites/default/files/2025-08/JDF102.pdf" },
  JDF_98: { file: "CO/JDF98-2025-04-23.pdf", number: "JDF 98", name: "Affidavit of Service", revised: "R: April 23, 2025", pages: 3, sha256: "f3cfe43f1846cada7b6a6f94cb98f8bb0f0b373c5b0f51e189b3888d92d513c8", source: "https://www.coloradojudicial.gov/sites/default/files/2025-04/JDF98.pdf" },
};
// Linked, not filled in.
const LINKS = {
  JDF_103: "https://www.coloradojudicial.gov/self-help-and-forms/self-help-forms/eviction-answer-residential",
  JDF_108: "https://www.coloradojudicial.gov/forms/jdf-108",
  JDF_205: "https://www.coloradojudicial.gov/forms/jdf-205",
  JDF_206: "https://www.coloradojudicial.gov/forms/jdf-206",
  SCRA: "https://scra.dmdc.osd.mil",
  EFILING: "https://www.jbits.courts.state.co.us/efiling",
};

// What Section 17 will say, in a few words.
const MEDIATION_LINES = {
  SMALL_LANDLORD: "not required: the owner has no more than five rental units",
  MEDIATED: "held, and it didn't settle the case",
  DOESNT_QUALIFY: "not required: no tenant receives the benefits",
  DIDNT_SAY: "not required: a tenant didn't say whether they receive the benefits",
};
const COURT_TYPES = { COUNTY: "County Court", DISTRICT: "District Court" };

// C.R.S. 13-32-101(1)(c)(III.5), (1)(d): county court's fee by the money asked
// for; district court's flat. New figures from July 1, 2027. A jury is extra
// (13-71-144(1)(b)).
function filingFee(total, courtType, on) {
  const later = on >= "2027-07-01";
  if (courtType === "DISTRICT") return later ? 270 : 265;
  const t = later ? [100, 120, 150] : [95, 115, 145];
  return total < 1000 ? t[0] : total < 15000 ? t[1] : t[2];
}
const juryFee = (on) => (on >= "2027-07-01" ? 93 : 98);

const age = (dob, today) => {
  const b = ymd(dob);
  if (!b) return null;
  let a = Number(today.slice(0, 4)) - Number(b.slice(0, 4));
  if (today.slice(5) < b.slice(5)) a -= 1;
  return a;
};

async function loadIssues(ids) {
  return prisma.legalIssue.findMany({ where: { id: { in: ids } }, include: L.ISSUE_INCLUDE, orderBy: { createdAt: "asc" } });
}

// The filing that covers this issue, if any (not cancelled).
async function filingFor(issue) {
  const all = await prisma.legalFiling.findMany({ where: { leaseId: issue.leaseId, cancelledAt: null }, orderBy: { createdAt: "desc" } });
  return all.find((f) => (f.issueIds || []).includes(issue.id)) || null;
}

// Start a filing from an issue: it and the other open issues on its notice.
async function startFiling(issue, userId) {
  if (issue.status !== "OPEN") return { status: 409, error: "This issue is closed." };
  if (await filingFor(issue)) return { status: 409, error: "A filing for this issue is already started." };
  const notice = L.currentNotice(issue);
  const siblings = notice ? (await prisma.legalNoticeIssue.findMany({ where: { noticeId: notice.id }, include: { issue: true } })).map((l) => l.issue).filter((i) => i.status === "OPEN") : [];
  const ids = [...new Set([issue.id, ...siblings.map((i) => i.id)])];
  const f = await prisma.legalFiling.create({ data: { userId, leaseId: issue.leaseId, issueIds: ids, answers: {} } });
  return { filingId: f.id };
}

async function loadFiling(id, userId) {
  const f = await prisma.legalFiling.findUnique({ where: { id }, include: { lease: { include: { ...L.LEASE_INCLUDE, property: { include: { entity: true } } } } } });
  return f && f.userId === userId && !f.lease.deleted ? f : null;
}

const BOOL = (v) => (v === true || v === false ? v : null);
const clean = (v, max = 4000) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const num = (v) => (v === "" || v == null ? null : Number.isFinite(Number(v)) && Number(v) >= 0 ? round2(v) : undefined);

// The filing form's answers, checked. Only the fields given change.
function updateAnswers(filing, body) {
  if (filing.filedOn) return { status: 409, error: "This case is filed: its papers are kept as filed." };
  const a = { ...(filing.answers || {}) };
  const b = body || {};
  const has = (k) => Object.prototype.hasOwnProperty.call(b, k);
  if (has("courtType")) {
    if (!COURT_TYPES[b.courtType]) return { status: 400, error: "courtType must be COUNTY or DISTRICT." };
    a.courtType = b.courtType;
  }
  for (const k of ["interpreter", "remote", "jury", "otherOccupants", "victimSurvivorConsent"]) if (has(k)) a[k] = BOOL(b[k]);
  for (const k of ["interpreterLanguage", "signerName", "damagesWhat"]) if (has(k)) a[k] = clean(b[k], 200) || null;
  if (has("explanation")) a.explanation = clean(b.explanation, 12000) || null;
  for (const k of ["damages", "damagesPerDay", "rentPerDay"]) {
    if (!has(k)) continue;
    const v = num(b[k]);
    if (v === undefined) return { status: 400, error: `${k} must be an amount.` };
    a[k] = v;
  }
  if (has("excluded")) a.excluded = Array.isArray(b.excluded) ? b.excluded.map(String) : [];
  if (has("extraDefendants")) a.extraDefendants = (Array.isArray(b.extraDefendants) ? b.extraDefendants : []).map((x) => clean(x, 120)).filter(Boolean);
  if (has("issueIds")) {
    if (!Array.isArray(b.issueIds) || !b.issueIds.length || b.issueIds.some((id) => !(filing.issueIds || []).includes(id))) return { status: 400, error: "Pick from the issues this filing started with." };
    a.leftOut = (filing.issueIds || []).filter((id) => !b.issueIds.includes(id));
  }
  return { answers: a };
}

async function saveAnswers(filing, body) {
  const out = updateAnswers(filing, body);
  if (out.error) return out;
  await prisma.legalFiling.update({ where: { id: filing.id }, data: { answers: out.answers } });
  return {};
}

async function cancelFiling(filing) {
  if (filing.filedOn) return { status: 409, error: "This case is filed: it stays." };
  await prisma.legalFiling.update({ where: { id: filing.id }, data: { cancelledAt: new Date() } });
  return {};
}

// The explanation for Section 12, from each issue and its notice, in the
// landlord's words and the lease's exact clause text (magistrates want the
// clause itself; Taylor's lesson 1).
function explain(issues, lease, money) {
  const terms = L.termsOf(lease);
  const parts = [];
  for (const i of issues) {
    const n = L.currentNotice(i);
    const reason = (n?.answers?.reasons || []).find((r) => r.issueId === i.id) || {};
    const served = n?.servedOn ? `The ${L.FORMS[n.form].name} served ${L.longDay(n.servedOn)} gave the Tenants until ${L.longDay(n.moveOutOn)}` : null;
    if (i.kind === "UNPAID_RENT") {
      const dates = money?.dueDates?.length ? ` due ${money.dueDates.map(L.longDay).join(", ")}` : "";
      parts.push(`Unpaid rent: the Tenants owe ${L.money(money?.amount || 0)} in rent${dates}. ${served ? `${served} to pay it or move out, and they did neither.` : ""}`.trim());
    } else if (i.kind === "LEASE_TERM") {
      const t = terms.find((x) => x.key === i.termKey);
      const quote = t?.text ? ` The lease says${t.section ? ` (${t.section})` : ""}: "${t.text.replace(/\s+/g, " ").trim()}"` : "";
      const repeat = n?.form === "JDF_99B" ? ` This is a repeat of a violation of the same term${reason.earlier?.servedOn ? ` in the Demand for Compliance served ${L.longDay(reason.earlier.servedOn)} (Attachment 3)` : ""}.` : "";
      const after = served ? ` ${served} to ${n.form === "JDF_99B" ? "move out" : "fix it or move out"}, and they did not.` : "";
      parts.push(`Lease term violated: ${i.term}.${quote} What happened: ${i.description || ""}${repeat}${after}`.replace(/\s+/g, " ").trim());
    } else if (i.kind === "CONDUCT") {
      parts.push(`Disturbing conduct or nuisance: ${i.description || ""}${served ? ` ${served} to stop or move out, and they did not.` : ""}`.trim());
    } else if (i.kind === "SUBSTANTIAL") {
      const k = L.SUBSTANTIAL_KINDS[reason.substantialKind];
      parts.push(`Substantial violation${k ? ` (${k.label.toLowerCase()})` : ""}: ${i.description || reason.description || ""}${served ? ` ${served} to move out, and they did not.` : ""}`.trim());
    }
  }
  return parts.join("\n\n");
}

// Everything the filing card shows, and what the papers are filled in from.
async function filingView(filing, today) {
  const lease = filing.lease;
  const p = lease.property;
  const entity = p.entity || {};
  const a = filing.answers || {};
  const allIssues = await loadIssues(filing.issueIds || []);
  const issues = allIssues.filter((i) => !(a.leftOut || []).includes(i.id));
  const notices = [...new Map(issues.map(L.currentNotice).filter(Boolean).map((n) => [n.id, n])).values()];
  const notice = notices.filter((n) => n.servedOn).sort((x, y) => ymd(y.servedOn).localeCompare(ymd(x.servedOn)))[0] || null;
  const statuses = issues.map((i) => L.issueStatus(i, L.currentNotice(i), today));
  const fileFrom = statuses.map((s) => s.fileFrom).filter(Boolean).sort().pop() || null;
  const rent = issues.some((i) => i.kind === "UNPAID_RENT") ? await L.rentOwed(lease, today) : null;
  const courtType = a.courtType || "COUNTY";
  const card = L.courtCard(p);

  // Defendants: every tenant, adults on the lease's occupants, "and all other occupants".
  const tenants = L.tenantsOf(lease);
  const occupants = await prisma.occupant.findMany({ where: { tenantId: { in: tenants.map((t) => t.id) } }, orderBy: { name: "asc" } });
  const excluded = new Set(a.excluded || []);
  const people = [
    ...tenants.map((t) => ({ id: t.id, name: L.fullName(t), kind: "TENANT", servicemember: t.isServicemember ?? null, included: !excluded.has(t.id) })),
    ...occupants.filter((o) => (age(o.dateOfBirth, today) ?? 18) >= 18).map((o) => ({ id: o.id, name: o.name, kind: "OCCUPANT", adult: o.dateOfBirth ? true : null, servicemember: null, included: !excluded.has(o.id) })),
    ...(a.extraDefendants || []).map((name, i) => ({ id: `extra:${i}`, name, kind: "OTHER", servicemember: null, included: true })),
  ];
  const defendants = people.filter((x) => x.included);
  const otherOccupants = a.otherOccupants !== false;
  const defendantLine = [...defendants.map((d) => d.name), ...(otherOccupants ? ["and all other occupants"] : [])].join(", ");

  // Money.
  const lateFees = rent?.lateFees || 0;
  const rentAmount = rent?.amount || 0;
  const rentPerDay = a.rentPerDay != null ? a.rentPerDay : lease.monthlyRent != null ? round2((Number(lease.monthlyRent) * 12) / 365) : null;
  const damages = a.damages || 0;
  const total = round2(rentAmount + lateFees + damages);
  const fee = filingFee(total, courtType, today) + (a.jury ? juryFee(today) : 0);

  // Military service (JDF 101, section 14): Yes if any tenant is, No only when every tenant answered.
  const tenantsMil = defendants.filter((d) => d.kind === "TENANT").map((d) => d.servicemember);
  const military = tenantsMil.some((x) => x === true) ? true : tenantsMil.length && tenantsMil.every((x) => x === false) ? false : null;

  // Mediation (section 17).
  const mediation = issues.length ? await M.mediationView(issues[0], today) : null;
  const boxes = [];
  if (mediation?.complaint) boxes.push(mediation.complaint);
  if (mediation?.complaint === "DIDNT_SAY" && (mediation.tenants || []).some((t) => t.answer === "NO")) boxes.push("DOESNT_QUALIFY");

  const victim = notices.some((n) => n.answers?.victimSurvivor === true);
  const facts = p.facts || {};
  const mortgage = facts.caresActCovered === "NO" ? false : BOOL(facts.federallyBackedMortgage);
  const repeat = issues.find((i) => L.currentNotice(i)?.form === "JDF_99B" && i.kind === "LEASE_TERM");
  const repeatReason = repeat ? (L.currentNotice(repeat).answers?.reasons || []).find((r) => r.issueId === repeat.id) : null;

  const explanation = a.explanation || explain(issues, lease, rent);
  const warnings = [];
  if (!notice) warnings.push("No notice on these issues has been delivered. The complaint certifies the notice served and its time run out.");
  if (notices.length > 1) warnings.push("These issues are on different notices; the complaint names one. File the others separately, or leave them out.");
  if (fileFrom && today < fileFrom) warnings.push(`The tenant's time hasn't run out: the earliest safe day to file is ${L.longDay(fileFrom)}. You can prepare the papers now.`);
  if (mediation && !mediation.complaint) warnings.push(mediation.tone === "act" ? `Mediation: ${mediation.line}` : "Mediation isn't settled yet: see the Mediation section.");
  if (mediation?.question && today <= mediation.question.answerBy && (mediation.tenants || []).some((t) => !t.answer)) warnings.push(`The tenants have until ${L.longDay(mediation.question.answerBy)} to answer the question about benefits. Filing before then risks the case being dismissed if one of them receives SSI, SSDI or Colorado Works.`);
  if (military === null) warnings.push(`Answer "Active-duty servicemember?" on each tenant's page. Check each one at the Defense Department's site (${LINKS.SCRA}) and keep the result: the court asks before any judgment by default.`);
  if (mortgage === null) warnings.push("Answer \"Does the property have a federally backed mortgage?\" on the property page (Legal and financial).");
  if (!lease.documentKey) warnings.push("Upload the signed lease on the lease page: it's Attachment 1.");
  if (entity.entityType && entity.entityType !== "PERSONAL") {
    warnings.push(`${entity.legalName || "This owner"} is a company. A company files through an attorney, unless it has no more than three owners, the amount is $15,000 or less, and its manager or an authorized officer (not a property manager) files for it and brings proof of authority to the court (C.R.S. 13-1-127).${total > 15000 ? " The amount here is over $15,000: hire an attorney." : ""}`);
  }
  if (courtType === "COUNTY" && total > 25000) warnings.push("More than $25,000 in county court: by filing there you agree to limit the award to $25,000.");
  // The summons' footer asks for the tenant's primary language; the court posts a Spanish one (co-form-jdf102-primary-language).
  const others = tenants.filter((t) => t.primaryLanguage && t.primaryLanguage !== "ENGLISH");
  const spanish = others.filter((t) => t.primaryLanguage === "SPANISH");
  if (spanish.length) warnings.push(`The summons form says it must be in the tenant's primary language. ${spanish.map(L.fullName).join(", ")}: Spanish. The court posts a Spanish summons; fill it in by hand with the same answers and serve it with the English one.`);
  if (others.length > spanish.length) warnings.push(`The summons form says it must be in the tenant's primary language, and the court posts only English and Spanish. For ${others.filter((t) => t.primaryLanguage !== "SPANISH").map(L.fullName).join(", ")}, serve the English summons with a translation if you can get one.`);
  if (victim && a.victimSurvivorConsent == null) warnings.push("A tenant told you they're a victim-survivor: answer whether they agreed to share that with the court.");
  // A reminder, not a warning: it never goes away.
  const reminder = `${today < "2027-01-01" ? "From January 1, 2027, black" : "Black"} out any birth date, Social Security, driver's license or account number in the papers you attach (C.R.S. 13-40-110.2).`;

  const attachments = [
    { n: 1, key: "lease", title: "The signed lease", ready: Boolean(lease.documentKey) },
    ...(notice ? [{ n: 2, key: "notice", title: `The ${L.FORMS[notice.form].name} as delivered`, ready: true }] : []),
    ...(repeatReason?.earlier?.noticeId ? [{ n: 3, key: "earlier", title: "The earlier Demand for Compliance", ready: true }] : []),
  ];

  return {
    id: filing.id, issueIds: filing.issueIds, issues: allIssues.map((i) => ({ id: i.id, kind: i.kind, title: i.kind === "LEASE_TERM" ? `Lease term: ${i.term}` : L.ISSUE_KINDS[i.kind], included: !(a.leftOut || []).includes(i.id), status: i.status })),
    filedOn: ymd(filing.filedOn), caseNumber: filing.caseNumber, cancelledAt: filing.cancelledAt,
    answers: { courtType, interpreter: a.interpreter ?? null, interpreterLanguage: a.interpreterLanguage || null, remote: a.remote ?? null, jury: a.jury ?? null, otherOccupants, damages: a.damages ?? null, damagesPerDay: a.damagesPerDay ?? null, damagesWhat: a.damagesWhat || null, rentPerDay, signerName: a.signerName || null, victimSurvivorConsent: a.victimSurvivorConsent ?? null, explanation, explanationEdited: Boolean(a.explanation) },
    people, defendantLine,
    plaintiff: entity.legalName || "Landlord",
    notice: notice ? { id: notice.id, form: notice.form, formLabel: `${L.FORMS[notice.form].name} (${L.FORMS[notice.form].number})`, servedOn: ymd(notice.servedOn), method: notice.serviceMethod, moveOutOn: ymd(notice.moveOutOn) } : null,
    fileFrom,
    money: { rent: rentAmount, lateFees, dueDates: rent?.dueDates || [], rentPerDay, damages, total, fee, jury: a.jury ? juryFee(today) : 0 },
    military, mortgage, mediationBoxes: boxes, mediationLine: MEDIATION_LINES[boxes[0]] || "not settled yet (see the Mediation section)", victim,
    court: card ? { court: card.court, county: card.county, address: card.locations?.[0]?.mailingAddress || card.locations?.[0]?.address || null, file: card.file || null } : null,
    attachments,
    documents: [
      { key: "complaint", title: "Eviction Complaint (JDF 101)", note: "Sign Section 18 and fill in the date and place you sign." },
      ...attachments.map((x) => ({ key: `attachment-${x.n}`, title: `Attachment ${x.n}: ${x.title}`, note: x.ready ? `Labeled "Attachment ${x.n}" at the top of each page.` : "Upload it first.", ready: x.ready })),
      { key: "summons", title: "Eviction Summons (JDF 102)", note: "The clerk fills in the return date and signs it when you file." },
      ...defendants.map((d) => ({ key: `affidavit:${d.id}`, title: `Affidavit of Service (JDF 98): ${d.name}`, note: "For whoever serves them: they fill in how and when, and sign." })),
    ],
    links: LINKS,
    warnings,
    reminder,
  };
}

// ---- The court's PDFs, filled in ----

async function loadForm(key) {
  const { PDFDocument } = require("pdf-lib");
  return PDFDocument.load(fs.readFileSync(path.join(L.FORMS_DIR, FILING_FORMS[key].file)));
}
const filler = (form) => ({
  text: (name, v) => v != null && v !== "" && form.getTextField(name).setText(String(v)),
  // One line that may run long (the caption's tenants): shrink it to fit.
  fit: async (name, v, max, doc) => {
    if (v == null || v === "") return;
    const { StandardFonts } = require("pdf-lib");
    const font = await doc.embedFont(StandardFonts.Helvetica);
    const field = form.getTextField(name);
    const width = field.acroField.getWidgets()[0].getRectangle().width - 4;
    field.setText(String(v));
    field.setFontSize(Math.max(5, Math.min(max, Math.floor((width / font.widthOfTextAtSize(String(v), 1)) * 10) / 10)));
  },
  check: (name, on = true) => on && form.getCheckBox(name).check(),
  radio: (name, v) => v && form.getRadioGroup(name).select(v),
});
const finish = async (doc, key, keepExtra = false) => {
  doc.getForm().updateFieldAppearances();
  const keep = FILING_FORMS[key].pages + (keepExtra ? 1 : 0);
  while (doc.getPageCount() > keep) doc.removePage(doc.getPageCount() - 1);
  return Buffer.from(await doc.save({ updateFieldAppearances: false }));
};
const mailing = (e) => ({
  street: [e.mailingStreet, e.mailingUnit].filter(Boolean).join(", ") || e.mailingAddress || "",
  city: e.mailingCity || "", state: e.mailingState || "", zip: e.mailingZip || "",
});

// Section 12's box has 29 ruled lines 13.2 points apart; at 11.9 points
// pdf-lib's line spacing (1.11 times the size) lands each line on a rule.
// What doesn't fit goes on the additional page (Section 19).
const RULED = { size: 11.9, lines: 29 };
async function split(text, doc, width) {
  const { StandardFonts } = require("pdf-lib");
  const font = await doc.embedFont(StandardFonts.Helvetica);
  const w = (t) => font.widthOfTextAtSize(t, RULED.size);
  const more = " (continued in Section 19)";
  let used = 0;
  const paras = text.split("\n");
  for (let p = 0; p < paras.length; p++) {
    const words = paras[p].split(" ");
    let line = "";
    for (let i = 0; i < words.length; i++) {
      const next = line ? `${line} ${words[i]}` : words[i];
      if (w(next) <= width) {
        line = next;
        continue;
      }
      used += 1;
      line = words[i];
      if (used >= RULED.lines - 1) {
        // The last line ends with the pointer to Section 19.
        const done = [...paras.slice(0, p), words.slice(0, i).join(" ")].join("\n");
        const rest = [words.slice(i).join(" "), ...paras.slice(p + 1)].join("\n");
        return [`${done}${more}`, rest];
      }
    }
    used += 1;
  }
  return [text, ""];
}

async function complaintPdf(filing, v) {
  const { PDFName, PDFNumber } = require("pdf-lib");
  const doc = await loadForm("JDF_101");
  const form = doc.getForm();
  const { text, check, radio, fit } = filler(form);
  const p = filing.lease.property;
  const e = p.entity || {};
  const m = mailing(e);
  const a = v.answers;
  radio("Group1.1", a.courtType === "DISTRICT" ? "Check if in District court." : "Check if in County Court.");
  text("Court County", v.court?.county || L.countyOf(p));
  text("Court Address", v.court?.address);
  text("π", v.plaintiff);
  await fit("∆", v.defendantLine, 9, doc);
  text("Name", v.plaintiff);
  text("Street address", m.street);
  text("City", m.city);
  text("State", m.state);
  text("Zip", m.zip);
  text("Phone", e.contactPhone);
  text("Email", e.contactEmail);
  if (a.interpreter === true) {
    radio("Group6.1", "Yes I need an interpreter.  Enter the language in the next field.");
    text("6.2", a.interpreterLanguage);
  } else if (a.interpreter === false) radio("Group6.1", "No, I don't need an interpreter.");
  if (a.remote === true) radio("Group6.3", "Check if remotely by phone or video.");
  else if (a.remote === false) radio("Group6.3", "Check if in-person at the courthouse.");
  // 7: tenants; 8: the home.
  text("7.0", v.people.filter((x) => x.included).map((x) => x.name).concat(a.otherOccupants ? ["And all other occupants"] : []).join("\n"));
  text("7.1", [p.address1, p.address2].filter(Boolean).join(", "));
  text("7.2", p.city);
  text("7.3", v.court?.county || L.countyOf(p));
  text("7.4", p.zip);
  text("7.5", p.facts?.legalSubdivision);
  text("7.6", p.facts?.legalLot);
  text("7.7", p.facts?.legalBlock);
  if (v.mortgage != null) radio("Group7.8", v.mortgage ? "Yes." : "No.");
  // 9: a written lease, Attachment 1.
  radio("Group8.1", "Written.  Attach a copy of the lease to this document before you file.");
  // 10: the notice.
  if (v.notice) {
    text("8.1", L.formDay(v.notice.servedOn));
    radio("Group8.2", v.notice.form === "JDF_99B" ? "Notice to Terminate Tenancy (JDF 99 B)." : "Demand for Compliance (JDF 99 A).");
    if (v.notice.method === "POSTING") {
      radio("Group8.3", "Posting on the property (after two failed attempts at personal service).  Enter attempt dates in the provided fields.");
      const n = await prisma.legalNotice.findUnique({ where: { id: v.notice.id }, include: { attempts: { orderBy: { at: "asc" } } } });
      const misses = n.attempts.filter((x) => x.outcome === "NO_ONE_HOME").map((x) => L.formDay(x.at));
      text("8.4", misses[0]);
      text("8.5", misses[1]);
    } else radio("Group8.3", "By personal service under C.R.S. § 13-40-108.");
  }
  // 11: the causes.
  const kinds = new Set(v.issues.filter((i) => i.included).map((i) => i.kind));
  if (kinds.has("UNPAID_RENT")) {
    check("10A.1");
    text("10A.2", v.money.rent.toFixed(2));
    text("10A.3", v.money.lateFees.toFixed(2));
    text("10A.4", v.money.dueDates.map(L.formDay).join(", "));
    if (v.money.rentPerDay != null) text("10A.5", Number(v.money.rentPerDay).toFixed(2));
  }
  if (kinds.has("LEASE_TERM")) {
    check("10B.1");
    check("10B.2", v.attachments.some((x) => x.n === 3));
  }
  check("10C.1", kinds.has("SUBSTANTIAL"));
  check("10F.0", kinds.has("CONDUCT"));
  // 12: the explanation (the rest on the additional page).
  const extra = [];
  const box11 = form.getTextField("11.0");
  const [box, rest] = await split(a.explanation || "", doc, box11.acroField.getWidgets()[0].getRectangle().width - 4);
  text("11.0", box);
  box11.setFontSize(RULED.size);
  if (rest) extra.push(`Section 12, continued:\n${rest}`);
  if (v.victim && a.victimSurvivorConsent === true) extra.push("A Tenant has told the Landlord that they are a victim-survivor and has agreed to share that with the court (C.R.S. 13-40-110(3.5)).");
  // 13: damages and the total.
  if (a.damages) {
    check("12.0");
    text("12.1", Number(a.damages).toFixed(2));
    if (a.damagesPerDay != null) text("12.2", Number(a.damagesPerDay).toFixed(2));
  }
  // The total's line has two read-only fields the form's own script fills and
  // keeps out of view (12.3 hidden, 12.4 print-only); this copy shows 12.4.
  text("12.3", v.money.total.toFixed(2));
  text("12.4", v.money.total.toFixed(2));
  form.getTextField("12.4").acroField.getWidgets()[0].dict.set(PDFName.of("F"), PDFNumber.of(4));
  // 14: military; 15: jury.
  if (v.military != null) radio("Group13.1", v.military ? "Yes." : "No.");
  check("14.1", a.jury === true);
  // 17: mediation.
  if (v.mediationBoxes.includes("MEDIATED")) radio("Group15.1", "Yes, but it was unsuccessful.");
  else if (v.mediationBoxes.length) {
    radio("Group15.1", "No.  Check why below.");
    check("15.2", v.mediationBoxes.includes("DOESNT_QUALIFY"));
    check("15.3", v.mediationBoxes.includes("DIDNT_SAY"));
    check("15.5", v.mediationBoxes.includes("SMALL_LANDLORD"));
  }
  // 18: the signer's name; the date, place and signature are written by hand.
  text("Sig1_Name", a.signerName);
  if (extra.length) text("19.0", extra.join("\n\n"));
  return finish(doc, "JDF_101", extra.length > 0);
}

async function summonsPdf(filing, v) {
  const doc = await loadForm("JDF_102");
  const form = doc.getForm();
  const { text, fit } = filler(form);
  const p = filing.lease.property;
  const e = p.entity || {};
  const m = mailing(e);
  form.getDropdown("Court").select(COURT_TYPES[v.answers.courtType]);
  text("Court County", v.court?.county || L.countyOf(p));
  text("Court Address", v.court?.address);
  text("π", v.plaintiff);
  await fit("∆", v.defendantLine, 9, doc);
  // Section 5: the plaintiff's address and phone (the clerk signs and dates it).
  text("8.4", [m.street, m.city, [m.state, m.zip].filter(Boolean).join(" ")].filter(Boolean).join(", "));
  text("8.5", e.contactPhone);
  return finish(doc, "JDF_102");
}

// For one defendant: the caption and their name; the server fills in the rest.
async function affidavitPdf(filing, v, personId) {
  const person = v.people.find((x) => x.id === personId && x.included);
  if (!person) return null;
  const doc = await loadForm("JDF_98");
  const form = doc.getForm();
  const { text, fit } = filler(form);
  const p = filing.lease.property;
  const e = p.entity || {};
  const m = mailing(e);
  form.getDropdown("Court_Type").select(COURT_TYPES[v.answers.courtType]);
  text("Court_County", v.court?.county || L.countyOf(p));
  text("Court_Address", v.court?.address);
  text("π", v.plaintiff);
  await fit("∆", v.defendantLine, 9, doc);
  text("Name", v.plaintiff);
  text("Street address", m.street);
  text("CSZ", [m.city, [m.state, m.zip].filter(Boolean).join(" ")].filter(Boolean).join(", "));
  text("Phone", e.contactPhone);
  text("Email", e.contactEmail);
  text("7.1", person.name);
  return finish(doc, "JDF_98");
}

// An attachment with "Attachment N" at the top of each page.
async function labeled(buffer, n) {
  const { PDFDocument, StandardFonts, rgb } = require("pdf-lib");
  const doc = await PDFDocument.load(buffer, { ignoreEncryption: true });
  const font = await doc.embedFont(StandardFonts.HelveticaBold);
  for (const page of doc.getPages()) {
    const { width, height } = page.getSize();
    const label = `Attachment ${n}`;
    const w = font.widthOfTextAtSize(label, 11);
    page.drawRectangle({ x: width - w - 30, y: height - 28, width: w + 12, height: 18, color: rgb(1, 1, 1), borderColor: rgb(0, 0, 0), borderWidth: 0.75 });
    page.drawText(label, { x: width - w - 24, y: height - 23, size: 11, font });
  }
  return Buffer.from(await doc.save());
}

async function attachmentPdf(filing, v, n, r2) {
  const lease = filing.lease;
  if (n === 1) {
    if (!lease.documentKey) return { status: 409, error: "Upload the signed lease on the lease page first." };
    const bytes = await r2.getObject(lease.documentKey);
    if (bytes.slice(0, 4).toString() !== "%PDF") return { status: 409, error: "The signed lease isn't a PDF: print it and write \"Attachment 1\" at the top of each page." };
    return { pdf: await labeled(bytes, 1) };
  }
  if (n === 2 && v.notice) {
    const notice = await L.loadNotice(v.notice.id, filing.userId);
    return { pdf: await labeled(await L.fillForm(notice), 2) };
  }
  if (n === 3) {
    const repeat = (await loadIssues(v.issues.filter((i) => i.included).map((i) => i.id))).find((i) => L.currentNotice(i)?.form === "JDF_99B");
    const r = repeat && (L.currentNotice(repeat).answers?.reasons || []).find((x) => x.issueId === repeat.id);
    if (r?.earlier?.noticeId) {
      const earlier = await L.loadNotice(r.earlier.noticeId, filing.userId);
      if (earlier) return { pdf: await labeled(await L.fillForm(earlier), 3) };
    }
  }
  return { status: 404, error: "No such attachment." };
}

module.exports = { FILING_FORMS, LINKS, COURT_TYPES, filingFee, juryFee, filingFor, startFiling, loadFiling, saveAnswers, cancelFiling, filingView, complaintPdf, summonsPdf, affidavitPdf, attachmentPdf, explain };
