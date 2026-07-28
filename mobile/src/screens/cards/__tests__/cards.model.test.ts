import { describe, expect, it } from "vitest";

import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const source = readFileSync(resolve(process.cwd(), "src/screens/cards/cards.model.ts"), "utf8");

describe("Cards model Figma 84:65 source contract", () => {
  it("anchors to the Cards Figma intermediate states node", () => {
    expect(source).toContain("84:65");
    expect(source).toContain("Cards Screen Intermediate States");
  });

  it("keeps the current mock card inventory brands", () => {
    expect(source).toContain("visa");
    expect(source).toContain("amazon");
    expect(source).toContain("target");
    expect(source).toContain("best-buy");
  });

  it("keeps empty and fully-converted state copy available to Cards", () => {
    expect(source).toContain("No Gift Cards in Wallet");
    expect(source).toContain("Fully converted");
    expect(source).toContain("No expiration");
  });

  it("keeps Add Card and Convert copy available without depending on exact property names", () => {
    expect(source).toMatch(/Add\s+[Cc]ard/);
    expect(source).toMatch(/Convert/);
  });
});
