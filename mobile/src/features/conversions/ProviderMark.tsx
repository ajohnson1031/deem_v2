import { useId } from "react";
import { StyleSheet, View } from "react-native";
import Svg, { Defs, LinearGradient, Path, Rect, Stop, Text as SvgText } from "react-native-svg";

import { Text } from "@/src/design";
import { getProviderMarkContent } from "./providerMarkContent";

export type ProviderMarkProps = {
  brand?: string | null;
  size?: number;
  width?: number;
  height?: number;
  muted?: boolean;
};

export {
  getProviderMarkContent,
  normalizeProviderBrand,
  type ProviderMarkBrandKind,
  type ProviderMarkContent,
  type GradientStop,
} from "./providerMarkContent";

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

// Monochrome-white bullseye + wordmark, matching the Figma "BrandLogo/target/dark"
// export (white-on-dark, not the red/white light-mode Target logo).
function TargetMark({ width, height }: { width: number; height: number }) {
  return (
    <Svg width={width} height={height} viewBox="0 0 60 20">
      <Path
        d="M10 2a8 8 0 1 0 0.001 0Z M10 6a4 4 0 1 0 0.001 0Z"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth={1.6}
      />
      <Path d="M10 8.4a1.6 1.6 0 1 0 0.001 0Z" fill="#FFFFFF" />
      <SvgText
        x={22}
        y={13}
        fontFamily="Arial, sans-serif"
        fontWeight="800"
        fontSize={11}
        letterSpacing={0.4}
        fill="#FFFFFF"
      >
        TARGET
      </SvgText>
    </Svg>
  );
}

function BestBuyMark({ width, height }: { width: number; height: number }) {
  return (
    <Svg width={width} height={height} viewBox="0 0 46 20">
      <SvgText
        x={0}
        y={9}
        fontFamily="Arial, sans-serif"
        fontWeight="900"
        fontSize={9.5}
        letterSpacing={-0.3}
        fill="#FFFFFF"
      >
        BEST
      </SvgText>
      <SvgText
        x={0}
        y={19}
        fontFamily="Arial, sans-serif"
        fontWeight="900"
        fontSize={9.5}
        letterSpacing={-0.3}
        fill="#FFFFFF"
      >
        BUY
      </SvgText>
      <Rect x={26} y={11} width={9} height={6} fill="#FFF200" transform="rotate(6 30.5 14)" />
    </Svg>
  );
}

export function ProviderMark({
  brand,
  size = 42,
  width,
  height,
  muted = false,
}: ProviderMarkProps) {
  const gradientId = useId();
  const content = getProviderMarkContent(brand);
  const tileWidth = width ?? size;
  const tileHeight = height ?? size;
  const scale = Math.min(tileWidth, tileHeight) / 42;
  const initial = (brand ?? "").trim().charAt(0).toUpperCase() || "?";

  return (
    <View
      style={{
        width: tileWidth,
        height: tileHeight,
        borderRadius: Math.round(11 * scale),
        overflow: "hidden",
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0,
        opacity: muted ? 0.6 : 1,
      }}
    >
      {content.gradientStops ? (
        <Svg width={tileWidth} height={tileHeight} style={StyleSheet.absoluteFill}>
          <Defs>
            <LinearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
              {content.gradientStops.map((stop) => (
                <Stop key={stop.offset} offset={stop.offset} stopColor={stop.color} />
              ))}
            </LinearGradient>
          </Defs>
          <Rect x={0} y={0} width={tileWidth} height={tileHeight} fill={`url(#${gradientId})`} />
        </Svg>
      ) : (
        <View style={[StyleSheet.absoluteFill, { backgroundColor: content.fallbackColor }]} />
      )}

      {content.kind === "visa" ? (
        <VisaMark width={Math.round(30 * scale)} height={Math.round(11 * scale)} />
      ) : content.kind === "amazon" ? (
        <AmazonMark width={Math.round(34 * scale)} height={Math.round(12 * scale)} />
      ) : content.kind === "target" ? (
        <TargetMark width={Math.round(38 * scale)} height={Math.round(13 * scale)} />
      ) : content.kind === "best-buy" ? (
        <BestBuyMark width={Math.round(30 * scale)} height={Math.round(13 * scale)} />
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
