import { useState } from "react";
import { Link } from "react-router-dom";
import { formatDay } from "../lib/dates";
import YesNo from "./YesNo";

// The Move-in basics form (Taylor, 2026-12-09; backend lib/moveInBasics.js):
// the tenant's own report of whether the six basics work when they move in.
// The tenant fills it in, in the portal or on paper (the landlord enters a
// paper copy until the tenant starts in the portal); no agree/disagree round.
// In Arkansas it's the statute's move-in defect form. `viewer` is LANDLORD on
// the lease page, TENANT in the portal; `call(method, path, body)` sends to
// the form's routes and returns the new view (or null on an error).

const input = "w-full rounded-lg border border-stone-300 px-3 py-2 text-sm focus:border-emerald-600 focus:outline-none";
const smallButton = "rounded-lg border border-stone-300 px-3 py-1.5 text-sm font-medium text-stone-700 hover:bg-stone-50 disabled:opacity-50";
const primary = "rounded-lg bg-emerald-700 px-3 py-2 text-sm font-medium text-white hover:bg-emerald-800 disabled:opacity-50";
const STATUS = [
  { value: "WORKING", label: "Working", on: "border-emerald-600 bg-emerald-600 text-white" },
  { value: "NOT_WORKING", label: "Not working", on: "border-red-700 bg-red-700 text-white" },
  { value: "NOT_APPLICABLE", label: "Not applicable", on: "border-stone-600 bg-stone-600 text-white" },
];
const statusLabel = (v) => STATUS.find((s) => s.value === v)?.label;
const localToday = () => new Date().toLocaleDateString("en-CA");

function Item({ item, editable, viewer, call, propertyId }) {
  const [note, setNote] = useState(item.note || "");
  const choices = STATUS.filter((s) => s.value !== "NOT_APPLICABLE" || item.notApplicable);
  const save = (status, n = note) => call("PUT", `answers/${item.key}`, { status, note: n });
  return (
    <div className={`space-y-2 rounded-lg border p-3 ${item.status === "NOT_WORKING" ? "border-red-200 bg-red-50/40" : "border-stone-200"}`}>
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <p className="font-medium text-stone-900">{item.label}</p>
          {item.statute && <p className="text-xs text-stone-500">{item.statute}</p>}
        </div>
        {!editable && <span className={`text-sm font-medium ${item.status === "NOT_WORKING" ? "text-red-700" : "text-stone-700"}`}>{statusLabel(item.status) || "Not answered"}</span>}
      </div>
      {editable && (
        <div className="flex flex-wrap gap-2">
          {choices.map((c) => (
            <button key={c.value} type="button" onClick={() => save(item.status === c.value ? null : c.value)} className={`rounded-lg border px-3 py-2 text-sm font-medium ${item.status === c.value ? c.on : "border-stone-300 bg-white text-stone-700 hover:bg-stone-50"}`}>
              {c.label}
            </button>
          ))}
        </div>
      )}
      {editable && item.status && (
        <textarea rows={2} value={note} aria-label={`Note on ${item.label}`} onChange={(e) => setNote(e.target.value)} onBlur={() => note.trim() !== (item.note || "") && save(item.status, note)} className={input} />
      )}
      {!editable && item.note && <p className="whitespace-pre-wrap text-stone-700 [overflow-wrap:anywhere]">{item.note}</p>}
      {item.byName && <p className="text-xs text-stone-500">{viewer === "TENANT" ? `Answered by ${item.byName}` : `Answered by ${item.byName} in the portal`}</p>}
      {viewer === "LANDLORD" &&
        (item.repairs || []).map((m) => (
          <p key={m.id} className="text-stone-700">
            Repair request: {m.title} ({m.status.toLowerCase().replace("_", " ")}).{" "}
            <Link to={`/maintenance?propertyId=${propertyId}`} className="text-emerald-800 underline">
              In Maintenance
            </Link>
          </p>
        ))}
      {viewer === "LANDLORD" && item.status === "NOT_WORKING" && !item.repairs?.length && (
        <button type="button" onClick={() => call("POST", `answers/${item.key}/repair`)} className={smallButton}>
          Make a repair request
        </button>
      )}
    </div>
  );
}

export default function BasicsForm({ view, viewer = "LANDLORD", call, propertyId, onPrint }) {
  const [on, setOn] = useState(localToday());
  const [comments, setComments] = useState("");
  const [note, setNote] = useState(view.landlordNote || "");
  const landlord = viewer === "LANDLORD";
  const returned = Boolean(view.returnedOn);
  // Who fills it in now: the tenant in the portal; the landlord from a paper
  // copy until the tenant starts in the portal.
  const editable = view.given && !returned && (landlord ? !view.inPortal : true);
  const answered = view.items.some((i) => i.status);

  const about = view.arkansas
    ? "Arkansas's move-in defect form (Ark. Code Ann. § 18-17-502(c)(1)): the tenant lists any defect in the six items below, signs it and returns it within two business days. If the tenant signs it without noting a defect and takes possession, or doesn't return it within two business days, Arkansas law treats you as complying with these standards at move-in."
    : "The tenant's own report of whether the home's basics work when they move in. It's separate from the inspection, which you fill in.";

  return (
    <div className="space-y-3">
      {landlord && <p className="text-stone-600">{about}</p>}
      {!landlord && <p className="text-stone-600">{view.arkansas ? "Your landlord gave you this form when the home became available. For each item, say whether it works and note any defect, then return it. Arkansas law gives it effect: if you return it without noting a defect, or don't return it within two business days, the landlord is treated as meeting these standards at move-in." : "For each item, say whether it works and note any problem, then return the form to your landlord."}</p>}

      {landlord && !view.given && (
        <div className="space-y-3">
          <div className="space-y-1">
            <p className="font-medium text-stone-700">Use this form on this lease?</p>
            {view.required ? (
              <p className="text-stone-600">Yes: the lease's Move-In Defect Form clause promises it.</p>
            ) : (
              <YesNo value={view.use} onChange={(v) => v !== null && call("PUT", "use", { use: v })} />
            )}
          </div>
          {view.use && (
            <div className="flex flex-wrap items-end gap-2">
              <label className="block">
                <span className="mb-1 block text-stone-700">Given on</span>
                <input type="date" value={on} max={localToday()} onChange={(e) => setOn(e.target.value)} className={input} />
              </label>
              <button type="button" onClick={() => call("POST", "give", { on })} className={primary}>
                Give it to the tenant
              </button>
              <button type="button" onClick={onPrint} className={smallButton}>
                Print a blank form
              </button>
            </div>
          )}
          {view.use && <p className="text-xs text-stone-500">Give it when the home is ready to move into. The tenant answers it in the portal, or on the printed form, which you then enter here. Due {view.dueRule.charAt(0).toLowerCase() + view.dueRule.slice(1)}</p>}
        </div>
      )}

      {view.given && (
        <p className="text-stone-700">
          Given {formatDay(view.givenOn)}.{" "}
          {returned ? (
            <>
              Returned {formatDay(view.returnedOn)}
              {view.returnedBy ? ` by ${view.returnedBy}${landlord ? " in the portal" : ""}` : ""}
              {view.late ? <span className="font-medium text-amber-800"> (after the {formatDay(view.due)} deadline)</span> : ""}.
            </>
          ) : (
            <>
              Due {formatDay(view.due)}
              {view.late ? <span className="font-medium text-amber-800"> (past due; a late form is still taken and marked late)</span> : ""}. <span className="text-xs text-stone-500">{view.dueRule}</span>
            </>
          )}
        </p>
      )}
      {landlord && view.given && !returned && view.inPortal && <p className="rounded-lg bg-stone-50 p-3 text-stone-600">The tenant is filling it in in the portal.</p>}
      {landlord && editable && <p className="text-xs text-stone-500">The tenant can answer in the portal; or enter their answers here from the paper form.</p>}

      {view.given && view.items.map((item) => <Item key={`${item.key}-${item.status}-${item.note}`} item={item} editable={editable} viewer={viewer} call={call} propertyId={propertyId} />)}

      {view.tenantComments && (
        <p className="text-stone-700">
          <span className="font-medium">{landlord ? "Tenant's comments:" : "Your comments:"}</span> {view.tenantComments}
        </p>
      )}

      {editable && (
        <div className="space-y-2 rounded-lg bg-stone-50 p-3">
          <label className="block">
            <span className="mb-1 block text-stone-700">{landlord ? "Tenant's comments (optional)" : "Comments (optional)"}</span>
            <textarea rows={2} value={comments} onChange={(e) => setComments(e.target.value)} className={input} />
          </label>
          <div className="flex flex-wrap items-end gap-2">
            {landlord && (
              <label className="block">
                <span className="mb-1 block text-stone-700">Came back on</span>
                <input type="date" value={on} max={localToday()} onChange={(e) => setOn(e.target.value)} className={input} />
              </label>
            )}
            <button type="button" disabled={view.left > 0} onClick={() => call("POST", "return", { on: landlord ? on : localToday(), comments })} className={primary}>
              {landlord ? "Record it returned" : "Return the form to the landlord"}
            </button>
            {view.left > 0 && <span className="text-xs text-amber-800">{view.left} still to answer</span>}
          </div>
          <p className="text-xs text-stone-500">Once it's returned, the answers can't be changed.</p>
        </div>
      )}

      {landlord && view.given && (
        <label className="block">
          <span className="mb-1 block text-stone-700">Your note</span>
          <textarea rows={2} value={note} onChange={(e) => setNote(e.target.value)} onBlur={() => note.trim() !== (view.landlordNote || "") && call("PATCH", "note", { landlordNote: note })} className={input} />
        </label>
      )}
      {landlord && view.given && (
        <div className="flex flex-wrap gap-3">
          <button type="button" onClick={onPrint} className={smallButton}>
            Print the form
          </button>
          {!answered && !returned && (
            <button type="button" onClick={() => call("DELETE", "give")} className="text-sm text-stone-500 hover:underline">
              Take it back
            </button>
          )}
        </div>
      )}
    </div>
  );
}
