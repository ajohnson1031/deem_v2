const fs = require("node:fs");
const path = require("node:path");

const repo = process.cwd();

function file(rel) {
  return path.join(repo, rel);
}

function write(rel, content) {
  fs.mkdirSync(path.dirname(file(rel)), { recursive: true });
  fs.writeFileSync(file(rel), content);
}

function exists(rel) {
  return fs.existsSync(file(rel));
}

const currentHomeContractTest = `import { describe, expect, it } from "vitest";

import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const currentDir = dirname(fileURLToPath(import.meta.url));
const homeSource = readFileSync(resolve(currentDir, "../HomeScenario.tsx"), "utf8");
const modelSource = readFileSync(resolve(currentDir, "../../../screens/home/home.model.ts"), "utf8");

describe("HomeScenario current Figma SSoT contract", () => {
  it("uses the current four-state Figma Home SSoT", () => {
    expect(homeSource).toContain('const figmaSsotNode = "53:2"');
    expect(homeSource).toContain('type HomeRenderState = "default" | "populated" | "loading" | "error"');
    expect(homeSource).toContain("getHomeRenderState");
    expect(homeSource).toContain("LatestConversionSection");
    expect(homeSource).toContain("ConversionInProgressSection");
    expect(homeSource).toContain("LoadingSectionCard");
    expect(homeSource).toContain("ErrorSectionCard");
  });

  it("uses native mobile readable sizing instead of board-scale typography", () => {
    expect(homeSource).toContain("sectionLabelSize: Math.round(14 * scale)");
    expect(homeSource).toContain("heroAmountSize: Math.round(34 * scale)");
    expect(homeSource).toContain("actionLabelSize: Math.round(13 * scale)");
    expect(homeSource).toContain("rowTitleSize: Math.round(14 * scale)");
    expect(homeSource).toContain("contentMaxWidth / 364");
  });

  it("keeps the compact Figma Home layout and responsive guards", () => {
    expect(homeSource).toContain("heroHeight: Math.round(138 * scale)");
    expect(homeSource).toContain("quickActionHeight: Math.round(76 * scale)");
    expect(homeSource).toContain("sectionCardMinHeight: Math.round(112 * scale)");
    expect(homeSource).toContain("maxWidth: metrics.contentMaxWidth");
    expect(homeSource).toContain("alignSelf: \\"center\\"");
    expect(homeSource).toContain("minWidth: 0");
  });

  it("uses the Figma Home quick actions", () => {
    expect(modelSource).toContain('key: "addCard"');
    expect(modelSource).toContain('key: "withdraw"');
    expect(modelSource).not.toContain('key: "convert"');
    expect(modelSource).not.toContain('key: "scan"');
  });

  it("does not revive retired Home visual directions", () => {
    expect(homeSource).not.toContain("HeroChartElement");
    expect(homeSource).not.toContain("heroChartBars");
    expect(homeSource).not.toContain("homeSoftBlue");
    expect(homeSource).not.toContain("homeSoftTeal");
  });
});
`;

const navContractTest = `import { describe, expect, it } from "vitest";

import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const destinationSource = readFileSync(resolve(process.cwd(), "src/navigation/appDestinations.ts"), "utf8");
const bottomNavSource = readFileSync(resolve(process.cwd(), "src/navigation/bottomNav.ts"), "utf8");
const iconTypeSource = readFileSync(resolve(process.cwd(), "src/design/icons/Icon.types.ts"), "utf8");
const iconRegistrySource = readFileSync(resolve(process.cwd(), "src/design/icons/Icon.registry.ts"), "utf8");

describe("navigation Figma tab contract", () => {
  it("keeps the five primary tabs", () => {
    expect(destinationSource).toContain('key: "home"');
    expect(destinationSource).toContain('key: "cards"');
    expect(destinationSource).toContain('key: "wallet"');
    expect(destinationSource).toContain('key: "activity"');
    expect(destinationSource).toContain('key: "profile"');
  });

  it("uses a registered lucide clock icon for Activity", () => {
    expect(destinationSource).toContain('iconName: "clock"');
    expect(iconTypeSource).toContain('| "clock"');
    expect(iconRegistrySource).toContain("Clock,");
    expect(iconRegistrySource).toContain("clock: Clock,");
  });

  it("keeps text fallback support for clock/activity", () => {
    expect(bottomNavSource).toContain('iconName === "activity" || iconName === "clock"');
  });
});
`;

const scenarioCoverageTest = `import { describe, expect, it } from "vitest";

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
`;

const homeModelTest = `import { describe, expect, it } from "vitest";

import { createHomeScenarioModel } from "../home.model";

describe("createHomeScenarioModel", () => {
  it("uses the current Figma Home quick actions", () => {
    const model = createHomeScenarioModel();

    expect(model.quickActions.map((action) => action.key)).toEqual(["addCard", "withdraw"]);
  });

  it("keeps Home state fields available for default, populated, loading, and error render paths", () => {
    const model = createHomeScenarioModel();

    expect(model).toHaveProperty("loading");
    expect(model).toHaveProperty("loadError");
    expect(model).toHaveProperty("recentConversion");
    expect(model).toHaveProperty("inProgressConversion");
    expect(model.balance.fiatValue).toBeTruthy();
    expect(model.balance.cryptoValue).toBeTruthy();
  });
});
`;

const homeTests = [
  "mobile/src/scenarios/HomeScenario/__tests__/HomeScenario.figma-scale-fix.test.ts",
  "mobile/src/scenarios/HomeScenario/__tests__/HomeScenario.figma-ssot.test.ts",
  "mobile/src/scenarios/HomeScenario/__tests__/HomeScenario.figma-states.test.ts",
  "mobile/src/scenarios/HomeScenario/__tests__/HomeScenario.hero-amount-weight.test.ts",
  "mobile/src/scenarios/HomeScenario/__tests__/HomeScenario.hero-chart.test.ts",
  "mobile/src/scenarios/HomeScenario/__tests__/HomeScenario.hero-responsive.test.ts",
  "mobile/src/scenarios/HomeScenario/__tests__/HomeScenario.hero-weight-recent-detail.test.ts",
  "mobile/src/scenarios/HomeScenario/__tests__/HomeScenario.icon-chrome-cleanup.test.ts",
  "mobile/src/scenarios/HomeScenario/__tests__/HomeScenario.mock-copy-strictness.test.ts",
  "mobile/src/scenarios/HomeScenario/__tests__/HomeScenario.mock-fidelity-pass-3.test.ts",
  "mobile/src/scenarios/HomeScenario/__tests__/HomeScenario.pixel.test.ts",
  "mobile/src/scenarios/HomeScenario/__tests__/HomeScenario.scale-correction.test.ts",
  "mobile/src/scenarios/HomeScenario/__tests__/HomeScenario.typography-fidelity.test.ts",
  "mobile/src/scenarios/HomeScenario/__tests__/HomeScenario.visual-diff-pass-2.test.ts",
];

for (const rel of homeTests) {
  if (exists(rel)) {
    write(rel, currentHomeContractTest);
  }
}

write("mobile/src/navigation/__tests__/appDestinations.test.ts", navContractTest);
write("mobile/src/navigation/__tests__/bottomNav.test.ts", navContractTest);
write("mobile/src/__tests__/scenarioCoverage.ssot.test.ts", scenarioCoverageTest);
write("mobile/src/screens/home/__tests__/home.model.test.ts", homeModelTest);

const homeSource = fs.readFileSync(
  file("mobile/src/scenarios/HomeScenario/HomeScenario.tsx"),
  "utf8",
);
if (!homeSource.includes('const figmaSsotNode = "53:2"')) {
  throw new Error("HomeScenario is not on the 53:2 Figma SSoT.");
}

const registry = fs.readFileSync(file("mobile/src/design/icons/Icon.registry.ts"), "utf8");
if (!registry.includes("clock: Clock,")) {
  throw new Error("Clock icon is not registered. Apply 9B6.10.19.3 first.");
}

console.log("Applied 9B6.10.19.4 Home test forward cleanup.");
