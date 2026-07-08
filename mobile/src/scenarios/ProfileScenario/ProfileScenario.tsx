import { Pressable } from "react-native";

import { Badge, Button, Inline, Stack, Surface, Text } from "@/src/design";
import { visualTokens } from "@/src/design/tokens/visual";
import { useScreenStickyHeader } from "@/src/layout";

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
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={row.label}
      accessibilityHint={row.description}
      onPress={() => onAction(row.key)}
      style={({ pressed }) => ({
        opacity: pressed ? 0.72 : 1,
      })}
    >
      <Surface
        variant="elevated"
        padding="md"
        radius="lg"
        border="default"
        style={{ borderRadius: 18 }}
      >
        <Inline key={row.key} align="center" justify="space-between" gap="md">
          <Inline align="center" gap="md" style={{ flex: 1, minWidth: 0 }}>
            <Surface variant="secondary" padding="sm" radius="round" border="subtle">
              <Text
                variant="label"
                align="center"
                style={{
                  color: row.key === "admin" ? visualTokens.finance.xrpPositive : undefined,
                }}
              >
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
                <Text variant="caption" color="secondary">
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
            <Text variant="label" color="secondary" align="right">
              ›
            </Text>
          )}
        </Inline>
      </Surface>
    </Pressable>
  );
}

export function ProfileScenario({ model, onAction }: ProfileScenarioProps) {
  useScreenStickyHeader(<Text variant="headingMedium">{model.title}</Text>, [model.title]);

  return (
    <Stack
      gap="lg"
      style={{
        flex: 1,
        backgroundColor: visualTokens.screen.background,
        paddingTop: 0,
      }}
    >
      <Surface
        variant="elevated"
        padding="lg"
        radius="xl"
        border="default"
        gap="lg"
        style={{
          borderRadius: visualTokens.cards.heroRadius,
          ...visualTokens.cards.subtleShadow,
        }}
      >
        <Inline align="center" gap="md">
          <Surface
            variant="secondary"
            padding="xl"
            radius="round"
            border="default"
            style={{
              minWidth: 76,
              minHeight: 76,
              alignItems: "center",
              justifyContent: "center",
              borderRadius: 38,
            }}
          >
            <Text
              variant="headingMedium"
              align="center"
              style={{ color: visualTokens.finance.xrpPositive }}
            >
              {model.identity.avatarLabel}
            </Text>
          </Surface>

          <Stack gap="xs" style={{ flex: 1, minWidth: 0 }}>
            <Inline align="center" gap="sm" wrap>
              <Text variant="title">{model.identity.displayName}</Text>
              <Badge tone={model.identity.verificationTone}>
                {model.identity.verificationLabel}
              </Badge>
            </Inline>

            <Text variant="bodySmall" color="secondary">
              {model.identity.emailLabel}
            </Text>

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
              <Text
                variant="label"
                color="secondary"
                style={{ letterSpacing: visualTokens.typography.sectionLabelLetterSpacing }}
              >
                {section.title}
              </Text>
              {section.description ? (
                <Text variant="bodySmall" color="secondary">
                  {section.description}
                </Text>
              ) : null}
            </Stack>
          ) : null}

          <Surface
            variant="secondary"
            padding="md"
            radius="xl"
            border="default"
            gap="md"
            style={{ borderRadius: visualTokens.cards.surfaceRadius }}
          >
            {section.rows.map((row) => (
              <ProfileRowItem key={row.key} row={row} onAction={onAction} />
            ))}
          </Surface>
        </Stack>
      ))}

      <Surface
        variant="secondary"
        padding="lg"
        radius="xl"
        border="default"
        gap="md"
        style={{ borderRadius: visualTokens.cards.surfaceRadius }}
      >
        <Stack gap="xs">
          <Text variant="label">{model.footer.versionLabel}</Text>
          <Text variant="bodySmall" color="secondary">
            {model.footer.versionHint}
          </Text>
        </Stack>
      </Surface>

      <Surface
        variant="secondary"
        padding="lg"
        radius="xl"
        border="default"
        gap="md"
        style={{ borderRadius: visualTokens.cards.surfaceRadius }}
      >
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
