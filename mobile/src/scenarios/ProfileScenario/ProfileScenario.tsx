import { Badge, Button, Inline, Stack, Surface, Text } from "@/src/design";

import type { ProfileAction, ProfileActionKey } from "@/src/screens/profile";

import type { ProfileScenarioProps } from "./ProfileScenario.types";

function buttonVariantForAction(action: ProfileAction) {
  if (action.tone === "primary") return "primary";

  return "secondary";
}

function actionForKey(key: ProfileActionKey, onAction: ProfileScenarioProps["onAction"]) {
  return () => onAction(key);
}

export function ProfileScenario({ model, onAction }: ProfileScenarioProps) {
  return (
    <Stack gap="lg" style={{ flex: 1 }}>
      <Stack gap="xs">
        <Text variant="headingMedium">{model.title}</Text>
        <Text color="secondary">{model.subtitle}</Text>
      </Stack>

      <Surface variant="elevated" padding="xl" radius="xl" border="default" gap="lg">
        <Inline align="center" gap="lg">
          <Surface variant="secondary" padding="lg" radius="xl" border="default">
            <Text variant="title" align="center">
              {model.identity.initials}
            </Text>
          </Surface>

          <Stack gap="xs" style={{ flex: 1 }}>
            <Text variant="title">{model.identity.displayName}</Text>
            <Text color="secondary">{model.identity.userIdLabel}</Text>
            <Badge tone="neutral">{model.identity.authLabel}</Badge>
          </Stack>
        </Inline>
      </Surface>

      <Surface variant="secondary" padding="lg" radius="xl" border="default" gap="sm">
        <Inline align="center" justify="space-between" gap="md">
          <Stack gap="xs" style={{ flex: 1 }}>
            <Text variant="title">{model.kyc.label}</Text>
            <Text color="secondary">{model.kyc.description}</Text>
          </Stack>

          <Badge tone={model.kyc.tone}>{model.kyc.value}</Badge>
        </Inline>
      </Surface>

      <Surface variant="secondary" padding="lg" radius="xl" border="default" gap="md">
        <Text variant="title">Account details</Text>

        <Stack gap="md">
          {model.sections.map((section) => (
            <Inline key={section.label} align="flex-start" justify="space-between" gap="md">
              <Stack gap="xs" style={{ flex: 1 }}>
                <Text variant="label">{section.label}</Text>
                <Text color="secondary">{section.description}</Text>
              </Stack>

              <Text variant="label" align="right" style={{ flex: 1 }}>
                {section.value}
              </Text>
            </Inline>
          ))}
        </Stack>
      </Surface>

      <Surface variant="secondary" padding="lg" radius="xl" border="default" gap="md">
        <Text variant="title">Shortcuts</Text>

        <Stack gap="md">
          {model.actions.map((action) => (
            <Surface
              key={action.key}
              variant="elevated"
              padding="md"
              radius="lg"
              border="default"
              gap="sm"
            >
              <Inline align="center" justify="space-between" gap="md">
                <Stack gap="xs" style={{ flex: 1 }}>
                  <Text variant="label">{action.label}</Text>
                  <Text color="secondary">{action.description}</Text>
                </Stack>

                <Button
                  variant={buttonVariantForAction(action)}
                  onPress={actionForKey(action.key, onAction)}
                  disabled={action.key === "signOut" && model.signingOut}
                >
                  {action.label}
                </Button>
              </Inline>
            </Surface>
          ))}
        </Stack>
      </Surface>
    </Stack>
  );
}
