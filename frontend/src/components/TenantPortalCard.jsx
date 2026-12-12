import { useEffect, useState } from "react";
import QRCode from "qrcode";
import { CardFrame, secondaryButton, primaryButton } from "./PageSections";

// The property's tenant portal link (docs/tenant-portal.md, 2026-12-08): one
// shareable link and QR code for anyone interested in the home, or already
// renting it. Turn it off, or replace it (the old one stops working). The QR
// code is made here in the browser, never by an outside service.
export default function TenantPortalCard({ api, property, readOnly }) {
  const [card, setCard] = useState(null);
  const [qr, setQr] = useState(null);
  const [error, setError] = useState(null);
  const [copied, setCopied] = useState(null);
  const base = `/api/properties/${property.id}/portal-link`;
  const url = card?.link ? `${window.location.origin}/join/${card.link.token}` : null;
  const place = `${property.address1}${property.address2 ? `, ${property.address2}` : ""}`;
  const message = url ? `To connect with me about ${place}, ${property.city}, make an account here: ${url}` : "";

  useEffect(() => {
    api.get(base).then(setCard).catch((e) => setError(e.message));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [property.id]);

  useEffect(() => {
    if (!url) return setQr(null);
    QRCode.toDataURL(url, { width: 512, margin: 2 }).then(setQr).catch(() => setQr(null));
  }, [url]);

  async function act(path, confirmText) {
    if (confirmText && !window.confirm(confirmText)) return;
    setError(null);
    try {
      setCard(await api.post(`${base}${path}`));
    } catch (e) {
      setError(e.message);
    }
  }

  async function copy(text, what) {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(what);
      setTimeout(() => setCopied(null), 2000);
    } catch {
      setError("Couldn't copy; select the text and copy it instead.");
    }
  }

  function printPage() {
    const w = window.open("", "_blank");
    if (!w) return setError("Your browser blocked the print page; allow pop-ups for this site.");
    w.document.write(
      `<!doctype html><title>${place}</title><body style="font-family:Poppins,Arial,sans-serif;text-align:center;padding:48px">` +
        `<h1 style="font-size:32px;margin:0 0 8px">Interested in this home?</h1>` +
        `<p style="font-size:20px;margin:0 0 24px">${place}, ${property.city}, ${property.state} ${property.zip}</p>` +
        `<img src="${qr}" style="width:360px;height:360px" alt="QR code">` +
        `<p style="font-size:18px">Scan to connect with the landlord, or visit</p><p style="font-size:14px;word-break:break-all">${url}</p>` +
        `<script>window.onload=()=>window.print()</script></body>`,
    );
    w.document.close();
  }

  const on = card?.link?.active;
  return (
    <CardFrame
      id="tenant-portal"
      title="Tenant portal"
      alwaysEditable
      note="One link and QR code for this home. Anyone who follows it makes an account and enters their contact details: someone already on file here with the same e-mail is connected to their record; anyone else shows up in Tenants as interested (Pending), nothing more."
    >
      {error && <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-red-700">{error}</p>}
      {card && !card.link && (
        <div className="space-y-2">
          <p className="text-stone-600">No link yet.</p>
          {!readOnly && (
            <button onClick={() => act("")} className={primaryButton}>
              Make a link
            </button>
          )}
        </div>
      )}
      {card?.link && (
        <div className="space-y-3">
          <p className={on ? "text-emerald-800" : "text-amber-800"}>
            {on ? "On: the link works." : "Off: the link doesn't work until you turn it back on."}
            {card.joined > 0 ? ` ${card.joined} ${card.joined === 1 ? "person has" : "people have"} come in through it.` : ""}
          </p>
          {on && (
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
              {qr && <img src={qr} alt="QR code for this home's portal link" className="h-40 w-40 shrink-0 rounded border border-stone-200" />}
              <div className="min-w-0 space-y-2">
                <p className="break-all rounded bg-stone-50 px-2 py-1 font-mono text-xs text-stone-700">{url}</p>
                <div className="flex flex-wrap gap-2">
                  <button onClick={() => copy(url, "link")} className={secondaryButton}>
                    {copied === "link" ? "Copied" : "Copy link"}
                  </button>
                  <button onClick={() => copy(message, "message")} className={secondaryButton}>
                    {copied === "message" ? "Copied" : "Copy a message to send"}
                  </button>
                  {qr && (
                    <a href={qr} download={`portal-qr-${place.replace(/[^a-z0-9]+/gi, "-").toLowerCase()}.png`} className={secondaryButton}>
                      Download QR code
                    </a>
                  )}
                  {qr && (
                    <button onClick={printPage} className={secondaryButton}>
                      Print a sign
                    </button>
                  )}
                </div>
                <p className="text-xs text-stone-500">To e-mail it to a tenant already on file, use "E-mail them the portal link" on their page. For anyone else, paste the message into a text or e-mail.</p>
              </div>
            </div>
          )}
          {!readOnly && (
            <div className="flex flex-wrap gap-3 border-t border-stone-100 pt-3">
              {on ? (
                <button onClick={() => act("/off")} className="text-sm text-stone-700 hover:underline">
                  Turn off
                </button>
              ) : (
                <button onClick={() => act("")} className="text-sm text-emerald-800 hover:underline">
                  Turn on
                </button>
              )}
              <button
                onClick={() => act("/replace", "Make a new link? The current link and QR code stop working for good, including any printed signs.")}
                className="text-sm text-stone-700 hover:underline"
              >
                Replace link
              </button>
            </div>
          )}
        </div>
      )}
    </CardFrame>
  );
}
