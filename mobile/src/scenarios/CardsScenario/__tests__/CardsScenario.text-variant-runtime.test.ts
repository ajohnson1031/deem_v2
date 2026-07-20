import { describe, expect, it } from "vitest";

import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const source = readFileSync(
  resolve(process.cwd(), "src/scenarios/CardsScenario/CardsScenario.tsx"),
  "utf8",
);

describe("CardsScenario text-variant-runtime", () => {
  it("does not use unsupported display text variant", () => {
    expect(source).not.toContain('variant="display"');
  });

  it("uses supported design text variants", () => {
    expect(source).toContain('variant="headingMedium"');
    expect(source).toContain('variant="label"');
    expect(source).toContain('variant="bodySmall"');
  });
});
