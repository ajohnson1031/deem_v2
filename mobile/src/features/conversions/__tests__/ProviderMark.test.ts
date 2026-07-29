import { describe, expect, it } from "vitest";

import {
  getProviderMarkContent,
  normalizeProviderBrand,
  type ProviderMarkBrandKind,
} from "../providerMarkContent";

const KNOWN_BRAND_INPUTS: { input: string; expected: ProviderMarkBrandKind }[] = [
  { input: "Visa", expected: "visa" },
  { input: "VISA", expected: "visa" },
  { input: "Amazon", expected: "amazon" },
  { input: "Target", expected: "target" },
  { input: "Best Buy", expected: "best-buy" },
  { input: "Best-Buy", expected: "best-buy" },
];

describe("normalizeProviderBrand", () => {
  it("maps known brand strings to their brand kind", () => {
    for (const { input, expected } of KNOWN_BRAND_INPUTS) {
      expect(normalizeProviderBrand(input)).toBe(expected);
    }
  });

  it("falls back to generic for unrecognized or missing brands", () => {
    expect(normalizeProviderBrand("Nordstrom")).toBe("generic");
    expect(normalizeProviderBrand(null)).toBe("generic");
    expect(normalizeProviderBrand(undefined)).toBe("generic");
    expect(normalizeProviderBrand("")).toBe("generic");
  });
});

describe("getProviderMarkContent", () => {
  // This is the test that would have caught the mark rendering as a blank
  // tile: every known brand kind must resolve to a non-empty, renderable
  // content descriptor — never nothing.
  it("always returns visible content, for every known brand kind", () => {
    const brands = ["Visa", "Amazon", "Target", "Best Buy", "Nordstrom", null, undefined];

    for (const brand of brands) {
      const content = getProviderMarkContent(brand);
      expect(content.hasVisibleContent).toBe(true);
      expect(content.kind).toBeTruthy();
      expect(content.fallbackColor).toBeTruthy();
    }
  });

  it("gives each known brand its own distinct gradient (not a shared flat color)", () => {
    const visa = getProviderMarkContent("Visa");
    const amazon = getProviderMarkContent("Amazon");
    const target = getProviderMarkContent("Target");
    const bestBuy = getProviderMarkContent("Best Buy");

    expect(visa.gradientStops).toEqual([
      { offset: 0, color: "#1E2A8A" },
      { offset: 0.55, color: "#2946C4" },
      { offset: 1, color: "#3A5CE0" },
    ]);
    expect(amazon.gradientStops).toEqual([
      { offset: 0, color: "#0F172A" },
      { offset: 1, color: "#1F2937" },
    ]);
    expect(target.gradientStops).toEqual([
      { offset: 0, color: "#B00000" },
      { offset: 1, color: "#E0353F" },
    ]);
    expect(bestBuy.gradientStops).toEqual([
      { offset: 0, color: "#050505" },
      { offset: 1, color: "#1C1C1C" },
    ]);

    const allGradients = [
      visa.gradientStops,
      amazon.gradientStops,
      target.gradientStops,
      bestBuy.gradientStops,
    ];
    const unique = new Set(allGradients.map((stops) => JSON.stringify(stops)));
    expect(unique.size).toBe(allGradients.length);
  });

  it("uses a flat fallback color with no gradient for unrecognized brands", () => {
    const content = getProviderMarkContent("Nordstrom");

    expect(content.kind).toBe("generic");
    expect(content.gradientStops).toBeNull();
    expect(content.fallbackColor).toBe("#0F172A");
  });
});
