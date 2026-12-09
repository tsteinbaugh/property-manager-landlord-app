import YesNo from "../components/YesNo";

// Electronic consent, asked on its own and never bundled with the terms
// (docs/tenant-portal.md, 2026-12-08). Saying No still leaves the portal open.
export const CONSENT_QUESTION =
  "Do you agree to receive documents and notices about your tenancy electronically, through this portal?";

export default function ConsentQuestion({ value, onChange }) {
  return (
    <div className="space-y-2 rounded-lg border border-stone-200 bg-stone-50 p-3">
      <p className="font-medium text-stone-800">{CONSENT_QUESTION}</p>
      <p className="text-stone-600">
        You can still ask for paper copies, and you can change your answer at any time. If you say No, you can still use the portal to see
        your information and send requests, but the landlord will give you documents on paper.
      </p>
      <YesNo value={value} onChange={onChange} />
    </div>
  );
}
