import { primitiveColors } from "./colors";

export const visualTokens = {
  screen: {
    background: "#F6FAFF",
    paddingHorizontal: 20,
    paddingTop: 18,
    sectionGap: 20,
  },
  gradients: {
    primary: [primitiveColors.blue600, primitiveColors.teal700],
    deep: [primitiveColors.navy950, "#111A3D"],
  },
  cards: {
    heroRadius: 28,
    surfaceRadius: 24,
    actionRadius: 20,
    compactRadius: 16,
    heroBorderColor: "rgba(224, 242, 254, 0.16)",
    heroLabelColor: "rgba(224, 242, 254, 0.72)",
    heroValueColor: primitiveColors.white,
    subtleShadow: {
      shadowColor: primitiveColors.slate900,
      shadowOpacity: 0.08,
      shadowRadius: 14,
      shadowOffset: { width: 0, height: 8 },
      elevation: 3,
    },
  },
  bottomNav: {
    height: 76,
    radius: 28,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  finance: {
    xrpPositive: primitiveColors.teal500,
    success: primitiveColors.green500,
    info: primitiveColors.blue500,
    warning: primitiveColors.amber500,
    error: primitiveColors.red500,
  },
  typography: {
    heroAmountSize: 34,
    heroAmountLineHeight: 40,
    sectionLabelLetterSpacing: 0.2,
  },
} as const;

export type VisualTokens = typeof visualTokens;
