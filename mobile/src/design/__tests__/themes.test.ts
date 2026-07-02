import { describe, expect, it } from "vitest";

import { darkTheme } from "../themes/dark";
import { lightTheme } from "../themes/light";

describe("design themes", () => {
  it("creates light and dark themes with matching structure", () => {
    expect(lightTheme.mode).toBe("light");
    expect(darkTheme.mode).toBe("dark");

    expect(Object.keys(lightTheme.colors)).toEqual(Object.keys(darkTheme.colors));
    expect(Object.keys(lightTheme.spacing)).toEqual(Object.keys(darkTheme.spacing));
    expect(Object.keys(lightTheme.typography)).toEqual(Object.keys(darkTheme.typography));
    expect(Object.keys(lightTheme.radius)).toEqual(Object.keys(darkTheme.radius));
  });

  it("exposes semantic colors through themes", () => {
    expect(lightTheme.colors.surface.primary).toBe("#FFFFFF");
    expect(darkTheme.colors.surface.primary).toBe("#07111F");
    expect(lightTheme.colors.accent.primary).not.toBe("");
    expect(darkTheme.colors.accent.primary).not.toBe("");
  });

  it("shares non-color tokens across modes", () => {
    expect(lightTheme.spacing).toBe(darkTheme.spacing);
    expect(lightTheme.typography).toBe(darkTheme.typography);
    expect(lightTheme.motion).toBe(darkTheme.motion);
  });
});
