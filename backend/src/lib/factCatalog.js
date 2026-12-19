// The questions the app asks so it can tell which situational clauses a lease
// needs (docs/applicability-questions.md, agreed with Taylor 2026-11-22). One
// catalog drives the forms on the property, lease and account pages and the
// lease builder's fill-in-the-gaps panel; the answers are stored as JSON
// (`Property.facts`, `Lease.facts`, `User.facts`) keyed by question id, and the
// applicability rules read them.
//
// Question types:
//   yesno     Yes / No, starts blank. For facts that can make a Required or
//             Legal duty clause apply: blank means "not answered", which a rule
//             treats as applying.
//   checkbox  true / false with a default. Only for facts that affect
//             Recommended or Optional clauses.
//   pickOne   one of `options`, starts blank.
//   pickAny   any of `options`; an option with `exclusive: true` (None) is an
//             answer on its own. An empty list means not answered.
//   number    a whole number >= 0, starts blank.
//   money     a dollar amount >= 0, starts blank.
//   date      a day, "YYYY-MM-DD", starts blank.
//   text      free text.
//   utilities who pays each utility, and how a charge-back works.
//   appliances which appliances the rental provides, and on what terms.
//   address   street, unit, city, state, ZIP (Taylor, 2026-12-09). The answer
//             is stored as its one line (what clauses print), with the parts
//             beside it under "<id>Parts".
//
// `states`: the question shows only for those states (null = everyone). When a
// rule reads a question, its states must be covered here.
// `showIf`: { id, in: [...] } shows the question only when another answer in the
// same set is one of those values (for pickAny, includes one of them); `id` may be
// a list, and any one of those answers counts (2026-11-27: the shared-meter areas).
// `showIf`: { id: [ids], isSet: true } shows it once any of those has an answer.
// `showIf`: { id: "utilities", whoPays: [...] } shows it when any utility is paid
// that way.
// `builderOnly`: asked by the lease builder when a lease needs it, not on the
// account page (the per-rule unit-count questions, agreed 2026-11-22).
// `counts`: false keeps a question out of the "unanswered" count (contact
// details, optional amounts).

const { PROPERTY_FIELDS, LEASE_FIELDS } = require("./clauseFields");
const { RENT_TABLE_STATES } = require("./rentSchedule");
const { LAST_MONTH_STATES } = require("./lastMonthRent");

const NONE = { value: "NONE", label: "None", exclusive: true };
const MULTI_UNIT = ["APARTMENT", "CONDO", "COOP", "TOWNHOUSE"];
const KNOW = "To your best knowledge, ";

const PROPERTY = [
  // The building
  {
    id: "propertyType",
    section: "The building",
    type: "pickOne",
    label: "What kind of property is this?",
    options: [
      { value: "SINGLE_FAMILY", label: "Single-family house" },
      { value: "APARTMENT", label: "Apartment (including a unit in a duplex, triplex or fourplex)" },
      { value: "CONDO", label: "Condo unit" },
      { value: "COOP", label: "Co-op unit" },
      { value: "TOWNHOUSE", label: "Townhouse" },
      { value: "ADU", label: "Accessory dwelling unit (ADU)" },
      { value: "MANUFACTURED_HOME", label: "Manufactured home" },
      { value: "ROOM_IN_OWNER_HOME", label: "Room in the owner's home" },
    ],
  },
  {
    id: "unitsInBuilding",
    section: "The building",
    type: "number",
    label: "How many units are in this building?",
    help: "Count every unit, no matter who owns it.",
    showIf: { id: "propertyType", in: MULTI_UNIT },
  },
  {
    id: "ownerLivesInBuilding",
    section: "The building",
    type: "yesno",
    label: "Does the owner live in the building?",
    showIf: { id: "propertyType", in: MULTI_UNIT },
  },
  // Colorado's for-cause eviction law exempts an owner-occupied or owner-adjacent
  // small property (C.R.S. § 38-12-1302(1)(b)); the app works the exemption out
  // from these facts (2026-11-27).
  {
    id: "coOwnerResides",
    section: "The building",
    type: "pickOne",
    label: "Does the owner live at this property, or in the property directly next to it, as their primary residence?",
    help: "Count the owner, or a master tenant who lives here; a family member doesn't count. A primary residence is the address on the person's Colorado driver's license, ID card or voter registration, or the one used for taxes or public-school registration (C.R.S. § 38-12-1301(7)).",
    states: ["CO"],
    options: [
      { value: "here", label: "Yes, here" },
      { value: "next_door", label: "Yes, directly next door" },
      { value: "no", label: "No" },
    ],
  },
  {
    id: "coAdjacentSmall",
    section: "The building",
    type: "yesno",
    label: "Is the owner's home next door a single-family home (with or without an accessory unit), a duplex or a triplex?",
    states: ["CO"],
    showIf: { id: "coOwnerResides", in: ["next_door"] },
  },
  { id: "unitFloor", section: "The building", type: "number", label: "Which floor is this unit on?", help: "The ground floor is 1.", states: ["IL", "MD"] },
  { id: "highRise", section: "The building", type: "yesno", label: "Is the building four or more stories, or taller than 45 feet?", states: ["MD"] },
  { id: "completeSprinklers", section: "The building", type: "yesno", label: "Does the building have a complete sprinkler system?", states: ["MD", "CT"] },
  { id: "county", section: "The building", type: "text", label: "County" },
  // City rules apply only inside the city's limits, and an address's city is
  // the mail's, not always the city's (docs/local-law.md: the landlord confirms
  // it). Read by "Give with this notice" (lib/noticeDocuments.js; Taylor,
  // 2026-12-18). Not counted: most places add nothing yet.
  {
    id: "insideCityLimits",
    section: "The building",
    type: "yesno",
    label: "Is the property inside the city or town limits of the city in its address?",
    help: "Some addresses use a city's name for mail but sit outside its limits; your county assessor's record shows which. City rules apply only inside them.",
    states: ["CO"],
    counts: false,
  },
  {
    id: "island",
    section: "The building",
    type: "pickOne",
    label: "Island",
    options: ["Hawaiʻi", "Maui", "Oʻahu", "Kauaʻi", "Molokaʻi", "Lānaʻi", "Niʻihau"].map((v) => ({ value: v, label: v })),
    states: ["HI"],
  },

  // Association
  {
    id: "associationType",
    section: "Association",
    type: "pickOne",
    label: "Is the property part of an association?",
    options: [
      { value: "NONE", label: "None" },
      { value: "HOA", label: "HOA" },
      { value: "CONDO", label: "Condo association" },
      { value: "COOP", label: "Co-op" },
      { value: "METRO_DISTRICT", label: "Metro district" },
    ],
  },
  {
    id: "associationApprovesLeases",
    section: "Association",
    type: "yesno",
    label: "Must the association approve leases or tenants?",
    showIf: { id: "associationType", in: ["HOA", "CONDO", "COOP", "METRO_DISTRICT"] },
  },
  {
    id: "condoConversion",
    section: "Association",
    type: "yesno",
    label: "Is this unit being converted, or has it been converted, to a condo or co-op, or have tenants been given a conversion notice?",
    states: ["NJ", "MD", "FL", "CO"],
  },

  // Water, sewer and site
  {
    id: "waterSource",
    section: "Water, sewer and site",
    type: "pickOne",
    label: "Where does the water come from?",
    options: [
      { value: "PUBLIC", label: "Public water" },
      { value: "WELL", label: "Private well" },
    ],
  },
  {
    id: "sewerType",
    section: "Water, sewer and site",
    type: "pickOne",
    label: "Sewer type",
    options: [
      { value: "PUBLIC", label: "Public sewer" },
      { value: "SEPTIC", label: "Septic system" },
    ],
  },
  {
    id: "waterFeatures",
    section: "Water, sewer and site",
    type: "pickAny",
    label: "Water features",
    options: [NONE, { value: "POOL", label: "Pool" }, { value: "SPA", label: "Hot tub or spa" }, { value: "OTHER", label: "Other (pond, fountain)" }],
  },
  {
    id: "parkingTypes",
    section: "Water, sewer and site",
    type: "pickAny",
    label: "Parking",
    options: [
      NONE,
      { value: "GARAGE", label: "Garage" },
      { value: "DRIVEWAY", label: "Driveway" },
      { value: "ASSIGNED", label: "Assigned space" },
      { value: "LOT", label: "Lot" },
      { value: "STREET", label: "Street only" },
    ],
  },
  { id: "parkingSpaces", section: "Water, sewer and site", type: "number", label: "How many parking spaces does the property have?", counts: false },
  // Guest parking (Taylor, 2026-11-28).
  { id: "guestParking", section: "Water, sewer and site", type: "yesno", label: "Is there parking for guests?", counts: false },
  {
    id: "guestParkingTypes",
    section: "Water, sewer and site",
    type: "pickAny",
    label: "Where guests may park",
    counts: false,
    showIf: { id: "guestParking", in: [true] },
    options: [
      { value: "STREET", label: "On the street" },
      { value: "DRIVEWAY", label: "In the driveway" },
      { value: "ASSIGNED", label: "Assigned guest spaces" },
      { value: "LOT", label: "Guest spaces in a lot" },
    ],
  },
  {
    id: "guestParkingWhere",
    section: "Water, sewer and site",
    type: "text",
    label: "Where the guest parking is",
    counts: false,
    showIf: { id: "guestParking", in: [true] },
    help: "For example: the two spaces marked Guest by the mailboxes.",
  },
  {
    id: "guestParkingLimits",
    section: "Water, sewer and site",
    type: "text",
    label: "Limits on guest parking",
    counts: false,
    showIf: { id: "guestParking", in: [true] },
    help: "Times of day and how long a guest may stay parked. For example: no parking from 2 to 6 a.m.; up to 72 hours in a row. Or \"none\".",
  },
  // Asked in every state since 2026-11-28 (Parking card: the towing company follows a Yes).
  { id: "enforcesParkingRules", section: "Water, sewer and site", type: "yesno", label: "Do you enforce parking or towing rules?" },
  // The Rules card (Taylor, 2026-11-28): one rule per box, in the landlord's
  // order; every lease for the property ties them in, numbered.
  { id: "hasWrittenRules", section: "Rules", type: "yesno", recheck: true, label: "Do you have written rules for this property?", help: "Everyday rules for the property, such as quiet hours or pool hours. The lease ties them in, and each new lease asks you to confirm they're still the same." },
  {
    id: "propertyRulesList",
    section: "Rules",
    type: "list",
    itemLabel: "Rule",
    recheck: true,
    label: "The rules",
    showIf: { id: "hasWrittenRules", in: [true] },
    help: "One rule per box, in the order you want them. Smoking, pets, guests and parking are covered by their own clauses and questions, so leave them out here and the two won't disagree.",
  },
  // The Smoking card (Taylor, 2026-11-28): the property's smoking policy,
  // asked once; it picks the smoking clause each lease gets (pickedClauses.js,
  // factRules.js for Oregon and Maine, where the law requires the statement).
  {
    id: "smokingAllowed",
    section: "Smoking",
    type: "pickOne",
    recheck: true,
    label: "What is the smoking policy for this property?",
    help: "Each lease gets the smoking clause that matches. Smoking covers tobacco, marijuana and vaping.",
    options: [
      { value: "SMOKE_FREE", label: "Smoke-free" },
      { value: "DESIGNATED", label: "Smoking only in designated areas" },
      { value: "ALLOWED", label: "Smoking allowed" },
    ],
  },
  {
    id: "smokingAreas",
    section: "Smoking",
    type: "text",
    recheck: true,
    label: "Where is smoking allowed?",
    showIf: { id: "smokingAllowed", in: ["DESIGNATED"] },
    help: "Name each area. The lease allows smoking only in these areas, and only where the law also allows it.",
    helpByState: { RI: "Name each area. The lease allows smoking only in these areas, and only where the law also allows it. Rhode Island law bans smoking in the lobbies, hallways and other common areas of a building with more than four units, so don't list those.", DE: "Name each area. The lease allows smoking only in these areas, and only where the law also allows it. Delaware law bans smoking in the lobbies, hallways and other common areas of apartment buildings, condominiums and other multi-unit buildings, so don't list those.", AK: "Name each area. The lease allows smoking only in these areas, and only where the law also allows it. Alaska law bans smoking in an enclosed common area of an apartment building or multiple-family dwelling, and within 20 feet of an entrance, open window or air intake vent of an enclosed area where smoking is banned, so don't list those.", HI: "Name each area. The lease allows smoking only in these areas, and only where the law also allows it. Hawaii law bans smoking in the common areas of a building with more than two units, and within 20 feet of the entrances, exits, opening windows and air intakes of an enclosed or partly enclosed area where smoking is banned (covered lanais, patios and walkways count), so don't list those.", MP: "Name each area. The lease allows smoking only in these areas, and only where the law also allows it. Northern Mariana Islands law bans smoking in the enclosed lobbies, hallways and other common areas of apartment buildings, condominiums and other multi-unit buildings, so don't list those.", PR: "Name each area. The lease allows smoking only in these areas, and only where the law also allows it. Puerto Rico law bans smoking in the elevators of residential buildings, and in the indoor common areas of a multi-unit building where someone works (a doorman, guard, cleaner or maintenance worker), so don't list those.", WA: "Name each area. The lease allows smoking only in these areas, and only where the law also allows it. Washington law bans smoking in places open to the public and places where staff work, and within 25 feet of their entrances, windows and air intakes, so don't list those.", VT: "Name each area. The lease allows smoking only in these areas, and only where the law also allows it. Vermont law bans smoking in the common areas of places open to the public and in enclosed workplaces, and towns may be stricter, so don't list those." },
  },
  // The Pets card (Taylor, 2026-11-29): like Smoking, asked once for the
  // property. No picks the No Pets clause; Yes picks the Pets clause, worded by
  // whether the lease's tenants have pets (Tenant.hasPets). 12 U.S.C. § 1701r-1:
  // federally assisted housing for the elderly or handicapped may not prohibit
  // common household pets.
  {
    id: "petsAllowed",
    section: "Pets",
    type: "yesno",
    recheck: true,
    label: "Are pets allowed at this property?",
    help: "Assistance animals aren't pets, and are allowed either way. Federally assisted housing for older people or people with disabilities can't ban common household pets.",
  },
  // Trash and recycling (Taylor, 2026-11-28): one place for both unless the
  // recycling is kept somewhere else.
  { id: "recyclingElsewhere", section: "Trash", type: "yesno", counts: false, label: "Are the recycling containers kept somewhere else?" },
  { id: "hasYard", section: "Water, sewer and site", type: "yesno", label: "Is there a yard or landscaping the tenant can use?" },
  { id: "ruralLand", section: "Water, sewer and site", type: "yesno", label: "Is it rural or farm land where hunting, fishing or grazing is possible?" },
  {
    id: "storage",
    section: "Water, sewer and site",
    type: "pickOne",
    label: "On-site storage",
    options: [
      { value: "NONE", label: "None" },
      { value: "INCLUDED", label: "Included with the rent" },
      { value: "RENTED_UNITS", label: "Storage units rented for a separate fee" },
    ],
  },
  {
    id: "storageUnitCount",
    section: "Water, sewer and site",
    type: "number",
    label: "How many storage units?",
    counts: false,
    showIf: { id: "storage", in: ["RENTED_UNITS"] },
  },

  // Heat, appliances and furnishings
  { id: "tenantControlsThermostat", section: "Heat, appliances and furnishings", type: "yesno", label: "Does the tenant control the thermostat?" },
  // A Yes/No that starts blank, like the rest (Taylor, 2026-11-28; was a checkbox).
  { id: "fireplace", section: "Heat, appliances and furnishings", type: "yesno", label: "Is there a fireplace or wood stove?" },
  // Filled from the appliances and systems on Property Specs since 2026-11-28
  // (specFacts.js); an answer given before then still fills what's open.
  { id: "appliancesProvided", section: "Heat, appliances and furnishings", type: "appliances", label: "Which appliances does the rental provide?", ownSection: true },
  // Whether a kind with no item means "not provided" (Taylor, 2026-11-28).
  { id: "appliancesListed", section: "Heat, appliances and furnishings", type: "yesno", recheck: true, label: "Is every appliance at the rental listed here?", help: "Then the lease can say which appliances the rental doesn't have." },
  { id: "systemsListed", section: "Heat, appliances and furnishings", type: "yesno", recheck: true, label: "Is every system at the rental listed here?", help: "Heating, cooling, water and alarms. Then the lease can say which the rental doesn't have." },
  {
    id: "hasCarpet",
    section: "Flooring",
    type: "yesno",
    label: "Does the rental have carpet?",
    help: "If Property Specs lists carpet flooring, this is answered Yes for you.",
  },
  { id: "furnished", section: "Heat, appliances and furnishings", type: "yesno", label: "Is the rental furnished?" },
  { id: "smartLock", section: "Heat, appliances and furnishings", type: "yesno", label: "Is there a smart lock or electronic entry (keypad, fob, app)?" },

  // What you know about the property
  {
    id: "environmentalRestriction",
    section: "What you know about the property",
    type: "yesno",
    label: `${KNOW}is there a recorded environmental restriction on the land?`,
    help: "An environmental covenant, activity and use limitation, easement, brownfield or voluntary cleanup notice, or a landfill or coal-ash notice in the land records. Your title insurance papers from the purchase list recorded restrictions.",
  },
  {
    id: "drugContamination",
    section: "Known conditions", recheck: true,
    type: "yesno",
    label: `${KNOW}was the property used to make or use meth or other illegal drugs, or has a health officer ordered a cleanup?`,
    states: ["CA", "IA", "KY", "MI", "MO", "NH", "OK", "UT", "WV", "VA", "MT", "SD"],
  },
  { id: "mold", section: "Known conditions", recheck: true, type: "yesno", label: `${KNOW}is there mold, or has the building been tested for mold?`, states: ["MT"] },
  { id: "codeViolations", section: "Known conditions", recheck: true, type: "yesno", label: `${KNOW}are there open housing or building code violations at the property?`, states: ["RI", "WI", "DE"] },
  { id: "leadHazardOrder", section: "Known conditions", recheck: true, type: "yesno", label: "Has a lead hazard order or lead mitigation notice been issued for the property?", states: ["NH", "IL"] },
  // Every state since 2026-11-23: a unit found lead-based paint free by a
  // certified inspector is exempt from the federal lead disclosure (40 C.F.R.
  // § 745.101(b)); Maryland and New Jersey rules read it too.
  { id: "certifiedLeadFree", section: "Known conditions", type: "yesno", label: "Has the unit been certified lead-free by an accredited inspector?" },
  { id: "leadServiceLineNotice", section: "Known conditions", recheck: true, type: "yesno", label: "Has your water system sent you a notice that the property has a lead service line?", states: ["NJ"] },
  // New Jersey's lead in drinking water disclosure attaches these (N.J.S.A. 58:12A-12.3c; Taylor, 2026-11-28).
  { id: "leadExceedanceNoticeNJ", section: "Known conditions", recheck: true, type: "yesno", label: "In the past 3 years, has your water system sent you a formal notice that a lead action level exceedance was detected in the property's water service area?", states: ["NJ"] },
  { id: "leadExceedanceCorrectedNJ", section: "Known conditions", recheck: true, type: "yesno", label: "Did you receive that notice more than 12 months ago, and has the water system since corrected the exceedance?", help: "If yes to both, you don't attach it.", states: ["NJ"], showIf: { id: "leadExceedanceNoticeNJ", in: [true] } },
  { id: "leadPenaltyCitationNJ", section: "Known conditions", recheck: true, type: "yesno", label: "In the past 12 months, were you cited for violating New Jersey's Lead In Drinking Water Disclosure law, with a penalty?", states: ["NJ"] },
  // The two flood basics, asked for every property on the Flood card (Taylor,
  // 2026-11-28: "good information to know all around"), except where that
  // state's own flood notice already asks the same thing (`allStatesExcept`).
  { id: "floodZone", section: "What you know about the property", type: "yesno", label: "Is the property in a FEMA special flood hazard area?", help: "FEMA's flood map: msc.fema.gov.", allStatesExcept: ["CA", "IL", "NJ", "NY", "TX", "VT"] },
  {
    id: "belowFloodElevationIN",
    section: "What you know about the property",
    type: "yesno",
    label: "Is the building's lowest floor, including a basement, at or below the 100-year flood elevation?",
    help: "Use FEMA's flood map (msc.fema.gov), the Indiana Department of Natural Resources' floodplain map, or a FEMA-approved local floodplain map.",
    states: ["IN"],
  },
  {
    id: "floodProneZonePR",
    section: "What you know about the property",
    type: "yesno",
    label: "Is the land in a flood-prone zone (Zona Susceptible a Inundaciones) the Planning Board has declared, including a provisional zone?",
    help: "The Junta de Planificación's flood zone maps show these zones.",
    states: ["PR"],
  },
  { id: "floodedRecently", section: "What you know about the property", recheck: true, type: "yesno", label: `${KNOW}has the property flooded in the last 5 years?`, allStatesExcept: ["FL", "IL", "NJ", "NY", "TX", "WY"] },
  { id: "bedBugs", section: "Known conditions", recheck: true, type: "yesno", label: `${KNOW}does this unit, or a unit next to it, have bed bugs, or is one being treated now?`, states: ["ME", "DE"] },
  {
    id: "pestControlContract",
    section: "What you know about the property",
    type: "yesno",
    label: "Does a pest-control company treat this property on a set schedule (for example, quarterly) under a service contract?",
    help: "Don't count treatments you order when a problem comes up.",
    states: ["CA"],
  },
  { id: "shoreline", section: "What you know about the property", type: "yesno", label: "Is the property on the shoreline, or does it have a shoreline right of way?", states: ["RI", "GU"] },
  { id: "nearMilitaryInstallation", section: "What you know about the property", type: "yesno", label: "Is the property within 3 miles of a military installation?", states: ["IN"] },
  { id: "militaryAirZone", section: "What you know about the property", type: "yesno", label: "Is the property in a military air installation noise or accident potential zone?", states: ["VA"] },
  { id: "specialDistrict", section: "What you know about the property", type: "yesno", label: "Is the property in a special or business improvement district?", helpByState: { PR: "In Puerto Rico: the Convention Center District or the Science, Technology and Research District." }, states: ["ID", "MS", "PR", "WV"] },
  { id: "groundwaterArea", section: "What you know about the property", type: "yesno", label: "Is the property in a groundwater management area?", states: ["OR"] },
  { id: "asbestosDisposalSite", section: "What you know about the property", type: "yesno", label: `${KNOW}is there an asbestos disposal site on the property?`, states: ["NH"] },
  { id: "noiseWaiver", section: "What you know about the property", type: "yesno", label: "Is a noise waiver recorded against the property?", states: ["IL"] },
  { id: "uncoveredSteamRadiators", section: "What you know about the property", type: "yesno", label: "Does the unit have uncovered steam radiators?", states: ["NJ"] },
  { id: "sanitaryCodeVariance", section: "What you know about the property", type: "yesno", label: "Is a sanitary code variance in effect for the property?", states: ["MA"] },
  { id: "stateSafetyException", section: "What you know about the property", type: "yesno", label: "Has the state granted a safety-code exception for the building?", states: ["NJ"] },
  { id: "ureaFormaldehyde", section: "What you know about the property", type: "yesno", label: `${KNOW}does the unit contain urea-formaldehyde building materials?`, states: ["MN"] },
  { id: "accessControlledCommunity", section: "What you know about the property", type: "yesno", label: "Is the property in an access-controlled community?", states: ["PR"] },
  { id: "defectiveDrywall", section: "What you know about the property", type: "yesno", label: `${KNOW}does the property have defective drywall?`, states: ["VA"] },
  { id: "nearSchool", section: "What you know about the property", type: "yesno", label: "Is the property within 1,000 feet of a school or child care facility?", states: ["OH"] },
  { id: "smokingNearby", section: "What you know about the property", type: "yesno", label: "Is smoking allowed in nearby units?", states: ["UT", "WV"] },
  { id: "localRentalFee", section: "What you know about the property", type: "yesno", label: "Does the local government charge a rental registration, permit or inspection fee?", states: ["NY"] },
  {
    id: "energyBenchmarking",
    section: "What you know about the property",
    type: "yesno",
    label: "Does the building meet the size test for energy benchmarking described below?",
    helpByState: {
      // D.C. Code § 6-1451.03(c)(2)(B)(vi), read 2026-11-27.
      DC: "Yes if the building has 10,000 square feet or more of gross floor area (D.C. Code § 6-1451.03(c)(2)(B)(vi), in force since January 1, 2025).",
      // Pub. Resources Code § 25402.10 couldn't be read on 2026-11-27 (leginfo blocked); backlog.
      CA: "Yes if the building is covered by California's building energy benchmarking program (Pub. Resources Code § 25402.10).",
    },
    states: ["CA", "DC"],
  },

  // Program housing
  {
    id: "programHousing",
    section: "Program housing",
    type: "pickAny",
    label: "Is this unit in any of these programs?",
    options: [
      NONE,
      { value: "RENT_CONTROLLED", label: "Rent-controlled or rent-stabilized" },
      { value: "VOUCHER", label: "Housing Choice Voucher tenant" },
      { value: "PROJECT_SUBSIDY", label: "Project-based subsidy" },
      { value: "LIHTC", label: "Low-income housing tax credit (LIHTC)" },
      { value: "SENIOR", label: "Senior housing" },
      { value: "DISABILITY", label: "Housing for people with disabilities" },
      { value: "STUDENT", label: "Student housing" },
    ],
    // Taylor, 2026-11-27 (from the New York scope row, now backend only).
    warnWhen: {
      NY: {
        values: ["RENT_CONTROLLED"],
        text: "New York's rent-stabilized and rent-controlled apartments need the state's own lease riders, lease forms and renewal rules, which leases built here don't supply. Use those forms for this unit.",
      },
    },
  },
  // The federal CARES Act's 30-day notice to vacate (15 U.S.C. 9058(c)) reaches
  // a "covered property": one in a covered housing program (the voucher,
  // project-based and tax-credit answers above count) or with a federally backed
  // mortgage (Legal Tracker, Taylor, 2026-12-17: asked on the property page).
  {
    id: "caresActCovered",
    section: "Program housing",
    type: "pickOne",
    label: "Does the property have a federally backed mortgage, or is it in a federal housing program (the CARES Act)?",
    help: "Federally backed: Fannie Mae, Freddie Mac, FHA, VA or USDA. Your loan servicer can tell you. It decides how much notice an eviction notice gives: 30 days if it's covered or you aren't sure.",
    options: [
      { value: "YES", label: "Yes" },
      { value: "NO", label: "No" },
      { value: "UNSURE", label: "Not sure" },
    ],
    states: ["CO"],
  },
  // The eviction complaint (JDF 101, section 8) asks about the mortgage alone; a
  // No to the CARES Act question above answers it (Legal Tracker phase 2, 2026-12-18).
  {
    id: "federallyBackedMortgage",
    section: "Program housing",
    type: "yesno",
    label: "Does the property have a federally backed mortgage?",
    help: "Fannie Mae, Freddie Mac, FHA, VA or USDA. Your loan servicer can tell you. The eviction complaint asks.",
    showIf: { id: "caresActCovered", in: ["YES", "UNSURE"] },
    states: ["CO"],
  },
  // The complaint's legal description (JDF 101, section 8), optional, from the county assessor.
  { id: "legalSubdivision", section: "Legal description", type: "text", label: "Subdivision", help: "From the county assessor's record of the property. The eviction complaint asks for it if you know it.", counts: false, states: ["CO"] },
  { id: "legalLot", section: "Legal description", type: "text", label: "Lot", counts: false, states: ["CO"] },
  { id: "legalBlock", section: "Legal description", type: "text", label: "Block", counts: false, states: ["CO"] },
  // The federal lead disclosure's exception for "housing for the elderly"
  // (households with someone 62 or older at first occupancy) or for people with
  // disabilities (40 C.F.R. § 745.103); "Senior housing" alone may be 55+.
  {
    id: "elderlyOrDisabledHousing",
    section: "Program housing",
    type: "yesno",
    label: "Is the housing reserved for households with someone 62 or older at move-in, or for people with disabilities?",
    showIf: { id: "programHousing", in: ["SENIOR", "DISABILITY"] },
  },
  // Minn. Stat. § 325F.722: housing with services exempt from assisted living
  // licensure must put the lockable-door statement in its contract.
  {
    id: "mnExemptSetting",
    section: "Program housing",
    type: "yesno",
    // The facts Minn. Stat. § 325F.722, subd. 1(b) and § 144G.08, subd. 7(10)-(13)
    // turn on (read 2026-11-27), not "is this an exempt setting".
    label: "Is this government-financed rental housing where assisted living services (such as help with bathing, dressing, eating or medications) are offered to residents?",
    help: "Count only housing financed or developed under one of these programs: Minnesota Housing Finance Agency housing bonds (§§ 462A.37, 462A.375) or units it finances to serve people with disabilities or who are homeless; low-income housing tax credit units; public housing or Section 202 elderly housing; housing designated for elderly or elderly and disabled residents under 42 U.S.C. § 1437e, or project-based voucher units under 24 C.F.R. § 983.56; or housing funded under the McKinney-Vento Act or 42 U.S.C. § 8011 (Minn. Stat. § 144G.08, subd. 7(10)-(13)). Housing that markets itself as assisted living and provides those services doesn't count. Most rentals: No.",
    states: ["MN"],
  },

  // Property manager and notices
  { id: "managerCompany", section: "Property manager", type: "text", label: "Property manager company", counts: false },
  { id: "managerName", section: "Property manager", type: "text", label: "Contact name", counts: false },
  { id: "managerPhone", section: "Property manager", type: "text", label: "Phone", counts: false },
  { id: "managerPhoneTexts", section: "Property manager", type: "yesno", label: "Can that phone receive text messages?", counts: false, showIf: { id: "managerPhone", isSet: true } },
  { id: "managerEmail", section: "Property manager", type: "text", label: "Email", counts: false },
  { id: "managerAddress", section: "Property manager", type: "address", label: "Address", counts: false },
  {
    id: "emergencyPhone",
    section: "Property manager",
    type: "text",
    label: "Emergency phone for tenants",
    help: "The number tenants call about an emergency at the property. Leave it blank to use the property manager's phone, or your entity's phone if there's no manager.",
    helpByState: {
      NV: "The number tenants call about an emergency at the property. Leave it blank to use the property manager's phone, or your entity's phone if there's no manager. Nevada requires a responsible person who lives in the property's county or within 60 miles (NRS 118A.260).",
      TX: "The number tenants call about an emergency at the property. Leave it blank to use the property manager's phone, or your entity's phone if there's no manager. If you have an on-site management or superintendent's office, Texas requires this number to be answered 24 hours a day (Tex. Prop. Code § 92.020).",
    },
    counts: false,
  },
  { id: "emergencyPhoneTexts", section: "Property manager", type: "yesno", label: "Can that phone receive text messages?", counts: false, showIf: { id: "emergencyPhone", isSet: true } },
  { id: "managerSignsLeases", section: "Property manager", type: "yesno", label: "Does the manager sign leases for you?", showIf: { id: ["managerCompany", "managerName"], isSet: true } },
  { id: "managerLicensed", section: "Property manager", type: "yesno", label: "Does the manager hold a real estate license?", showIf: { id: ["managerCompany", "managerName"], isSet: true } },
  {
    id: "pmPermitNV",
    section: "Property manager",
    type: "yesno",
    label: "Does the manager hold a Nevada property management permit (NRS chapter 645)?",
    help: "A real estate license alone isn't the permit.",
    states: ["NV"],
    showIf: { id: ["managerCompany", "managerName"], isSet: true },
  },

  // Utilities
  {
    id: "utilities",
    section: "Utilities",
    type: "utilities",
    label: "Who pays each utility?",
    // Wyo. Stat. § 37-1-101(a)(vi)(H)(VI), read 2026-11-29 (wyoleg.gov, Title 37):
    // furnishing a utility for tenants' use is exempt from utility regulation,
    // but "Such exemptions shall not apply to metered or other direct sales of a
    // utility commodity by a producer or other person to his tenants"; water
    // alone has a carve-back, (H)(VIII). A warning only: whether a billing setup
    // is a direct sale is for the Public Service Commission or a court.
    warnWhen: {
      WY: {
        utilities: ["electric", "gas"],
        values: ["CHARGED_BACK"],
        text: "In Wyoming, billing a tenant for electricity or gas can make you a regulated public utility. Including it in the rent, or having the tenant pay the utility company directly, doesn't.",
      },
    },
  },
  // How the property is heated, so "who pays for heat" comes from the payer of
  // that fuel (Maryland's utilities clause; Taylor, 2026-11-27).
  {
    id: "heatingFuel",
    section: "Utilities",
    type: "pickOne",
    label: "How is the property heated?",
    counts: false,
    options: [
      { value: "gas", label: "Natural gas" },
      { value: "electric", label: "Electricity" },
      { value: "oil", label: "Heating oil" },
      { value: "propane", label: "Propane" },
      { value: "wood", label: "Wood or pellets" },
      { value: "other", label: "Something else, or more than one" },
    ],
  },
  // One per meter, shown in that utility's block (Taylor, 2026-11-22); the laws
  // differ in which meters they cover (factRules.js / pickerRules.js).
  { id: "electricMeterOutsideUnit", section: "Utilities", type: "yesno", label: "Does this unit's electric meter also serve areas outside the unit (hallway or outdoor lights, a shared laundry)?" },
  { id: "gasMeterOutsideUnit", section: "Utilities", type: "yesno", label: "Does this unit's gas meter also serve areas outside the unit (a shared furnace or water heater, a shared laundry)?" },
  { id: "waterMeterOutsideUnit", section: "Utilities", type: "yesno", label: "Does this unit's water meter also serve areas outside the unit (another unit, a shared laundry, a common spigot)?" },
  // New York's shared-meter clause also covers steam, and Maine's common-area
  // clause any utility on the tenant's account, heating fuel included
  // (2026-11-30, bracket sweep check (2)).
  { id: "heatMeterOutsideUnit", section: "Utilities", type: "yesno", states: ["NY", "ME"], label: "Does heat the tenant pays for (steam, heating oil, propane or kerosene) also serve areas outside the unit (a shared boiler or furnace, common-area heat)?" },
  {
    id: "energyChargeOnBill",
    section: "Utilities",
    type: "yesno",
    label: "Does the electric or gas account carry an energy-efficiency or project charge the tenant will pay?",
    states: ["IL", "MI", "NY", "WA", "SC", "NH", "VA", "WI"],
  },
  { id: "sellsOnsitePower", section: "Utilities", type: "yesno", label: "Do you sell power from an on-site solar or other renewable system to the tenant?", states: ["HI"] },
  {
    id: "trashHauling",
    section: "Utilities",
    type: "pickOne",
    label: "Who takes care of trash removal?",
    options: [
      { value: "CITY", label: "City or district service" },
      { value: "LANDLORD", label: "Landlord" },
      { value: "TENANT", label: "Tenant" },
    ],
  },
  { id: "landlordCosignsUtility", section: "Utilities", type: "yesno", label: "Do you co-sign the tenant's utility account?", states: ["AS"] },
  // Added with the second rule batch (2026-11-22).
  {"id": "hazardousContamination", "section": "What you know about the property", "type": "yesno", "label": "To your best knowledge, is or was the property (or the ground under it) contaminated with radioactive or other hazardous material, or used to store, treat or dispose of hazardous waste?", "help": "Answer Yes if you have received a report saying so, or if you know of that use, even if it was cleaned up.", "states": ["MO", "WV"]},
  {"id": "habitabilityProblem", "section": "What you know about the property", "type": "yesno", "label": "To your best knowledge, does the unit lack hot or cold running water, safe heat (67 degrees in all living areas), safe electricity, or working plumbing or sewage disposal, or have any structural or other condition that is a substantial hazard to health or safety?", "help": "Include anything you know of or would find on a reasonable inspection.", "states": ["WI"]},
  {"id": "publicCorporationOwned", "section": "What you know about the property", "type": "yesno", "label": "Is the property owned by a public facility corporation or a housing finance corporation that claims a property tax exemption for it?", "help": "These are arrangements where a city, county or housing authority corporation owns the development and it pays no property tax.", "states": ["TX"]},
  {"id": "knownContamination", "section": "What you know about the property", "type": "yesno", "label": "To your best knowledge, has any part of the land been contaminated by a release of hazardous substances or petroleum (for example, from a leaking underground storage tank), or is it listed as a contaminated site?", "help": "Answer Yes if you know of a state cleanup case, closure letter or contaminated-site listing for the parcel.", "states": ["MI", "WI"]},
  {"id": "routineCommonAreaPesticide", "section": "What you know about the property", "type": "yesno", "label": "Do you or your staff apply pesticide in common areas on a regular schedule, without a licensed pest control company?", "help": "For example, spraying hallways or a shared yard every month yourself.", "states": ["CA"]},
  {"id": "rentControlExemptionClaimed", "section": "What you know about the property", "type": "yesno", "label": "Has a claim of exemption from municipal rent control been filed with the construction official for this newly built building?", "help": "New Jersey lets newly constructed multiple dwellings of four or more units claim an exemption from rent control for up to 30 years.", "states": ["NJ"]},
  {"id": "onsiteManagerOrOffice", "section": "What you know about the property", "type": "yesno", "label": "Does the owner keep an office in the building, or employ a manager or agent who lives or keeps an office there?", "states": ["IL"]},
  {"id": "columbiaAssociation", "section": "What you know about the property", "type": "yesno", "label": "Is the property subject to Columbia Association covenants?", "help": "Only properties in Columbia, Howard County.", "states": ["MD"]},
  {"id": "indoorAirTestResults", "section": "What you know about the property", "type": "yesno", "label": "Have you received indoor air contamination test results for the property from a party doing an environmental cleanup, or from the Department of Environmental Conservation?", "help": "This usually applies where a vapor mitigation system or other control is in place, or the property is monitored under a state cleanup program.", "states": ["NY"]},
  {"id": "superfundListed", "section": "What you know about the property", "type": "yesno", "label": "To your best knowledge, is the property listed in EPA's Superfund site database (CERCLIS, now called SEMS)?", "help": "You can search the property's address on EPA's Superfund site search.", "states": ["IA"]},
  {"id": "landlordIsDeclarant", "section": "What you know about the property", "type": "yesno", "label": "Are you the developer (declarant) of this community, or a successor declarant, or acting for one?", "states": ["CT"], "showIf": {"id": "associationType", "in": ["HOA", "CONDO", "COOP"]}},
];

const LEASE = [
  // Every state, on the lease, since a property can switch between long and short stays (Taylor, 2026-11-27); groundwork for short-term rentals.
  { id: "seasonal", section: "This lease", type: "yesno", label: "Is this a seasonal or vacation rental?" },
  // Two parts (2026-11-23): most employee-housing clauses need the housing
  // tied to the job; Delaware's needs it to be part of the pay (25 Del. C.
  // § 5314); Minnesota's is for an employee whose housing isn't a job term.
  { id: "tenantIsEmployee", section: "This lease", type: "yesno", label: "Is the tenant your employee, or your property manager's?" },
  {
    id: "employeeHousingLink",
    section: "This lease",
    type: "pickOne",
    label: "How is the housing tied to the job?",
    options: [
      { value: "PART_OF_PAY", label: "It's part of the pay" },
      { value: "BECAUSE_OF_JOB", label: "It's provided because of the job, at a separate rent" },
      { value: "NOT_TIED", label: "It isn't tied to the job" },
    ],
    showIf: { id: "tenantIsEmployee", in: [true] },
  },
  // Every jurisdiction except CT, NY and MA, where a separate payment to hold a unit isn't allowed
  // (Taylor, 2026-11-27: on the lease page beside the security deposit, not under a clause).
  { id: "holdingDeposit", section: "This lease", type: "yesno", label: "Did the tenant pay a holding deposit before signing?", help: "Money paid to take the rental off the market while the lease is being signed. It is not the security deposit, though the lease may move it into the security deposit at signing.", helpByState: {"WA": "Washington: only after you offer the unit, up to 25% of the first month's rent. Give a receipt and a written statement of when you may keep it, right away; credit it to the first month's rent or the security deposit if the applicant moves in.", "WI": "Wisconsin: identify the unit first. Return it in full by the end of the next business day if you reject the applicant, they withdraw before you accept, or you haven't approved them within 3 business days (or a later agreed date, no more than 21 days). If a lease is signed, apply it to rent or the deposit, or return it.", "MN": "Minnesota: only under a conspicuous written agreement saying when you'll return it, and that you'll return it within 7 days of that happening. If a lease is signed, apply it to the security deposit or rent; you can't keep it as a fee.", "OR": "Oregon: only after you approve the application and before you both sign, and only after a written statement of the rent, fees, deposits, agreement terms and when it's refunded or kept. Apply it or refund it as soon as the agreement is signed.", "DC": "DC: only after you approve the application, never from an applicant paying with a government-funded housing voucher, and disclosed in your screening notice. If credited to the security deposit, the two together may not exceed one month's rent.", "DE": "Delaware: allowed only to reserve the unit until a stated date. Put the hold period in writing, and what happens to the money if the lease is or isn't signed.", "TX": "Texas: money given with an application is an application deposit, refundable if you reject the applicant; you must give notice of acceptance by the seventh day or the applicant is deemed rejected.", "VA": "Virginia: this is an application deposit and can't be made nonrefundable. If the applicant doesn't rent, keep only your actual expenses and damages and refund the rest, itemized, within 20 days (10 in some cases).", "UT": "Utah: before you take it, give the written disclosure of estimated rent and expenses, the availability date, your screening criteria and how the applicant can get money back.", "MD": "Maryland: money taken before the lease to protect against unpaid rent, breach or damage is a security deposit, under the cap, receipt, account and return rules.", "MT": "Montana: accepting a deposit from someone intending to move in can create a landlord-tenant relationship, and any deposit is presumed to be a security deposit.", "CA": "California: money taken to hold a unit is almost certainly security: it counts toward the deposit cap and is refundable, whatever it's called.", "ME": "Maine: take it only after you approve the applicant, put the terms in writing, and apply it in full to the first month's rent or the security deposit at signing; a nonrefundable holding fee taken with an application risks being a prohibited application fee.", "VT": "Vermont: take it only after you approve the applicant, with written terms that it holds the unit, is credited to the first month's rent or the security deposit, and is refunded if you don't offer the lease; Vermont bans application fees.", "NM": "New Mexico: make it a true refundable deposit with written terms, not a fee."}, states: ["AK", "AL", "AR", "AZ", "CA", "CO", "DE", "FL", "GA", "HI", "IA", "ID", "IL", "IN", "KS", "KY", "LA", "MD", "ME", "MI", "MN", "MO", "MS", "MT", "NC", "ND", "NE", "NH", "NJ", "NM", "NV", "OH", "OK", "OR", "PA", "RI", "SC", "SD", "TN", "TX", "UT", "VA", "VT", "WA", "WI", "WV", "WY", "DC", "AS", "GU", "MP", "PR", "VI"] },
  { id: "utilityDeposit", section: "This lease", type: "yesno", label: "Is there a utility deposit?", states: ["CO"] },
  // Variable rent (Taylor, 2026-11-29): the Rent card's table of rent changes
  // written into the lease (rentSchedule.js). Colorado first; the other
  // jurisdictions join one at a time once their law is read.
  {
    id: "rentChanges",
    section: "This lease",
    type: "yesno",
    label: "Does the rent change during the lease?",
    help: "Only a change written into this lease, so the tenant agrees to it by signing. A change after the lease is signed needs a signed amendment.",
    states: RENT_TABLE_STATES,
  },
  {
    id: "rentSchedule",
    section: "This lease",
    type: "rentSchedule",
    label: "Rent changes",
    help: "The base rent only, not pet rent, utilities or fees. The first period is the lease's start date and Monthly Rent; add a row for each change.",
    helpByState: {
      CO: "The base rent only, not pet rent, utilities or fees. The first period is the lease's start date and Monthly Rent; add a row for each change. Colorado allows at most one increase in any 12 months, and in a lease of one year or less the app keeps the rent within 2% of where it started.",
      OR: "The base rent only, not pet rent, utilities or fees. The first period is the lease's start date and Monthly Rent; add a row for each change. Oregon allows no increase in the first year of the tenancy, one in any 12 months, and none above the state's yearly cap. You'll still need to give the tenant 90 days' written notice before each increase.",
      CA: "The base rent only, not pet rent, utilities or fees. The first period is the lease's start date and Monthly Rent; add a row for each change. California allows at most two increases in any 12 months, within its cap (10% at most, often less). You'll still need to give the tenant written notice before each increase.",
      DC: "The base rent only, not pet rent, utilities or fees. The first period is the lease's start date and Monthly Rent; add a row for each change. Each change must fall on the rent due day, and a rent-stabilized unit can't use this table. You'll still need to give the tenant written notice more than 60 days before each increase.",
      VT: "The base rent only, not pet rent, utilities or fees. The first period is the lease's start date and Monthly Rent; add a row for each change. Each change must fall on the rent due day. You'll still need to give the tenant 60 days' written notice before each increase.",
      ME: "The base rent only, not pet rent, utilities or fees. The first period is the lease's start date and Monthly Rent; add a row for each change. You'll still need to give the tenant written notice before each increase: 45 days, or 75 days for an increase of 10% or more.",
      MD: "The base rent only, not pet rent, utilities or fees. The first period is the lease's start date and Monthly Rent; add a row for each change. You'll still need to give the tenant 90 days' written notice before each increase.",
      // NRS 118A.200(6): every rent amount the lease lists is one figure that
      // includes every mandatory fee (read 2026-11-30); the lease adds them.
      NV: "The base rent only, not pet rent, utilities or fees. The first period is the lease's start date and Monthly Rent; add a row for each change. Nevada requires each rent the lease states to be one figure that includes every required monthly charge, so the lease adds them to each amount. You'll still need to give the tenant 60 days' written notice before each increase (30 days for a periodic tenancy shorter than a month).",
    },
    showIf: { id: "rentChanges", in: [true] },
    states: RENT_TABLE_STATES,
  },
  {
    id: "firstMonthRent",
    section: "This lease",
    type: "pickOne",
    label: "How is the first month's rent handled?",
    ownSection: true, // the lease page's First month section
    options: [
      { value: "FULL", label: "Full month" },
      { value: "PRORATED", label: "Prorated" },
      { value: "WAIVED", label: "Waived for the days before the first full month" },
    ],
  },  {
    id: "firstMonthAmount",
    section: "This lease",
    type: "number",
    label: "First month's prorated rent",
    counts: false,
    ownSection: true,
    showIf: { id: "firstMonthRent", in: ["PRORATED"] },
  },
  // Last month's rent, on the same card (Taylor, 2026-12-17; lastMonthRent.js). A blank amount is the monthly rent.
  { id: "lastMonthRent", section: "This lease", type: "yesno", label: "Will you collect last month's rent up front?", ownSection: true, states: LAST_MONTH_STATES },
  { id: "lastMonthAmount", section: "This lease", type: "money", label: "Last month's rent collected up front", counts: false, ownSection: true, showIf: { id: "lastMonthRent", in: [true] }, states: LAST_MONTH_STATES },
  { id: "lastMonthDue", section: "This lease", type: "pickOne", label: "When is last month's rent due?", counts: false, ownSection: true, options: [{ value: "SIGNING", label: "At signing" }, { value: "MOVE_IN", label: "On or before the start date" }], showIf: { id: "lastMonthRent", in: [true] }, states: LAST_MONTH_STATES },

  // Parking for this lease; the property page records only what's physically
  // there (Taylor, 2026-11-23).
  { id: "parkingAssigned", section: "This lease", type: "number", label: "Parking spaces assigned to this lease", counts: false },
  { id: "parkingSpaceNumbers", section: "This lease", type: "text", label: "Which spaces (numbers or locations)", counts: false },
  { id: "parkingCharged", section: "This lease", type: "yesno", label: "Do you charge for parking separately from rent?" },
  { id: "parkingFeePerSpace", section: "This lease", type: "number", label: "Monthly parking fee per space", counts: false, showIf: { id: "parkingCharged", in: [true] } },
  { id: "storageUnitAssigned", section: "This lease", type: "text", label: "Storage unit assigned to this lease", counts: false },
  // The lease page's Fees section (Taylor, 2026-11-28): when the move-in amounts
  // are due, and whether any other fee is charged (each one is a LeaseFee row).
  { id: "firstRentDue", section: "Fees", type: "pickOne", label: "When is the first month's rent due?", counts: false, options: [{ value: "SIGNING", label: "At signing" }, { value: "MOVE_IN", label: "On or before the start date" }] },
  { id: "depositsDue", section: "Fees", type: "pickOne", label: "When are the deposits due?", counts: false, options: [{ value: "SIGNING", label: "At signing" }, { value: "MOVE_IN", label: "On or before the start date" }] },
  { id: "chargesFees", section: "Fees", type: "yesno", label: "Do you charge any other fees?", help: "Besides rent, pet rent, parking, storage and the deposits.", counts: false },
  { id: "storageUnitFee", section: "This lease", type: "number", label: "Storage unit monthly fee", counts: false },
  {
    id: "yardCare",
    section: "This lease",
    type: "pickOne",
    label: "Who handles yard care?",
    options: [
      { value: "TENANT", label: "Tenant" },
      { value: "LANDLORD", label: "Landlord" },
    ],
  },
  {
    id: "snowRemoval",
    section: "This lease",
    type: "pickOne",
    label: "Who handles snow removal?",
    options: [
      { value: "TENANT", label: "Tenant" },
      { value: "LANDLORD", label: "Landlord" },
      { value: "NOT_NEEDED", label: "Not needed here" },
    ],
  },
  { id: "foreclosureUnderway", section: "This lease", type: "yesno", label: "Is a foreclosure under way on this property right now?", help: "Count a notice of default, a trustee's sale notice, a contract forfeiture or a tax-lien foreclosure.", states: ["AZ", "LA", "MN", "NV", "OR", "VT", "VA"] },
  // Asked only in the lease builder, when a 0-bedroom unit or elderly or
  // disability housing could be exempt from the federal lead disclosure; a child
  // under 6 living there, or expected to, removes the exemption (40 C.F.R. § 745.103).
  {
    id: "childUnder6",
    section: "This lease",
    type: "yesno",
    label: "Will a child under 6 live in the rental, or is one expected to?",
    help: "A studio, or housing for seniors or people with disabilities, needs the federal lead paint disclosure only if a child under 6 lives there.",
    builderOnly: true,
  },
  // The lease page's Rent payment section (ownSection); a blank field uses the
  // default the section shows (the entity's name and phone, the notice address).
  { id: "rentPayeeName", section: "This lease", type: "text", label: "Rent is paid to", counts: false, ownSection: true },
  { id: "rentPaymentAddress", section: "This lease", type: "address", label: "Where rent is paid", counts: false, ownSection: true },
  { id: "rentPayeePhone", section: "This lease", type: "text", label: "Phone for rent", counts: false, ownSection: true },
  { id: "rentPaymentForms", section: "This lease", type: "text", label: "Forms of payment accepted", counts: false, ownSection: true, helpByState: { CA: "Include at least one way that is neither cash nor an electronic transfer, such as a check or money order.", NV: "Include at least one way to pay that costs the tenant no fee and needs no bank account information, such as a personal check delivered in person or by mail.", NY: "Include at least one way that is not electronic, such as check or money order.", TX: "If you will not accept cash, list only check, money order or another traceable or negotiable instrument. Otherwise Texas requires you to accept timely cash rent.", VI: "If your rental business takes in $50,000 or more a year, include cash and a credit or debit card." } },
  { id: "rentPaymentDaysHours", section: "This lease", type: "text", label: "Days and hours rent can be paid in person", counts: false, ownSection: true },
  // Shown in the lease page's Notices section, not the Lease questions card (ownSection).
  { id: "noticeAddress", section: "This lease", type: "address", label: "Address for lease notices", counts: false, ownSection: true },
  // Added with the second rule batch (2026-11-22).
  {"id": "prRentSubsidy", "section": "This lease", "type": "yesno", "label": "Does the tenant receive a rent subsidy from Puerto Rico's Rent Subsidy Program for Low-Income Older Adults or the Veterans' Rent Matching Program?", "help": "These are Puerto Rico Department of Housing and Veterans Advocate programs (Ley 173-1996), not federal Section 8.", "states": ["PR"]},
  {"id": "brokerInvolved", "section": "This lease", "type": "yesno", "label": "Is a real estate broker or agent providing brokerage services to you or the tenant for this lease (for example, finding the tenant, showing the property or negotiating the terms)?", "states": ["OK"]},
  {"id": "contractForDeedCancellation", "section": "This lease", "type": "yesno", "label": "Have you received a notice cancelling the contract for deed you bought this property under?", "help": "Only matters if you are buying the property on a contract for deed.", "states": ["MN"]},
];

const HAWAII_ISLANDS = ["Hawaiʻi", "Maui", "Oʻahu", "Kauaʻi", "Molokaʻi", "Lānaʻi", "Niʻihau"].map((v) => ({ value: v, label: v }));

// Account questions are about the user personally (not about a property's
// owner, which can be an LLC); they show when any of the user's properties is
// in `states`.
const ACCOUNT = [
  { id: "landlordLicensed", section: "About you", type: "yesno", label: "Do you hold a real estate license?", states: ["IL", "IN", "OK", "SC", "WI", "LA"] },
  // The license is the person's, so it's on Your account beside the question
  // above, not on an owner (Taylor, 2026-11-28).
  {
    id: "landlordLicenseType",
    section: "About you",
    type: "pickOne",
    label: "Which license do you hold?",
    help: "As your state names it.",
    counts: false,
    states: ["IL", "OK", "SC"],
    showIf: { id: "landlordLicensed", in: [true] },
    options: [
      { value: "broker", label: "Broker" },
      { value: "managing_broker", label: "Managing broker" },
      { value: "associate", label: "Associate or salesperson" },
      { value: "leasing_agent", label: "Residential leasing agent" },
      { value: "property_manager", label: "Property manager" },
    ],
  },
  { id: "landlordLicenseNumber", section: "About you", type: "text", label: "Your real estate license number", counts: false, states: ["IL", "IN", "OK", "SC"], showIf: { id: "landlordLicensed", in: [true] } },
  {
    id: "offersTenantPortal",
    section: "How you run your rentals",
    type: "yesno",
    label: "Do you offer tenants an online portal?",
    help: "A website or app where tenants pay rent, send repair requests or get notices, such as TurboTenant, Avail, Zillow Rental Manager, Buildium or AppFolio.",
  },
  {"id": "isCollegeOrUniversity", "section": "About you", "type": "yesno", "label": "Are you a college or university renting housing to your own students?", "states": ["OH"], "builderOnly": true},
];

// Owner questions are about the property's owner (an Entity: the landlord
// personally, or an LLC or other business), saved on the owner (Taylor,
// 2026-11-26). `kind` limits a question to a person owner (PERSONAL) or a
// business owner (every other entity type): only a person lives somewhere; a
// business has a principal office. They show when any of the owner's
// properties is in `states`. "this owner" in a label is replaced with the
// owner's name in the lease builder.
const OWNER = [
  {
    id: "homeAddress",
    section: "Where this owner lives",
    kind: "person",
    type: "address",
    fillsState: "homeState",
    label: "Home address",
    help: "Where this person lives, which can differ from the owner's mailing address.",
  },
  { id: "homeState", section: "Where this owner lives", kind: "person", type: "state", stateOf: "homeAddress", label: "State or territory where this owner lives" },
  {
    id: "homeIsland",
    section: "Where this owner lives",
    kind: "person",
    type: "pickOne",
    label: "Island where this owner lives",
    options: HAWAII_ISLANDS,
    showIf: { id: "homeState", in: ["HI"] },
  },
  {
    id: "officeAddress",
    section: "Principal office",
    kind: "business",
    type: "address",
    fillsState: "officeState",
    label: "Principal office address",
    help: "Where the business is actually run from, which can differ from its mailing address (a PO box, for example).",
  },
  { id: "officeState", section: "Principal office", kind: "business", type: "state", stateOf: "officeAddress", label: "State or territory of this owner's principal office" },
  {
    id: "officeIsland",
    section: "Principal office",
    kind: "business",
    type: "pickOne",
    label: "Island of this owner's principal office",
    options: HAWAII_ISLANDS,
    showIf: { id: "officeState", in: ["HI"] },
  },
  // Each owner, a person or an LLC, has its own Hawaii license (Taylor, 2026-11-28).
  { id: "generalExciseTaxNumber", section: "Tax and license numbers", type: "text", label: "Hawaii general excise tax license number", help: "As it appears on this owner's license from the Hawaii Department of Taxation.", counts: false, states: ["HI"] },
  {"id": "moreThanTenRentalUnits", "section": "Rentals this owner has", "kind": "person", "type": "yesno", "label": "Counting rental units owned by this owner, their spouse and their minor children, do they own more than 10 rental units?", "help": "Count every rental unit, including ones not entered in this app.", "states": ["GA"], "builderOnly": true},
  // Colorado's exempt residential agreement (C.R.S. 13-40-104(5)(d)): a single-family home leased by a landlord who owns five or fewer single-family rental homes, with the notice in the lease. Read by the five-day rent demand clause and the Legal Tracker (2026-12-17).
  { id: "fiveOrFewerSingleFamilyCO", section: "Rentals this owner has", type: "yesno", label: "Does this owner own five or fewer single-family rental homes?", help: "Count every single-family home this owner rents out, including any not set up in Steinoak. Colorado lets a lease of a single-family home give 5 days, not 10, to pay unpaid rent when the owner has five or fewer.", states: ["CO"] },
  // Mediation before an eviction (C.R.S. 13-40-110(1)(a)(III)(B); Legal Tracker phase 2, 2026-12-18): the statute's "five or fewer single-family rental homes and no more than five total rental units, including any single-family homes" comes down to this one answer, since five units in all can't hold more than five homes.
  { id: "fiveOrFewerUnitsTotalCO", section: "Rentals this owner has", type: "yesno", label: "Does this owner have no more than five rental units in all, counting single-family homes?", help: "Count every rental unit this owner has, homes and apartments alike, including any not set up in Steinoak. An owner with five or fewer doesn't have to offer mediation before filing an eviction in Colorado.", states: ["CO"] },
  {"id": "ownsSixPlusUnitsMD", "section": "Rentals this owner has", "type": "yesno", "label": "Does this owner own six or more residential rental units in Maryland?", "help": "Count every unit this owner has in Maryland, including any not set up in Steinoak.", "states": ["MD"], "builderOnly": true},
];

// Whether an owner question fits this owner: a person or a business.
function ownerKindOf(entity) {
  if (!entity?.entityType) return null;
  return entity.entityType === "PERSONAL" ? "person" : "business";
}
function fitsOwner(question, entity) {
  return !question.kind || question.kind === ownerKindOf(entity);
}

const UTILITY_KINDS = [
  { value: "electric", label: "Electric" },
  { value: "gas", label: "Gas" },
  { value: "water", label: "Water" },
  { value: "sewer", label: "Sewer" },
  { value: "trash", label: "Trash" },
];
const UTILITY_WHO_PAYS = [
  { value: "TENANT_DIRECT", label: "Tenant pays the company directly" },
  { value: "INCLUDED", label: "Included in rent" },
  { value: "CHARGED_BACK", label: "Landlord pays and charges the tenant back" },
  { value: "NOT_PROVIDED", label: "Not provided at this property" },
];
const UTILITY_METHODS = [
  { value: "SUBMETER", label: "Separate meter for this unit (submeter)" },
  { value: "SHARED_SPLIT", label: "A shared bill split by a formula" },
  { value: "FLAT", label: "A flat monthly charge" },
];
const APPLIANCE_KINDS = [
  { value: "refrigerator", label: "Refrigerator" },
  { value: "range", label: "Range or stove" },
  { value: "dishwasher", label: "Dishwasher" },
  { value: "microwave", label: "Microwave" },
  { value: "washer", label: "Washer" },
  { value: "dryer", label: "Dryer" },
  { value: "freezer", label: "Freezer" },
  { value: "garageDoorOpener", label: "Garage door opener" },
  { value: "garbageDisposal", label: "Garbage disposal" },
  // Cooling (2026-11-28): the cooling clauses read these.
  { value: "centralAir", label: "Central air conditioning" },
  { value: "windowAc", label: "Window or wall air conditioner" },
  { value: "evaporativeCooler", label: "Evaporative (swamp) cooler" },
];
const APPLIANCE_TERMS = [
  { value: "COVERED", label: "Provided, covered by the lease" },
  { value: "AS_IS", label: "Provided as-is, not covered by the lease" },
  { value: "NOT_PROVIDED", label: "Not provided" },
];

const STATE_CODES = [
  "AK", "AL", "AR", "AZ", "CA", "CO", "CT", "DE", "FL", "GA", "HI", "IA", "ID", "IL", "IN", "KS", "KY", "LA",
  "MA", "MD", "ME", "MI", "MN", "MO", "MS", "MT", "NC", "ND", "NE", "NH", "NJ", "NM", "NV", "NY", "OH", "OK",
  "OR", "PA", "RI", "SC", "SD", "TN", "TX", "UT", "VA", "VT", "WA", "WI", "WV", "WY", "DC", "AS", "GU", "MP",
  "PR", "VI",
];
for (const q of PROPERTY) if (q.allStatesExcept) q.states = STATE_CODES.filter((st) => !q.allStatesExcept.includes(st));


// Where each question lives on the pages (Taylor, 2026-11-22: built into the
// pages, not a separate Lease questions card). `place` is
// "<page>.<section>": property.address, property.structural,
// property.parking, property.utilities, property.association, property.legal, property.manager,
// property.disclosures, property.conditions, property.flood, property.condo, property.rules, property.smoking, property.trash, specs.furniture, specs.flooring, specs.fixtures, specs.appliances, specs.systems, lease.details,
// lease.firstMonth, lease.notices, lease.rentPayment, account.about, account.rentals,
// owner.location, owner.rentals.
const PLACE_BY_SECTION = {
  "The building": "property.structural",
  Association: "property.association",
  "Water, sewer and site": "property.structural",
  "Heat, appliances and furnishings": "specs.appliances",
  "What you know about the property": "property.disclosures",
  "Known conditions": "property.conditions",
  "Program housing": "property.legal",
  "Legal description": "property.legal",
  "Property manager": "property.manager",
  Utilities: "property.utilities",
  "This lease": "lease.details",
  "About you": "account.about",
  "How you run your rentals": "account.rentals",
  "Where this owner lives": "owner.location",
  "Principal office": "owner.location",
  "Rentals this owner has": "owner.rentals",
  "Tax and license numbers": "owner.taxNumbers",
  Fees: "lease.feeList",
};
const PLACE_BY_ID = {
  floodZone: "property.flood",
  floodedRecently: "property.flood",
  county: "property.address",
  insideCityLimits: "property.address",
  island: "property.address",
  waterSource: "property.utilities",
  sewerType: "property.utilities",
  parkingTypes: "property.parking",
  parkingSpaces: "property.parking",
  guestParking: "property.parking",
  guestParkingTypes: "property.parking",
  guestParkingWhere: "property.parking",
  guestParkingLimits: "property.parking",
  enforcesParkingRules: "property.parking",
  storage: "property.parking",
  storageUnitCount: "property.parking",
  // The Rules and Trash and recycling cards (Taylor, 2026-11-28).
  hasWrittenRules: "property.rules",
  smokingAllowed: "property.smoking",
  smokingAreas: "property.smoking",
  petsAllowed: "property.pets",
  propertyRulesList: "property.rules",
  recyclingElsewhere: "property.trash",
  trashHauling: "property.trash",
  // Each in its own Property Specs card (Taylor, 2026-11-28).
  hasCarpet: "specs.flooring",
  furnished: "specs.furniture",
  smartLock: "specs.fixtures",
  tenantControlsThermostat: "specs.systems",
  fireplace: "specs.systems",
  systemsListed: "specs.systems",
  firstMonthRent: "lease.firstMonth",
  firstMonthAmount: "lease.firstMonth",
  lastMonthRent: "lease.firstMonth",
  lastMonthAmount: "lease.firstMonth",
  lastMonthDue: "lease.firstMonth",
  noticeAddress: "lease.notices",
  rentPayeeName: "lease.rentPayment",
  rentPaymentAddress: "lease.rentPayment",
  rentPayeePhone: "lease.rentPayment",
  rentPaymentForms: "lease.rentPayment",
  rentPaymentDaysHours: "lease.rentPayment",
};
// Fields that only fill clause variables (clauseFields.js) bring their own place.
PROPERTY.push(...PROPERTY_FIELDS);
LEASE.push(...LEASE_FIELDS);
for (const list of [PROPERTY, LEASE, ACCOUNT, OWNER]) {
  for (const q of list) q.place ||= PLACE_BY_ID[q.id] || PLACE_BY_SECTION[q.section];
}

// The short name a page shows beside an answer ("Property type: Single-family
// house", Taylor, 2026-11-23); the full question is for the forms.
const SHORT_LABELS = {
  propertyType: "Property type",
  unitsInBuilding: "Units in building",
  ownerLivesInBuilding: "Owner lives in building",
  coOwnerResides: "Owner lives here or next door",
  coAdjacentSmall: "Owner's home next door is small",
  unitFloor: "Floor",
  highRise: "Four or more stories (or over 45 ft)",
  completeSprinklers: "Complete sprinkler system",
  county: "County",
  island: "Island",
  associationType: "Association",
  associationApprovesLeases: "Association approves leases",
  condoConversion: "Condo or co-op conversion",
  waterSource: "Water source",
  sewerType: "Sewer type",
  waterFeatures: "Water features",
  parkingTypes: "Parking",
  parkingSpaces: "Parking spaces",
  guestParking: "Guest parking",
  guestParkingTypes: "Guest parking kinds",
  guestParkingWhere: "Guest parking location",
  guestParkingLimits: "Guest parking limits",
  emergencyPhone: "Emergency phone",
  emergencyPhoneTexts: "Emergency phone takes texts",
  rentPayeeName: "Rent paid to",
  rentPaymentAddress: "Where rent is paid",
  rentPayeePhone: "Phone for rent",
  rentPaymentForms: "Payment forms",
  rentPaymentDaysHours: "In-person days and hours",
  enforcesParkingRules: "Parking or towing rules enforced",
  hasYard: "Yard for tenant use",
  ruralLand: "Rural or farm land",
  storage: "On-site storage",
  storageUnitCount: "Storage units",
  tenantControlsThermostat: "Tenant controls thermostat",
  fireplace: "Fireplace or wood stove",
  appliancesProvided: "Appliances provided",
  appliancesListed: "Every appliance listed",
  systemsListed: "Every system listed",
  hasCarpet: "Carpet",
  furnished: "Furnished",
  smartLock: "Smart lock or electronic entry",
  environmentalRestriction: "Recorded environmental restriction",
  drugContamination: "Drug lab or drug-use contamination",
  mold: "Mold or mold testing",
  codeViolations: "Open code violations",
  leadHazardOrder: "Lead hazard order",
  certifiedLeadFree: "Certified lead-free",
  leadServiceLineNotice: "Lead service line notice",
  leadExceedanceNoticeNJ: "Lead exceedance notice",
  leadExceedanceCorrectedNJ: "Exceedance notice old and corrected",
  leadPenaltyCitationNJ: "Lead disclosure penalty citation",
  floodZone: "FEMA flood hazard area",
  belowFloodElevationIN: "Lowest floor at or below 100-year flood elevation",
  floodProneZonePR: "Flood-prone zone",
  floodedRecently: "Flooded in the last 5 years",
  bedBugs: "Bed bugs",
  pestControlContract: "Scheduled pest control contract",
  shoreline: "Shoreline or shoreline right of way",
  nearMilitaryInstallation: "Within 3 miles of a military installation",
  militaryAirZone: "Military air noise or accident zone",
  specialDistrict: "Special or business improvement district",
  groundwaterArea: "Groundwater management area",
  asbestosDisposalSite: "Asbestos disposal site",
  noiseWaiver: "Recorded noise waiver",
  uncoveredSteamRadiators: "Uncovered steam radiators",
  sanitaryCodeVariance: "Sanitary code variance",
  stateSafetyException: "State safety-code exception",
  ureaFormaldehyde: "Urea-formaldehyde materials",
  accessControlledCommunity: "Access-controlled community",
  defectiveDrywall: "Defective drywall",
  nearSchool: "Within 1,000 ft of a school or child care",
  smokingNearby: "Smoking allowed in nearby units",
  localRentalFee: "Local rental registration or inspection fee",
  energyBenchmarking: "Energy benchmarking law",
  programHousing: "Housing programs",
  managerCompany: "Company",
  managerName: "Contact",
  managerPhone: "Phone",
  managerPhoneTexts: "Phone takes texts",
  managerEmail: "Email",
  managerAddress: "Address",
  managerSignsLeases: "Signs leases for you",
  managerLicensed: "Real estate license",
  pmPermitNV: "Nevada property management permit",
  utilities: "Who pays",
  heatingFuel: "Heating fuel",
  electricMeterOutsideUnit: "Electric meter serves areas outside the unit",
  gasMeterOutsideUnit: "Gas meter serves areas outside the unit",
  waterMeterOutsideUnit: "Water meter serves areas outside the unit",
  heatMeterOutsideUnit: "Heat the tenant pays for serves areas outside the unit",
  energyChargeOnBill: "Energy-efficiency charge on the bill",
  sellsOnsitePower: "Sells on-site power to the tenant",
  trashHauling: "Trash removal",
  hasWrittenRules: "Written rules",
  smokingAllowed: "Smoking policy",
  petsAllowed: "Pets allowed",
  smokingAreas: "Smoking areas",
  propertyRulesList: "Rules",
  recyclingElsewhere: "Recycling kept elsewhere",
  landlordCosignsUtility: "You co-sign the utility account",
  hazardousContamination: "Hazardous material contamination",
  habitabilityProblem: "Habitability problem",
  publicCorporationOwned: "Owned by a public facility or housing finance corporation",
  knownContamination: "Contaminated land",
  routineCommonAreaPesticide: "Staff apply pesticide in common areas",
  rentControlExemptionClaimed: "Rent control exemption claimed",
  onsiteManagerOrOffice: "On-site office or manager",
  columbiaAssociation: "Columbia Association covenants",
  indoorAirTestResults: "Indoor air test results received",
  superfundListed: "Superfund site",
  landlordIsDeclarant: "You are the community's declarant",
  seasonal: "Seasonal or vacation rental",
  tenantIsEmployee: "Tenant is your (or your manager's) employee",
  employeeHousingLink: "Housing and the job",
  holdingDeposit: "Holding deposit",
  holdingDepositAmount: "Holding deposit amount",
  utilityDeposit: "Utility deposit",
  firstMonthRent: "First month",
  firstMonthAmount: "First month's rent",
  lastMonthRent: "Last month's rent up front",
  lastMonthAmount: "Last month's rent",
  lastMonthDue: "Last month's rent due",
  parkingAssigned: "Parking spaces assigned",
  parkingSpaceNumbers: "Parking spaces",
  parkingCharged: "Parking charged separately",
  parkingFeePerSpace: "Parking fee per space",
  storageUnitAssigned: "Storage unit",
  firstRentDue: "First month's rent due",
  depositsDue: "Deposits due",
  chargesFees: "Other fees",
  storageUnitFee: "Storage unit fee",
  yardCare: "Yard care",
  snowRemoval: "Snow removal",
  foreclosureUnderway: "Foreclosure under way",
  noticeAddress: "Notice address",
  childUnder6: "Child under 6 living in the rental",
  caresActCovered: "CARES Act property (federally backed mortgage or federal program)",
  federallyBackedMortgage: "Federally backed mortgage",
  legalSubdivision: "Subdivision",
  legalLot: "Lot",
  legalBlock: "Block",
  insideCityLimits: "Inside the city limits",
  fiveOrFewerSingleFamilyCO: "Owns five or fewer single-family rental homes",
  fiveOrFewerUnitsTotalCO: "No more than five rental units in all",
  elderlyOrDisabledHousing: "Reserved for 62+ or people with disabilities",
  mnExemptSetting: "Minnesota exempt setting (housing with services)",
  prRentSubsidy: "Rent subsidy (older adults or veterans)",
  brokerInvolved: "Broker or agent involved",
  contractForDeedCancellation: "Contract for deed cancellation notice",
  homeAddress: "Home address",
  homeState: "Lives in",
  homeIsland: "Island",
  officeAddress: "Principal office",
  officeState: "Principal office state",
  officeIsland: "Principal office island",
  landlordLicensed: "Real estate license",
  landlordLicenseType: "License type",
  landlordLicenseNumber: "License number",
  generalExciseTaxNumber: "Hawaii excise tax number",
  offersTenantPortal: "Online tenant portal",
  rentChanges: "Rent changes during the lease",
  rentSchedule: "Rent changes",
};

// Shown on a page only when the answer is Yes: a No is the ordinary case and
// would only add clutter (every disclosure, and rare situations).
const SHOW_ONLY_WHEN_YES = new Set([
  "condoConversion", "ruralLand", "energyChargeOnBill", "sellsOnsitePower", "landlordCosignsUtility",
  "seasonal", "tenantIsEmployee", "holdingDeposit", "utilityDeposit", "foreclosureUnderway",
  "prRentSubsidy", "brokerInvolved", "contractForDeedCancellation", "pmPermitNV", "mnExemptSetting",
]);
for (const list of [PROPERTY, LEASE, ACCOUNT, OWNER]) {
  for (const q of list) {
    if (SHORT_LABELS[q.id]) q.short = SHORT_LABELS[q.id];
    if (SHOW_ONLY_WHEN_YES.has(q.id) || q.place === "property.disclosures") q.showOnlyWhenYes = true;
  }
}

const CATALOG = { property: PROPERTY, lease: LEASE, account: ACCOUNT, owner: OWNER };

// Whether `question` shows for these states and these answers.
function isVisible(question, states, answers) {
  if (question.states && !question.states.some((s) => states.includes(s))) return false;
  if (question.stateOf && answers?.[`${question.stateOf}Parts`]?.state) return false;
  // `alsoIf`: a second condition a whole card's questions share (the Condominium
  // card shows only for a condo unit), on top of a question's own `showIf`.
  if (question.alsoIf && !isVisible({ showIf: question.alsoIf }, states, answers)) return false;
  if (question.showIf && (!question.showIf.states || question.showIf.states.some((s) => states.includes(s)))) {
    if (question.showIf.isSet) {
      const ids = [].concat(question.showIf.id);
      if (!ids.some((id) => answers?.[id] !== undefined && answers?.[id] !== null && answers?.[id] !== "")) return false;
    } else if (question.showIf.whoPays) {
      const entries = Object.values(answers?.[question.showIf.id] || {});
      if (!entries.some((u) => question.showIf.whoPays.includes(u?.whoPays))) return false;
    } else {
      // `id` may list several answers; any one of them in `in` shows it.
      const values = [].concat(question.showIf.id).flatMap((id) => [].concat(answers?.[id]));
      if (!values.some((v) => question.showIf.in.includes(v))) return false;
    }
  }
  return true;
}

// Whether a visible question still needs an answer.
function isUnanswered(question, answers) {
  if (question.counts === false || question.type === "checkbox") return false;
  const value = answers?.[question.id];
  if (question.type === "pickAny") return !Array.isArray(value) || value.length === 0;
  if (question.type === "utilities") return UTILITY_KINDS.some((u) => !value?.[u.value]?.whoPays);
  if (question.type === "appliances") return false;
  return value === undefined || value === null || value === "";
}

function unansweredQuestions(target, states, answers) {
  return CATALOG[target].filter((q) => isVisible(q, states, answers) && isUnanswered(q, answers));
}

const optionValues = (q) => q.options.map((o) => o.value);

// Validates and normalizes a patch of answers for `target`. Returns
// { facts } or { error }. A null value clears an answer.
// A state's legal limit on an answer, as its reason, or null (2026-11-27):
// `max`/`min` numbers, or `maxMonthsRent` (a cap in months of this lease's
// rent, checked only when the rent is known). A text answer like "8%" is read
// by its first number.
function limitError(q, value, state, { monthlyRent = null } = {}) {
  const limit = q.limits?.[state];
  if (!limit || value === null || value === undefined || value === "") return null;
  const n = typeof value === "number" ? value : Number.parseFloat(String(value).replace(/[^0-9.]+/g, " ").trim());
  if (!Number.isFinite(n)) return null;
  if (limit.max != null && n > limit.max) return limit.why;
  if (limit.min != null && n < limit.min) return limit.why;
  if (limit.maxMonthsRent != null && monthlyRent != null && n > limit.maxMonthsRent * Number(monthlyRent)) return limit.why;
  return null;
}

function validateFacts(target, patch, state = null, context = {}) {
  if (!patch || typeof patch !== "object" || Array.isArray(patch)) return { error: "facts must be an object" };
  const byId = Object.fromEntries(CATALOG[target].map((q) => [q.id, q]));
  const facts = {};
  for (let [id, value] of Object.entries(patch)) {
    const q = byId[id];
    if (!q) return { error: `Unknown question: ${id}` };
    if (value === null) {
      facts[id] = null;
      if (q.type === "address") facts[`${id}Parts`] = null;
      continue;
    }
    const bad = () => ({ error: `Invalid answer for ${id}` });
    switch (q.type) {
      case "yesno":
      case "checkbox":
        if (typeof value !== "boolean") return bad();
        break;
      case "pickOne":
        if (!optionValues(q).includes(value)) return bad();
        break;
      case "state":
        if (!STATE_CODES.includes(value)) return bad();
        break;
      case "pickAny": {
        if (!Array.isArray(value) || !value.every((v) => optionValues(q).includes(v))) return bad();
        const exclusive = q.options.filter((o) => o.exclusive).map((o) => o.value);
        if (value.some((v) => exclusive.includes(v)) && value.length > 1) return bad();
        break;
      }
      case "date":
        if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value) || Number.isNaN(Date.parse(value))) return bad();
        break;
      case "number":
      case "money":
        if (typeof value !== "number" || !Number.isFinite(value) || value < 0) return bad();
        if (limitError(q, value, state, context)) return { error: limitError(q, value, state, context) };
        break;
      // A list added one item at a time (the property's rules, Taylor, 2026-11-28).
      case "list":
        if (!Array.isArray(value) || value.length > 100 || !value.every((v) => typeof v === "string" && v.trim() && v.length <= 1000)) return bad();
        break;
      case "longtext":
      case "text":
        if (typeof value !== "string") return bad();
        if (limitError(q, value, state, context)) return { error: limitError(q, value, state, context) };
        break;
      case "utilities":
        if (typeof value !== "object" || Array.isArray(value)) return bad();
        for (const [kind, entry] of Object.entries(value)) {
          if (!UTILITY_KINDS.some((u) => u.value === kind) || typeof entry !== "object" || entry === null) return bad();
          if (entry.whoPays != null && !UTILITY_WHO_PAYS.some((o) => o.value === entry.whoPays)) return bad();
          if (entry.method != null && !UTILITY_METHODS.some((o) => o.value === entry.method)) return bad();
          // A flat charge's monthly amount (Taylor, 2026-11-28).
          if (entry.flatAmount != null && !(Number.isFinite(Number(entry.flatAmount)) && Number(entry.flatAmount) >= 0)) return bad();
          if (entry.method !== "FLAT") delete entry.flatAmount;
          else if (entry.flatAmount != null) entry.flatAmount = Number(entry.flatAmount);
        }
        break;
      // Each rent change: the date it starts and the new monthly base rent.
      case "rentSchedule":
        if (!Array.isArray(value) || value.length > 20) return bad();
        for (const row of value) {
          if (!row || typeof row !== "object" || typeof row.start !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(row.start) || Number.isNaN(Date.parse(row.start))) return bad();
          if (typeof row.amount !== "number" || !Number.isFinite(row.amount) || row.amount <= 0) return bad();
        }
        value = value.map((r) => ({ start: r.start, amount: Math.round(r.amount * 100) / 100 })).sort((a, b) => a.start.localeCompare(b.start));
        break;
      case "address": {
        const { parts, error } = require("./address").checkParts(value);
        if (error) return { error };
        const line = require("./address").lineOf(parts);
        facts[`${id}Parts`] = line ? parts : null;
        // `fillsState`: the address's state answers that state question too,
        // which then hides (`stateOf`), so it isn't asked twice.
        if (q.fillsState && parts.state && !(q.fillsState in patch)) facts[q.fillsState] = parts.state;
        value = line;
        if (value === null) {
          facts[id] = null;
          continue;
        }
        break;
      }
      case "appliances":
        if (typeof value !== "object" || Array.isArray(value)) return bad();
        for (const [kind, term] of Object.entries(value)) {
          if (!APPLIANCE_KINDS.some((a) => a.value === kind) || !APPLIANCE_TERMS.some((t) => t.value === term)) return bad();
        }
        break;
      default:
        return bad();
    }
    facts[id] = typeof value === "string" ? value.trim() : value;
  }
  return { facts };
}

// Applies a validated patch to stored answers: null removes an answer.
function mergeFacts(existing, patch) {
  const merged = { ...(existing || {}) };
  for (const [id, value] of Object.entries(patch)) {
    if (value === null || value === "") delete merged[id];
    else merged[id] = value;
  }
  return merged;
}

module.exports = {
  limitError,
  CATALOG,
  UTILITY_KINDS,
  UTILITY_WHO_PAYS,
  UTILITY_METHODS,
  APPLIANCE_KINDS,
  APPLIANCE_TERMS,
  STATE_CODES,
  isVisible,
  fitsOwner,
  ownerKindOf,
  unansweredQuestions,
  validateFacts,
  mergeFacts,
};
