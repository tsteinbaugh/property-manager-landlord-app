// What a lease PDF's pages couldn't hold where the law puts it (a first-page
// notice that spilled over, a clause that must sit above the signatures), as
// the server reports it when the PDF is made (2026-12-07). Warns, never blocks.
export default function PdfWarnings({ warnings }) {
  if (!warnings?.length) return null;
  return (
    <div className="space-y-1 rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
      <p className="font-medium">The PDF was made, but check this:</p>
      <ul className="list-disc space-y-1 pl-5">
        {warnings.map((w) => (
          <li key={w}>{w}</li>
        ))}
      </ul>
    </div>
  );
}
