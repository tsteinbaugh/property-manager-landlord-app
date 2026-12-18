import { useEffect, useRef, useState } from "react";
import { LandlordNeedsAttention } from "../components/NeedsAttention";
import { Link, useParams } from "react-router-dom";
import { useApi } from "../hooks/useApi";
import SimpleRecordSection from "../components/SimpleRecordSection";
import BackLink from "../components/BackLink";
import YesNo from "../components/YesNo";
import { formatDay } from "../lib/dates";
import TextsQuestion, { withTexts } from "../components/TextsQuestion";
import TenantPortalStatus from "../components/TenantPortalStatus";
import { LANGUAGES, languageName } from "../lib/languages";
import AddressFields, { AddressBoxes, partsOf, recordParts, columnsOf } from "../components/AddressFields";
import { CardFrame, SectionedLayout, StatusChip, editButton, primaryButton, secondaryButton, scrollToId } from "../components/PageSections";

const APPLICATION_STATUSES = ["PENDING", "APPROVED", "REJECTED"];
const STATUS_LABELS = { PENDING: "Pending", APPROVED: "Approved", REJECTED: "Rejected" };

const TEXT_FIELDS = [
  "phone",
  "email",
  "creditCheckStatus",
  "backgroundCheckStatus",
  "employer",
  "employmentStatus",
  "emergencyContactName",
  "emergencyContactPhone",
  "emergencyContactRelation",
  "deathContact",
  "currentState",
  "petCaretaker",
  "rentersInsuranceInsurer",
  "rentersInsurancePolicyNumber",
];
const DATE_FIELDS = ["dateOfBirth", "creditCheckDate", "backgroundCheckDate", "rentersInsuranceExpirationDate"];
const NUMBER_FIELDS = ["monthlyIncome", "rentersInsuranceCoverageAmount"];
const BOOL_FIELDS = [
  "idVerified",
  "rentersInsuranceLandlordAdditionalInsured",
  "rentersInsuranceCertificateOnFile",
];

const DOCUMENT_CATEGORIES = [
  { value: "CREDIT_REPORT", label: "Credit report" },
  { value: "BACKGROUND_CHECK", label: "Background check" },
  { value: "INCOME_VERIFICATION", label: "Income verification" },
  { value: "ID", label: "ID" },
];
const ALLOWED_DOCUMENT_TYPES = ["application/pdf", "image/jpeg", "image/png"];

const OCCUPANT_FIELDS = [
  { key: "name", label: "Name", required: true },
  { key: "dateOfBirth", label: "Date of birth", type: "date" },
  { key: "phone", label: "Phone" },
  { key: "phoneTexts", label: "Can that phone receive text messages?", type: "yesno" },
  { key: "email", label: "Email", type: "email" },
  { key: "isStudent", label: "Full-time student?", type: "yesno" },
  { key: "isServicemember", label: "Active-duty servicemember?", type: "yesno" },
];

const PET_FIELDS = [
  { key: "type", label: "Type", required: true, placeholder: "Cat, dog, bird..." },
  { key: "breed", label: "Breed" },
  { key: "name", label: "Name" },
  { key: "license", label: "License" },
  { key: "age", label: "Age", type: "number" },
];

const VEHICLE_FIELDS = [
  { key: "make", label: "Make" },
  { key: "model", label: "Model" },
  { key: "year", label: "Year", type: "number" },
  { key: "color", label: "Color" },
  { key: "licensePlate", label: "License plate" },
  { key: "state", label: "State" },
  { key: "vin", label: "VIN" },
  { key: "parkingSpot", label: "Parking spot" },
];

function toForm(tenant) {
  const form = {
    firstName: tenant.firstName,
    lastName: tenant.lastName,
    applicationStatus: tenant.applicationStatus,
  };
  for (const f of TEXT_FIELDS) form[f] = tenant[f] || "";
  Object.assign(form, partsOf(tenant), partsOf(tenant, "mailing"));
  form.emergencyContactParts = recordParts(tenant, "emergencyContact", "emergencyContactAddress");
  for (const f of DATE_FIELDS) form[f] = tenant[f] ? tenant[f].slice(0, 10) : "";
  for (const f of NUMBER_FIELDS) form[f] = tenant[f] ?? "";
  for (const f of BOOL_FIELDS) form[f] = !!tenant[f];
  form.nonresidentAlien = tenant.nonresidentAlien ?? null;
  form.isStudent = tenant.isStudent ?? null;
  form.phoneTexts = tenant.phoneTexts ?? null;
  form.primaryLanguage = tenant.primaryLanguage || "";
  form.primaryLanguageOther = tenant.primaryLanguageOther || "";
  form.emergencyContactPhoneTexts = tenant.emergencyContactPhoneTexts ?? null;
  form.emergencyContactIsDeathContact = tenant.emergencyContactIsDeathContact ?? null;
  form.isServicemember = tenant.isServicemember ?? null;
  return form;
}

// A card row that's a warning, not a fact (a card lists rows with a value).
function ConfidentialNote({ value }) {
  return <p className="text-xs font-medium text-red-700 sm:col-span-2">{value}</p>;
}

export default function TenantDetailPage() {
  const { id } = useParams();
  const api = useApi();
  const fileInputRef = useRef(null);

  const [tenant, setTenant] = useState(null);
  const [documents, setDocuments] = useState([]);
  const [occupants, setOccupants] = useState([]);
  const [pets, setPets] = useState([]);
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [activeUploadCategory, setActiveUploadCategory] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [documentBusyId, setDocumentBusyId] = useState(null);

  function triggerUpload(category) {
    setActiveUploadCategory(category);
    fileInputRef.current?.click();
  }

  function documentCountFor(category) {
    return documents.filter((d) => d.category === category).length;
  }

  async function load() {
    setLoading(true);
    try {
      const [data, docs, occupantData, petData, vehicleData] = await Promise.all([
        api.get(`/api/tenants/${id}`),
        api.get(`/api/tenants/${id}/documents`),
        api.get(`/api/occupants?tenantId=${id}`),
        api.get(`/api/pets?tenantId=${id}`),
        api.get(`/api/vehicles?tenantId=${id}`),
      ]);
      setTenant(data);
      setForm(toForm(data));
      setDocuments(docs);
      setOccupants(occupantData);
      setPets(petData);
      setVehicles(vehicleData);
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

  // Saved as soon as it's answered; it picks the Pets clause's wording (2026-11-29).
  async function saveHasPets(value) {
    try {
      const updated = await api.put(`/api/tenants/${id}`, { hasPets: value });
      setTenant(updated);
      setForm(toForm(updated));
    } catch (err) {
      setError(err.message);
    }
  }

  // Approve or reject a pending applicant from the top card (2026-12-09); the
  // Contact card's Edit still changes it either way.
  async function setStatus(applicationStatus) {
    try {
      const updated = await api.put(`/api/tenants/${id}`, { applicationStatus });
      setTenant(updated);
      setForm(toForm(updated));
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleSave(e) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);

    const { emergencyContactParts, ...rest } = form;
    const body = { ...rest, ...columnsOf(emergencyContactParts, "emergencyContact") };
    for (const key of [...TEXT_FIELDS, ...DATE_FIELDS, ...NUMBER_FIELDS]) {
      if (body[key] === "") delete body[key];
    }
    for (const key of NUMBER_FIELDS) {
      if (body[key] !== undefined) body[key] = Number(body[key]);
    }

    try {
      const updated = await api.put(`/api/tenants/${id}`, body);
      setTenant(updated);
      setForm(toForm(updated));
      setEditing(false);
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  async function handleFileSelected(e) {
    const file = e.target.files[0];
    const category = activeUploadCategory;
    e.target.value = "";
    if (!file || !category) return;

    if (!ALLOWED_DOCUMENT_TYPES.includes(file.type)) {
      setError("Only PDF, JPEG, or PNG files are supported.");
      return;
    }

    setUploading(true);
    setError(null);
    try {
      const { uploadUrl, key } = await api.post(`/api/tenants/${id}/documents/upload-url`, {
        fileName: file.name,
        contentType: file.type,
        category,
      });

      const putRes = await fetch(uploadUrl, {
        method: "PUT",
        headers: { "Content-Type": file.type },
        body: file,
      });
      if (!putRes.ok) throw new Error("Upload to storage failed");

      await api.post(`/api/tenants/${id}/documents/confirm`, { key, category, fileName: file.name });
      await load();
    } catch (err) {
      setError(err.message);
    } finally {
      setUploading(false);
      setActiveUploadCategory(null);
    }
  }

  async function handleViewDocument(documentId) {
    setDocumentBusyId(documentId);
    setError(null);
    try {
      const { downloadUrl } = await api.get(`/api/tenants/${id}/documents/${documentId}/download-url`);
      window.open(downloadUrl, "_blank", "noopener,noreferrer");
    } catch (err) {
      setError(err.message);
    } finally {
      setDocumentBusyId(null);
    }
  }

  // An ID's expiration date, for the reminder (2026-12-11); saved when the field is left.
  async function handleDocumentExpiry(doc, value) {
    if ((doc.expiresOn ? String(doc.expiresOn).slice(0, 10) : "") === value) return;
    if (value && !/^(19|20)\d\d-\d\d-\d\d$/.test(value)) return;
    setError(null);
    try {
      await api.patch(`/api/tenants/${id}/documents/${doc.id}`, { expiresOn: value || null });
      await load();
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleDeleteDocument(documentId) {
    if (!confirm("Remove this document?")) return;
    setDocumentBusyId(documentId);
    setError(null);
    try {
      await api.del(`/api/tenants/${id}/documents/${documentId}`);
      await load();
    } catch (err) {
      setError(err.message);
    } finally {
      setDocumentBusyId(null);
    }
  }

  async function handleDelete() {
    if (!confirm(`Delete "${tenant.firstName} ${tenant.lastName}"? They'll be hidden but recoverable via "View deleted" on the Tenants page.`)) return;
    try {
      await api.del(`/api/tenants/${id}`);
      // Soft delete — stay on this page (it still resolves fine) and show the "Deleted"
      // banner + Restore button, rather than navigating away as if the record were gone.
      await load();
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleRestore() {
    try {
      await api.post(`/api/tenants/${id}/restore`);
      await load();
    } catch (err) {
      setError(err.message);
    }
  }

  if (loading && !tenant) return <p className="text-sm text-stone-500">Loading...</p>;
  if (!tenant) return <p className="text-sm text-red-700">{error || "Tenant not found."}</p>;

  // Occupants/Pets/Vehicles link to a single tenant — always just this one
  // here, so SimpleRecordSection never shows a "which tenant" picker on this
  // page (that only matters on a Lease page with co-tenants).
  const tenantOptions = [{ id: tenant.id, firstName: tenant.firstName, lastName: tenant.lastName }];
  const isAK = tenant.property?.state === "AK";
  const yesNoText = (v) => (v === true ? "Yes" : v === false ? "No" : null);
  const money = (v) => (v ? `$${Number(v).toLocaleString()}` : null);

  const input = "w-full rounded-lg border border-stone-300 px-3 py-2 text-sm focus:border-emerald-600 focus:outline-none";
  const field = (key, label, { type = "text", span = "", required = false, extra = {} } = {}) => (
    <label className={`block text-sm ${span}`}>
      <span className="mb-1 block font-medium text-stone-700">
        {label}
        {required ? " *" : ""}
      </span>
      <input required={required} type={type} {...extra} value={form[key]} onChange={(e) => setForm({ ...form, [key]: e.target.value })} className={input} />
    </label>
  );
  const yesNo = (key, label, { help, span = "" } = {}) => (
    <div className={`text-sm ${span}`}>
      <span className="mb-1 block font-medium text-stone-700">{label}</span>
      {help && <p className="mb-2 text-xs text-stone-500">{help}</p>}
      <YesNo value={form[key]} onChange={(v) => setForm({ ...form, [key]: v })} />
    </div>
  );
  const check = (key, label) => (
    <label className="flex items-center gap-2 self-end pb-2 text-sm">
      <input type="checkbox" checked={form[key]} onChange={(e) => setForm({ ...form, [key]: e.target.checked })} className="h-4 w-4 rounded border-stone-300" />
      <span className="font-medium text-stone-700">{label}</span>
    </label>
  );

  // The tenant's details as cards (layout redo, Taylor, 2026-11-28). "Left"
  // counts the Yes/No questions still blank (every one starts blank).
  const blank = (v) => v === null || v === undefined;
  const cards = [
    {
      key: "contact",
      group: "about",
      title: "Contact",
      left: (tenant.phone && blank(tenant.phoneTexts) ? 1 : 0) + (tenant.primaryLanguage ? 0 : 1),
      rows: [
        <DetailRow key="p" label="Phone" value={withTexts(tenant.phone, tenant.phoneTexts)} />,
        <DetailRow key="e" label="Email" value={tenant.email} />,
        <DetailRow key="l" label="Primary language" value={languageName(tenant)} />,
        <DetailRow key="m" label="Mailing address" value={tenant.mailingAddress} />,
        // After move-out (2026-12-01), from the lease's Move-out card.
        <DetailRow key="f" label="Forwarding address" value={tenant.forwardingAddress} />,
        ...(tenant.addressConfidential ? [<ConfidentialNote key="fc" value={"Confidential: this tenant left under a victim protection law. Don't share where they went with anyone, the other tenants included."} />] : []),
        <DetailRow key="s" label="State they live in now" value={tenant.currentState} />,
        <DetailRow key="d" label="Deposit back by" value={tenant.depositReturnMethod && [{ CHECK_MAIL: "Check by mail", ELECTRONIC: "Electronic payment", IN_PERSON: "In person", OTHER: "Other" }[tenant.depositReturnMethod], tenant.depositReturnDetails].filter(Boolean).join(", ")} />,
      ],
      edit: (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {field("firstName", "First name", { required: true })}
          {field("lastName", "Last name", { required: true })}
          <label className="block text-sm">
            <span className="mb-1 block font-medium text-stone-700">Application status</span>
            <select value={form.applicationStatus} onChange={(e) => setForm({ ...form, applicationStatus: e.target.value })} className={input}>
              {APPLICATION_STATUSES.map((s) => (
                <option key={s} value={s}>
                  {STATUS_LABELS[s]}
                </option>
              ))}
            </select>
          </label>
          <div>
            {field("phone", "Phone")}
            <TextsQuestion value={form.phoneTexts} onChange={(v) => setForm({ ...form, phoneTexts: v })} />
          </div>
          {field("email", "Email", { type: "email" })}
          <div>
            <label className="block text-sm">
              <span className="mb-1 block font-medium text-stone-700">Primary language</span>
              <select value={form.primaryLanguage} onChange={(e) => setForm({ ...form, primaryLanguage: e.target.value })} className={input}>
                <option value="">Not answered</option>
                {LANGUAGES.map(([v, label]) => (
                  <option key={v} value={v}>
                    {label}
                  </option>
                ))}
              </select>
            </label>
            <p className="mt-1 text-xs text-stone-500">Some notices must be in the tenant's primary language. The tenant can also answer this in the portal.</p>
            {form.primaryLanguage === "OTHER" && field("primaryLanguageOther", "Which language")}
          </div>
          <div className="sm:col-span-2">
            {tenant.mailingAddress && !tenant.mailingStreet && <p className="mb-1 text-xs text-stone-500">On file as one line: {tenant.mailingAddress}</p>}
            <AddressFields label="Mailing address, if not the rental" prefix="mailing" value={form} onChange={setForm} />
          </div>
          <div className="sm:col-span-2">
            {tenant.forwardingAddress && !tenant.forwardingStreet && <p className="mb-1 text-xs text-stone-500">On file as one line: {tenant.forwardingAddress}</p>}
            <AddressFields
              label="Forwarding address, after moving out"
              value={form}
              onChange={(next) => setForm(next.forwardingState !== form.forwardingState && (!form.currentState || form.currentState === form.forwardingState) ? { ...next, currentState: next.forwardingState } : next)}
            />
          </div>
          {field("currentState", "State they live in now (two letters)")}
        </div>
      ),
    },
    {
      key: "about-tenant",
      group: "about",
      title: "About the tenant",
      left: [tenant.isServicemember, tenant.isStudent, ...(isAK ? [tenant.nonresidentAlien] : [])].filter(blank).length,
      rows: [
        <DetailRow key="d" label="Date of birth" value={tenant.dateOfBirth ? formatDay(tenant.dateOfBirth) : null} />,
        <DetailRow key="s" label="Active-duty servicemember" value={yesNoText(tenant.isServicemember)} />,
        <DetailRow key="t" label="Full-time student" value={yesNoText(tenant.isStudent)} />,
        <DetailRow key="i" label="ID verified" value={tenant.idVerified ? "Yes" : "No"} />,
        isAK && <DetailRow key="n" label="Nonresident alien (tax)" value={yesNoText(tenant.nonresidentAlien)} />,
      ],
      edit: (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {field("dateOfBirth", "Date of birth", { type: "date" })}
          {check("idVerified", "ID verified")}
          {yesNo("isServicemember", "Is the tenant an active-duty servicemember?")}
          {yesNo("isStudent", "Is the tenant a full-time student?")}
          {(isAK || form.nonresidentAlien !== null) && yesNo("nonresidentAlien", "Is the tenant a nonresident alien for U.S. tax purposes?")}
        </div>
      ),
    },
    {
      key: "screening",
      group: "screening",
      title: "Screening",
      rows: [
        <DetailRow key="c" label="Credit check" value={[tenant.creditCheckStatus, tenant.creditCheckDate && formatDay(tenant.creditCheckDate)].filter(Boolean).join(", ")} />,
        <DetailRow key="b" label="Background check" value={[tenant.backgroundCheckStatus, tenant.backgroundCheckDate && formatDay(tenant.backgroundCheckDate)].filter(Boolean).join(", ")} />,
        <DetailRow key="e" label="Employer" value={tenant.employer} />,
        <DetailRow key="s" label="Employment status" value={tenant.employmentStatus} />,
        <DetailRow key="i" label="Monthly income" value={money(tenant.monthlyIncome)} />,
      ],
      edit: (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {field("creditCheckStatus", "Credit check result")}
          {field("creditCheckDate", "Credit check date", { type: "date" })}
          {field("backgroundCheckStatus", "Background check result")}
          {field("backgroundCheckDate", "Background check date", { type: "date" })}
          {field("employer", "Employer")}
          {field("employmentStatus", "Employment status")}
          {field("monthlyIncome", "Monthly income", { type: "number", extra: { min: "0", step: "0.01" } })}
        </div>
      ),
    },
    { key: "documents", group: "screening", title: "Documents", special: "documents" },
    {
      key: "emergency",
      group: "contacts",
      title: "Emergency contact",
      left: [blank(tenant.emergencyContactIsDeathContact), tenant.emergencyContactPhone && blank(tenant.emergencyContactPhoneTexts)].filter(Boolean).length,
      rows: [
        <DetailRow key="n" label="Name" value={[tenant.emergencyContactName, tenant.emergencyContactRelation && `(${tenant.emergencyContactRelation})`].filter(Boolean).join(" ")} />,
        <DetailRow key="p" label="Phone" value={withTexts(tenant.emergencyContactPhone, tenant.emergencyContactPhoneTexts)} />,
        <DetailRow key="a" label="Address" value={tenant.emergencyContactAddress} />,
        <DetailRow
          key="d"
          label="If the tenant dies or can't act"
          value={tenant.emergencyContactIsDeathContact === true ? "The emergency contact" : tenant.emergencyContactIsDeathContact === false ? tenant.deathContact || "Someone else (not named yet)" : null}
        />,
        <DetailRow key="c" label="Pet caretaker" value={tenant.petCaretaker} />,
      ],
      edit: (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {field("emergencyContactName", "Name")}
          <div>
            {field("emergencyContactPhone", "Phone")}
            <TextsQuestion value={form.emergencyContactPhoneTexts} onChange={(v) => setForm({ ...form, emergencyContactPhoneTexts: v })} />
          </div>
          {field("emergencyContactRelation", "Relation")}
          <div className="sm:col-span-3">
            <AddressBoxes label="Address" value={form.emergencyContactParts} onChange={(p) => setForm({ ...form, emergencyContactParts: p })} />
          </div>
          {yesNo("emergencyContactIsDeathContact", "Is this also who to contact if the tenant dies or can't act for themselves?", {
            span: "sm:col-span-3",
            help: "The tenant's choice. In some states this person can also receive the deposit refund and remove the tenant's belongings.",
          })}
          {form.emergencyContactIsDeathContact === false && field("deathContact", 'Who to contact instead (name, address and phone), or "none"', { span: "sm:col-span-3" })}
          {field("petCaretaker", "Who cares for the tenant's pets if the tenant can't (name and phone)", { span: "sm:col-span-3" })}
        </div>
      ),
    },
    {
      key: "insurance",
      group: "contacts",
      title: "Renter's insurance",
      rows: [
        <DetailRow key="i" label="Insurer" value={tenant.rentersInsuranceInsurer} />,
        <DetailRow key="p" label="Policy number" value={tenant.rentersInsurancePolicyNumber} />,
        <DetailRow key="c" label="Coverage amount" value={money(tenant.rentersInsuranceCoverageAmount)} />,
        <DetailRow key="x" label="Expires" value={tenant.rentersInsuranceExpirationDate ? formatDay(tenant.rentersInsuranceExpirationDate) : null} />,
        tenant.rentersInsuranceLandlordAdditionalInsured && <DetailRow key="a" label="Landlord listed as additional insured" value="Yes" />,
        tenant.rentersInsuranceCertificateOnFile && <DetailRow key="f" label="Certificate on file" value="Yes" />,
      ],
      edit: (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {field("rentersInsuranceInsurer", "Insurer")}
          {field("rentersInsurancePolicyNumber", "Policy number")}
          {field("rentersInsuranceCoverageAmount", "Coverage amount", { type: "number", extra: { min: "0", step: "0.01" } })}
          {field("rentersInsuranceExpirationDate", "Expiration date", { type: "date" })}
          {check("rentersInsuranceLandlordAdditionalInsured", "Landlord listed as additional insured")}
          {check("rentersInsuranceCertificateOnFile", "Certificate on file")}
        </div>
      ),
    },
  ];
  const left = cards.reduce((n, c) => n + (c.left || 0), 0);
  const canEdit = !editing && !tenant.deleted;
  const cancel = () => {
    setForm(toForm(tenant));
    setEditing(false);
  };

  const documentsCard = (
    <CardFrame key="documents" id="documents" title="Documents">
      <div className="flex flex-wrap gap-x-5 gap-y-1">
        {DOCUMENT_CATEGORIES.map(({ value, label }) => (
          <UploadButton key={value} label={value === "ID" ? "ID" : label.toLowerCase()} category={value} activeCategory={activeUploadCategory} uploading={uploading} count={documentCountFor(value)} onClick={triggerUpload} disabled={tenant.deleted} />
        ))}
      </div>
      {documents.length === 0 ? (
        <p className="text-stone-500">No documents uploaded yet.</p>
      ) : (
        <div className="space-y-2">
          {DOCUMENT_CATEGORIES.map(({ value, label }) => {
            const docsForCategory = documents.filter((d) => d.category === value);
            if (docsForCategory.length === 0) return null;
            return (
              <div key={value}>
                <p className="text-xs font-semibold text-stone-500">{label}</p>
                <div className="mt-1 space-y-1">
                  {docsForCategory.map((doc) => (
                    <div key={doc.id} className="flex items-center justify-between rounded-lg border border-stone-200 px-3 py-2">
                      <span className="flex flex-wrap items-center gap-x-3 gap-y-1">
                        <button onClick={() => handleViewDocument(doc.id)} disabled={documentBusyId === doc.id} className="text-emerald-700 hover:underline disabled:opacity-50">
                          {doc.fileName}
                        </button>
                        {value === "ID" && (
                          <label className="flex items-center gap-1 text-xs text-stone-600">
                            Expires
                            <input
                              type="date"
                              defaultValue={doc.expiresOn ? String(doc.expiresOn).slice(0, 10) : ""}
                              disabled={tenant.deleted}
                              onBlur={(e) => handleDocumentExpiry(doc, e.target.value)}
                              className="rounded border border-stone-300 px-1 py-0.5 text-xs focus:border-emerald-600 focus:outline-none"
                            />
                          </label>
                        )}
                      </span>
                      <button onClick={() => handleDeleteDocument(doc.id)} disabled={documentBusyId === doc.id} className="text-red-600 hover:underline disabled:opacity-50">
                        Remove
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </CardFrame>
  );

  const renderCard = (card) => {
    if (card.special === "documents") return documentsCard;
    const open = editing === card.key || editing === "main";
    const rows = card.rows.filter(Boolean).filter((r) => r.props.value);
    return (
      <CardFrame
        key={card.key}
        id={card.key}
        title={card.title}
        left={card.left}
        action={
          canEdit && (
            <button
              onClick={() => {
                setForm(toForm(tenant));
                setEditing(card.key);
              }}
              className={editButton}
            >
              {rows.length ? "Edit" : "Answer"}
            </button>
          )
        }
      >
        {open ? (
          <form onSubmit={handleSave} className="space-y-4">
            {card.edit}
            <div className="flex gap-2">
              <button type="submit" disabled={submitting} className={primaryButton}>
                {submitting ? "Saving..." : "Save"}
              </button>
              <button type="button" onClick={cancel} className={secondaryButton}>
                Cancel
              </button>
            </div>
          </form>
        ) : rows.length ? (
          <div className="grid grid-cols-1 gap-x-6 gap-y-2 sm:grid-cols-2">{rows}</div>
        ) : (
          <p className="text-stone-500">Nothing entered yet.</p>
        )}
      </CardFrame>
    );
  };

  const groupOf = (key) => cards.filter((c) => c.group === key);
  const sum = (list) => list.reduce((n, c) => n + (c.left || 0), 0);
  const record = (props) => <SimpleRecordSection tenantOptions={tenantOptions} defaultTenantId={tenant.id} showTenantLabel={false} onChange={load} readOnly={!!tenant.deleted} {...props} />;
  const sections = [
    { key: "about", title: "About", left: sum(groupOf("about")), body: groupOf("about").map(renderCard) },
    { key: "household", title: "Household", left: tenant.hasPets == null ? 1 : 0, links: [["occupants", "Occupants"], ["pets", "Pets"], ["vehicles", "Vehicles"]], body: [
      <div key="o">{record({
        anchor: "occupants",
        title: "Occupants",
        addLabel: "Add occupant",
        emptyLabel: "None yet: anyone who'll live here who isn't a tenant on the lease (kids, an aging parent). You can add them before a lease exists.",
        items: occupants,
        fields: OCCUPANT_FIELDS,
        apiPath: "/api/occupants",
        renderSummary: (o) =>
          [o.name, o.dateOfBirth ? `born ${formatDay(o.dateOfBirth)}` : null, [withTexts(o.phone, o.phoneTexts), o.email].filter(Boolean).join(", ") || null, o.isStudent === true ? "student" : null, o.isServicemember === true ? "servicemember" : null]
            .filter(Boolean)
            .join(" · "),
      })}</div>,
      <div key="p">{record({
        anchor: "pets",
        title: "Pets",
        addLabel: "Add pet",
        emptyLabel: "None yet. You can add them before a lease exists.",
        items: pets,
        fields: PET_FIELDS,
        apiPath: "/api/pets",
        gate: { label: "Does this tenant have pets?", value: tenant.hasPets ?? null, onChange: saveHasPets },
        renderSummary: (p) => [p.name, p.type, p.breed, p.license ? `license ${p.license}` : null, p.age ? `age ${p.age}` : null].filter(Boolean).join(" · "),
      })}</div>,
      <div key="v">{record({
        anchor: "vehicles",
        title: "Vehicles",
        addLabel: "Add vehicle",
        emptyLabel: "None yet. You can add them before a lease exists.",
        items: vehicles,
        fields: VEHICLE_FIELDS,
        apiPath: "/api/vehicles",
        renderSummary: (v) =>
          [[v.year, v.color, v.make, v.model].filter(Boolean).join(" ") || null, v.licensePlate ? `${v.licensePlate}${v.state ? ` (${v.state})` : ""}` : null, v.vin ? `VIN ${v.vin}` : null, v.parkingSpot ? `spot ${v.parkingSpot}` : null]
            .filter(Boolean)
            .join(" · ") || "No details yet",
      })}</div>,
    ] },
    { key: "screening-section", title: "Screening", body: groupOf("screening").map(renderCard) },
    { key: "contacts", title: "Emergency contact and insurance", left: sum(groupOf("contacts")), body: groupOf("contacts").map(renderCard) },
    { key: "portal-section", title: "Tenant portal", body: <TenantPortalStatus api={api} tenant={tenant} onChange={(t) => setTenant((prev) => ({ ...prev, ...t }))} onReload={load} /> },
  ];
  const statusClass =
    tenant.applicationStatus === "APPROVED" ? "bg-emerald-100 text-emerald-800" : tenant.applicationStatus === "REJECTED" ? "bg-red-100 text-red-800" : "bg-amber-100 text-amber-800";

  return (
    <div className="space-y-6">
      <BackLink fallback={`/properties/${tenant.propertyId}`} />

      {error && <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div>}

      <input ref={fileInputRef} type="file" accept="application/pdf,image/jpeg,image/png" onChange={handleFileSelected} className="hidden" />

      <div className="rounded-xl border border-stone-200 bg-white p-5 shadow-sm">
        {tenant.deleted && (
          <div className="mb-4 flex items-center justify-between gap-2 rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
            <p>Deleted {tenant.deletedAt ? new Date(tenant.deletedAt).toLocaleDateString() : ""}: hidden from normal browsing, still recoverable.</p>
            <button onClick={handleRestore} className="shrink-0 rounded-lg border border-amber-300 bg-white px-3 py-1.5 text-sm font-medium text-amber-800 hover:bg-amber-100">
              Restore
            </button>
          </div>
        )}
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1">
            <h1 className="flex items-center gap-3 text-2xl text-stone-900">
              {tenant.firstName} {tenant.lastName}
              <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${statusClass}`}>{STATUS_LABELS[tenant.applicationStatus] || tenant.applicationStatus}</span>
            </h1>
            {tenant.property && (
              <p className="text-sm text-stone-600">
                Applied for{" "}
                <Link to={`/properties/${tenant.propertyId}`} className="text-emerald-700 hover:underline">
                  {tenant.property.name || tenant.property.address1}
                </Link>
              </p>
            )}
            <p className="text-sm text-stone-600 [overflow-wrap:anywhere]">{[withTexts(tenant.phone, tenant.phoneTexts), tenant.email].filter(Boolean).join(" · ")}</p>
            {tenant.applicationStatus === "PENDING" && !tenant.deleted && (
              <div className="flex flex-wrap gap-2 pt-1">
                <button onClick={() => setStatus("APPROVED")} className={primaryButton}>
                  Approve
                </button>
                <button onClick={() => setStatus("REJECTED")} className={secondaryButton}>
                  Reject
                </button>
              </div>
            )}
            {tenant.previousTenant && (
              <p className="text-sm text-stone-600">
                Copied from{" "}
                <Link to={`/tenants/${tenant.previousTenant.id}`} className="text-emerald-700 hover:underline">
                  {tenant.previousTenant.firstName} {tenant.previousTenant.lastName}
                  {tenant.previousTenant.property && ` at ${tenant.previousTenant.property.name || tenant.previousTenant.property.address1}`}
                </Link>
              </p>
            )}
            {tenant.nextTenants?.map((next) => (
              <p key={next.id} className="text-sm text-stone-600">
                Later became a tenant at{" "}
                <Link to={`/tenants/${next.id}`} className="text-emerald-700 hover:underline">
                  {next.property?.name || next.property?.address1 || "another property"}
                </Link>
              </p>
            ))}
          </div>
          <div className="flex flex-col items-end gap-2">
            <StatusChip left={left} leftText={`${left} question${left === 1 ? "" : "s"} left`} doneText="All questions answered" />
            {canEdit && (
              <div className="flex flex-wrap justify-end gap-2">
                {left > 0 && (
                  <button onClick={() => scrollToId(cards.find((c) => c.left > 0)?.key)} className={editButton}>
                    Show what's left
                  </button>
                )}
                <button
                  onClick={() => {
                    setForm(toForm(tenant));
                    setEditing("main");
                  }}
                  className={editButton}
                >
                  Edit everything
                </button>
                <button onClick={handleDelete} className="px-2 text-sm text-red-600 hover:underline">
                  Delete
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      <LandlordNeedsAttention scope={{ tenantId: id }} />

      <SectionedLayout sections={sections} />
    </div>
  );
}

function UploadButton({ label, category, activeCategory, uploading, count, onClick, disabled }) {
  return (
    <div className="flex items-center gap-2">
      <button type="button" onClick={() => onClick(category)} disabled={uploading || disabled} className="text-emerald-700 hover:underline disabled:opacity-50">
        {uploading && activeCategory === category ? "Uploading..." : `Upload ${label}`}
      </button>
      {count > 0 && <span className="text-stone-500">({count} uploaded)</span>}
    </div>
  );
}

function DetailRow({ label, value }) {
  if (!value) return null;
  return (
    <p className="text-stone-600 [overflow-wrap:anywhere]">
      <span className="font-medium text-stone-700">{label}:</span> {value}
    </p>
  );
}
