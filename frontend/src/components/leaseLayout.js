import { formatDay } from "../lib/dates";
// The lease page's layout (redo, Taylor, 2026-11-28): sections in order, each
// a list of cards. A "fields" card is a LeaseCard (its lease fields `core` and
// Lease questions `ids`); any other `kind` is drawn by LeaseDetailPage itself.
// A question on a lease-page place that no card lists shows in "Other lease
// questions", so nothing is ever left off the page.

const DEPOSIT_TERMS = [
  "advanceRent", "nonrefundableDeposit", "nonrefundableDepositsList", "depositHoldingMethod", "depositLocation", "depositAccount", "depositAccountNumber",
  "depositBankName", "depositBankAddress", "depositBankCity", "depositBondInsurer", "depositBondClerkOffice", "depositSuretyName", "depositSuretyAddress",
  "depositProtection", "miDepositHeldBy", "gaDepositHeldBy", "ncDepositHeldBy", "nhDepositHeldAt", "brokerHoldsDeposit", "brokerUsesFundsHolder", "fundsHolderName",
  "depositInterest", "depositInterestAgreement", "depositInterestPayout", "depositInterestAccount", "depositInterestTiming", "depositInterestHandling",
];
const GUARANTOR = ["guarantyMax", "guarantyEnd", "guarantorNoticeAddress"];
// What the Renewal card's answers mean in dates (Taylor, 2026-12-07): worked out
// from the answers above, nothing to answer here.
function renewalNotes(lease) {
  if (lease.property?.state === "PR")
    return ["In Puerto Rico, the lease continues on the same terms after its end date until either of you gives notice (Civil Code art. 1335). For a new fixed term, renew with a new lease."];
  const g = lease.renewal?.guide;
  // Renewals recorded under "Did it renew?", and what their rent may need.
  const recorded = (lease.renewal?.periods || []).map((p) => ({ text: `Renewed itself from ${formatDay(p.startDate)} to ${formatDay(p.endDate)} at $${Number(p.monthlyRent).toLocaleString("en-US", { minimumFractionDigits: 2 })} a month (Rent Tracker bills it; the signed lease doesn't change).` }));
  const warned = (lease.renewal?.periodWarnings || []).map((w) => ({ text: w, warn: true }));
  if (!g?.autoRenewal) return [...recorded, ...warned];
  const lines = [...recorded, ...warned, { text: `This lease renews itself ${g.autoRenewal.monthly ? "month to month" : "for a further term"} on ${formatDay(g.autoRenewal.renewsOn)} unless notice is given.` }];
  for (const d of g.deadlines.filter((x) => x.autoRenewal))
    lines.push({ text: `${d.label}: ${d.from ? `${formatDay(d.from)} to ${formatDay(d.by)}` : `by ${formatDay(d.by)}`}${d.passed ? " (passed)" : ""}.`, passed: d.passed });
  return lines;
}
const RENEWAL_TERMS = [
  "renewalPeriodType", "renewalKind", "defaultExtension", "extensionTermMonths", "renewalTerm", "renewalTermMonths", "renewalYearOrLonger", "renewalNoticeDays",
  "tenantNonrenewalNoticeDays", "renewalChangeNoticeDays", "renewalRent", "renewalRentIncrease", "renewalRentNoticeDays", "renewalReminderDays", "renewalCancelMethod", "renewalCancelAddress",
];

export const SECTIONS = [
  {
    key: "basics",
    title: "Basics",
    cards: [
      { kind: "fields", anchor: "term", title: "Term", core: ["startDate", "endDate", "leaseType", "status"], blanks: ["Start date", "End date"], ids: ["seasonal", "seasonalDescription", "tenantOtherResidence", "holdoverDailyRate"] },
      // A tenant's notice to move out from the portal (part 6, 2026-12-09); shows only when there is one.
      { kind: "tenantNotices" },
      // Lease end and renewal (Taylor, 2026-12-04): RenewalCard.jsx.
      { kind: "renewalPlan" },
      // "Does the lease renew automatically?" picks the automatic renewal clause, and
      // its terms follow while the clause is on the lease (Taylor, 2026-12-07). Not
      // asked on a month-to-month lease, which has no term to renew.
      {
        kind: "fields",
        anchor: "renewal",
        title: "Renewal",
        core: ["renewalRentIncreaseCap"],
        blanks: ["Renewal rent increase cap"],
        ids: ["automaticRenewal", ...RENEWAL_TERMS],
        exclude: (lease) => (lease.leaseType === "MONTH_TO_MONTH" ? ["automaticRenewal", ...RENEWAL_TERMS.filter((id) => id !== "renewalNoticeDays")] : []),
        notes: renewalNotes,
      },
      { kind: "fields", anchor: "situations", title: "Special situations", ids: ["foreclosureUnderway", "foreclosureContact", "foreclosureSale", "contractForDeedCancellation", "brokerInvolved"] },
    ],
  },
  {
    key: "money",
    title: "Money",
    links: [["rent", "Rent"], ["fees", "Fees"], ["late", "Late fees and payment charges"], ["deposits", "Deposits"]],
    cards: [
      // The tenants' questions on charges (portal part 6, 2026-12-09); shows only when there are some.
      { kind: "chargeQuestions" },
      {
        kind: "fields",
        anchor: "rent",
        title: "Rent",
        core: ["monthlyRent", "rentDueDay"],
        blanks: ["Monthly rent"],
        // The rent changes written into the lease (Taylor, 2026-11-29), checked against the state's limits.
        problems: (lease) => lease.rentScheduleProblems || [],
        ids: ["rentChanges", "rentSchedule", "rentPaidWeekly", "promptPayDiscountDay", "promptPayDiscountAmount", "concessionDescription", "concessionValue", "concessionApplication", "prRentSubsidy"],
      },
      { kind: "firstMonth", ids: ["firstMonthRent", "firstMonthAmount", "firstRentDue", "lastMonthRent", "lastMonthAmount", "lastMonthDue"] },
      { kind: "rentPayment", blanks: ["Rent payee", "Rent payment address", "Phone for rent", "Forms of payment", "In-person payment days and hours"], ids: ["rentPayeeName", "rentPaymentAddress", "rentPayeePhone", "rentPaymentForms", "rentPaymentDaysHours", "nonelectronicPayment", "paymentPortalUrl"] },
      { kind: "fees", anchor: "fees", ids: ["chargesFees", "totalMonthlyPayment"] },
      {
        kind: "fields",
        anchor: "late",
        title: "Late fees and payment charges",
        core: ["lateFeeCharged", "lateFeeAmount", "lateFeeGraceDays"],
        blanks: ["Late fee", "Late fee grace days"],
        ids: ["lateFeeDaily", "lateFeeMonthlyMax", "returnedPaymentFee", "interestRate", "portalFee", "portalFeeMethod"],
        validate: (d) => (d.core.lateFeeCharged === true && !(Number(d.core.lateFeeAmount) > 0) ? "Enter the late fee amount (more than $0), or answer No." : null),
      },
      { kind: "depositsDue", anchor: "deposits", ids: ["depositsDue"] },
      {
        kind: "fields",
        anchor: "security-deposit",
        title: "Security deposit",
        core: ["securityDepositTaken", "securityDepositAmount"],
        blanks: ["Security deposit"],
        ids: DEPOSIT_TERMS,
        exclude: (lease) => (lease.securityDepositTaken === false ? DEPOSIT_TERMS : []),
        validate: (d) => (d.core.securityDepositTaken === true && !(Number(d.core.securityDepositAmount) > 0) ? "Enter the security deposit amount (more than $0), or answer No." : null),
      },
      { kind: "fields", anchor: "holding-deposit", title: "Holding deposit", ids: ["holdingDeposit", "holdingDepositAmount", "holdingDepositDate"] },
      {
        kind: "fields",
        anchor: "other-deposits",
        title: "Other deposits",
        ids: ["keyDepositTaken", "keyDeposit", "keyEquipmentDepositTaken", "keyEquipmentDeposit", "keyEquipmentDescription", "furnitureDepositTaken", "furnitureDeposit", "utilityDeposit", "utilityDepositAmount"],
      },
      { kind: "depositsHeld", blanks: ["Pet deposit"] },
    ],
  },
  {
    key: "people",
    title: "People",
    cards: [
      { kind: "tenants", blanks: ["Tenant names", "Guarantor"] },
      { kind: "household", core: ["petRentAmount"], ids: ["childUnder6", "nonrefundablePetFee"] },
      {
        kind: "fields",
        anchor: "contacts",
        title: "Guarantor and authorized contact",
        ids: ["authorizedPerson", ...GUARANTOR],
        exclude: (lease) => ((lease.leaseTenants || []).some((lt) => lt.role === "GUARANTOR") ? [] : GUARANTOR),
      },
      { kind: "fields", anchor: "employee", title: "Employee housing", ids: ["tenantIsEmployee", "employeeHousingLink", "employmentPosition", "employeeDuties", "employeeHousingConsideration", "employeeHousingValue"] },
    ],
  },
  {
    key: "use",
    title: "Using the property",
    cards: [
      {
        kind: "fields",
        anchor: "parking",
        title: "Parking, storage and keys",
        blanks: ["Parking fee", "Parking spaces"],
        ids: ["parkingAssigned", "parkingSpaceNumbers", "parkingCharged", "parkingFeePerSpace", "storageUnitAssigned", "storageUnitFee", "credentialCount", "parkingDeviceFee", "parkingDeviceReplacementFee"],
        validate: (d, lease) => {
          const spaces = lease.property?.facts?.parkingSpaces;
          const assigned = d.facts.parkingAssigned;
          if (spaces != null && assigned !== "" && assigned != null && Number(assigned) > Number(spaces))
            return `The property has ${spaces} parking space${Number(spaces) === 1 ? "" : "s"}, so this lease can't assign more.`;
          return null;
        },
      },
      {
        kind: "fields",
        anchor: "upkeep",
        title: "Upkeep, utilities and insurance",
        core: ["tenantInsuranceMinimumCoverage"],
        blanks: ["Renter's insurance minimum"],
        ids: ["yardCare", "snowRemoval", "tenantMaintainedItems", "maintenanceConsideration", "tenantMaintenanceScope", "maintenanceRentCredit", "utilityAllowance", "utilityTransferDate", "utilityTransferDays", "utilityReimbursementDays"],
      },
    ],
  },
  {
    key: "rules",
    title: "Rules and notices",
    cards: [
      // The property's rules, read-only (Taylor, 2026-11-28); changed on the property page.
      { kind: "propertyRules" },
      { kind: "notices", blanks: ["Notice address"], ids: ["noticeAddress"] },
      // Formal notices by e-mail (2026-12-11): changes at any stage.
      { kind: "emailNotices" },
      { kind: "fields", anchor: "notice-periods", title: "Notice periods", ids: ["entryNoticeHours", "escalationNoticeDays", "ruleChangeNoticeDays", "surrenderNoticeDays", "monthToMonthNotice", "periodicNoticeDays", "tenantMonthlyNoticeDays", "weeklyTenancyNoticeDays", "tenantWeeklyNoticeDays"] },
    ],
  },
  { key: "clauses", title: "Clauses", cards: [{ kind: "builder" }] },
  // Documents the law has the landlord hand the tenant apart from the lease (2026-11-30).
  { key: "give", title: "Give the tenant", cards: [{ kind: "tenantDocuments" }] },
  {
    key: "document",
    title: "Lease document",
    cards: [{ kind: "document" }, { kind: "fields", anchor: "notes", title: "Notes", core: ["notes"], alwaysEditable: true }],
  },
  // Changes after signing (Taylor, 2026-12-04); shows once the lease is signed,
  // or earlier for an e-mail notices addendum (2026-12-11).
  { key: "addenda", title: "Addenda", cards: [{ kind: "addenda" }] },
  // Notices to the tenants and visits to the home, one section (Taylor, 2026-12-14;
  // "Notices sent" 2026-12-12, "Visits" 2026-12-12); a signed lease. The key keeps
  // the old anchor for links already sent.
  { key: "notices-sent", title: "Notices", cards: [{ kind: "leaseNotices" }] },
  // How and when the tenancy ended, and the settlement (Taylor, 2026-12-01); shows once the lease has started.
  // Move-in and move-out inspections (Taylor, 2026-12-03); the move-out one shows with the Move-out section.
  { key: "inspections", title: "Inspections", cards: [{ kind: "inspection", which: "move-in" }, { kind: "basics" }, { kind: "inspection", which: "tenant-form" }, { kind: "inspection", which: "renewal" }, { kind: "inspection", which: "move-out" }] },
  { key: "moveout", title: "Move-out", cards: [{ kind: "moveOut" }, { kind: "settlement" }] },
  // The property sold with the tenants in place (2026-12-05); shows once recorded.
  { key: "sale", title: "Sale", cards: [{ kind: "sale" }] },
];

// Every question id some card holds.
// Blanks for the lease's own fields carry no question, only a label.
export const PLACED_BLANKS = new Set(SECTIONS.flatMap((s) => s.cards.flatMap((c) => c.blanks || [])));

export const PLACED_IDS = new Set(SECTIONS.flatMap((s) => s.cards.flatMap((c) => c.ids || [])));

// The catch-all card: lease-page questions (not asked under a clause) no card lists.
export function otherCard(catalog) {
  const ids = (catalog?.questions.lease || []).filter((q) => q.place !== "lease.clause" && !PLACED_IDS.has(q.id)).map((q) => q.id);
  return { kind: "fields", anchor: "other", title: "Other lease questions", ids };
}
