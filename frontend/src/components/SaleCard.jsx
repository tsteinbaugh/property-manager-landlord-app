import { useState } from "react";
import { useApi } from "../hooks/useApi";
import { CardFrame } from "./PageSections";
import YesNo from "./YesNo";
import { EducationText } from "./AboutClause";
import { formatDay } from "../lib/dates";
import { AddressBoxes, recordParts, columnsOf, lineOf } from "./AddressFields";

// The property sold with the tenants in place (Taylor, 2026-12-05): the lease
// goes to the buyer. A record beside the lease: the sale date, the buyer, the
// deposits handed over and the notice to the tenants, beside this place's own
// rules. Rent Tracker stops billing at the sale. Everything warns; nothing blocks.

const input = "w-full rounded-lg border border-stone-300 px-3 py-2 text-sm focus:border-emerald-600 focus:outline-none";
const smallButton = "rounded-lg border border-stone-300 px-3 py-1.5 text-sm font-medium text-stone-700 hover:bg-stone-50 disabled:opacity-50";
const LEFT = { soldOn: "the sale date", buyerName: "the buyer", depositsTransferred: "whether the deposits were handed over", tenantNotified: "whether the tenants were told" };

export default function SaleCard({ lease, onSaved }) {
  const api = useApi();
  const s = lease.sale;
  const [form, setForm] = useState(() => ({ ...s, buyerParts: recordParts(s, "buyer", "buyerAddress") }));
  const [error, setError] = useState(null);
  const [busy, setBusy] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  if (!s) return null;
  const set = (k, v) => setForm({ ...form, [k]: v });
  const held = (lease.deposits || []).filter((d) => ["HELD", "TRANSFERRED"].includes(d.status) && Number(d.amountHeld) > 0);

  async function save(patch) {
    setBusy(true);
    setError(null);
    try {
      await api.put(`/api/leases/${lease.id}/sale`, patch);
      onSaved?.();
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }
  const blurSave = (k) => () => (form[k] || null) !== (s[k] || null) && save({ [k]: form[k] || null });
  const date = (k, label) => (
    <label className="block">
      <span className="mb-1 block font-medium text-stone-700">{label}</span>
      <input type="date" value={form[k] || ""} onChange={(e) => set(k, e.target.value)} onBlur={blurSave(k)} className={input} />
    </label>
  );
  const text = (k, label, help) => (
    <label className="block">
      <span className="mb-1 block font-medium text-stone-700">{label}</span>
      <input value={form[k] || ""} onChange={(e) => set(k, e.target.value)} onBlur={blurSave(k)} className={input} />
      {help && <span className="mt-1 block text-xs text-stone-500">{help}</span>}
    </label>
  );

  async function upload(file) {
    setBusy(true);
    setError(null);
    try {
      const { uploadUrl, key } = await api.post(`/api/leases/${lease.id}/sale/upload-url`, { fileName: file.name, contentType: file.type });
      const put = await fetch(uploadUrl, { method: "PUT", headers: { "Content-Type": file.type }, body: file });
      if (!put.ok) throw new Error("Upload to storage failed");
      await api.post(`/api/leases/${lease.id}/sale/confirm`, { key, fileName: file.name });
      onSaved?.();
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }
  async function openFile() {
    try {
      const { downloadUrl } = await api.get(`/api/leases/${lease.id}/sale/download-url`);
      window.open(downloadUrl, "_blank", "noopener,noreferrer");
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <CardFrame id="sale" title="Sale" left={s.left.length} alwaysEditable>
      <p className="text-stone-600">
        The property was sold with this lease in place, so the lease goes to the buyer.
        {s.rentThroughUsed ? ` Rent Tracker bills this lease through ${formatDay(s.rentThroughUsed)}; the rent after that is the buyer's.` : " Rent Tracker stops billing at the sale date."}
      </p>
      {s.left.length > 0 && <p className="text-xs text-amber-800">Still to record: {s.left.map((k) => LEFT[k]).join(", ")}.</p>}
      <div className="grid gap-3 sm:grid-cols-2">
        {date("soldOn", "Date of the sale (closing)")}
        {date("rentThrough", "Last day of rent that's yours")}
        <p className="text-xs text-stone-500 sm:col-span-2">Leave the last day blank to use the day before the sale. Set it if the closing statement splits the month's rent another way.</p>
        {text("buyerName", "Buyer")}
        {text("buyerContact", "Buyer's phone or email")}
        {/* In parts (2026-12-09); saved when focus leaves the address. */}
        <div className="sm:col-span-2" onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && lineOf(form.buyerParts) !== (s.buyerAddress || null) && save(columnsOf(form.buyerParts, "buyer"))}>
          <AddressBoxes label="Buyer's address" value={form.buyerParts} onChange={(p) => set("buyerParts", p)} />
          <span className="mt-1 block text-xs text-stone-500">Where the buyer gets notices, for the tenants and for your records.</span>
        </div>
      </div>

      {held.length > 0 && (
        <div className="space-y-2">
          <p className="font-medium text-stone-700">Were the deposits held under this lease handed over to the buyer?</p>
          <YesNo name="sale-deposits" value={s.depositsTransferred} onChange={(v) => save({ depositsTransferred: v })} />
          <p className="text-xs text-stone-500">A Yes marks them Transferred under Deposits held (No puts them back as held). Read this place's rules below on what the handover needs.</p>
          {s.depositsTransferred === true && date("depositsTransferredOn", "Date handed over")}
        </div>
      )}

      <div className="space-y-2">
        <p className="font-medium text-stone-700">Were the tenants told about the sale and the new owner?</p>
        <YesNo name="sale-notified" value={s.tenantNotified} onChange={(v) => save({ tenantNotified: v })} />
        {s.tenantNotified === true && (
          <div className="grid gap-3 sm:grid-cols-2">
            {date("tenantNotifiedOn", "Date told")}
            {text("tenantNotifiedHow", "How", "Letter, e-mail, a joint letter with the buyer...")}
          </div>
        )}
      </div>

      <div className="space-y-1">
        <p className="font-medium text-stone-700">The notice or the assignment of leases</p>
        {s.hasFile ? (
          <p>
            <button type="button" onClick={openFile} className="text-emerald-700 hover:underline">
              {s.fileName}
            </button>{" "}
            <span className="text-xs text-stone-500">uploaded {formatDay(s.uploadedAt)}</span>
          </p>
        ) : (
          <p className="text-xs text-stone-500">The letter to the tenants, or the closing's assignment of leases and deposits.</p>
        )}
        <label className={`${smallButton} inline-block cursor-pointer`}>
          {s.hasFile ? "Replace the file" : "Upload a file"}
          <input type="file" accept="application/pdf,image/jpeg,image/png" className="hidden" disabled={busy} onChange={(e) => e.target.files[0] && upload(e.target.files[0])} />
        </label>
      </div>

      <label className="block">
        <span className="mb-1 block font-medium text-stone-700">Notes</span>
        <textarea rows={2} value={form.notes || ""} onChange={(e) => set("notes", e.target.value)} onBlur={blurSave("notes")} className={input} />
      </label>

      {(lease.saleEducation || []).length > 0 && (
        <details className="rounded-lg border border-stone-200 p-3">
          <summary className="cursor-pointer font-medium text-stone-800">This place's rules on selling a rented property</summary>
          <div className="mt-2 space-y-3">
            {lease.saleEducation.map((r) => (
              <div key={r.id}>
                <p className="font-medium text-stone-800">{r.title}</p>
                <EducationText text={r.bodyText} />
              </div>
            ))}
          </div>
        </details>
      )}
      {error && <p className="text-red-700">{error}</p>}
      <div className="border-t border-stone-100 pt-3">
        {confirmDelete ? (
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-stone-700">Remove the sale record? Deposits marked Transferred go back to held.</span>
            <button type="button" onClick={() => api.del(`/api/leases/${lease.id}/sale`).then(() => onSaved?.(), (err) => setError(err.message))} className="rounded-lg bg-red-700 px-3 py-1.5 text-sm font-medium text-white hover:bg-red-800">
              Remove
            </button>
            <button type="button" onClick={() => setConfirmDelete(false)} className={smallButton}>
              Keep it
            </button>
          </div>
        ) : (
          <button type="button" onClick={() => setConfirmDelete(true)} className="text-sm text-red-700 hover:underline">
            Recorded by mistake? Remove the sale
          </button>
        )}
      </div>
    </CardFrame>
  );
}
