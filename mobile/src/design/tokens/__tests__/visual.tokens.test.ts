import { describe, expect, it } from "vitest";

import { primitiveColors } from "../colors";
import { visualTokens } from "../visual";

describe("9B6 visual tokens", () => {
  it("preserves the approved primary and deep gradients", () => {
    expect(visualTokens.gradients.primary).toEqual(["#2653E8", "#148A66"]);
    expect(visualTokens.gradients.deep).toEqual(["#0B1531", "#111A3D"]);
  });

  it("preserves financial status and XRP accent colors", () => {
    expect(visualTokens.finance.xrpPositive).toBe("#14B8A6");
    expect(visualTokens.finance.success).toBe("#16A34A");
    expect(visualTokens.finance.info).toBe("#0EA5E9");
    expect(visualTokens.finance.warning).toBe("#F59E0B");
    expect(visualTokens.finance.error).toBe("#EF4444");
  });

  it("defines reusable screen, card, and bottom-nav rhythm for pixel passes", () => {
    expect(visualTokens.screen.background).toBe("#F6FAFF");
    expect(visualTokens.screen.paddingHorizontal).toBe(20);
    expect(visualTokens.cards.heroRadius).toBe(28);
    expect(visualTokens.cards.surfaceRadius).toBe(24);
    expect(visualTokens.bottomNav.height).toBe(76);
    expect(visualTokens.bottomNav.radius).toBe(28);
  });

  it("keeps new visual tokens aligned with primitive colors", () => {
    expect(primitiveColors.blue600).toBe("#2653E8");
    expect(primitiveColors.teal700).toBe("#148A66");
    expect(primitiveColors.navy950).toBe("#0B1531");
  });
});
