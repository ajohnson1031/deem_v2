import { Button, Inline, Stack, Surface, Text } from "@/src/design";

import type { CardsScenarioProps } from "./CardsScenario.types";

export function CardsScenario({ model, onAddCard, onOpenActivity }: CardsScenarioProps) {
  return (
    <Stack gap="lg" style={{ flex: 1 }}>
      <Stack gap="xs">
        <Text variant="headingMedium">{model.title}</Text>
        <Text color="secondary">{model.subtitle}</Text>
      </Stack>

      <Surface variant="elevated" padding="xl" radius="xl" border="default" gap="lg">
        <Stack gap="sm">
          <Text variant="headingSmall">{model.hero.title}</Text>
          <Text color="secondary">{model.hero.description}</Text>
        </Stack>

        <Inline gap="md" wrap>
          <Button onPress={onAddCard} style={{ flexGrow: 1 }}>
            {model.hero.primaryActionLabel}
          </Button>

          <Button variant="secondary" onPress={onOpenActivity} style={{ flexGrow: 1 }}>
            {model.hero.secondaryActionLabel}
          </Button>
        </Inline>
      </Surface>

      <Surface variant="secondary" padding="lg" radius="xl" border="default" gap="sm">
        <Inline align="flex-start" justify="space-between" gap="md">
          <Stack gap="xs" style={{ flex: 1 }}>
            <Text variant="title">{model.status.label}</Text>
            <Text color="secondary">{model.status.description}</Text>
          </Stack>

          <Text weight="700" align="right">
            {model.status.value}
          </Text>
        </Inline>
      </Surface>

      <Surface variant="secondary" padding="lg" radius="xl" border="default" gap="md">
        <Text variant="title">Current flow</Text>

        <Stack gap="md">
          {model.features.map((feature, index) => (
            <Inline key={feature.title} align="flex-start" gap="md">
              <Surface variant="elevated" padding="sm" radius="lg" border="default">
                <Text variant="label">{index + 1}</Text>
              </Surface>

              <Stack gap="xs" style={{ flex: 1 }}>
                <Text variant="label">{feature.title}</Text>
                <Text color="secondary">{feature.description}</Text>
              </Stack>
            </Inline>
          ))}
        </Stack>
      </Surface>
    </Stack>
  );
}
