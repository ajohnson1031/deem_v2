import { describe, expect, it } from "vitest";

import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const scenarioSource = readFileSync(resolve(__dirname, "../AdminToolsScenario.tsx"), "utf8");

const storiesSource = readFileSync(resolve(__dirname, "../AdminToolsScenario.stories.tsx"), "utf8");

describe("AdminToolsScenario SSOT copy", () => {
  it("keeps admin tools visibly available from Profile Developer", () => {
    expect(scenarioSource).toContain("Profile → Developer");
    expect(scenarioSource).toContain("Operational Console");
    expect(scenarioSource).toContain("Available from Profile → Developer.");
    expect(scenarioSource).toContain("not a hidden");
    expect(scenarioSource).toContain("Visible");
    expect(scenarioSource).not.toContain("Long press version");
    expect(scenarioSource).not.toContain("Hidden operational tools");
  });

  it("keeps the planned tool labels aligned to operational admin surface", () => {
    expect(storiesSource).toContain("Search Conversions");
    expect(storiesSource).toContain("Event Diagnostics");
    expect(storiesSource).toContain("Reconciliation");
    expect(storiesSource).toContain("System Health");
  });
});
