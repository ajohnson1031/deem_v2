import { describe, expect, it } from "vitest";

import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const source = readFileSync(resolve(process.cwd(), "scripts/vitest-summary.cjs"), "utf8");

describe("Vitest summary zero-test failure reporting", () => {
  it("surfaces raw output when Vitest fails before test collection", () => {
    expect(source).toContain("failedBeforeCollection");
    expect(source).toContain("Runner failed before collecting tests");
    expect(source).toContain("Raw Vitest output");
  });

  it("does not count zero-test suites as passed files", () => {
    expect(source).toContain("suite.tests > 0");
  });
});
