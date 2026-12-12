import { useEffect, useState } from "react";
import { useApi } from "../hooks/useApi";
import { CardFrame, PageHeader, secondaryButton } from "../components/PageSections";

const STATUS = { OUTBOX: "Kept here only", SENT: "Copy sent", FAILED: "Copy failed" };
const CHANNEL = { EMAIL: "E-mail", PHONE: "Phone alert" };
const KIND = { PORTAL_INVITE: "portal invite", SUMMARY: "daily summary" };
const EVENT = { delivered: "delivered", bounced: "bounced", complained: "marked as spam", delivery_delayed: "delayed" };
const when = (d) => new Date(d).toLocaleString("en-US", { month: "short", day: "numeric", year: "numeric", hour: "numeric", minute: "2-digit" });

// Development only (docs/notifications.md, principle 4; 2026-12-11): every
// e-mail and phone alert the app would have sent, with its text. Nothing goes
// to the person it is for; with RESEND_API_KEY and NOTIFY_DEV_EMAIL set, a copy
// of each e-mail goes to the development address, and with NTFY_TOPIC each
// phone alert goes to Taylor's phone (part 2).
export default function DevOutboxPage() {
  const api = useApi();
  const [data, setData] = useState(null);
  const [open, setOpen] = useState(null);
  const [error, setError] = useState(null);
  const [busy, setBusy] = useState(false);

  const load = () => api.get("/api/dev/outbox").then(setData).catch((e) => setError(e.message));
  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function run(path) {
    setBusy(true);
    setError(null);
    try {
      await api.post(path);
      await load();
    } catch (e) {
      setError(e.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Outbox (development)"
        subtitle={
          data
            ? data.sendsCopies
              ? `Every e-mail is kept here, and a copy goes to ${data.devAddress}.${data.phoneAlerts ? " Phone alerts go to your phone through ntfy." : ""} Nothing is sent to the person it's for.`
              : "Every e-mail is kept here. Nothing is sent anywhere (no RESEND_API_KEY and NOTIFY_DEV_EMAIL in backend/.env)."
            : ""
        }
        actions={
          <div className="flex flex-wrap gap-2">
            <button type="button" disabled={busy} onClick={() => run("/api/dev/outbox/test")} className={secondaryButton}>
              Send me a test notification
            </button>
            <button type="button" disabled={busy} onClick={() => run("/api/dev/outbox/daily")} className={secondaryButton}>
              Send the daily summary now
            </button>
            <button type="button" disabled={busy} onClick={() => run("/api/dev/outbox/check-deliveries")} className={secondaryButton}>
              Check for bounces now
            </button>
          </div>
        }
      />
      {error && <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>}
      <CardFrame title="Messages">
        {!data ? (
          <p className="text-sm text-stone-500">Loading...</p>
        ) : data.deliveries.length === 0 ? (
          <p className="text-sm text-stone-500">Nothing yet.</p>
        ) : (
          <ul className="divide-y divide-stone-100 text-sm">
            {data.deliveries.map((d) => (
              <li key={d.id} className="py-2.5">
                <button type="button" onClick={() => setOpen(open === d.id ? null : d.id)} className="block w-full text-left">
                  <span className="block font-medium text-stone-900">{d.subject}</span>
                  <span className="block text-xs text-stone-500">
                    {CHANNEL[d.channel] || d.channel} · For {d.toAddress} · {when(d.createdAt)} · {STATUS[d.status] || d.status}
                    {KIND[d.kind] ? ` · ${KIND[d.kind]}` : ""}
                    {d.lastEvent ? ` · ${EVENT[d.lastEvent] || d.lastEvent}` : ""}
                    {d.error ? ` · ${d.error}` : ""}
                  </span>
                </button>
                {open === d.id && <pre className="mt-2 whitespace-pre-wrap rounded-lg bg-stone-50 p-3 font-sans text-stone-700">{d.text}</pre>}
              </li>
            ))}
          </ul>
        )}
      </CardFrame>
    </div>
  );
}
