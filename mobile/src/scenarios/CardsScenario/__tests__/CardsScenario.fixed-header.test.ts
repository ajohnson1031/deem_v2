import { describe, expect, it } from "vitest";

import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const source = readFileSync(
  resolve(process.cwd(), "src/scenarios/CardsScenario/CardsScenario.tsx"),
  "utf8",
);

describe("CardsScenario local fixed page header", () => {
  it("renders the Cards page header once at the scenario root", () => {
    expect(source).toContain("function CardsPageHeader");
    expect(source).toContain("My Cards");
    expect(source).toContain("const showCardsPageHeader =");
    expect(source).toContain("{showCardsPageHeader ? <CardsPageHeader onAdd={addCard} /> : null}");

    const headerRenderCount = source.match(/<CardsPageHeader onAdd=\{addCard\} \/>/g)?.length ?? 0;
    expect(headerRenderCount).toBe(1);
  });

  it("does not render the page header inside empty or populated body blocks", () => {
    const emptyBlock = source.slice(
      source.indexOf("function EmptyCardsView"),
      source.indexOf("function PopulatedCardsView"),
    );

    const populatedBlock = source.slice(
      source.indexOf("function PopulatedCardsView"),
      source.indexOf("function CircleHeaderButton"),
    );

    expect(emptyBlock).not.toContain("<CardsPageHeader");
    expect(populatedBlock).not.toContain("<CardsPageHeader");
  });

  it("keeps detail states on the active close/more header", () => {
    expect(source).toContain("function ActiveCardsHeader");
    expect(source).toContain("Close card details");
    expect(source).toContain("More card actions");
  });
});
