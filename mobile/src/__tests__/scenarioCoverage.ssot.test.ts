import { describe, expect, it } from "vitest";

import { existsSync } from "node:fs";
import { resolve } from "node:path";

const scenarioRoots = [
  "src/scenarios/HomeScenario/HomeScenario.tsx",
  "src/scenarios/CardsScenario/CardsScenario.tsx",
  "src/scenarios/WalletScenario/WalletScenario.tsx",
  "src/scenarios/ActivityScenario/ActivityScenario.tsx",
  "src/scenarios/ProfileScenario/ProfileScenario.tsx",
];

describe("scenario coverage SSoT", () => {
  it("keeps primary scenario files present", () => {
    for (const scenarioPath of scenarioRoots) {
      expect(existsSync(resolve(process.cwd(), scenarioPath)), scenarioPath).toBe(true);
    }
  });
});
