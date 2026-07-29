// Pure, side-effect-free brand → visual-treatment mapping for ProviderMark,
// kept in its own React-Native-free module so it's directly unit-testable —
// vitest can't transform react-native's Flow syntax, so any test file that
// (even transitively) imports ProviderMark.tsx fails to load entirely.

export type ProviderMarkBrandKind = "visa" | "amazon" | "target" | "best-buy" | "generic";

export type GradientStop = { offset: number; color: string };

export const PROVIDER_MARK_FALLBACK_COLOR = "#0F172A";

// Canonical per-brand tile gradients — matches the mocks' .stack-card/.mini-mark
// CSS values exactly. "generic" (unrecognized brand) intentionally has no
// gradient: it renders as a flat fallback-color tile with a bold initial
// letter instead, per the mock's own spec for unrecognized providers.
const BRAND_GRADIENTS: Record<Exclude<ProviderMarkBrandKind, "generic">, GradientStop[]> = {
  visa: [
    { offset: 0, color: "#1E2A8A" },
    { offset: 0.55, color: "#2946C4" },
    { offset: 1, color: "#3A5CE0" },
  ],
  amazon: [
    { offset: 0, color: "#0F172A" },
    { offset: 1, color: "#1F2937" },
  ],
  target: [
    { offset: 0, color: "#B00000" },
    { offset: 1, color: "#E0353F" },
  ],
  "best-buy": [
    { offset: 0, color: "#050505" },
    { offset: 1, color: "#1C1C1C" },
  ],
};

export function normalizeProviderBrand(brand?: string | null): ProviderMarkBrandKind {
  const normalized = (brand ?? "").trim().toLowerCase();

  if (normalized.includes("visa")) return "visa";
  if (normalized.includes("amazon")) return "amazon";
  if (normalized.includes("target")) return "target";
  if (
    normalized.includes("best buy") ||
    normalized.includes("best-buy") ||
    normalized.includes("bestbuy")
  ) {
    return "best-buy";
  }

  return "generic";
}

export type ProviderMarkContent = {
  kind: ProviderMarkBrandKind;
  gradientStops: GradientStop[] | null;
  fallbackColor: string;
  // A brand kind always renders *something* — either a wordmark/logo (known
  // brands) or an initial-letter fallback (generic). This is what the unit
  // test asserts never comes back empty for any input.
  hasVisibleContent: true;
};

export function getProviderMarkContent(brand?: string | null): ProviderMarkContent {
  const kind = normalizeProviderBrand(brand);

  return {
    kind,
    gradientStops: kind === "generic" ? null : BRAND_GRADIENTS[kind],
    fallbackColor: PROVIDER_MARK_FALLBACK_COLOR,
    hasVisibleContent: true,
  };
}
