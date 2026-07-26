import { View } from "react-native";
import Svg, { Path, Text as SvgText } from "react-native-svg";

import { Text } from "@/src/design";

export type ProviderMarkProps = {
  brand?: string | null;
  size?: number;
  muted?: boolean;
};

const DARK = "#0F172A";

function normalizeBrand(brand?: string | null): "visa" | "amazon" | "generic" {
  const normalized = (brand ?? "").trim().toLowerCase();

  if (normalized.includes("visa")) return "visa";
  if (normalized.includes("amazon")) return "amazon";

  return "generic";
}

// Hand-built approximations of the Visa/Amazon wordmarks — not the exact
// exported brand assets. Figma Dev Mode MCP (BrandLogo/visa/dark,
// BrandLogo/amazon/dark under the Brand page) can only be reached from a
// session with Figma desktop open on that file; this session didn't have
// that, so these are close matches to swap out later, not final assets.
function VisaMark({ width, height }: { width: number; height: number }) {
  return (
    <Svg width={width} height={height} viewBox="0 0 48 16">
      <SvgText
        x={24}
        y={12}
        textAnchor="middle"
        fontFamily="Georgia, serif"
        fontStyle="italic"
        fontWeight="800"
        fontSize={14}
        fill="#FFFFFF"
        letterSpacing={-0.5}
      >
        VISA
      </SvgText>
    </Svg>
  );
}

function AmazonMark({ width, height }: { width: number; height: number }) {
  return (
    <Svg width={width} height={height} viewBox="0 0 60 20">
      <SvgText
        x={30}
        y={13}
        textAnchor="middle"
        fontFamily="Arial, sans-serif"
        fontWeight="800"
        fontSize={12}
        fill="#FFFFFF"
      >
        amazon
      </SvgText>
      <Path
        d="M13,16 Q30,22 47,16"
        fill="none"
        stroke="#FF9900"
        strokeWidth={1.6}
        strokeLinecap="round"
      />
      <Path
        d="M44,14.5 L48,15.8 L45.5,18.8"
        fill="none"
        stroke="#FF9900"
        strokeWidth={1.6}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export function ProviderMark({ brand, size = 42, muted = false }: ProviderMarkProps) {
  const kind = normalizeBrand(brand);
  const scale = size / 42;
  const initial = (brand ?? "").trim().charAt(0).toUpperCase() || "?";

  return (
    <View
      style={{
        width: size,
        height: size,
        borderRadius: Math.round(11 * scale),
        backgroundColor: DARK,
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0,
        opacity: muted ? 0.6 : 1,
      }}
    >
      {kind === "visa" ? (
        <VisaMark width={Math.round(30 * scale)} height={Math.round(11 * scale)} />
      ) : kind === "amazon" ? (
        <AmazonMark width={Math.round(34 * scale)} height={Math.round(12 * scale)} />
      ) : (
        <Text
          variant="label"
          style={{ color: "#FFFFFF", fontSize: Math.round(16 * scale), fontWeight: "800" }}
        >
          {initial}
        </Text>
      )}
    </View>
  );
}
