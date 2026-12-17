import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useApi } from "../hooks/useApi";
import { CardFrame } from "./PageSections";
import { editButton } from "./LeaseCard";
import { formatDay } from "../lib/dates";

// The end of a lease (Taylor, 2026-12-04/05; research in docs/renewal-research.md).
// The lease page's top card carries one line (when the lease ends and the next
// notice date) and a "Lease end" button. A fixed-term lease's chooser offers
// Renew, Month to month or Move out; a month-to-month lease's, Move out only
// (which also covers leaving early). Once a choice is made, the line shows it:
// the renewal, "month to month", or the Move-out card below. A renewal lease
// has its own card saying what it renews and the deposit carried over.
// Everything warns; nothing blocks.

const money = (n) => `$${Number(n || 0).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
const STAGE = { DRAFT: "draft", OUT_FOR_SIGNING: "out for signing", SIGNED: "signed" };
const today = () => new Date().toISOString().slice(0, 10);

// The Renewal card, on a lease made with Renew.
export default function RenewalCard({ lease }) {
  const r = lease.renewal?.renews;
  if (!r) return null;
  const warnings = lease.renewal.warnings || [];
  const required = lease.securityDepositTaken === false ? 0 : Number(lease.securityDepositAmount || 0);
  const diff = Math.round((required - r.carriedOver) * 100) / 100;
  return (
    <CardFrame id="renewal-of" title="Renewal" alwaysEditable>
      <p className="text-stone-700">
        This lease renews the{" "}
        <Link to={`/leases/${r.id}`} className="text-emerald-700 hover:underline">
          lease that ends {formatDay(r.endDate)}
        </Link>{" "}
        (rent there: {money(r.monthlyRent)}).
      </p>
      {r.depositsMoved ? (
        <p className="text-stone-600">The deposits held under the earlier lease moved to this one when it was signed. See Deposits held.</p>
      ) : (
        <p className="text-stone-600">
          Deposits held under the earlier lease: {money(r.carriedOver)}. They carry over to this lease when it's signed, as its "Deposit Carried Over" clause says.
          {required > 0 && diff > 0 && ` This lease asks for ${money(required)}, so ${money(diff)} more is to collect.`}
          {required > 0 && diff < 0 && ` This lease asks for ${money(required)}, so ${money(-diff)} goes back to the tenant when it starts.`}
          {r.carriedOver === 0 && " No deposit is recorded as held on the earlier lease; record it there under Deposits held if one was paid."}
        </p>
      )}
      {r.lastMonthHeld != null && (
        <p className="text-stone-600">
          Last month's rent held under the earlier lease: {money(r.lastMonthHeld)}. {r.lastMonthCarries ? "It carries over to this lease when it's signed." : "This lease doesn't collect it, so it stays with the earlier lease: it pays that lease's final month, or goes back to the tenant."}
        </p>
      )}
      {lease.stage !== "SIGNED" && lease.renewal.owed && <OwedAtRenewal owed={lease.renewal.owed} propertyId={lease.propertyId} />}
      {warnings.length > 0 && (
        <ul className="space-y-1">
          {warnings.map((w) => (
            <li key={w} className="rounded border border-amber-200 bg-amber-50 px-3 py-2 text-amber-900">
              {w}
            </li>
          ))}
        </ul>
      )}
    </CardFrame>
  );
}

// Owed at renewal (Taylor, 2026-12-06): what the tenants owe on this lease
// (Rent Tracker's unpaid rent and late fees, and unpaid charges for repairs),
// which may be collected before the renewal is signed, and apart from it a
// note for what's still unpaid on earlier leases: that stays on those leases
// and goes on the Settlement card at the final move-out. The deposit isn't
// touched during the tenancy; it carries over whole.
function OwedAtRenewal({ owed, propertyId }) {
  if (!owed) return null;
  const rentPart = (l) => [l.rent > 0 && `rent ${money(l.rent)}`, l.lateFees > 0 && `late fees ${money(l.lateFees)}`].filter(Boolean).join(", ");
  const earlier = owed.earlier?.leases || [];
  return (
    <div className="space-y-1">
      {owed.total > 0 ? (
        <div className="space-y-1 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-900">
          <p className="font-medium">Owed at renewal: {money(owed.total)}</p>
          <ul className="list-disc space-y-0.5 pl-5">
            {owed.leases.map((l) => (
              <li key={l.leaseId}>
                {rentPart(l)} (due {l.periods.map((p) => formatDay(p.dueDate)).join(", ")}), from{" "}
                <Link to={`/finances/${propertyId}`} className="underline">
                  Rent Tracker
                </Link>
              </li>
            ))}
            {owed.chargeList.map((c) => (
              <li key={c.requestId}>
                {c.title}: {money(c.unpaid)}
                {c.paid > 0 ? ` (${money(c.paid)} of ${money(c.amount)} paid)` : ""}
                {c.chargedOn ? `, charged ${formatDay(c.chargedOn)}` : ""}
              </li>
            ))}
          </ul>
          <p>
            {owed.canHoldSigning
              ? "You may make paying it a condition of signing the renewal. If they won't pay and you don't renew, the Settlement card at move-out takes it from the deposits."
              : "Here, not renewing is limited to the reasons the law lists, each with its own notice. A charge for damage or a late fee isn't one by itself, so bill it; unpaid rent goes through the law's own steps for unpaid rent. Whatever is still owed when the tenancy ends goes on the Settlement card, against the deposits."}{" "}
            The deposits carry over to the renewal whole: most places let a landlord use a deposit only when the tenancy ends.
          </p>
        </div>
      ) : (
        <p className="text-xs text-stone-600">Owed at renewal: nothing. The tenants are paid up on this lease's rent, late fees and charges.</p>
      )}
      {earlier.length > 0 && (
        <p className="rounded-lg border border-stone-200 bg-white px-3 py-2 text-xs text-stone-700">
          Still unpaid from earlier leases: {money(owed.earlier.total)} (
          {earlier
            .map((l) => `lease that ended ${formatDay(l.endDate)}: ${[rentPart(l), ...l.chargeList.map((c) => `${c.title} ${money(c.unpaid)}`)].filter(Boolean).join(", ")}`)
            .join("; ")}
          ). It stays on those leases and goes on the Settlement card at move-out.
        </p>
      )}
    </div>
  );
}

// Whether the lease page offers "Lease end": a lease that has started (Move
// out covers leaving early), or one whose reminder window has opened, with no
// move-out recorded yet. Not on a renewal still being drafted or signed.
export function leaseEndOffered(lease) {
  if (lease.deleted || lease.moveOut || lease.sale) return false;
  if (lease.renewal?.renews && lease.stage !== "SIGNED") return false;
  const started = lease.startDate && String(lease.startDate).slice(0, 10) <= today();
  const g = lease.renewal?.guide;
  return Boolean(started || (g && g.remindFrom <= today()));
}

// The top card's line and chooser.
export function LeaseEnd({ lease, onSaved, onMoveOut, onSold }) {
  const api = useApi();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [choice, setChoice] = useState(null);
  const [rent, setRent] = useState("");
  const [renewedEnd, setRenewedEnd] = useState("");
  // The checks on a higher rent, shown before recording (nothing blocks).
  const [periodWarnings, setPeriodWarnings] = useState(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(null);
  const g = lease.renewal?.guide || null;
  // A lease that renews itself (Taylor, 2026-12-07): on its renewal date, "Did it renew?".
  const auto = g?.autoRenewal || null;
  const periods = lease.renewal?.periods || [];
  const lastPeriod = periods[periods.length - 1] || null;
  const askRenewed = Boolean(auto && !lease.renewal?.renewals?.length && auto.renewsOn <= today() && lease.status !== "MONTH_TO_MONTH");
  const renewal = lease.renewal?.renewals?.[0] || null;
  const monthToMonth = lease.status === "MONTH_TO_MONTH" || lease.leaseType === "MONTH_TO_MONTH" || !lease.endDate;
  const next = g?.deadlines.find((d) => !d.passed && !d.sentOn) || null;
  const passed = g?.deadlines.filter((d) => d.passed) || [];
  const endsOn = g?.endsOn || (lease.endDate && String(lease.endDate).slice(0, 10));
  const ended = endsOn && endsOn < today();
  // Shown on the line once the renewal reminder starts, or while a renewal waits to be signed.
  const owedNow = (g && g.remindFrom <= today()) || (renewal && renewal.stage !== "SIGNED") ? lease.renewal?.owed?.total || 0 : 0;
  const increaseRule = g?.deadlines.find((d) => d.key === "increase")?.text || g?.increase || null;

  async function renew(e) {
    e.preventDefault();
    setBusy(true);
    setError(null);
    try {
      const created = await api.post(`/api/leases/${lease.id}/renew`, rent ? { monthlyRent: Number(rent) } : {});
      navigate(`/leases/${created.id}`);
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  async function startSale() {
    setBusy(true);
    setError(null);
    try {
      await api.put(`/api/leases/${lease.id}/sale`, {});
      setOpen(false);
      await onSaved?.();
      onSold?.();
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  async function recordRenewal(e) {
    e.preventDefault();
    setBusy(true);
    setError(null);
    try {
      const body = { endDate: renewedEnd || auto.suggestedEnd, monthlyRent: rent === "" ? undefined : Number(rent) };
      if (periodWarnings === null) {
        const checked = await api.post(`/api/leases/${lease.id}/renewal-periods`, { ...body, check: true });
        if (checked.warnings?.length) {
          setPeriodWarnings(checked.warnings);
          return;
        }
      }
      await api.post(`/api/leases/${lease.id}/renewal-periods`, body);
      setPeriodWarnings(null);
      setOpen(false);
      setChoice(null);
      setRent("");
      setRenewedEnd("");
      onSaved?.();
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  async function undoRenewal() {
    setBusy(true);
    setError(null);
    try {
      await api.del(`/api/leases/${lease.id}/renewal-periods/last`);
      onSaved?.();
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  async function goMonthToMonth() {
    setBusy(true);
    setError(null);
    try {
      await api.put(`/api/leases/${lease.id}`, { status: "MONTH_TO_MONTH" });
      setOpen(false);
      onSaved?.();
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  // What's already decided, in place of the next notice date.
  const decided = renewal ? (
    <>
      <Link to={`/leases/${renewal.id}`} className="text-emerald-700 hover:underline">
        Renewal
      </Link>{" "}
      from {formatDay(renewal.startDate)} at {money(renewal.monthlyRent)} ({STAGE[renewal.stage]})
    </>
  ) : lease.status === "MONTH_TO_MONTH" && lease.leaseType !== "MONTH_TO_MONTH" && lease.endDate ? (
    <>month to month after it</>
  ) : null;

  return (
    <div id="lease-end" className="scroll-mt-4 space-y-2">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
        <span className="text-stone-700">
          {endsOn && lease.leaseType !== "MONTH_TO_MONTH" ? `${ended ? "Ended" : "Ends"} ${formatDay(endsOn)}` : "Month to month"}
          {lastPeriod && ` (renewed itself from ${formatDay(lastPeriod.startDate)})`}
          {decided ? <> · {decided}</> : next ? ` · ${next.label.toLowerCase()} by ${formatDay(next.by)}` : ""}
        </span>
        {owedNow > 0 && <span className="text-xs font-medium text-amber-800">Owed: {money(owedNow)}</span>}
        {!decided && passed.length > 0 && <span className="text-xs font-medium text-red-700">{passed.map((d) => `${d.label.toLowerCase()} was due ${formatDay(d.by)}`).join("; ")}</span>}
        {askRenewed && (
          <span className="flex items-center gap-2 text-sm">
            <span className="font-medium text-stone-800">Did it renew?</span>
            <button type="button" onClick={() => { setOpen(true); setChoice("renewed"); }} className="rounded-lg border border-emerald-700 px-2 py-0.5 text-emerald-800 hover:bg-emerald-50">
              Yes
            </button>
            <button type="button" onClick={() => { setOpen(true); setChoice(null); }} className="rounded-lg border border-stone-300 px-2 py-0.5 text-stone-700 hover:bg-stone-100">
              No
            </button>
          </span>
        )}
        {/* Easy to find: the way to renew, go month to month or move out (Taylor, 2026-12-06). */}
        <button type="button" onClick={() => setOpen(!open)} className={open ? editButton : "rounded-lg border border-emerald-700 px-3 py-1 text-sm font-medium text-emerald-800 hover:bg-emerald-50"}>
          {open ? "Close" : "Lease end: renew or move out"}
        </button>
      </div>

      {open && (
        <div className="space-y-3 rounded-lg border border-stone-200 bg-stone-50 p-3 text-sm">
          <div className="flex flex-wrap gap-2">
            {auto && !monthToMonth && !renewal && <Choice label="It renewed itself" on={choice === "renewed"} onClick={() => setChoice("renewed")} />}
            {!monthToMonth && !renewal && <Choice label={auto ? "Renew with a new lease" : "Renew"} on={choice === "renew"} onClick={() => setChoice("renew")} />}
            {!monthToMonth && !renewal && <Choice label="Month to month" on={choice === "mtm"} onClick={() => setChoice("mtm")} />}
            <Choice label="Move out" on={choice === "out"} onClick={() => setChoice("out")} />
            {lease.stage === "SIGNED" && <Choice label="Property sold" on={choice === "sold"} onClick={() => setChoice("sold")} />}
          </div>

          {!choice && g && !monthToMonth && (
            <div className="space-y-1 text-xs text-stone-600">
              {g.deadlines.map((d) => (
                <p key={d.key} className={d.passed ? "text-red-800" : d.sentOn ? "text-emerald-700" : ""}>
                  <span className="font-medium">
                    {d.label}: by {formatDay(d.by)}
                    {d.passed ? " (passed)" : ""}.
                  </span>{" "}
                  {d.sentOn ? `Sent ${formatDay(d.sentOn)} (Notices sent).` : d.text}
                </p>
              ))}
              {[g.increase, g.nonrenewal].filter(Boolean).map((t) => (
                <p key={t}>{t}</p>
              ))}
            </div>
          )}

          {choice === "renewed" &&
            (auto.monthly ? (
              <div className="space-y-2">
                <p className="text-xs text-stone-600">This lease's renewal clause continues it month to month. Rent Tracker keeps billing each month on its terms until a move-out is recorded.</p>
                <button type="button" onClick={goMonthToMonth} disabled={busy} className="rounded-lg bg-emerald-700 px-3 py-2 text-sm font-medium text-white hover:bg-emerald-800 disabled:opacity-50">
                  It continues month to month
                </button>
              </div>
            ) : auto.renewsOn > today() ? (
              <p className="text-xs text-stone-600">It renews on {formatDay(auto.renewsOn)}: record the renewal from then.</p>
            ) : (
              <form onSubmit={recordRenewal} className="space-y-2">
                <p className="text-xs text-stone-600">
                  Records the further term on this lease, from {formatDay(auto.renewsOn)}. The signed lease doesn't change; Rent Tracker bills the new term, and the next renewal's dates show on the Renewal card.
                </p>
                <div className="flex flex-wrap items-end gap-2">
                  <label className="text-xs text-stone-600">
                    Last day of the renewal
                    <input type="date" value={renewedEnd || auto.suggestedEnd || ""} min={auto.renewsOn} onChange={(e) => { setRenewedEnd(e.target.value); setPeriodWarnings(null); }} className="mt-1 block rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm focus:border-emerald-600 focus:outline-none" />
                  </label>
                  <label className="text-xs text-stone-600">
                    Monthly rent (blank keeps {money(auto.currentRent)})
                    <input type="number" step="0.01" min="0.01" value={rent} onChange={(e) => { setRent(e.target.value); setPeriodWarnings(null); }} className="mt-1 block w-36 rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm focus:border-emerald-600 focus:outline-none" />
                  </label>
                  <button type="submit" disabled={busy} className="rounded-lg bg-emerald-700 px-3 py-2 text-sm font-medium text-white hover:bg-emerald-800 disabled:opacity-50">
                    {periodWarnings?.length ? "Record it anyway" : "Record the renewal"}
                  </button>
                </div>
                {periodWarnings?.map((w) => (
                  <p key={w} className="rounded-lg border border-amber-300 bg-amber-50 px-3 py-2 text-xs text-amber-900">
                    {w}
                  </p>
                ))}
              </form>
            ))}

          {lastPeriod && choice === null && (
            <p className="text-xs text-stone-600">
              Renewed itself from {formatDay(lastPeriod.startDate)} to {formatDay(lastPeriod.endDate)} at {money(lastPeriod.monthlyRent)}.{" "}
              <button type="button" onClick={undoRenewal} disabled={busy} className="text-emerald-700 hover:underline">
                Undo
              </button>
            </p>
          )}

          {choice === "renew" &&
            (lease.property?.archived ? (
              <p className="text-xs text-stone-600">This property is archived: unarchive it to renew.</p>
            ) : (
              <form onSubmit={renew} className="space-y-2">
                <p className="text-xs text-stone-600">
                  Makes a new lease for the same tenants, as a draft, starting {g ? formatDay(g.renewalStart) : "the day after this one ends"}, with this lease's answers, fees and clauses in today's wording. The deposits held carry over when it's signed.
                </p>
                {increaseRule && <p className="text-xs text-stone-600">{increaseRule}</p>}
                <OwedAtRenewal owed={lease.renewal?.owed} propertyId={lease.propertyId} />
                <p className="text-xs text-stone-600">
                  An optional{" "}
                  <a href="#inspection-renewal" className="text-emerald-700 hover:underline">
                    walk-through before renewal
                  </a>{" "}
                  (under Inspections) records the home's condition beside the move-in; damage you find is charged to the tenants on a maintenance request.
                </p>
                {g?.deposit && <p className="text-xs text-stone-600">{g.deposit}</p>}
                {g?.returnAtEnd && <p className="text-xs text-amber-800">Sign the renewal before {formatDay(g.endsOn)}: this place's deposit law starts its return clock when a lease ends and says nothing about renewals.</p>}
                <div className="flex flex-wrap items-end gap-2">
                  <label className="text-xs text-stone-600">
                    New monthly rent (blank keeps {money(lease.monthlyRent)})
                    <input type="number" step="0.01" min="0.01" value={rent} onChange={(e) => { setRent(e.target.value); setPeriodWarnings(null); }} className="mt-1 block w-36 rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm focus:border-emerald-600 focus:outline-none" />
                  </label>
                  <button type="submit" disabled={busy} className="rounded-lg bg-emerald-700 px-3 py-2 text-sm font-medium text-white hover:bg-emerald-800 disabled:opacity-50">
                    Make the renewal
                  </button>
                </div>
              </form>
            ))}

          {choice === "mtm" && (
            <div className="space-y-2">
              {g?.staying && <p className="text-xs text-stone-600">{g.staying}</p>}
              <p className="text-xs text-stone-600">Rent Tracker keeps billing each month on this lease's terms after {formatDay(lease.endDate)}, until a move-out is recorded.</p>
              <button type="button" onClick={goMonthToMonth} disabled={busy} className="rounded-lg bg-emerald-700 px-3 py-2 text-sm font-medium text-white hover:bg-emerald-800 disabled:opacity-50">
                Continue month to month
              </button>
            </div>
          )}

          {/* Selling a rented property (Taylor, 2026-12-05): both paths. */}
          {choice === "sold" && (
            <div className="space-y-3">
              <div className="space-y-1">
                <p className="font-medium text-stone-800">The lease goes with the sale</p>
                <p className="text-xs text-stone-600">The buyer takes over as landlord, with the tenants in place. The Sale card records the date, the buyer, the deposits handed over and the notice to the tenants, beside this place's rules. Rent Tracker stops billing at the sale.</p>
                <button type="button" onClick={startSale} disabled={busy} className="rounded-lg bg-emerald-700 px-3 py-2 text-sm font-medium text-white hover:bg-emerald-800 disabled:opacity-50">
                  Record the sale
                </button>
              </div>
              <div className="space-y-1">
                <p className="font-medium text-stone-800">The tenants agree to end the lease before the sale</p>
                <p className="text-xs text-stone-600">
                  Make a termination addendum under{" "}
                  <a href="#addenda" onClick={() => setOpen(false)} className="text-emerald-700 hover:underline">
                    Addenda
                  </a>
                  : the end date and what each side owes, signed by everyone. Then record the move-out.
                </p>
              </div>
            </div>
          )}

          {choice === "out" && (
            <div className="space-y-2">
              <p className="text-xs text-stone-600">The tenants are leaving or have left: at the lease's end, on notice, early, or by eviction. The Move-out card records how and when; the move-out inspection and the settlement follow it.</p>
              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  onMoveOut?.();
                }}
                className="rounded-lg bg-emerald-700 px-3 py-2 text-sm font-medium text-white hover:bg-emerald-800"
              >
                Record the move-out
              </button>
            </div>
          )}
          {error && <p className="text-xs text-red-700">{error}</p>}
        </div>
      )}
    </div>
  );
}

function Choice({ label, on, onClick }) {
  return (
    <button type="button" onClick={onClick} className={`rounded-full border px-3 py-1 text-sm ${on ? "border-emerald-600 bg-emerald-50 text-emerald-800" : "border-stone-300 bg-white text-stone-700 hover:bg-stone-100"}`}>
      {label}
    </button>
  );
}
