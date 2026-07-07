import { describe, expect, it } from "vitest";

import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const currentDir = dirname(fileURLToPath(import.meta.url));
const source = readFileSync(resolve(currentDir, "../HomeScenario.tsx"), "utf8");

describe("HomeScenario 9B6.9.14 hero amount weight", () => {
  it("lessens the hero amount font weight for mock fidelity", () => {
    const typeStart = source.indexOf("const homeType =");
    const iconStart = source.indexOf("function quickActionIcon");
    const typeSource = source.slice(typeStart, iconStart);

    expect(typeSource).toContain("heroAmount");
    expect(typeSource).toContain('fontWeight: "600" as const');
    expect(typeSource).toContain("letterSpacing: -1.05");
  });

  it("keeps hero label muted and recent conversion status textual", () => {
    expect(source).toContain("color: homeMuted, ...homeType.heroLabel");
    expect(source).toContain("model.statusLabel");
    expect(source).not.toContain("<CheckCircle2");
  });
});
