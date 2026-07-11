import { describe, expect, it } from "vitest";

import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const currentDir = dirname(fileURLToPath(import.meta.url));
const homeSource = readFileSync(resolve(currentDir, "../HomeScenario.tsx"), "utf8");
const modelSource = readFileSync(
  resolve(currentDir, "../../../screens/home/home.model.ts"),
  "utf8",
);

describe("HomeScenario current Figma SSoT contract", () => {
  it("uses the current four-state Figma Home SSoT", () => {
    expect(homeSource).toContain('const figmaSsotNode = "53:2"');
    expect(homeSource).toContain(
      'type HomeRenderState = "default" | "populated" | "loading" | "error"',
    );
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
    expect(homeSource).toContain('alignSelf: "center"');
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
