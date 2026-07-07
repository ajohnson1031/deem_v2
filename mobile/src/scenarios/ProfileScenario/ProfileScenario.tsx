import { Pressable } from "react-native";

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

function ProfileRowItem({
  row,
  onAction,
}: {
  row: ProfileRow;
  onAction: ProfileScenarioProps["onAction"];
}) {
  if (row.hidden) return null;

  return (
    <Inline key={row.key} align="center" justify="space-between" gap="md">
      <Inline align="center" gap="md" style={{ flex: 1, minWidth: 0 }}>
        <Surface variant="elevated" padding="sm" radius="lg" border="default">
          <Text variant="label" align="center">
            {rowGlyph(row)}
          </Text>
        </Surface>

        <Stack gap="xs" style={{ flex: 1, minWidth: 0 }}>
          <Inline align="center" gap="sm" wrap>
            <Text variant="label">{row.label}</Text>
            {row.badgeLabel ? <Badge tone="neutral">{row.badgeLabel}</Badge> : null}
          </Inline>
          <Text variant="bodySmall" color="secondary">
            {row.description}
          </Text>
          {row.helperLabel ? (
            <Text variant="bodySmall" color="secondary">
              {row.helperLabel}
            </Text>
          ) : null}
        </Stack>
      </Inline>

      {row.value ? (
        <Text variant="label" color="secondary" align="right">
          {row.value}
        </Text>
      ) : (
        <Button variant="secondary" onPress={() => onAction(row.key)}>
          ›
        </Button>
      )}
    </Inline>
  );
}

export function ProfileScenario({ model, onAction }: ProfileScenarioProps) {
  return (
    <Stack gap="lg" style={{ flex: 1 }}>
      <Text variant="headingMedium">{model.title}</Text>

      <Surface variant="secondary" padding="lg" radius="xl" border="default" gap="lg">
        <Inline align="center" gap="md">
          <Surface variant="elevated" padding="xl" radius="xl" border="default">
            <Text variant="headingMedium" align="center">
              {model.identity.avatarLabel}
            </Text>
          </Surface>

          <Stack gap="xs" style={{ flex: 1, minWidth: 0 }}>
            <Text variant="title">{model.identity.displayName}</Text>
            <Text variant="bodySmall" color="secondary">
              {model.identity.emailLabel}
            </Text>
            <Badge tone={model.identity.verificationTone}>{model.identity.verificationLabel}</Badge>
            <Text variant="bodySmall" color="secondary">
              {model.identity.verificationDescription}
            </Text>
          </Stack>
        </Inline>
      </Surface>

      {model.sections.map((section, sectionIndex) => (
        <Stack key={section.title ?? `section-${sectionIndex}`} gap="sm">
          {section.title ? (
            <Stack gap="xs">
              <Text variant="label" color="secondary">
                {section.title}
              </Text>
              {section.description ? (
                <Text variant="bodySmall" color="secondary">
                  {section.description}
                </Text>
              ) : null}
            </Stack>
          ) : null}

          <Surface variant="secondary" padding="md" radius="xl" border="default" gap="md">
            {section.rows.map((row) => (
              <ProfileRowItem key={row.key} row={row} onAction={onAction} />
            ))}
          </Surface>
        </Stack>
      ))}

      <Surface variant="secondary" padding="lg" radius="xl" border="default" gap="md">
        <Stack gap="xs">
          <Text variant="label">{model.footer.versionLabel}</Text>
          <Text variant="bodySmall" color="secondary">
            {model.footer.versionHint}
          </Text>
        </Stack>
      </Surface>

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
