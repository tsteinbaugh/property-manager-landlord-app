import { useState } from "react";
import { Link } from "react-router-dom";
import { CardFrame, primaryButton, secondaryButton } from "./PageSections";

// Proof on a Legal Tracker issue (phase 2, part 1; Taylor, 2026-12-18). Each
// piece is dated by when it happened or was sent, never when it was uploaded;
// one with no date saves, flagged. The app's own proof is listed below it.
const input = "w-full rounded-lg border border-stone-300 px-3 py-1.5 text-sm";
const small = "rounded-lg border border-stone-300 px-3 py-1 text-sm font-medium text-stone-700 hover:bg-stone-50 disabled:opacity-50";
const ACCEPT = "image/*,video/*,audio/*,application/pdf,text/plain,.eml,message/rfc822";
const BY_EXTENSION = { eml: "message/rfc822", txt: "text/plain", pdf: "application/pdf", m4a: "audio/mp4", heic: "image/heic", heif: "image/heif" };
const typeOf = (file) => file.type || BY_EXTENSION[file.name.split(".").pop().toLowerCase()] || "";

const longDay = (d) => (d ? new Date(`${d}T12:00:00Z`).toLocaleDateString("en-US", { weekday: "short", month: "long", day: "numeric", year: "numeric", timeZone: "UTC" }) : "");
const clock = (t) => {
  if (!t) return "";
  const [h, m] = t.split(":").map(Number);
  return `${((h + 11) % 12) + 1}:${String(m).padStart(2, "0")} ${h < 12 ? "AM" : "PM"}`;
};
const when = (on, time) => (on ? [longDay(on), clock(time)].filter(Boolean).join(", ") : "No date yet");
const stamp = (at) => (at ? when(String(at).slice(0, 10), String(at).slice(11, 16)) : "");

export default function LegalProof({ issueId, proof, api, onChange }) {
  const [adding, setAdding] = useState(false);
  const [editing, setEditing] = useState(null);
  const [removing, setRemoving] = useState(null);
  const [error, setError] = useState(null);
  const base = `/api/legal-issues/${issueId}/proof`;

  const run = async (fn) => {
    setError(null);
    try {
      await fn();
      await onChange();
      return true;
    } catch (e) {
      setError(e.message);
      return false;
    }
  };
  const upload = async (proofId, files) => {
    for (const file of files) {
      const contentType = typeOf(file);
      const { uploadUrl, key } = await api.post(`${base}/${proofId}/files/upload-url`, { fileName: file.name, contentType });
      const put = await fetch(uploadUrl, { method: "PUT", headers: { "Content-Type": contentType }, body: file });
      if (!put.ok) throw new Error(`${file.name} didn't upload. Try again.`);
      await api.post(`${base}/${proofId}/files`, { key, name: file.name, contentType });
    }
  };
  const openFile = async (proofId, key) => {
    setError(null);
    try {
      const { url } = await api.post(`${base}/${proofId}/files/url`, { key });
      window.open(url, "_blank", "noopener");
    } catch (e) {
      setError(e.message);
    }
  };

  const save = async (form, files, id) =>
    run(async () => {
      const out = id ? await api.patch(`${base}/${id}`, form) : await api.post(base, form);
      await upload(id || out.proofId, files);
      setAdding(false);
      setEditing(null);
    });

  return (
    <CardFrame id="proof-card" title="Proof" alwaysEditable note="Dated by when it happened or was sent, not when you added it.">
      {error && <p className="text-red-700">{error}</p>}
      {proof.warning && <p className="text-amber-800">{proof.warning}</p>}
      {proof.items.length > 0 && (
        <ul className="divide-y divide-stone-200">
          {proof.items.map((p) =>
            editing === p.id ? (
              <li key={p.id} className="py-3">
                <ProofForm proof={proof} start={p} onCancel={() => setEditing(null)} onSave={(form, files) => save(form, files, p.id)} />
              </li>
            ) : (
              <li key={p.id} className="space-y-1 py-3">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <p>
                    <span className="font-medium">{when(p.happenedOn, p.happenedTime)}</span> · {p.kindLabel}
                    {p.sentNoticeTitle ? `: ${p.sentNoticeTitle}` : ""}
                  </p>
                  <div className="flex gap-2">
                    <button type="button" className={small} onClick={() => setEditing(p.id)}>
                      Edit
                    </button>
                    {removing === p.id ? (
                      <>
                        <button type="button" className={small} onClick={() => run(async () => (await api.del(`${base}/${p.id}`), setRemoving(null)))}>
                          Remove it
                        </button>
                        <button type="button" className={small} onClick={() => setRemoving(null)}>
                          Keep
                        </button>
                      </>
                    ) : (
                      <button type="button" className={small} onClick={() => setRemoving(p.id)}>
                        Remove
                      </button>
                    )}
                  </div>
                </div>
                {p.people && <p className="text-stone-700">{proof.kinds.find((k) => k.id === p.kind)?.people || "Who"}: {p.people}</p>}
                {p.description && <p className="whitespace-pre-line text-stone-700 [overflow-wrap:anywhere]">{p.description}</p>}
                {p.tenantNames.length > 0 && <p className="text-stone-600">About: {p.tenantNames.join(", ")}</p>}
                {p.files.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {p.files.map((f) => (
                      <button key={f.key} type="button" className="text-left text-emerald-800 hover:underline [overflow-wrap:anywhere]" onClick={() => openFile(p.id, f.key)}>
                        {f.name}
                      </button>
                    ))}
                  </div>
                )}
                {p.warning && <p className="text-amber-800">{p.warning}</p>}
              </li>
            ),
          )}
        </ul>
      )}
      {adding ? (
        <ProofForm proof={proof} onCancel={() => setAdding(false)} onSave={(form, files) => save(form, files)} />
      ) : (
        <div>
          <button type="button" className={primaryButton} onClick={() => setAdding(true)}>
            Add proof
          </button>
        </div>
      )}
      {proof.fromApp.length > 0 && (
        <div className="space-y-1 border-t border-stone-200 pt-3">
          <p className="font-medium">From the app</p>
          {proof.fromApp.map((x) => (
            <p key={x.key} className="text-stone-700">
              {x.at && <span>{stamp(x.at)}: </span>}
              {x.link ? (
                <Link to={x.link} className="text-emerald-800 hover:underline">
                  {x.text}
                </Link>
              ) : x.noticeId ? (
                <a href={`#notice-${x.noticeId}`} className="text-emerald-800 hover:underline">
                  {x.text}
                </a>
              ) : (
                x.text
              )}
            </p>
          ))}
        </div>
      )}
    </CardFrame>
  );
}

function ProofForm({ proof, start, onCancel, onSave }) {
  const [kind, setKind] = useState(start?.kind || "");
  const [happenedOn, setHappenedOn] = useState(start?.happenedOn || "");
  const [happenedTime, setHappenedTime] = useState(start?.happenedTime || "");
  const [people, setPeople] = useState(start?.people || "");
  const [description, setDescription] = useState(start?.description || "");
  const [tenantIds, setTenantIds] = useState(start?.tenantIds || []);
  const [sentNoticeId, setSentNoticeId] = useState(start?.sentNoticeId || "");
  const [files, setFiles] = useState([]);
  const [saving, setSaving] = useState(false);
  const k = proof.kinds.find((x) => x.id === kind);
  const appNotice = kind === "APP_NOTICE";
  // Its own notice stays pickable while editing.
  const notices = [...(start?.sentNoticeId ? [{ id: start.sentNoticeId, title: start.sentNoticeTitle, sentOn: start.happenedOn }] : []), ...proof.sentNotices];
  const badFiles = files.filter((f) => !typeOf(f));

  const submit = async (e) => {
    e.preventDefault();
    setSaving(true);
    const form = { kind, description, tenantIds, ...(appNotice ? { sentNoticeId } : { happenedOn: happenedOn || null, happenedTime: happenedTime || null, people: k?.people ? people : null }) };
    const ok = await onSave(form, files);
    if (!ok) setSaving(false);
  };

  return (
    <form onSubmit={submit} className="space-y-3 rounded-lg border border-stone-200 bg-stone-50 p-3">
      <label className="block">
        <span className="font-medium">What kind of proof?</span>
        <select className={input} value={kind} onChange={(e) => setKind(e.target.value)} required>
          <option value="">Pick one</option>
          {proof.kinds
            .filter((x) => x.id !== "APP_NOTICE" || notices.length)
            .map((x) => (
              <option key={x.id} value={x.id}>
                {x.label}
              </option>
            ))}
        </select>
      </label>
      {kind && appNotice && (
        <label className="block">
          <span className="font-medium">Which notice?</span>
          <select className={input} value={sentNoticeId} onChange={(e) => setSentNoticeId(e.target.value)} required>
            <option value="">Pick one</option>
            {notices.map((n) => (
              <option key={n.id} value={n.id}>
                {n.title}, sent {longDay(n.sentOn)}
              </option>
            ))}
          </select>
          <span className="text-stone-600">Dated the day it was sent.</span>
        </label>
      )}
      {kind && !appNotice && (
        <div className="flex flex-wrap gap-3">
          <label className="block">
            <span className="font-medium">When it happened or was sent</span>
            <input type="date" className={input} value={happenedOn} onChange={(e) => setHappenedOn(e.target.value)} />
          </label>
          <label className="block">
            <span className="font-medium">Time (optional)</span>
            <input type="time" className={input} value={happenedTime} onChange={(e) => setHappenedTime(e.target.value)} />
          </label>
        </div>
      )}
      {kind && !appNotice && !happenedOn && <p className="text-amber-800">Add the day it happened or was sent, if you know it. You can save without it and add it later.</p>}
      {k?.people && !appNotice && (
        <label className="block">
          <span className="font-medium">{k.people}</span>
          <input className={input} value={people} onChange={(e) => setPeople(e.target.value)} />
        </label>
      )}
      {kind && (
        <label className="block">
          <span className="font-medium">{k?.said || "Description"}</span>
          <textarea className={input} rows={3} value={description} onChange={(e) => setDescription(e.target.value)} />
        </label>
      )}
      {kind && proof.tenants.length > 0 && (
        <fieldset>
          <legend className="font-medium">Which tenants is it about? (optional)</legend>
          <div className="flex flex-wrap gap-4">
            {proof.tenants.map((t) => (
              <label key={t.id} className="flex items-center gap-2">
                <input type="checkbox" checked={tenantIds.includes(t.id)} onChange={(e) => setTenantIds(e.target.checked ? [...tenantIds, t.id] : tenantIds.filter((x) => x !== t.id))} />
                {t.name}
              </label>
            ))}
          </div>
        </fieldset>
      )}
      {kind && !appNotice && (
        <label className="block">
          <span className="font-medium">Files (optional)</span>
          <input type="file" multiple accept={ACCEPT} className="block w-full text-sm" onChange={(e) => setFiles([...e.target.files])} />
          <span className="text-stone-600">Photos, videos, voicemail recordings, screenshots of texts, PDFs or saved e-mails.</span>
          {files.length > 0 && <span className="block">{files.map((f) => f.name).join(", ")}: uploaded when you save.</span>}
          {badFiles.length > 0 && <span className="block text-red-700">Can't add {badFiles.map((f) => f.name).join(", ")}: not a photo, video, audio, PDF, text or saved e-mail.</span>}
        </label>
      )}
      <div className="flex flex-wrap gap-2">
        <button type="submit" className={primaryButton} disabled={!kind || saving || badFiles.length > 0 || (appNotice && !sentNoticeId)}>
          {saving ? "Saving..." : "Save"}
        </button>
        <button type="button" className={secondaryButton} onClick={onCancel}>
          Cancel
        </button>
      </div>
    </form>
  );
}
