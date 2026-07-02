import type { BadgeTone } from "../../../primitives";
import type { ConversionCardTone } from "./ConversionCard.types";

export function getConversionBadgeTone(tone: ConversionCardTone): BadgeTone {
  if (tone === "success") return "success";
  if (tone === "warning") return "warning";
  if (tone === "error") return "error";
  if (tone === "pending") return "pending";
  if (tone === "processing") return "processing";

  return "neutral";
}
