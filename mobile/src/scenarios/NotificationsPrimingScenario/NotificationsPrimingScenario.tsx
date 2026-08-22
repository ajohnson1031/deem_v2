import { Pressable, View } from "react-native";
import { Bell } from "lucide-react-native";

import { Button, Stack, Text } from "@/src/design";

import type { NotificationsPrimingScenarioProps } from "./NotificationsPrimingScenario.types";

const ink = "#0F172A";
const secondary = "#64748B";
const tealTint = "#E6FAF8";
const tealStrong = "#079A94";

export function NotificationsPrimingScenario({
  model,
  onEnable,
  onNotNow,
}: NotificationsPrimingScenarioProps) {
  return (
    <Stack style={{ flex: 1 }}>
      <Stack align="center" justify="center" gap="md" style={{ flex: 1, paddingHorizontal: 30 }}>
        <View
          style={{
            width: 72,
            height: 72,
            borderRadius: 22,
            backgroundColor: tealTint,
            alignItems: "center",
            justifyContent: "center",
            marginBottom: 6,
          }}
        >
          <Bell size={32} strokeWidth={2} color={tealStrong} />
        </View>

        <Text
          variant="headingMedium"
          align="center"
          style={{ color: ink, fontSize: 19, fontWeight: "800" }}
        >
          {model.title}
        </Text>
        <Text
          variant="bodySmall"
          align="center"
          style={{ color: secondary, fontSize: 13, lineHeight: 20, maxWidth: 270 }}
        >
          {model.body}
        </Text>
      </Stack>

      <Stack gap="sm" style={{ paddingHorizontal: 24, paddingBottom: 28 }}>
        <Button onPress={onEnable} fullWidth>
          {model.enableLabel}
        </Button>
        <Pressable accessibilityRole="button" onPress={onNotNow} style={{ paddingVertical: 12 }}>
          <Text
            variant="label"
            align="center"
            style={{ color: secondary, fontSize: 13, fontWeight: "700" }}
          >
            {model.notNowLabel}
          </Text>
        </Pressable>
      </Stack>
    </Stack>
  );
}
