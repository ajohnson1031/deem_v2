import { describe, expect, it } from "vitest";

import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const currentDir = dirname(fileURLToPath(import.meta.url));
const source = readFileSync(resolve(currentDir, "../HomeScenario.tsx"), "utf8");

describe("HomeScenario 9B6.9.12 hero weight and recent detail match", () => {
  it("uses mock-calmer Home hero typography", () => {
    expect(source).toContain("heroLabel");
    expect(source).toContain('fontWeight: "600" as const');
    expect(source).toContain("heroAmount");
    expect(source).toContain("heroCrypto");
  });

  it("adds processor and masked card detail to Recent Conversion", () => {
    expect(source).toContain('const homeRecentProcessorLabel = "VISA"');
    expect(source).toContain('const homeRecentMaskedCardLabel = "•••• 1234"');
    expect(source).toContain("{homeRecentProcessorLabel} {homeRecentMaskedCardLabel}");
  });

  it("renders recent conversion status as text instead of a status pill", () => {
    const recentStart = source.indexOf("function HomeRecentConversionCard");
    const exportStart = source.indexOf("export function HomeScenario");
    const recentSource = source.slice(recentStart, exportStart);

    expect(recentSource).toContain("model.statusLabel");
    expect(recentSource).not.toContain("<CheckCircle2");
    expect(recentSource).not.toContain('backgroundColor: "#ECFDF5"');
  });
});
