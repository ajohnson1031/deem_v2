import { describe, expect, it } from "vitest";

import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const source = readFileSync(
  resolve(process.cwd(), "src/scenarios/CardsScenario/CardsScenario.tsx"),
  "utf8",
);

describe("CardsScenario source cleanliness", () => {
  it("does not contain accidental unified-diff markers", () => {
    const badLines = source
      .split(/\r?\n/)
      .filter((line) => /^\+\s/.test(line) || /^\+\t/.test(line) || line === "+");

    expect(badLines).toEqual([]);
  });

  it("still exports the Cards scenario after cleanup", () => {
    expect(source).toContain("export function CardsScenario");
    expect(source).toContain("CardsScenarioProps");
  });
});
