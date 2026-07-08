import { describe, expect, it } from "vitest";

import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const root = process.cwd();

describe("9B6.10.14 test reporting foundation", () => {
  it("adds coverage and report scripts", () => {
    const pkg = JSON.parse(readFileSync(resolve(root, "package.json"), "utf8"));

    expect(pkg.scripts["test:report"]).toContain("--reporter=junit");
    expect(pkg.scripts["test:report"]).toContain("reports/vitest/junit.xml");
    expect(pkg.scripts["test:coverage"]).toContain("--coverage");
    expect(pkg.devDependencies["@vitest/coverage-v8"]).toBeTruthy();
  });

  it("configures Cobertura and local coverage outputs", () => {
    const source = readFileSync(resolve(root, "vitest.config.ts"), "utf8");

    expect(source).toContain('provider: "v8"');
    expect(source).toContain('"text"');
    expect(source).toContain('"html"');
    expect(source).toContain('"json-summary"');
    expect(source).toContain('"cobertura"');
    expect(source).toContain('reportsDirectory: "reports/coverage"');
  });

  it("excludes tests and type-only files from coverage", () => {
    const source = readFileSync(resolve(root, "vitest.config.ts"), "utf8");

    expect(source).toContain('"src/**/__tests__/**"');
    expect(source).toContain('"src/**/*.test.{ts,tsx}"');
    expect(source).toContain('"src/**/*.types.{ts,tsx}"');
  });
});
