import { Text, View } from "react-native";

import { PrimaryButton } from "@/src/components/ui";

type Props = {
  title: string;
  message: string;
  primaryLabel?: string;
  onPrimary?: () => void;
  secondaryLabel?: string;
  onSecondary?: () => void;
};

export function AdminErrorState({
  title,
  message,
  primaryLabel,
  onPrimary,
  secondaryLabel,
  onSecondary,
}: Props) {
  return (
    <View style={{ paddingVertical: 12 }}>
      <Text style={{ fontWeight: "900", fontSize: 18 }}>{title}</Text>

      <Text style={{ marginTop: 6, opacity: 0.75, lineHeight: 20 }}>{message}</Text>

      {primaryLabel && onPrimary ? (
        <PrimaryButton label={primaryLabel} onPress={onPrimary} style={{ marginTop: 16 }} />
      ) : null}

      {secondaryLabel && onSecondary ? (
        <PrimaryButton label={secondaryLabel} onPress={onSecondary} style={{ marginTop: 10 }} />
      ) : null}
    </View>
  );
}
