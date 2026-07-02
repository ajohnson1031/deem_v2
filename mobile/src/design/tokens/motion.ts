export const motion = {
  duration: {
    instant: 0,
    fast: 120,
    normal: 220,
    slow: 360,
  },
  easing: {
    standard: "ease-in-out",
    enter: "ease-out",
    exit: "ease-in",
  },
  scale: {
    pressed: 0.98,
    success: 1.04,
  },
} as const;
