import { useEffect, useRef, useState } from "react";
import { CardFrame } from "./PageSections";
import WrittenDocument from "./WrittenDocument";

// "Give the tenant" (Taylor, 2026-11-28; built 2026-11-30): the documents the
// law has the landlord hand the tenant apart from the lease, worked out by the
// backend from this lease's clauses and answers (tenantDocuments.js). Each is
// recorded with the date given (or "Doesn't apply" for an "Only if" one) and
// its signed copy. Stays editable on a locked or signed lease.
// A document the law wants "before signing" is handed over at the signing,
// before anyone signs (Taylor, 2026-11-30), so it's listed with the signing;
// only one the law ties to an earlier step has its own group.
// A one-stop list (Taylor, 2026-11-30): each item links the official version
// to download where there is one, and the file kept on the property (with an
// "Up to date?" check on a file uploaded before this lease was made).
const GROUPS = [
  ["EARLIER", ["EARLIER"], "Before the signing: with the application, the offer or a deposit"],
  ["SIGNING", ["BEFORE_SIGNING", "AT_SIGNING"], "At the signing"],
  ["AT_MOVE_IN", ["AT_MOVE_IN"], "At move-in"],
  ["LATER", ["LATER"], "After move-in"],
];
const FILE_TYPES = ["application/pdf", "image/jpeg", "image/png"];

const day = (d) => (d ? String(d).slice(0, 10) : "");

// Why a document doesn't apply (Taylor, 2026-11-30): written down so the
// landlord can show it wasn't needed; the item counts as done once it's there.
function Reason({ value, disabled, onSave }) {
  const [v, setV] = useState(value);
  useEffect(() => setV(value), [value]);
  return (
    <label className="block space-y-1">
      <span className="text-stone-700">Why it doesn't apply</span>
      <textarea
        rows={2}
        value={v}
        disabled={disabled}
        onChange={(e) => setV(e.target.value)}
        onBlur={() => v.trim() !== value && onSave(v.trim())}
        className="w-full rounded-lg border border-stone-300 px-2 py-1 text-sm focus:border-emerald-600 focus:outline-none"
      />
      {!value && <span className="text-xs text-amber-700">Still counts as left until you say why.</span>}
    </label>
  );
}

// Saved when the field is left, so a date typed digit by digit isn't saved half-typed.
function GivenOn({ value, disabled, onSave }) {
  const [v, setV] = useState(value);
  useEffect(() => setV(value), [value]);
  const commit = () => {
    if (v === value) return;
    if (v && !/^(19|20)\d\d-\d\d-\d\d$/.test(v)) return setV(value);
    onSave(v);
  };
  return (
    <input
      type="date"
      value={v}
      disabled={disabled}
      onChange={(e) => setV(e.target.value)}
      onBlur={commit}
      onKeyDown={(e) => e.key === "Enter" && commit()}
      className="rounded-lg border border-stone-300 px-2 py-1 text-sm focus:border-emerald-600 focus:outline-none"
    />
  );
}

const shownDate = (iso) => new Date(iso).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });

// The file kept on the property for this document. One uploaded before this
// lease was made asks "Up to date?" until it's acknowledged or replaced; once
// the document is given, the question is moot.
function KeptFile({ d, onView, onViewGiven, onConfirm, onReplace, busy, propertyId }) {
  const f = d.propertyDocument;
  const g = d.givenPropertyDocument;
  if (!f)
    return (
      <p className="text-stone-600">
        Keep it on the property once and it's here for every lease:{" "}
        <a href={`/properties/${propertyId}#${d.propertyDocKind === "ASSOCIATION" ? "association" : "disclosures"}`} className="text-emerald-700 hover:underline">
          upload it on the property page
        </a>
        .
      </p>
    );
  return (
    <div className="space-y-1">
      <p className="flex flex-wrap items-center gap-3">
        <span className="text-stone-700">
          From the property: {f.fileName}, uploaded {shownDate(f.uploadedAt)}
        </span>
        <button type="button" onClick={onView} className="text-emerald-700 hover:underline">
          Download
        </button>
      </p>
      {g?.replaced && (
        <p className="flex flex-wrap items-center gap-3">
          <span className="text-stone-600">
            Given to the tenants: {g.fileName}, uploaded {shownDate(g.uploadedAt)} (since replaced on the property)
          </span>
          <button type="button" onClick={onViewGiven} className="text-emerald-700 hover:underline">
            Download
          </button>
        </p>
      )}
      {f.needsCheck && !d.givenOn && (
        <div className="flex flex-wrap items-center gap-3 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2">
          <span className="text-amber-900">Up to date? It was uploaded before this lease was made.</span>
          <button type="button" disabled={busy} onClick={onConfirm} className="rounded-lg bg-emerald-700 px-3 py-1 text-sm font-medium text-white hover:bg-emerald-800 disabled:opacity-50">
            Acknowledge
          </button>
          <button type="button" disabled={busy} onClick={onReplace} className="rounded-lg border border-stone-300 bg-white px-3 py-1 text-sm hover:bg-stone-50 disabled:opacity-50">
            Replace
          </button>
        </div>
      )}
    </div>
  );
}

// The day a tenant-filled form was handed over isn't known from its return;
// offer the lease's start (when these are given) unless it came back earlier.
const fmtDay = (v) => {
  const [y, m, dd] = String(v).slice(0, 10).split("-").map(Number);
  return new Date(y, m - 1, dd).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });
};
function givenGuess(lease, returnedOn) {
  const back = returnedOn.slice(0, 10);
  const start = lease.startDate ? lease.startDate.slice(0, 10) : null;
  return start && start <= back ? start : back;
}

export default function TenantDocumentsCard({ api, lease, onChange, moveIn = null, tenantForm = null }) {
  const docs = lease.tenantDocuments || [];
  const [busy, setBusy] = useState(null);
  const [error, setError] = useState(null);
  const fileRef = useRef(null);
  const [uploadFor, setUploadFor] = useState(null);
  const left = docs.filter((d) => !d.done).length;

  async function run(id, fn) {
    setBusy(id);
    setError(null);
    try {
      await fn();
      await onChange();
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(null);
    }
  }
  const propertyBase = `/api/properties/${lease.propertyId}/documents`;
  async function openUrl(path) {
    setError(null);
    try {
      const { downloadUrl } = await api.get(path);
      window.open(downloadUrl, "_blank", "noopener,noreferrer");
    } catch (err) {
      setError(err.message);
    }
  }
  const save = (d, body) => run(d.id, () => api.put(`/api/leases/${lease.id}/tenant-documents/${d.id}`, body));

  async function handleFile(e) {
    const file = e.target.files[0];
    e.target.value = "";
    const d = uploadFor;
    if (!file || !d) return;
    if (!FILE_TYPES.includes(file.type)) return setError("Only PDF, JPEG, or PNG files are supported.");
    // Replacing the property's file goes to the property, for every lease there.
    const base = d.replacing ? `${propertyBase}/${d.propertyDocKind}` : `/api/leases/${lease.id}/tenant-documents/${d.id}`;
    await run(d.id, async () => {
      const { uploadUrl, key } = await api.post(`${base}/upload-url`, { fileName: file.name, contentType: file.type });
      const put = await fetch(uploadUrl, { method: "PUT", headers: { "Content-Type": file.type }, body: file });
      if (!put.ok) throw new Error("Upload to storage failed");
      await api.post(`${base}/confirm`, { key, fileName: file.name });
    });
  }

  const view = (d) => openUrl(`/api/leases/${lease.id}/tenant-documents/${d.id}/download-url`);

  const groups = GROUPS.map(([key, whens, label]) => [key, label, docs.filter((d) => whens.includes(d.when))]).filter(([, , list]) => list.length);

  return (
    <CardFrame
      id="give-tenant"
      title="Documents to give the tenant"
      left={left}
      alwaysEditable
      note="What the law has you hand the tenant apart from the lease, worked out from this lease's clauses and answers. Record the date you gave each one, and upload the signed copy or receipt as proof."
    >
      <input ref={fileRef} type="file" accept=".pdf,.jpg,.jpeg,.png" className="hidden" onChange={handleFile} />
      {error && <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-red-700">{error}</p>}
      {docs.length === 0 && <p className="text-stone-600">Nothing to give the tenant apart from the lease, from what this lease has now.</p>}
      {groups.map(([key, label, list]) => (
        <div key={key} className="space-y-2">
          <h4 className="font-semibold text-stone-800">{label}</h4>
          <ul className="divide-y divide-stone-100">
            {list.map((d) => (
              <li key={d.id} id={`give-tenant-${d.id}`} className="scroll-mt-24 space-y-1 py-2">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <p className="font-medium text-stone-800">
                    {d.done ? "✓ " : ""}
                    {d.title}
                  </p>
                  {d.done && <span className="text-xs text-emerald-700">{d.notApplicable && !d.givenOn ? `Doesn't apply: ${d.notApplicableReason}` : `Given ${new Date(day(d.givenOn) + "T00:00:00Z").toLocaleDateString("en-US", { timeZone: "UTC", month: "long", day: "numeric", year: "numeric" })}`}</span>}
                </div>
                <p className="text-stone-600">{d.what}</p>
                {d.when === "BEFORE_SIGNING" && <p className="font-medium text-stone-700">Hand it over before anyone signs.</p>}
                {d.whenNote && <p className="text-stone-600">{d.whenNote}</p>}
                {d.onlyIf && <p className="text-stone-600">Only if {d.onlyIf}</p>}
                {d.pending && <p className="rounded border border-amber-200 bg-amber-50 px-3 py-2 text-amber-900">{d.pending}</p>}
                {d.shipped?.map((f) => (
                  <p key={f.file}>
                    <a href={f.file} target="_blank" rel="noopener noreferrer" className="font-medium text-emerald-700 hover:underline">
                      Download: {f.name}
                    </a>
                  </p>
                ))}
                {d.download && (
                  <p className="text-xs">
                    <a href={d.download.url} target="_blank" rel="noopener noreferrer" className="text-emerald-700 hover:underline">
                      {d.shipped?.length ? "Official source" : "Get it"}: {d.download.label}
                    </a>
                  </p>
                )}
                {d.propertyDocKind && <KeptFile d={d} onView={() => openUrl(`/api/leases/${lease.id}/tenant-documents/${d.id}/property-file-url`)} onViewGiven={() => openUrl(`/api/leases/${lease.id}/tenant-documents/${d.id}/property-file-url?given=1`)} busy={busy === d.id} onConfirm={() => run(d.id, () => api.post(`/api/leases/${lease.id}/tenant-documents/${d.id}/confirm-property-file`))} onReplace={() => { setUploadFor({ ...d, replacing: true }); fileRef.current?.click(); }} propertyId={lease.propertyId} />}
                {d.writer && <WrittenDocument api={api} leaseId={lease.id} documentId={d.id} writtenAt={d.writtenAt} onMade={onChange} onSaved={onChange} />}
                <p className="text-xs text-stone-500">{d.citation || d.basisNote || "A clause on this lease promises it; no law requires it."}</p>
                {d.tenantForm && !d.givenOn && (
                  tenantForm?.givenForReviewOn ? (
                    <p className="flex flex-wrap items-center gap-2 text-stone-700">
                      <span>The tenant returned their form on {fmtDay(tenantForm.givenForReviewOn)} (Inspections), so you gave it to them.</span>
                      <button type="button" disabled={busy === d.id} onClick={() => save(d, { givenOn: givenGuess(lease, tenantForm.givenForReviewOn) })} className="text-emerald-700 hover:underline disabled:opacity-50">
                        Record it as given {fmtDay(givenGuess(lease, tenantForm.givenForReviewOn))}
                      </button>
                      <span className="text-xs text-stone-500">Change the date below if you gave it another day.</span>
                    </p>
                  ) : (
                    <p className="text-stone-600">
                      The tenant fills it in on the{" "}
                      <a href="#inspection-tenant-form" className="text-emerald-800 underline">
                        tenant's move-in form
                      </a>{" "}
                      under Inspections.
                    </p>
                  )
                )}
                {d.inspectionReport && !d.givenOn && (
                  moveIn?.signed ? (
                    <p className="flex flex-wrap items-center gap-2 text-stone-700">
                      <span>The signed move-in inspection is on the Inspections card. If it's what you gave the tenant for this:</span>
                      <button type="button" disabled={busy === d.id} onClick={() => save(d, { givenOn: new Date(moveIn.signedUploadedAt).toLocaleDateString("en-CA") })} className="text-emerald-700 hover:underline disabled:opacity-50">
                        Record it as given {new Date(moveIn.signedUploadedAt).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}
                      </button>
                    </p>
                  ) : (
                    <p className="text-stone-600">
                      The move-in inspection under{" "}
                      <a href="#inspection-move-in" className="text-emerald-800 underline">
                        Inspections
                      </a>{" "}
                      makes a report the tenant signs.
                    </p>
                  )
                )}
                <div className="flex flex-wrap items-center gap-4 pt-1">
                  <label className="flex items-center gap-2">
                    <span className="text-stone-700">Given on</span>
                    <GivenOn value={day(d.givenOn)} disabled={busy === d.id} onSave={(v) => save(d, { givenOn: v || null, ...(v && d.notApplicable ? { notApplicable: false } : {}) })} />
                  </label>
                  {d.onlyIf && !d.givenOn && (
                    <label className="flex items-center gap-2 text-stone-700">
                      <input type="checkbox" checked={d.notApplicable} disabled={busy === d.id} onChange={(e) => save(d, { notApplicable: e.target.checked })} />
                      Doesn't apply to this lease
                    </label>
                  )}
                  {d.fileName ? (
                    <span className="flex items-center gap-3">
                      <button type="button" onClick={() => view(d)} className="text-emerald-700 hover:underline">
                        View {d.tenantSigns ? "signed copy" : "proof"}
                      </button>
                      <button type="button" disabled={busy === d.id} onClick={() => run(d.id, () => api.del(`/api/leases/${lease.id}/tenant-documents/${d.id}/file`))} className="text-red-600 hover:underline">
                        Remove
                      </button>
                    </span>
                  ) : (
                    <button
                      type="button"
                      disabled={busy === d.id}
                      onClick={() => {
                        setUploadFor(d);
                        fileRef.current?.click();
                      }}
                      className="text-emerald-700 hover:underline disabled:opacity-50"
                    >
                      {busy === d.id ? "Working..." : d.tenantSigns ? "Upload the signed copy" : "Upload proof"}
                    </button>
                  )}
                </div>
                {d.onlyIf && d.notApplicable && !d.givenOn && (
                  <Reason value={d.notApplicableReason || ""} disabled={busy === d.id} onSave={(v) => save(d, { notApplicableReason: v })} />
                )}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </CardFrame>
  );
}
