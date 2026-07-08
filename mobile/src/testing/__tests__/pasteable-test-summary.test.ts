import { describe, expect, it } from "vitest";

import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const root = process.cwd();

describe("9B6.10.14.2 pasteable test summary", () => {
  it("adds local pasteable summary commands", () => {
    const pkg = JSON.parse(readFileSync(resolve(root, "package.json"), "utf8"));

    expect(pkg.scripts["test:summary"]).toBe("node scripts/vitest-summary.cjs");
    expect(pkg.scripts["test:summary:diagnostic"]).toBe("node scripts/vitest-summary.cjs || true");
  });

  it("converts JUnit into a compact Markdown summary", () => {
    const source = readFileSync(resolve(root, "scripts/vitest-summary.cjs"), "utf8");

    expect(source).toContain("reports/vitest/junit.xml");
    expect(source).toContain("reports/vitest/summary.md");
    expect(source).toContain("# Vitest Summary");
    expect(source).toContain("## Failed files");
    expect(source).toContain("Files:");
    expect(source).toContain("Tests:");
  });
});
