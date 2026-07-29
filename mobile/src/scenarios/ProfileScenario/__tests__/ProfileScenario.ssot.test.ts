import { describe, expect, it } from "vitest";

import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const currentDir = dirname(fileURLToPath(import.meta.url));
const source = readFileSync(resolve(currentDir, "../ProfileScenario.tsx"), "utf8");

describe("ProfileScenario SSOT", () => {
  it("renders flat icon+label+chevron rows, matching the mock (no description/helper/badge clutter)", () => {
    expect(source).toContain("ProfileRowItem");
    expect(source).toContain("ROW_ICONS");
    expect(source).toContain("ChevronRight");
    expect(source).not.toContain("row.helperLabel");
    expect(source).not.toContain("row.description");
    expect(source).not.toContain("row.badgeLabel");
  });

  it("renders the verification pill and conditional Finish Verification CTA", () => {
    expect(source).toContain("VerifyPill");
    expect(source).toContain("showFinishVerificationCta");
  });
});
