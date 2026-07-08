import { describe, expect, it } from "vitest";

import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const currentDir = dirname(fileURLToPath(import.meta.url));
const source = readFileSync(resolve(currentDir, "../CardsScenario.tsx"), "utf8");

describe("CardsScenario active more action smoke contract", () => {
  it("keeps active-card mode available", () => {
    expect(source).toContain('type CardsViewMode = "landing" | "active"');
    expect(source).toContain('setViewMode("active")');
    expect(source).toContain("ActiveCardView");
  });

  it("keeps the active-card More affordance chrome available", () => {
    expect(source).toContain("MoreHorizontal");
    expect(source).toContain("HeaderActionButton");
  });

  it("does not depend on the removed sticky-header hook implementation", () => {
    expect(source).not.toContain("useScreenStickyHeader");
  });
});
