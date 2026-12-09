// "Give the tenant" (Taylor, 2026-11-28; built 2026-11-30): the documents the
// law has the landlord hand the tenant apart from the lease text, from before
// signing through move-in, worked out for one lease. The list itself is
// `tenantDocumentsData.js` (one entry per document, drawn from the clause
// library's verified rows, each with its citation); this file decides which
// a lease needs:
//   - `clauses`: needed when any of these clauses is on the lease (the app
//     already decides when each applies, so this is the usual way);
//   - `condition`: a rule over the lease's answers (ruleConditions.js); a
//     definite No leaves it off, an unanswered one keeps it on;
//   - `showIf`: a rule that must be a definite Yes (a voucher tenant, a
//     holding deposit taken), for documents most leases never need;
//   - `unlessClauses`: needed only when none of these clauses is on the
//     lease (Minnesota's inspection notice, which its clause gives itself);
//   - `onlyIf`: a situation the app can't check, shown as "Only if ..." with
//     "Doesn't apply" beside it;
//   - none of these: every lease in its places.
// The landlord records each one on the lease (LeaseTenantDocument): the date
// given, or "Doesn't apply" for an onlyIf one, and the signed copy as proof.
// Nothing here holds the PDF.
// Where to get it (Taylor, 2026-11-30, a one-stop list): `shipped` are copies
// of the official files the app serves itself (frontend/public/tenant-documents,
// each with its `source` URL and `sha256`, watched monthly by
// scripts/legal-watch/checkShippedDocuments.js); `download` is the official
// page or file; `propertyDoc` names the file kept on the property
// (propertyDocuments.js), offered with an "Up to date?" check when it was
// uploaded before the lease was made. Nothing is attached to the lease itself.

const { TENANT_DOCUMENTS } = require("./tenantDocumentsData");
const { evaluate } = require("./ruleConditions");
const { templateIdOf } = require("./yourVersions");
const { propertyDocumentCheck } = require("./propertyDocuments");
const { writerFor } = require("./writtenDocuments");

const WHEN = ["EARLIER", "BEFORE_SIGNING", "AT_SIGNING", "AT_MOVE_IN", "LATER"];
const WHEN_ORDER = Object.fromEntries(WHEN.map((w, i) => [w, i]));
const BY_ID = new Map(TENANT_DOCUMENTS.map((d) => [d.id, d]));
// The move-in condition records the app's signed move-in inspection may be
// (Inspections, 2026-12-03). The landlord records it as given with one click;
// the app never decides that its report meets the state's own requirements.
// Left out: forms that aren't the record itself (MI's blank copies, NY's
// offer, MN's notice, NH's receipt, MT's prior charges, WI's notice), and the
// tenant-filled forms (AZ's move-in form, WI's check-in sheet; 2026-12-05):
// there the tenant's move-in form is what's given, not the landlord's record.
// The tenant-filled move-in forms (2026-12-05): the tenant's form card on
// Inspections shows when the tenant returned it, so the item offers to record
// it as given, by a click, never automatically.
const TENANT_FORMS = new Set(["move-in-form-az", "check-in-sheet-wi"]);
const INSPECTION_REPORTS = new Set([
  "premises-condition-statement-ak", "move-in-defect-form-ar", "move-in-condition-report-as",
  "preoccupancy-walkthrough-ct", "move-in-damage-list-ga", "move-in-condition-report-gu", "move-in-inventory-hi",
  "move-in-condition-report-id", "move-in-condition-report-il", "move-in-inventory-ks", "move-in-damage-list-ky",
  "statement-of-condition-ma", "move-in-damage-list-md", "move-in-condition-report-mp", "condition-report-ms",
  "condition-statement-mt", "condition-statement-nd", "move-in-inventory-nv", "move-in-condition-record-ut",
  "move-in-inspection-report-va", "move-in-checklist-wa",
]);

// The documents a lease needs, in the order they're given, each with what the
// landlord recorded. `ctx` is { property, lease, account } as the rules read it;
// `propertyDocs` are the property's kept files (PropertyDocument rows).
function tenantDocumentsFor(lease, ctx, recorded = [], propertyDocs = []) {
  const state = lease?.property?.state;
  if (!state) return [];
  const onLease = new Set((lease.leaseClauses || []).map(templateIdOf).filter(Boolean));
  const byDoc = new Map(recorded.map((r) => [r.documentId, r]));
  const kept = new Map(propertyDocs.map((p) => [p.kind, p]));
  return TENANT_DOCUMENTS.filter((d) => d.states.includes(state))
    .filter((d) => !d.clauses?.length || d.clauses.some((id) => onLease.has(id)))
    // Needed only when none of these clauses is on the lease (a clause that gives the notice itself).
    .filter((d) => !d.unlessClauses?.some((id) => onLease.has(id)))
    .filter((d) => !d.condition || evaluate(d.condition, ctx) !== false)
    .filter((d) => !d.showIf || evaluate(d.showIf, ctx) === true)
    .map((d) => {
      const r = byDoc.get(d.id);
      const writer = writerFor(d.id);
      // A step the law needs before the document does its job (writtenDocuments.js).
      const pending = writer?.pending && !(d.onlyIf && r?.notApplicable) ? writer.pending(r?.writtenAnswers || {}) : null;
      return {
        id: d.id,
        title: d.title,
        what: d.what,
        when: d.when,
        whenNote: d.whenNote || null,
        tenantSigns: !!d.tenantSigns,
        inspectionReport: INSPECTION_REPORTS.has(d.id),
        tenantForm: TENANT_FORMS.has(d.id),
        onlyIf: d.onlyIf || null,
        citation: d.citation || null,
        // No law requires it; the lease's own clause promises it.
        promisedByClause: !d.citation,
        basisNote: d.basisNote || null,
        download: d.download || null,
        shipped: (d.shipped || []).map(({ file, name }) => ({ file, name })),
        propertyDocKind: d.propertyDoc || null,
        propertyDocument: d.propertyDoc ? propertyDocumentCheck(kept.get(d.propertyDoc), lease, r?.propertyDocConfirmedAt) : null,
        // The app can help write it (writtenDocuments.js, 2026-12-05).
        writer: Boolean(writer),
        pending,
        writtenAt: r?.writtenAt ?? null,
        // The version handed over, when it's since been replaced (2026-12-05).
        givenPropertyDocument: r?.propertyDocument ? { fileName: r.propertyDocument.fileName, uploadedAt: r.propertyDocument.uploadedAt, replaced: Boolean(r.propertyDocument.replacedAt) } : null,
        givenOn: r?.givenOn ?? null,
        notApplicable: !!r?.notApplicable,
        notApplicableReason: r?.notApplicableReason ?? null,
        fileName: r?.fileName ?? null,
        uploadedAt: r?.uploadedAt ?? null,
        // "Doesn't apply" counts once its reason is written (Taylor, 2026-11-30).
        done: !!((r?.givenOn && !pending) || (d.onlyIf && r?.notApplicable && r?.notApplicableReason)),
      };
    })
    .sort((a, b) => WHEN_ORDER[a.when] - WHEN_ORDER[b.when] || a.title.localeCompare(b.title));
}

module.exports = { tenantDocumentsFor, TENANT_DOCUMENT_BY_ID: BY_ID, WHEN, INSPECTION_REPORTS, TENANT_FORMS };
