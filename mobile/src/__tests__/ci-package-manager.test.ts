import { describe, expect, it } from "vitest";

import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const workflow = readFileSync(resolve(process.cwd(), "../.github/workflows/ci.yml"), "utf8");
const rootPackage = readFileSync(resolve(process.cwd(), "../package.json"), "utf8");

describe("CI package manager contract", () => {
  it("does not configure Yarn caching without a yarn.lock", () => {
    expect(workflow).not.toContain("cache: yarn");
    expect(workflow).not.toContain("cache-dependency-path");
    expect(workflow).not.toContain("yarn install");
    expect(workflow).not.toContain("corepack enable");
  });

  it("uses npm workspace commands in CI", () => {
    expect(workflow).toContain("node-version: 24");
    expect(workflow).toContain("npm install");
    expect(workflow).toContain("npm -w backend run prisma:generate");
    expect(workflow).toContain("npm -w backend run prisma:migrate");
    expect(workflow).toContain("npm run lint");
    expect(workflow).toContain("npm test");
  });

  it("uses npm workspaces in root scripts", () => {
    expect(rootPackage).toContain("npm -w backend run lint");
    expect(rootPackage).toContain("npm -w mobile run lint");
    expect(rootPackage).toContain("npm -w backend test");
    expect(rootPackage).toContain("npm -w mobile test");
    expect(rootPackage).not.toContain("yarn workspace");
  });
});
