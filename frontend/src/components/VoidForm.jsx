import { useState } from "react";

// Voiding asks why, on a payment, a deposit or a receipt (Taylor, 2026-12-15):
// the record is kept, marked void. `onVoid(reason)` throws to show an error.
export default function VoidForm({ help, button = "Void it", onVoid, onCancel }) {
  const [reason, setReason] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(null);
  async function submit() {
    setBusy(true);
    setError(null);
    try {
      await onVoid(reason);
    } catch (e) {
      setError(e.message);
      setBusy(false);
    }
  }
  return (
    <div className="space-y-2 whitespace-normal text-left text-sm">
      <label className="block">
        <span className="mb-1 block text-xs font-medium text-stone-700">Why is it void?</span>
        <input value={reason} onChange={(e) => setReason(e.target.value)} className="w-full rounded-lg border border-stone-300 px-2 py-1.5 text-sm focus:border-emerald-600 focus:outline-none" />
        <span className="mt-1 block text-xs text-stone-500">{help}</span>
      </label>
      {error && <p className="text-red-700">{error}</p>}
      <div className="flex gap-2">
        <button type="button" onClick={submit} disabled={busy || !reason.trim()} className="rounded-lg bg-emerald-700 px-3 py-1.5 text-xs font-medium text-white hover:bg-emerald-800 disabled:opacity-50">
          {busy ? "Voiding..." : button}
        </button>
        <button type="button" onClick={onCancel} className="rounded-lg border border-stone-300 bg-white px-3 py-1.5 text-xs font-medium text-stone-700 hover:bg-stone-50">
          Cancel
        </button>
      </div>
    </div>
  );
}
