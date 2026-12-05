import { useRef, useState } from "react";

// Documents kept on the property (Taylor, 2026-11-30): one current file per
// kind, uploaded once here and offered by "Give the tenant" on every lease at
// this property. Replace keeps the earlier file (2026-12-05), so a lease still
// opens the version handed over; a lease made before the upload asks "Up to
// date?" before it's handed over. Remove takes back a mistaken upload.
const FILE_TYPES = ["application/pdf", "image/jpeg", "image/png"];
const shown = (iso) => new Date(iso).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });

export default function PropertyDocuments({ api, propertyId, data, card, onChange }) {
  const fileRef = useRef(null);
  const [uploadFor, setUploadFor] = useState(null);
  const [busy, setBusy] = useState(null);
  const [error, setError] = useState(null);
  if (!data) return null;
  const kinds = Object.entries(data.kinds || {}).filter(([, k]) => k.card === card);
  if (kinds.length === 0) return null;
  const byKind = Object.fromEntries((data.documents || []).map((d) => [d.kind, d]));
  const base = `/api/properties/${propertyId}/documents`;

  async function run(kind, fn) {
    setBusy(kind);
    setError(null);
    try {
      await fn();
      await onChange();
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(null);
    }
  }
  async function handleFile(e) {
    const file = e.target.files[0];
    e.target.value = "";
    const kind = uploadFor;
    if (!file || !kind) return;
    if (!FILE_TYPES.includes(file.type)) return setError("Only PDF, JPEG, or PNG files are supported.");
    await run(kind, async () => {
      const { uploadUrl, key } = await api.post(`${base}/${kind}/upload-url`, { fileName: file.name, contentType: file.type });
      const put = await fetch(uploadUrl, { method: "PUT", headers: { "Content-Type": file.type }, body: file });
      if (!put.ok) throw new Error("Upload to storage failed");
      await api.post(`${base}/${kind}/confirm`, { key, fileName: file.name });
    });
  }
  async function view(kind, versionId = null) {
    setError(null);
    try {
      const { downloadUrl } = await api.get(versionId ? `${base}/${kind}/versions/${versionId}/download-url` : `${base}/${kind}/download-url`);
      window.open(downloadUrl, "_blank", "noopener,noreferrer");
    } catch (err) {
      setError(err.message);
    }
  }
  const pick = (kind) => {
    setUploadFor(kind);
    fileRef.current?.click();
  };

  return (
    <div className="mt-4 space-y-3 border-t border-stone-100 pt-3">
      <input ref={fileRef} type="file" accept=".pdf,.jpg,.jpeg,.png" className="hidden" onChange={handleFile} />
      {error && <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>}
      {kinds.map(([kind, k]) => {
        const doc = byKind[kind];
        return (
          <div key={kind} className="space-y-1 text-sm">
            <p className="font-medium text-stone-800">{k.label}</p>
            <p className="text-stone-600">{k.help}</p>
            <div className="flex flex-wrap items-center gap-4">
              {doc ? (
                <>
                  <span className="text-stone-700">
                    {doc.fileName}, uploaded {shown(doc.uploadedAt)}
                  </span>
                  <button type="button" onClick={() => view(kind)} className="text-emerald-700 hover:underline">
                    View
                  </button>
                  <button type="button" disabled={busy === kind} onClick={() => pick(kind)} className="text-emerald-700 hover:underline disabled:opacity-50">
                    Replace
                  </button>
                  <button type="button" disabled={busy === kind} onClick={() => run(kind, () => api.del(`${base}/${kind}`))} className="text-red-600 hover:underline disabled:opacity-50">
                    Remove
                  </button>
                  {(doc.earlier || []).length > 0 && (
                    <details className="w-full text-stone-600">
                      <summary className="cursor-pointer">
                        {doc.earlier.length} earlier {doc.earlier.length === 1 ? "version" : "versions"}
                      </summary>
                      <ul className="mt-1 space-y-1">
                        {doc.earlier.map((e) => (
                          <li key={e.id}>
                            {e.fileName}, uploaded {shown(e.uploadedAt)}, replaced {shown(e.replacedAt)}{" "}
                            <button type="button" onClick={() => view(kind, e.id)} className="text-emerald-700 hover:underline">
                              View
                            </button>
                          </li>
                        ))}
                      </ul>
                    </details>
                  )}
                </>
              ) : (
                <button type="button" disabled={busy === kind} onClick={() => pick(kind)} className="text-emerald-700 hover:underline disabled:opacity-50">
                  {busy === kind ? "Working..." : "Upload"}
                </button>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
