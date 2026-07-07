export const primitiveColors = {
  white: "#FFFFFF",
  black: "#000000",

  navy50: "#EEF6FF",
  navy100: "#D8EAFE",
  navy500: "#2563EB",
  navy700: "#1D4ED8",
  navy900: "#0B1324",
  navy950: "#0B1531",

  teal50: "#ECFDF9",
  teal100: "#CCFBF1",
  teal400: "#2DD4BF",
  teal500: "#14B8A6",
  teal600: "#0D9488",
  teal700: "#148A66",

  slate50: "#F8FAFC",
  slate100: "#F1F5F9",
  slate200: "#E2E8F0",
  slate300: "#CBD5E1",
  slate400: "#94A3B8",
  slate500: "#64748B",
  slate600: "#475569",
  slate700: "#334155",
  slate800: "#1E293B",
  slate900: "#0F172A",

  green500: "#16A34A",
  amber500: "#F59E0B",
  red500: "#EF4444",
  blue500: "#0EA5E9",
  blue600: "#2653E8",
  purple500: "#7C3AED",
} as const;

export const lightColors = {
  surface: {
    primary: primitiveColors.white,
    secondary: primitiveColors.slate50,
    elevated: primitiveColors.white,
    inverse: primitiveColors.navy900,
    app: "#F6FAFF",
    hero: primitiveColors.navy950,
  },
  text: {
    primary: primitiveColors.slate900,
    secondary: primitiveColors.slate500,
    tertiary: primitiveColors.slate400,
    inverse: primitiveColors.white,
  },
  accent: {
    primary: primitiveColors.teal500,
    primaryStrong: primitiveColors.teal600,
    financial: primitiveColors.navy500,
    info: primitiveColors.blue500,
    xrp: primitiveColors.teal500,
    gradientStart: primitiveColors.blue600,
    gradientEnd: primitiveColors.teal700,
  },
  status: {
    success: primitiveColors.green500,
    warning: primitiveColors.amber500,
    error: primitiveColors.red500,
    pending: primitiveColors.blue500,
    processing: primitiveColors.teal500,
    paused: primitiveColors.amber500,
  },
  border: {
    subtle: primitiveColors.slate100,
    default: primitiveColors.slate200,
    strong: primitiveColors.slate300,
    hero: "rgba(224, 242, 254, 0.16)",
  },
} as const;

export const darkColors = {
  surface: {
    primary: "#07111F",
    secondary: "#0B1324",
    elevated: "#0F1B2D",
    inverse: primitiveColors.white,
    app: "#07111F",
    hero: primitiveColors.navy950,
  },
  text: {
    primary: primitiveColors.slate50,
    secondary: primitiveColors.slate400,
    tertiary: primitiveColors.slate500,
    inverse: primitiveColors.slate900,
  },
  accent: {
    primary: primitiveColors.teal400,
    primaryStrong: primitiveColors.teal500,
    financial: "#60A5FA",
    info: "#38BDF8",
    xrp: primitiveColors.teal400,
    gradientStart: primitiveColors.blue600,
    gradientEnd: primitiveColors.teal700,
  },
  status: {
    success: "#22C55E",
    warning: "#FBBF24",
    error: "#F87171",
    pending: "#38BDF8",
    processing: primitiveColors.teal400,
    paused: "#FBBF24",
  },
  border: {
    subtle: "#111827",
    default: "#223149",
    strong: "#334155",
    hero: "rgba(224, 242, 254, 0.16)",
  },
} as const;

export type ThemeColors = typeof lightColors;
