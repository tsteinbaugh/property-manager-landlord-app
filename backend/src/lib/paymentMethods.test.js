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
  it("needs one when recording a payment", () => {
    expect(paymentMethodFields({ method: "Zelle" }, { required: true }).error).toMatch(/how it was paid/);
    expect(paymentMethodFields({ paidBy: "CASH" }, { required: true })).toEqual({ data: { paidBy: "CASH" } });
  });
  it("refuses a code not on the list", () => {
    expect(paymentMethodFields({ paidBy: "BARTER" }).error).toMatch(/paidBy/);
  });
});
