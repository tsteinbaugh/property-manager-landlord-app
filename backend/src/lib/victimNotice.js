// A tenant leaving under a victim protection law (Taylor, 2026-12-06): the
// tenant's own notice, recorded on the Addenda card (lib/addenda.js kind
// VICTIM_NOTICE). Nobody signs it, so it's recorded rather than locked and
// signed, and it never prints. The app reads who else is on the lease: if no
// other tenant stays, the tenancy ends and the Move-out card fills in;
// otherwise that tenant is marked as having left and been released.
//
// Each place's rule is read from its statute before it's added here.
//
// Colorado: C.R.S. 38-12-402, read 2026-12-06 in the official 2026 C.R.S.
// title 38 (~/deposit-caps-2026-11-30/CO/crs2026-title-38.txt):
//   (2)(a), (a.5)  written notice from the tenant or a qualified third party,
//                  with one of four documents (self-attestation affidavit;
//                  qualified third party's letter; police report from the
//                  prior 120 days; protection or restraining order); nothing
//                  more is required; if not yet given, within 7 days after
//                  the landlord's written request.
//   (2)(b)         at most one month's rent for economic damages from the
//                  early termination, with documentation within 30 days,
//                  due 90 days after vacating; none if another tenant
//                  remains; the deposit may wait until it's paid; where the
//                  victim-survivor and the responsible party are both on the
//                  lease, the victim-survivor is presumed to get the full
//                  deposit less lawful deductions, settled at the end of the
//                  victim-survivor's tenancy; no charge for damage from the
//                  conduct (pursue the responsible party).
//   (2)(c)         a written statement of actual damages within 30 days after
//                  the tenant vacates, or no future rent can be charged.
//   (2)(d)         no assignment to a debt collector without 90 days' written
//                  notice.
//   (4)            the status and any new address are confidential, co-tenants
//                  included, without written consent or a court order.

const RULES = {
  CO: {
    law: "C.R.S. § 38-12-402",
    proofs: {
      AFFIDAVIT: "The tenant's signed self-attestation affidavit",
      THIRD_PARTY_LETTER: "A letter from a qualified third party",
      POLICE_REPORT: "A police report from the prior 120 days",
      PROTECTION_ORDER: "A protection or restraining order",
    },
    // Shown under the picker once picked (a picker's choices can't wrap; Taylor, 2026-12-06).
    proofNotes: {
      THIRD_PARTY_LETTER: "A qualified third party is an advocate, attorney, social worker, medical professional, faith leader or mental health provider.",
    },
    proofRequestDays: 7,
    chargeMonths: 1,
    statementDays: 30,
    dueDays: 90,
    noChargeIfOthersStay: true,
    fullDepositIfResponsibleOnLease: true,
    collectionsNoticeDays: 90,
  },
};

const victimRule = (state) => RULES[state] || null;

const ymd = (d) => (d == null ? null : (d instanceof Date ? d.toISOString() : String(d)).slice(0, 10));
const addDays = (date, n) => {
  const d = new Date(`${ymd(date)}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
};

// The tenants who stay: still bound, not guarantors, not this tenant, and not
// already leaving.
function othersWhoStay(lease, tenantId) {
  return (lease.leaseTenants || []).filter((lt) => lt.tenantId !== tenantId && lt.role !== "GUARANTOR" && !lt.leftOn);
}

// What the law means for this notice: { soleTenant, chargeLimit, statementBy,
// dueBy, depositToVictim }.
function victimOutcome(addendum, lease) {
  const t = addendum.terms || {};
  const rule = victimRule(lease.property?.state);
  if (!rule) return null;
  const soleTenant = othersWhoStay(lease, t.tenantId).length === 0;
  const rent = Number(lease.monthlyRent) || 0;
  return {
    soleTenant,
    chargeLimit: soleTenant || !rule.noChargeIfOthersStay ? Math.round(rent * rule.chargeMonths * 100) / 100 : 0,
    statementBy: t.leaveDate ? addDays(t.leaveDate, rule.statementDays) : null,
    dueBy: t.leaveDate ? addDays(t.leaveDate, rule.dueDays) : null,
    proofDueBy: t.proofKind === "NOT_YET" && t.proofRequestedOn ? addDays(t.proofRequestedOn, rule.proofRequestDays) : null,
    depositToVictim: !soleTenant && rule.fullDepositIfResponsibleOnLease && t.responsibleOnLease === true,
  };
}

// Tenants whose recorded notice makes where they went confidential (the
// law bars telling anyone, other tenants included): ids from a lease's signed addenda.
const confidentialTenants = (addenda = []) => [...new Set(addenda.filter((a) => a.kind === "VICTIM_NOTICE" && a.stage === "SIGNED" && a.terms?.tenantId).map((a) => a.terms.tenantId))];

module.exports = { RULES, victimRule, victimOutcome, othersWhoStay, addDays, confidentialTenants };
