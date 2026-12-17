// The Legal Tracker's deadlines, per state, as values courtTimeline.js can
// count with (docs/legal-tracker.md; Colorado first, 2026-12-17). Each entry
// was drawn from the state's VERIFIED court research rows (rowIds) and its
// statute or rule; quote is the controlling text. Read the source before
// changing an entry. Data only.
//
// notices: days the tenant gets, by violation. canFix: the notice must offer
//   the choice to fix it. exempt / employer: the shorter periods for an exempt
//   residential agreement and employer-provided housing. federal: days at a
//   property the CARES Act covers (Colorado's 38-12-1502(1) keeps them for
//   unpaid rent there whatever federal law does; covered properties only).
// steps: from = the date that starts the count.
//   WAIT      the first day something may happen, once `days` after `from` have passed
//   (hours: the clock runs from the hour, so the screen says "after" that time)
//   BEFORE    the last day to do it, `days` before `from`
//   DEADLINE  the last day to do it, `days` (or `years`) after `from`
//   WINDOW    between min and max days after `from`
//   EXPIRES   over after `days`, never extended by a weekend or holiday
//   unit "business" counts the state's own business days.
module.exports = {
  CO: {
    counting: {
      holidays: "CO",
      cite: "C.R.C.P. 306(a)(1)-(2)",
      quote: "the day of the act, event, or default from which the designated period of time begins to run shall not be included",
      rowIds: ["co-rule-306-a-time-computation"],
    },
    notices: {
      UNPAID_RENT: {
        days: 10, exempt: 5, employer: 3, federal: 30, canFix: true,
        cite: "C.R.S. 13-40-104(1)(d); C.R.S. 38-12-1502(1); 15 U.S.C. 9058(c)",
        quote: "ten days' notice in writing has been duly served upon the tenant or lessee holding over, requiring in the alternative the payment of the rent or the possession of the premises",
        rowIds: ["crt-co-demand-nonpayment-period", "crt-co-cares-30-day-notice", "crt-co-cares-adopted-state"],
      },
      LEASE_VIOLATION: {
        days: 10, exempt: 5, employer: 3, federal: 30, canFix: true, allowsRepeatNotice: true,
        cite: "C.R.S. 13-40-104(1)(e); 15 U.S.C. 9058(c)",
        quote: "ten days' notice in writing has been duly served upon the tenant or lessee requiring either compliance with the condition or covenant or the delivery of the possession of the premises",
        rowIds: ["crt-co-demand-breach-period", "crt-co-cares-30-day-notice"],
      },
      REPEAT_VIOLATION: {
        days: 10, exempt: 5, employer: 3, federal: 30, canFix: false, needsEarlier: "LEASE_VIOLATION",
        cite: "C.R.S. 13-40-104(1)(e.5); 15 U.S.C. 9058(c)",
        quote: "The termination of a residential tenancy is effective ten days after service of written notice to terminate tenancy.",
        rowIds: ["crt-co-demand-breach-period", "crt-co-form-jdf99b-substantial-repeat"],
      },
      NUISANCE_OR_DAMAGE: {
        days: 10, exempt: 5, employer: 3, federal: 30, canFix: true,
        cite: "C.R.S. 13-40-104(1)(j); 15 U.S.C. 9058(c)",
        quote: "which notice contains a description of the specific conduct that disturbed others or caused a nuisance",
        rowIds: ["crt-co-demand-nuisance-damage", "crt-co-cares-30-day-notice"],
      },
      SUBSTANTIAL_VIOLATION: {
        days: 3, federal: 30, canFix: false,
        cite: "C.R.S. 13-40-107.5(4); 15 U.S.C. 9058(c)",
        quote: "The termination is effective three days after service of written notice to terminate tenancy.",
        rowIds: ["crt-co-substantial-violation-notice", "crt-co-cares-30-day-notice"],
      },
    },
    steps: {
      REPAYMENT_PLAN_OFFER: {
        type: "DEADLINE", from: "DEMAND_OR_VICTIM_DOCUMENTS", days: 3, unit: "business", holidays: "SETTLED",
        cite: "C.R.S. 13-40-104(4)(e)(I)(A)", rowIds: ["crt-co-victim-survivor-defense"],
      },
      MEDIATION_HELD_BY: {
        type: "WINDOW", from: "MEDIATION_REQUESTED", min: 0, max: 14, setBy: "OFFICE",
        cite: "C.R.S. 13-40-110(1)(c)",
        quote: "no later than fourteen calendar days after the landlord requests the mediation",
        rowIds: ["crt-co-mediation-affidavit"],
      },
      EVICTION_RETURN_DATE: {
        type: "WINDOW", from: "SUMMONS_ISSUED", min: 7, max: 14,
        cite: "C.R.S. 13-40-111(1)",
        quote: "not less than seven days but not more than fourteen days after the day of issuing the same",
        rowIds: ["crt-co-summons-timing"],
      },
      EVICTION_MAIL_PAPERS: {
        // In every eviction: it runs from filing, before anyone knows whether
        // the papers will have to be posted.
        type: "DEADLINE", from: "EVICTION_FILED", days: 1, unit: "business",
        cite: "C.R.S. 13-40-112(2), (4)",
        quote: "no later than the next business day following the day on which the plaintiff files the complaint",
        rowIds: ["crt-co-summons-service"],
      },
      EVICTION_SERVE_BY: {
        type: "BEFORE", from: "RETURN_DATE", days: 7,
        cite: "C.R.S. 13-40-112(3)",
        quote: "at least seven days before the day for appearance specified in such summons",
        rowIds: ["crt-co-summons-service"],
      },
      EVICTION_TRIAL: {
        type: "WINDOW", from: "ANSWER_FILED", min: 7, max: 10, setBy: "COURT", notFor: ["SUBSTANTIAL_VIOLATION"], exceptVictim: true,
        cite: "C.R.S. 13-40-113(4)(a)",
        quote: "no sooner than seven days, but not more than ten days, after the answer is filed",
        rowIds: ["crt-co-trial-setting", "co-rule-316-5-b-trial-7-to-10-days"],
      },
      HABITABILITY_DOCUMENTS: {
        type: "BEFORE", from: "TRIAL_DATE", days: 5, hours: 96,
        cite: "C.R.S. 38-12-507(2)(d)(I)",
        quote: "no less than ninety-six hours before the day of trial",
        rowIds: ["crt-co-habitability-defense"],
      },
      WRIT_ISSUED: {
        type: "WAIT", from: "JUDGMENT", days: 2, hours: 48, courtDay: true,
        cite: "C.R.S. 13-40-122(1)(a)",
        quote: "until forty-eight hours after the time of the entry of the judgment",
        rowIds: ["crt-co-writ-timing"],
      },
      SHERIFF_EVICTION: {
        type: "WAIT", from: "JUDGMENT", days: 10,
        benefitsDays: 30, benefitsNotFor: ["SUBSTANTIAL_VIOLATION"], victimDays: 30,
        cite: "C.R.S. 13-40-122(1)(a), (1)(a.5), (1)(b)",
        quote: "the officer shall not execute a writ of restitution concerning a residential tenancy until at least ten days after entry of the judgment",
        rowIds: ["crt-co-writ-timing"],
      },
      WRIT_EXPIRES: {
        type: "EXPIRES", from: "WRIT_ISSUED", days: 49,
        cite: "C.R.S. 13-40-115(3)",
        quote: "shall remain in effect for forty-nine days after issuance and shall automatically expire",
        rowIds: ["crt-co-writ-expires-49-days"],
      },
      APPEAL: {
        court: "COUNTY", type: "DEADLINE", from: "JUDGMENT", days: 14,
        cite: "C.R.C.P. 411(a)", rowIds: ["co-rule-411-a-notice-of-appeal-bond"],
      },
      SMALL_CLAIMS_SERVE_BY: {
        type: "BEFORE", from: "TRIAL_DATE", days: 15,
        cite: "C.R.C.P. 504(a)", rowIds: ["co-rule-504-a-small-claims-service-15-days"],
      },
      MONEY_CASE_SERVE_BY: {
        type: "BEFORE", from: "RETURN_DATE", days: 14,
        cite: "C.R.C.P. 312(a)", rowIds: ["co-rule-312-a-civil-appearance-date"],
      },
      REFILE_AFTER_VENUE_DISMISSAL: {
        type: "DEADLINE", from: "DISMISSAL", days: 90, strict: true,
        cite: "C.R.S. 13-80-111", rowIds: ["crt-co-refile-after-venue-dismissal"],
      },
      SUE_FOR_RENT: {
        type: "DEADLINE", from: "RENT_DUE", years: 6,
        cite: "C.R.S. 13-80-103.5(1)", rowIds: ["crt-co-limitations-rent"],
      },
      SUE_FOR_DAMAGE: {
        type: "DEADLINE", // From the day the damage was or should have been known: the day the
        // landlord got the home back, or the day it was found if earlier.
        from: "HOME_BACK_OR_DAMAGE_FOUND", years: 2,
        cite: "C.R.S. 13-80-101(1)(a), 13-80-102(1)(a), 13-80-108", rowIds: ["crt-co-limitations-damages"],
      },
    },
  },
};
