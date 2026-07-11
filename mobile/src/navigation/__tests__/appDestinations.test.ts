import { describe, expect, it } from "vitest";

import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const destinationSource = readFileSync(
  resolve(process.cwd(), "src/navigation/appDestinations.ts"),
  "utf8",
);
const bottomNavSource = readFileSync(resolve(process.cwd(), "src/navigation/bottomNav.ts"), "utf8");
const iconTypeSource = readFileSync(
  resolve(process.cwd(), "src/design/icons/Icon.types.ts"),
  "utf8",
);
const iconRegistrySource = readFileSync(
  resolve(process.cwd(), "src/design/icons/Icon.registry.ts"),
  "utf8",
);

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
