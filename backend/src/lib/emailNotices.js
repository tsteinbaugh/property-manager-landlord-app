// Formal notices by e-mail (Taylor, 2026-12-11; docs/notifications.md, "E-mail
// notice agreement"). In most places an e-mailed notice is delivered only if the
// landlord and tenant agreed to e-mail, and what that agreement must be differs
// by place (noticeDeliveryRules.js `email.agreement`):
//   LEASE_TERM       the lease's e-mail notice clause, picked by the lease
//                    page's "Will you and the tenants send notices to each
//                    other by e-mail?" (Lease.emailNotices); on a lease
//                    already locked or signed, an addendum with the clause's text;
//   SEPARATE_SIGNED  a signed E-mail notices addendum (Addenda card);
//   TENANT_CONSENT   each tenant's own answer (portal, or a signed paper
//                    answer the landlord records), after the place's disclosures.
// Where the tenant may ask for paper (`paperOnRequest`), the portal offers
// "Send my notices on paper instead". Until everything the place needs is in
// place, an e-mail is a courtesy copy and the notice goes on paper. Nothing here
// sends anything.

const RULES = require("./noticeDeliveryRules");
const { AGREEMENTS } = require("./emailNoticeAgreements");

const NOTICE_KINDS = ["RENT_INCREASE", "NONRENEWAL", "BALANCE"];

// What the place offers: null where e-mail delivers none of the three notices,
// or where the library has no clause or addendum for it yet.
function emailNoticeSetup(state) {
  const rules = RULES[state];
  const a = AGREEMENTS[state];
  if (!rules || !a) return null;
  if (!["BY_AGREEMENT", "ALLOWED"].includes(rules.email.status)) return null;
  const counts = NOTICE_KINDS.filter((k) => rules.notices[k]?.email === "COUNTS" && !(a.notCovered || []).includes(k));
  if (!counts.length) return null;
  if (!a.clause && !a.addendum) return null;
  return {
    state,
    agreement: rules.email.agreement || null,
    clauseIds: a.clause ? [a.clause] : [],
    addendumId: a.addendum || null,
    tenantConsent: a.tenantConsent || null,
    paperOnRequest: Boolean(rules.email.paperOnRequest),
    proof: Boolean(rules.email.proof),
    counts,
    text: rules.email.text,
    cite: rules.email.cite,
  };
}

// The library row an e-mail notices addendum prints: the place's addendum, or
// on a lease already locked or signed, its e-mail notice clause.
function addendumTemplateId(state, lease = null) {
  const setup = emailNoticeSetup(state);
  if (!setup) return null;
  if (setup.addendumId) return setup.addendumId;
  if (lease && lease.stage !== "DRAFT" && setup.clauseIds.length && !hasClause(lease, setup.clauseIds)) return setup.clauseIds[0];
  return null;
}

// The places where the lease page asks the question.
const EMAIL_NOTICE_STATES = Object.keys(RULES).filter((s) => emailNoticeSetup(s));

// Why e-mail never delivers these notices in a place (for the screen), or null.
function emailNotOffered(state) {
  const rules = RULES[state];
  if (!rules || emailNoticeSetup(state)) return null;
  if (!["BY_AGREEMENT", "ALLOWED"].includes(rules.email.status) || !NOTICE_KINDS.some((k) => rules.notices[k]?.email === "COUNTS")) return rules.email.text;
  return null;
}

// The latest answer per tenant.
function latestAnswers(answers = []) {
  const out = {};
  for (const a of [...answers].sort((x, y) => new Date(x.at) - new Date(y.at))) out[a.tenantId] = a;
  return out;
}

const hasClause = (lease, ids) => (lease.leaseClauses || []).some((c) => ids.includes(c.sourceTemplateId) || ids.includes(c.standsInFor));
const signedAddendum = (lease) => (lease.addenda || []).filter((x) => x.kind === "EMAIL_NOTICES" && x.stage === "SIGNED").sort((x, y) => new Date(y.signedAt) - new Date(x.signedAt))[0] || null;

// Whether an e-mail delivers this notice to this tenant on this lease, and why.
// `lease` needs property.state, facts, leaseClauses, addenda and
// emailNoticeAnswers; `tenant` its email. kind: RENT_INCREASE, NONRENEWAL,
// BALANCE, or null for the agreement in general.
function emailDelivery(lease, tenant, kind = null) {
  const state = lease.property?.state;
  const rules = RULES[state];
  const setup = emailNoticeSetup(state);
  const courtesy = (why) => ({ delivers: false, why });
  if (!rules) return courtesy("This place's rules aren't in the app.");
  if (kind && rules.notices[kind]?.email !== "COUNTS") return courtesy(rules.notices[kind]?.text || rules.email.text);
  if (kind && setup && !setup.counts.includes(kind)) return courtesy("The lease's e-mail notices clause doesn't cover this notice; send it on paper.");
  if (!setup) return courtesy(emailNotOffered(state) || "The app doesn't have an e-mail notice clause for this place yet; send it on paper.");
  if (!tenant?.email) return courtesy("This tenant has no e-mail address on file.");
  if (lease.emailNotices !== true) return courtesy("This lease doesn't use e-mail for notices (Where notices go).");
  if (setup.addendumId) {
    const signed = signedAddendum(lease);
    if (!signed) return courtesy("The e-mail notices addendum isn't signed yet.");
  } else if (setup.clauseIds.length && !hasClause(lease, setup.clauseIds) && !signedAddendum(lease)) {
    return courtesy(lease.stage === "DRAFT" ? "The lease doesn't have the e-mail notices clause." : "The lease doesn't have the e-mail notices clause; an e-mail notices addendum adds it.");
  }
  const latest = latestAnswers(lease.emailNoticeAnswers)[tenant.id];
  if (setup.tenantConsent) {
    if (!latest || !latest.agreed) return courtesy(latest ? "This tenant said no, or withdrew their consent, to notices by e-mail." : "This tenant hasn't agreed to notices by e-mail yet.");
    if (setup.tenantConsent.confirmReply && !latest.confirmedAt) return courtesy("This tenant agreed, but hasn't confirmed yet that they can open a test notice.");
    return { delivers: true, why: `This tenant agreed to notices by e-mail on ${ymd(latest.at)}.` };
  }
  if (latest && latest.agreed === false) return courtesy(`This tenant asked for notices on paper on ${ymd(latest.at)}.`);
  const signed = setup.addendumId ? signedAddendum(lease) : null;
  return { delivers: true, why: signed ? `E-mail notices addendum signed ${ymd(signed.signedAt)}.` : "The lease's e-mail notices clause." };
}

const ymd = (d) => (d instanceof Date ? d.toISOString() : String(d)).slice(0, 10);

// The lease page's summary: each tenant's status for formal notices in general.
function emailNoticeStatus(lease) {
  const state = lease.property?.state;
  const setup = emailNoticeSetup(state);
  const renters = (lease.leaseTenants || []).filter((lt) => lt.role !== "GUARANTOR" && lt.tenant);
  return {
    offered: Boolean(setup),
    notOffered: emailNotOffered(state),
    answer: typeof lease.emailNotices === "boolean" ? lease.emailNotices : null,
    agreement: setup?.agreement || null,
    addendum: Boolean(setup?.addendumId),
    tenantConsent: Boolean(setup?.tenantConsent),
    paperOnRequest: Boolean(setup?.paperOnRequest),
    text: setup?.text || null,
    cite: setup?.cite || null,
    addendumNeeded: Boolean(addendumTemplateId(state, lease)),
    addendumSigned: Boolean(signedAddendum(lease)),
    addendumId: (lease.addenda || []).find((x) => x.kind === "EMAIL_NOTICES" && x.stage !== "SIGNED")?.id || signedAddendum(lease)?.id || null,
    tenants: renters.map((lt) => {
      const latest = latestAnswers(lease.emailNoticeAnswers)[lt.tenantId] || null;
      const d = emailDelivery(lease, lt.tenant, null);
      return { tenantId: lt.tenantId, name: [lt.tenant.firstName, lt.tenant.lastName].filter(Boolean).join(" "), email: lt.tenant.email || null, delivers: d.delivers, why: d.why, latest: latest && { agreed: latest.agreed, source: latest.source, at: latest.at, confirmedAt: latest.confirmedAt } };
    }),
  };
}

// The tenant's side in the portal: what to ask, and the disclosures first.
function tenantEmailNotice(lease, tenantId) {
  const state = lease.property?.state;
  const setup = emailNoticeSetup(state);
  if (!setup || lease.emailNotices !== true) return null;
  if (!setup.tenantConsent && !setup.paperOnRequest) return null;
  const latest = latestAnswers(lease.emailNoticeAnswers)[tenantId] || null;
  return {
    mode: setup.tenantConsent ? "CONSENT" : "PAPER_ON_REQUEST",
    disclosures: setup.tenantConsent?.disclosures || [],
    confirmReply: Boolean(setup.tenantConsent?.confirmReply),
    latest: latest && { agreed: latest.agreed, at: latest.at, confirmedAt: latest.confirmedAt },
  };
}

module.exports = { addendumTemplateId, emailNoticeSetup, emailNotOffered, emailDelivery, emailNoticeStatus, tenantEmailNotice, latestAnswers, EMAIL_NOTICE_STATES, NOTICE_KINDS };
