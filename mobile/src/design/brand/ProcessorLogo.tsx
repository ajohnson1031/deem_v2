import { Image, type ImageSourcePropType, View } from "react-native";

import { Text } from "@/src/design";

export type ProcessorLogoKind = "visa" | "amazon" | "target" | "best-buy" | "generic";

export type ProcessorLogoProps = {
  kind: ProcessorLogoKind;
  label?: string;
  width?: number;
  height?: number;
};

const processorLogoSources: Record<ProcessorLogoKind, ImageSourcePropType> = {
  visa: require("@/src/assets/processor-logos/visa.png"),
  amazon: require("@/src/assets/processor-logos/amazon.png"),
  target: require("@/src/assets/processor-logos/target.png"),
  "best-buy": require("@/src/assets/processor-logos/best-buy.png"),
  generic: require("@/src/assets/processor-logos/generic-card.png"),
};

export function getProcessorLogoKind(brand: string): ProcessorLogoKind {
  const normalized = brand.trim().toLowerCase();

  if (normalized.includes("visa")) return "visa";
  if (normalized.includes("amazon")) return "amazon";
  if (normalized.includes("target")) return "target";
  if (normalized.includes("best")) return "best-buy";

  return "generic";
}

export function ProcessorLogo({
  kind,
  label = "Card",
  width = 54,
  height = 38,
}: ProcessorLogoProps) {
  const source = processorLogoSources[kind] ?? processorLogoSources.generic;

  return (
    <View
      accessibilityRole="image"
      accessibilityLabel={`${label} logo`}
      style={{
        width,
        height,
        borderRadius: 12,
        overflow: "hidden",
        backgroundColor: "#FFFFFF",
      }}
    >
      <Image
        source={source}
        resizeMode="contain"
        style={{
          width,
          height,
        }}
      />
    </View>
  );
}

export function ProcessorLogoFallback({
  label,
  width = 54,
  height = 38,
}: {
  label: string;
  width?: number;
  height?: number;
}) {
  return (
    <View
      accessibilityRole="image"
      accessibilityLabel={`${label} logo fallback`}
      style={{
        width,
        height,
        borderRadius: 12,
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "rgba(255,255,255,0.1)",
        borderWidth: 1,
        borderColor: "rgba(255,255,255,0.14)",
      }}
    >
      <Text
        variant="label"
        align="center"
        numberOfLines={1}
        adjustsFontSizeToFit
        minimumFontScale={0.72}
        style={{
          color: "#14B8A6",
          fontSize: 11,
          lineHeight: 13,
          fontWeight: "800",
          letterSpacing: 0.45,
        }}
      >
        {label}
      </Text>
    </View>
  );
}
