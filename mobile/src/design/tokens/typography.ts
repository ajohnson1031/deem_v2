export const fontFamilies = {
  default: "System",
} as const;

export const typography = {
  displayLarge: {
    fontSize: 40,
    lineHeight: 48,
    fontWeight: "800",
  },
  displayMedium: {
    fontSize: 32,
    lineHeight: 40,
    fontWeight: "800",
  },
  headingLarge: {
    fontSize: 28,
    lineHeight: 36,
    fontWeight: "800",
  },
  headingMedium: {
    fontSize: 24,
    lineHeight: 32,
    fontWeight: "800",
  },
  title: {
    fontSize: 18,
    lineHeight: 26,
    fontWeight: "800",
  },
  body: {
    fontSize: 16,
    lineHeight: 24,
    fontWeight: "400",
  },
  bodySmall: {
    fontSize: 14,
    lineHeight: 20,
    fontWeight: "400",
  },
  caption: {
    fontSize: 12,
    lineHeight: 16,
    fontWeight: "400",
  },
  label: {
    fontSize: 12,
    lineHeight: 16,
    fontWeight: "700",
  },
  button: {
    fontSize: 15,
    lineHeight: 20,
    fontWeight: "800",
  },
} as const;

export type TypographyToken = keyof typeof typography;
