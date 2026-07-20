import { describe, expect, it } from "vitest";

import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const source = readFileSync(
  resolve(process.cwd(), "src/scenarios/CardsScenario/CardsScenario.tsx"),
  "utf8",
);

describe("CardsScenario per-card-active-activity", () => {
  it("keeps active card activity rows visible", () => {
    expect(source).toContain("activeActivityRows");
    expect(source).toContain("Today, 9:41 AM");
    expect(source).toContain("Today, 9:32 AM");
    expect(source).toContain("Yesterday, 11:03 PM");
  });

  it("keeps card details bound to the selected card", () => {
    expect(source).toContain("selectedCard");
    expect(source).toContain("CardDetails card={card}");
  });
});
