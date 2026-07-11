import { describe, expect, it } from "vitest";

import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const workflow = readFileSync(
  resolve(process.cwd(), "../.github/workflows/mobile-ssot-qa.yml"),
  "utf8",
);

describe("Mobile SSOT QA workflow package manager contract", () => {
  it("uses npm cache and package-lock instead of yarn.lock", () => {
    expect(workflow).toContain("cache: npm");
    expect(workflow).toContain("cache-dependency-path: package-lock.json");
    expect(workflow).toContain("package-lock.json");

    expect(workflow).not.toContain("cache: yarn");
    expect(workflow).not.toContain("cache-dependency-path: yarn.lock");
    expect(workflow).not.toContain("yarn install");
  });

  it("runs the SSOT QA gate with npm", () => {
    expect(workflow).toContain("npm install");
    expect(workflow).toContain("npm run ssot:qa");
  });
});
