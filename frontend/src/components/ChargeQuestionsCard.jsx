import { useState } from "react";
import { useApi } from "../hooks/useApi";
import { CardFrame } from "./PageSections";
import { formatLocalDay } from "../lib/dates";

// The tenants' questions about charges (tenant portal part 6, 2026-12-09):
// asked in the portal about a rent period, a repair charge or a deposit
// statement line, answered here. The household sees the answer. Answering
// changes nothing in the books: record a payment or a correction where it
// belongs (Rent Tracker, the repair's request, the Settlement card).
function Question({ lease, q, onChange }) {
  const api = useApi();
  const [editing, setEditing] = useState(!q.answer);
  const [text, setText] = useState(q.answer || "");
  const [error, setError] = useState(null);
  async function save() {
    setError(null);
    try {
      onChange(await api.put(`/api/leases/${lease.id}/charge-questions/${q.id}/answer`, { answer: text }));
      setEditing(false);
    } catch (e) {
      setError(e.message);
    }
  }
  return (
    <div className={`space-y-2 rounded-lg border p-3 ${q.answer ? "border-stone-200" : "border-amber-300 bg-amber-50/50"}`}>
      <p className="text-xs text-stone-500">{q.label}</p>
      <p className="text-stone-800 [overflow-wrap:anywhere]">
        <span className="font-medium">
          {q.askedBy ? `Tenant (${q.askedBy})` : "Tenant"}, {formatLocalDay(q.askedAt)}:
        </span>{" "}
        {q.question}
      </p>
      {q.answer && !editing && (
        <div className="flex flex-wrap items-start justify-between gap-2">
          <p className="text-emerald-900 [overflow-wrap:anywhere]">
            <span className="font-medium">Your answer, {formatLocalDay(q.answeredAt)}:</span> {q.answer}
          </p>
          <button type="button" onClick={() => setEditing(true)} className="text-sm text-stone-500 hover:underline">
            Correct it
          </button>
        </div>
      )}
      {editing && (
        <div className="space-y-2">
          <textarea rows={2} value={text} onChange={(e) => setText(e.target.value)} aria-label="Your answer" className="w-full rounded-lg border border-stone-300 px-3 py-2 text-sm focus:border-emerald-600 focus:outline-none" />
          <div className="flex gap-2">
            <button type="button" disabled={!text.trim()} onClick={save} className="rounded-lg bg-emerald-700 px-3 py-1.5 text-sm font-medium text-white hover:bg-emerald-800 disabled:opacity-50">
              {q.answer ? "Save the answer" : "Answer"}
            </button>
            {q.answer && (
              <button type="button" onClick={() => { setText(q.answer); setEditing(false); }} className="text-sm text-stone-500 hover:underline">
                Cancel
              </button>
            )}
          </div>
        </div>
      )}
      {error && <p className="text-red-700">{error}</p>}
    </div>
  );
}

export default function ChargeQuestionsCard({ lease, questions, onChange }) {
  const open = questions.filter((q) => !q.answer);
  const answered = questions.filter((q) => q.answer);
  return (
    <CardFrame id="charge-questions" title="Questions from the tenants" left={open.length} alwaysEditable>
      <p className="text-stone-600">Asked in the tenant portal about a charge. The tenants see your answer. Answering changes nothing in the books: record a payment or correction where it belongs.</p>
      <div className="space-y-2">
        {[...open, ...answered].map((q) => (
          <Question key={q.id} lease={lease} q={q} onChange={onChange} />
        ))}
      </div>
    </CardFrame>
  );
}
