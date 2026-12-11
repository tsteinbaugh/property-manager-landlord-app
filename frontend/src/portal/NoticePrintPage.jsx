import { useEffect, useState } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import { useApi } from "../hooks/useApi";
import PortalLayout from "./PortalLayout";

// The tenant's written notice of intent to move out, and a receipt the
// landlord signs when it's handed over, printed from the portal (Taylor,
// 2026-12-10). Offered everywhere: where the law requires writing it is the
// true notice, elsewhere the surest proof. A signature line for every tenant on
// the lease (never a guarantor) when everyone is moving out, else the sender's. Dates are left to fill in by hand, so a notice
// signed or handed over later never carries the wrong day.
const line = "inline-block min-w-[10rem] border-b border-stone-500";

function Blank({ label, wide }) {
  return (
    <p className="flex flex-wrap items-end gap-2">
      <span>{label}</span>
      <span className={`${line} ${wide ? "flex-1" : ""}`}>&nbsp;</span>
    </p>
  );
}

export default function NoticePrintPage() {
  const { accessId, noticeId } = useParams();
  const [params] = useSearchParams();
  const receipt = params.get("doc") === "receipt";
  const api = useApi();
  const [r, setR] = useState(null);
  const [error, setError] = useState(null);
  useEffect(() => {
    api.get(`/api/portal/rentals/${accessId}`).then(setR).catch((e) => setError(e.message));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [accessId]);

  const lease = r?.leases?.find((l) => (l.notices || []).some((n) => n.id === noticeId));
  const n = lease?.notices.find((x) => x.id === noticeId);
  const back = (
    <Link to={`/portal/rentals/${accessId}`} className="text-sm font-medium text-emerald-800 hover:underline print:hidden">
      ← Back to your rental
    </Link>
  );
  if (error || (r && !n))
    return (
      <PortalLayout>
        {back}
        <p className="text-red-700">{error || "Notice not found."}</p>
      </PortalLayout>
    );
  if (!n) return <PortalLayout>Loading…</PortalLayout>;

  const p = r.property;
  const home = [[p.address1, p.address2].filter(Boolean).join(", "), [p.city, [p.state, p.zip].filter(Boolean).join(" ")].filter(Boolean).join(", ")].filter(Boolean).join(", ");
  // Everyone moving out signs; "only me" is the sender's alone (Taylor, 2026-12-10).
  const tenants = n.everyone ? (lease.tenants || []).filter((t) => t.role !== "GUARANTOR").map((t) => t.name) : [n.givenBy].filter(Boolean);
  const names = tenants.join(", ").replace(/, ([^,]*)$/, " and $1");
  const one = tenants.length < 2;
  const c = r.contacts || {};
  const manager = c.manager ? c.manager.company || c.manager.name : null;
  const landlord = c.owner?.name || null;
  const address = c.notices?.address || c.manager?.address || null;
  // Spelled out on a notice, so the day can't be misread.
  const day = new Date(`${String(n.moveOutOn).slice(0, 10)}T00:00:00Z`).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });

  return (
    <PortalLayout>
      <div className="space-y-2 print:hidden">
        {back}
        <p className="text-stone-700">
          {receipt
            ? "If you hand your notice over in person, bring this with it: your landlord (or their agent) fills it in and signs it, and you keep it with your own copy of the notice."
            : "Print this, have every tenant sign it, and keep a copy. Deliver it in a way you can prove: certified mail with a return receipt, or hand it over with the receipt for your landlord to sign."}
        </p>
        {!address && !receipt && <p className="text-amber-900">Your landlord hasn't given an address for notices here. Ask them where to send it, and write it in.</p>}
        <button type="button" onClick={() => window.print()} className="rounded-lg bg-emerald-700 px-3 py-1.5 font-medium text-white hover:bg-emerald-800">
          Print
        </button>
      </div>

      <article className="space-y-5 rounded-lg border border-stone-200 bg-white p-5 text-stone-900 print:border-0 print:p-0 md:p-8">
        {receipt ? (
          <>
            <h1 className="text-xl font-semibold">Receipt of written notice</h1>
            <p>
              I received a written notice from {names || "the tenant"}, tenant{one ? "" : "s"} of {home}, that they intend to move out and end the tenancy on {day}
              {n.noRenewal ? " and not renew the lease" : ""}.
            </p>
            <Blank label="Received on (date):" />
            <Blank label="At (time):" />
            <Blank label="Received by (print name):" wide />
            <Blank label="Signature (landlord or landlord's agent):" wide />
          </>
        ) : (
          <>
            <h1 className="text-xl font-semibold">{n.noRenewal ? "Notice of nonrenewal and intent to move out" : "Notice of intent to move out"}</h1>
            <Blank label="Date:" />
            <div>
              <p>To: {[landlord, manager && manager !== landlord ? `c/o ${manager}` : null].filter(Boolean).join(", ") || <span className={line}>&nbsp;</span>}</p>
              {address ? <p className="whitespace-pre-line">{address}</p> : <Blank label="Address:" wide />}
            </div>
            <p>Property: {home}</p>
            <p>
              {one ? "I" : "We"}, {names || "the tenant named below"}, give notice that {one ? "I" : "we"} will move out of {home} and end {one ? "my" : "our"} tenancy on {day}
              {n.noRenewal ? `, and that ${one ? "I do" : "we do"} not intend to renew the lease` : ""}. By the end of that day {one ? "I" : "we"} will have removed all {one ? "my" : "our"} belongings, returned every key, fob and remote, and handed the home back to you.
            </p>
            <div className="space-y-1">
              <p>{one ? "My" : "Our"} forwarding address:</p>
              <Blank label="" wide />
              <Blank label="" wide />
            </div>
            <div className="space-y-5 pt-2">
              {(tenants.length ? tenants : [null]).map((t, i) => (
                <div key={i} className="space-y-2">
                  <Blank label="Signature:" wide />
                  <p className="flex flex-wrap gap-x-6 gap-y-2">
                    <span>Name: {t || <span className={line}>&nbsp;</span>}</span>
                    <span className="flex items-end gap-2">
                      Date: <span className={line}>&nbsp;</span>
                    </span>
                  </p>
                </div>
              ))}
            </div>
          </>
        )}
      </article>
    </PortalLayout>
  );
}
