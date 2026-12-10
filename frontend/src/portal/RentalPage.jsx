import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useApi } from "../hooks/useApi";
import PortalLayout from "./PortalLayout";
import ConsentQuestion from "./ConsentQuestion";
import { formatDay, formatLocalDay } from "../lib/dates";
import { PERIOD_STATUS, monthLabel } from "../lib/rentTrackerStatus";

const money = (n) => (n == null ? "" : `$${Number(n).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`);
const ordinal = (n) => `${n}${["th", "st", "nd", "rd"][(n % 100 > 10 && n % 100 < 14) || n % 10 > 3 ? 0 : n % 10]}`;
const ROLE = { PRIMARY: "Tenant", CO_TENANT: "Co-tenant" };
const DEPOSIT = { SECURITY: "Security deposit", PET: "Pet deposit" };
const link = "font-medium text-emerald-800 hover:underline";
const wrap = "[overflow-wrap:anywhere]";

function Card({ title, children }) {
  return (
    <section className="space-y-3 rounded-xl border border-stone-200 bg-white p-5 text-sm shadow-sm">
      <h2 className="text-base font-semibold text-stone-900">{title}</h2>
      {children}
    </section>
  );
}
const Row = ({ label, children }) =>
  children ? (
    <p className={`text-stone-700 ${wrap}`}>
      <span className="font-medium text-stone-800">{label}:</span> {children}
    </p>
  ) : null;

// One rental in the tenant portal (part 2, read-only; docs/tenant-portal.md,
// 2026-12-09): the lease and documents, rent and charges, the deposit,
// contacts and the property. Paying, signing, repairs and changes come later.
export default function RentalPage() {
  const { accessId } = useParams();
  const api = useApi();
  const [r, setR] = useState(null);
  const [isLandlord, setIsLandlord] = useState(false);
  const [consent, setConsent] = useState(undefined);
  const [error, setError] = useState(null);

  useEffect(() => {
    api.get(`/api/portal/rentals/${accessId}`).then(setR).catch((e) => setError(e.message));
    api
      .get("/api/portal/me")
      .then((m) => {
        setIsLandlord(m.isLandlord);
        setConsent(m.rentals.find((x) => x.accessId === accessId)?.consent ?? null);
      })
      .catch(() => {});
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [accessId]);

  // A file opens in a new tab; the tab opens first so the browser allows it.
  async function open(kind, id) {
    const w = window.open("", "_blank");
    try {
      const { url } = await api.get(`/api/portal/rentals/${accessId}/files/${kind}/${id}`);
      if (w) w.location = url;
      else window.location.href = url;
    } catch (e) {
      w?.close();
      setError(e.message);
    }
  }
  const FileButton = ({ kind, id, children }) => (
    <button type="button" onClick={() => open(kind, id)} className={link}>
      {children}
    </button>
  );

  if (!r) return <PortalLayout isLandlord={isLandlord}>{error ? <p className="text-sm text-red-700">{error}</p> : <p className="text-sm text-stone-500">Loading...</p>}</PortalLayout>;

  const p = r.property;
  const current = r.leases.find((l) => l.id === r.currentLeaseId);
  const others = r.leases.filter((l) => l.id !== r.currentLeaseId);
  const shown = current || others[0];

  return (
    <PortalLayout isLandlord={isLandlord}>
      <Link to="/portal" className="text-sm text-emerald-800 hover:underline">
        ← My rentals
      </Link>
      <div>
        <h1 className="text-xl font-semibold text-stone-900">
          {p.address1}
          {p.address2 ? `, ${p.address2}` : ""}
        </h1>
        <p className="text-sm text-stone-600">
          {p.city}, {p.state} {p.zip}
          {r.landlordName ? ` · Landlord: ${r.landlordName}` : ""}
        </p>
      </div>
      {error && <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>}

      {r.leases.length === 0 && (
        <Card title="Your lease">
          <p className="text-stone-700">There's no lease for you here yet. Once the landlord gives you a lease to sign, it shows here with the rent, the deposit, contacts and the home's rules.</p>
        </Card>
      )}

      <Link to={`/portal/rentals/${accessId}/details`} className="block space-y-1 rounded-xl border border-stone-200 bg-white p-5 text-sm shadow-sm hover:border-emerald-300">
        <h2 className="text-base font-semibold text-stone-900">My details</h2>
        <p className="text-stone-600">Your phone, e-mail, emergency contact, renter's insurance, vehicles and household, and your plans for moving out.</p>
      </Link>
      {r.leases.length > 0 && (
        <Link to={`/portal/rentals/${accessId}/repairs`} className="block space-y-1 rounded-xl border border-stone-200 bg-white p-5 text-sm shadow-sm hover:border-emerald-300">
          <h2 className="text-base font-semibold text-stone-900">Repairs</h2>
          <p className="text-stone-600">{current ? "Ask for a repair, with photos, and see where your requests stand." : "Your repair requests and where they stood."}</p>
        </Link>
      )}
      {r.leases.length > 0 && (
        <Link to={`/portal/rentals/${accessId}/inspections`} className="block space-y-1 rounded-xl border border-stone-200 bg-white p-5 text-sm shadow-sm hover:border-emerald-300">
          <h2 className="text-base font-semibold text-stone-900">Inspections</h2>
          <p className="text-stone-600">The move-in basics form, the move-in and move-out inspections your landlord gives you to review, and your own move-in inspection form where your state has one.</p>
        </Link>
      )}
      {current && <LeaseCard lease={current} current FileButton={FileButton} />}
      {shown && <RentCard lease={shown} />}
      {shown && <DepositCard lease={shown} FileButton={FileButton} />}
      {shown && <DocumentsCard lease={shown} FileButton={FileButton} />}
      {r.contacts && <ContactsCard c={r.contacts} />}
      {r.propertyInfo && <PropertyCard info={r.propertyInfo} codes={r.entryCodes} />}
      {others.length > 0 && (
        <>
          <h2 className="pt-2 text-base font-semibold text-stone-900">{current ? "Earlier leases" : "Your leases"}</h2>
          {others.map((l) => (
            <LeaseCard key={l.id} lease={l} FileButton={FileButton} />
          ))}
        </>
      )}
      {consent !== undefined && <ConsentCard accessId={accessId} consent={consent} onChange={setConsent} />}
      {r.leases.length > 0 && (
        <p className="px-1 text-sm text-stone-600">
          Coming to the portal: paying and signing online. Until then, contact the landlord directly.
        </p>
      )}
    </PortalLayout>
  );
}

// Their answer on receiving documents electronically, and changing it; every answer is kept.
function ConsentCard({ accessId, consent, onChange }) {
  const api = useApi();
  const [editing, setEditing] = useState(false);
  const [error, setError] = useState(null);
  async function answer(consented) {
    if (consented === null) return;
    setError(null);
    try {
      const r = await api.post(`/api/portal/rentals/${accessId}/consent`, { consented });
      onChange(r.consent);
      setEditing(false);
    } catch (e) {
      setError(e.message);
    }
  }
  return (
    <Card title="Documents electronically">
      {error && <p className="text-red-700">{error}</p>}
      {editing ? (
        <ConsentQuestion value={consent?.consented ?? null} onChange={answer} />
      ) : (
        <p className="text-stone-700">
          {consent?.consented ? "You agreed to receive documents electronically" : "You chose paper: the landlord gives you documents on paper"}
          {consent ? ` (${formatLocalDay(consent.at)}).` : "."}{" "}
          <button type="button" onClick={() => setEditing(true)} className={link}>
            Change
          </button>
        </p>
      )}
    </Card>
  );
}

function LeaseCard({ lease: l, current, FileButton }) {
  const term = `${formatDay(l.startDate)} to ${l.endDate ? formatDay(l.endDate) : "no end date"}${l.status === "MONTH_TO_MONTH" ? ", now month to month" : ""}`;
  return (
    <Card title={current ? "Your lease" : `Lease, ${formatDay(l.startDate)}`}>
      {!l.signed && <p className="rounded-lg bg-amber-50 px-3 py-2 text-amber-800">Out for signing. Signing in the portal is coming later: sign it the way the landlord asks.</p>}
      <Row label="Term">{term}</Row>
      <Row label="Rent">
        {money(l.monthlyRent)} a month{l.rentDueDay ? `, due on the ${ordinal(l.rentDueDay)}` : ""}
        {l.petRent ? `, plus ${money(l.petRent)} pet rent` : ""}
      </Row>
      <Row label="Security deposit">{l.securityDeposit ? money(l.securityDeposit) : null}</Row>
      <Row label="On the lease">{l.tenants.map((t) => `${t.name}${t.you ? " (you)" : ""}${t.role === "CO_TENANT" ? ", co-tenant" : ""}`).join("; ")}</Row>
      {l.leftOn && <Row label="You left this lease">{formatDay(l.leftOn)}</Row>}
      {l.fees.length > 0 && (
        <div>
          <p className="font-medium text-stone-800">Fees</p>
          <ul className="list-disc pl-5 text-stone-700">
            {l.fees.map((f, i) => (
              <li key={i}>
                {f.name}: {f.amount != null ? money(f.amount) : f.amountNote}
                {f.frequency === "MONTHLY" ? " a month" : ""}
                {f.refundable ? " (refundable)" : ""}
              </li>
            ))}
          </ul>
        </div>
      )}
      <div className="flex flex-wrap gap-x-4 gap-y-1">
        {l.files.signedCopy && (
          <FileButton kind="lease-signed" id={l.id}>
            Signed lease
          </FileButton>
        )}
        {l.files.copyForSignature && !l.files.signedCopy && (
          <FileButton kind="lease-copy" id={l.id}>
            The lease
          </FileButton>
        )}
      </div>
      {l.addenda.length > 0 && (
        <div>
          <p className="font-medium text-stone-800">Addenda</p>
          <ul className="space-y-1 text-stone-700">
            {l.addenda.map((a) => (
              <li key={a.id} className="flex flex-wrap gap-x-3">
                <span>
                  {a.title}
                  {a.signed ? "" : " (out for signing)"}
                </span>
                {a.signedCopy && (
                  <FileButton kind="addendum-signed" id={a.id}>
                    Signed copy
                  </FileButton>
                )}
                {a.copyForSignature && !a.signedCopy && (
                  <FileButton kind="addendum-copy" id={a.id}>
                    Open
                  </FileButton>
                )}
              </li>
            ))}
          </ul>
        </div>
      )}
    </Card>
  );
}

function RentCard({ lease: l }) {
  if (!l.signed || !l.rent) return null;
  const owed = l.rent.filter((x) => x.status !== "UPCOMING").reduce((n, x) => n + Math.max(0, x.balance), 0) + l.charges.reduce((n, c) => n + c.unpaid, 0);
  return (
    <Card title="Rent and charges">
      <p className="text-stone-700">
        As the landlord recorded it{owed > 0 ? `: ${money(owed)} unpaid.` : ": nothing unpaid."} If something looks wrong, contact the landlord. Paying in the portal is coming later.
      </p>
      <ul className="divide-y divide-stone-100">
        {l.rent.map((x) => {
          const s = PERIOD_STATUS[x.status] || { label: x.status, className: "bg-stone-100 text-stone-600" };
          return (
            <li key={x.period} className="flex flex-wrap items-center justify-between gap-2 py-2">
              <div>
                <p className="font-medium text-stone-800">{monthLabel(x.period)}</p>
                <p className="text-xs text-stone-500">
                  Due {formatDay(x.dueDate)} · {money(x.expected)}
                  {x.lateFee ? ` incl. ${money(x.lateFee)} late fee` : ""}
                  {x.lateFeeWaived ? " (late fee waived)" : ""} · paid {money(x.paid)}
                </p>
              </div>
              <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${s.className}`}>{s.label}</span>
            </li>
          );
        })}
      </ul>
      {l.charges.length > 0 && (
        <div>
          <p className="font-medium text-stone-800">Other charges</p>
          <ul className="space-y-1 text-stone-700">
            {l.charges.map((c, i) => (
              <li key={i}>
                {c.title}, {formatDay(c.chargedOn)}: {money(c.amount)}
                {c.unpaid > 0 ? `, ${money(c.unpaid)} unpaid` : ", paid"}
              </li>
            ))}
          </ul>
        </div>
      )}
    </Card>
  );
}

function DepositCard({ lease: l, FileButton }) {
  if (!l.deposits.length && !l.settlement && !l.depositHeldAt) return null;
  const s = l.settlement;
  return (
    <Card title="Deposit">
      {l.deposits.map((d) => (
        <Row key={d.type} label={DEPOSIT[d.type] || d.type}>
          {money(d.amountHeld)} received {formatDay(d.dateReceived)}
          {d.returnedAmount != null ? `; ${money(d.returnedAmount)} returned ${formatDay(d.returnedDate)}` : ""}
        </Row>
      ))}
      <Row label="Where it's held">{l.depositHeldAt}</Row>
      {l.moveOut?.movedOutOn && <Row label="Moved out">{formatDay(l.moveOut.movedOutOn)}</Row>}
      {s && (
        <div className="space-y-1 rounded-lg bg-stone-50 px-3 py-2">
          <p className="font-medium text-stone-800">{s.final ? "Final deposit statement" : `Deposit statement${s.statementSentOn ? `, sent ${formatDay(s.statementSentOn)}` : ""}`}</p>
          {s.rentOwed > 0 && <p>Rent owed: {money(s.rentOwed)}</p>}
          {s.lateFeesOwed > 0 && <p>Late fees owed: {money(s.lateFeesOwed)}</p>}
          {s.charges.map((c, i) => (
            <p key={i}>
              {c.description}: {money(c.amount)}
            </p>
          ))}
          <p>Deposits held: {money(s.depositsHeld)}</p>
          {s.interest > 0 && <p>Interest: {money(s.interest)}</p>}
          {s.paymentsTotal > 0 && <p>You paid since: {money(s.paymentsTotal)}</p>}
          <p className="font-medium text-stone-800">
            {s.refundDue > 0 ? `Refund to you: ${money(s.refundDue)}${s.refundPaidOn ? `, paid ${formatDay(s.refundPaidOn)}` : ""}` : s.balanceOwed > 0 ? `You owe: ${money(s.balanceOwed)}` : "Nothing owed either way."}
          </p>
          {s.statement && (
            <FileButton kind="statement" id={l.id}>
              The statement
            </FileButton>
          )}
        </div>
      )}
    </Card>
  );
}

function DocumentsCard({ lease: l, FileButton }) {
  if (!l.documents.length) return null;
  return (
    <Card title="Documents the landlord gave you">
      <ul className="space-y-3">
        {l.documents.map((d) => (
          <li key={d.id} className="space-y-0.5">
            <p className="font-medium text-stone-800">{d.title}</p>
            <p className="text-xs text-stone-500">Given {formatDay(d.givenOn)}</p>
            <div className="flex flex-wrap gap-x-4 gap-y-1">
              {d.signedCopy && (
                <FileButton kind="document-signed" id={d.id}>
                  Signed copy
                </FileButton>
              )}
              {d.written && (
                <FileButton kind="document-written" id={d.id}>
                  Open
                </FileButton>
              )}
              {d.propertyFile && (
                <FileButton kind="document-property" id={d.id}>
                  The file given
                </FileButton>
              )}
              {d.official.map((o) => (
                <a key={o.file} href={o.file} target="_blank" rel="noreferrer" className={link}>
                  {o.name}
                </a>
              ))}
              {d.officialPage && !d.official.length && (
                <a href={d.officialPage.url} target="_blank" rel="noreferrer" className={link}>
                  Official version
                </a>
              )}
            </div>
          </li>
        ))}
      </ul>
    </Card>
  );
}

function ContactsCard({ c }) {
  const m = c.manager;
  const rent = c.rent;
  return (
    <Card title="Contacts">
      <Row label="Owner">{[c.owner.name, c.owner.phone, c.owner.email].filter(Boolean).join(" · ")}</Row>
      {m && <Row label="Property manager">{[m.company, m.name, m.phone, m.email, m.address].filter(Boolean).join(" · ")}</Row>}
      <Row label="Emergencies">{c.emergencyPhone}</Row>
      <Row label="Repairs">{c.repairContact}</Row>
      <Row label="Notices to the landlord go to">{c.notices.address || c.notices.recipient}</Row>
      {c.notices.serviceAgent && <Row label="Agent for legal papers">{[c.notices.serviceAgent.name, c.notices.serviceAgent.address, c.notices.serviceAgent.phone].filter(Boolean).join(" · ")}</Row>}
      <Row label="Rent is paid to">{[rent.payee, rent.address, rent.phone].filter(Boolean).join(" · ")}</Row>
      <Row label="Ways to pay">{rent.forms}</Row>
      <Row label="In person">{rent.hours}</Row>
      {rent.portalUrl && (
        <Row label="Online">
          <a href={rent.portalUrl} target="_blank" rel="noreferrer" className={link}>
            {rent.portalUrl}
          </a>
        </Row>
      )}
      {c.utilities.length > 0 && (
        <div>
          <p className="font-medium text-stone-800">Utility companies</p>
          <ul className={`text-stone-700 ${wrap}`}>
            {c.utilities.map((u) => (
              <li key={u.kind}>
                {u.kind}: {u.name}
                {u.contact ? ` · ${u.contact}` : ""}
              </li>
            ))}
          </ul>
        </div>
      )}
    </Card>
  );
}

function PropertyCard({ info, codes }) {
  const t = info.trash;
  const empty =
    !codes?.length && !info.rules.length && !info.smoking && info.petsAllowed == null && !info.parking.types.length && !info.parking.guest && !Object.values(t).some(Boolean) && !info.mailbox && !info.utilities.length;
  return (
    <Card title="The home">
      {empty && <p className="text-stone-600">The landlord hasn't added the home's rules, parking, trash or utilities yet. Ask them if you need something.</p>}
      {codes?.length > 0 && (
        <div>
          <p className="font-medium text-stone-800">Entry codes</p>
          <ul className="text-stone-700">
            {codes.map((c) => (
              <li key={c.label}>
                {c.label}: <span className="font-mono">{c.code}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
      {info.rules.length > 0 && (
        <div>
          <p className="font-medium text-stone-800">Rules</p>
          <ol className="list-decimal space-y-1 pl-5 text-stone-700">
            {info.rules.map((x, i) => (
              <li key={i} className="whitespace-pre-wrap">
                {x}
              </li>
            ))}
          </ol>
        </div>
      )}
      <Row label="Smoking">{info.smoking && [info.smoking.policy, info.smoking.areas].filter(Boolean).join(": ")}</Row>
      <Row label="Pets">{info.petsAllowed == null ? null : info.petsAllowed ? "Allowed with the landlord's approval, as the lease says" : "Not allowed"}</Row>
      <Row label="Parking">{info.parking.types.join(", ")}</Row>
      {info.parking.guest && <Row label="Guest parking">{[info.parking.guest.where, info.parking.guest.limits].filter(Boolean).join("; ") || "Yes"}</Row>}
      <Row label="Trash pickup">{t.pickupDay}</Row>
      <Row label="Trash handled by">{t.hauling}</Row>
      <Row label="Trash cans kept">{t.canStorage}</Row>
      <Row label="Recycling kept">{t.recyclingLocation}</Row>
      {t.recyclingInstructions && <Row label="Recycling">{t.recyclingInstructions}</Row>}
      <Row label="Mailbox">{info.mailbox}</Row>
      {info.utilities.length > 0 && (
        <div>
          <p className="font-medium text-stone-800">Who pays the utilities</p>
          <ul className="text-stone-700">
            {info.utilities.map((u) => (
              <li key={u.kind}>
                {u.kind}: {u.whoPays}
              </li>
            ))}
          </ul>
        </div>
      )}
    </Card>
  );
}

