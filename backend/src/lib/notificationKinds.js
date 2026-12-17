// The kinds of notification (docs/notifications.md; part 1 built 2026-12-11).
//
// category: UPDATE ("something happened"), REMINDER ("a deadline is coming")
//   or NOTICE (a formal notice, sent only when the landlord clicks Send).
// audience: LANDLORD or TENANT.
// email: the default timing, IMMEDIATE or SUMMARY (the daily summary), which a
//   landlord can change per kind; a tenant turns e-mail on or off per group
//   (TENANT_GROUPS), and "on" means each kind's own default.
// action: true when the notification is about something waiting on the
//   person. Its item in Needs attention is "To do", worked out from the
//   records, so it stays until it's handled; the notification itself only
//   lists in the bell (Taylor, 2026-12-11: the banner keeps only what needs
//   acting on; news shows once, then lives in the bell).
// part: the build part that starts sending it (docs/notifications.md, "Build order").
const KINDS = {
  // The landlord: what tenants send through the portal (built with part 1,
  // 2026-12-11, so the landlord's bell and settings have something in them).
  NOTICE_GIVEN: { audience: "LANDLORD", category: "UPDATE", email: "IMMEDIATE", action: true, part: 1, label: "A tenant gives notice to move out" },
  REPAIR_EMERGENCY: { audience: "LANDLORD", category: "UPDATE", email: "IMMEDIATE", action: true, part: 1, label: "An emergency repair request" },
  REPAIR_REQUESTED: { audience: "LANDLORD", category: "UPDATE", email: "SUMMARY", action: true, part: 1, label: "Other repair requests" },
  CHARGE_QUESTION: { audience: "LANDLORD", category: "UPDATE", email: "SUMMARY", action: true, part: 1, label: "A tenant asks about a charge" },
  DETAILS_REQUEST: { audience: "LANDLORD", category: "UPDATE", email: "SUMMARY", action: true, part: 1, label: "A tenant asks to change their name, birth date, occupants or pets" },
  PAPER_COPY_REQUEST: { audience: "LANDLORD", category: "UPDATE", email: "SUMMARY", action: true, part: 1, label: "A tenant asks for a paper copy" },
  RECEIPT_REQUEST: { audience: "LANDLORD", category: "UPDATE", email: "IMMEDIATE", action: true, part: 6, label: "A tenant asks for a receipt" },
  INSPECTION_ANSWER: { audience: "LANDLORD", category: "UPDATE", email: "SUMMARY", action: true, part: 1, label: "A tenant answers an inspection or returns a form" },
  PROSPECT_JOINED: { audience: "LANDLORD", category: "UPDATE", email: "SUMMARY", action: true, part: 1, label: "Someone new connects through a portal link" },
  DETAILS_SAVED: { audience: "LANDLORD", category: "UPDATE", email: "SUMMARY", action: false, part: 1, label: "A tenant updates their contact details or plans to move out" },
  // Part 3 (2026-12-11): reminders, worked out daily (lib/reminders.js). Each
  // stays under To do until it's handled; the notification tells it once.
  LEASE_ENDING: { audience: "LANDLORD", category: "REMINDER", email: "SUMMARY", action: true, part: 3, label: "A lease is ending" },
  NOTICE_DEADLINE: { audience: "LANDLORD", category: "REMINDER", email: "IMMEDIATE", action: true, part: 3, label: "A renewal or nonrenewal notice is due within a week" },
  RENT_INCREASE_NOTICE: { audience: "LANDLORD", category: "REMINDER", email: "SUMMARY", action: true, part: 3, label: "A scheduled rent increase needs its notice" },
  RENT_OVERDUE: { audience: "LANDLORD", category: "REMINDER", email: "SUMMARY", action: true, part: 3, label: "Rent is overdue" },
  RECEIPT_DUE: { audience: "LANDLORD", category: "REMINDER", email: "SUMMARY", action: true, part: 6, label: "A payment needs a receipt by law" },
  LAST_MONTH_INTEREST_DUE: { audience: "LANDLORD", category: "REMINDER", email: "SUMMARY", action: true, part: 6, label: "Interest on last month's rent is due" },
  LATE_FEE_APPLIES: { audience: "LANDLORD", category: "REMINDER", email: "SUMMARY", action: false, part: 3, label: "A late fee starts applying" },
  DEPOSIT_STATEMENT_DUE: { audience: "LANDLORD", category: "REMINDER", email: "IMMEDIATE", action: true, part: 3, label: "A deposit statement is due within a week, or late" },
  INSPECTION_WINDOW_CLOSED: { audience: "LANDLORD", category: "REMINDER", email: "SUMMARY", action: false, part: 3, label: "The tenants' time to answer an inspection ran out" },
  INSURANCE_EXPIRING: { audience: "LANDLORD", category: "REMINDER", email: "SUMMARY", action: true, part: 3, label: "A tenant's renter's insurance ends within 60 days" },
  ID_EXPIRING: { audience: "LANDLORD", category: "REMINDER", email: "SUMMARY", action: true, part: 3, label: "A tenant's ID expires within 60 days" },
  PROPERTY_INSURANCE_RENEWAL: { audience: "LANDLORD", category: "REMINDER", email: "SUMMARY", action: true, part: 3, label: "A property's insurance renews within 60 days" },
  PROPERTY_TAX_DUE: { audience: "LANDLORD", category: "REMINDER", email: "SUMMARY", action: true, part: 3, label: "Property tax is due within 30 days" },
  ASSOCIATION_DUES_DUE: { audience: "LANDLORD", category: "REMINDER", email: "SUMMARY", action: true, part: 3, label: "Association dues are due within a week" },
  ANNUAL_REPORT_DUE: { audience: "LANDLORD", category: "REMINDER", email: "SUMMARY", action: true, part: 3, label: "An owner's annual report is due within 60 days" },
  MAINTENANCE_DUE: { audience: "LANDLORD", category: "REMINDER", email: "SUMMARY", action: true, part: 3, label: "Scheduled maintenance is due within a week" },
  SPARE_FLOORING_OUT: { audience: "LANDLORD", category: "REMINDER", email: "SUMMARY", action: true, part: 3, label: "Spare flooring has run out" },
  // Formal notices by e-mail (2026-12-11, lib/emailNotices.js): a tenant's answer changes how you must deliver.
  EMAIL_NOTICE_ANSWER: { audience: "LANDLORD", category: "UPDATE", email: "IMMEDIATE", action: false, part: 3, label: "A tenant agrees to notices by e-mail, withdraws, or asks for paper" },
  // Part 5 (2026-12-12): visits (lib/visits.js).
  VISIT_ANSWER: { audience: "LANDLORD", category: "UPDATE", email: "IMMEDIATE", action: true, part: 5, label: "A tenant answers about a visit (wants to be home, asks to reschedule, agrees, declines, refuses)" },
  VISIT_NOTICE_DUE: { audience: "LANDLORD", category: "REMINDER", email: "IMMEDIATE", action: true, part: 5, label: "A visit's notice needs sending" },
  VISIT_OUTCOME_DUE: { audience: "LANDLORD", category: "REMINDER", email: "SUMMARY", action: true, part: 5, label: "A past visit needs its outcome" },
  // Part 2: an e-mail the provider couldn't deliver (deliver it on paper).
  EMAIL_BOUNCED: { audience: "LANDLORD", category: "UPDATE", email: "IMMEDIATE", action: false, part: 2, label: "An e-mail to a tenant couldn't be delivered" },

  // The tenant: what the landlord does that they should hear about.
  NOTICE_ANSWERED: { audience: "TENANT", category: "UPDATE", email: "IMMEDIATE", action: false, part: 1, label: "Your landlord answers your notice to move out" },
  QUESTION_ANSWERED: { audience: "TENANT", category: "UPDATE", email: "SUMMARY", action: false, part: 1, label: "Your landlord answers a question about a charge" },
  DOCUMENT_GIVEN: { audience: "TENANT", category: "UPDATE", email: "IMMEDIATE", action: false, part: 1, label: "Your landlord gives you a document" },
  // Part 2 (2026-12-11): the rest of what the landlord does that the tenant should hear about.
  // Part 3 (2026-12-11): the tenant's reminders (lib/tenantReminders.js) and the deposit statement.
  RENT_DUE: { audience: "TENANT", category: "REMINDER", email: "IMMEDIATE", action: true, part: 3, label: "Rent is due in 3 days, or past due (what's owed, itemized)" },
  MOVE_IN_UTILITIES: { audience: "TENANT", category: "REMINDER", email: "IMMEDIATE", action: true, part: 3, label: "Moving in: the utilities to put in your name" },
  FORM_DUE_SOON: { audience: "TENANT", category: "REMINDER", email: "IMMEDIATE", action: true, part: 3, label: "An inspection review or move-in form is due within 2 days" },
  MOVE_OUT_CHECKLIST: { audience: "TENANT", category: "REMINDER", email: "IMMEDIATE", action: true, part: 3, label: "Moving out: your checklist, two weeks before" },
  TENANT_INSURANCE_ENDING: { audience: "TENANT", category: "REMINDER", email: "SUMMARY", action: true, part: 3, label: "Your renter's insurance ends within 30 days" },
  DEPOSIT_STATEMENT_SENT: { audience: "TENANT", category: "UPDATE", email: "IMMEDIATE", action: false, part: 3, label: "Your landlord sends the deposit statement" },
  // Part 4 (2026-12-12): a formal notice from the landlord (lib/formalNotices.js); its PDF is e-mailed by itself.
  NOTICE_RECEIVED: { audience: "TENANT", category: "UPDATE", email: "IMMEDIATE", action: true, part: 3, label: "Your landlord sends you a notice" },
  REPAIR_UPDATED: { audience: "TENANT", category: "UPDATE", email: "IMMEDIATE", action: false, part: 2, label: "Your repair request's status changes" },
  REQUEST_ANSWERED: { audience: "TENANT", category: "UPDATE", email: "IMMEDIATE", action: false, part: 2, label: "Your landlord answers a request (a change to your details, a paper copy)" },
  INSPECTION_GIVEN: { audience: "TENANT", category: "UPDATE", email: "IMMEDIATE", action: true, part: 2, label: "Your landlord gives you an inspection or form to review or fill in" },
  INSPECTION_REPLIED: { audience: "TENANT", category: "UPDATE", email: "IMMEDIATE", action: false, part: 2, label: "Your landlord replies on your inspection answers" },
  COTENANT_NOTICE_ASK: { audience: "TENANT", category: "UPDATE", email: "IMMEDIATE", action: true, part: 2, label: "Another tenant says everyone is moving out" },
  VISIT_UPDATED: { audience: "TENANT", category: "UPDATE", email: "IMMEDIATE", action: false, part: 5, label: "A visit is changed, cancelled or done" },
  VISIT_TOMORROW: { audience: "TENANT", category: "REMINDER", email: "IMMEDIATE", action: false, part: 5, label: "A visit is tomorrow" },
  COTENANT_NOTICE: { audience: "TENANT", category: "UPDATE", email: "IMMEDIATE", action: false, part: 2, label: "Another tenant on your lease gives notice" },

  // Development only: the outbox page's "Send me a test notification".
  TEST: { audience: "ANY", category: "UPDATE", email: "IMMEDIATE", action: false, part: 1, label: "Test notification", hidden: true },
};

// A tenant's e-mail settings are on or off for each group (docs/notifications.md, "Settings").
const TENANT_GROUPS = {
  TENANT_UPDATES: { category: "UPDATE", label: "Updates from your landlord" },
  TENANT_REMINDERS: { category: "REMINDER", label: "Reminders" },
};

const TIMINGS = ["IMMEDIATE", "SUMMARY", "OFF"];

// The setting a kind is governed by: its own key for the landlord, its group for a tenant.
function settingKey(kind) {
  const k = KINDS[kind];
  if (!k || k.audience !== "TENANT") return kind;
  return Object.keys(TENANT_GROUPS).find((g) => TENANT_GROUPS[g].category === k.category) || kind;
}

// The kinds shown in a landlord's settings: those already being sent.
function landlordSettingKinds(maxPart = CURRENT_PART) {
  return Object.entries(KINDS)
    .filter(([, k]) => k.audience === "LANDLORD" && !k.hidden && k.part <= maxPart)
    .map(([kind, k]) => ({ kind, label: k.label, default: k.email }));
}

// The build part that's live; kinds from later parts aren't offered in settings yet.
const CURRENT_PART = 6;

// A landlord's phone alerts (part 2, 2026-12-11): on or off, for the kinds set
// to "Right away". Stored as a NotificationSetting with this kind ("ON"/"OFF").
// In development they go to Taylor's phone through ntfy (lib/phone.js); texts
// to tenants wait for their consent and a texting provider.
const PHONE_SETTING = "PHONE_ALERTS";

module.exports = { KINDS, TENANT_GROUPS, TIMINGS, CURRENT_PART, PHONE_SETTING, settingKey, landlordSettingKinds };
