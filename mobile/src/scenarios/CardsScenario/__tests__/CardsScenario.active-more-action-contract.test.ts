import { describe, expect, it } from "vitest";

import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const currentDir = dirname(fileURLToPath(import.meta.url));
const source = readFileSync(resolve(currentDir, "../CardsScenario.tsx"), "utf8");

describe("CardsScenario 9B6.10.12 active more action contract", () => {
  it("wires the active-card overflow button into the scenario action contract", () => {
    expect(source).toContain('onMore={() => onAction("cardActions", selectedCard)}');
    expect(source).not.toContain("onMore={() => undefined}");
  });

  it("keeps the overflow affordance visually present in active view", () => {
    expect(source).toContain("More card actions");
    expect(source).toContain("MoreHorizontal");
    expect(source).toContain("HeaderActionButton");
  });

  it("preserves selected-card conversion routing", () => {
    expect(source).toContain('onConvert={() => onAction("convertCard", selectedCard)}');
    expect(source).toContain("Convert Balance");
  });

  it("keeps active view close semantics unchanged", () => {
    expect(source).toContain("onClose={closeActiveView}");
    expect(source).toContain("Close card details");
    expect(source).toContain('setViewMode("landing")');
  });
});
