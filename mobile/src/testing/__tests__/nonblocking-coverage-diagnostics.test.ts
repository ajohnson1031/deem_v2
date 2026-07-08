import { describe, expect, it } from "vitest";

import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const root = process.cwd();

describe("9B6.10.14.1 non-blocking coverage diagnostics", () => {
  it("keeps strict reporting scripts for CI gates", () => {
    const pkg = JSON.parse(readFileSync(resolve(root, "package.json"), "utf8"));

    expect(pkg.scripts["test:report"]).toContain("--reporter=junit");
    expect(pkg.scripts["test:report"]).not.toContain("|| true");
    expect(pkg.scripts["test:coverage"]).toContain("--coverage");
    expect(pkg.scripts["test:coverage"]).not.toContain("|| true");
  });

  it("adds diagnostic scripts that still emit reports while the suite is red", () => {
    const pkg = JSON.parse(readFileSync(resolve(root, "package.json"), "utf8"));

    expect(pkg.scripts["test:report:diagnostic"]).toContain("--reporter=junit");
    expect(pkg.scripts["test:report:diagnostic"]).toContain("|| true");
    expect(pkg.scripts["test:coverage:diagnostic"]).toContain("--coverage");
    expect(pkg.scripts["test:coverage:diagnostic"]).toContain("|| true");
  });
});
