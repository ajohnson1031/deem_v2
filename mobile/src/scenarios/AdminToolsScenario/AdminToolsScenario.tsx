import { Pressable, View } from "react-native";

import { Button, Inline, Stack, Surface, Text } from "@/src/design";

import type { AdminTool, AdminToolsScenarioProps } from "./AdminToolsScenario.types";

function AdminToolRow({ tool, onPress }: { tool: AdminTool; onPress: () => void }) {
  return (
    <Pressable
      accessibilityRole="button"
      disabled={tool.disabled}
      onPress={onPress}
      style={({ pressed }) => ({
        opacity: tool.disabled ? 0.6 : pressed ? 0.72 : 1,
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
            <Text variant="label" style={{ color: "#FFFFFF" }}>
              {tool.title}
            </Text>
            <Text variant="bodySmall" style={{ color: "rgba(224, 242, 254, 0.72)" }}>
              {tool.description}
            </Text>
          </Stack>

          <Text variant="label" align="right" style={{ color: "#14B8A6" }}>
            {tool.value}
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
          <Text variant="label">‹ Back</Text>
        </Pressable>

        <Text variant="headingMedium">Admin Tools</Text>

        <View style={{ width: 42 }} />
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
            Developer access
          </Text>

          <Text variant="headingMedium" style={{ color: "#FFFFFF" }}>
            Admin Tools
          </Text>

          <Text variant="bodySmall" style={{ color: "rgba(224, 242, 254, 0.72)" }}>
            Hidden operational tools for conversion search, event diagnostics, reconciliation, and
            system health.
          </Text>
        </Stack>

        <Stack gap="md">
          {tools.map((tool) => (
            <AdminToolRow key={tool.key} tool={tool} onPress={() => onOpenTool(tool)} />
          ))}
        </Stack>
      </Surface>

      <Surface variant="secondary" padding="lg" radius="xl" border="default" gap="sm">
        <Text variant="title">Access hint</Text>
        <Text variant="bodySmall" color="secondary">
          Long press version 5 times to access.
        </Text>
      </Surface>

      <Button variant="secondary" onPress={onDone}>
        Done
      </Button>
    </Stack>
  );
}
