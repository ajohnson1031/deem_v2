import { CreditCard } from "lucide-react-native";
import { View } from "react-native";

import { Text } from "@/src/design";

const MUTED = "#94A3B8";

export type MaskedNumberRowProps = {
  last4?: string | null;
};

export function MaskedNumberRow({ last4 }: MaskedNumberRowProps) {
  return (
    <View
      style={{
        flexDirection: "row",
        alignItems: "center",
        gap: 7,
        flexWrap: "nowrap",
      }}
    >
      <CreditCard size={13} strokeWidth={2} color={MUTED} style={{ flexShrink: 0 }} />

      <View style={{ flexDirection: "row", alignItems: "center", gap: 3, flexShrink: 0 }}>
        {[0, 1, 2, 3].map((dot) => (
          <View
            key={dot}
            style={{
              width: 5,
              height: 5,
              borderRadius: 2.5,
              backgroundColor: MUTED,
            }}
          />
        ))}
      </View>

      <Text
        variant="label"
        numberOfLines={1}
        style={{ color: MUTED, fontSize: 13.5, fontWeight: "700" }}
      >
        {last4 ?? "0000"}
      </Text>
    </View>
  );
}
