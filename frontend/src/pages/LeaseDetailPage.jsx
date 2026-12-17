import PaymentMethodField from "../components/PaymentMethodField";
import PaymentReceipts from "../components/PaymentReceipts";
import VoidForm from "../components/VoidForm";
import { paymentMethodLabel } from "../lib/paymentMethods";
import { useEffect, useRef, useState } from "react";
import { LandlordNeedsAttention } from "../components/NeedsAttention";
import PdfWarnings from "../components/PdfWarnings";
import { Link, useParams } from "react-router-dom";
import { useApi } from "../hooks/useApi";
import BackLink from "../components/BackLink";
import FeesSection from "../components/FeesSection";
import LeaseBuilderSection from "../components/LeaseBuilderSection";
import TenantDocumentsCard from "../components/TenantDocumentsCard";
import MoveOutCard from "../components/MoveOutCard";
import SettlementCard from "../components/SettlementCard";
import RenewalCard, { LeaseEnd, leaseEndOffered } from "../components/RenewalCard";
import SaleCard from "../components/SaleCard";
import { DepositReturnLine } from "../components/DepositReturnSection";
import InspectionCard from "../components/InspectionCard";
import BasicsCard from "../components/BasicsCard";
import ChargeQuestionsCard from "../components/ChargeQuestionsCard";
import TenantNoticesCard, { noticeLeft } from "../components/TenantNoticesCard";
import AddendaCard from "../components/AddendaCard";
import EmailNoticesCard from "../components/EmailNoticesCard";
import LeaseNotices from "../components/LeaseNotices";
import RentRemindersCard from "../components/RentRemindersCard";
import LeaseCard, { CardFrame, blankOn, LEASE_TYPE_LABELS, STATUS_LABELS, cardLeft, cardShows, editButton, money, ordinal } from "../components/LeaseCard";
import { PLACED_BLANKS, SECTIONS, otherCard } from "../components/leaseLayout";
import { useFactCatalog } from "../components/FactQuestions";
import { DepositsDue, FirstMonthSection, NoticesSection, RentPaymentSection } from "../components/LeaseTermsSections";
import { formatDay, formatLocalDay } from "../lib/dates";
import { ReadOnly, SectionedLayout, scrollToId as scrollTo } from "../components/PageSections";

// The lease page (layout redo, Taylor, 2026-11-28): a summary card, a menu of
// sections, and the sections in leaseLayout.js, each a set of headed cards
// with their own Edit. The Lease Builder is near the bottom (Taylor's call).

const LEASE_TENANT_ROLES = ["PRIMARY", "CO_TENANT", "GUARANTOR"];
const ROLE_LABELS = { PRIMARY: "Primary", CO_TENANT: "Co-tenant", GUARANTOR: "Guarantor" };

const TIME_ZONE = Intl.DateTimeFormat().resolvedOptions().timeZone;
// When a file was made or uploaded: "Nov 29, 2026, 1:34 PM" (Taylor, 2026-11-29).
const fileWhen = (d) => (d ? new Date(d).toLocaleString(undefined, { dateStyle: "medium", timeStyle: "short" }) : null);

// Pets are allowed or not on the property's Pets card (Taylor, 2026-11-29);
// the lease keeps pet rent and the tenants' pets.
function noPetsText(lease) {
  const renters = (lease.leaseTenants || []).filter((lt) => lt.role !== "GUARANTOR").map((lt) => lt.tenant).filter(Boolean);
  if (renters.length && renters.every((t) => t.hasPets === false)) return "No pets: every tenant answered No on their page.";
  return "None yet. Add them from the tenant's page.";
}

function petsCard(lease) {
  const allowed = lease.property?.facts?.petsAllowed;
  if (allowed === false) return { anchor: "pets", title: "Pets", core: [], ids: [], note: "This property doesn't allow pets (its Pets card), so the lease gets the No Pets clause. Assistance animals aren't pets." };
  return {
    anchor: "pets",
    title: "Pets",
    core: ["petRentAmount"],
    ids: ["nonrefundablePetFee"],
    note: allowed === true ? "This property allows pets (its Pets card). Each tenant's page says whether they have any." : "Answer \"Are pets allowed?\" on the property's Pets card.",
  };
}

const INSPECTION_KIND = { "move-in": "MOVE_IN", "move-out": "MOVE_OUT", renewal: "RENEWAL", "tenant-form": "TENANT_FORM" };
// Where the law has the tenant fill in a move-in form (inspection responses, 2026-12-05).
const TENANT_FORM_STATES = ["MI", "AZ", "WI"];

export default function LeaseDetailPage() {
  const { id } = useParams();
  const api = useApi();
  const fileInputRef = useRef(null);
  const catalog = useFactCatalog();

  const [lease, setLease] = useState(null);
  const [applicability, setApplicability] = useState(null);
  const [propertyTenants, setPropertyTenants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [attachTenantId, setAttachTenantId] = useState("");
  const [attachRole, setAttachRole] = useState("PRIMARY");
  const [uploading, setUploading] = useState(false);
  const [documentBusy, setDocumentBusy] = useState(false);
  const [pdfWarnings, setPdfWarnings] = useState([]);

  const [deposits, setDeposits] = useState([]);
  const [voidedDeposits, setVoidedDeposits] = useState([]);
  const [occupants, setOccupants] = useState([]);
  const [pets, setPets] = useState([]);
  const [vehicles, setVehicles] = useState([]);
  const [inspections, setInspections] = useState([]);
  const [basics, setBasics] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [notices, setNotices] = useState([]);
  const [addenda, setAddenda] = useState(null);
  // The Move-out card shows once a move-out is recorded, or once "Lease end" →
  // Move out is picked (Taylor, 2026-12-05).
  const [movingOut, setMovingOut] = useState(() => typeof window !== "undefined" && window.location.hash === "#move-out");

  // Reloads in place: only the first load shows "Loading...", so saving a card
  // never sends the page back to the top.
  async function load() {
    setLoading(true);
    try {
      const data = await api.get(`/api/leases/${id}`);
      const [tenants, depositData, occupantData, petData, vehicleData, applies, inspectionData, addendaData, basicsData, questionData, noticeData, voidedData] = await Promise.all([
        api.get(`/api/tenants?propertyId=${data.propertyId}`),
        api.get(`/api/deposits?leaseId=${id}`),
        api.get(`/api/occupants?leaseId=${id}`),
        api.get(`/api/pets?leaseId=${id}`),
        api.get(`/api/vehicles?leaseId=${id}`),
        api.get(`/api/leases/${id}/applicability`).catch(() => null),
        api.get(`/api/leases/${id}/inspections`).catch(() => []),
        api.get(`/api/leases/${id}/addenda`).catch(() => null),
        api.get(`/api/leases/${id}/basics`).catch(() => null),
        api.get(`/api/leases/${id}/charge-questions`).catch(() => []),
        api.get(`/api/leases/${id}/tenant-notices`).catch(() => ({ notices: [] })),
        api.get(`/api/deposits/voided?leaseId=${id}`).catch(() => []),
      ]);
      setLease(data);
      setApplicability(applies);
      setPropertyTenants(tenants);
      setDeposits(depositData);
      setVoidedDeposits(voidedData);
      setOccupants(occupantData);
      setPets(petData);
      setVehicles(vehicleData);
      setInspections(inspectionData);
      setAddenda(addendaData);
      setBasics(basicsData);
      setQuestions(questionData);
      setNotices(noticeData.notices);
      setError(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  // Defaults the Role picker to Primary for the first tenant on a lease and
  // Co-tenant after that; the landlord can change it before attaching.
  useEffect(() => {
    if (!lease) return;
    setAttachRole(lease.leaseTenants.length === 0 ? "PRIMARY" : "CO_TENANT");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lease?.leaseTenants?.length]);

  async function handleDelete() {
    if (!confirm('Delete this lease? It\'ll be hidden but recoverable via "View deleted" on the Leases page.')) return;
    try {
      await api.del(`/api/leases/${id}`);
      await load();
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleRestore() {
    try {
      await api.post(`/api/leases/${id}/restore`);
      await load();
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleAttachTenant(e) {
    e.preventDefault();
    if (!attachTenantId) return;
    setError(null);
    try {
      await api.post(`/api/leases/${id}/tenants`, { tenantId: attachTenantId, role: attachRole });
      setAttachTenantId("");
      // Occupants, pets and vehicles come from the tenants on the lease, so reload them all.
      await load();
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleDetachTenant(tenantId) {
    setError(null);
    try {
      await api.del(`/api/leases/${id}/tenants/${tenantId}`);
      await load();
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleFileSelected(e) {
    const file = e.target.files[0];
    e.target.value = "";
    if (!file) return;
    if (file.type !== "application/pdf") {
      setError("Only PDF files are supported for lease documents.");
      return;
    }
    setUploading(true);
    setError(null);
    try {
      const { uploadUrl, key } = await api.post(`/api/leases/${id}/document-upload-url`, { fileName: file.name, contentType: file.type });
      const putRes = await fetch(uploadUrl, { method: "PUT", headers: { "Content-Type": file.type }, body: file });
      if (!putRes.ok) throw new Error("Upload to storage failed");
      await api.post(`/api/leases/${id}/document-confirm`, { key });
      await load();
    } catch (err) {
      setError(err.message);
    } finally {
      setUploading(false);
    }
  }

  // Draft → out for signing → signed, or back to draft (Taylor, 2026-11-29).
  async function stageAction(action, question) {
    if (question && !confirm(question)) return;
    setDocumentBusy(true);
    setError(null);
    try {
      const done = await api.post(`/api/leases/${id}/${action}`, { timeZone: TIME_ZONE });
      setPdfWarnings(done?.pdfWarnings || []);
      await load();
    } catch (err) {
      setError(err.message);
    } finally {
      setDocumentBusy(false);
    }
  }

  async function handleStatus(status) {
    setError(null);
    try {
      await api.put(`/api/leases/${id}`, { status });
      await load();
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleViewDocument(which = "signed") {
    setDocumentBusy(true);
    setError(null);
    try {
      const { downloadUrl } = await api.get(`/api/leases/${id}/${which === "generated" ? "generated-document-url" : "document-url"}?timeZone=${encodeURIComponent(TIME_ZONE)}`);
      window.open(downloadUrl, "_blank", "noopener,noreferrer");
    } catch (err) {
      setError(err.message);
    } finally {
      setDocumentBusy(false);
    }
  }

  async function handleDeleteDocument() {
    if (!confirm("Remove the uploaded signed copy?")) return;
    setDocumentBusy(true);
    setError(null);
    try {
      await api.del(`/api/leases/${id}/document`);
      await load();
    } catch (err) {
      setError(err.message);
    } finally {
      setDocumentBusy(false);
    }
  }

  if (loading && !lease) return <p className="text-sm text-stone-500">Loading...</p>;
  if (!lease) return <p className="text-sm text-red-700">{error || "Lease not found."}</p>;

  const attachableTenants = propertyTenants.filter((t) => t.applicationStatus === "APPROVED" && !lease.leaseTenants.some((lt) => lt.tenantId === t.id));
  const hasUnapprovedTenants = propertyTenants.some((t) => t.applicationStatus !== "APPROVED" && !lease.leaseTenants.some((lt) => lt.tenantId === t.id));

  // What's left: blanks the PDF waits for, "Needed for the lease" questions,
  // and Required clauses not yet on the lease (the Lease Builder's own checks).
  const blanks = lease.clauseBlanks || [];
  const blocking = (applicability?.questions || []).filter((q) => q.blocks).length;
  const missingRequired = (applicability?.clauses?.required || []).filter((c) => !c.attached).length;
  const toReview = (lease.clausesToReview || []).length;
  const holding = blanks.filter((b) => b.holds).length + blocking + missingRequired + toReview;
  // Out for signing or signed: nothing on the lease changes (Taylor, 2026-11-29).
  const frozen = Boolean(lease.stage) && lease.stage !== "DRAFT";
  const lockWrap = (el, key) =>
    frozen ? (
      <fieldset key={key} disabled className="min-w-0 [&_button]:hidden [&_[data-left-tag]]:hidden">
        {el}
      </fieldset>
    ) : (
      el
    );
  const warnOnly = blanks.filter((b) => !b.holds).length;
  const hasClauses = lease.leaseClauses.length > 0;

  // Move-out, and the move-out inspection, show once a move-out is recorded
  // or "Lease end" → Move out is picked (Taylor, 2026-12-05).
  const showMoveOut = Boolean(lease.moveOut) || movingOut || inspections.some((i) => i.kind === "MOVE_OUT");
  const sections = SECTIONS.filter((s) => (s.key !== "moveout" || showMoveOut) && (s.key !== "addenda" || lease.stage === "SIGNED" || (addenda?.addenda || []).length > 0) && (s.key !== "notices-sent" || lease.stage === "SIGNED") && (s.key !== "sale" || lease.sale)).map((s) => {
    // The renewal walk-through (optional, 2026-12-05) is offered on a signed
    // lease until it's renewed or the tenants move out, and stays once started.
    if (s.key === "inspections") {
      const walk = inspections.some((i) => i.kind === "RENEWAL") || (lease.stage === "SIGNED" && !lease.moveOut && !lease.renewal?.renewals?.length);
      const tenantForm = TENANT_FORM_STATES.includes(lease.property?.state);
      return { ...s, cards: s.cards.filter((c) => (c.which !== "move-out" || showMoveOut) && (c.which !== "renewal" || walk) && (c.which !== "tenant-form" || tenantForm)) };
    }
    if (s.key !== "rules") return s;
    const other = otherCard(catalog);
    return other.ids.length ? { ...s, cards: [...s.cards, other] } : s;
  });
  // Blanks answered under a clause (or from another page) count toward Clauses.
  const pageIds = new Set(sections.flatMap((s) => s.cards.flatMap((c) => c.ids || [])));
  const pageCore = new Set(sections.flatMap((s) => s.cards.flatMap((c) => c.core || [])));
  const sectionLeft = (s) => {
    // Documents are given at and after signing, so they count on a locked lease too.
    if (s.key === "give") return (lease.tenantDocuments || []).filter((d) => !d.done).length;
    if (s.key === "moveout") return lease.moveOut?.left?.length || 0;
    if (s.key === "sale") return lease.sale?.left?.length || 0;
    if (s.key === "addenda") return (addenda?.addenda || []).filter((a) => a.stage === "DRAFT").reduce((n, a) => n + a.left.length, 0);
    if (s.key === "inspections") return inspections.filter((i) => !i.frozen && !(i.kind === "MOVE_OUT" && lease.settlement?.closedAs)).reduce((n, i) => n + i.left, 0) + (basics?.use && !basics.given ? 1 : 0);
    // The tenants' questions on charges (portal part 6) wait on the landlord, signed lease or not.
    const unanswered =
      s.key === "money" ? questions.filter((q) => !q.answer).length : s.key === "basics" ? notices.reduce((n, x) => n + noticeLeft(x), 0) : 0;
    if (frozen) return unanswered;
    if (s.key === "clauses")
      return blanks.filter((b) => !blankOn(b, pageIds, pageCore, PLACED_BLANKS)).length + blocking + missingRequired + toReview;
    let n = s.cards.reduce((sum, c) => sum + ((c.kind !== "fields" || cardShows(catalog, lease, c)) ? cardLeft(lease, c) : 0), 0);
    if (s.key === "money" && lease.facts?.chargesFees == null && !(lease.fees || []).length) n += 1;
    return n + unanswered;
  };

  const tenantNames = lease.leaseTenants.filter((lt) => lt.role !== "GUARANTOR").map((lt) => `${lt.tenant.firstName} ${lt.tenant.lastName}`);
  const p = lease.property || {};
  const address = [p.address1, p.address2].filter(Boolean).join(", ");

  function renderCard(card, i) {
    switch (card.kind) {
      case "fields":
        return <LeaseCard key={card.anchor} lease={lease} catalog={catalog} card={card} onSaved={load} />;
      case "moveOut":
        return <MoveOutCard key="move-out" lease={lease} addenda={addenda} onAddendaChange={setAddenda} onSaved={load} startOpen={movingOut && !lease.moveOut} onCancel={() => setMovingOut(false)} />;
      case "settlement":
        return <SettlementCard key="settlement" lease={lease} addenda={addenda} onSaved={load} />;
      case "sale":
        return <SaleCard key="sale" lease={lease} onSaved={load} />;
      case "renewalPlan":
        return <RenewalCard key="renewal-plan" lease={lease} />;
      case "addenda":
        return <AddendaCard key="addenda" lease={lease} data={addenda} onChange={setAddenda} onLeaseChanged={load} />;
      case "tenantNotices":
        return notices.length ? <TenantNoticesCard key="tenant-notices" lease={lease} notices={notices} onChange={(next, answered) => (answered ? load() : setNotices(next))} /> : null;
      case "chargeQuestions":
        return questions.length ? <ChargeQuestionsCard key="charge-questions" lease={lease} questions={questions} onChange={setQuestions} /> : null;
      case "basics":
        return basics ? <BasicsCard key="basics" lease={lease} view={basics} onChange={setBasics} /> : null;
      case "inspection": {
        const kind = INSPECTION_KIND[card.which];
        const inspection = inspections.find((i) => i.kind === kind) || null;
        return (
          <InspectionCard
            key={card.which}
            lease={lease}
            which={card.which}
            inspection={inspection}
            onLeaseChanged={load}
            onChange={(which, next) => setInspections((list) => [...list.filter((i) => i.kind !== INSPECTION_KIND[which]), ...(next ? [next] : [])])}
          />
        );
      }
      case "firstMonth":
        return lockWrap(<FirstMonthSection key="first-month" lease={lease} onSaved={load} />, "first-month");
      case "rentPayment":
        return (
          <div key="rent-payment" className="space-y-4">
            {lockWrap(<RentPaymentSection lease={lease} onSaved={load} />, "rent-payment")}
            {lease.stage !== "DRAFT" || lease.documentKey ? <RentRemindersCard lease={lease} onSaved={load} /> : null}
          </div>
        );
      case "fees":
        return lockWrap(<FeesSection key="fees" lease={lease} onSaved={load} />, "fees");
      case "depositsDue":
        return (
          <div key="deposits" id="deposits" className="scroll-mt-4">
            {lockWrap(<DepositsDue lease={lease} onSaved={load} />)}
          </div>
        );
      case "depositsHeld":
        return (
          <div key="deposits-held" id="deposits-held" className="scroll-mt-4 space-y-3">
            <h3 className="text-base font-semibold text-stone-900">Deposits held</h3>
            {lease.moveOut && <DepositReturnLine leaseId={id} reload={lease} />}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <DepositCard leaseId={id} moveOut={Boolean(lease.moveOut)} closed={Boolean(lease.settlement?.closedAs)} voided={voidedDeposits.filter((d) => d.type === "SECURITY")} type="SECURITY" label="Security deposit" deposit={deposits.find((d) => d.type === "SECURITY") || null} onChange={load} />
              <DepositCard leaseId={id} moveOut={Boolean(lease.moveOut)} closed={Boolean(lease.settlement?.closedAs)} voided={voidedDeposits.filter((d) => d.type === "PET")} type="PET" label="Pet deposit" deposit={deposits.find((d) => d.type === "PET") || null} onChange={load} />
              {(lease.facts?.lastMonthRent === true || [...deposits, ...voidedDeposits].some((d) => d.type === "LAST_MONTH")) && (
                <DepositCard leaseId={id} moveOut={Boolean(lease.moveOut)} closed={Boolean(lease.settlement?.closedAs)} voided={voidedDeposits.filter((d) => d.type === "LAST_MONTH")} type="LAST_MONTH" suggestedAmount={lease.lastMonth?.amount} label="Last month's rent" deposit={deposits.find((d) => d.type === "LAST_MONTH") || null} onChange={load} />
              )}
            </div>
          </div>
        );
      case "tenants":
        return (
          <CardFrame key="tenants" id="tenants" title="Tenants on this lease">
            {lease.leaseTenants.length === 0 ? (
              <p className="text-stone-500">No tenants attached yet.</p>
            ) : (
              <div className="divide-y divide-stone-100">
                {lease.leaseTenants.map((lt) => (
                  <div key={lt.id} className="flex items-center justify-between py-2">
                    <div>
                      <Link to={`/tenants/${lt.tenant.id}`} className="font-medium text-emerald-700 hover:underline">
                        {lt.tenant.firstName} {lt.tenant.lastName}
                      </Link>
                      <span className="ml-2 rounded-full bg-stone-100 px-2 py-0.5 text-xs font-medium text-stone-600">{ROLE_LABELS[lt.role] || lt.role}</span>
                      {(lease.tenantChanges?.[lt.tenantId] || []).map((c) => (
                        <p key={c.kind} className="text-xs text-stone-500">
                          {(() => {
                            const ahead = c.on > new Date().toISOString().slice(0, 10);
                            if (c.kind === "added") return `${ahead ? "Joins" : "Joined"} ${formatDay(c.on)}`;
                            const verb = ahead ? "Leaves" : "Left";
                            return c.kind === "released" ? `${verb} ${formatDay(c.on)}, released from the lease after it` : `${verb} ${formatDay(c.on)}, still bound by the lease`;
                          })()}
                          {c.addendum ? ` (Addendum ${c.addendum})` : c.notice ? " (the tenant's notice, under Addenda)" : ""}
                        </p>
                      ))}
                    </div>
                    {lease.stage === "DRAFT" && (
                      <button onClick={() => handleDetachTenant(lt.tenant.id)} className="text-sm text-red-600 hover:underline">
                        Remove
                      </button>
                    )}
                  </div>
                ))}
              </div>
            )}
            {lease.stage === "SIGNED" && <p className="text-xs text-stone-500">To add a tenant or let one leave, use an addendum on the Addenda card.</p>}
            {lease.stage === "DRAFT" && attachableTenants.length > 0 && (
              <form onSubmit={handleAttachTenant} className="flex flex-wrap items-end gap-3 border-t border-stone-200 pt-3">
                <label className="block">
                  <span className="mb-1 block font-medium text-stone-700">Tenant</span>
                  <select value={attachTenantId} onChange={(e) => setAttachTenantId(e.target.value)} className="rounded-lg border border-stone-300 px-3 py-2 text-sm focus:border-emerald-600 focus:outline-none">
                    <option value="">Select a tenant</option>
                    {attachableTenants.map((t) => (
                      <option key={t.id} value={t.id}>
                        {t.firstName} {t.lastName}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="block">
                  <span className="mb-1 block font-medium text-stone-700">Role</span>
                  <select value={attachRole} onChange={(e) => setAttachRole(e.target.value)} className="rounded-lg border border-stone-300 px-3 py-2 text-sm focus:border-emerald-600 focus:outline-none">
                    {LEASE_TENANT_ROLES.map((r) => (
                      <option key={r} value={r}>
                        {ROLE_LABELS[r]}
                      </option>
                    ))}
                  </select>
                </label>
                <button type="submit" disabled={!attachTenantId} className="rounded-lg bg-emerald-700 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-800 disabled:opacity-50">
                  Attach
                </button>
              </form>
            )}
            {lease.stage === "DRAFT" && hasUnapprovedTenants && <p className="text-xs text-stone-500">Some applicants on this property aren't shown here: only approved tenants can be attached to a lease.</p>}
          </CardFrame>
        );
      case "household":
        return (
          <div key="household" className="space-y-4">
            <LeaseCard lease={lease} catalog={catalog} card={{ anchor: "occupants", title: "Occupants", ids: ["childUnder6"] }} onSaved={load}>
              <RecordList
                items={occupants}
                empty="None yet. Add them from the tenant's page: anyone living here who isn't a tenant on the lease."
                summary={(o) => [o.name, o.dateOfBirth ? `born ${formatDay(o.dateOfBirth)}` : null].filter(Boolean).join(" · ")}
              />
            </LeaseCard>
            <LeaseCard lease={lease} catalog={catalog} card={petsCard(lease)} onSaved={load}>
              <RecordList items={pets} empty={noPetsText(lease)} summary={(x) => [x.name, x.type, x.breed].filter(Boolean).join(" · ")} />
              {/* Signed pet addenda change the pet rent from their date (2026-12-04). */}
              {(addenda?.addenda || []).flatMap((a) => a.effects.filter((e) => e.term === "petRent").map((e) => (
                <p key={`${a.id}-rent`} className="text-stone-600">
                  Pet rent changed by <a href="#addenda" className="text-emerald-800 underline">Addendum {a.number}</a>: ${Number(e.amount).toFixed(2)} a month more from the rent due {formatDay(e.from)}.
                </p>
              )))}
            </LeaseCard>
            <CardFrame id="vehicles" title="Vehicles">
              <RecordList
                items={vehicles}
                empty="None yet. Add them from the tenant's page."
                summary={(v) =>
                  [[v.year, v.color, v.make, v.model].filter(Boolean).join(" ") || null, v.licensePlate ? `${v.licensePlate}${v.state ? ` (${v.state})` : ""}` : null, v.parkingSpot ? `spot ${v.parkingSpot}` : null]
                    .filter(Boolean)
                    .join(" · ") || "No details yet"
                }
              />
            </CardFrame>
          </div>
        );
      case "propertyRules": {
        // The property's Rules card, as this lease ties them in.
        const f = p.facts || {};
        const rules = (f.propertyRulesList || []).filter((r) => r && r.trim());
        return (
          <CardFrame
            key="property-rules"
            id="property-rules"
            title="Property rules"
            note={
              frozen
                ? "The property's rules as they are now. The lease keeps the rules as they read when it was locked, in its clauses."
                : "The property's rules, which this lease ties in, numbered. They're the same for every lease at this property."
            }
            action={
              <Link to={`/properties/${p.id}#rules`} className="text-sm font-medium text-emerald-700 hover:underline">
                Change these on the property page →
              </Link>
            }
          >
            {f.hasWrittenRules === true && rules.length ? (
              <ol className="list-decimal space-y-1 pl-5 text-sm text-stone-700">
                {rules.map((r, i) => (
                  <li key={i}>{r}</li>
                ))}
              </ol>
            ) : (
              <p className="text-sm text-stone-500">{f.hasWrittenRules === false ? "No written rules for this property." : "Not answered yet on the property page."}</p>
            )}
          </CardFrame>
        );
      }
      case "notices":
        return lockWrap(<NoticesSection key="notices" lease={lease} onSaved={load} />, "notices");
      case "leaseNotices":
        return <LeaseNotices key="lease-notices" lease={lease} />;
      case "emailNotices":
        return <EmailNoticesCard key="email-notices" lease={lease} onChange={async () => { await load(); setAddenda(await api.get(`/api/leases/${lease.id}/addenda`).catch(() => null)); }} />;
      case "tenantDocuments":
        return <TenantDocumentsCard key="tenantDocuments" api={api} lease={lease} onChange={load} moveIn={inspections.find((i) => i.kind === "MOVE_IN") || null} tenantForm={inspections.find((i) => i.kind === "TENANT_FORM") || null} />;
      case "builder":
        return <LeaseBuilderSection key="builder" lease={lease} onChange={load} applicability={applicability} />;
      case "document": {
        // Two separate files (Taylor, 2026-11-29): the PDF the app makes (a
        // draft, or the copy for signature once locked) and the
        // signed copy the landlord uploads. Neither replaces the other.
        const generatedLabel = lease.stage === "DRAFT" ? "Draft PDF" : "Copy for signature";
        const canUpload = lease.stage === "OUT_FOR_SIGNING" || (lease.stage === "DRAFT" && !hasClauses);
        return (
          <CardFrame key="document" id="lease-pdf" title="Lease documents" alwaysEditable>
            <div className="divide-y divide-stone-100">
              <div className="flex flex-wrap items-center justify-between gap-3 py-2">
                <div>
                  <p className="font-medium text-stone-800">
                    {generatedLabel}
                    {lease.generatedDocumentAt && <span className="ml-2 font-normal text-stone-500">Generated {fileWhen(lease.generatedDocumentAt)}</span>}
                  </p>
                  <p className="text-xs text-stone-500">
                    {lease.stage === "DRAFT"
                      ? "Marked DRAFT on every page, for reading over. Not for signing. Each PDF prints when it was generated."
                      : "Made when the lease was locked. This is the copy to print or send for signing."}
                  </p>
                </div>
                {lease.generatedDocumentKey ? (
                  <button onClick={() => handleViewDocument("generated")} disabled={documentBusy} className="text-emerald-700 hover:underline disabled:opacity-50">
                    View
                  </button>
                ) : (
                  <span className="text-stone-400">{hasClauses ? "Not generated yet" : "No clauses yet"}</span>
                )}
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3 py-2">
                <div>
                  <p className="font-medium text-stone-800">
                    Signed copy
                    {lease.documentKey && lease.documentUploadedAt && <span className="ml-2 font-normal text-stone-500">Uploaded {fileWhen(lease.documentUploadedAt)}</span>}
                  </p>
                  <p className="text-xs text-stone-500">
                    {lease.stage === "SIGNED"
                      ? `Marked signed on ${formatDay(lease.signedAt)}. It's kept for good and can't be removed or replaced.`
                      : lease.stage === "OUT_FOR_SIGNING"
                        ? "Once everyone has signed, upload the signed copy here, then mark the lease as signed."
                        : hasClauses
                          ? "Lock the lease for signing first; the signed copy is uploaded after."
                          : "For a lease written outside the app: upload the signed copy, then mark the lease as signed."}
                  </p>
                </div>
                <div className="flex items-center gap-4">
                  {lease.documentKey && (
                    <button onClick={() => handleViewDocument("signed")} disabled={documentBusy} className="text-emerald-700 hover:underline disabled:opacity-50">
                      View
                    </button>
                  )}
                  {lease.documentKey && lease.stage !== "SIGNED" && (
                    <button onClick={handleDeleteDocument} disabled={documentBusy} className="text-red-600 hover:underline disabled:opacity-50">
                      Remove
                    </button>
                  )}
                  {canUpload && (
                    <button onClick={() => fileInputRef.current?.click()} disabled={uploading} className={editButton}>
                      {uploading ? "Uploading..." : lease.documentKey ? "Replace" : "Upload signed copy"}
                    </button>
                  )}
                  {canUpload && lease.documentKey && (
                    <button onClick={() => stageAction("mark-signed", "Mark this lease as signed? A signed lease can never be changed or deleted.")} disabled={documentBusy} className="rounded-lg bg-emerald-700 px-3 py-1.5 text-sm font-medium text-white hover:bg-emerald-800 disabled:opacity-50">
                      Mark as signed
                    </button>
                  )}
                </div>
              </div>
            </div>
            <input ref={fileInputRef} type="file" accept="application/pdf" onChange={handleFileSelected} className="hidden" />
          </CardFrame>
        );
      }
      default:
        return <div key={i} />;
    }
  }

  return (
    <div className="space-y-6">
      <BackLink fallback={`/properties/${lease.propertyId}`} />

      {error && <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div>}
      <PdfWarnings warnings={pdfWarnings} />

      {(lease.rentOverlaps || []).map((o) => (
        <RentOverlap key={o.leaseId} lease={lease} overlap={o} onDone={load} />
      ))}

      <div className="rounded-xl border border-stone-200 bg-white p-5 shadow-sm">
        {lease.deleted && (
          <div className="mb-4 flex items-center justify-between gap-2 rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
            <p>Deleted {lease.deletedAt ? new Date(lease.deletedAt).toLocaleDateString() : ""}: hidden from normal browsing, still fully recoverable.</p>
            <button onClick={handleRestore} className="shrink-0 rounded-lg border border-amber-300 bg-white px-3 py-1.5 text-sm font-medium text-amber-800 hover:bg-amber-100">
              Restore
            </button>
          </div>
        )}
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1">
            <h1 className="text-2xl text-stone-900">
              {money(lease.monthlyRent)}/mo, due the {ordinal(lease.rentDueDay || 1)}
            </h1>
            <p className="text-sm text-stone-600">
              {formatDay(lease.startDate)}
              {lease.endDate ? ` – ${formatDay(lease.endDate)}` : " – open-ended"}
              {lease.leaseType ? ` · ${LEASE_TYPE_LABELS[lease.leaseType]}` : ""} · {STATUS_LABELS[lease.status] || lease.status}
            </p>
            <p className="text-sm text-stone-600">
              {tenantNames.length ? tenantNames.join(" and ") : "No tenants yet"}
              {address ? ` · ${address}` : ""}
              {p.state ? `, ${p.state}` : ""}
            </p>
            {leaseEndOffered(lease) && (
              <LeaseEnd
                lease={lease}
                onSaved={load}
                onSold={() => setTimeout(() => scrollTo("sale"), 100)}
                onMoveOut={() => {
                  setMovingOut(true);
                  setTimeout(() => scrollTo("move-out"), 100);
                }}
              />
            )}
          </div>
          <div className="flex flex-col items-end gap-2">
            {lease.stage === "SIGNED" ? (
              <span className="rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-sm text-emerald-800">Signed {formatDay(lease.signedAt)}</span>
            ) : lease.stage === "OUT_FOR_SIGNING" ? (
              <span className="rounded-full border border-sky-200 bg-sky-50 px-3 py-1 text-sm text-sky-800">Out for signing · Locked {formatDay(lease.lockedAt)}</span>
            ) : !hasClauses ? (
              <span className="rounded-full border border-stone-200 bg-stone-50 px-3 py-1 text-sm text-stone-600">Draft · No clauses yet</span>
            ) : holding > 0 ? (
              <span className="rounded-full border border-amber-300 bg-amber-50 px-3 py-1 text-sm text-amber-800">
                Draft · {holding} {holding === 1 ? "thing" : "things"} left before the PDF
              </span>
            ) : (
              <span className="rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-sm text-emerald-800">Draft · Ready for the PDF</span>
            )}
            {!frozen && hasClauses && holding === 0 && warnOnly > 0 && (
              <span className="text-xs text-stone-500">
                {warnOnly} blank{warnOnly === 1 ? "" : "s"} will print as a line
              </span>
            )}
            {frozen && (
              <label className="flex items-center gap-2 text-sm text-stone-600">
                Status
                <select value={lease.status} onChange={(e) => handleStatus(e.target.value)} className="rounded-lg border border-stone-300 px-2 py-1 text-sm focus:border-emerald-600 focus:outline-none">
                  {Object.entries(STATUS_LABELS).map(([v, label]) => (
                    <option key={v} value={v}>
                      {label}
                    </option>
                  ))}
                </select>
              </label>
            )}
            <div className="flex flex-wrap justify-end gap-2">
              {lease.stage === "OUT_FOR_SIGNING" ? (
                <>
                  <button onClick={() => scrollTo("lease-pdf")} className={editButton}>
                    Signing and documents
                  </button>
                  <button
                    onClick={() => stageAction("cancel-signing", "Cancel signing? The lease goes back to a draft you can change, and the copy for signature is discarded.")}
                    disabled={documentBusy}
                    className={editButton}
                  >
                    Cancel signing
                  </button>
                </>
              ) : lease.stage === "SIGNED" ? (
                <button onClick={() => scrollTo("lease-pdf")} className={editButton}>
                  Signed copy
                </button>
              ) : !hasClauses || holding > 0 ? (
                <button onClick={() => scrollTo("clauses")} className={editButton}>
                  {hasClauses ? "Show what's left" : "Go to clauses"}
                </button>
              ) : (
                <>
                  <button onClick={() => scrollTo("generate")} className={editButton}>
                    Draft PDF
                  </button>
                  <button
                    onClick={() =>
                      stageAction(
                        "lock",
                        "Lock this lease for signing? It makes the copy for signature, and nothing on the lease changes until you cancel signing.",
                      )
                    }
                    disabled={documentBusy}
                    className="rounded-lg bg-emerald-700 px-3 py-1.5 text-sm font-medium text-white hover:bg-emerald-800 disabled:opacity-50"
                  >
                    Lock for signing
                  </button>
                </>
              )}
              {!lease.deleted && lease.stage === "DRAFT" && (
                <button onClick={handleDelete} className="px-2 text-sm text-red-600 hover:underline">
                  Delete lease
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      <LandlordNeedsAttention scope={{ leaseId: id }} />

      <ReadOnly when={frozen}>
        <SectionedLayout sections={sections.map((s) => ({ key: s.key, title: s.title, links: s.links, left: sectionLeft(s), body: s.cards.map(renderCard) }))} />
      </ReadOnly>
    </div>
  );
}
// Occupants, pets and vehicles belong to the tenant and are added on the
// tenant's page; the lease lists everything linked to its tenants.
function RecordList({ items, empty, summary }) {
  if (items.length === 0) return <p className="text-stone-500">{empty}</p>;
  return (
    <ul className="space-y-2 border-t border-stone-100 pt-2">
      {items.map((item) => (
        <li key={item.id}>
          <p className="text-stone-700">{summary(item)}</p>
          {item.tenant && (
            <Link to={`/tenants/${item.tenant.id}`} className="text-xs text-emerald-700 hover:underline">
              {item.tenant.firstName} {item.tenant.lastName}'s, edit there
            </Link>
          )}
        </li>
      ))}
    </ul>
  );
}

function DetailRow({ label, value }) {
  if (value === null || value === undefined || value === "") return null;
  return (
    <div>
      <span className="text-stone-400">{label}: </span>
      <span className="text-stone-700">{value}</span>
    </div>
  );
}

const DEPOSIT_STATUSES = ["HELD", "APPLIED", "PARTIALLY_RETURNED", "FULLY_RETURNED", "FORFEITED", "TRANSFERRED"];

function depositToForm(deposit) {
  return {
    amountHeld: deposit.amountHeld,
    dateReceived: deposit.dateReceived.slice(0, 10),
    paidBy: deposit.paidBy || "",
    method: deposit.method || "",
    storageMethod: deposit.storageMethod || "",
    status: deposit.status,
    returnedAmount: deposit.returnedAmount ?? "",
    returnedDate: deposit.returnedDate ? deposit.returnedDate.slice(0, 10) : "",
  };
}

const EMPTY_DEPOSIT_FORM = {
  amountHeld: "",
  dateReceived: "",
  paidBy: "",
  method: "",
  storageMethod: "",
  status: "HELD",
  returnedAmount: "",
  returnedDate: "",
};

// An earlier lease on this property, with other tenants, still billed rent
// on or after this lease's start (Taylor, 2026-12-01): offer to stop it the
// day before. Asked, never done on its own.
function RentOverlap({ lease, overlap, onDone }) {
  const api = useApi();
  const [error, setError] = useState(null);
  const [hidden, setHidden] = useState(false);
  if (hidden) return null;
  const who = overlap.tenants.length ? overlap.tenants.join(" and ") : "The earlier tenants";
  async function stop() {
    setError(null);
    try {
      await api.put(`/api/leases/${overlap.leaseId}/move-out`, { rentChargedThrough: overlap.stopOn, rentChargedThroughNote: `New lease starts ${formatDay(lease.startDate)}` });
      onDone();
    } catch (err) {
      setError(err.message);
    }
  }
  return (
    <div className="space-y-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
      <p>
        {who}'s lease at this property is still billed rent {overlap.billedThrough ? `through ${formatDay(overlap.billedThrough)}` : "with no end"}, past this lease's start on {formatDay(lease.startDate)}.{" "}
        {overlap.hasMoveOut ? `Stop their rent on ${formatDay(overlap.stopOn)}, the day before?` : "Record their move-out first; then their rent can stop the day before this lease starts."}
      </p>
      {error && <p className="text-red-700">{error}</p>}
      <div className="flex flex-wrap gap-2">
        {overlap.hasMoveOut ? (
          <button type="button" onClick={stop} className="rounded-lg bg-amber-700 px-3 py-1.5 text-xs font-medium text-white hover:bg-amber-800">
            Yes, stop it on {formatDay(overlap.stopOn)}
          </button>
        ) : (
          <Link to={`/leases/${overlap.leaseId}#move-out`} className="rounded-lg bg-amber-700 px-3 py-1.5 text-xs font-medium text-white hover:bg-amber-800">
            Go to their move-out
          </Link>
        )}
        <button type="button" onClick={() => setHidden(true)} className="rounded-lg border border-amber-300 bg-white px-3 py-1.5 text-xs font-medium text-amber-900 hover:bg-amber-100">
          Not now
        </button>
      </div>
    </div>
  );
}

// Money a signed addendum added to the deposit (2026-12-16): its own receipt and void.
function DepositAddition({ a, depositId, closed, onChange }) {
  const api = useApi();
  const [open, setOpen] = useState(null); // "receipt" | "void"
  return (
    <div className="space-y-2 border-t border-stone-100 pt-2">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className={a.voidedAt ? "text-stone-500" : "text-stone-700"}>
          <span className={a.voidedAt ? "line-through" : ""}>
            {money(a.amount)} of it added{a.addendum ? ` by Addendum ${a.addendum.number}` : ""}, received {formatDay(a.receivedOn)}, {paymentMethodLabel(a)}
          </span>
          {a.voidedAt && <span className="ml-2 rounded-full bg-red-100 px-2 py-0.5 text-xs font-medium text-red-800">Void</span>}
        </p>
        <div className="flex gap-3">
          <button onClick={() => setOpen(open === "receipt" ? null : "receipt")} className="text-stone-500 hover:underline">
            Receipt
          </button>
          {!a.voidedAt && !closed && (
            <button onClick={() => setOpen(open === "void" ? null : "void")} className="text-red-600 hover:underline">
              Void
            </button>
          )}
        </div>
      </div>
      {a.voidedAt && (
        <p className="text-xs text-stone-500">
          Voided {formatLocalDay(a.voidedAt)}: {a.voidReason}
        </p>
      )}
      {open === "receipt" && <PaymentReceipts api={api} readOnly={Boolean(a.voidedAt)} payment={{ additionId: a.id }} current={{ amount: a.amount, paidOn: a.receivedOn.slice(0, 10), paidBy: a.paidBy }} />}
      {open === "void" && !a.voidedAt && (
        <VoidForm
          help="It comes off the deposit held, and the addendum can record the right payment. If a receipt was given, it's voided too and the tenants are e-mailed this reason."
          button="Void this payment"
          onVoid={async (reason) => {
            await api.post(`/api/deposits/${depositId}/additions/${a.id}/void`, { reason });
            setOpen(null);
            onChange();
          }}
          onCancel={() => setOpen(null)}
        />
      )}
    </div>
  );
}

function DepositCard({ suggestedAmount = null, leaseId, voided = [], type, label, deposit, onChange, moveOut, closed }) {
  const api = useApi();
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState(deposit ? depositToForm(deposit) : EMPTY_DEPOSIT_FORM);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);
  const [showReceipt, setShowReceipt] = useState(false);
  const [voiding, setVoiding] = useState(false);
  const [deductionForm, setDeductionForm] = useState({ description: "", amount: "" });

  function startEditing() {
    setForm(deposit ? depositToForm(deposit) : { ...EMPTY_DEPOSIT_FORM, amountHeld: suggestedAmount ?? "" });
    setEditing(true);
  }

  async function handleSave(e) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      const body = { ...form, amountHeld: Number(form.amountHeld) };
      if (!body.storageMethod) delete body.storageMethod;
      if (body.returnedAmount === "") delete body.returnedAmount;
      else body.returnedAmount = Number(body.returnedAmount);
      if (!body.returnedDate) delete body.returnedDate;

      if (deposit) {
        await api.put(`/api/deposits/${deposit.id}`, body);
      } else {
        await api.post("/api/deposits", { ...body, leaseId, type });
      }
      setEditing(false);
      onChange();
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  // Last month's rent the app used for a month the tenant paid another way.
  async function handleKeepHolding() {
    setError(null);
    try {
      await api.put(`/api/deposits/${deposit.id}`, { appliesToPeriod: null });
      onChange();
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleAddDeduction(e) {
    e.preventDefault();
    if (!deductionForm.description || !deductionForm.amount) return;
    setError(null);
    try {
      await api.post(`/api/deposits/${deposit.id}/deductions`, {
        description: deductionForm.description,
        amount: Number(deductionForm.amount),
      });
      setDeductionForm({ description: "", amount: "" });
      onChange();
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleRemoveDeduction(deductionId) {
    setError(null);
    try {
      await api.del(`/api/deposits/${deposit.id}/deductions/${deductionId}`);
      onChange();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="rounded-xl border border-stone-200 bg-white p-4 shadow-sm">
      <div className="flex items-center justify-between">
        <h3 className="font-medium text-stone-900">{label}</h3>
        {!editing && deposit && (
          <div className="flex gap-3 text-sm">
            <button onClick={() => setShowReceipt(!showReceipt)} className="text-stone-500 hover:underline">
              Receipt
            </button>
            {!closed && (
              <>
                <button onClick={startEditing} className="text-emerald-700 hover:underline">
                  Edit
                </button>
                <button onClick={() => setVoiding(!voiding)} className="text-red-600 hover:underline">
                  Void
                </button>
              </>
            )}
          </div>
        )}
      </div>

      {error && <p className="mt-2 text-sm text-red-700">{error}</p>}

      {voiding && deposit && (
        <div className="mt-2 rounded-lg border border-stone-200 bg-stone-50 p-3">
          <VoidForm
            help="The record is kept here marked void, with its deductions, and no longer counts. If a receipt was given, it's voided too and the tenants are e-mailed this reason."
            button={`Void the ${label.toLowerCase()}`}
            onVoid={async (reason) => {
              await api.post(`/api/deposits/${deposit.id}/void`, { reason });
              setVoiding(false);
              setShowReceipt(false);
              onChange();
            }}
            onCancel={() => setVoiding(false)}
          />
        </div>
      )}

      {!deposit && !editing && (
        <div className="mt-2">
          <p className="text-sm text-stone-500">Not tracked yet.</p>
          <button onClick={startEditing} className="mt-2 text-sm text-emerald-700 hover:underline">
            Add {label.toLowerCase()}
          </button>
        </div>
      )}

      {editing ? (
        <form onSubmit={handleSave} className="mt-3 space-y-3">
          <div className="grid grid-cols-2 gap-3">
            <label className="block text-xs">
              <span className="mb-1 block font-medium text-stone-700">Amount held *</span>
              <input
                required
                type="number"
                min="0"
                step="0.01"
                value={form.amountHeld}
                onChange={(e) => setForm({ ...form, amountHeld: e.target.value })}
                className="w-full rounded-lg border border-stone-300 px-2 py-1.5 text-sm focus:border-emerald-600 focus:outline-none"
              />
            </label>
            <label className="block text-xs">
              <span className="mb-1 block font-medium text-stone-700">Date received *</span>
              <input
                required
                type="date"
                value={form.dateReceived}
                onChange={(e) => setForm({ ...form, dateReceived: e.target.value })}
                className="w-full rounded-lg border border-stone-300 px-2 py-1.5 text-sm focus:border-emerald-600 focus:outline-none"
              />
            </label>
            <PaymentMethodField
              required={!deposit || Boolean(deposit.paidBy)}
              value={form}
              onChange={(v) => setForm({ ...form, ...v })}
              className="w-full rounded-lg border border-stone-300 px-2 py-1.5 text-sm focus:border-emerald-600 focus:outline-none"
            />
            <label className="block text-xs">
              <span className="mb-1 block font-medium text-stone-700">Storage method</span>
              <input
                value={form.storageMethod}
                onChange={(e) => setForm({ ...form, storageMethod: e.target.value })}
                className="w-full rounded-lg border border-stone-300 px-2 py-1.5 text-sm focus:border-emerald-600 focus:outline-none"
                placeholder="Escrow account"
              />
            </label>
            <label className="block text-xs">
              <span className="mb-1 block font-medium text-stone-700">Status</span>
              <select
                value={form.status}
                onChange={(e) => setForm({ ...form, status: e.target.value })}
                className="w-full rounded-lg border border-stone-300 px-2 py-1.5 text-sm focus:border-emerald-600 focus:outline-none"
              >
                {DEPOSIT_STATUSES.filter((s) => s !== "APPLIED" || type === "LAST_MONTH").map((s) => (
                  <option key={s} value={s}>
                    {s.replaceAll("_", " ")}
                  </option>
                ))}
              </select>
            </label>
            <label className="block text-xs">
              <span className="mb-1 block font-medium text-stone-700">Returned amount</span>
              <input
                type="number"
                min="0"
                step="0.01"
                value={form.returnedAmount}
                onChange={(e) => setForm({ ...form, returnedAmount: e.target.value })}
                className="w-full rounded-lg border border-stone-300 px-2 py-1.5 text-sm focus:border-emerald-600 focus:outline-none"
              />
            </label>
            <label className="block text-xs">
              <span className="mb-1 block font-medium text-stone-700">Returned date</span>
              <input
                type="date"
                value={form.returnedDate}
                onChange={(e) => setForm({ ...form, returnedDate: e.target.value })}
                className="w-full rounded-lg border border-stone-300 px-2 py-1.5 text-sm focus:border-emerald-600 focus:outline-none"
              />
            </label>
          </div>
          <div className="flex gap-2">
            <button
              type="submit"
              disabled={submitting}
              className="rounded-lg bg-emerald-700 px-3 py-1.5 text-xs font-medium text-white hover:bg-emerald-800 disabled:opacity-50"
            >
              {submitting ? "Saving..." : "Save"}
            </button>
            <button
              type="button"
              onClick={() => setEditing(false)}
              className="rounded-lg border border-stone-300 px-3 py-1.5 text-xs font-medium text-stone-700 hover:bg-stone-50"
            >
              Cancel
            </button>
          </div>
        </form>
      ) : (
        deposit && (
          <div className="mt-2 space-y-1 text-sm">
            <DetailRow label="Amount held" value={money(deposit.amountHeld)} />
            <DetailRow label="Date received" value={formatDay(deposit.dateReceived)} />
            <DetailRow label="Paid by" value={paymentMethodLabel(deposit)} />
            <DetailRow label="Storage method" value={deposit.storageMethod} />
            <DetailRow label="Status" value={deposit.status.replaceAll("_", " ")} />
            {deposit.appliesToPeriod && (
              <p className="text-xs text-stone-600">
                Used for {new Date(deposit.appliesToPeriod).toLocaleDateString("en-US", { month: "long", year: "numeric", timeZone: "UTC" })}'s rent.{" "}
                {!closed && (
                  <button type="button" onClick={handleKeepHolding} className="text-emerald-700 hover:underline">
                    It wasn't: keep holding it
                  </button>
                )}
              </p>
            )}
            <DetailRow label="Returned amount" value={money(deposit.returnedAmount)} />
            <DetailRow
              label="Returned date"
              value={deposit.returnedDate ? formatDay(deposit.returnedDate) : null}
            />

            {showReceipt && <div className="pt-2">
              <PaymentReceipts api={api} payment={{ depositId: deposit.id }} current={{ amount: deposit.amountReceived ?? deposit.amountHeld, paidOn: deposit.dateReceived.slice(0, 10), paidBy: deposit.paidBy }} />
            </div>}

            {(deposit.additions || []).map((a) => (
              <DepositAddition key={a.id} a={a} depositId={deposit.id} closed={closed} onChange={onChange} />
            ))}

            <div className="pt-2">
              <p className="text-xs font-semibold text-stone-500">Deductions</p>
              {deposit.deductions.length === 0 ? (
                <p className="text-xs text-stone-400">None</p>
              ) : (
                <div className="mt-1 space-y-1">
                  {deposit.deductions.map((d) => (
                    <div key={d.id} className="flex items-center justify-between text-xs">
                      <span>
                        {d.description} — {money(d.amount)}
                      </span>
                      {!closed && (
                        <button onClick={() => handleRemoveDeduction(d.id)} className="text-red-600 hover:underline">
                          Remove
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              )}
              {/* After a move-out, charges go on the Settlement card (Taylor, 2026-12-01). */}
              {closed ? (
                <p className="mt-2 text-xs text-stone-500">The move-out settlement is closed, so this deposit can't change.</p>
              ) : moveOut ? (
                <p className="mt-2 text-xs text-stone-500">Move-out charges go on the Settlement card, in the Move-out section.</p>
              ) : (
              <form onSubmit={handleAddDeduction} className="mt-2 flex gap-2">
                <input
                  value={deductionForm.description}
                  onChange={(e) => setDeductionForm({ ...deductionForm, description: e.target.value })}
                  placeholder="Description"
                  className="min-w-0 flex-1 rounded-lg border border-stone-300 px-2 py-1 text-xs focus:border-emerald-600 focus:outline-none"
                />
                <input
                  type="number"
                  min="0"
                  step="0.01"
                  value={deductionForm.amount}
                  onChange={(e) => setDeductionForm({ ...deductionForm, amount: e.target.value })}
                  placeholder="Amount"
                  className="w-20 rounded-lg border border-stone-300 px-2 py-1 text-xs focus:border-emerald-600 focus:outline-none"
                />
                <button
                  type="submit"
                  className="shrink-0 rounded-lg border border-stone-300 px-2 py-1 text-xs font-medium text-stone-700 hover:bg-stone-50"
                >
                  Add
                </button>
              </form>
              )}
            </div>
          </div>
        )
      )}

      {voided.map((v) => (
        <div key={v.id} className="mt-3 space-y-2 border-t border-stone-200 pt-3 text-sm text-stone-500">
          <p>
            <span className="line-through">
              {money(v.record.amountHeld)} received {formatDay(v.record.dateReceived)}
            </span>
            <span className="ml-2 rounded-full bg-red-100 px-2 py-0.5 text-xs font-medium text-red-800">Void</span>
          </p>
          <p className="text-xs">
            Voided {formatLocalDay(v.voidedAt)}: {v.reason}
          </p>
          <PaymentReceipts api={api} payment={{ voidedDepositId: v.id }} readOnly />
        </div>
      ))}
    </div>
  );
}
