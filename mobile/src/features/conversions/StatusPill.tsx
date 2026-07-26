import { View } from "react-native";

import { Text } from "@/src/design";

export type ConversionPillTone = "processing" | "pending" | "action" | "attention" | "success";

const PILL_COLORS: Record<ConversionPillTone, { text: string; bg: string }> = {
  processing: { text: "#2563EB", bg: "#EEF6FF" },
  success: { text: "#16A34A", bg: "#DCFCE7" },
  attention: { text: "#EF4444", bg: "#FEF2F2" },
  pending: { text: "#B45309", bg: "#FFF7ED" },
  action: { text: "#B45309", bg: "#FFF7ED" },
};

export type StatusPillProps = {
  label: string;
  tone: ConversionPillTone;
  fontSize?: number;
};

export function StatusPill({ label, tone, fontSize = 10.5 }: StatusPillProps) {
  const colors = PILL_COLORS[tone];

  return (
    <View
      style={{
        alignSelf: "flex-start",
        paddingHorizontal: Math.round(fontSize * 0.86),
        paddingVertical: Math.round(fontSize * 0.4),
        borderRadius: 999,
        backgroundColor: colors.bg,
        flexShrink: 0,
      }}
    >
      <Text
        variant="label"
        numberOfLines={1}
        style={{ color: colors.text, fontSize, fontWeight: "700" }}
      >
        {label}
      </Text>
    </View>
  );
}
