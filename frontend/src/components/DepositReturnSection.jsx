import { useEffect, useState } from "react";
import { AddressBoxes, recordParts, columnsOf, lineOf, parseLine } from "./AddressFields";
import { useApi } from "../hooks/useApi";
import { formatDay } from "../lib/dates";

// The deposit return on the Settlement card (Taylor, 2026-12-04): when the
// statement is due under the place's law, what it must include, the PDFs the
// app makes, and how it reached each tenant. Everything here warns; nothing
// blocks. The rules are in the backend (depositReturn.js), from
// docs/deposit-return-research.md.

const money = (n) => `$${Number(n || 0).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
const TIME_ZONE = Intl.DateTimeFormat().resolvedOptions().timeZone;
const input = "rounded-lg border border-stone-300 px-2 py-1.5 text-sm focus:border-emerald-600 focus:outline-none";
const smallButton = "rounded-lg border border-stone-300 px-3 py-1 text-xs font-medium text-stone-700 hover:bg-stone-50";
const TONE = {
  ok: "border-emerald-200 bg-emerald-50 text-emerald-900",
  due: "border-stone-200 bg-stone-50 text-stone-800",
  waiting: "border-stone-200 bg-stone-50 text-stone-800",
  soon: "border-amber-200 bg-amber-50 text-amber-900",
  late: "border-red-200 bg-red-50 text-red-900",
};
const WHAT = { STATEMENT: "The statement (and any refund)", NOTICE: "A notice", REFUND: "The refund only" };
const METHOD = { MAIL: "Mailed", HAND: "Handed over", EMAIL: "E-mailed" };
const MAIL = { FIRST_CLASS: "First-class mail", CERTIFIED: "Certified mail", CERTIFIED_RETURN_RECEIPT: "Certified mail, return receipt (green card)", OTHER: "Other" };
const FILE_KIND = { MAIL_RECEIPT: "Certified mail receipt", RETURN_RECEIPT: "Return receipt (green card)", SIGNED_RECEIPT: "Signed receipt", OTHER: "Other file" };
const DATE_FIELD = {
  ADDRESS: ["forwardingAddressReceivedOn", "Forwarding address received on", "The day the tenant's forwarding address reached you."],
  DEMAND: ["depositDemandedOn", "Tenant asked for the deposit on", "The day the tenant asked for it back."],
  NEW_TENANT: ["newTenantMovedInOn", "New tenant moved in on", "The day the next tenant moved in or their tenancy began, if that's happened."],
};

function DateField({ label, help, value, onSave, disabled }) {
  return (
    <label className="block">
      <span className="mb-1 block font-medium text-stone-700">{label}</span>
      {help && <span className="mb-1 block text-xs text-stone-500">{help}</span>}
      <input type="date" disabled={disabled} defaultValue={value || ""} onBlur={(e) => e.target.value !== (value || "") && onSave(e.target.value || null)} className={`${input} disabled:bg-stone-50`} />
    </label>
  );
}

// A tenant's address to mail to: the forwarding address, else the mailing one.
const tenantParts = (t) => (t?.forwardingAddress ? recordParts(t, "forwarding", "forwardingAddress") : recordParts(t, "mailing", "mailingAddress"));

function DeliveryForm({ dr, initial, onSubmit, onCancel }) {
  // The address in parts (2026-12-09); `initial.address` may be an older one line.
  const [f, setF] = useState(() => ({ ...initial, address: initial.addressParts || parseLine(initial.address) }));
  const set = (patch) => setF({ ...f, ...patch });
  const pickTenant = (id) => {
    const t = dr.tenants.find((x) => x.id === id);
    set(t ? { tenantId: t.id, recipientName: t.name, address: lineOf(f.address) ? f.address : tenantParts(t), email: f.email || t.email || "", handedTo: f.handedTo || t.name } : { tenantId: "" });
  };
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        const { address, addressParts, ...rest } = f;
        onSubmit({ ...rest, ...columnsOf(address, "address") });
      }}
      className="space-y-2 rounded-lg border border-stone-200 bg-stone-50 p-3"
    >
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        <label className="block">
          <span className="mb-1 block text-xs font-medium text-stone-700">To</span>
          <select value={f.tenantId || ""} onChange={(e) => pickTenant(e.target.value)} className={`${input} w-full`}>
            <option value="">Someone else</option>
            {dr.tenants.map((t) => (
              <option key={t.id} value={t.id}>
                {t.name}
              </option>
            ))}
          </select>
          {dr.tenants.find((t) => t.id === f.tenantId)?.addressConfidential && <span className="mt-1 block text-xs font-medium text-red-700">This tenant's address is confidential: send this to them only.</span>}
        </label>
        {!f.tenantId && (
          <label className="block">
            <span className="mb-1 block text-xs font-medium text-stone-700">Name</span>
            <input value={f.recipientName} onChange={(e) => set({ recipientName: e.target.value })} className={`${input} w-full`} />
          </label>
        )}
        <label className="block">
          <span className="mb-1 block text-xs font-medium text-stone-700">What</span>
          <select value={f.what} onChange={(e) => set({ what: e.target.value })} className={`${input} w-full`}>
            {Object.entries(WHAT).map(([k, l]) => (
              <option key={k} value={k}>
                {l}
              </option>
            ))}
          </select>
        </label>
        <label className="block">
          <span className="mb-1 block text-xs font-medium text-stone-700">How</span>
          <select value={f.method} onChange={(e) => set({ method: e.target.value })} className={`${input} w-full`}>
            {Object.entries(METHOD).map(([k, l]) => (
              <option key={k} value={k}>
                {l}
              </option>
            ))}
          </select>
        </label>
        <label className="block">
          <span className="mb-1 block text-xs font-medium text-stone-700">{f.method === "HAND" ? "Handed over on" : f.method === "EMAIL" ? "E-mailed on" : "Mailed on"}</span>
          <input type="date" value={f.sentOn} onChange={(e) => set({ sentOn: e.target.value })} className={input} />
        </label>
        {f.method === "MAIL" && (
          <>
            <div className="text-xs sm:col-span-2">
              <AddressBoxes label="Address" value={f.address} onChange={(p) => set({ address: p })} />
            </div>
            <label className="block">
              <span className="mb-1 block text-xs font-medium text-stone-700">Service</span>
              <select value={f.mailService} onChange={(e) => set({ mailService: e.target.value })} className={`${input} w-full`}>
                <option value="">Pick one</option>
                {Object.entries(MAIL).map(([k, l]) => (
                  <option key={k} value={k}>
                    {l}
                  </option>
                ))}
              </select>
            </label>
            <label className="block">
              <span className="mb-1 block text-xs font-medium text-stone-700">Tracking number</span>
              <input value={f.trackingNumber} onChange={(e) => set({ trackingNumber: e.target.value })} className={`${input} w-full`} />
            </label>
          </>
        )}
        {f.method === "HAND" && (
          <label className="block">
            <span className="mb-1 block text-xs font-medium text-stone-700">Handed to</span>
            <input value={f.handedTo} onChange={(e) => set({ handedTo: e.target.value })} className={`${input} w-full`} />
          </label>
        )}
        {f.method === "EMAIL" && (
          <label className="block">
            <span className="mb-1 block text-xs font-medium text-stone-700">E-mail address</span>
            <input type="email" value={f.email} onChange={(e) => set({ email: e.target.value })} className={`${input} w-full`} />
          </label>
        )}
        <label className="block sm:col-span-2">
          <span className="mb-1 block text-xs font-medium text-stone-700">Note</span>
          <input value={f.notes} onChange={(e) => set({ notes: e.target.value })} className={`${input} w-full`} />
        </label>
      </div>
      {f.method === "EMAIL" && <p className="text-xs text-stone-500">E-mail sends the notice or statement; the money goes by check, in person or electronically.</p>}
      <div className="flex gap-2">
        <button type="submit" className="rounded-lg bg-emerald-700 px-3 py-1.5 text-xs font-medium text-white hover:bg-emerald-800">
          Save
        </button>
        <button type="button" onClick={onCancel} className="rounded-lg border border-stone-300 bg-white px-3 py-1.5 text-xs font-medium text-stone-700 hover:bg-stone-50">
          Cancel
        </button>
      </div>
    </form>
  );
}

function Delivery({ d, dr, base, run }) {
  const api = useApi();
  const [editing, setEditing] = useState(false);
  const [kind, setKind] = useState(d.method === "HAND" ? "SIGNED_RECEIPT" : d.mailService?.startsWith("CERTIFIED") ? "MAIL_RECEIPT" : "OTHER");
  const url = `${base}/deliveries/${d.id}`;
  const open = async (path, body) => {
    const { downloadUrl } = body ? await api.post(`${url}/${path}`, body) : await api.get(`${url}/${path}`);
    window.open(downloadUrl, "_blank", "noopener,noreferrer");
  };
  async function upload(file) {
    await run(async () => {
      const { uploadUrl, key } = await api.post(`${url}/files/upload-url`, { fileName: file.name, contentType: file.type });
      const put = await fetch(uploadUrl, { method: "PUT", headers: { "Content-Type": file.type }, body: file });
      if (!put.ok) throw new Error("Upload to storage failed");
      return api.post(`${url}/files/confirm`, { key, fileName: file.name, kind });
    });
  }
  if (editing)
    return (
      <DeliveryForm
        dr={dr}
        initial={{ tenantId: d.tenantId || "", recipientName: d.recipientName, what: d.what, method: d.method, sentOn: d.sentOn || "", address: d.address || "", addressParts: d.addressStreet || d.addressCity ? recordParts(d, "address", "address") : null, mailService: d.mailService || "", trackingNumber: d.trackingNumber || "", handedTo: d.handedTo || "", email: d.email || "", notes: d.notes || "" }}
        onCancel={() => setEditing(false)}
        onSubmit={async (f) => {
          if (await run(() => api.put(url, f))) setEditing(false);
        }}
      />
    );
  const certified = d.method === "MAIL" && d.mailService?.startsWith("CERTIFIED");
  return (
    <div className="space-y-1.5 rounded-lg border border-stone-200 p-3">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <p className="font-medium text-stone-800">
          {d.recipientName}: {WHAT[d.what].toLowerCase()}
        </p>
        <span className="flex gap-3">
          <button type="button" onClick={() => setEditing(true)} className="text-xs text-emerald-700 hover:underline">
            Edit
          </button>
          <button type="button" onClick={() => run(() => api.del(url))} className="text-xs text-red-600 hover:underline">
            Remove
          </button>
        </span>
      </div>
      <p className="text-stone-700">
        {METHOD[d.method]}
        {d.sentOn ? ` ${formatDay(d.sentOn)}` : <span className="text-amber-700"> (date not recorded)</span>}
        {d.method === "MAIL" && d.mailService ? `, ${MAIL[d.mailService].toLowerCase()}` : ""}
        {d.method === "MAIL" && d.address ? `, to ${d.address}` : ""}
        {d.method === "HAND" && d.handedTo ? `, to ${d.handedTo}` : ""}
        {d.method === "EMAIL" && d.email ? `, to ${d.email}` : ""}
        {d.trackingNumber ? `. Tracking: ${d.trackingNumber}` : ""}
      </p>
      {d.cameBackOn && <p className="text-amber-800">Came back undelivered {formatDay(d.cameBackOn)}.</p>}
      {d.notes && <p className="text-stone-600">{d.notes}</p>}
      {d.warnings.map((w) => (
        <p key={w} className="rounded bg-amber-50 px-2 py-1 text-amber-900">
          {w}
        </p>
      ))}
      {certified && !d.files.some((f) => f.kind === "RETURN_RECEIPT") && d.mailService === "CERTIFIED_RETURN_RECEIPT" && <p className="text-xs text-stone-500">Upload the green card when it comes back.</p>}
      {d.files.length > 0 && (
        <ul className="space-y-0.5">
          {d.files.map((f) => (
            <li key={f.id} className="flex flex-wrap items-center gap-2">
              <button type="button" onClick={() => run(() => open(`files/${f.id}/download-url`).then(() => null))} className="text-emerald-700 hover:underline">
                {FILE_KIND[f.kind]}: {f.fileName}
              </button>
              <button type="button" onClick={() => run(() => api.del(`${url}/files/${f.id}`))} className="text-xs text-red-600 hover:underline">
                Remove
              </button>
            </li>
          ))}
        </ul>
      )}
      <div className="flex flex-wrap items-center gap-2 pt-1">
        {d.method === "HAND" && (
          <button type="button" onClick={() => run(() => open("receipt-pdf", { timeZone: TIME_ZONE }).then(() => null))} className={smallButton}>
            {d.receiptPdfAt ? "Make the receipt again" : "Make a receipt to sign"}
          </button>
        )}
        <select value={kind} onChange={(e) => setKind(e.target.value)} className={`${input} py-1 text-xs`}>
          {Object.entries(FILE_KIND).map(([k, l]) => (
            <option key={k} value={k}>
              {l}
            </option>
          ))}
        </select>
        <label className={`${smallButton} cursor-pointer`}>
          Upload
          <input type="file" accept="application/pdf,image/jpeg,image/png" className="hidden" onChange={(e) => e.target.files[0] && upload(e.target.files[0])} />
        </label>
      </div>
      {d.method === "HAND" && <p className="text-xs text-stone-500">Print the receipt, have it signed when you hand it over, and upload the signed copy.</p>}
    </div>
  );
}

export default function DepositReturnSection({ s, base, closed, run }) {
  const api = useApi();
  const [adding, setAdding] = useState(false);
  const dr = s.depositReturn;
  if (!dr) return null;
  const f = s.figures;
  const g = dr.guide;
  const dl = dr.deadline;
  const save = (patch) => run(() => api.put(base, patch));
  const makePdf = (kind) =>
    run(async () => {
      const { downloadUrl } = await api.post(`${base}/statement-pdf`, { kind, timeZone: TIME_ZONE });
      window.open(downloadUrl, "_blank", "noopener,noreferrer");
      return api.get(base);
    });
  // Send (2026-12-12): e-mailed to each tenant with the PDF, recorded below and under Notices sent.
  const sendStatement = () => run(() => api.post(`${base}/send-statement`, { timeZone: TIME_ZONE }));
  const firstTenant = dr.tenants.find((t) => !dr.deliveries.some((d) => d.tenantId === t.id)) || dr.tenants[0];

  return (
    <div className="space-y-3 border-t border-stone-100 pt-3">
      <p className="font-medium text-stone-800">Deposit return</p>

      <div className={`space-y-1 rounded-lg border px-3 py-2 ${TONE[dr.status.tone]}`}>
        <p className="font-semibold">{dr.status.text}</p>
        {dl && !dl.noDeadline && <p className="text-sm">The law here: {dl.explain}.</p>}
        {dl?.noDeadline && <p className="text-sm">{dl.noDeadline}</p>}
        {dl?.second?.dueOn && <p className="text-sm">After the notice: due {formatDay(dl.second.dueOn)}.</p>}
        {(dr.status.tone === "late" || dr.status.tone === "soon") && dl?.consequence && <p className="text-sm">Late or incomplete: {dl.consequence}</p>}
        {g?.cite && <p className="text-xs opacity-75">{g.cite}</p>}
      </div>

      {dl && (dl.uses || []).some((k) => DATE_FIELD[k]) && (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {(dl.uses || [])
            .filter((k) => DATE_FIELD[k])
            .map((k) => {
              const [field, label, help] = DATE_FIELD[k];
              return <DateField key={k} label={label} help={help} value={dr[field]} disabled={closed} onSave={(v) => save({ [field]: v })} />;
            })}
        </div>
      )}
      {dl?.second && (
        <div className="space-y-1">
          <p className="text-sm text-stone-600">{dl.second.text}</p>
          <DateField label={dl.second.label} value={dr.noticeSentOn} disabled={closed} onSave={(v) => save({ noticeSentOn: v })} />
        </div>
      )}

      {g && (
        <details className="rounded-lg bg-stone-50 px-3 py-2" open={!closed}>
          <summary className="cursor-pointer font-medium text-stone-800">What the statement must include</summary>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-stone-700">
            {(g.statement.length ? g.statement : ["Each amount kept and why, itemized (the law here doesn't say more)"]).map((x) => (
              <li key={x}>{x}</li>
            ))}
            {g.interest && <li>{g.interest}</li>}
          </ul>
          {g.requiredText && <p className="mt-2 text-sm text-stone-600">The statement PDF prints the required wording in large bold type.</p>}
          {g.note && <p className="mt-2 text-sm text-stone-600">{g.note}</p>}
        </details>
      )}
      {dr.missingReceipts.length > 0 && (
        <p className="rounded-lg bg-amber-50 px-3 py-2 text-amber-900">
          The law here wants receipts, invoices or estimates with the statement. None yet for: {dr.missingReceipts.join(", ")}. Link each charge to its repair above (Link repair), and upload the invoice or receipts on that maintenance request.
        </p>
      )}
      {dr.payeeAll && f.refundDue > 0 && (
        <div className="space-y-1 rounded-lg bg-amber-50 px-3 py-2 text-amber-900">
          <p>The law here wants one check made out to every tenant ({dr.payeeAll}), unless they all agreed otherwise in writing. To split it, add a "How the deposit refund is split" addendum in Addenda above and have every tenant sign it.</p>
          <label className="block">
            <span className="mb-1 block text-xs font-medium">Check made out to</span>
            <input disabled={closed} defaultValue={dr.refundPayableTo || dr.payeeAll} onBlur={(e) => e.target.value !== (dr.refundPayableTo || "") && save({ refundPayableTo: e.target.value || null })} className={`${input} w-full bg-white`} />
          </label>
        </div>
      )}

      {dr.refundSplit && (
        <div className="rounded-lg bg-stone-50 px-3 py-2 text-stone-700">
          <p>Refund split by signed Addendum {dr.refundSplit.number}: each tenant is paid their share{f.refundDue > 0 ? "" : " of any refund"}.</p>
          <ul className="mt-1 list-disc pl-5">
            {dr.refundSplit.shares.map((s) => (
              <li key={s.tenantId}>
                {s.name}: {s.percent}%{f.refundDue > 0 && s.amount != null ? `, ${money(s.amount)}` : ""}
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="flex flex-wrap items-center gap-2">
        <button type="button" onClick={() => makePdf("STATEMENT")} className="rounded-lg bg-emerald-700 px-3 py-1.5 text-xs font-medium text-white hover:bg-emerald-800">
          {dr.statementPdfAt ? "Make the statement PDF again" : "Make the statement PDF"}
        </button>
        <button type="button" onClick={sendStatement} className={smallButton}>
          Send it to the tenants by e-mail
        </button>
        {g?.noticeForm && f.totalOwed > 0 && (
          <button type="button" onClick={() => makePdf("FL_NOTICE")} className={smallButton}>
            Make the notice of intention PDF
          </button>
        )}
        {dr.statementPdfAt && <span className="text-xs text-stone-500">Last made {new Date(dr.statementPdfAt).toLocaleString()}</span>}
      </div>
      <p className="text-xs text-stone-500">The PDF lists the deposits, every deduction and the result, with a signature line, and draws in the receipts' and the move-out inspection's photos.</p>

      <div className="space-y-2">
        <p className="font-medium text-stone-800">Sent to each tenant</p>
        {g?.method && <p className="text-sm text-stone-600">{g.method}</p>}
        {dr.deliveries.length === 0 && !adding && <p className="text-stone-500">Nothing recorded yet.</p>}
        {dr.deliveries.map((d) => (
          <Delivery key={d.id} d={d} dr={dr} base={base} run={run} />
        ))}
        {adding ? (
          <DeliveryForm
            dr={dr}
            initial={{
              tenantId: firstTenant?.id || "",
              recipientName: firstTenant?.name || "",
              what: dl?.second && !dr.noticeSentOn && f.totalOwed > 0 ? "NOTICE" : "STATEMENT",
              method: "MAIL",
              sentOn: new Date().toLocaleDateString("en-CA"),
              addressParts: firstTenant ? tenantParts(firstTenant) : null,
              mailService: g?.requiredMail ? g.requiredMail[g.requiredMail.length - 1] : "",
              trackingNumber: "",
              handedTo: firstTenant?.name || "",
              email: firstTenant?.email || "",
              notes: "",
            }}
            onCancel={() => setAdding(false)}
            onSubmit={async (form) => {
              if (await run(() => api.post(`${base}/deliveries`, form))) setAdding(false);
            }}
          />
        ) : (
          <button type="button" onClick={() => setAdding(true)} className="text-sm text-emerald-700 hover:underline">
            Record a delivery
          </button>
        )}
        <p className="text-xs text-stone-500">One for each tenant. Mailed: keep the certified mail receipt and the green card here, whether or not the law here asks for them. Delivery records stay editable after the settlement closes.</p>
      </div>
    </div>
  );
}

// The Deposits held line (Taylor, 2026-12-04): the deposit return's status,
// pointing to the Settlement card below.
const LINE_TONE = { ok: "text-emerald-800", due: "text-stone-700", waiting: "text-stone-700", soon: "text-amber-800", late: "text-red-700" };
export function DepositReturnLine({ leaseId, reload }) {
  const api = useApi();
  const [status, setStatus] = useState(null);
  useEffect(() => {
    api
      .get(`/api/leases/${leaseId}/settlement`)
      .then((s) => setStatus(s.depositReturn?.status || null))
      .catch(() => setStatus(null));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [leaseId, reload]);
  return (
    <p className="text-sm">
      {status && <span className={`font-medium ${LINE_TONE[status.tone]}`}>{status.text}. </span>}
      <a href="#settlement" className="text-emerald-700 hover:underline">
        See Settlement below
      </a>{" "}
      <span className="text-stone-500">for the statement, the refund and how it was sent.</span>
    </p>
  );
}
