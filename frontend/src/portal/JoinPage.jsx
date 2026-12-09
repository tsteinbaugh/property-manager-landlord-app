import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { SignedIn, SignedOut, useUser } from "@clerk/clerk-react";
import { useApi } from "../hooks/useApi";
import PortalLayout from "./PortalLayout";
import ConsentQuestion from "./ConsentQuestion";

const inputClass = "w-full rounded-lg border border-stone-300 px-3 py-2 text-sm";

function address(p) {
  return `${p.address1}${p.address2 ? `, ${p.address2}` : ""}, ${p.city}, ${p.state} ${p.zip}`;
}

// A property's portal link (docs/tenant-portal.md, 2026-12-08): the home it
// opens, then an account, then the person's own contact details. Coming in
// this way makes someone a prospective tenant, nothing more.
export default function JoinPage() {
  const { token } = useParams();
  const api = useApi();
  const [property, setProperty] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    api
      .get(`/api/public/portal/${token}`)
      .then((r) => setProperty(r.property))
      .catch((e) => setError(e.message));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token]);

  const back = encodeURIComponent(`${window.location.origin}/join/${token}`);
  return (
    <div className="min-h-screen bg-stone-50">
      <SignedOut>
        <div className="mx-auto max-w-md space-y-4 px-4 py-10 text-sm">
          <h1 className="text-xl font-semibold text-stone-900">Interested in this home?</h1>
          {error && <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-red-700">{error}</p>}
          {property && (
            <>
              <p className="text-base text-stone-800">{address(property)}</p>
              <p className="text-stone-600">
                Make an account to connect with this home's landlord. If you already rent here, use the e-mail address your landlord has for
                you and you'll be connected to your rental.
              </p>
              <div className="flex flex-wrap gap-2">
                <Link to={`/sign-up?redirect_url=${back}`} className="rounded-lg bg-emerald-700 px-4 py-2 font-medium text-white hover:bg-emerald-800">
                  Create an account
                </Link>
                <Link to={`/sign-in?redirect_url=${back}`} className="rounded-lg border border-stone-300 px-4 py-2 font-medium text-stone-700 hover:bg-stone-100">
                  Sign in
                </Link>
              </div>
            </>
          )}
        </div>
      </SignedOut>
      <SignedIn>
        <JoinSignedIn token={token} />
      </SignedIn>
    </div>
  );
}

function JoinSignedIn({ token }) {
  const api = useApi();
  const navigate = useNavigate();
  const [info, setInfo] = useState(null);
  const [error, setError] = useState(null);
  const [form, setForm] = useState({ firstName: "", lastName: "", phone: "", moveInDate: "", message: "" });
  const [consented, setConsented] = useState(null);
  const [saving, setSaving] = useState(false);
  // What the account already has fills the form in; the person can still change it.
  const { user } = useUser();
  useEffect(() => {
    if (!user) return;
    setForm((f) => ({
      ...f,
      firstName: f.firstName || user.firstName || "",
      lastName: f.lastName || user.lastName || "",
      phone: f.phone || user.primaryPhoneNumber?.phoneNumber || "",
    }));
  }, [user]);

  useEffect(() => {
    api
      .get(`/api/portal/join/${token}`)
      .then(setInfo)
      .catch((e) => setError(e.message));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token]);

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));
  async function submit(e) {
    e.preventDefault();
    setError(null);
    if (consented === null) return setError("Answer the question about receiving documents electronically.");
    setSaving(true);
    try {
      await api.post(`/api/portal/join/${token}`, { ...form, moveInDate: form.moveInDate || null, consented });
      navigate("/portal", { replace: true });
    } catch (err) {
      setError(err.message);
      setSaving(false);
    }
  }

  return (
    <PortalLayout>
      <div className="space-y-4 rounded-xl border border-stone-200 bg-white p-5 text-sm shadow-sm">
        <h1 className="text-xl font-semibold text-stone-900">Interested in this home?</h1>
        {error && <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-red-700">{error}</p>}
        {info && <p className="text-base text-stone-800">{address(info.property)}</p>}
        {info?.ownProperty && <p className="text-stone-700">This is one of your own properties, so there's nothing to join.</p>}
        {info?.connected && !info.connected.disabled && (
          <p className="text-stone-700">
            You're already connected to this home. <Link to="/portal" className="font-medium text-emerald-800 hover:underline">Go to My rentals</Link>
          </p>
        )}
        {info?.connected?.disabled && <p className="text-stone-700">The landlord has turned off your portal access for this home.</p>}
        {info && !info.ownProperty && !info.connected && (
          <form onSubmit={submit} className="space-y-3">
            <p className="text-stone-600">
              Check how the landlord can reach you. This doesn't apply for the home or hold it for you: the landlord's application comes after.
            </p>
            <div className="grid gap-3 sm:grid-cols-2">
              <label className="space-y-1">
                <span className="font-medium text-stone-700">First name</span>
                <input required value={form.firstName} onChange={set("firstName")} className={inputClass} />
              </label>
              <label className="space-y-1">
                <span className="font-medium text-stone-700">Last name</span>
                <input required value={form.lastName} onChange={set("lastName")} className={inputClass} />
              </label>
              <label className="space-y-1">
                <span className="font-medium text-stone-700">Phone (optional)</span>
                <input type="tel" value={form.phone} onChange={set("phone")} className={inputClass} />
              </label>
              <label className="space-y-1">
                <span className="font-medium text-stone-700">When you'd like to move in (optional)</span>
                <input type="date" value={form.moveInDate} onChange={set("moveInDate")} className={inputClass} />
              </label>
            </div>
            <label className="block space-y-1">
              <span className="font-medium text-stone-700">Message to the landlord (optional)</span>
              <textarea rows={3} value={form.message} onChange={set("message")} className={inputClass} />
            </label>
            <ConsentQuestion value={consented} onChange={setConsented} />
            <button type="submit" disabled={saving} className="rounded-lg bg-emerald-700 px-4 py-2 font-medium text-white hover:bg-emerald-800 disabled:opacity-50">
              {saving ? "Sending..." : "Send to the landlord"}
            </button>
          </form>
        )}
      </div>
    </PortalLayout>
  );
}
