import { describe, expect, it } from "vitest";

import { readFileSync, existsSync } from "node:fs";
import { resolve } from "node:path";

const root = process.cwd();

function readHook() {
  const candidates = [
    resolve(root, "../.husky/pre-commit"),
    resolve(root, "../.git/hooks/pre-commit"),
  ];

  const hookPath = candidates.find((candidate) => existsSync(candidate));

  if (!hookPath) return "";

  return readFileSync(hookPath, "utf8");
}

describe("9B6.10.14.3 pre-commit mobile test summary", () => {
  it("keeps lint-staged and runs the mobile summary command from the mobile folder", () => {
    const source = readHook();

    expect(source).toContain("npm exec lint-staged");
    expect(source).toContain("cd mobile || exit 1");
    expect(source).toContain("npm run test:summary");
  });

  it("does not run coverage in pre-commit", () => {
    const source = readHook();

    expect(source).not.toContain("test:coverage");
    expect(source).not.toContain("--coverage");
  });
});
