import { describe, expect, it } from "vitest";

import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const currentDir = dirname(fileURLToPath(import.meta.url));
const source = readFileSync(resolve(currentDir, "../HomeScenario.tsx"), "utf8");

describe("HomeScenario padding token restore", () => {
  it("delegates top screen padding to the sticky ScrollableScreen header", () => {
    expect(source).toContain('import { useScreenStickyHeader } from "@/src/layout";');
    expect(source).toContain("useScreenStickyHeader(");
    expect(source).toContain("paddingTop: 0");
    expect(source).not.toContain("homeTopPadding");
    expect(source).not.toContain("paddingTop: visualTokens.screen.paddingTop");
  });

  it("keeps Home root token-driven after header extraction", () => {
    expect(source).toContain("flex: 1");
    expect(source).toContain("backgroundColor: visualTokens.screen.background");
  });

  it("keeps greeting chrome registered as sticky header content", () => {
    expect(source).toContain("model.greeting.eyebrow");
    expect(source).toContain("model.greeting.title");
    expect(source).toContain("model.greeting.avatarLabel");
    expect(source).toContain("avatarSize");
  });
});
