import { describe, expect, it } from "vitest";

import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const currentDir = dirname(fileURLToPath(import.meta.url));
const source = readFileSync(resolve(currentDir, "../ProfileScenario.tsx"), "utf8");

describe("ProfileScenario 9B6 pixel match", () => {
  it("uses 9B6 visual tokens for Profile shell and surfaces", () => {
    expect(source).toContain("@/src/design/tokens/visual");
    expect(source).toContain("visualTokens.screen.background");
    expect(source).toContain("visualTokens.screen.paddingTop");
    expect(source).toContain("visualTokens.cards.heroRadius");
    expect(source).toContain("visualTokens.cards.surfaceRadius");
    expect(source).toContain("visualTokens.cards.subtleShadow");
  });

  it("preserves Profile SSOT labels and visible Admin Tools", () => {
    expect(source).toContain("model.title");
    expect(source).toContain("model.identity.displayName");
    expect(source).toContain("model.identity.verificationLabel");
    expect(source).toContain("model.sections.map");
    expect(source).toContain("Session");
    expect(source).toContain("signOut");
  });

  it("keeps Profile rows accessible and model-driven", () => {
    expect(source).toContain("ProfileRowItem");
    expect(source).toContain("accessibilityLabel={row.label}");
    expect(source).toContain("accessibilityHint={row.description}");
    expect(source).toContain("onAction(row.key)");
    expect(source).toContain('row.key === "admin"');
  });

  it("does not hide developer access behind long-press logic", () => {
    expect(source).not.toContain("onLongPress");
    expect(source).not.toContain("versionTapCount");
  });
});
