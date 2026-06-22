import { Text, View } from "react-native";

import { getStatusVisualSymbol, type StatusVisualTone } from "./statusVisualTone";

export type { StatusVisualTone };

export function StatusVisual({ tone, size = 28 }: { tone: StatusVisualTone; size?: number }) {
  const symbol = getStatusVisualSymbol(tone);

  return (
    <View
      style={{
        width: size,
        height: size,
        borderRadius: 999,
        borderWidth: 1,
        borderColor: "#333",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Text
        style={{
          fontWeight: "900",
          fontSize: Math.max(12, Math.round(size * 0.5)),
        }}
      >
        {symbol}
      </Text>
    </View>
  );
}
