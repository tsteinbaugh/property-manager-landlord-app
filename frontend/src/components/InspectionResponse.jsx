import { useState } from "react";
import { formatDay } from "../lib/dates";
import { photoDateLabel } from "../lib/photoTime";

// Inspection responses (Taylor, 2026-12-05; backend lib/inspectionResponses.js):
// one set of ratings and photos; the other party marks each item true and
// accurate or disputes it (a note, a photo if they have one) and adds what was
// missed; the party who filled it in answers each addition. Until the tenant
// portal exists, the landlord enters the tenant's part.

const input = "w-full rounded-lg border border-stone-300 px-3 py-2 text-sm focus:border-emerald-600 focus:outline-none";
const smallButton = "rounded-lg border border-stone-300 px-3 py-1.5 text-sm font-medium text-stone-700 hover:bg-stone-50 disabled:opacity-50";
const PARTY = { LANDLORD: "Landlord", TENANT: "Tenant" };
const CONDITIONS = [["GOOD", "Good"], ["FAIR", "Fair"], ["POOR", "Poor"], ["MISSING", "Missing"], ["DAMAGED", "Damaged"]];
const today = () => new Date().toISOString().slice(0, 10);

// Who answers this item now, if anyone: the responder answers the original
// items during the response; the party who filled it in answers additions during the reply.
export function answererFor(item, response) {
  if (!response) return null;
  if (!item.addedBy && response.phase === "response") return response.responder;
  if (item.addedBy && response.phase === "reply") return response.filledBy;
  return null;
}

function Photos({ media, onDelete }) {
  if (!media?.length) return null;
  return (
    <div className="flex flex-wrap gap-2">
      {media.map((m) => (
        <div key={m.id} className="relative">
          <a href={m.url} target="_blank" rel="noreferrer">
            {m.contentType.startsWith("image/") && !m.contentType.includes("hei") ? <img src={m.url} alt={m.fileName} className="h-20 w-20 rounded-lg border border-stone-200 object-cover" /> : <span className="flex h-20 w-20 items-center justify-center rounded-lg border border-stone-200 p-1 text-center text-xs text-emerald-800 underline">{m.fileName}</span>}
          </a>
          {photoDateLabel(m) && <p className="mt-0.5 max-w-20 text-[11px] leading-tight text-stone-500">{photoDateLabel(m)}</p>}
          {onDelete && (
            <button type="button" onClick={() => onDelete(m)} aria-label={`Delete ${m.fileName}`} className="absolute -right-2 -top-2 h-6 w-6 rounded-full border border-stone-300 bg-white text-xs text-stone-600 shadow hover:text-red-700">
              ✕
            </button>
          )}
        </div>
      ))}
    </div>
  );
}

function PhotoButton({ label, busy, onFiles }) {
  return (
    <label className={`${smallButton} inline-block cursor-pointer ${busy ? "pointer-events-none opacity-50" : ""}`}>
      {busy ? "Uploading…" : label}
      <input type="file" accept="image/*,video/*" multiple className="hidden" disabled={busy} onChange={(e) => { const files = [...e.target.files]; e.target.value = ""; if (files.length) onFiles(files); }} />
    </label>
  );
}

// Under each item: the answers given, and the controls for whoever answers it now.
export function ItemReviews({ item, response, call, uploadReview, uploading }) {
  const party = answererFor(item, response);
  const mine = party ? item.reviews?.find((r) => r.party === party) : null;
  const [disputing, setDisputing] = useState(false);
  const [note, setNote] = useState(mine?.note || "");
  const others = (item.reviews || []).filter((r) => r !== mine);

  return (
    <div className="space-y-1">
      {others.map((r) => (
        <div key={r.id} className={`rounded-lg px-3 py-2 ${r.verdict === "DISPUTED" ? "bg-red-50 text-red-900" : "bg-emerald-50 text-emerald-900"}`}>
          <p>
            <span className="font-medium">{PARTY[r.party]}:</span> {r.verdict === "DISPUTED" ? `disputes: ${r.note}` : "true and accurate"}
          </p>
          <Photos media={r.media} />
        </div>
      ))}
      {party && (
        <div className="space-y-2 rounded-lg border border-stone-200 px-3 py-2">
          <p className="text-xs font-medium text-stone-600">{PARTY[party]}'s answer{party === "TENANT" ? " (you're entering it for the tenant)" : ""}</p>
          <div className="flex flex-wrap gap-2">
            <button type="button" onClick={() => { setDisputing(false); call("PUT", `review/items/${item.id}`, { verdict: "ACCURATE" }); }} className={`rounded-lg border px-3 py-1.5 text-sm font-medium ${mine?.verdict === "ACCURATE" ? "border-emerald-600 bg-emerald-600 text-white" : "border-stone-300 text-stone-700 hover:bg-stone-50"}`}>
              True and accurate
            </button>
            <button type="button" onClick={() => setDisputing(true)} className={`rounded-lg border px-3 py-1.5 text-sm font-medium ${mine?.verdict === "DISPUTED" ? "border-red-700 bg-red-700 text-white" : "border-stone-300 text-stone-700 hover:bg-stone-50"}`}>
              Dispute
            </button>
            {mine && (
              <button type="button" onClick={() => { setDisputing(false); setNote(""); call("PUT", `review/items/${item.id}`, { verdict: null }); }} className="text-sm text-stone-500 hover:underline">
                Clear
              </button>
            )}
          </div>
          {mine?.verdict === "ACCURATE" && !disputing && (
            <div className="space-y-2">
              <PhotoButton label="Add a photo" busy={uploading === mine.id} onFiles={(files) => uploadReview(files, { reviewId: mine.id })} />
              <Photos media={mine.media} onDelete={(m) => call("DELETE", `review/media/${m.id}`)} />
            </div>
          )}
          {(disputing || mine?.verdict === "DISPUTED") && (
            <div className="space-y-2">
              <label className="block">
                <span className="mb-1 block text-stone-700">What's wrong</span>
                <textarea rows={2} value={note} onChange={(e) => setNote(e.target.value)} className={input} />
              </label>
              <div className="flex flex-wrap items-center gap-2">
                <button type="button" disabled={!note.trim()} onClick={() => call("PUT", `review/items/${item.id}`, { verdict: "DISPUTED", note })} className={smallButton}>
                  Save the dispute
                </button>
                {mine?.verdict === "DISPUTED" && <PhotoButton label="Add a photo" busy={uploading === mine.id} onFiles={(files) => uploadReview(files, { reviewId: mine.id })} />}
              </div>
              {mine?.verdict === "DISPUTED" && <Photos media={mine.media} onDelete={(m) => call("DELETE", `review/media/${m.id}`)} />}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function AddAddition({ rooms, call }) {
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ room: "", name: "", condition: "", note: "" });
  if (!open) {
    return (
      <button type="button" onClick={() => setOpen(true)} className={smallButton}>
        Add something that was missed
      </button>
    );
  }
  return (
    <div className="space-y-2 rounded-lg border border-stone-200 p-3">
      <div className="grid gap-2 sm:grid-cols-2">
        <label className="block">
          <span className="mb-1 block text-stone-700">Room</span>
          <input list="response-rooms" value={form.room} onChange={(e) => setForm({ ...form, room: e.target.value })} className={input} />
          <datalist id="response-rooms">{rooms.map((r) => <option key={r} value={r} />)}</datalist>
        </label>
        <label className="block">
          <span className="mb-1 block text-stone-700">What it is</span>
          <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className={input} />
        </label>
      </div>
      <div className="flex flex-wrap gap-1">
        {CONDITIONS.map(([v, l]) => (
          <button key={v} type="button" onClick={() => setForm({ ...form, condition: form.condition === v ? "" : v })} className={`rounded-lg border px-2.5 py-1 text-sm ${form.condition === v ? "border-stone-700 bg-stone-700 text-white" : "border-stone-300 text-stone-700"}`}>
            {l}
          </button>
        ))}
      </div>
      <label className="block">
        <span className="mb-1 block text-stone-700">Note</span>
        <textarea rows={2} value={form.note} onChange={(e) => setForm({ ...form, note: e.target.value })} className={input} />
      </label>
      <div className="flex flex-wrap gap-2">
        <button type="button" disabled={!form.room.trim() || !form.name.trim()} onClick={async () => { if (await call("POST", "review/additions", form)) { setForm({ room: "", name: "", condition: "", note: "" }); setOpen(false); } }} className="rounded-lg bg-emerald-700 px-3 py-1.5 text-sm font-medium text-white hover:bg-emerald-800 disabled:opacity-50">
          Add it
        </button>
        <button type="button" onClick={() => setOpen(false)} className="text-sm text-stone-500 hover:underline">
          Cancel
        </button>
      </div>
      <p className="text-xs text-stone-500">Add photos to it once it's added. It isn't added to Property Specs.</p>
    </div>
  );
}

// The response section: who filled it in, giving it for review, the window,
// the additions, comments and submitting each side.
export default function ResponsePanel({ inspection, call, rooms, uploadReview, uploading, closed }) {
  const r = inspection.response;
  const [on, setOn] = useState(today());
  const [comments, setComments] = useState("");
  if (r?.recordsOnly) return <p className="border-t border-stone-100 pt-3 text-xs text-stone-500">This inspection is your own record. The tenant gives their account on the tenant's move-in form below, so they don't answer this one.</p>;
  if (!r || r.phase === "none") return null;
  const additions = inspection.items.filter((i) => i.addedBy);
  const tenantForm = inspection.kind === "TENANT_FORM";
  const tenantPart = (party) => (party === "TENANT" ? " You enter it for the tenant, from their paper response or at the walk-through, until the tenant portal exists." : "");

  return (
    <div className="space-y-3 border-t border-stone-100 pt-3">
      <p className="font-medium text-stone-700">Review and response</p>

      {r.filledBy === "TENANT" && r.tenantFormNote && <p className="text-xs text-stone-500">{r.tenantFormNote}</p>}

      {r.phase === "not-given" && (
        closed ? (
          <p className="text-stone-600">It wasn't given for review.</p>
        ) : (
          <div className="space-y-2">
            <p className="text-stone-600">
              {tenantForm
                ? `When the tenant returns the form, enter their ratings above and record the day you got it back. You then answer each item: true and accurate or disputed, and add anything they missed.${r.formDue ? ` It's due back ${formatDay(r.formDue)}.` : ""}`
                : `When every item is rated, give it to the ${PARTY[r.responder].toLowerCase()} to review: they mark each item true and accurate or dispute it, and add anything that was missed. The ratings then stay as they are.`}
            </p>
            <div className="flex flex-wrap items-end gap-2">
              <label className="block">
                <span className="mb-1 block text-stone-700">{tenantForm ? "Returned to you on" : "Given on"}</span>
                <input type="date" value={on} max={today()} onChange={(e) => setOn(e.target.value)} className={input} />
              </label>
              <button type="button" disabled={inspection.left > 0} onClick={() => call("POST", "review/give", { on })} className="rounded-lg bg-emerald-700 px-3 py-2 text-sm font-medium text-white hover:bg-emerald-800 disabled:opacity-50">
                {tenantForm ? "The tenant returned it" : `Give it to the ${PARTY[r.responder].toLowerCase()} for review`}
              </button>
              {inspection.left > 0 && <span className="text-xs text-amber-800">{inspection.left} still to rate</span>}
            </div>
          </div>
        )
      )}

      {r.phase !== "not-given" && (
        <p className="text-stone-700">
          {tenantForm ? (
            <>
              The tenant returned it on {formatDay(r.givenForReviewOn)}
              {r.formLate ? <span className="font-medium text-amber-800"> (after the {formatDay(r.formDue)} deadline)</span> : ""}.{" "}
            </>
          ) : (
            <>Given to the {PARTY[r.responder].toLowerCase()} for review on {formatDay(r.givenForReviewOn)}. </>
          )}
          {inspection.responseSubmittedAt ? (
            <>
              Response submitted {formatDay(inspection.responseSubmittedAt)}
              {r.responseLate ? <span className="font-medium text-amber-800"> (late; it was due {formatDay(r.responseDue)})</span> : ""}.
            </>
          ) : (
            <>
              Response due {formatDay(r.responseDue)}
              {r.responseLate ? <span className="font-medium text-amber-800"> (past due; a late response is still taken and marked late)</span> : ""}. <span className="text-xs text-stone-500">{r.responseRule}</span>
            </>
          )}
        </p>
      )}

      {r.phase === "response" && !closed && (
        <div className="space-y-2">
          <p className="text-stone-600">
            Under each item above, mark it true and accurate or dispute it.{tenantPart(r.responder)}
          </p>
          {!inspection.reviews?.length && !additions.length && (
            <button type="button" onClick={() => call("DELETE", "review/give")} className="text-sm text-stone-500 hover:underline">
              {tenantForm ? "Undo: change the tenant's ratings" : "Take it back to change the ratings"}
            </button>
          )}
        </div>
      )}

      {additions.length > 0 && (
        <div className="space-y-2">
          <p className="font-medium text-stone-700">Added by the {PARTY[r.responder].toLowerCase()}</p>
          {additions.map((a) => (
            <div key={a.id} className="space-y-2 rounded-lg border border-stone-200 p-3">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <p className="text-stone-800">
                  <span className="font-medium">{a.room}, {a.name}</span>: {CONDITIONS.find(([v]) => v === a.condition)?.[1] || "no condition given"}
                  {a.note ? ` (${a.note})` : ""}
                </p>
                {r.phase === "response" && !closed && (
                  <button type="button" onClick={() => call("DELETE", `review/additions/${a.id}`)} className="text-sm text-red-700 hover:underline">
                    Remove
                  </button>
                )}
              </div>
              <Photos media={a.media} onDelete={r.phase === "response" && !closed ? (m) => call("DELETE", `review/media/${m.id}`) : null} />
              {r.phase === "response" && !closed && <PhotoButton label="Add photo" busy={uploading === a.id} onFiles={(files) => uploadReview(files, { itemId: a.id })} />}
              <ItemReviews item={a} response={closed ? null : r} call={call} uploadReview={uploadReview} uploading={uploading} />
            </div>
          ))}
        </div>
      )}
      {r.phase === "response" && !closed && <AddAddition rooms={rooms} call={call} />}

      {inspection.responseComments && (
        <p className="text-stone-700">
          <span className="font-medium">{PARTY[r.responder]}'s comments:</span> {inspection.responseComments}
        </p>
      )}
      {inspection.replySubmittedAt && (
        <p className="text-stone-700">
          {PARTY[r.filledBy]}'s reply submitted {formatDay(inspection.replySubmittedAt)}
          {r.replyLate ? <span className="font-medium text-amber-800"> (late; it was due {formatDay(r.replyDue)})</span> : ""}
          {inspection.replyComments ? `: ${inspection.replyComments}` : "."}
        </p>
      )}

      {(r.phase === "response" || r.phase === "reply") && !closed && (
        <div className="space-y-2 rounded-lg bg-stone-50 p-3">
          {r.phase === "reply" && (
            <p className="text-stone-700">
              The {PARTY[r.responder].toLowerCase()} added {additions.length === 1 ? "an item" : `${additions.length} items`}: mark each true and accurate or dispute it. Reply due {formatDay(r.replyDue)}
              {r.replyLate ? <span className="font-medium text-amber-800"> (past due)</span> : ""}. <span className="text-xs text-stone-500">{r.replyRule}</span>
              {tenantPart(r.filledBy)}
            </p>
          )}
          <label className="block">
            <span className="mb-1 block text-stone-700">{r.phase === "reply" ? `${PARTY[r.filledBy]}'s comments` : `${PARTY[r.responder]}'s overall comments`}</span>
            <textarea rows={2} value={comments} onChange={(e) => setComments(e.target.value)} className={input} />
          </label>
          <div className="flex flex-wrap items-center gap-2">
            {(r.phase === "response" ? r.responseLeft : r.replyLeft) > 0 && (
              <button type="button" onClick={() => call("POST", "review/accept-rest")} className={smallButton}>
                Mark the rest true and accurate
              </button>
            )}
            <button type="button" disabled={(r.phase === "response" ? r.responseLeft : r.replyLeft) > 0} onClick={async () => { if (await call("POST", "review/submit", { comments })) setComments(""); }} className="rounded-lg bg-emerald-700 px-3 py-2 text-sm font-medium text-white hover:bg-emerald-800 disabled:opacity-50">
              {r.phase === "response" ? `Submit the ${PARTY[r.responder].toLowerCase()}'s response` : `Submit the ${PARTY[r.filledBy].toLowerCase()}'s reply`}
            </button>
            {(r.phase === "response" ? r.responseLeft : r.replyLeft) > 0 && <span className="text-xs text-amber-800">{r.phase === "response" ? r.responseLeft : r.replyLeft} still to answer</span>}
          </div>
          <p className="text-xs text-stone-500">Submitting locks this side's answers for good.</p>
        </div>
      )}
      {r.phase === "done" && <p className="text-stone-700">{r.disputed ? `Done: ${r.disputed} ${r.disputed === 1 ? "answer disputes" : "answers dispute"} an item. Both sides are in the report.` : "Done: everything was marked true and accurate."}</p>}
    </div>
  );
}
