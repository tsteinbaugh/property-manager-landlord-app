import { PAYMENT_METHODS } from "../lib/paymentMethods";

const DETAIL = { ELECTRONIC: "Which service?", OTHER: "How?" };

// "How was it paid?" on every form that records a tenant's payment: the fixed
// list, always answered (Taylor, 2026-12-15), with a detail box for an electronic or other payment.
export default function PaymentMethodField({ value, onChange, className, showLabel = true, required = true }) {
  const { paidBy = "", method = "" } = value;
  const detail = DETAIL[paidBy];
  return (
    <div className="text-sm">
      <label className="block">
        {showLabel && <span className="mb-1 block font-medium text-stone-700">How was it paid?{required ? " *" : ""}</span>}
        <select
          aria-label="How was it paid?"
          required={required}
          value={paidBy || ""}
          onChange={(e) => onChange({ paidBy: e.target.value, method: DETAIL[e.target.value] && !paidBy ? method : "" })}
          className={className}
        >
          <option value="">{showLabel ? "Choose" : `How was it paid?${required ? " *" : ""}`}</option>
          {PAYMENT_METHODS.map(([v, l]) => (
            <option key={v} value={v}>
              {l}
            </option>
          ))}
        </select>
      </label>
      {!paidBy && method && <p className="mt-1 text-xs text-stone-500">Recorded as "{method}".</p>}
      {detail && (
        <label className="mt-2 block">
          <span className="mb-1 block text-xs text-stone-600">{detail}</span>
          <input value={method || ""} onChange={(e) => onChange({ paidBy, method: e.target.value })} className={className} />
        </label>
      )}
    </div>
  );
}
