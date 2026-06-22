import { Text, View } from "react-native";

import { PrimaryButton, SectionCard } from "@/src/components/ui";

import { StatusVisual } from "./StatusVisual";
import type { StatusVisualTone } from "./statusVisualTone";

export function ConversionStateCard({
  title,
  message,
  tone = "neutral",
  primaryLabel,
  onPrimary,
  secondaryLabel,
  onSecondary,
}: {
  title: string;
  message: string;
  tone?: StatusVisualTone;
  primaryLabel?: string;
  onPrimary?: () => void;
  secondaryLabel?: string;
  onSecondary?: () => void;
}) {
  return (
    <SectionCard style={{ marginTop: 16 }}>
      <View style={{ flexDirection: "row", alignItems: "flex-start", gap: 12 }}>
        <StatusVisual tone={tone} size={34} />

        <View style={{ flex: 1 }}>
          <Text style={{ fontSize: 18, fontWeight: "900" }}>{title}</Text>
          <Text style={{ marginTop: 6, opacity: 0.75, lineHeight: 20 }}>{message}</Text>
        </View>
      </View>

      {primaryLabel && onPrimary ? (
        <PrimaryButton label={primaryLabel} onPress={onPrimary} style={{ marginTop: 16 }} />
      ) : null}

      {secondaryLabel && onSecondary ? (
        <PrimaryButton label={secondaryLabel} onPress={onSecondary} style={{ marginTop: 10 }} />
      ) : null}
    </SectionCard>
  );
}
