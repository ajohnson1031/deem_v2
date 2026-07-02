import { describe, expect, it } from "vitest";

import {
  darkColors,
  elevation,
  lightColors,
  motion,
  opacity,
  primitiveColors,
  radius,
  space,
  typography,
} from "../tokens";

describe("design tokens", () => {
  it("defines primitive brand colors", () => {
    expect(primitiveColors.navy900).toBe("#0B1324");
    expect(primitiveColors.teal500).toBe("#14B8A6");
  });

  it("defines light and dark semantic colors", () => {
    expect(lightColors.surface.primary).toBe("#FFFFFF");
    expect(darkColors.surface.primary).toBe("#07111F");
    expect(lightColors.accent.primary).toBe(primitiveColors.teal500);
  });

  it("defines spacing on an 8-point-friendly scale", () => {
    expect(space.sm).toBe(8);
    expect(space.lg).toBe(16);
    expect(space.xxl).toBe(32);
  });

  it("defines typography roles", () => {
    expect(typography.displayLarge.fontSize).toBeGreaterThan(typography.body.fontSize);
    expect(typography.button.fontWeight).toBe("800");
  });

  it("defines radius, elevation, opacity, and motion", () => {
    expect(radius.round).toBe(999);
    expect(elevation.card.elevation).toBeGreaterThan(0);
    expect(opacity.disabled).toBeLessThan(1);
    expect(motion.duration.normal).toBeGreaterThan(motion.duration.fast);
  });
});
