import { describe, expect, it } from "vitest";

import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const modelSource = readFileSync(resolve(process.cwd(), "src/screens/home/home.model.ts"), "utf8");

describe("home model Figma SSoT contract", () => {
  it("uses the current Figma Home quick actions", () => {
    expect(modelSource).toContain('key: "addCard"');
    expect(modelSource).toContain('label: "Add Card"');
    expect(modelSource).toContain('key: "withdraw"');
    expect(modelSource).toContain('label: "Withdraw"');

    expect(modelSource).not.toContain('key: "convert"');
    expect(modelSource).not.toContain('key: "scan"');
  });

  it("keeps the fields required by Home default, populated, loading, and error states", () => {
    expect(modelSource).toContain("loading");
    expect(modelSource).toContain("loadError");
    expect(modelSource).toContain("recentConversion");
    expect(modelSource).toContain("inProgressConversion");
    expect(modelSource).toContain("balance");
    expect(modelSource).toContain("fiatValue");
    expect(modelSource).toContain("cryptoValue");
  });
});
