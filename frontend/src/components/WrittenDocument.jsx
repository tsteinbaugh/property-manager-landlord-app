import { useState } from "react";
import YesNo from "./YesNo";

const input = "w-full rounded-lg border border-stone-300 px-3 py-2 text-sm focus:border-emerald-600 focus:outline-none";
const smallButton = "rounded-lg border border-stone-300 px-3 py-1.5 text-sm font-medium text-stone-700 hover:bg-stone-50 disabled:opacity-50";

// Help writing a document the law has the landlord write (2026-12-05): the
// statute's questions, a preview, and the PDF to print and sign. The answers
// are kept on the lease's record of this document.
export default function WrittenDocument({ api, leaseId, documentId, writtenAt, onMade, onSaved }) {
  const base = `/api/leases/${leaseId}/tenant-documents/${documentId}/written`;
  const [view, setView] = useState(null);
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(null);
  const [draft, setDraft] = useState({});

  async function load() {
    setError(null);
    try {
      const v = await api.get(base);
      setView(v);
      setDraft(v.answers);
      setOpen(true);
    } catch (err) {
      setError(err.message);
    }
  }
  async function save(patch) {
    setError(null);
    try {
      const v = await api.put(base, patch);
      setView(v);
      setDraft(v.answers);
      // The lease page's line for a step still to do (Michigan's e-mail reply).
      if ((v.pending || null) !== (view?.pending || null)) onSaved?.();
    } catch (err) {
      setError(err.message);
    }
  }
  async function makePdf() {
    setBusy(true);
    setError(null);
    try {
      const { downloadUrl } = await api.post(`${base}/pdf`, { timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone });
      window.open(downloadUrl, "_blank", "noopener,noreferrer");
      onMade?.();
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }
  async function openLast() {
    try {
      const { downloadUrl } = await api.get(`${base}/pdf-url`);
      window.open(downloadUrl, "_blank", "noopener,noreferrer");
    } catch (err) {
      setError(err.message);
    }
  }

  if (!open) {
    return (
      <div className="flex flex-wrap items-center gap-3">
        <button type="button" onClick={load} className={smallButton}>
          Write it here
        </button>
        {writtenAt && (
          <button type="button" onClick={openLast} className="text-emerald-700 hover:underline">
            Open the one made {new Date(writtenAt).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}
          </button>
        )}
        {error && <span className="text-red-700">{error}</span>}
      </div>
    );
  }
  return (
    <div className="space-y-3 rounded-lg border border-stone-200 bg-stone-50 p-3">
      <p className="font-medium text-stone-800">{view.title}</p>
      {view.fromClause && (
        <p className="text-stone-600">
          The law keeps this out of the lease, so the lease's "{view.fromClause}" clause prints here as its own document to sign. Change its text or answers in the Lease Builder.
        </p>
      )}
      {view.questions
        .filter((q) => q.shown)
        .map((q) =>
          q.type === "yesno" ? (
            <div key={q.key}>
              <p className="mb-1 font-medium text-stone-700">{q.label}</p>
              <YesNo name={`${documentId}-${q.key}`} value={view.answers[q.key] ?? null} onChange={(v) => save({ [q.key]: v })} />
              {q.help && <p className="mt-1 text-xs text-stone-500">{q.help}</p>}
            </div>
          ) : (
            <label key={q.key} className="block">
              <span className="mb-1 block font-medium text-stone-700">{q.label}</span>
              <textarea rows={2} value={draft[q.key] || ""} onChange={(e) => setDraft({ ...draft, [q.key]: e.target.value })} onBlur={() => (draft[q.key] || null) !== (view.answers[q.key] || null) && save({ [q.key]: draft[q.key] || null })} className={input} />
              {q.help && <span className="mt-1 block text-xs text-stone-500">{q.help}</span>}
            </label>
          ),
        )}
      {view.warnings.map((w) => (
        <p key={w} className="rounded border border-amber-200 bg-amber-50 px-3 py-2 text-amber-900">
          {w}
        </p>
      ))}
      <details className="rounded border border-stone-200 bg-white p-3">
        <summary className="cursor-pointer text-stone-700">Preview the text</summary>
        <div className="mt-2 space-y-2">
          {view.paragraphs.map((p, i) =>
            p.heading ? (
              <p key={i} className="font-semibold text-stone-800">
                {p.heading}
              </p>
            ) : (
              <p key={i} className={`whitespace-pre-wrap ${p.bold ? "font-bold" : ""}`}>
                {p.text}
              </p>
            ),
          )}
        </div>
      </details>
      {error && <p className="text-red-700">{error}</p>}
      <div className="flex flex-wrap items-center gap-3">
        <button type="button" disabled={busy || view.left.length > 0 || Boolean(view.blocked)} onClick={makePdf} className="rounded-lg bg-emerald-700 px-3 py-2 text-sm font-medium text-white hover:bg-emerald-800 disabled:opacity-50">
          {busy ? "Making…" : "Make the PDF to print and sign"}
        </button>
        {view.left.length > 0 && <span className="text-xs text-amber-800">{view.left.length} left to answer</span>}
        <button type="button" onClick={() => setOpen(false)} className="text-sm text-stone-500 hover:underline">
          Close
        </button>
      </div>
      <p className="text-xs text-stone-500">After everyone signs, record it as given and upload the signed copy here.</p>
    </div>
  );
}
