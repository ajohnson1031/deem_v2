import { ActivityIndicator } from "react-native";

import { Button, EmptyState, Inline, Stack, Surface, Text } from "@/src/design";
import type { ActivityFilter } from "@/src/screens/activity";

import type { ActivityScenarioProps } from "./ActivityScenario.types";

function FilterChip({
  filter,
  onSelectFilter,
}: {
  filter: ActivityFilter;
  onSelectFilter: (filter: ActivityFilter["key"]) => void;
}) {
  return (
    <Button
      variant={filter.selected ? "primary" : "secondary"}
      onPress={() => onSelectFilter(filter.key)}
    >
      {filter.label} ({filter.count})
    </Button>
  );
}

export function ActivityScenario({
  model,
  activityList,
  onRefresh,
  onAddCard,
  onSelectFilter,
}: ActivityScenarioProps) {
  return (
    <Stack gap="lg" style={{ flex: 1 }}>
      <Stack gap="xs">
        <Text variant="headingMedium">{model.title}</Text>
        <Text color="secondary">{model.subtitle}</Text>
      </Stack>

      <Surface variant="elevated" padding="xl" radius="xl" border="default" gap="md">
        <Text color="secondary">{model.hero.title}</Text>
        <Text variant="headingMedium">{model.hero.value}</Text>
        <Text variant="bodySmall" color="secondary">
          {model.hero.subtitle}
        </Text>
      </Surface>

      <Inline gap="sm" wrap>
        {model.summaries.map((summary) => (
          <Surface
            key={summary.label}
            variant="secondary"
            padding="md"
            radius="lg"
            border="default"
            style={{ flexGrow: 1, flexBasis: "44%" }}
          >
            <Stack gap="xs">
              <Text variant="label">{summary.label}</Text>
              <Text variant="title">{summary.value}</Text>
              <Text variant="bodySmall" color="secondary">
                {summary.description}
              </Text>
            </Stack>
          </Surface>
        ))}
      </Inline>

      {model.state.error ? (
        <Surface variant="secondary" padding="lg" radius="xl" border="default" gap="sm">
          <Text variant="title">Unable to load activity</Text>
          <Text color="secondary">{model.state.error}</Text>
          <Button onPress={onRefresh}>Retry</Button>
        </Surface>
      ) : null}

      <Surface variant="secondary" padding="lg" radius="xl" border="default" gap="md">
        <Inline align="center" justify="space-between" gap="md">
          <Stack gap="xs" style={{ flex: 1 }}>
            <Text variant="title">History</Text>
            <Text variant="bodySmall" color="secondary">
              {model.state.visibleCount} visible of {model.state.totalCount}
            </Text>
          </Stack>

          <Button variant="secondary" onPress={onRefresh}>
            Refresh
          </Button>
        </Inline>

        <Inline gap="sm" wrap>
          {model.filters.map((filter) => (
            <FilterChip key={filter.key} filter={filter} onSelectFilter={onSelectFilter} />
          ))}
        </Inline>
      </Surface>

      {model.state.loading ? (
        <Surface variant="secondary" padding="xl" radius="xl" border="default" gap="md">
          <ActivityIndicator />
          <Text color="secondary" align="center">
            Loading activity…
          </Text>
        </Surface>
      ) : model.state.visibleCount === 0 ? (
        <EmptyState
          title={model.empty.title}
          description={model.empty.description}
          action={<Button onPress={onAddCard}>Add Card</Button>}
        />
      ) : (
        <Stack gap="md" style={{ flex: 1 }}>
          {activityList}
        </Stack>
      )}
    </Stack>
  );
}
