export type StatusVisualTone = "processing" | "neutral" | "good" | "warn" | "bad";

export function getStatusVisualSymbol(tone: StatusVisualTone) {
  if (tone === "processing") return "…";
  if (tone === "good") return "✓";
  if (tone === "warn") return "!";
  if (tone === "bad") return "×";

  return "i";
}
