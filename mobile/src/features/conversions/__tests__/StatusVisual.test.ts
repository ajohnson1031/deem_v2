import { describe, expect, it } from "vitest";

import { getStatusVisualSymbol } from "../statusVisualTone";

describe("StatusVisual", () => {
  it("maps processing tone", () => {
    expect(getStatusVisualSymbol("processing")).toBe("…");
  });

  it("maps neutral tone", () => {
    expect(getStatusVisualSymbol("neutral")).toBe("i");
  });

  it("maps success tone", () => {
    expect(getStatusVisualSymbol("good")).toBe("✓");
  });

  it("maps warning tone", () => {
    expect(getStatusVisualSymbol("warn")).toBe("!");
  });

  it("maps failure tone", () => {
    expect(getStatusVisualSymbol("bad")).toBe("×");
  });
});
