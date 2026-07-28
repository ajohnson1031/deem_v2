import { describe, expect, it } from "vitest";

import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const currentDir = dirname(fileURLToPath(import.meta.url));
const source = readFileSync(resolve(currentDir, "../ActivityScenario.tsx"), "utf8");

describe("ActivityScenario prop-based sticky header contract", () => {
  it("does not use the unstable sticky-header hook", () => {
    expect(source).not.toContain("useScreenStickyHeader");
  });

  it("keeps the scenario root token-driven", () => {
    expect(source).toContain("backgroundColor: visualTokens.screen.background");
    expect(source).toContain("paddingTop: 0");
  });

  it("preserves core scenario content", () => {
    expect(source).toContain("FilterTab");
    expect(source).toContain("model.activityGroups.map");
    expect(source).toContain("ActivityRow");
  });

  it("distinguishes withdrawal rows from conversion rows", () => {
    expect(source).toContain("function BankMark");
    expect(source).toContain('item.kind === "withdrawal"');
  });
});
