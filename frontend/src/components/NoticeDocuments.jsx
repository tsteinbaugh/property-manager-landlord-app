// "Give with this notice" (Taylor, 2026-12-18): a city's own paper that goes
// to the tenant along with a lease violation notice. A separate file, never
// part of the court's form, the same way "Give the tenant" keeps the lease
// and its documents apart (backend lib/noticeDocuments.js).
const LANGUAGE = { ENGLISH: "English", SPANISH: "Spanish" };

export default function NoticeDocuments({ documents, compact = false }) {
  if (!documents?.length) return null;
  return (
    <div className="space-y-2 rounded-lg border border-sky-200 bg-sky-50 p-3 text-sky-950">
      <p className="font-medium">Give with this notice</p>
      {documents.map((d) => (
        <div key={d.id} className="space-y-1">
          <p>
            <strong>{d.title}</strong>
            <span className={`ml-2 rounded px-1.5 py-0.5 text-xs ${d.required ? "bg-amber-100 text-amber-900" : "bg-stone-100 text-stone-700"}`}>{d.required ? "Required" : "Optional"}</span>
          </p>
          <p className="text-sm">
            {d.why} <span className="text-sky-800">({d.citation})</span>
          </p>
          {!compact && (
            <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm">
              {d.files.map((f) => (
                <a key={f.file} href={f.file} target="_blank" rel="noopener noreferrer" className="text-emerald-700 hover:underline">
                  Print the city's copy{d.files.length > 1 ? ` (${LANGUAGE[f.language] || f.language}${f.forTenant && f.language !== "ENGLISH" ? ": a tenant's language" : ""})` : ""}
                </a>
              ))}
              <a href={d.download.url} target="_blank" rel="noopener noreferrer" className="text-emerald-700 hover:underline">
                The city's page
              </a>
            </div>
          )}
        </div>
      ))}
      {!compact && <p className="text-xs text-sky-800">Print it separately and hand it over or post it together with the notice. When you log the delivery, you'll be asked whether it went with it.</p>}
    </div>
  );
}
