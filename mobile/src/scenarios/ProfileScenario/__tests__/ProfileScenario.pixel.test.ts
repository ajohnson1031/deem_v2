import { describe, expect, it } from "vitest";

import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const currentDir = dirname(fileURLToPath(import.meta.url));
const source = readFileSync(resolve(currentDir, "../ProfileScenario.tsx"), "utf8");

describe("ProfileScenario 9B6 pixel contract", () => {
  it("uses 9B6 visual tokens for Profile shell and sticky header", () => {
    expect(source).toContain('import { useScreenStickyHeader } from "@/src/layout";');
    expect(source).toContain("useScreenStickyHeader(");
    expect(source).toContain("backgroundColor: visualTokens.screen.background");
    expect(source).toContain("paddingTop: 0");
  });

  it("preserves Profile SSOT labels and visible Admin Tools", () => {
    expect(source).toContain("model.title");
    expect(source).toContain("model.sections.map");
    expect(source).toContain('row.key === "admin"');
    expect(source).toContain("ProfileRowItem");
  });

  it("keeps Profile rows accessible and model-driven", () => {
    expect(source).toContain("accessibilityRole");
    expect(source).toContain("accessibilityLabel={row.label}");
    expect(source).toContain("accessibilityHint={row.description}");
  });

  it("does not hide developer access behind long-press logic", () => {
    expect(source).not.toContain("onLongPress");
    expect(source).not.toContain("longPress");
    expect(source).toContain("onAction(row.key)");
  });
});
