import { describe, it, expect } from "vitest";
import { RULES, NO_RULE, METHODS, KINDS, CONTENT, receiptDuty } from "./receiptRules.js";

describe("receipt rules", () => {
  it("accounts for all 56 places once", () => {
    const all = [...Object.keys(RULES), ...NO_RULE];
    expect(all.length).toBe(56);
    expect(new Set(all).size).toBe(56);
  });
  it("uses known codes and cites every rule", () => {
    for (const [st, p] of Object.entries(RULES)) {
      expect(p.cite, st).toBeTruthy();
      expect(p.read, st).toMatch(/^2026-/);
      expect((p.required || p.onRequest).length, st).toBeGreaterThan(0);
      for (const r of [...(p.required || []), ...(p.onRequest || [])]) {
        for (const m of [...(r.methods || []), ...(r.notMethods || [])]) expect(METHODS, st).toContain(m);
        for (const k of r.kinds || []) expect(KINDS, st).toContain(k);
      }
      for (const c of p.content || []) expect(CONTENT[c], `${st} ${c}`).toBeTruthy();
    }
  });
  it("requires nothing in Colorado, even for cash", () => {
    expect(receiptDuty("CO", { method: "CASH" })).toMatchObject({ required: false, onRequest: false });
  });
  it("follows how the payment was made", () => {
    expect(receiptDuty("NY", { method: "MONEY_ORDER" }).required).toBe(true);
    expect(receiptDuty("NY", { method: "PERSONAL_CHECK" })).toMatchObject({ required: false, onRequest: true });
    expect(receiptDuty("VA", { method: "ELECTRONIC" }).required).toBe(false);
    expect(receiptDuty("DE", { method: "CASH" }).within).toEqual({ days: 15 });
  });
  it("asks how it was paid only where that decides it", () => {
    expect(receiptDuty("TX").askMethod).toBe(true);
    expect(receiptDuty("ID").askMethod).toBe(false);
    expect(receiptDuty("MA", { kind: "DEPOSIT" })).toMatchObject({ required: true, askMethod: false });
  });
  it("treats deposits by their own rule", () => {
    expect(receiptDuty("WA", { method: "ELECTRONIC", kind: "DEPOSIT" }).required).toBe(true);
    expect(receiptDuty("WA", { method: "ELECTRONIC", kind: "RENT" })).toMatchObject({ required: false, onRequest: true });
    expect(receiptDuty("NH", { method: "PERSONAL_CHECK", kind: "DEPOSIT" }).required).toBe(false);
  });
  it("adds Anne Arundel County's rule", () => {
    expect(receiptDuty("MD", { method: "ELECTRONIC" }).required).toBe(false);
    expect(receiptDuty("MD", { method: "ELECTRONIC", county: "Anne Arundel County" }).required).toBe(true);
  });
});
