// Colorado's mandatory mediation before an eviction (C.R.S. 13-40-110(1)(a)-(d);
// Legal Tracker phase 2, part 2; Taylor, 2026-12-18; docs/legal-tracker.md).
// A tenant who receives SSI, SSDI or Colorado Works cash assistance gets
// mediation before the landlord files, unless the tenant didn't say, or
// declined in writing to say, when the landlord asked in writing. An owner
// with five or fewer single-family rental homes and no more than five units in
// all is exempt. The complaint (JDF 101, section 17) swears to which applies.
//
// The written question goes from the issue page as a formal notice: into each
// tenant's portal (answered there), e-mailed, and printed for anyone with
// neither; the landlord records answers that come back on paper. It is asked
// only once there's an issue, never at application or move-in (Taylor agreed,
// 2026-12-18): the complaint speaks to the tenant's situation at filing.
// Everything warns, nothing blocks.
const prisma = require("./prisma");
const { sendNotice, tenantsOf, fullName, longDay } = require("./formalNotices");
const { buildNoticePdf } = require("./noticePdf");

const DAY = 86400000;
const ymd = (d) => (d == null ? null : new Date(d).toISOString().slice(0, 10));
const addDays = (day, n) => ymd(new Date(new Date(`${day}T00:00:00Z`).getTime() + n * DAY));
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
// The tenants answer by the end of the notice's time (Taylor, 2026-12-18):
// the landlord can't file before then anyway, so asking the day the notice is
// delivered adds no wait. Asked after that time has run, they get 7 days.
const ANSWER_DAYS = 7;
function answerByFor(issue, today) {
  const notice = (issue.notices || []).map((l) => l.notice).filter((n) => n && !n.cancelledAt).sort((a, b) => b.createdAt - a.createdAt)[0];
  const end = notice ? ymd(notice.moveOutOn) : null;
  return end && end > today ? end : addDays(today, ANSWER_DAYS);
}

const ANSWERS = { YES: "Yes, I receive one of them", NO: "No", DECLINED: "I'd rather not say" };
const OUTCOMES = {
  UNSUCCESSFUL: "Held, no agreement",
  AGREEMENT: "Held, reached an agreement",
  NO_SHOW: "The tenant didn't take part",
};
const ODR_URL = "https://www.coloradojudicial.gov/court-services/mediation-services-and-other-dispute-resolution-options/mandatory-pre-eviction-mediation-new-legislation-6723";
const UNITS_LABEL = "Does this owner have no more than five rental units in all, counting single-family homes?";

const offered = (lease) => lease?.property?.state === "CO";

// The statute's two conditions ("five or fewer single-family rental homes and
// no more than five total rental units, including any single-family homes")
// come down to the units: five units in all can't hold more than five homes.
// EXEMPT, NOT_EXEMPT (more than five units, or more than five homes, which
// means more than five units), or UNKNOWN (with what to answer).
function ownerExemption(entity) {
  const f = entity?.facts || {};
  if (f.fiveOrFewerUnitsTotalCO === true) return { status: "EXEMPT" };
  if (f.fiveOrFewerUnitsTotalCO === false || f.fiveOrFewerSingleFamilyCO === false) return { status: "NOT_EXEMPT" };
  return { status: "UNKNOWN", missing: [UNITS_LABEL] };
}

// The question as sent: a formal notice's text.
function draftQuestion(lease, today, answerBy) {
  const entity = lease.property?.entity || {};
  const p = lease.property;
  const tenants = tenantsOf(lease);
  const address = [[p.address1, p.address2].filter(Boolean).join(", "), [p.city, [p.state, p.zip].filter(Boolean).join(" ")].filter(Boolean).join(", ")].filter(Boolean).join(", ");
  const landlord = entity.legalName || "Your landlord";
  const contact = [entity.contactEmail, entity.contactPhone].filter(Boolean).join(", ");
  return {
    answerBy,
    text: {
      title: "Question About Benefits (Mediation Before an Eviction)",
      dateLine: `Date notice was sent: ${longDay(today)}`,
      to: `To: ${tenants.map((lt) => fullName(lt.tenant)).join(", ") || "Tenant"}, ${address}`,
      leaseLine: `This notice is given under the lease for ${address} that began on ${longDay(lease.startDate)}.`,
      paragraphs: [
        "Colorado law (C.R.S. 13-40-110) gives a tenant who receives Supplemental Security Income (SSI), Social Security Disability Insurance (SSDI) or Colorado Works cash assistance the right to mediation with the landlord before the landlord files an eviction case. The mediation costs the tenant nothing.",
        "Question: Do you receive SSI, SSDI or Colorado Works cash assistance?",
        `Please answer in writing by ${longDay(answerBy)}: in your tenant portal, or by marking an answer below, signing, and returning this page to ${landlord}${contact ? ` (${contact})` : ""}. Each tenant answers for themselves.`,
        "If you don't answer, or choose not to say, the landlord may file an eviction case without mediation.",
      ],
      lines: [],
      signoff: [
        `${landlord}${contact ? `, ${contact}` : ""}`,
        "",
        "Tenant's answer:   [  ] Yes    [  ] No    [  ] I'd rather not say",
        "Tenant's name: ______________________________",
        "Signature: ______________________________   Date: ______________",
      ],
    },
  };
}

// The latest question on this lease asked since the issue was opened.
async function questionFor(issue) {
  return prisma.benefitsQuestion.findFirst({ where: { leaseId: issue.leaseId, createdAt: { gte: issue.createdAt } }, orderBy: { createdAt: "desc" } });
}

// What the issue page's Mediation card shows, and the complaint's line.
async function mediationView(issue, today) {
  const lease = issue.lease;
  if (!offered(lease)) return null;
  const owner = ownerExemption(lease.property?.entity);
  const base = { owner, ownerId: lease.property?.entityId || null, outcomes: OUTCOMES, answers: ANSWERS, odrUrl: ODR_URL };
  if (owner.status === "EXEMPT") {
    return { ...base, tone: "done", complaint: "SMALL_LANDLORD", line: "No mediation needed: the owner page says this owner has no more than five rental units in all." };
  }
  const q = await questionFor(issue);
  const tenants = tenantsOf(lease).map((lt) => lt.tenant);
  if (!q) {
    const { text, answerBy } = draftQuestion(lease, today, answerByFor(issue, today));
    const ownerLine = owner.status === "UNKNOWN" ? " If this owner has no more than five rental units in all, answer that on the owner page instead: then no mediation is needed." : "";
    return { ...base, tone: "todo", line: `Ask the tenants in writing whether they receive SSI, SSDI or Colorado Works cash assistance, the day the notice is delivered: they answer by the end of the notice's time, so it adds no wait. A tenant who does gets mediation before you file.${ownerLine}`, draft: { text, answerBy } };
  }
  const access = await prisma.portalAccess.findMany({ where: { tenantId: { in: tenants.map((t) => t.id) }, disabledAt: null }, select: { tenantId: true } });
  const deliveries = q.sentNoticeId ? await prisma.noticeDelivery.findMany({ where: { sentNoticeId: q.sentNoticeId } }) : [];
  const answerBy = ymd(q.answerBy);
  const late = today > answerBy;
  const perTenant = tenants.map((t) => {
    const a = q.answers?.[t.id];
    const d = deliveries.find((x) => x.tenantId === t.id);
    return {
      id: t.id, name: fullName(t), answer: a?.answer || null, answerLabel: a ? ANSWERS[a.answer] : null, at: a?.at || null, by: a?.by || null, note: a?.note || null,
      inPortal: access.some((x) => x.tenantId === t.id), emailed: Boolean(d?.emailTo), paperNeeded: Boolean(d?.paperNeeded) && !d?.paperMethod,
    };
  });
  const out = { ...base, question: { id: q.id, askedOn: ymd(q.askedOn), answerBy, sentNoticeId: q.sentNoticeId }, tenants: perTenant, mediation: q.mediation || {} };
  const yes = perTenant.filter((t) => t.answer === "YES");
  const waiting = perTenant.filter((t) => !t.answer);
  if (yes.length) {
    const m = q.mediation || {};
    const who = yes.map((t) => t.name).join(" and ");
    if (!m.outcome) {
      const step = !m.requestedOn
        ? "Request it through the Office of Dispute Resolution before you file (it schedules within 14 days; you pay a $100 advance, the tenant pays nothing)."
        : m.scheduledOn
          ? `It's scheduled for ${longDay(m.scheduledOn)}. Record how it went afterward.`
          : `Requested ${longDay(m.requestedOn)}. The office schedules it within 14 days: add the date once it's set.`;
      return { ...out, tone: "todo", line: `${who} receive${yes.length === 1 ? "s" : ""} one of the benefits: mediation comes before filing. ${step}` };
    }
    if (m.outcome === "UNSUCCESSFUL") return { ...out, tone: "done", complaint: "MEDIATED", line: `Mediation was held${m.heldOn ? ` on ${longDay(m.heldOn)}` : ""} without an agreement. The complaint says so; keep the mediator's paperwork.` };
    if (m.outcome === "AGREEMENT") return { ...out, tone: "wait", line: "Mediation reached an agreement. Keep its signed copy; if the tenant doesn't follow it, talk to an attorney before filing." };
    return { ...out, tone: "act", line: "The tenant didn't take part in the mediation. No line on the complaint fits that: keep the Office of Dispute Resolution's records and talk to an attorney before filing." };
  }
  if (waiting.length && !late) return { ...out, tone: "wait", line: `Asked ${longDay(q.askedOn)}. Waiting for ${waiting.map((t) => t.name).join(" and ")} to answer, by ${longDay(answerBy)}.` };
  const quiet = perTenant.filter((t) => !t.answer || t.answer === "DECLINED");
  if (quiet.length) return { ...out, tone: "done", complaint: "DIDNT_SAY", line: `No mediation needed: ${quiet.map((t) => t.name).join(" and ")} didn't say, after being asked in writing${waiting.length ? ` (no answer by ${longDay(answerBy)})` : ""}.${waiting.length ? " An answer that comes in before you file still counts: if it's Yes, mediation comes first." : ""}` };
  return { ...out, tone: "done", complaint: "DOESNT_QUALIFY", line: "No mediation needed: every tenant answered No." };
}

// Send the question from an issue: one formal notice to every tenant.
async function askTenants(issue, { userId, today, r2, sendEmail }) {
  const lease = issue.lease;
  if (!offered(lease)) return { status: 409, error: "Mediation before an eviction is built for Colorado so far." };
  if (await questionFor(issue)) return { status: 409, error: "The tenants were already asked." };
  const tenants = tenantsOf(lease).map((lt) => lt.tenant);
  if (!tenants.length) return { status: 409, error: "No tenant is on this lease." };
  const { text, answerBy } = draftQuestion(lease, today, answerByFor(issue, today));
  const access = await prisma.portalAccess.findMany({ where: { tenantId: { in: tenants.map((t) => t.id) }, disabledAt: null }, select: { tenantId: true } });
  // Written either way: e-mail or the portal is enough; a tenant with neither gets it on paper.
  const deliveries = tenants.map((t) => {
    const portal = access.some((a) => a.tenantId === t.id);
    return { tenantId: t.id, name: fullName(t), email: t.email || null, emailCounts: Boolean(t.email), paperNeeded: !t.email && !portal, why: t.email || portal ? "A written question; e-mail and the portal are writing." : "No e-mail or portal: give it on paper." };
  });
  const pdfBuffer = await buildNoticePdf(text);
  const sent = await sendNotice({ lease, userId, kind: "BENEFITS_QUESTION", text, fields: { issueId: issue.id, answerBy }, pdfBuffer, deliveries, r2, sendEmail });
  const q = await prisma.benefitsQuestion.create({ data: { userId, leaseId: lease.id, issueId: issue.id, sentNoticeId: sent.id, askedOn: new Date(`${today}T00:00:00Z`), answerBy: new Date(`${answerBy}T00:00:00Z`) } });
  return { questionId: q.id, sentNoticeId: sent.id };
}

// A tenant's answer, from the portal (TENANT) or paper (LANDLORD). Final once given.
async function recordAnswer(q, tenantId, body, by) {
  if (!ANSWERS[body?.answer]) return { status: 400, error: `answer must be one of: ${Object.keys(ANSWERS).join(", ")}` };
  if (q.answers?.[tenantId]) return { status: 409, error: "This answer was already given." };
  const note = typeof body.note === "string" ? body.note.trim().slice(0, 1000) : "";
  // Read again inside the update so two answers at once don't overwrite each other.
  await prisma.$transaction(async (tx) => {
    const fresh = await tx.benefitsQuestion.findUnique({ where: { id: q.id } });
    await tx.benefitsQuestion.update({ where: { id: q.id }, data: { answers: { ...(fresh.answers || {}), [tenantId]: { answer: body.answer, at: new Date().toISOString(), by, ...(note ? { note } : {}) } } } });
  });
  return {};
}

async function landlordAnswer(issue, body) {
  const q = await questionFor(issue);
  if (!q) return { status: 409, error: "Ask the tenants first." };
  if (!tenantsOf(issue.lease).some((lt) => lt.tenantId === body?.tenantId)) return { status: 400, error: "That tenant isn't on this lease." };
  return recordAnswer(q, body.tenantId, body, "LANDLORD");
}

async function updateMediation(issue, body) {
  const q = await questionFor(issue);
  if (!q) return { status: 409, error: "Ask the tenants first." };
  if (!Object.values(q.answers || {}).some((a) => a.answer === "YES")) return { status: 409, error: "No tenant said they receive the benefits." };
  const m = { ...(q.mediation || {}) };
  for (const k of ["requestedOn", "scheduledOn", "heldOn"]) {
    if (!(k in (body || {}))) continue;
    if (body[k] && !DATE_RE.test(body[k])) return { status: 400, error: `${k} must be a date (YYYY-MM-DD).` };
    if (body[k]) m[k] = body[k];
    else delete m[k];
  }
  if ("outcome" in (body || {})) {
    if (body.outcome && !OUTCOMES[body.outcome]) return { status: 400, error: `outcome must be one of: ${Object.keys(OUTCOMES).join(", ")}` };
    if (body.outcome) m.outcome = body.outcome;
    else delete m.outcome;
  }
  if ("note" in (body || {})) m.note = typeof body.note === "string" ? body.note.trim().slice(0, 2000) : "";
  await prisma.benefitsQuestion.update({ where: { id: q.id }, data: { mediation: m } });
  return {};
}

// For the tenant's portal: questions on these leases this tenant hasn't answered.
async function openForTenant(tenantId, leaseIds) {
  if (!leaseIds.length) return [];
  const qs = await prisma.benefitsQuestion.findMany({ where: { leaseId: { in: leaseIds } }, orderBy: { createdAt: "desc" } });
  return qs
    .filter((q) => !q.answers?.[tenantId])
    .map((q) => ({ id: q.id, leaseId: q.leaseId, askedOn: ymd(q.askedOn), answerBy: ymd(q.answerBy), answers: Object.entries(ANSWERS).map(([id, label]) => ({ id, label })) }));
}

// The tenant answers in the portal; the landlord hears about it.
async function tenantAnswer(access, questionId, body, leaseIds) {
  const q = await prisma.benefitsQuestion.findUnique({ where: { id: questionId } });
  if (!q || !leaseIds.includes(q.leaseId)) return { status: 404, error: "Question not found" };
  const lease = await prisma.lease.findUnique({ where: { id: q.leaseId }, include: { leaseTenants: { include: { tenant: true } } } });
  if (!tenantsOf(lease).some((lt) => lt.tenantId === access.tenantId)) return { status: 404, error: "Question not found" };
  const out = await recordAnswer(q, access.tenantId, { answer: body?.answer }, "TENANT");
  if (out.error) return out;
  const t = await prisma.tenant.findUnique({ where: { id: access.tenantId } });
  await prisma.notification.create({ data: { userId: q.userId, kind: "BENEFITS_ANSWERED", title: `${fullName(t)} answered the question about benefits.`, link: `/legal/${q.issueId}#mediation-card`, leaseId: q.leaseId, tenantId: t.id, dedupeKey: `benefits:${q.id}:${t.id}` } });
  return {};
}

module.exports = { ANSWERS, OUTCOMES, ANSWER_DAYS, ownerExemption, draftQuestion, mediationView, askTenants, landlordAnswer, updateMediation, openForTenant, tenantAnswer };
