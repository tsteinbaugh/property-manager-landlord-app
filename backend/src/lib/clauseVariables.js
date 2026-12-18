const { firstPartialPeriod, lastPartialPeriod } = require("./firstMonth");
const { lastMonthAmount, carriedLastMonth } = require("./lastMonthRent");
const { PROPERTY_FIELDS, LEASE_FIELDS } = require("./clauseFields");
const { CLAUSE_TEMPLATES } = require("./clauseTemplates");
const { isVisible } = require("./factCatalog");

// A provided clause the law requires in the lease itself: its blanks must be
// filled before the PDF, since a line isn't the text the law asks for (Taylor,
// 2026-11-27). A copy the landlord customized has no template and only warns.
const REQUIRED_TEMPLATE_IDS = new Set(CLAUSE_TEMPLATES.filter((t) => t.tag === "REQUIRED").map((t) => t.id));
const isRequiredClause = (clause) => REQUIRED_TEMPLATE_IDS.has(clause.sourceTemplateId);

const VARIABLE_PATTERN = /\{\{\s*([a-z_]+)\s*\}\}/g;

function money(amount) {
  if (amount === null || amount === undefined) return null;
  return `$${Number(amount).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

// Lease dates are date-only (stored at midnight UTC), so read them in UTC; the
// server's own timezone would show them a day early west of UTC (2026-11-23).
function formatDate(date) {
  if (!date) return null;
  return new Date(date).toLocaleDateString("en-US", { timeZone: "UTC" });
}

function formatAddress(property) {
  if (!property) return null;
  const line1 = [property.address1, property.address2].filter(Boolean).join(", ");
  const cityLine = [property.city, property.state, property.zip].filter(Boolean).join(", ");
  return [line1, cityLine].filter(Boolean).join(", ");
}

// Occupant.name is required, so a plain join is always safe here.
// Unlike security_deposit/pet_rent_amount, an empty result here is the normal case (most
// leases have no additional occupants), not a forgotten field — so this resolves to a plain
// phrase instead of null, avoiding a literal, always-visible "{{occupant_names}}" on every
// lease that doesn't have any.
function formatOccupantNames(occupants) {
  if (!occupants || occupants.length === 0) return "no additional occupants identified in this Lease";
  return occupants.map((o) => o.name).join(", ");
}

// The appliances and equipment the property supplies, from Property Specs
// (each item's picked type since 2026-11-28; an older item reads by its room).
const specFacts = require("./specFacts");
const formatApplianceList = specFacts.suppliedEquipmentList;

const UTILITY_LABELS = { electric: "electric", gas: "gas", water: "water", sewer: "sewer", trash: "trash" };
const METHOD_LABELS = { SUBMETER: "a separate meter for this unit (submeter)", SHARED_SPLIT: "a shared bill split by a formula", FLAT: "a flat monthly charge" };

// Utility lists come from the property's "who pays" answers. A list is filled
// only once every utility is answered, so a partial answer never reads as the
// whole list; a category nothing falls into reads "none".
function utilityLists(facts) {
  const u = facts?.utilities || {};
  const kinds = Object.keys(UTILITY_LABELS);
  if (kinds.some((k) => !u[k]?.whoPays)) return {};
  const pick = (who) => kinds.filter((k) => u[k].whoPays === who);
  const list = (ks) => (ks.length ? ks.map((k) => UTILITY_LABELS[k]).join(", ") : "none");
  const charged = pick("CHARGED_BACK");
  const methods = charged.map((k) => (u[k].method ? `${UTILITY_LABELS[k]}: ${METHOD_LABELS[u[k].method]}` : null));
  return {
    tenant_utilities: list(pick("TENANT_DIRECT")),
    included_utilities: list(pick("INCLUDED")),
    separately_charged_utilities: charged.length ? list(charged) : null,
    utility_billing_method: charged.length && methods.every(Boolean) ? methods.join("; ") : null,
  };
}

// Minnesota: the first page says whether utilities are included in rent and
// gives the Total Monthly Payment (Minn. Stat. § 504B.120, subd. 1, read
// 2026-12-08; treble damages, subd. 2). Under the utility allowance clause a
// utility is included only up to the allowance, and the excess is a separate
// reimbursement whose amount isn't known at signing, so the first page's
// utilities line says so rather than reading as fully included (MN decision
// log, utility-allowance-cap; 2026-12-08).
function minnesotaAllowance(lease, property, pf, lf) {
  if (property?.state !== "MN") return {};
  const on = (lease?.leaseClauses || []).some((c) => !c.deleted && (c.standsInFor || c.sourceTemplateId) === "utility-allowance-cap-mn");
  if (!on || !(Number(lf.utilityAllowance) > 0)) return {};
  const lists = utilityLists(pf);
  if (!lists.included_utilities) return {};
  const what = lf.allowanceUtilities || "the utilities the Utility Allowance section names";
  const note = `${what} only up to ${money(lf.utilityAllowance)} a month; Tenant reimburses any cost above that as the Utility Allowance section states, separately and not as part of the Total Monthly Payment`;
  return { included_utilities: lists.included_utilities === "none" ? `none, except ${note}` : `${lists.included_utilities} (${note})` };
}

// Every clause that uses {{county}} but one writes "County" after it, so a
// stored "Fulton County" becomes "Fulton".
function countyName(facts) {
  const c = facts?.county?.trim();
  return c ? c.replace(/\s+(County|Parish|Borough)$/i, "") : null;
}

function joinOrNull(values) {
  return values.length > 0 && values.every(Boolean) ? values.join(", ") : null;
}

function formatField(q, value, variable) {
  if (value === undefined || value === null || value === "") return null;
  if (q.choice) {
    const option = q.options.find((o) => o.value === value);
    return option ? option.printIn?.[variable] ?? option.print : null;
  }
  if (q.type === "money") return money(value);
  if (q.type === "date") return formatDate(value);
  return String(value);
}

// Variables filled straight from a stored clause field (clauseFields.js).
function clauseFieldValues(propertyFacts, leaseFacts) {
  const out = {};
  for (const [fields, facts] of [[PROPERTY_FIELDS, propertyFacts], [LEASE_FIELDS, leaseFacts]]) {
    for (const q of fields) for (const v of q.vars) out[v] = formatField(q, facts[q.id], v);
  }
  return out;
}

// The picked value of each choice, by variable, for {{#name:value}} passages.
const PICKED = Symbol("picked");
// The raw answers and the state, so a blank whose question is hidden (its
// showIf not met) is neither listed nor held (2026-11-27).
const ANSWERS = Symbol("answers");

// Clause questions the app answers itself from data it already stores (Taylor,
// 2026-11-27). Each returns the question's answer, or null when the stored
// data is missing, in which case the question is asked as before. A stored
// value wins over an answer typed under the clause earlier.
const { scheduleText, RENT_TABLE_STATES, rentOn } = require("./rentSchedule");
const DERIVED = Symbol("derived");
const PAYER = { TENANT_DIRECT: "tenant", INCLUDED: "landlord", NOT_PROVIDED: "none" };
function unitsIn(property) {
  const pf = property?.facts || {};
  if (pf.unitsInBuilding != null && pf.unitsInBuilding !== "") return Number(pf.unitsInBuilding);
  return pf.propertyType === "SINGLE_FAMILY" ? 1 : null;
}
function petList(tenants) {
  const pets = tenants.filter((t) => t.role !== "GUARANTOR").flatMap((t) => t.pets || []);
  if (pets.length === 0) return null;
  return pets.map((p) => [`a ${p.type}`, p.name, p.breed].filter(Boolean).join(", ")).join("; ");
}
const INSPECTION_CONDITION = { GOOD: "Good", FAIR: "Fair", POOR: "Poor", MISSING: "Missing", DAMAGED: "Damaged" };
// "Couch or sofa (Living Room): Good; Dining set (Dining Room): Fair, scratch on the top".
function furnishingsFromInspection(lease) {
  const items = lease?.inspections?.[0]?.items || [];
  if (!items.length || items.some((i) => !i.condition)) return null;
  return items
    .map((i) => `${i.name}${i.room && i.room !== "No room picked" ? ` (${i.room})` : ""}: ${INSPECTION_CONDITION[i.condition]}${i.note ? `, ${i.note}` : ""}`)
    .join("; ");
}

const DERIVE = {
  // A condo unit's designation is usually the address's unit number ("Unit 4B"
  // prints as "4B"); an answer on the property, for a declaration that names
  // the unit differently, wins (Taylor, 2026-11-28).
  condoUnitDesignation: {
    from: "the unit number in the property's address",
    get: ({ property }) => {
      if (property?.facts?.condoUnitDesignation) return null;
      const unit = String(property?.address2 || "").trim().replace(/^(unit|apt\.?|apartment|suite|ste\.?|no\.?|#)\s*/i, "").trim();
      return unit || null;
    },
  },
  // Statewide values the app supplies itself, read from the agency's own site
  // (Taylor, 2026-11-28: "do 5", the bracket sweep's statewide text).
  // Md. Real Prop. § 14-804: a link to the fact sheet the Department of
  // Agriculture publishes under § 14-803. Its "Protect your pets during
  // eviction" PDF, listed for property owners and landlords on
  // mda.maryland.gov/animals/pet-owner-resources/help-pets-displaced-eviction (read 2026-11-28).
  petEvictionFactSheetLink: { from: "the Maryland Department of Agriculture's website", get: () => "https://mda.maryland.gov/media/1241" },
  // Wis. Stat. § 704.50(3): the Department of Corrections' "appropriate telephone
  // number and Internet site". doc.wi.gov's Contact Us page (read 2026-11-28)
  // links the registry site (wistaysafe.gov) and gives (608) 240-5830 as the
  // registry's line.
  sexOffenderRegistryPhone: { from: "the Wisconsin Department of Corrections' website", get: () => "(608) 240-5830" },
  sexOffenderRegistryWebsite: { from: "the Wisconsin Department of Corrections' website", get: () => "https://wistaysafe.gov" },
  // N.J.S.A. 55:13A-7.19(b)(2), 30:1-1.1: the statutes give no number. The
  // Department of Human Services' New Jersey Resources 2026-2027 guide (read
  // 2026-11-28) names NJ 2-1-1, run with the State, as the 24/7 line:
  // "Dial 2-1-1 OR text your zip code to 898-211 or visit their website at: www.nj211.org".
  socialServicesHotlineInstructions: {
    from: "the New Jersey Department of Human Services",
    get: () => "dial 2-1-1, or text your ZIP code to 898-211, or visit www.nj211.org",
  },
  // The same instructions for the Spanish notice (55:13A-7.19(c), 2026-12-08).
  socialServicesHotlineInstructionsEs: {
    from: "the New Jersey Department of Human Services",
    get: () => "marque 2-1-1, o envíe su código postal por mensaje de texto al 898-211, o visite www.nj211.org",
  },
  landlordPhone: { from: "the owner's page", get: ({ entity }) => entity?.contactPhone || null },
  // Only a number known to take texts (Taylor, 2026-11-27).
  landlordMobileNumber: { from: "the owner's page", get: ({ entity }) => (entity?.contactPhoneTexts === true ? entity.contactPhone || null : null) },
  tenantMobileNumber: {
    from: "the tenant's page",
    get: ({ tenants }) => {
      const t = tenants.find((x) => x.role === "PRIMARY") || tenants.find((x) => x.role !== "GUARANTOR");
      return t?.phoneTexts === true ? t.phone || null : null;
    },
  },
  heatPayer: {
    from: "the property's Utilities",
    get: ({ property }) => {
      const f = property?.facts || {};
      const kind = { gas: "gas", electric: "electric" }[f.heatingFuel];
      return kind ? ({ TENANT_DIRECT: "tenant", INCLUDED: "landlord" })[f.utilities?.[kind]?.whoPays] || null : null;
    },
  },
  ownerPhone: { from: "the owner's page", get: ({ entity }) => entity?.contactPhone || null },
  depositReceivedDate: {
    from: "this lease's Deposits",
    get: ({ deposits }) => {
      const d = deposits.find((x) => x.type === "SECURITY");
      return d?.dateReceived ? new Date(d.dateReceived).toISOString().slice(0, 10) : null;
    },
  },
  approvedPets: { from: "the tenants' pets", get: ({ tenants }) => petList(tenants) },
  // Each occupant's name and birth date, once every occupant has one (2026-11-28).
  occupantDetails: {
    from: "the tenants' occupants",
    get: ({ occupants = [] }) => {
      if (occupants.length === 0 || occupants.some((o) => !o.dateOfBirth)) return null;
      const born = (d) => new Date(d).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });
      return occupants.map((o) => `${o.name}, born ${born(o.dateOfBirth)}`).join("; ");
    },
  },
  approvedPetsList: { from: "the tenants' pets", get: ({ tenants }) => petList(tenants) },
  // Yes once any tenant has a pet; No only when every tenant answered No.
  petsAtSigning: {
    from: "the tenants' pages",
    get: ({ tenants }) => {
      const renters = tenants.filter((t) => t.role !== "GUARANTOR");
      if (renters.length === 0) return null;
      if (renters.some((t) => t.hasPets === true || (t.pets || []).length > 0)) return "yes";
      return renters.every((t) => t.hasPets === false) ? "no" : null;
    },
  },
  builtPreSeventyEight: {
    from: "the property's year built",
    get: ({ property }) => (property?.yearBuilt ? (property.yearBuilt < 1978 ? "yes" : "no") : null),
  },
  buildingSixPlusUnits: { from: "the property page", get: ({ property }) => (unitsIn(property) == null ? null : unitsIn(property) >= 6 ? "yes" : "no") },
  multiUnitDwelling: { from: "the property page", get: ({ property }) => (unitsIn(property) == null ? null : unitsIn(property) >= 2 ? "yes" : "no") },
  gasPayer: { from: "the property's Utilities", get: ({ property }) => PAYER[property?.facts?.utilities?.gas?.whoPays] || null },
  electricityPayer: {
    from: "the property's Utilities",
    get: ({ property }) => ({ TENANT_DIRECT: "tenant", INCLUDED: "landlord" })[property?.facts?.utilities?.electric?.whoPays] || null,
  },
  waterSewerPayer: {
    from: "the property's Utilities",
    get: ({ property }) => {
      const u = property?.facts?.utilities || {};
      const pick = { TENANT_DIRECT: "tenant", INCLUDED: "landlord" };
      return pick[u.water?.whoPays] && pick[u.water?.whoPays] === pick[u.sewer?.whoPays] ? pick[u.water.whoPays] : null;
    },
  },
  parkingProvided: {
    from: "this lease's Parking",
    get: ({ lease }) => (lease.facts?.parkingAssigned == null || lease.facts.parkingAssigned === "" ? null : Number(lease.facts.parkingAssigned) > 0 ? "yes" : "no"),
  },
  parkingFeeCharged: {
    from: "this lease's Parking",
    get: ({ lease }) => (typeof lease.facts?.parkingCharged === "boolean" ? (lease.facts.parkingCharged ? "yes" : "no") : null),
  },
  foreclosurePending: {
    from: "this lease's foreclosure question",
    get: ({ lease }) => (typeof lease.facts?.foreclosureUnderway === "boolean" ? (lease.facts.foreclosureUnderway ? "yes" : "no") : null),
  },
  foreclosureProceedings: {
    from: "this lease's foreclosure question",
    get: ({ lease }) => (typeof lease.facts?.foreclosureUnderway === "boolean" ? (lease.facts.foreclosureUnderway ? "yes" : "no") : null),
  },
  seasonalNonPrimary: {
    from: "this lease's seasonal question",
    get: ({ lease }) => (typeof lease.facts?.seasonal === "boolean" ? (lease.facts.seasonal ? "yes" : "no") : null),
  },
};
// New York's Good Cause Eviction Law (Real Prop. Law §§ 211, 213, 214, read
// 2026-11-27): the exemptions stored data settles, and "covered", worked out.
const NYC_COUNTIES = ["new york", "kings", "queens", "bronx", "richmond", "manhattan", "brooklyn", "staten island", "the bronx"];
const GOOD_CAUSE_EXEMPTIONS = [
  "goodCauseExemptSmallLandlord", "goodCauseExemptOwnerOccupied", "goodCauseExemptRegulated", "goodCauseExemptAffordable",
  "goodCauseExemptCondoCoop", "goodCauseExemptNewBuilding", "goodCauseExemptSeasonal", "goodCauseExemptCareFacility",
  "goodCauseExemptManufacturedHome", "goodCauseExemptHotel", "goodCauseExemptDormitory", "goodCauseExemptReligious",
  "goodCauseExemptHighRent",
];
const NY = (property) => property?.state === "NY";
Object.assign(DERIVE, {
  goodCauseExemptNotAdopted: {
    from: "the property's county",
    get: ({ property }) => {
      const c = String(property?.facts?.county || "").toLowerCase().replace(/\s+county$/, "").trim();
      return NY(property) && NYC_COUNTIES.includes(c) ? "nyc" : null;
    },
  },
  goodCauseExemptOwnerOccupied: {
    from: "the property page",
    get: ({ property }) => {
      if (!NY(property)) return null;
      const lives = property.facts?.ownerLivesInBuilding;
      if (lives === false) return "no";
      const units = unitsIn(property);
      if (units != null && units > 10) return "no";
      return lives === true && units != null ? "yes" : null;
    },
  },
  goodCauseExemptCondoCoop: {
    from: "the property type",
    get: ({ property }) => (NY(property) && ["CONDO", "COOP"].includes(property.facts?.propertyType) ? "yes" : null),
  },
  goodCauseExemptNewBuilding: {
    // A building built in 2009 or later got its certificate of occupancy then,
    // under 30 years ago; an older one may have a newer certificate, so it's asked.
    from: "the property's year built",
    get: ({ property }) => (NY(property) && property.yearBuilt >= 2009 ? "yes" : null),
  },
  goodCauseExemptManufacturedHome: {
    from: "the property type",
    get: ({ property }) => (NY(property) && property.facts?.propertyType && property.facts.propertyType !== "MANUFACTURED_HOME" ? "no" : null),
  },
  goodCauseExemptSeasonal: {
    from: "this lease's seasonal question",
    get: ({ property, lease }) => (NY(property) && lease.facts?.seasonal === false ? "no" : null),
  },
});
Object.assign(DERIVE, {
  // Colorado's exemption the exempt month-to-month clause names (2026-11-27).
  forCauseExemption: {
    from: "the property page and the lease dates",
    get: ({ property, lease }) => {
      if (property?.state !== "CO") return null;
      const e = require("./forCauseEvictionVariant").coForCauseExemption(property, lease);
      return { OWNER_OCCUPIED_OR_ADJACENT: "b", SHORT_TERM_RENTAL: "a" }[e] || null;
    },
  },
});
Object.assign(DERIVE, {
  // HRS § 515-4(a), read 2026-11-27: a two-unit building the owner or lessor
  // lives in, or rooms rented in the owner's own home. Anything else, or facts
  // not yet answered, means the promise prints.
  fairHousingExempt: {
    from: "the property page",
    get: ({ property }) => {
      if (property?.state !== "HI") return null;
      const f = property.facts || {};
      const exempt = f.propertyType === "ROOM_IN_OWNER_HOME" || (unitsIn(property) === 2 && f.ownerLivesInBuilding === true);
      return exempt ? null : "no";
    },
  },
});
Object.assign(DERIVE, {
  // Iowa Admin. Code r. 481-280.17(2), read 2026-11-27: a fuel-burning heater,
  // furnace, appliance or fireplace, or an attached garage. Only a Yes can be
  // worked out from stored facts (an electric heat answer says nothing about
  // a gas stove or a garage), so a No is still asked.
  coAlarmsRequired: {
    from: "the property page",
    get: ({ property }) => {
      // Asked in every state since 2026-11-28 (Property Specs, Fire and alarm safety).
      const f = property?.facts || {};
      return ["gas", "oil", "propane", "wood"].includes(f.heatingFuel) || f.fireplace === true ? "yes" : null;
    },
  },
});
// Clause questions answered from the property's own pages (Taylor, 2026-11-28).
const { APPLIANCE_KINDS } = require("./factCatalog");
const COOLING = ["centralAir", "windowAc", "evaporativeCooler"];
function andList(items) {
  return items.length <= 1 ? items.join("") : `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`;
}
const applianceName = (kind) => APPLIANCE_KINDS.find((a) => a.value === kind).label.toLowerCase();
// Utilities charged back by one of `methods`, among `only`, once every
// utility is answered; null when none (the clause then doesn't apply).
function sharedList(property, methods, only = Object.keys(UTILITY_LABELS)) {
  const u = property?.facts?.utilities || {};
  if (Object.keys(UTILITY_LABELS).some((k) => !u[k]?.whoPays)) return null;
  const ks = only.filter((k) => u[k].whoPays === "CHARGED_BACK" && methods.includes(u[k].method));
  return ks.length ? andList(ks.map((k) => UTILITY_LABELS[k])) : null;
}
// The lease's fee rows, once the landlord has said whether there are any:
// null until "Do you charge any other fees?" is answered (or a row exists).
function feeList({ lease }) {
  const rows = (lease.fees || []).map((x) => ({ ...x, amount: x.amount == null ? null : Number(x.amount) }));
  if (rows.length) return rows;
  return lease.facts?.chargesFees === false ? [] : null;
}
// The required monthly fees added to the rent, or null while any is unknown.
function monthlyFeeTotal(src) {
  const fees = feeList(src);
  if (!fees) return null;
  const monthly = [...storedMonthlyFees(src), ...fees.filter((x) => x.required && x.frequency === "MONTHLY")];
  if (monthly.some((x) => x.amount == null)) return null;
  return monthly.reduce((n, x) => n + Number(x.amount), 0);
}
// Pet rent, parking and storage, kept in their own sections, as fee rows.
function storedMonthlyFees({ lease }) {
  const f = lease.facts || {};
  const out = [];
  if (Number(lease.petRentAmount) > 0) out.push({ name: "pet rent", amount: Number(lease.petRentAmount), frequency: "MONTHLY", required: true, due: "WITH_RENT", purpose: "for keeping the approved pets" });
  // California's unbundled parking (Civ. Code § 1947.1(b)(1)): the fee is in
  // the separate parking agreement, never the lease.
  const unbundled = (lease.leaseClauses || []).some((c) => (c.standsInFor || c.sourceTemplateId) === "unbundled-parking-ca" && !c.deleted);
  if (!unbundled && f.parkingCharged === true && Number(f.parkingFeePerSpace) > 0 && Number(f.parkingAssigned) > 0)
    out.push({ name: "parking fee", amount: Number(f.parkingFeePerSpace) * Number(f.parkingAssigned), frequency: "MONTHLY", required: true, due: "WITH_RENT", purpose: "for the assigned parking" });
  if (Number(f.storageUnitFee) > 0) out.push({ name: "storage unit fee", amount: Number(f.storageUnitFee), frequency: "MONTHLY", required: true, due: "WITH_RENT", purpose: "for the storage unit" });
  return out;
}
// Nevada (NRS 118A.200(6)-(7), read on leg.state.nv.us 2026-11-30): every
// rent amount the lease lists is a single figure that includes every
// mandatory fee, and nothing above it may be charged. So the lease prints the
// Monthly Rent (and each scheduled one) as the base rent plus the required
// monthly charges: pet rent, parking, storage, the Fees card's required
// monthly fees and a utility charged back at a flat amount. A utility billed
// at its actual cost stays out (118A.200(8); the utility exception clause).
// The Monthly Rent field and Rent Tracker keep the base rent, as everywhere.
function nevadaMonthlyItems(src) {
  const fees = (feeList(src) || []).filter((x) => x.required && x.frequency === "MONTHLY" && x.amount != null);
  const flat = Object.entries(src.property?.facts?.utilities || {})
    .filter(([, u]) => u?.whoPays === "CHARGED_BACK" && u.method === "FLAT" && u.flatAmount != null)
    .map(([k, u]) => ({ name: `${UTILITY_LABELS[k] || k} charge`, amount: Number(u.flatAmount), frequency: "MONTHLY", required: true, due: "WITH_RENT", purpose: `for ${UTILITY_LABELS[k] || k} service` }));
  return [...storedMonthlyFees(src), ...fees, ...flat];
}
function nevadaMonthlyCharges(src) {
  return nevadaMonthlyItems(src).reduce((n, x) => n + Number(x.amount), 0);
}
function nevadaRentLease(src) {
  const { lease } = src;
  const charges = nevadaMonthlyCharges(src);
  if (!charges || lease.monthlyRent == null) return lease;
  const schedule = Array.isArray(lease.facts?.rentSchedule) ? lease.facts.rentSchedule.map((r) => ({ ...r, amount: r.amount == null ? null : Number(r.amount) + charges })) : lease.facts?.rentSchedule;
  return { ...lease, monthlyRent: Number(lease.monthlyRent) + charges, facts: { ...lease.facts, rentSchedule: schedule } };
}
// Rhode Island: every fee beyond the rent, in the rent's own section (R.I.
// Gen. Laws § 34-18-15(a)(1), read 2026-12-08); a fee left off can be
// recovered by the tenant (§ 34-18-15(a)(5)). Built from everything the lease
// stores so nothing is missed: the Fees card (optional ones marked), pet rent,
// parking, storage, a flat utility charge, the late fee and the
// returned-payment fee (the only fees Rhode Island's clauses create).
function rhodeIslandFees(src) {
  const fees = feeList(src);
  if (!fees) return null;
  const f = src.lease.facts || {};
  const rows = [
    ...storedMonthlyFees(src).map((x) => `${feeName(x)}, due with each month's Rent`),
    ...Object.entries(src.property?.facts?.utilities || {})
      .filter(([, u]) => u?.whoPays === "CHARGED_BACK" && u.method === "FLAT" && u.flatAmount != null)
      .map(([k, u]) => `${UTILITY_LABELS[k] || k} charge of ${money(u.flatAmount)} per month, due with each month's Rent`),
    ...fees.filter((x) => x.required).map((x) => `${feeName(x)}, ${dueText(x) || "due with each month's Rent"}`),
    ...fees.filter((x) => !x.required).map((x) => `${feeName(x)}${x.due ? `, ${dueText(x)}` : ""} (optional, only if Tenant chooses it)`),
  ];
  if (Number(src.lease.lateFeeAmount) > 0) rows.push(`late fee of ${money(src.lease.lateFeeAmount)}, owed only if Monthly Rent is not paid in full within ${src.lease.lateFeeGraceDays ?? 0} days after it is due`);
  if (Number(f.returnedPaymentFee) > 0) rows.push(`returned-payment fee of ${money(f.returnedPaymentFee)}, owed only if a payment is returned unpaid`);
  return rows.length ? rows.join("; ") : "None";
}
// Charges owed only if something happens are kept out of the scheduled lists.
const scheduled = (fees) => fees.filter((x) => x.due !== "IF_EVENT");
const VA_BILLED = { SUBMETER: "billed each month from this unit's own meter", SHARED_SPLIT: "this unit's share of the building's bill each month, split by the formula in this Lease" };
const DUE_TEXT = { SIGNING: "due at signing", MOVE_IN: "due on or before the start date" };
function dueText(x) {
  if (x.due === "OTHER") return `due ${x.dueNote}`;
  if (x.due === "IF_EVENT") return `owed only if ${x.dueNote}`;
  if (x.due === "WITH_RENT") return x.frequency === "MONTHLY" ? "due with each month's Rent" : "due with the first month's Rent";
  return DUE_TEXT[x.due];
}
function feeName(x) {
  const amount = x.amount != null ? money(x.amount) : x.amountNote;
  return `${x.name} of ${amount}${x.frequency === "MONTHLY" ? " per month" : ""}`;
}
// A prorated first month left blank uses the amount worked out from the days
// to the next rent due day (the lease page says "Leave it blank to use that";
// firstMonth.js, same math as firstMonthFacts in LeaseTermsSections.jsx).
function proratedFirstMonth(lease) {
  const f = lease.facts || {};
  if (f.firstMonthAmount != null) return f.firstMonthAmount;
  if (lease.monthlyRent == null) return null;
  return firstPartialPeriod(lease)?.prorated ?? null;
}
// The first rent payment. A lease starting on its rent due day pays a full
// month (any First month answer left from an earlier start date is ignored);
// one starting on another day waits for the First month answer, so the lease
// never prints full rent while Rent Tracker bills a prorated amount
// (Taylor, 2026-11-30).
const startsMidPeriod = (lease) => Boolean(firstPartialPeriod(lease)?.partial);
function firstRentAmount(lease) {
  const f = lease.facts || {};
  if (!startsMidPeriod(lease)) return lease.monthlyRent;
  if (!f.firstMonthRent) return null;
  if (f.firstMonthRent === "PRORATED") return proratedFirstMonth(lease);
  return lease.monthlyRent;
}
// The partial first period as the lease states it (2026-12-17), matching what
// Rent Tracker bills, pet rent included.
function partialFirstMonthTerms(lease) {
  const first = firstPartialPeriod(lease);
  if (!first?.partial || lease.monthlyRent == null) return null;
  const f = lease.facts || {};
  const span = `the days from ${longDate(first.start)} through ${longDate(first.lastDay)}`;
  const due = f.firstRentDue === "SIGNING" ? " when this Lease is signed" : f.firstRentDue === "MOVE_IN" ? ` on or before ${longDate(first.start)}` : "";
  const pet = Number(lease.petRentAmount) > 0;
  let terms;
  if (f.firstMonthRent === "PRORATED") terms = `Rent for ${span} is prorated. Tenant will pay ${money(proratedFirstMonth(lease))} for those days${due}.${pet ? " Any monthly pet rent is prorated by the number of days." : ""}`;
  else if (f.firstMonthRent === "FULL") terms = `Rent for ${span} is not prorated. Tenant will pay a full month's Rent of ${money(lease.monthlyRent)} for those days${due}.${pet ? " Any monthly pet rent is also due in full." : ""}`;
  else if (f.firstMonthRent === "WAIVED") terms = `No Rent is due for ${span}.${pet ? " No monthly pet rent is due for those days." : ""}`;
  else return null;
  return `${terms} The first full month's Rent is due on ${longDate(first.nextDue)}.`;
}
// What the tenant pays toward last month's rent: the whole amount, or on a
// renewal what the earlier lease's payment doesn't cover.
function lastMonthPayment(lease) {
  const amount = lastMonthAmount(lease);
  if (amount == null) return null;
  const held = carriedLastMonth(lease);
  const more = Math.round((amount - (held || 0)) * 100) / 100;
  const when = { SIGNING: "when this Lease is signed", MOVE_IN: "on or before the date this Lease starts" }[lease.facts?.lastMonthDue];
  const pays = (n) => (when ? `Tenant will pay Landlord ${money(n)} ${when}.` : null);
  if (!held) return pays(amount);
  const carried = `Landlord holds ${money(held)} that Tenant paid as last month's Rent under the earlier lease. It carries over to this Lease.`;
  if (more <= 0) return carried;
  return pays(more) && `${carried} ${pays(more).replace("Landlord ", "Landlord another ")}`;
}
const longDate = (d) => new Date(d).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });
const MAINE_GIVE = { value: "yes", note: "Maine requires it for this lease: give it to the tenant before signing" };
function renters(tenants = []) {
  return tenants.filter((t) => t.role !== "GUARANTOR");
}
function primaryTenant(tenants = []) {
  const r = renters(tenants);
  return r.find((t) => t.role === "PRIMARY") || r[0] || null;
}
// The emergency contact when the tenant said it's the same person, else the
// one they named instead; `full` wants a name, address and phone.
function deathContact(t, full = false) {
  if (!t) return null;
  if (t.emergencyContactIsDeathContact === false) return t.deathContact || null;
  if (t.emergencyContactIsDeathContact !== true || !t.emergencyContactName) return null;
  const parts = [t.emergencyContactName, t.emergencyContactAddress, t.emergencyContactPhone];
  if (full && parts.some((x) => !x)) return null;
  return parts.filter(Boolean).join(", ");
}
function nonrefundablePart(lease) {
  const v = lease.facts?.nonrefundableDeposit;
  return v == null || v === "" || Number.isNaN(Number(v)) ? null : Number(v);
}
function waterCharge(property) {
  const w = property?.facts?.utilities?.water;
  if (!w?.whoPays) return null;
  if (w.whoPays !== "CHARGED_BACK") return "none";
  return w.method || null;
}
Object.assign(DERIVE, {
  // "Only the following": listed only once every appliance is answered, so
  // an unanswered one is never left out by accident.
  maintainedAppliances: {
    from: "the property's appliances",
    get: ({ property }) => {
      const a = specFacts.appliancesProvided(property);
      if (!APPLIANCE_KINDS.every((k) => a[k.value])) return null;
      const covered = APPLIANCE_KINDS.filter((k) => a[k.value] === "COVERED").map((k) => applianceName(k.value));
      return covered.length ? andList(covered) : "none";
    },
  },
  // A cooling unit left as-is is there but not maintained, which these
  // clauses don't describe, so it's asked.
  suppliedCoolingEquipment: {
    from: "the property's appliances",
    get: ({ property }) => {
      const a = specFacts.appliancesProvided(property);
      if (!COOLING.every((k) => a[k]) || COOLING.some((k) => a[k] === "AS_IS")) return null;
      const covered = COOLING.filter((k) => a[k] === "COVERED").map(applianceName);
      return covered.length ? andList(covered) : "none";
    },
  },
  // The Rules card (Taylor, 2026-11-28): the rules, numbered, inside each
  // state's rules sentence ("in effect when this Lease is signed: (1) ...").
  propertyRules: {
    from: "the property's Rules card",
    get: ({ property }) => {
      const f = property?.facts || {};
      if (f.hasWrittenRules === false) return "none";
      // A final period is dropped (the clause supplies its own), except after an abbreviation such as "p.m.".
      const rules = (f.propertyRulesList || []).map((r) => r.trim().replace(/;+$/, "")).map((r) => (/\b[a-z]\.[a-z]\.$/i.test(r) ? r : r.replace(/\.+$/, ""))).filter(Boolean);
      return f.hasWrittenRules === true && rules.length ? rules.map((r, i) => `(${i + 1}) ${r}`).join("; ") : null;
    },
  },
  writtenRules: {
    from: "the property's Rules card",
    get: ({ property }) => {
      const f = property?.facts || {};
      if (f.hasWrittenRules === false) return "none";
      return f.hasWrittenRules === true && (f.propertyRulesList || []).some((r) => r.trim()) ? "listed" : null;
    },
  },
  // The Smoking card (Taylor, 2026-11-28). West Virginia's smoke-drift notice
  // is about other units and buildings too, so it is still asked there.
  smokingAllowedAreas: {
    from: "the property's Smoking card",
    get: ({ property }) => {
      const f = property?.facts || {};
      if (property?.state === "WV" || f.smokingAllowed !== "DESIGNATED") return null;
      const areas = typeof f.smokingAreas === "string" ? f.smokingAreas.trim().replace(/[.;]+$/, "") : "";
      return areas || null;
    },
  },
  // Wyoming's smoking clause: smoke-free, or smoking only in set areas.
  smokingPolicy: {
    from: "the property's Smoking card",
    get: ({ property }) => ({ SMOKE_FREE: "smokefree", DESIGNATED: "outdoor", ALLOWED: "allowed" })[property?.facts?.smokingAllowed] || null,
  },
  smokingArea: {
    from: "the property's Smoking card",
    get: (sources) => {
      const areas = DERIVE.smokingAllowedAreas.get(sources);
      return areas ? `in these areas: ${areas}` : null;
    },
  },
  // Recycling is kept with the trash unless the landlord says otherwise.
  recyclingLocation: {
    from: "where the trash and recycling containers are kept",
    get: ({ property }) => (property?.facts?.recyclingElsewhere === true ? null : property?.trashCanStorageLocation || null),
  },
  guestParkingRules: {
    from: "the property's guest parking",
    get: ({ property }) => {
      const f = property?.facts || {};
      if (f.guestParking === false) return "Guest parking is not allowed.";
      if (f.guestParking !== true || !f.guestParkingWhere) return null;
      const where = f.guestParkingWhere.trim().replace(/\.+$/, "");
      const limits = (f.guestParkingLimits || "").trim().replace(/\.+$/, "");
      return `Guests may park only in ${where}.${limits && !/^none$/i.test(limits) ? ` Limits: ${limits}.` : ""}`;
    },
  },
  // Texas's 10-day towing notice: an apartment is, a single-family house is
  // not; anything else is asked.
  apartmentComplex: {
    from: "the property's type",
    get: ({ property }) => ({ APARTMENT: "yes", SINGLE_FAMILY: "no" })[property?.facts?.propertyType] || null,
  },
  // Built from the items on Property Specs (Taylor, 2026-11-28).
  excludedAppliances: { from: "the appliances marked \"There as-is\" on Property Specs", get: ({ property }) => specFacts.excludedAppliances(property) },
  landlordFurniture: { from: "the furniture on Property Specs", get: ({ property }) => specFacts.furnitureList(property) },
  // Each piece of furniture and its condition, once the move-in inspection has
  // rated every one (Taylor, 2026-12-03); until then it's asked.
  furnishingsInventory: { from: "the furniture on the move-in inspection", get: ({ lease }) => furnishingsFromInspection(lease) },
  alarmList: { from: "the alarms under Systems on Property Specs", get: ({ property }) => specFacts.alarmList(property) },
  // The landlord's own answer first (it can say a listed system isn't working).
  buildingFireSprinkler: { from: "the systems on Property Specs", get: ({ property }) => property?.facts?.buildingFireSprinkler ?? specFacts.fireSafetyFromItems(property).buildingFireSprinkler ?? null },
  buildingFireAlarm: { from: "the systems on Property Specs", get: ({ property }) => property?.facts?.buildingFireAlarm ?? specFacts.fireSafetyFromItems(property).buildingFireAlarm ?? null },
  // A manager named on the property page means there is one; no name is
  // not a No, so that is still asked.
  // The rent table on the lease's Rent card (Taylor, 2026-11-29): every
  // scheduled rent clause prints it once it has a change.
  // In Nevada each scheduled amount is one figure with the required monthly
  // charges in it (NRS 118A.200(6)).
  scheduledRentAmounts: { from: "the rent changes on the lease's Rent card", get: (src) => scheduleText(src.property?.state === "NV" ? nevadaRentLease(src) : src.lease) },
  // Nevada's required fees and their purposes (NRS 118A.200(3)(e)), from the
  // Fees card. Each monthly one is in the Monthly Rent, so it's marked so;
  // the base rent itself is never printed as a separate figure, since every
  // rent amount the lease lists must be the single figure (118A.200(6), (9)).
  requiredFees: {
    from: "the lease's Fees",
    get: (src) => {
      if (src.property?.state === "RI") return rhodeIslandFees(src);
      if (src.property?.state !== "NV") return null;
      const fees = feeList(src);
      if (!fees) return null;
      const other = fees.filter((x) => x.required && x.frequency !== "MONTHLY");
      const rows = [...nevadaMonthlyItems(src), ...other];
      if (rows.some((x) => !x.purpose)) return null;
      if (!rows.length) return "None";
      return rows.map((x) => (x.frequency === "MONTHLY" ? `${feeName(x)}, ${x.purpose}, included in the Monthly Rent` : `${feeName(x)}, ${dueText(x)}, ${x.purpose}`)).join("; ");
    },
  },
  // Nevada: the Monthly Rent as the lease prints it, when charges are added.
  nevadaMonthlyRent: {
    from: "the lease's Monthly Rent and its required monthly charges",
    get: (src) => {
      if (src.property?.state !== "NV" || src.lease.monthlyRent == null) return null;
      const charges = nevadaMonthlyCharges(src);
      return charges > 0 ? (Number(src.lease.monthlyRent) + charges).toFixed(2) : null;
    },
  },
  // A table on the Rent card is a set schedule, not an index.
  // Where the Rent card asks, the clause is always the schedule: an index
  // isn't part of the table (Taylor, 2026-11-29).
  rentEscalationKind: { from: "the rent changes on the lease's Rent card", get: ({ lease, property }) => (scheduleText(lease) || RENT_TABLE_STATES.includes(property?.state) ? "schedule" : null) },
  // Rhode Island's clause offers a schedule or an on-notice increase; the
  // table is the schedule.
  midtermRentChangeKind: { from: "the rent changes on the lease's Rent card", get: ({ lease }) => (scheduleText(lease) ? "schedule" : null) },
  // Massachusetts' scheduled rent clause prints the same table.
  rentChangeTerms: { from: "the rent changes on the lease's Rent card", get: ({ lease }) => scheduleText(lease) },
  // Who manages the property, for the disclosures 14 states require: a
  // manager named on the property page manages it (Taylor, 2026-11-29: don't
  // ask what the app knows); none named is still asked, since the owner may
  // simply not have filled the card in.
  propertyManagedBy: {
    from: "the property's Property manager",
    get: ({ property }) => (property?.facts?.managerCompany || property?.facts?.managerName ? "manager" : null),
  },
  hasManagingAgent: {
    from: "the property's Property manager",
    get: ({ property }) => (property?.facts?.managerCompany || property?.facts?.managerName ? "yes" : null),
  },
  waterAllocated: {
    from: "the property's Utilities",
    get: ({ property }) => {
      const c = waterCharge(property);
      return c == null ? null : c === "SHARED_SPLIT" ? "yes" : "no";
    },
  },
  waterSubmetered: {
    from: "the property's Utilities",
    get: ({ property }) => {
      const c = waterCharge(property);
      return c == null ? null : c === "SUBMETER" ? "yes" : "no";
    },
  },
  utilityDepositTaken: {
    from: "this lease's utility deposit",
    get: ({ lease }) => {
      const v = lease.facts?.utilityDepositAmount;
      return v == null || v === "" ? null : Number(v) > 0 ? "yes" : "no";
    },
  },
  // The nonrefundable part, asked once on the lease page (Taylor, 2026-11-28).
  depositNonrefundable: {
    from: "this lease's Security deposit terms",
    get: ({ lease }) => (nonrefundablePart(lease) == null ? null : nonrefundablePart(lease) > 0 ? "part" : "none"),
  },
  nonrefundableCleaningCharge: {
    from: "this lease's Security deposit terms",
    get: ({ lease }) => (nonrefundablePart(lease) == null ? null : nonrefundablePart(lease) > 0 ? "charge" : "none"),
  },
  // Florida's and Wyoming's deposit clauses state the rent held in advance.
  advanceRent: {
    from: "this lease's First and last month",
    get: ({ lease }) => (lastMonthAmount(lease) == null ? null : lastMonthAmount(lease).toFixed(2)),
  },
  refundableDepositAmount: {
    from: "this lease's security deposit",
    get: ({ lease }) => {
      const part = nonrefundablePart(lease);
      const total = lease.securityDepositAmount == null || lease.securityDepositAmount === "" ? null : Number(lease.securityDepositAmount);
      return part == null || total == null || part > total ? null : (total - part).toFixed(2);
    },
  },
  // Known conditions (2026-11-28): a No on the property's Yes/No answers its
  // follow-up, which is asked only on a Yes.
  knownCodeViolations: { from: "the property's Known conditions", get: ({ property }) => (property?.facts?.codeViolations === false ? "None" : null) },
  adjacentBedBugUnits: { from: "the property's Known conditions", get: ({ property }) => (property?.facts?.bedBugs === false ? "none" : null) },
  moldKnowledge: { from: "the property's Known conditions", get: ({ property }) => (property?.facts?.mold === false ? "none" : null) },
  // D.C.: a unit certified lead-free gives that certification instead of a
  // clearance report, whoever lives there (D.C. Code § 8-231.04(d)(1)).
  leadClearanceDocument: { from: "the property's Known conditions", get: ({ property }) => (property?.facts?.certifiedLeadFree === true ? "lead_free" : null) },
  // Maine's required disclosures (14 M.R.S. §§ 6030-C, 6030-D, 6030-E, 6030-J,
  // 6021-A(2)(D); 22 M.R.S. § 2660-Y; read 2026-11-28): where this lease
  // needs one the builder says to give it, where it doesn't the line is off,
  // and where the facts don't settle it, it is still asked (Taylor, 2026-11-28).
  radonDisclosureGiven: { from: "Maine's law", get: ({ lease, property }) => (property?.state !== "ME" || lease.facts?.seasonal === true ? null : MAINE_GIVE) },
  smokingPolicyGiven: { from: "Maine's law", get: ({ lease, property }) => (property?.state !== "ME" || lease.facts?.seasonal === true ? null : { value: "yes", note: "Maine requires it for this lease: state your smoking policy (the smoking policy clause does) and get the tenant's written acknowledgment before signing" }) },
  energyDisclosureGiven: {
    from: "the property's Utilities",
    get: ({ property }) => {
      const u = property?.facts?.utilities || {};
      const covered = (k) => ["INCLUDED", "NOT_PROVIDED"].includes(u[k]?.whoPays);
      return covered("electric") && covered("gas") && ["gas", "electric"].includes(property?.facts?.heatingFuel) ? { value: "no", note: "not needed: the tenant pays for no energy supply" } : null;
    },
  },
  // Required when the tenant pays a recurring fee other than rent or utilities
  // (§ 6000(1-A), § 6030-I(1)); with none stored it is still asked.
  totalPriceDisclosureGiven: {
    from: "this lease's fees",
    get: ({ lease }) => {
      const f = lease.facts || {};
      const fee = Number(lease.petRentAmount) > 0 || (f.parkingCharged === true && Number(f.parkingFeePerSpace) > 0) || Number(f.storageUnitFee) > 0 || (lease.fees || []).some((x) => x.frequency === "MONTHLY");
      return fee ? { value: "yes", note: "Maine requires it for this lease (it has a recurring fee): sign it with the tenant before the lease" } : null;
    },
  },
  bedBugDisclosureGiven: { from: "the property's Known conditions", get: ({ property }) => (property?.facts?.bedBugs === true ? MAINE_GIVE : null) },
  wellResultsGiven: {
    from: "the property's water source",
    get: ({ property }) => {
      const w = property?.facts?.waterSource;
      if (w === "WELL") return { value: "yes", note: "Maine requires it for this lease: give the latest well test results before signing" };
      return w === "PUBLIC" ? { value: "no", note: "not needed: the property is on public water" } : null;
    },
  },
  // New Jersey's attachments, from the property's Known conditions.
  leadWaterAttachments: {
    from: "the property's Known conditions",
    get: ({ property }) => {
      const f = property?.facts || {};
      if (typeof f.leadExceedanceNoticeNJ !== "boolean" || typeof f.leadPenaltyCitationNJ !== "boolean") return null;
      if (f.leadExceedanceNoticeNJ && typeof f.leadExceedanceCorrectedNJ !== "boolean") return null;
      const exceed = f.leadExceedanceNoticeNJ && !f.leadExceedanceCorrectedNJ;
      return exceed && f.leadPenaltyCitationNJ ? "both" : exceed ? "exceedance" : f.leadPenaltyCitationNJ ? "citation" : "none";
    },
  },
  // Montana's optional association paragraph can't apply without an association.
  associationDocumentsGiven: { from: "the property's Association answer", get: ({ property }) => (property?.facts?.associationType === "NONE" ? "no" : null) },
  // Washington: a single-family house gives the short notice (RCW 59.18.060(12)(a)).
  fireNoticeDetail: { from: "the property's type", get: ({ property }) => (property?.facts?.propertyType === "SINGLE_FAMILY" ? "single" : null) },
  // Fee lists, from the lease page's Fees section (Taylor, 2026-11-28).
  amountsDueAtSigning: {
    from: "the lease's Fees",
    get: (src) => {
      const f = src.lease.facts || {};
      const fees = feeList(src);
      if (!fees || !f.firstRentDue || !f.depositsDue) return null;
      const items = [];
      const rent = firstRentAmount(src.lease);
      if (rent == null) return null;
      const first = firstPartialPeriod(src.lease);
      const firstName = !first?.partial || f.firstMonthRent === "FULL" ? "the first month's Rent" : f.firstMonthRent === "WAIVED" ? "the first full month's Rent" : `prorated Rent for ${longDate(first.start)} through ${longDate(first.lastDay)}`;
      items.push(`${firstName} of ${money(rent)}, ${DUE_TEXT[f.firstRentDue]}`);
      if (Number(src.lease.securityDepositAmount) > 0) items.push(`the security deposit of ${money(src.lease.securityDepositAmount)}, ${DUE_TEXT[f.depositsDue]}`);
      const last = Math.round(((lastMonthAmount(src.lease) || 0) - (carriedLastMonth(src.lease) || 0)) * 100) / 100;
      if (last > 0) {
        if (!f.lastMonthDue) return null;
        items.push(`last month's Rent paid in advance, ${money(last)}, ${DUE_TEXT[f.lastMonthDue]}`);
      }
      const pet = (src.deposits || []).find((d) => d.type === "PET");
      if (Number(pet?.amountHeld) > 0) items.push(`the pet deposit of ${money(pet.amountHeld)}, ${DUE_TEXT[f.depositsDue]}`);
      for (const x of fees.filter((x) => x.frequency === "ONE_TIME" && ["SIGNING", "MOVE_IN"].includes(x.due))) items.push(`${feeName(x)}, ${dueText(x)}`);
      return items.join("; ");
    },
  },
  nonrefundableFeesList: {
    from: "the lease's Fees",
    get: (src) => {
      const fees = feeList(src);
      if (!fees) return null;
      const list = scheduled(fees).filter((x) => x.frequency === "ONE_TIME" && x.refundable === false).map(feeName);
      if (Number(src.lease.facts?.nonrefundablePetFee) > 0) list.unshift(`a nonrefundable pet fee of ${money(src.lease.facts.nonrefundablePetFee)}`);
      return list.length ? list.join("; ") : "None";
    },
  },
  nonoptionalFeesList: {
    from: "the lease's Fees",
    get: (src) => {
      const fees = feeList(src);
      if (!fees) return null;
      const list = [...storedMonthlyFees(src), ...scheduled(fees).filter((x) => x.required)].map((x) => `${feeName(x)}, ${dueText(x)}`);
      return list.length ? list.join("; ") : "None";
    },
  },
  // Minnesota: Monthly Rent plus every nonoptional monthly fee.
  totalMonthlyPayment: {
    from: "the lease's Fees",
    get: (src) => {
      const fees = monthlyFeeTotal(src);
      if (fees == null || src.lease.monthlyRent == null) return null;
      return (Number(src.lease.monthlyRent) + fees).toFixed(2);
    },
  },
  // Minnesota (Minn. Stat. § 504B.120): with a rent table, the Total Monthly
  // Payment for each period, since the required fees don't change with it.
  totalMonthlyPaymentChanges: {
    from: "the rent changes on the lease's Rent card and the lease's Fees",
    get: (src) => {
      const fees = monthlyFeeTotal(src);
      const { lease } = src;
      if (fees == null || !scheduleText(lease)) return null;
      const shifted = {
        ...lease,
        monthlyRent: Number(lease.monthlyRent) + fees,
        facts: { ...lease.facts, rentSchedule: lease.facts.rentSchedule.map((r) => ({ ...r, amount: r.amount == null ? null : Number(r.amount) + fees })) },
      };
      return ` at the start of the Term; because the Monthly Rent changes during the Term, the Total Monthly Payment is ${scheduleText(shifted)}`;
    },
  },
  // Maine: the mandatory recurring fees (14 M.R.S. § 6000(1-A): not rent or utilities).
  mandatoryRecurringFees: {
    from: "the lease's Fees",
    get: (src) => {
      const fees = feeList(src);
      if (!fees) return null;
      const list = [...storedMonthlyFees(src), ...fees.filter((x) => x.required && x.frequency === "MONTHLY")].map(feeName);
      return list.length ? list.join("; ") : "none";
    },
  },
  // Virginia's statement (Va. Code § 55.1-1204.1).
  rentItemization: {
    from: "the lease's Fees",
    get: (src) => {
      const fees = feeList(src);
      if (!fees || src.lease.monthlyRent == null) return null;
      // Va. Code § 55.1-1200: "rent" is all money owed to the landlord under the
      // lease, so a charged-back utility is itemized too, by how it's figured
      // (its amount changes each month). A flat charge's amount isn't stored.
      const billed = [];
      const flat = [];
      for (const [k, x] of Object.entries(src.property?.facts?.utilities || {})) {
        if (x?.whoPays !== "CHARGED_BACK") continue;
        if (x.method === "FLAT") {
          if (x.flatAmount == null) return null;
          flat.push({ name: UTILITY_LABELS[k] || k, amount: Number(x.flatAmount) });
          continue;
        }
        if (!VA_BILLED[x.method]) return null;
        billed.push(`${UTILITY_LABELS[k] || k}, ${VA_BILLED[x.method]}`);
      }
      const extra = [...storedMonthlyFees(src), ...fees.filter((x) => x.required && x.frequency === "MONTHLY"), ...flat];
      if (extra.some((x) => x.amount == null)) return null;
      // A rent table on the Rent card: every scheduled base rent is listed
      // here too (Va. Code § 55.1-1204.1: the rent due per payment period
      // for the lease period).
      const schedule = scheduleText(src.lease);
      const changes = schedule ? `; the base rent changes during the lease: ${schedule}` : "";
      if (extra.length === 0 && billed.length === 0) return `base rent only${changes}`;
      const total = Number(src.lease.monthlyRent) + extra.reduce((n, x) => n + Number(x.amount), 0);
      return [
        `base rent ${money(src.lease.monthlyRent)}`,
        ...extra.map((x) => `${x.name} ${money(x.amount)}`),
        ...billed,
        billed.length ? `total ${money(total)} plus the utility charges listed` : `total ${money(total)}`,
      ].join("; ") + (schedule ? `, at the starting base rent${changes}` : "");
    },
  },
  // Arizona: each nonrefundable fee and its purpose (A.R.S. § 33-1321(B)).
  // North Dakota: every fee and charge besides rent, with its purpose.
  nonrefundableFees: {
    from: "the lease's Fees",
    get: (src) => {
      const st = src.property?.state;
      const fees = feeList(src);
      if (!fees || !["AZ", "ND"].includes(st)) return null;
      const rows = st === "AZ" ? scheduled(fees).filter((x) => x.frequency === "ONE_TIME" && x.refundable === false) : [...storedMonthlyFees(src), ...fees];
      if (rows.some((x) => !x.purpose)) return null;
      if (st === "ND") return rows.length ? rows.map((x) => `${feeName(x)}, ${x.purpose}${x.due === "IF_EVENT" ? `, ${dueText(x)}` : ""}`).join("; ") : "None";
      return rows.length ? rows.map((x) => `${feeName(x)}, ${x.purpose}`).join("; ") : "None";
    },
  },
  // Illinois and Minnesota: set charges owed only if something happens (a
  // lockout, a lost key). Damage is charged at its actual cost elsewhere.
  // Illinois' optional holdover charge is listed too, since a fee not on the
  // first page isn't owed and renaming it doesn't help (765 ILCS 705/35(b),
  // (e), read on ftp.ilga.gov 2026-12-08).
  conditionalChargesList: {
    from: "the lease's Fees",
    get: (src) => {
      const fees = feeList(src);
      if (!fees) return null;
      const list = fees.filter((x) => x.due === "IF_EVENT").map((x) => `${feeName(x)}, ${dueText(x)}`);
      const holdover = src.property?.state === "IL" && (src.lease.leaseClauses || []).some((c) => !c.deleted && (c.standsInFor || c.sourceTemplateId) === "holdover-rate-il");
      if (holdover) {
        const rate = Number(src.lease.facts?.holdoverDailyRate);
        list.push(`Holdover charge, ${rate > 0 ? money(rate) : "the amount stated in this Lease"} for each day Tenant stays after this Lease ends without Landlord's written agreement (see the Holdover section)`);
      }
      if (list.length) return list.join("; ");
      return src.property?.state === "IL" ? "no other charges" : "None";
    },
  },
  depositItemization: {
    from: "the lease's deposits",
    get: (src) => {
      const sec = Number(src.lease.securityDepositAmount) || 0;
      const pet = Number((src.deposits || []).find((d) => d.type === "PET")?.amountHeld) || 0;
      if (!sec) return null;
      return pet ? `security deposit ${money(sec)}; pet deposit ${money(pet)}; total ${money(sec + pet)}` : "security deposit only";
    },
  },
  oneTimeChargesList: {
    from: "the lease's Fees",
    get: (src) => {
      const fees = feeList(src);
      if (!fees) return null;
      const list = scheduled(fees).filter((x) => x.frequency === "ONE_TIME").map((x) => `${feeName(x)}, ${dueText(x)}`);
      const f = src.lease.facts || {};
      if (startsMidPeriod(src.lease) && !f.firstMonthRent) return null;
      if (startsMidPeriod(src.lease) && f.firstMonthRent === "PRORATED") {
        const amount = proratedFirstMonth(src.lease);
        if (amount == null) return null;
        const first = firstPartialPeriod(src.lease);
        const to = first?.partial ? formatDate(first.lastDay) : null;
        list.unshift(`prorated rent from ${formatDate(src.lease.startDate)} ${to ? `through ${to}` : "to the end of that month"}, ${money(amount)}`);
      }
      const last = Math.round(((lastMonthAmount(src.lease) || 0) - (carriedLastMonth(src.lease) || 0)) * 100) / 100;
      if (last > 0) {
        if (!f.lastMonthDue) return null;
        list.unshift(`last month's rent paid in advance, ${money(last)}, ${DUE_TEXT[f.lastMonthDue]}`);
      }
      return list.length ? list.join("; ") : "None";
    },
  },
  // Minnesota (Minn. Stat. § 504B.146): each partial rent period's prorated
  // rent, for any rent due day (2026-12-07): the first by the lease page's
  // First month answer (a full first payment isn't prorated, so it isn't
  // listed), the last at the average daily rate over the calendar days of the
  // month the lease expires in (§ 504B.116(b)), as Rent Tracker bills it.
  proratedRentList: {
    from: "the lease's dates and rent",
    get: ({ lease, property }) => {
      if (lease.monthlyRent == null || !lease.startDate) return null;
      const f = lease.facts || {};
      const items = [];
      const first = firstPartialPeriod(lease);
      if (first?.partial) {
        const span = `${longDate(first.start)} through ${longDate(first.lastDay)}`;
        if (f.firstMonthRent === "PRORATED") items.push(`${span}: ${money(proratedFirstMonth(lease))}`);
        else if (f.firstMonthRent === "WAIVED") items.push(`${span}: no rent`);
        else if (f.firstMonthRent !== "FULL") return null;
      }
      const last = lastPartialPeriod({ ...lease, property: { state: property?.state } });
      if (last?.partial) {
        const rent = rentOn(lease, last.lastDue);
        items.push(`${longDate(last.lastDue)} through ${longDate(last.end)}: ${money(Math.round(((rent * last.days) / last.periodDays) * 100) / 100)}`);
      }
      return items.length ? items.join("; ") : "None";
    },
  },
  // Quick wins (Taylor, 2026-11-28): answers already stored elsewhere.
  condoOrCoop: {
    from: "the property's Association answer",
    get: ({ property }) => ({ CONDO: "condominium", COOP: "cooperative" })[property?.facts?.associationType] || null,
  },
  // A No to "made or used meth or other drugs, to your best knowledge" means no
  // actual knowledge it was made there; a Yes is still asked (use isn't making).
  methKnowledge: { from: "the property's disclosures", get: ({ property }) => (property?.facts?.drugContamination === false ? "none" : null) },
  // A No to "lead hazard order or mitigation notice issued" is Illinois's
  // "none"; a Yes is still asked (mitigated or renewal).
  leadMitigationStatus: { from: "the property's disclosures", get: ({ property }) => (property?.facts?.leadHazardOrder === false ? "none" : null) },
  nonresidentAlienTenants: {
    from: "the tenant's page",
    get: ({ tenants }) => andList(renters(tenants).filter((t) => t.nonresidentAlien === true).map((t) => `${t.firstName} ${t.lastName}`)) || null,
  },
  nonresidentAlienAddress: {
    from: "the tenant's page",
    get: ({ tenants }) => {
      const marked = renters(tenants).filter((t) => t.nonresidentAlien === true);
      return marked.length && marked.every((t) => t.mailingAddress) ? marked.map((t) => t.mailingAddress).join("; ") : null;
    },
  },
  storageSpaceDescription: { from: "the lease's Parking and storage", get: ({ lease }) => lease.facts?.storageUnitAssigned || null },
  // The agent only when one is named; otherwise you still choose.
  serviceRecipient: {
    from: "the property's Property manager",
    get: ({ property }) => (property?.facts?.serviceAgentName && property.facts.serviceAgentAddress ? "agent" : null),
  },
  buildingManagerContact: {
    from: "the property's Property manager",
    get: ({ property }) => {
      const f = property?.facts || {};
      if (!f.managerCompany && !f.managerName) return null;
      return [[f.managerCompany, f.managerName].filter(Boolean).join(", "), f.managerAddress, f.managerPhone].filter(Boolean).join(", ");
    },
  },
  // Illinois: the notice address, with an email (always give one if the
  // tenant signs online), so filled only when the owner has an email.
  renewalCancelAddress: {
    from: "the lease's Notices and the owner's page",
    get: ({ lease, entity }) => {
      const address = lease.facts?.noticeAddress || entity?.mailingAddress;
      return address && entity?.contactEmail ? `${address}, or by email to ${entity.contactEmail}` : null;
    },
  },
  // Utilities batch (Taylor, 2026-11-28), from the property's Utilities answers.
  // A list waits until every utility is answered, like the other utility lists.
  // Florida's master account may be measured by submeter; elsewhere a master
  // meter's share is split by formula.
  masterMeteredServices: {
    from: "the property's Utilities",
    get: ({ property }) => sharedList(property, property?.state === "FL" ? ["SHARED_SPLIT", "SUBMETER"] : ["SHARED_SPLIT"]),
  },
  // Montana and Utah allow only water, sewer and trash on a shared account.
  sharedUtilityServices: { from: "the property's Utilities", get: ({ property }) => sharedList(property, ["SHARED_SPLIT"], ["water", "sewer", "trash"]) },
  // Illinois names one service; filled when exactly one meter serves outside.
  tenantMeterUtility: {
    from: "the property's Utilities",
    get: ({ property }) => {
      const f = property?.facts || {};
      const ids = { electric: "electricMeterOutsideUnit", gas: "gasMeterOutsideUnit", water: "waterMeterOutsideUnit" };
      const yes = Object.keys(ids).filter((k) => f[ids[k]] === true);
      return yes.length === 1 ? yes[0] : null;
    },
  },
  // Minnesota forbids splitting an electric bill, so a split or flat charge
  // is left for the question (and its warning) to catch.
  electricitySupply: {
    from: "the property's Utilities",
    get: ({ property }) => {
      const e = property?.facts?.utilities?.electric;
      if (e?.whoPays === "TENANT_DIRECT") return "tenant";
      if (e?.whoPays === "INCLUDED") return "included";
      return e?.whoPays === "CHARGED_BACK" && e.method === "SUBMETER" ? "submeter" : null;
    },
  },
  // Nevada: "none" when nothing is charged back; which exception applies is
  // still asked.
  utilityRentException: {
    from: "the property's Utilities",
    get: ({ property }) => {
      const u = property?.facts?.utilities || {};
      const kinds = Object.keys(UTILITY_LABELS);
      if (kinds.some((k) => !u[k]?.whoPays)) return null;
      return kinds.some((k) => u[k].whoPays === "CHARGED_BACK") ? null : "none";
    },
  },
  // From the tenant's page (Taylor, 2026-11-28): the primary tenant's.
  tenantEmergencyContactAddress: {
    from: "the tenant's page",
    get: ({ tenants }) => (primaryTenant(tenants)?.emergencyContactName && primaryTenant(tenants).emergencyContactAddress) || null,
  },
  tenantEmergencyContactRelationship: {
    from: "the tenant's page",
    get: ({ tenants }) => (primaryTenant(tenants)?.emergencyContactName && primaryTenant(tenants).emergencyContactRelation) || null,
  },
  tenantMailingAddress: { from: "the tenant's page", get: ({ tenants }) => primaryTenant(tenants)?.mailingAddress || null },
  deathContactInfo: { from: "the tenant's page", get: ({ tenants }) => deathContact(primaryTenant(tenants)) },
  // Indiana's representative needs a name, address and phone.
  tenantRepresentative: { from: "the tenant's page", get: ({ tenants }) => deathContact(primaryTenant(tenants), true) },
  animalCaretaker: {
    from: "the tenant's page",
    get: ({ tenants }) => tenants.filter((t) => t.role !== "GUARANTOR").map((t) => t.petCaretaker).find(Boolean) || null,
  },
  // From Your account, only where the clause says the licensee is you.
  licenseeLicenseNumber: {
    from: "Your account",
    get: ({ account, lease }) => (account?.landlordLicensed === true && lease.facts?.licenseeRole === "owner" ? account.landlordLicenseNumber || null : null),
  },
  scLicenseType: {
    from: "Your account",
    get: ({ account, lease }) =>
      account?.landlordLicensed === true && lease.facts?.licenseeParty === "landlord" && ["broker", "associate", "property_manager"].includes(account.landlordLicenseType) ? account.landlordLicenseType : null,
  },
  // Illinois names the licensee without saying who; filled only when you are
  // licensed and no manager is.
  licenseeLicenseType: {
    from: "Your account",
    get: ({ account, property }) =>
      account?.landlordLicensed === true && property?.facts?.managerLicensed !== true && ["broker", "managing_broker", "leasing_agent"].includes(account.landlordLicenseType) ? account.landlordLicenseType : null,
  },
  // The licensee is you (a license is a person's): your name on Your account,
  // where the clause's own answers say the licensee is you.
  licenseeName: {
    from: "Your account",
    get: ({ account, accountName, lease, property }) => {
      if (account?.landlordLicensed !== true || !accountName) return null;
      const st = property?.state;
      if (st === "OK") return lease.facts?.licenseeRole === "owner" ? accountName : null;
      if (st === "IL") return property?.facts?.managerLicensed !== true ? accountName : null;
      return st === "IN" ? accountName : null;
    },
  },
  generalExciseTaxNumber: { from: "the owner's page", get: ({ entity }) => entity?.facts?.generalExciseTaxNumber || null },
  // Wyoming's guest clause prints "designated guest parking" or "on the
  // street"; a mix of the two is still asked.
  guestParkingLocation: {
    from: "the property's Parking",
    get: ({ property }) => {
      const f = property?.facts || {};
      const types = f.guestParking === true ? f.guestParkingTypes || [] : [];
      if (types.length === 0) return null;
      if (types.every((t) => t === "STREET")) return "street";
      return types.includes("STREET") ? null : "designated";
    },
  },
});
// Answers worked out from the others, stored and typed alike.
const COMPUTE = {
  goodCauseCovered: {
    from: "your answers under the clause",
    get: (a) => {
      const where = a.goodCauseExemptNotAdopted;
      if (where === "not_adopted") return "no";
      if (where !== "nyc" && where !== "adopted") return null;
      const values = GOOD_CAUSE_EXEMPTIONS.map((id) => a[id]);
      if (values.includes("yes")) return "no";
      return values.every((v) => v === "no") ? "yes" : null;
    },
  },
};
function derivedAnswers(sources) {
  const out = {};
  for (const [id, d] of Object.entries(DERIVE)) {
    // A rule may return { value, note }: the note replaces "from ..." on screen.
    const got = d.get(sources);
    const value = got && typeof got === "object" && "value" in got ? got.value : got;
    if (value !== null && value !== undefined && value !== "") out[id] = { value, from: d.from, ...(got?.note ? { note: got.note } : {}) };
  }
  const answers = { ...(sources.property?.facts || {}), ...(sources.lease.facts || {}), ...Object.fromEntries(Object.entries(out).map(([id, d]) => [id, d.value])) };
  for (const [id, d] of Object.entries(COMPUTE)) {
    const value = d.get(answers);
    if (value !== null && value !== undefined) out[id] = { value, from: d.from };
  }
  return out;
}
function pickedValues(propertyFacts, leaseFacts) {
  const out = {};
  for (const [fields, facts] of [[PROPERTY_FIELDS, propertyFacts], [LEASE_FIELDS, leaseFacts]]) {
    for (const q of fields) if (q.choice) for (const v of q.vars) out[v] = facts[q.id] ?? null;
  }
  return out;
}

const STATE_NAMES = {
  AL: "Alabama", AK: "Alaska", AZ: "Arizona", AR: "Arkansas", CA: "California", CO: "Colorado", CT: "Connecticut",
  DE: "Delaware", FL: "Florida", GA: "Georgia", HI: "Hawaii", ID: "Idaho", IL: "Illinois", IN: "Indiana", IA: "Iowa",
  KS: "Kansas", KY: "Kentucky", LA: "Louisiana", ME: "Maine", MD: "Maryland", MA: "Massachusetts", MI: "Michigan",
  MN: "Minnesota", MS: "Mississippi", MO: "Missouri", MT: "Montana", NE: "Nebraska", NV: "Nevada", NH: "New Hampshire",
  NJ: "New Jersey", NM: "New Mexico", NY: "New York", NC: "North Carolina", ND: "North Dakota", OH: "Ohio", OK: "Oklahoma",
  OR: "Oregon", PA: "Pennsylvania", RI: "Rhode Island", SC: "South Carolina", SD: "South Dakota", TN: "Tennessee",
  TX: "Texas", UT: "Utah", VT: "Vermont", VA: "Virginia", WA: "Washington", WV: "West Virginia", WI: "Wisconsin",
  WY: "Wyoming", DC: "District of Columbia", PR: "Puerto Rico", GU: "Guam", VI: "Virgin Islands",
  AS: "American Samoa", MP: "Northern Mariana Islands",
};

// Whether a typed address is in this state: it ends with the state's code or
// name, then an optional ZIP and country ("..., Reno, NV 89501"), so a street
// named for a state ("California St") doesn't count.
function addressInState(address, state) {
  if (!address || !STATE_NAMES[state]) return false;
  return new RegExp(`\\b(${state}|${STATE_NAMES[state]})\\.?,?\\s*(\\d{5}(-\\d{4})?)?\\s*(,?\\s*(USA|United States))?\\s*$`).test(address.trim());
}

// A business owner's registered agent accepts lawsuits ("service of process")
// for it, so it can fill the clauses that name the owner's agent for service
// (California Civ. Code § 1962, NRS 118A.260), but only when the agent's
// address is in the property's state: both laws want a person in the state, at
// an address where papers can be handed over. Not Virginia's agent, whose
// clause applies only to individual owners. The property's own agent field
// comes first.
function registeredAgentFor(entity, property) {
  if (!entity || entity.entityType === "PERSONAL") return null;
  if (!entity.registeredAgent || !addressInState(entity.registeredAgentAddress, property?.state)) return null;
  return { name: entity.registeredAgent, address: entity.registeredAgentAddress };
}

function carriedOver(prior) {
  const held = (prior?.deposits || []).filter((d) => d.status === "HELD" && d.type !== "LAST_MONTH").reduce((n, d) => n + Number(d.amountHeld || 0), 0);
  return held > 0 ? money(held) : null;
}

// Flat dict of {{variable}} values resolved from data the lease already has
// linked (Property/Entity/Tenant/Occupant/Appliance/Deposit), not new
// structured fields invented just to back a variable. Anything not already
// modeled (smoking policy, acceptable payment methods, etc.) simply has no
// variable and stays as plain clause text a landlord edits by hand.
function buildVariableContext({ lease, property, entity, tenants, occupants = [], appliances = [], petDepositAmount = null, account = {}, accountName = null }) {
  // Guarantors sign the lease but aren't tenants.
  const renters = tenants.filter((t) => t.role !== "GUARANTOR");
  const guarantors = tenants.filter((t) => t.role === "GUARANTOR");
  const fullName = (t) => `${t.firstName} ${t.lastName}`;
  const primary = renters.find((t) => t.role === "PRIMARY") || renters[0];
  const derived = derivedAnswers({ lease, property, entity, tenants, occupants, deposits: lease.deposits || [], account, accountName });
  const answered = Object.fromEntries(Object.entries(derived).map(([id, d]) => [id, d.value]));
  const pf = { ...(property?.facts || {}), ...answered };
  const managerName = pf.managerName || pf.managerCompany || null;
  const lf = { ...(lease.facts || {}), ...answered };
  const noticeAddress = lf.noticeAddress || entity?.mailingAddress || null;
  const agent = pf.serviceAgentName ? null : registeredAgentFor(entity, property);
  const fields = clauseFieldValues(pf, lf);
  return {
    ...fields,
    ...(agent
      ? {
          owner_agent_name: agent.name,
          owner_agent_address: fields.owner_agent_address || agent.address,
          owner_agent_street_address: fields.owner_agent_street_address || agent.address,
        }
      : {}),
    [PICKED]: pickedValues(pf, lf),
    [ANSWERS]: { answers: { ...pf, ...lf }, state: property?.state ?? null },
    [DERIVED]: derived,
    ...utilityLists(pf),
    ...minnesotaAllowance(lease, property, pf, lf),
    // Cal OES's MyHazards tool, named in Cal. Gov. Code § 8589.45.
    myhazards_url: "https://myhazards.caloes.ca.gov",
    renters_liability_limit: money(lease.tenantInsuranceMinimumCoverage),
    monthly_rent: money(property?.state === "NV" ? nevadaRentLease({ lease, property }).monthlyRent : lease.monthlyRent),
    security_deposit: money(lease.securityDepositAmount),
    pet_deposit: money(petDepositAmount),
    late_fee_amount: money(lease.lateFeeAmount),
    late_fee_grace_days: lease.lateFeeGraceDays ?? null,
    pet_rent_amount: money(lease.petRentAmount),
    renewal_rent_increase_cap: lease.renewalRentIncreaseCap ?? null,
    tenant_insurance_minimum: money(lease.tenantInsuranceMinimumCoverage),
    start_date: formatDate(lease.startDate),
    end_date: formatDate(lease.endDate),
    // A renewal's earlier lease (2026-12-04): its end date and the deposits it
    // holds, which carry over. Blank once none are recorded.
    previous_lease_end_date: formatDate(lease.renews?.endDate),
    deposit_carried_over: carriedOver(lease.renews),
    last_month_rent_payment: lastMonthPayment(lease),
    partial_first_month_terms: partialFirstMonthTerms(lease),
    tenant_names: renters.length > 0 ? renters.map(fullName).join(", ") : null,
    // A space for each tenant's initials, one per line (North Dakota's
    // extended notice, N.D.C.C. § 47-16-15(4); 2026-12-07).
    tenant_initials: renters.length > 0 ? renters.map((t) => `${fullName(t)}: ______`).join("\n") : null,
    // Filled only when every tenant has one, so no tenant is silently left out.
    tenant_email: joinOrNull(renters.map((t) => t.email)),
    tenant_emergency_contact_name: primary?.emergencyContactName || null,
    tenant_emergency_contact_phone: primary?.emergencyContactName ? primary.emergencyContactPhone || null : null,
    guarantor_name: guarantors.length > 0 ? guarantors.map(fullName).join(" and ") : null,
    occupant_names: formatOccupantNames(occupants),
    appliance_list: formatApplianceList(appliances),
    property_address: formatAddress(property),
    // Address parts, for forms that ask them one by one (New York's Good Cause
    // notice, 2026-11-27). A unit-less property reads "None".
    property_street: property?.address1 || null,
    property_unit: property ? property.address2 || "None" : null,
    property_city: property?.city || null,
    property_zip: property?.zip || null,
    year_built: property?.yearBuilt ? String(property.yearBuilt) : null,
    landlord_name: entity?.legalName ?? null,
    // Where the tenant sends notices: the lease's own address, else the owning
    // entity's mailing address (Taylor, 2026-11-22).
    landlord_notice_address: noticeAddress,
    // The lease page's Rent payment section; a blank field falls back to the
    // entity and the notice address, as the section shows.
    rent_payee_name: lf.rentPayeeName || entity?.legalName || null,
    rent_payee_address: lf.rentPaymentAddress || noticeAddress,
    payment_address: lf.rentPaymentAddress || noticeAddress,
    rent_payee_phone: lf.rentPayeePhone || entity?.contactPhone || null,
    rent_payment_forms: lf.rentPaymentForms || null,
    rent_payment_days_hours: lf.rentPaymentDaysHours || null,
    // The tenants' emergency number: its own field, else the manager's phone,
    // else the entity's (the landlord must give one either way).
    emergency_phone: pf.emergencyPhone || (managerName ? pf.managerPhone : null) || entity?.contactPhone || null,
    // The clauses state the month's total for the lease's spaces.
    parking_fee_amount:
      lf.parkingCharged === true && lf.parkingFeePerSpace != null && Number(lf.parkingAssigned) > 0
        ? money(Number(lf.parkingFeePerSpace) * Number(lf.parkingAssigned))
        : null,
    parking_space_number: lf.parkingSpaceNumbers || null,
    landlord_notice_name: entity?.legalName ?? null,
    landlord_email: entity?.contactEmail || null,
    // The owner is the entity that holds the property.
    owner_name: entity?.legalName ?? null,
    owner_address: entity?.mailingAddress || null,
    county: countyName(pf),
    // The property manager, from the property page's Property manager section.
    manager_name: managerName,
    manager_phone: pf.managerPhone || null,
    manager_address: pf.managerAddress || null,
    manager_street_address: pf.managerAddress || null,
    management_company_name: pf.managerCompany || null,
    management_company_street_address: pf.managerCompany ? pf.managerAddress || null : null,
    // Wyoming's clause asks for the agent's Wyoming street address; filled only
    // when the stored address is in Wyoming.
    ...(pf.managerAddress && /\b(WY|Wyoming)\b/.test(pf.managerAddress)
      ? { wy_manager_name: managerName, wy_manager_address: pf.managerAddress, wy_manager_phone: pf.managerPhone || null }
      : {}),
    state: property?.state ?? null,
  };
}

const isBlank = (value) => value === null || value === undefined || value === "";

// What a blank prints as, to be filled in by hand (Taylor, 2026-11-23: a blank
// warns in the Lease Builder and never holds the PDF).
const BLANK_LINE = "____________";

// {{#name:value}}passage{{/name}} prints only when the choice `name` was answered
// `value`. Before it's answered, its passages are left out and one blank stands
// for the choice.
const PASSAGE = /\{\{#([a-z_]+):([^}]*)\}\}((?:(?!\{\{#\1:|\{\{\/\1\}\})[\s\S])*)\{\{\/\1\}\}/;
function choosePassages(bodyText, context) {
  const asked = new Set();
  let text = bodyText;
  for (let m; (m = text.match(PASSAGE)); ) {
    const [whole, name, value, inner] = m;
    const picked = context[PICKED]?.[name];
    let out = picked === value ? inner : "";
    if (isBlank(picked) && !asked.has(name) && !isHiddenBlank(name, context)) {
      asked.add(name);
      if (!bodyText.includes(`{{${name}}}`)) out = `{{${name}}}`;
    }
    text = text.replace(whole, () => out);
  }
  return text;
}

// The text with its passages decided and picked options' wording in place.
function expandChoices(bodyText, context) {
  return choosePassages(bodyText, context).replace(VARIABLE_PATTERN, (match, key) =>
    context[PICKED]?.[key] != null && !isBlank(context[key]) ? context[key] : match,
  );
}

// A line that is only "• {{list}}" prints a bullet for each item of the list
// (items are separated by "; " or new lines; 2026-12-07, Taylor: fee lists as
// bullets). Unfilled, it prints one bullet and the blank.
const LIST_LINE = /^• \{\{\s*([a-z_]+)\s*\}\}$/gm;
function expandLists(text, context) {
  return text.replace(LIST_LINE, (line, key) => {
    if (isBlank(context[key])) return line;
    const items = String(context[key])
      .split(/\s*(?:\n|; )\s*/)
      .map((x) => x.replace(/^[•*-]\s*/, "").trim())
      .filter(Boolean);
    return items.map((x) => `• ${x.charAt(0).toUpperCase()}${x.slice(1)}`).join("\n");
  });
}

// A blank variable prints as a line. On screen (`named`) the line also says what
// it's for, so a landlord notices an unset value or a typo'd variable.
function substituteVariables(bodyText, context, { named = false } = {}) {
  return expandLists(expandChoices(bodyText, context), context).replace(VARIABLE_PATTERN, (match, key) => {
    if (!isBlank(context[key])) return String(context[key]);
    if (isHiddenBlank(key, context)) return "";
    return named ? `${BLANK_LINE} [${blankLabel(key)}]` : BLANK_LINE;
  });
}

// Where the variables that aren't clause fields come from, for the blank list.
const SOURCE = {
  previous_lease_end_date: ["Earlier lease's end date", "the lease this one renews"],
  last_month_rent_payment: ["Last month's rent and when it's due", "this lease's First and last month"],
  partial_first_month_terms: ["Rent for the partial first month", "this lease's First and last month"],
  deposit_carried_over: ["Deposit carried over", "the Deposits held on the lease this one renews"],
  monthly_rent: ["Monthly rent", "this lease"],
  security_deposit: ["Security deposit", "this lease"],
  pet_deposit: ["Pet deposit", "this lease's Deposits"],
  late_fee_amount: ["Late fee", "this lease"],
  late_fee_grace_days: ["Late fee grace days", "this lease"],
  pet_rent_amount: ["Pet rent", "this lease"],
  renewal_rent_increase_cap: ["Renewal rent increase cap", "this lease"],
  tenant_insurance_minimum: ["Renter's insurance minimum", "this lease"],
  renters_liability_limit: ["Renter's insurance minimum", "this lease"],
  start_date: ["Start date", "this lease"],
  end_date: ["End date", "this lease"],
  tenant_names: ["Tenant names", "this lease's Tenants"],
  tenant_initials: ["Tenant initials", "this lease's Tenants"],
  tenant_email: ["Tenant email (every tenant)", "the tenant's page"],
  tenant_emergency_contact_name: ["Tenant's emergency contact", "the tenant's page"],
  tenant_emergency_contact_phone: ["Tenant's emergency contact phone", "the tenant's page"],
  guarantor_name: ["Guarantor", "this lease's Tenants"],
  appliance_list: ["Appliances", "Property Specs"],
  property_address: ["Property address", "the property page"],
  landlord_name: ["Landlord name", "the owner's page"],
  landlord_notice_name: ["Landlord name", "the owner's page"],
  landlord_notice_address: ["Notice address", "this lease's Notices"],
  landlord_email: ["Landlord email", "the owner's page"],
  owner_name: ["Owner name", "the owner's page"],
  owner_address: ["Owner address", "the owner's page"],
  rent_payee_name: ["Rent payee", "this lease's Rent payment"],
  rent_payee_address: ["Rent payment address", "this lease's Rent payment"],
  payment_address: ["Rent payment address", "this lease's Rent payment"],
  rent_payee_phone: ["Phone for rent", "this lease's Rent payment"],
  rent_payment_forms: ["Forms of payment", "this lease's Rent payment"],
  rent_payment_days_hours: ["In-person payment days and hours", "this lease's Rent payment"],
  emergency_phone: ["Emergency phone", "the property's Property manager section"],
  parking_fee_amount: ["Parking fee", "this lease"],
  parking_space_number: ["Parking spaces", "this lease"],
  county: ["County", "the property page"],
  manager_name: ["Property manager", "the property's Property manager section"],
  manager_phone: ["Property manager's phone", "the property's Property manager section"],
  manager_address: ["Property manager's address", "the property's Property manager section"],
  manager_street_address: ["Property manager's address", "the property's Property manager section"],
  management_company_name: ["Management company", "the property's Property manager section"],
  management_company_street_address: ["Management company's address", "the property's Property manager section"],
  wy_manager_name: ["Wyoming property manager", "the property's Property manager section"],
  wy_manager_address: ["Wyoming property manager's address", "the property's Property manager section"],
  wy_manager_phone: ["Wyoming property manager's phone", "the property's Property manager section"],
  tenant_utilities: ["Utilities the tenant pays", "the property's Utilities section"],
  included_utilities: ["Utilities included in rent", "the property's Utilities section"],
  separately_charged_utilities: ["Utilities charged back", "the property's Utilities section"],
  utility_billing_method: ["Utility billing method", "the property's Utilities section"],
  state: ["State", "the property page"],
  property_street: ["Street address", "the property page"],
  property_unit: ["Unit number", "the property page"],
  property_city: ["City", "the property page"],
  property_zip: ["ZIP code", "the property page"],
  year_built: ["Year built", "the property page"],
};

const FIELD_BY_VARIABLE = {};
for (const [target, fields] of [["property", PROPERTY_FIELDS], ["lease", LEASE_FIELDS]]) {
  for (const q of fields) for (const v of q.vars) FIELD_BY_VARIABLE[v] = { target, q };
}

// Lease columns a blank can be answered into from the blanks box (Taylor,
// 2026-11-23; rent, deposit and dates added 2026-11-27). Each answer is saved
// on the lease itself, so the lease page shows it too.
for (const [v, id, type] of [
  ["late_fee_amount", "lateFeeAmount", "money"],
  ["late_fee_grace_days", "lateFeeGraceDays", "number"],
  ["monthly_rent", "monthlyRent", "money"],
  ["security_deposit", "securityDepositAmount", "money"],
  ["start_date", "startDate", "date"],
  ["end_date", "endDate", "date"],
]) {
  FIELD_BY_VARIABLE[v] = { target: "leaseField", q: { id, type, label: SOURCE[v][0], short: SOURCE[v][0] } };
}
// Property questions a blank can be answered into (Taylor, 2026-11-27: the
// county asked under the arbitration clause couldn't be answered there). The
// answer is saved to the property, so the property page shows it too.
for (const [v, id] of [["county", "county"]]) {
  FIELD_BY_VARIABLE[v] = { target: "property", q: { id, type: "text", label: SOURCE[v][0], short: SOURCE[v][0] } };
}

function blankLabel(variable) {
  return FIELD_BY_VARIABLE[variable]?.q.short || SOURCE[variable]?.[0] || variable.replace(/_/g, " ");
}

const variablesIn = (bodyText) => [...new Set([...bodyText.matchAll(VARIABLE_PATTERN)].map((m) => m[1]))];

// The blanks in a lease's clauses, one entry per answer, each with the clauses
// it's in. A clause field comes with its question; any other blank says where
// its answer is kept.
// Whether a variable's question is hidden by its showIf on this lease: its
// blank is then neither listed, held nor printed as a line (2026-11-27).
function isHiddenBlank(v, context) {
  const field = FIELD_BY_VARIABLE[v];
  const seen = context[ANSWERS];
  return Boolean(field?.q.showIf && seen && !isVisible({ showIf: field.q.showIf }, [seen.state], seen.answers));
}

// A question worked out from stored data in some states only
// (`derivedOnlyIn`): there it's shown with where it comes from, never asked.
function forState(q, state) {
  if (!q?.derivedOnlyIn?.includes(state)) return q;
  return { ...q, derivedOnly: true, derivedNote: q.derivedNoteByState?.[state] ?? q.derivedNote };
}

function clauseBlanks(clauses, context) {
  const state = context[ANSWERS]?.state ?? null;
  const byKey = new Map();
  for (const clause of clauses) {
    for (const v of variablesIn(expandChoices(clause.bodyText, context))) {
      if (!isBlank(context[v])) continue;
      const field = FIELD_BY_VARIABLE[v];
      if (isHiddenBlank(v, context)) continue;
      const key = field ? `${field.target}.${field.q.id}` : blankLabel(v);
      if (!byKey.has(key)) {
        byKey.set(key, {
          key,
          label: blankLabel(v),
          ...(field ? { target: field.target, question: forState(field.q, state) } : { where: SOURCE[v]?.[1] || null }),
          clauses: [],
        });
      }
      const entry = byKey.get(key);
      if (!entry.clauses.includes(clause.title)) entry.clauses.push(clause.title);
      if (field?.q.choice || isRequiredClause(clause)) entry.holds = true;
    }
  }
  return [...byKey.values()];
}

// The terms asked under this clause, filled or not, each follow-up after its
// choice; the page shows a follow-up once it applies. Its own questions (place
// "lease.clause") and the lease page's questions it uses: one answer, shown and
// changed in either place (Taylor, 2026-12-07: "they are linked, it's the same
// info"). `extra`: question ids asked under it though no variable names them
// (the Renewal card's "Does the lease renew automatically?").
function clauseTerms(bodyText, state = null, extra = []) {
  const VAR = /\{\{\s*#?([a-z_]+)/g;
  const named = new Set([...bodyText.matchAll(VAR)].map((m) => m[1]));
  // A variable a choice's wording prints ("for a further term of {{renewal_term}}") counts too.
  for (let grew = true; grew; ) {
    grew = false;
    for (const q of LEASE_FIELDS.filter((x) => x.choice && x.vars.some((v) => named.has(v))))
      for (const o of q.options || []) for (const [, v] of String(o.print || "").matchAll(VAR)) if (!named.has(v)) named.add(v), (grew = true);
  }
  const onLease = (q) => q.place.startsWith("lease.");
  const direct = [
    ...LEASE_FIELDS.filter((q) => extra.includes(q.id)),
    ...LEASE_FIELDS.filter((q) => onLease(q) && !extra.includes(q.id) && q.vars.some((v) => named.has(v))),
  ];
  const ids = new Set(direct.map((q) => q.id));
  const order = [...direct.filter((q) => extra.includes(q.id)), ...[...named].flatMap((v) => direct.filter((q) => q.vars.includes(v)))];
  const terms = [];
  const add = (q) => {
    if (terms.includes(q)) return;
    terms.push(q);
    // A follow-up of an asked question, when this clause uses it.
    for (const f of LEASE_FIELDS) if (f.showIf && [].concat(f.showIf.id).includes(q.id) && onLease(f) && !ids.has(f.id) && f.vars.some((v) => named.has(v))) add(f);
  };
  order.forEach(add);
  return terms.map((q) => forState(q, state));
}

// What the PDF waits for: a choice still to be picked (Taylor, 2026-11-24) and
// any blank in a Required clause (Taylor, 2026-11-27). Other blanks only warn.
function blanksHoldingPdf(clauses, context) {
  return clauseBlanks(clauses, context).filter((b) => b.holds);
}

// The questions this lease's stored data answers, for the builder to show as
// answered (with where the answer came from) instead of asking.
function derivedFacts(context) {
  return context[DERIVED] || {};
}

module.exports = { derivedFacts, DERIVE, buildVariableContext, substituteVariables, clauseBlanks, clauseTerms, blanksHoldingPdf, isRequiredClause, SOURCE, FIELD_BY_VARIABLE, BLANK_LINE, feeList, storedMonthlyFees, nevadaMonthlyItems, UTILITY_LABELS, STATE_NAMES };
