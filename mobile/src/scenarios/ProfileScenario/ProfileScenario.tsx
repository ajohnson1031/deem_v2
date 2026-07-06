import { Badge, Button, Inline, Stack, Surface, Text } from "@/src/design";

import type { ProfileRow } from "@/src/screens/profile";

import type { ProfileScenarioProps } from "./ProfileScenario.types";

function rowGlyph(row: ProfileRow) {
  if (row.key === "settings") return "⚙";
  if (row.key === "banks") return "⌂";
  if (row.key === "notifications") return "◌";
  if (row.key === "security") return "◇";
  if (row.key === "help") return "?";
  if (row.key === "about") return "i";
  if (row.key === "admin") return "⌘";

  return "•";
}

export function ProfileScenario({ model, onAction }: ProfileScenarioProps) {
  return (
    <Stack gap="lg" style={{ flex: 1 }}>
      <Stack gap="md" style={{ alignItems: "center" }}>
        <Surface variant="elevated" padding="xl" radius="xl" border="default">
          <Text variant="headingMedium" align="center">
            {model.identity.avatarLabel}
          </Text>
        </Surface>

        <Stack gap="xs" style={{ alignItems: "center" }}>
          <Text variant="title" align="center">
            {model.identity.displayName}
          </Text>

          <Text variant="bodySmall" color="secondary" align="center">
            {model.identity.userIdLabel}
          </Text>

          <Badge tone={model.identity.verificationTone}>{model.identity.verificationLabel}</Badge>
        </Stack>
      </Stack>

      {model.sections.map((section, sectionIndex) => (
        <Stack key={section.title ?? `section-${sectionIndex}`} gap="sm">
          {section.title ? (
            <Text variant="label" color="secondary">
              {section.title}
            </Text>
          ) : null}

          <Surface variant="secondary" padding="md" radius="xl" border="default" gap="xs">
            {section.rows.map((row) => (
              <Inline key={row.key} align="center" justify="space-between" gap="md">
                <Inline align="center" gap="md" style={{ flex: 1 }}>
                  <Surface variant="elevated" padding="sm" radius="lg" border="default">
                    <Text variant="label" align="center">
                      {rowGlyph(row)}
                    </Text>
                  </Surface>

                  <Stack gap="xs" style={{ flex: 1 }}>
                    <Text variant="label">{row.label}</Text>
                    <Text variant="bodySmall" color="secondary">
                      {row.description}
                    </Text>
                  </Stack>
                </Inline>

                <Button variant="secondary" onPress={() => onAction(row.key)}>
                  ›
                </Button>
              </Inline>
            ))}
          </Surface>
        </Stack>
      ))}

      <Surface variant="secondary" padding="lg" radius="xl" border="default" gap="md">
        <Inline align="center" justify="space-between" gap="md">
          <Stack gap="xs" style={{ flex: 1 }}>
            <Text variant="label">Session</Text>
            <Text color="secondary">{model.footer.authLabel}</Text>
          </Stack>

          <Button
            variant="secondary"
            onPress={() => onAction("signOut")}
            disabled={model.signingOut}
          >
            {model.footer.signOutLabel}
          </Button>
        </Inline>
      </Surface>
    </Stack>
  );
}
