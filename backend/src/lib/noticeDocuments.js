// "Give with this notice" (Taylor, 2026-12-18): papers a city requires the
// landlord to hand the tenant along with a lease violation notice. They stay
// separate files, never merged into the court's form, the same way "Give the
// tenant" keeps the lease and its documents apart. The notice page lists
// them with the app's own copy of the city's file, and each delivery records
// whether they went with it. Everything warns; nothing blocks.
//
// Each entry reads its city's code (local research,
// lease-clause-library/local/local-clauses-CO.csv):
//   place     the city as written in the property's address, and its Census
//             GEOID; it applies only inside the city's limits (the property's
//             "insideCityLimits" answer; unanswered counts as inside, the
//             cautious course).
//   requiredFor  which notices the law ties it to: "ALL", or "RENT" (a notice
//             that includes unpaid rent). On any other notice from that city
//             it's offered, not required.
//   shipped   the app's own copies (frontend/public/notice-documents), each
//             with the official file it came from and its SHA-256, checked
//             monthly with the "Give the tenant" copies
//             (scripts/legal-watch/checkShippedDocuments.js); `language` picks
//             the copy for a tenant whose primary language it is.
//   download  the city's own page for the current version.

const NOTICE_DOCUMENTS = [
  {
    id: "eviction-legal-help-notice-boulder",
    state: "CO",
    place: { city: "Boulder", geoid: "0807850", name: "the City of Boulder" },
    title: "Notice of Legal and Rental Assistance for Tenants Facing Eviction",
    what: "The city's notice of the tenant's right to free legal representation and rental assistance, with the text of B.R.C. 12-2-9(a).",
    requiredFor: "ALL",
    why: "Boulder requires this notice with every demand for compliance, demand for possession and notice to quit.",
    citation: "B.R.C. 1981 §§ 12-2-9(a)(2), 12-2-4(a)(1)(I)",
    sourceRows: ["edu-right-to-counsel-notice-boulder"],
    shipped: [
      {
        file: "/notice-documents/boulder-eviction-legal-help-notice-1.pdf",
        name: "Notice of Legal and Rental Assistance for Tenants Facing Eviction (City of Boulder, July 2025), English",
        language: "ENGLISH",
        source: "https://bouldercolorado.gov/media/4766/download?inline",
        sha256: "0a352e0f3151f47e27a67aa38b52168a81a16dcfe58c91c1df1f9b89399a7c65",
      },
    ],
    download: { type: "page", url: "https://bouldercolorado.gov/services/eviction-prevention-and-rental-assistance-services-program", label: "City of Boulder: Eviction Prevention and Rental Assistance Services" },
  },
  {
    id: "tenant-rights-resources-denver",
    state: "CO",
    place: { city: "Denver", geoid: "0820000", name: "the City and County of Denver" },
    title: "Denver Tenant Rights and Resources",
    what: "The city's required notice summarizing tenants' rights and where to get help.",
    requiredFor: "RENT",
    why: "Denver requires its current Tenant Rights and Resources notice whenever a rent demand is served.",
    offeredWhy: "Denver requires it with a rent demand; this notice has none, so it isn't required, but giving it does no harm.",
    citation: "D.R.M.C. § 27-240(b)",
    sourceRows: ["edu-tenant-rights-notice-denver"],
    shipped: [
      {
        file: "/notice-documents/denver-tenant-rights-1.pdf",
        name: "Legally Required Notice: Denver Tenant Rights & Resources (November 2025), English",
        language: "ENGLISH",
        source: "https://www.denvergov.org/files/assets/public/v/1/housing-stability/documents/final-redlines_tenant-rights-and-resource-guide-november-2025.pdf",
        sha256: "1951e7a6ff9d0f670d173a7d5e73a4a174979ab6946391f3d68713e894ca451e",
      },
      {
        file: "/notice-documents/denver-tenant-rights-spanish-1.pdf",
        name: "Notificación requerida por ley: Recursos y derechos de los inquilinos en Denver (November 2025), Spanish",
        language: "SPANISH",
        source: "https://www.denvergov.org/files/assets/public/v/1/housing-stability/documents/tenant-rights-and-resource-guide-nov-2025-spa_1.pdf",
        sha256: "c4337a100638dcd99e746b1c1680e8a92c1f936e9bd2bfdeed8eff925ed9a085",
      },
    ],
    download: { type: "page", url: "https://www.denvergov.org/Government/Agencies-Departments-Offices/Agencies-Departments-Offices-Directory/Business-Licensing/Business-licenses/Residential-rental-property", label: "City and County of Denver: Residential rental property" },
  },
];

const normCity = (c) => String(c || "").toLowerCase().replace(/[^a-z]+/g, " ").trim();

// The documents for a notice on this lease, with the reasons it gives
// (`kind`s, as stored on the notice).
//   [{ id, title, what, citation, required, why, cityLimits, files, download }]
// `cityLimits`: true, false or null (the property's answer). A property the
// landlord says is outside the city gets nothing.
function noticeDocumentsFor(lease, reasons = []) {
  const p = lease?.property;
  if (!p) return [];
  const inside = p.facts?.insideCityLimits;
  const languages = new Set((lease.leaseTenants || []).map((lt) => lt.tenant?.primaryLanguage).filter(Boolean));
  const hasRent = reasons.some((r) => r.kind === "RENT");
  return NOTICE_DOCUMENTS.filter((d) => d.state === p.state && normCity(d.place.city) === normCity(p.city) && inside !== false).map((d) => {
    const required = d.requiredFor === "ALL" || (d.requiredFor === "RENT" && hasRent);
    const files = d.shipped.map((f) => ({ file: f.file, name: f.name, language: f.language, forTenant: f.language === "ENGLISH" || languages.has(f.language) }));
    return {
      id: d.id,
      title: d.title,
      what: d.what,
      citation: d.citation,
      place: d.place.name,
      required,
      why: required ? d.why : d.offeredWhy,
      cityLimits: inside === true ? true : null,
      files,
      download: d.download,
    };
  });
}

// What a delivery said about each document: { [id]: true | false }, only for
// the ones listed for this notice.
function readGiven(body, docs) {
  const given = body && typeof body.documentsGiven === "object" && body.documentsGiven ? body.documentsGiven : {};
  const out = {};
  for (const d of docs) if (given[d.id] === true || given[d.id] === false) out[d.id] = given[d.id];
  return out;
}

module.exports = { NOTICE_DOCUMENTS, noticeDocumentsFor, readGiven };
