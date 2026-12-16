import { describe, it, expect } from "vitest";
import { paymentMethodFields } from "./paymentMethods.js";

describe("paymentMethodFields", () => {
  it("leaves out what the body doesn't have", () => {
    expect(paymentMethodFields({})).toEqual({ data: {} });
  });
  it("keeps the code and the detail, and clears blanks", () => {
    expect(paymentMethodFields({ paidBy: "ELECTRONIC", method: " Zelle " })).toEqual({ data: { paidBy: "ELECTRONIC", method: "Zelle" } });
    expect(paymentMethodFields({ paidBy: "", method: "" })).toEqual({ data: { paidBy: null, method: null } });
  });
  it("refuses a code not on the list", () => {
    expect(paymentMethodFields({ paidBy: "BARTER" }).error).toMatch(/paidBy/);
  });
});
