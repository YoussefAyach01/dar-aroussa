import { describe, expect, it } from "vitest";
import { estimate, validateRequest } from "../src/lib/booking";

const today = new Date("2026-11-17T10:00:00Z");
const valid = {
  name: "Salma El Idrissi",
  contact: "+212 6 61 23 45 67",
  eventDate: "2027-06-12",
  items: ["takchita-emeraude", "caftan-ivoire"],
  message: "Mariage à Fès, essayage possible en mai.",
};

describe("estimate", () => {
  it("adds up the selected pieces and ignores unknown ids", () => {
    expect(estimate(["takchita-emeraude", "caftan-ivoire", "nope"])).toBe(2750);
    expect(estimate([])).toBe(0);
  });
});

describe("validateRequest", () => {
  it("accepts a complete request with a phone number or e-mail", () => {
    expect(validateRequest(valid, today).ok).toBe(true);
    expect(
      validateRequest({ ...valid, contact: "salma@example.ma" }, today).ok,
    ).toBe(true);
  });

  it("rejects an empty selection, a past date and a bad contact", () => {
    const r = validateRequest(
      { ...valid, items: [], eventDate: "2026-01-01", contact: "xx" },
      today,
    );
    expect(r.ok).toBe(false);
    if (!r.ok)
      expect(Object.keys(r.errors).sort()).toEqual([
        "contact",
        "eventDate",
        "items",
      ]);
  });

  it("rejects unknown or duplicated pieces", () => {
    expect(validateRequest({ ...valid, items: ["x"] }, today).ok).toBe(false);
    expect(
      validateRequest(
        { ...valid, items: ["caftan-ivoire", "caftan-ivoire"] },
        today,
      ).ok,
    ).toBe(false);
  });
});
