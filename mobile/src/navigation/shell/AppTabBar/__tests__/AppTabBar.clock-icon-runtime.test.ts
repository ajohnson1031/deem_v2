import { describe, expect, it } from "vitest";

import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const registrySource = readFileSync(
  resolve(process.cwd(), "src/design/icons/Icon.registry.ts"),
  "utf8",
);
const typeSource = readFileSync(resolve(process.cwd(), "src/design/icons/Icon.types.ts"), "utf8");
const destinationSource = readFileSync(
  resolve(process.cwd(), "src/navigation/appDestinations.ts"),
  "utf8",
);
const tabBarSource = readFileSync(
  resolve(process.cwd(), "src/navigation/shell/AppTabBar/AppTabBar.tsx"),
  "utf8",
);

describe("App nav clock icon runtime contract", () => {
  it("registers the clock icon before destinations can reference it", () => {
    expect(typeSource).toContain('| "clock"');
    expect(registrySource).toContain("Clock,");
    expect(registrySource).toContain("clock: Clock,");
    expect(destinationSource).toContain('iconName: "clock"');
  });

  it("uses teal/accent color for selected nav label text", () => {
    expect(tabBarSource).toContain("theme.colors.accent.primary");
    expect(tabBarSource).toContain('color="secondary"');
  });
});
