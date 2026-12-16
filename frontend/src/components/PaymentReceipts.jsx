import { useEffect, useState } from "react";
import VoidForm from "./VoidForm";
import { formatLocalDay } from "../lib/dates";

const button = "rounded-lg border border-stone-300 bg-white px-3 py-1.5 text-xs font-medium text-stone-700 hover:bg-stone-50 disabled:opacity-50";
const primary = "rounded-lg bg-emerald-700 px-3 py-1.5 text-xs font-medium text-white hover:bg-emerald-800 disabled:opacity-50";
const input = "w-full rounded-lg border border-stone-300 px-2 py-1.5 text-sm focus:border-emerald-600 focus:outline-none";
const FILE_TYPES = ["application/pdf", "image/jpeg", "image/png"];

// The receipt you give the tenant for one payment or deposit (Notifications part
// 6, 2026-12-15): preview it, then e-mail it to every tenant or print it to sign. `payment` is
// { incomeId }, { depositId } or { voidedDepositId } (`readOnly`: a voided one); `current` is the payment as it is now, to tell
// when it changed after a receipt was given.
export default function PaymentReceipts({ api, payment, current, readOnly = false, onMade }) {
  const query = new URLSearchParams(payment).toString();
  const [receipts, setReceipts] = useState([]);
  const [draft, setDraft] = useState(null);
  const [form, setForm] = useState(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;
    api
      .get(`/api/receipts?${query}`)
      .then((r) => !cancelled && setReceipts(r))
      .catch((e) => !cancelled && setError(e.message));
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query]);

  // `onMade`: the page rechecks whether a receipt is still due.
  const changed = (list) => {
    setReceipts(list);
    onMade?.();
  };
  // The receipt that counts: the newest one not voided.
  const live = receipts.find((r) => !r.voided);

  async function run(fn) {
    setBusy(true);
    setError(null);
    try {
      await fn();
    } catch (e) {
      setError(e.message);
    } finally {
      setBusy(false);
    }
  }

  const start = () =>
    run(async () => {
      const d = await api.post("/api/receipts/preview", payment);
      const how = d.suggested;
      const f = { how, balance: true, receivedBy: d.receivedBy, receiverTitle: d.receiverTitle };
      setForm(f);
      setDraft(how === "PRINT" ? await api.post("/api/receipts/preview", { ...payment, ...f }) : d);
    });

  // A changed answer redraws the preview; typed names redraw on leaving the box.
  function change(next, redraw = true) {
    setForm(next);
    if (redraw) run(async () => setDraft(await api.post("/api/receipts/preview", { ...payment, ...next })));
  }

  const give = () =>
    run(async () => {
      // Opened before the wait, or the browser blocks it as a pop-up.
      const tab = form.how === "PRINT" ? window.open("", "_blank") : null;
      try {
        const r = await api.post("/api/receipts", { ...payment, ...form });
        if (tab) tab.location = r.downloadUrl;
        changed(r.receipts);
        setForm(null);
        setDraft(null);
      } catch (e) {
        tab?.close();
        throw e;
      }
    });

  if (readOnly && !receipts.length) return null;
  return (
    <div className="space-y-3 whitespace-normal text-left text-sm">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="font-medium text-stone-800">Receipt for the tenant</p>
        {!form && !readOnly && (
          <button type="button" onClick={start} disabled={busy} className={button}>
            {receipts.length ? "New receipt" : "Make a receipt"}
          </button>
        )}
      </div>
      {error && <p className="text-red-700">{error}</p>}

      {form && draft && (
        <div className="space-y-3 rounded-lg border border-stone-200 bg-white p-3">
          {draft.warnings.length > 0 && (
            <ul className="space-y-1 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-900">
              {draft.warnings.map((w) => (
                <li key={w}>{w}</li>
              ))}
            </ul>
          )}
          <div className="flex flex-wrap gap-4">
            {[
              ["SEND", "E-mail it"],
              ["PRINT", "Print it to sign and hand over"],
            ].map(([v, l]) => (
              <label key={v} className="flex items-center gap-1.5">
                <input type="radio" checked={form.how === v} onChange={() => change({ ...form, how: v })} className="h-4 w-4 border-stone-300" />
                <span className="text-stone-700">{l}</span>
              </label>
            ))}
          </div>
          {form.how === "SEND" && (
            <p className="break-words text-stone-700">
              Goes to every tenant on the lease: {draft.recipients.filter((r) => r.email).map((r) => `${r.name} (${r.email})`).join(", ") || "none has an e-mail on file"}.
            </p>
          )}
          <div className="grid gap-2 sm:grid-cols-2">
            <label className="block">
              <span className="mb-1 block text-xs font-medium text-stone-700">Received by</span>
              <input value={form.receivedBy} onChange={(e) => change({ ...form, receivedBy: e.target.value }, false)} onBlur={() => change(form)} className={input} />
            </label>
            <label className="block">
              <span className="mb-1 block text-xs font-medium text-stone-700">Their title</span>
              <input value={form.receiverTitle} onChange={(e) => change({ ...form, receiverTitle: e.target.value }, false)} onBlur={() => change(form)} className={input} />
            </label>
          </div>
          <label className="flex items-center gap-2 text-stone-700">
            <input type="checkbox" checked={form.balance} onChange={(e) => change({ ...form, balance: e.target.checked })} className="h-4 w-4 rounded border-stone-300" />
            Show the balance still owed
          </label>
          <ReceiptText text={draft.text} />
          <div className="flex gap-2">
            <button type="button" onClick={give} disabled={busy || (form.how === "SEND" && !draft.recipients.some((r) => r.email))} className={primary}>
              {busy ? "Working..." : form.how === "PRINT" ? "Make the receipt" : "Send receipt"}
            </button>
            <button
              type="button"
              onClick={() => {
                setForm(null);
                setDraft(null);
              }}
              className={button}
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {receipts.length > 0 && (
        <ul className="space-y-2">
          {receipts.map((r) => (
            <Receipt key={r.id} r={r} api={api} onChange={changed} readOnly={readOnly} replaced={!r.voided && r.id !== live?.id} changed={r.id === live?.id && current && (Number(current.amount) !== r.payment.amount || current.paidOn !== r.payment.paidOn || (current.paidBy || null) !== r.payment.paidBy)} />
          ))}
        </ul>
      )}
    </div>
  );
}

function ReceiptText({ text }) {
  const rows = (list) =>
    list.map(([l, a], i) => (
      <div key={i} className="flex justify-between gap-3">
        <span className="min-w-0 break-words">{l}</span>
        <span className="whitespace-nowrap">{a}</span>
      </div>
    ));
  return (
    <div className="space-y-2 rounded-lg border border-stone-200 bg-stone-50 p-3 text-stone-700">
      <p className="text-center font-medium text-stone-900">{text.title}</p>
      {text.facts.map(([l, v]) => (
        <p key={l} className="break-words">
          <span className="font-medium">{l}:</span> {v}
        </p>
      ))}
      <p className="pt-1 font-medium text-stone-900">What this payment was for</p>
      {rows(text.covered)}
      {text.balance && (
        <>
          <p className="pt-1 font-medium text-stone-900">Still owed as of {text.balance.asOf}</p>
          {rows(text.balance.lines)}
          <div className="font-medium">{rows([["Total still owed", text.balance.total]])}</div>
        </>
      )}
      {text.notes.map((n) => (
        <p key={n}>{n}</p>
      ))}
    </div>
  );
}

function Receipt({ r, api, onChange, replaced, changed, readOnly }) {
  const [error, setError] = useState(null);
  const [busy, setBusy] = useState(false);
  const [voiding, setVoiding] = useState(false);
  async function open(path) {
    setError(null);
    const tab = window.open("", "_blank");
    try {
      tab.location = (await api.get(`/api/receipts/${r.id}/${path}`)).downloadUrl;
    } catch (e) {
      tab?.close();
      setError(e.message);
    }
  }
  async function upload(e) {
    const file = e.target.files[0];
    e.target.value = "";
    if (!file) return;
    if (!FILE_TYPES.includes(file.type)) return setError("Upload a PDF, JPEG or PNG.");
    setBusy(true);
    setError(null);
    try {
      const { uploadUrl, key } = await api.post(`/api/receipts/${r.id}/signed/upload-url`, { fileName: file.name, contentType: file.type });
      const put = await fetch(uploadUrl, { method: "PUT", headers: { "Content-Type": file.type }, body: file });
      if (!put.ok) throw new Error("The upload failed. Try again.");
      onChange(await api.post(`/api/receipts/${r.id}/signed/confirm`, { key, fileName: file.name }));
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }
  const failed = r.sentTo.filter((t) => t.failed);
  return (
    <li className="rounded-lg border border-stone-200 bg-white px-3 py-2">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="min-w-0">
          <p className="font-medium text-stone-800">
            Receipt No. {r.number}
            {r.voided && <span className="ml-2 rounded-full bg-red-100 px-2 py-0.5 text-xs font-medium text-red-800">Void</span>}
          </p>
          <p className="break-words text-xs text-stone-500">
            {r.how === "PRINT" ? "Made to print" : `E-mailed to ${r.sentTo.map((t) => t.name).join(" and ")}`} {formatLocalDay(r.createdAt)}
          </p>
          {r.voided && (
            <p className="break-words text-xs text-stone-500">
              Voided {formatLocalDay(r.voided.at)}: {r.voided.reason.replace(/[.]$/, "")}.{" "}
              {r.voided.sentTo.length ? `E-mailed to ${r.voided.sentTo.map((t) => t.name).join(" and ")}${r.voided.sentTo.some((t) => t.failed) ? ", but not every e-mail was delivered: tell them yourself" : ""}.` : "No tenant has an e-mail on file: tell them yourself."}
            </p>
          )}
          {replaced && <p className="text-xs italic text-stone-500">Replaced by a newer receipt.</p>}
          {changed && <p className="text-xs text-amber-700">The payment has changed since this receipt. Make a new one.</p>}
          {failed.length > 0 && <p className="text-xs text-red-700">The e-mail to {failed.map((t) => t.name).join(" and ")} couldn't be delivered. Give a paper receipt.</p>}
        </div>
        <div className="flex flex-wrap gap-2">
          <button type="button" onClick={() => open("pdf-url")} className={button}>
            PDF
          </button>
          {r.signed ? (
            <button type="button" onClick={() => open("signed/download-url")} className={button}>
              Signed copy ({formatLocalDay(r.signed.at)})
            </button>
          ) : (
            r.how === "PRINT" &&
            !replaced &&
            !r.voided && (
              <label className={`${button} cursor-pointer`}>
                {busy ? "Uploading..." : "Upload the signed copy"}
                <input type="file" accept={FILE_TYPES.join(",")} onChange={upload} disabled={busy} className="hidden" />
              </label>
            )
          )}
          {!readOnly && !replaced && !r.voided && !voiding && (
            <button type="button" onClick={() => setVoiding(true)} className={button}>
              Void
            </button>
          )}
        </div>
      </div>
      {voiding && (
        <div className="mt-2">
          <VoidForm
            help="The tenants are e-mailed this reason. The payment still counts: if it didn't go through, void the payment instead, and its receipt is voided with it."
            button="Void the receipt and tell the tenants"
            onVoid={async (reason) => {
              onChange(await api.post(`/api/receipts/${r.id}/void`, { reason }));
              setVoiding(false);
            }}
            onCancel={() => setVoiding(false)}
          />
        </div>
      )}
      {error && <p className="text-xs text-red-700">{error}</p>}
    </li>
  );
}
