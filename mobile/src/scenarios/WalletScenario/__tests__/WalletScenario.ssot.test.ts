import { describe, expect, it } from "vitest";

import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const currentDir = dirname(fileURLToPath(import.meta.url));
const source = readFileSync(resolve(currentDir, "../WalletScenario.tsx"), "utf8");

describe("WalletScenario SSOT", () => {
  it("renders action descriptions and disabled state from the model", () => {
    expect(source).toContain("model.state.showWallet");
    expect(source).toContain("model.hero.trendLabel");
    expect(source).toContain("action.description");
    expect(source).toContain("accessibilityHint={action.description}");
    expect(source).toContain("accessibilityState={{ disabled: Boolean(action.disabled) }}");
    expect(source).toContain("disabled={action.disabled}");
  });
});
