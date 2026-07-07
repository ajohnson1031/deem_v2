import { Pressable, View } from "react-native";

import { Badge, Button, Inline, Stack, Surface, Text } from "@/src/design";

import type { AdminTool, AdminToolsScenarioProps } from "./AdminToolsScenario.types";

function AdminToolRow({ tool, onPress }: { tool: AdminTool; onPress: () => void }) {
  const stateLabel = tool.disabled ? "Coming soon" : tool.value;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={tool.title}
      accessibilityHint={tool.description}
      disabled={tool.disabled}
      onPress={onPress}
      style={({ pressed }) => ({
        opacity: tool.disabled ? 0.62 : pressed ? 0.72 : 1,
      })}
    >
      <Surface
        variant="secondary"
        padding="md"
        radius="xl"
        border="default"
        gap="xs"
        style={{
          backgroundColor: "rgba(224, 242, 254, 0.08)",
          borderColor: "rgba(224, 242, 254, 0.14)",
        }}
      >
        <Inline align="center" justify="space-between" gap="md">
          <Stack gap="xs" style={{ flex: 1, minWidth: 0 }}>
            <Inline align="center" gap="sm" wrap>
              <Text variant="label" style={{ color: "#FFFFFF" }}>
                {tool.title}
              </Text>
              {tool.disabled ? <Badge tone="neutral">Planned</Badge> : null}
            </Inline>

            <Text variant="bodySmall" style={{ color: "rgba(224, 242, 254, 0.72)" }}>
              {tool.description}
            </Text>
          </Stack>

          <Text
            variant="label"
            align="right"
            style={{ color: tool.disabled ? "#94A3B8" : "#14B8A6" }}
          >
            {stateLabel}
          </Text>
        </Inline>
      </Surface>
    </Pressable>
  );
}

export function AdminToolsScenario({ tools, onBack, onDone, onOpenTool }: AdminToolsScenarioProps) {
  return (
    <Stack gap="lg" style={{ flex: 1 }}>
      <Inline align="center" justify="space-between" gap="md">
        <Pressable accessibilityRole="button" onPress={onBack}>
          <Text variant="label">‹ Profile</Text>
        </Pressable>

        <Text variant="headingMedium">Admin Tools</Text>

        <View style={{ width: 58 }} />
      </Inline>

      <Surface
        variant="elevated"
        padding="xl"
        radius="xl"
        border="default"
        gap="lg"
        style={{
          backgroundColor: "#0B1331",
          borderColor: "rgba(224, 242, 254, 0.16)",
        }}
      >
        <Stack gap="xs">
          <Text variant="bodySmall" style={{ color: "rgba(224, 242, 254, 0.72)" }}>
            Profile → Developer
          </Text>

          <Text variant="headingMedium" style={{ color: "#FFFFFF" }}>
            Operational Console
          </Text>

          <Text variant="bodySmall" style={{ color: "rgba(224, 242, 254, 0.72)" }}>
            Secondary tools for conversion search, event diagnostics, reconciliation, and system
            health.
          </Text>
        </Stack>

        <Stack gap="md">
          {tools.map((tool) => (
            <AdminToolRow key={tool.key} tool={tool} onPress={() => onOpenTool(tool)} />
          ))}
        </Stack>
      </Surface>

      <Surface variant="secondary" padding="lg" radius="xl" border="default" gap="sm">
        <Inline align="center" justify="space-between" gap="md">
          <Stack gap="xs" style={{ flex: 1 }}>
            <Text variant="title">Access path</Text>
            <Text variant="bodySmall" color="secondary">
              Available from Profile → Developer. This is visible operational tooling, not a hidden
              long-press route.
            </Text>
          </Stack>

          <Badge tone="neutral">Visible</Badge>
        </Inline>
      </Surface>

      <Button variant="secondary" onPress={onDone}>
        Done
      </Button>
    </Stack>
  );
}
