import BasicsForm from "../components/BasicsForm";
import { CONDITIONS, conditionLabel as labelOf } from "../lib/inspectionConditions";
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useApi } from "../hooks/useApi";
import PortalLayout from "./PortalLayout";
import { ItemReviews, AddAddition, Photos, PhotoButton } from "../components/InspectionResponse";
import { formatDay, formatLocalDay } from "../lib/dates";
import { photoTakenAt } from "../lib/photoTime";
import { toJpegIfHeic } from "../lib/heic";

// The tenant's part of their inspections (tenant portal part 5, 2026-12-09):
// a move-in or move-out the landlord gave them to review (each item true and
// accurate or disputed, anything missed added, then submitted), and in MI, AZ
// and WI their own move-in form (rate each item, then return it). One shared
// answer per household (Taylor): every answer shows the tenant who gave it.
const input = "w-full rounded-lg border border-stone-300 px-3 py-2 text-sm";
const primary = "rounded-lg bg-emerald-700 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-800 disabled:opacity-50";
const secondary = "rounded-lg border border-stone-300 px-3 py-1.5 text-sm font-medium text-stone-700 hover:bg-stone-50 disabled:opacity-50";
const link = "text-sm font-medium text-emerald-800 hover:underline";
const TITLE = { MOVE_IN: "Move-in inspection", MOVE_OUT: "Move-out inspection", TENANT_FORM: "Your move-in form" };
const SLUG = { MOVE_IN: "move-in", MOVE_OUT: "move-out", TENANT_FORM: "tenant-form" };
const conditionLabel = (v) => labelOf(v) || "Not rated";
const localToday = () => new Date().toLocaleDateString("en-CA");

function FormItem({ item, run, upload, uploading }) {
  const [note, setNote] = useState(item.note || "");
  return (
    <div className="space-y-2">
      <div className="flex flex-wrap gap-2">
        {CONDITIONS.map(({ value: v, label: l, on }) => (
          <button key={v} type="button" onClick={() => run("PATCH", `items/${item.id}`, { condition: item.condition === v ? null : v })} className={`min-w-[4.5rem] rounded-lg border px-3 py-2 text-sm font-medium ${item.condition === v ? on : "border-stone-300 bg-white text-stone-700"}`}>
            {l}
          </button>
        ))}
      </div>
      <textarea rows={2} value={note} aria-label={`Note on ${item.name}`} onChange={(e) => setNote(e.target.value)} onBlur={() => note.trim() !== (item.note || "") && run("PATCH", `items/${item.id}`, { note })} className={input} />
      <PhotoButton label="Add a photo" busy={uploading === item.id} onFiles={(files) => upload(files, item.id)} />
      <Photos media={item.media} onDelete={(m) => run("DELETE", `media/${m.id}`)} />
    </div>
  );
}

function Inspection({ api, base, leaseLabel, initial }) {
  const [insp, setInsp] = useState(initial);
  const [error, setError] = useState(null);
  const [uploading, setUploading] = useState(null);
  const [comments, setComments] = useState("");
  const url = `${base}/${SLUG[insp.kind]}`;
  const r = insp.response;
  const form = insp.kind === "TENANT_FORM";
  const filling = form && r.phase === "not-given";
  const answering = (r.phase === "response" && r.responder === "TENANT") || (r.phase === "reply" && r.filledBy === "TENANT");
  const left = r.phase === "response" ? r.responseLeft : r.replyLeft;

  async function run(method, path, body) {
    setError(null);
    try {
      const to = `${url}${path ? `/${path}` : ""}`;
      const next = method === "PATCH" ? await api.patch(to, body) : method === "PUT" ? await api.put(to, body) : method === "DELETE" ? await api.del(to) : await api.post(to, body);
      setInsp(next);
      return true;
    } catch (e) {
      setError(e.message);
      return false;
    }
  }
  // Photos: on an item of the tenant's form, or on an answer or an addition.
  async function send(files, target, onItem) {
    setUploading(onItem || target.reviewId || target.itemId);
    setError(null);
    try {
      let latest = null;
      for (const picked of files) {
        const takenAt = await photoTakenAt(picked);
        const file = await toJpegIfHeic(picked);
        const where = onItem ? { itemId: onItem } : target;
        const path = onItem ? "media" : "review/media";
        const { uploadUrl, key } = await api.post(`${url}/${path}/upload-url`, { fileName: file.name, contentType: file.type, ...where });
        const put = await fetch(uploadUrl, { method: "PUT", headers: { "Content-Type": file.type }, body: file });
        if (!put.ok) throw new Error("The upload didn't go through. Try again.");
        latest = await api.post(`${url}/${path}`, { key, fileName: file.name, contentType: file.type, sizeBytes: file.size, takenAt, ...where });
      }
      if (latest) setInsp(latest);
    } catch (e) {
      setError(e.message);
    } finally {
      setUploading(null);
    }
  }

  const original = insp.items.filter((i) => !i.addedBy);
  const additions = insp.items.filter((i) => i.addedBy);
  const rooms = [...new Set(original.map((i) => i.room))];
  const disputedByLandlord = original.filter((i) => (i.reviews || []).some((x) => x.party === "LANDLORD" && x.verdict === "DISPUTED")).length;
  const addedByYou = r.responder === "TENANT";

  return (
    <section className="space-y-4 rounded-xl border border-stone-200 bg-white p-5 text-sm shadow-sm">
      <div>
        <h2 className="text-base font-semibold text-stone-900">{TITLE[insp.kind]}</h2>
        <p className="text-xs text-stone-500">
          {leaseLabel}
          {insp.inspectedOn ? ` · done ${formatDay(insp.inspectedOn)}` : ""}
        </p>
      </div>

      {/* Where it stands and what's asked of the household. */}
      <div className="space-y-1 rounded-lg bg-stone-50 p-3 text-stone-700">
        {filling && (
          <>
            <p>Rate each item as you find it when you move in, with a note or photo where it helps, then return the form to your landlord.</p>
            {r.tenantFormNote && <p className="text-xs text-stone-500">{r.tenantFormNote}</p>}
            {r.formDue && <p className="font-medium">Return it by {formatDay(r.formDue)}.</p>}
          </>
        )}
        {r.phase === "response" && r.responder === "TENANT" && (
          <>
            <p>Your landlord gave you this inspection on {formatDay(r.givenForReviewOn)}. Under each item, mark it true and accurate or dispute it and say what's wrong, add anything that was missed, then submit.</p>
            <p className="font-medium">
              Due {formatDay(r.responseDue)}
              {r.responseLate ? " (past due; a late answer is still taken and marked late)" : ""}. <span className="text-xs font-normal text-stone-500">{r.responseRule}</span>
            </p>
            <p className="text-xs text-stone-500">Everyone on the lease shares one answer: what one of you marks, the others see, with the name of who marked it.</p>
          </>
        )}
        {r.phase === "response" && r.responder === "LANDLORD" && <p>Returned on {formatDay(r.givenForReviewOn)}{r.returnedBy ? ` by ${r.returnedBy}` : ""}. Your landlord is reviewing it.</p>}
        {r.phase === "reply" && r.filledBy === "TENANT" && (
          <p>
            Your landlord {[disputedByLandlord && `disputed ${disputedByLandlord === 1 ? "an item" : `${disputedByLandlord} items`}`, additions.length && `added ${additions.length === 1 ? "an item" : `${additions.length} items`}`].filter(Boolean).join(" and ")}: answer each, then submit. Due {formatDay(r.replyDue)}.
          </p>
        )}
        {r.phase === "reply" && r.filledBy === "LANDLORD" && <p>Submitted{r.responseBy ? ` by ${r.responseBy}` : ""} on {formatLocalDay(insp.responseSubmittedAt)}. Your landlord is answering what you disputed and added.</p>}
        {r.phase === "done" && <p>Done{insp.responseSubmittedAt ? `: submitted ${formatLocalDay(insp.responseSubmittedAt)}` : ""}. {r.disputed ? `${r.disputed} ${r.disputed === 1 ? "answer disputes an item" : "answers dispute items"}; both sides are on the record.` : "Everything was marked true and accurate."}</p>}
      </div>

      {insp.media?.length > 0 && <Photos media={insp.media} />}

      {rooms.map((room) => (
        <div key={room} className="space-y-2">
          <h3 className="font-semibold text-stone-800">{room}</h3>
          {original
            .filter((i) => i.room === room)
            .map((item) => (
              <div key={item.id} className="space-y-2 rounded-lg border border-stone-200 p-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="font-medium text-stone-900">{item.name}</p>
                  {!filling && <span className="text-xs font-medium text-stone-600">{conditionLabel(item.condition)}</span>}
                </div>
                {insp.kind === "MOVE_OUT" && item.moveIn && <p className="text-xs text-stone-500">At move-in: {conditionLabel(item.moveIn.condition)}{item.moveIn.note ? ` (${item.moveIn.note})` : ""}</p>}
                {filling ? (
                  <FormItem item={item} run={run} upload={(files, id) => send(files, null, id)} uploading={uploading} />
                ) : (
                  <>
                    {item.note && <p className="whitespace-pre-wrap text-stone-700 [overflow-wrap:anywhere]">{item.note}</p>}
                    <Photos media={item.media} />
                  </>
                )}
                {!filling && <ItemReviews item={item} response={r} call={run} uploadReview={send} uploading={uploading} viewer="TENANT" filledBy={r.filledBy} />}
              </div>
            ))}
        </div>
      ))}

      {additions.length > 0 && (
        <div className="space-y-2">
          <h3 className="font-semibold text-stone-800">{addedByYou ? "Added by your household" : "Added by your landlord"}</h3>
          {additions.map((a) => (
            <div key={a.id} className="space-y-2 rounded-lg border border-stone-200 p-3">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <p className="text-stone-800">
                  <span className="font-medium">
                    {a.room}, {a.name}
                  </span>
                  : {conditionLabel(a.condition)}
                  {a.note ? ` (${a.note})` : ""}
                  {a.byName ? <span className="block text-xs text-stone-500">Added by {a.byName}</span> : null}
                </p>
                {answering && r.phase === "response" && addedByYou && (
                  <button type="button" onClick={() => run("DELETE", `review/additions/${a.id}`)} className="text-sm text-red-700 hover:underline">
                    Remove
                  </button>
                )}
              </div>
              <Photos media={a.media} onDelete={answering && r.phase === "response" && addedByYou ? (m) => run("DELETE", `review/media/${m.id}`) : null} />
              {answering && r.phase === "response" && addedByYou && <PhotoButton label="Add a photo" busy={uploading === a.id} onFiles={(files) => send(files, { itemId: a.id })} />}
              <ItemReviews item={a} response={r} call={run} uploadReview={send} uploading={uploading} viewer="TENANT" filledBy={r.filledBy} />
            </div>
          ))}
        </div>
      )}
      {answering && r.phase === "response" && addedByYou && <AddAddition rooms={rooms} call={run} />}

      {filling && (
        <div className="space-y-2 rounded-lg bg-stone-50 p-3">
          {insp.left > 0 && <p className="text-xs text-amber-800">{insp.left} still to rate</p>}
          <button type="button" disabled={insp.left > 0} onClick={() => run("POST", "review/give", { on: localToday() })} className={primary}>
            Return the form to the landlord
          </button>
          <p className="text-xs text-stone-500">Once it's returned, the ratings can't be changed. Your landlord then answers each item.</p>
        </div>
      )}

      {answering && (
        <div className="space-y-2 rounded-lg bg-stone-50 p-3">
          <label className="block">
            <span className="mb-1 block font-medium text-stone-700">Comments (optional)</span>
            <textarea rows={2} value={comments} onChange={(e) => setComments(e.target.value)} className={input} />
          </label>
          <div className="flex flex-wrap items-center gap-2">
            {(r.phase === "response" ? left : r.replyAdditionsLeft) > 0 && (
              <button type="button" onClick={() => run("POST", "review/accept-rest")} className={secondary}>
                {r.phase === "response" ? "Mark the rest true and accurate" : "Mark the rest of the added items true and accurate"}
              </button>
            )}
            <button type="button" disabled={left > 0} onClick={async () => (await run("POST", "review/submit", { comments })) && setComments("")} className={primary}>
              Submit
            </button>
            {left > 0 && <span className="text-xs text-amber-800">{left} still to answer</span>}
          </div>
          <p className="text-xs text-stone-500">Submitting sends your household's answers to the landlord and locks them.</p>
        </div>
      )}
      {error && <p className="text-sm text-red-700">{error}</p>}
    </section>
  );
}

// The Move-in basics form (2026-12-09): the household's own report of whether
// the six basics work, once the landlord gives it.
function Basics({ api, base, leaseLabel, initial }) {
  const [view, setView] = useState(initial);
  const [error, setError] = useState(null);
  async function call(method, path, body) {
    setError(null);
    try {
      const url = `${base}/${path}`;
      const next = method === "PUT" ? await api.put(url, body) : await api.post(url, body);
      setView(next);
      return next;
    } catch (e) {
      setError(e.message);
      return null;
    }
  }
  return (
    <section className="space-y-4 rounded-xl border border-stone-200 bg-white p-5 text-sm shadow-sm">
      <div>
        <h2 className="text-base font-semibold text-stone-900">{view.title}</h2>
        <p className="text-xs text-stone-500">{leaseLabel}</p>
      </div>
      <BasicsForm view={view} viewer="TENANT" call={call} />
      {view.given && !view.returnedOn && <p className="text-xs text-stone-500">Everyone on the lease shares one form: what one of you marks, the others see, with the name of who marked it.</p>}
      {error && <p className="text-sm text-red-700">{error}</p>}
    </section>
  );
}

export default function InspectionsPage() {
  const { accessId } = useParams();
  const api = useApi();
  const [list, setList] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    (async () => {
      try {
        const rental = await api.get(`/api/portal/rentals/${accessId}`);
        const found = [];
        for (const l of rental.leases || []) {
          const base = `/api/portal/rentals/${accessId}/leases/${l.id}/inspections`;
          const label = `Lease ${formatDay(l.startDate)}${l.endDate ? ` to ${formatDay(l.endDate)}` : ""}`;
          const basicsBase = `/api/portal/rentals/${accessId}/leases/${l.id}/basics`;
          const basics = await api.get(basicsBase).catch(() => null);
          if (basics) found.push({ base: basicsBase, label, basics });
          for (const i of await api.get(base)) found.push({ base, label, insp: i });
        }
        setList(found);
      } catch (e) {
        setError(e.message);
      }
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [accessId]);

  return (
    <PortalLayout>
      <Link to={`/portal/rentals/${accessId}`} className={link}>
        ← Back to the rental
      </Link>
      <h1 className="text-xl font-semibold text-stone-900">Inspections</h1>
      {error && <p className="text-sm text-red-700">{error}</p>}
      {!list && !error && <p className="text-sm text-stone-500">Loading...</p>}
      {list?.length === 0 && (
        <section className="rounded-xl border border-stone-200 bg-white p-5 text-sm text-stone-700 shadow-sm">Nothing yet. When your landlord gives you a move-in form or an inspection to review, it shows here.</section>
      )}
      {list?.map(({ base, label, insp, basics }) => (basics ? <Basics key={base} api={api} base={base} leaseLabel={label} initial={basics} /> : <Inspection key={insp.id} api={api} base={base} leaseLabel={label} initial={insp} />))}
    </PortalLayout>
  );
}
