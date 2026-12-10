// Inspection ratings, shared by the landlord's inspection card and the tenant
// portal. (The home's basics are their own form: components/BasicsForm.jsx.)

export const CONDITIONS = [
  { value: "GOOD", label: "Good", on: "border-emerald-600 bg-emerald-600 text-white" },
  { value: "FAIR", label: "Fair", on: "border-stone-600 bg-stone-600 text-white" },
  { value: "POOR", label: "Poor", on: "border-amber-600 bg-amber-600 text-white" },
  { value: "MISSING", label: "Missing", on: "border-red-700 bg-red-700 text-white" },
  { value: "DAMAGED", label: "Damaged", on: "border-red-700 bg-red-700 text-white" },
];
export const conditionLabel = (v) => CONDITIONS.find((c) => c.value === v)?.label;
