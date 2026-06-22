import { Text, View } from "react-native";

import { StatusVisual } from "./StatusVisual";
import type { ProgressTone } from "./progressMetrics";

function getVisualTone(tone: ProgressTone) {
  if (tone === "good") return "good";
  if (tone === "warn") return "warn";
  if (tone === "bad") return "bad";

  return "processing";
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
      <View style={{ flexDirection: "row", alignItems: "center", gap: 12 }}>
        <StatusVisual tone={getVisualTone(tone)} />

        <View style={{ flex: 1 }}>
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
              marginTop: 4,
              opacity: 0.7,
            }}
          >
            {safePercent}% complete
          </Text>
        </View>
      </View>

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
            backgroundColor: "#fff",
          }}
        />
      </View>
    </View>
  );
}
