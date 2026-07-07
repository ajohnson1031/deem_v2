import { describe, expect, it } from "vitest";

import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const currentDir = dirname(fileURLToPath(import.meta.url));
const source = readFileSync(resolve(currentDir, "../ProfileScenario.tsx"), "utf8");

describe("ProfileScenario SSOT", () => {
  it("renders helper labels from profile rows", () => {
    expect(source).toContain("row.helperLabel");
    expect(source).toContain("ProfileRowItem");
    expect(source).toContain("row.description");
    expect(source).toContain("row.badgeLabel");
  });
});
