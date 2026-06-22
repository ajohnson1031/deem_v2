import { Text, View } from "react-native";

import type { ProgressTone } from "./progressMetrics";

function getFillColor(tone: ProgressTone) {
  if (tone === "good") return "#22c55e";
  if (tone === "warn") return "#f59e0b";
  if (tone === "bad") return "#ef4444";

  return "#ffffff";
}

export function ProgressSummaryCard({
  headline,
  percent,
  tone,
}: {
  headline: string;
  percent: number;
  tone: ProgressTone;
}) {
  const safePercent = Math.max(0, Math.min(100, Math.round(percent)));

  return (
    <View
      style={{
        borderWidth: 1,
        borderColor: "#333",
        borderRadius: 16,
        padding: 16,
        marginBottom: 16,
      }}
    >
      <Text
        style={{
          fontSize: 18,
          fontWeight: "900",
        }}
      >
        {headline}
      </Text>

      <Text
        style={{
          marginTop: 6,
          opacity: 0.7,
        }}
      >
        {safePercent}% complete
      </Text>

      <View
        style={{
          marginTop: 12,
          height: 8,
          borderRadius: 999,
          backgroundColor: "#222",
          overflow: "hidden",
        }}
      >
        <View
          style={{
            width: `${safePercent}%`,
            height: "100%",
            backgroundColor: getFillColor(tone),
          }}
        />
      </View>
    </View>
  );
}
