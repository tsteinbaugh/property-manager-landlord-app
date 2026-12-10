// The Move-in basics form (Taylor, 2026-12-09). The tenant's own report, at
// move-in, of whether the home's six basics work: Arkansas's six standards
// (Ark. Code Ann. § 18-17-502(a)), which suit any home. The tenant fills it in
// (in the portal, or on paper that the landlord enters until the tenant
// starts in the portal); there is no agree/disagree round, and a "Not
// working" answer can open a repair request. It is separate from the
// inspections, which the landlord fills in where the law allows.
//
// In Arkansas it is the statute's move-in defect form, read 2026-12-09 from
// Act 1052 of 2021 on arkleg.state.ar.us: "If the landlord supplies the
// tenant, at the time possession is available to the tenant, a written form
// with which to list any defects listed in (a)" and the tenant "Signs the form
// without noting a defect of any item listed in subsection (a) of this section
// and takes possession of the premises" or "Fails to return the form to the
// landlord within two (2) business days", the landlord is deemed to comply
// with (a) (§ 18-17-502(c)(1)). Business days are counted as depositReturn.js
// does (weekends and federal holidays skipped; a state holiday beyond those
// only moves the deadline later). Elsewhere the form claims no legal effect,
// and its deadline is the app's 7-day default.
const { addBusinessDays } = require("./depositReturn");

const BASICS = [
  { key: "water", label: "Hot and cold running water", statute: "An available source of hot and cold running water" },
  { key: "electricity", label: "Electricity", statute: "An available source of electricity" },
  { key: "drinking-water", label: "Drinking water", statute: "A source of potable drinking water" },
  { key: "plumbing", label: "Sewer and plumbing", statute: "A sanitary sewer system and plumbing" },
  { key: "leaks", label: "No leaks: ceilings, walls and windows keep the weather out", statute: "A functioning roof and building envelope" },
  {
    key: "heat-ac",
    label: "Heating and air conditioning",
    statute: "A functioning heating and air conditioning system, to the extent one served the property when the lease was entered into",
    notApplicable: true,
  },
];
const STATUSES = ["WORKING", "NOT_WORKING", "NOT_APPLICABLE"];
const STATUS_LABELS = { WORKING: "Working", NOT_WORKING: "Not working", NOT_APPLICABLE: "Not applicable" };
const DEFAULT_DAYS = 7;
const AR_CLAUSE = "move-in-defect-form-ar";

const day = (d) => new Date(`${new Date(d).toISOString().slice(0, 10)}T00:00:00Z`);
const addDays = (d, n) => new Date(day(d).getTime() + n * 86400000);

// Arkansas's defect form clause on the lease promises the form, so it can't be turned off.
const hasArClause = (lease) => (lease.leaseClauses || []).some((c) => c.sourceTemplateId === AR_CLAUSE || c.standsInFor === AR_CLAUSE);
const required = (lease) => lease.property?.state === "AR" && hasArClause(lease);
const inUse = (lease) => required(lease) || !lease.basicsFormOff;

function dueOn(givenOn, state) {
  if (!givenOn) return null;
  return state === "AR" ? addBusinessDays(day(givenOn), 2) : addDays(givenOn, DEFAULT_DAYS);
}
function dueRule(state) {
  return state === "AR"
    ? "Two business days after it's given (Ark. Code Ann. § 18-17-502(c)(1))."
    : `${DEFAULT_DAYS} days after it's given (no law sets a deadline here).`;
}

function allowed(key, status) {
  const b = BASICS.find((x) => x.key === key);
  if (!b) return "Unknown item.";
  if (!STATUSES.includes(status)) return `status must be one of: ${STATUSES.join(", ")}`;
  if (status === "NOT_APPLICABLE" && !b.notApplicable) return "Only heating and air conditioning can be not applicable.";
  return null;
}

// The form as the pages read it. `names` maps a tenant id to a name; `today` a YYYY-MM-DD.
function basicsView(lease, form, { names = new Map(), repairs = new Map(), today = new Date().toISOString().slice(0, 10) } = {}) {
  const state = lease.property?.state;
  const answers = new Map((form?.answers || []).map((a) => [a.key, a]));
  const due = dueOn(form?.givenOn, state);
  const returnedOn = form?.returnedOn || null;
  return {
    use: inUse(lease),
    required: required(lease),
    state,
    arkansas: state === "AR",
    title: state === "AR" ? "Move-in defect form" : "Move-in basics",
    given: Boolean(form?.givenOn),
    givenOn: form?.givenOn || null,
    due,
    dueRule: dueRule(state),
    returnedOn,
    returnedBy: form?.returnedByTenantId ? names.get(form.returnedByTenantId) || null : null,
    late: Boolean(due) && (returnedOn ? day(returnedOn) > due : day(today) > due),
    inPortal: Boolean(form?.tenantPortalAt),
    tenantComments: form?.tenantComments || null,
    landlordNote: form?.landlordNote || null,
    left: BASICS.filter((b) => !answers.has(b.key)).length,
    items: BASICS.map((b) => {
      const a = answers.get(b.key);
      return {
        key: b.key,
        label: b.label,
        statute: state === "AR" ? b.statute : null,
        notApplicable: Boolean(b.notApplicable),
        status: a?.status || null,
        note: a?.note || null,
        byName: a?.tenantId ? names.get(a.tenantId) || null : null,
        repairs: a ? repairs.get(a.id) || [] : [],
      };
    }),
  };
}

// The printed form: blank lines for anything not answered yet, so it can be
// handed over on paper and filled in by hand.
function basicsParagraphs(view) {
  const line = "______________________________________________";
  const intro =
    view.state === "AR"
      ? "Landlord gives Tenant this form when possession of the Property is available. For each item below, note any defect. Then sign and date the form and return it to Landlord within two business days."
      : `For each item below, mark whether it works when you move in and note any problem. Then sign and date the form and return it to Landlord${view.due ? ` by ${view.due.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" })}` : ` within ${DEFAULT_DAYS} days`}.`;
  const paragraphs = [{ text: intro }, { heading: "Items to check" }];
  view.items.forEach((item, i) => {
    paragraphs.push({ text: `(${i + 1}) ${item.label}${item.statute ? ` (${item.statute})` : ""}`, bold: true });
    const choices = item.notApplicable ? "Working / Not working / Not applicable" : "Working / Not working";
    paragraphs.push({ text: item.status ? `${STATUS_LABELS[item.status]}${item.note ? `: ${item.note}` : ""}` : `${choices} (circle one). Defect, if any: ${line}` });
  });
  if (view.tenantComments) paragraphs.push({ heading: "Tenant's comments" }, { text: view.tenantComments });
  if (view.state === "AR") {
    paragraphs.push(
      { heading: "Effect of this form" },
      { text: "If Tenant signs this form without noting a defect in any listed item and takes possession, or does not return this form to Landlord within two business days, Arkansas law treats Landlord as complying with these standards (Ark. Code Ann. § 18-17-502(c)(1))." },
    );
  }
  paragraphs.push({ heading: "Tenant's signature" }, { text: "Tenant has checked each item above and noted every problem found." });
  return paragraphs;
}

module.exports = { BASICS, STATUSES, STATUS_LABELS, DEFAULT_DAYS, AR_CLAUSE, required, inUse, dueOn, allowed, basicsView, basicsParagraphs };
