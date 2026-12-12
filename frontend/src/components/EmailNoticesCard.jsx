import { useEffect, useState } from "react";
import { useApi } from "../hooks/useApi";
import { CardFrame } from "./PageSections";
import YesNo from "./YesNo";

// Formal notices by e-mail (Taylor, 2026-12-11; backend lib/emailNotices.js).
// "Will you and the tenants send notices to each other by e-mail?" A Yes picks
// the place's e-mail notice clause on a draft; where the law wants a separate
// signed agreement (or the lease is already locked or signed) it starts the
// e-mail notices addendum; where the tenant's own consent is needed, each
// tenant answers in the portal (or on paper, attached here). Each tenant's line
// says whether an e-mail delivers a notice or is only a courtesy copy.
// Not a lease term: it changes at any stage.
const smallButton = "rounded-lg border border-stone-300 px-3 py-1.5 text-sm font-medium text-stone-700 hover:bg-stone-50 disabled:opacity-50";

export default function EmailNoticesCard({ lease, onChange }) {
  const api = useApi();
  const [status, setStatus] = useState(null);
  const [error, setError] = useState(null);
  const [busy, setBusy] = useState(false);
  const [paperFor, setPaperFor] = useState(null);

  const base = `/api/leases/${lease.id}/email-notices`;
  async function reload() {
    setStatus(await api.get(base));
  }
  useEffect(() => {
    api.get(base).then(setStatus).catch((e) => setError(e.message));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lease.id, lease.emailNotices, lease.stage]);

  async function run(fn) {
    setBusy(true);
    setError(null);
    try {
      await fn();
      await reload();
      await onChange();
    } catch (e) {
      setError(e.message);
    } finally {
      setBusy(false);
    }
  }

  if (!status) return null;
  const state = lease.property?.state;

  if (!status.offered) {
    return (
      <CardFrame id="email-notices" title="Notices by e-mail" alwaysEditable>
        <p className="text-stone-600">
          {status.notOffered || `The app doesn't have an e-mail notice clause for ${state} yet.`} Send formal notices on paper; an e-mail is only a courtesy copy.
        </p>
      </CardFrame>
    );
  }

  const answer = status.answer;
  return (
    <CardFrame id="email-notices" title="Notices by e-mail" alwaysEditable left={answer == null && lease.stage === "DRAFT" ? 1 : 0}>
      {error && <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-red-700">{error}</p>}
      <div className="space-y-1">
        <p className="font-medium text-stone-700">Will you and the tenants send notices to each other by e-mail?</p>
        <YesNo name="email-notices" value={answer} onChange={(v) => run(() => api.put(`/api/leases/${lease.id}/email-notices`, { on: v ?? null }))} />
        <p className="text-xs text-stone-500">{help(status, lease)}</p>
      </div>
      {status.text && <p className="text-stone-600">{status.text}</p>}

      {answer === true && status.addendumNeeded && !status.addendumSigned && (
        <div className="rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-amber-800">
          {status.addendumId ? (
            <>
              E-mail counts once the e-mail notices addendum is signed. <a href="#addenda" className="font-medium underline">Go to the addendum</a>
            </>
          ) : (
            <div className="flex flex-wrap items-center gap-2">
              <span>E-mail counts once the e-mail notices addendum is signed.</span>
              <button type="button" disabled={busy} className={smallButton} onClick={() => run(() => api.post(`/api/leases/${lease.id}/addenda`, { kind: "EMAIL_NOTICES" }))}>
                Start the addendum
              </button>
            </div>
          )}
        </div>
      )}

      {answer === true && (
        <div className="space-y-2">
          <p className="font-medium text-stone-700">Each tenant</p>
          <ul className="space-y-2">
            {status.tenants.map((t) => (
              <li key={t.tenantId} className="rounded-lg border border-stone-200 px-3 py-2">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div className="min-w-0">
                    <p className="font-medium text-stone-800">
                      {t.name} <span className="font-normal text-stone-500 wrap-anywhere">{t.email || "no e-mail on file"}</span>
                    </p>
                    <p className={t.delivers ? "text-emerald-700" : "text-amber-700"}>
                      {t.delivers ? "E-mail delivers notices. " : "E-mail is a courtesy copy only; send notices on paper. "}
                      <span className="text-stone-600">{t.why}</span>
                    </p>
                    {t.latest && (
                      <p className="text-xs text-stone-500">
                        Last answer: {t.latest.agreed ? "agreed" : status.tenantConsent ? "no" : "paper instead"}, {t.latest.source === "PORTAL" ? "in the portal" : "on paper"}, {new Date(t.latest.at).toLocaleDateString()}
                      </p>
                    )}
                  </div>
                  {(status.tenantConsent || status.paperOnRequest) && (
                    <button type="button" className={smallButton} onClick={() => setPaperFor(paperFor === t.tenantId ? null : t.tenantId)}>
                      Record a paper answer
                    </button>
                  )}
                </div>
                {paperFor === t.tenantId && <PaperAnswer api={api} base={base} tenantId={t.tenantId} needsFile={status.tenantConsent} busy={busy} run={run} onDone={() => setPaperFor(null)} />}
              </li>
            ))}
          </ul>
          {status.tenantConsent && <p className="text-xs text-stone-500">Tenants connected to the portal answer there, after the disclosures the law requires; you're notified of each answer.</p>}
        </div>
      )}
    </CardFrame>
  );
}

function help(status, lease) {
  const parts = [];
  if (status.agreement === "SEPARATE_SIGNED") parts.push("The law here needs a separate signed agreement: after a Yes you start the e-mail notices addendum.");
  else if (lease.stage === "DRAFT") parts.push("A Yes adds the e-mail notices clause to this lease.");
  else parts.push("This lease is already locked or signed, so after a Yes you start an e-mail notices addendum (unless the lease has the clause).");
  if (status.tenantConsent) parts.push("Each tenant must also agree, after the disclosures the law requires.");
  else if (status.paperOnRequest) parts.push("A tenant may ask for notices on paper instead; the portal offers it.");
  return parts.join(" ");
}

function PaperAnswer({ api, base, tenantId, needsFile, busy, run, onDone }) {
  const [agreed, setAgreed] = useState(null);
  const [file, setFile] = useState(null);
  async function save() {
    await run(async () => {
      let documentKey = null;
      if (file) {
        const { uploadUrl, key } = await api.post(`${base}/paper/upload-url`, { fileName: file.name, contentType: file.type });
        const put = await fetch(uploadUrl, { method: "PUT", headers: { "Content-Type": file.type }, body: file });
        if (!put.ok) throw new Error("Upload to storage failed");
        documentKey = key;
      }
      await api.post(`${base}/answers`, { tenantId, agreed, documentKey, documentFileName: file?.name || null });
      onDone();
    });
  }
  return (
    <div className="mt-2 space-y-2 border-t border-stone-100 pt-2">
      <p className="text-stone-700">Did the tenant agree to notices by e-mail?</p>
      <YesNo name={`paper-${tenantId}`} value={agreed} onChange={setAgreed} />
      <label className="block text-stone-700">
        The tenant's signed answer{needsFile && agreed ? "" : " (optional)"}
        <input type="file" accept="application/pdf,image/jpeg,image/png" onChange={(e) => setFile(e.target.files?.[0] || null)} className="mt-1 block text-sm" />
      </label>
      <button type="button" disabled={busy || agreed == null || (needsFile && agreed && !file)} onClick={save} className="rounded-lg bg-emerald-700 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-800 disabled:opacity-50">
        Save
      </button>
    </div>
  );
}
