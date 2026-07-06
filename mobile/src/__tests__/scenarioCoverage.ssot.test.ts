import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

const srcRoot = path.resolve(__dirname, "..");

type ScenarioContract = {
  name: string;
  files: string[];
  requiredStories?: string[];
  requiredTokens: string[];
  forbiddenTokens?: string[];
};

const scenarioContracts: ScenarioContract[] = [
  {
    name: "Home",
    files: [
      "scenarios/HomeScenario/HomeScenario.stories.tsx",
      "scenarios/HomeScenario/HomeScenario.tsx",
      "screens/home/home.model.ts",
    ],
    requiredStories: ["Ready", "VisualQA"],
    requiredTokens: ["Recent Conversion", "Conversion in Progress"],
    forbiddenTokens: ["Recent Activity"],
  },
  {
    name: "Cards",
    files: [
      "scenarios/CardsScenario/CardsScenario.stories.tsx",
      "scenarios/CardsScenario/CardsScenario.tsx",
      "screens/cards/cards.model.ts",
    ],
    requiredStories: ["Ready", "VisualQA"],
    requiredTokens: ["Visa", "Amazon", "Target", "Best Buy", "My Cards"],
    forbiddenTokens: ["Saved Cards"],
  },
  {
    name: "Wallet",
    files: [
      "scenarios/WalletScenario/WalletScenario.stories.tsx",
      "scenarios/WalletScenario/WalletScenario.tsx",
      "screens/wallet/wallet.model.ts",
    ],
    requiredStories: ["Ready", "VisualQA"],
    requiredTokens: ["Deposit", "Withdraw", "Send", "Linked Accounts"],
  },
  {
    name: "Activity",
    files: [
      "scenarios/ActivityScenario/ActivityScenario.stories.tsx",
      "scenarios/ActivityScenario/ActivityScenario.tsx",
      "screens/activity/activity.model.ts",
    ],
    requiredStories: ["Ready", "VisualQA"],
    requiredTokens: ["All", "Completed", "Pending", "Failed"],
  },
  {
    name: "Profile",
    files: [
      "scenarios/ProfileScenario/ProfileScenario.stories.tsx",
      "scenarios/ProfileScenario/ProfileScenario.tsx",
      "screens/profile/profile.model.ts",
    ],
    requiredStories: ["Ready", "VisualQA"],
    requiredTokens: ["Developer", "Admin Tools"],
  },
  {
    name: "Admin Tools",
    files: [
      "scenarios/AdminToolsScenario/AdminToolsScenario.stories.tsx",
      "scenarios/AdminToolsScenario/AdminToolsScenario.tsx",
    ],
    requiredStories: ["Ready", "VisualQA"],
    requiredTokens: ["Search Conversions", "Event Log", "Reconciliation", "System Health"],
    forbiddenTokens: ["Long press version", "Hidden operational tools"],
  },
];

function readSource(relativePath: string) {
  const fullPath = path.join(srcRoot, relativePath);

  expect(existsSync(fullPath), `Missing scenario coverage file: ${relativePath}`).toBe(true);

  return readFileSync(fullPath, "utf8");
}

function readCombinedSource(files: string[]) {
  return files.map(readSource).join("\n\n");
}

function storySource(files: string[]) {
  const story = files.find((file) => file.includes(".stories."));
  expect(story, "Scenario contract must include a Storybook file.").toBeTruthy();

  return readSource(story as string);
}

describe("SSOT scenario coverage", () => {
  for (const contract of scenarioContracts) {
    it(`${contract.name} keeps required Storybook coverage and copy tokens`, () => {
      const source = readCombinedSource(contract.files);
      const stories = storySource(contract.files);

      for (const story of contract.requiredStories ?? []) {
        expect(stories, `${contract.name} missing ${story} story`).toContain(
          `export const ${story}`,
        );
      }

      for (const token of contract.requiredTokens) {
        expect(source, `${contract.name} missing token ${token}`).toContain(token);
      }

      for (const token of contract.forbiddenTokens ?? []) {
        expect(source, `${contract.name} contains forbidden token ${token}`).not.toContain(token);
      }
    });
  }
});
