import { describe, expect, it } from "vitest";

import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const root = process.cwd();

function readSource(path: string) {
  return readFileSync(resolve(root, path), "utf8");
}

describe("9B6.10.16 sticky header prop runtime fix", () => {
  it("uses a prop-based sticky header instead of context/effect JSX shuttling", () => {
    const source = readSource("src/layout/ScrollableScreen.tsx");

    expect(source).toContain("stickyHeader?: ReactNode");
    expect(source).toContain("{stickyHeader}");
    expect(source).toContain("stickyOffset");
    expect(source).not.toContain("createContext");
    expect(source).not.toContain("useContext");
    expect(source).not.toContain("setStickyHeader");
    expect(source).not.toContain("useScreenStickyHeader");
  });

  it("keeps sticky header layout shell-owned", () => {
    const source = readSource("src/layout/ScrollableScreen.tsx");

    expect(source).toContain('position: "absolute"');
    expect(source).toContain("zIndex: 20");
    expect(source).toContain("paddingTop: visualTokens.screen.paddingTop");
  });

  it("does not import unstable sticky hooks from scenarios", () => {
    for (const scenario of [
      "src/scenarios/HomeScenario/HomeScenario.tsx",
      "src/scenarios/CardsScenario/CardsScenario.tsx",
      "src/scenarios/WalletScenario/WalletScenario.tsx",
      "src/scenarios/ActivityScenario/ActivityScenario.tsx",
      "src/scenarios/ProfileScenario/ProfileScenario.tsx",
    ]) {
      expect(readSource(scenario)).not.toContain("useScreenStickyHeader");
    }
  });
});
