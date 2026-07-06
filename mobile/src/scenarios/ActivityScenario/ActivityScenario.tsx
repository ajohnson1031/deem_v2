import { ActivityIndicator, Pressable } from "react-native";

import { EmptyState, Inline, Stack, Surface, Text } from "@/src/design";
import type { ActivityItem } from "@/src/lib/contracts";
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
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected: filter.selected }}
      onPress={() => onSelectFilter(filter.key)}
      style={({ pressed }) => ({
        opacity: pressed ? 0.72 : 1,
      })}
    >
      <Surface
        variant={filter.selected ? "elevated" : "secondary"}
        padding="sm"
        radius="xl"
        border="default"
      >
        <Text variant="bodySmall">{filter.label}</Text>
      </Surface>
    </Pressable>
  );
}

function getActivityTitle(item: ActivityItem) {
  return item.title ?? item.type ?? "Gift Card";
}

function getActivitySubtitle(item: ActivityItem) {
  return item.displaySubtitle ?? item.subtitle ?? item.displayStatus ?? item.status ?? "Updated";
}

function getActivityTimestamp(item: ActivityItem) {
  return item.updatedAt ?? item.createdAt ?? "";
}

function getActivityAmount(item: ActivityItem) {
  if (typeof item.xrpAmount === "number") {
    const sign = item.status === "FAILED" ? "" : "+";

    return `${sign}${item.xrpAmount.toLocaleString(undefined, {
      maximumFractionDigits: 6,
    })} XRP`;
  }

  return item.failureReason ? "0 XRP" : "";
}

function getAmountTone(item: ActivityItem) {
  const status = `${item.displayStatus ?? item.status ?? ""}`.toLowerCase();

  if (item.failureReason || status.includes("fail") || status.includes("error")) return "error";
  if (status.includes("pending") || status.includes("process")) return "warning";

  return "success";
}

function ActivityRow({ item, onPress }: { item: ActivityItem; onPress: () => void }) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => ({
        opacity: pressed ? 0.72 : 1,
      })}
    >
      <Inline align="center" justify="space-between" gap="md">
        <Inline align="center" gap="md" style={{ flex: 1, minWidth: 0 }}>
          <Surface variant="elevated" padding="sm" radius="lg" border="default">
            <Text variant="label">▣</Text>
          </Surface>

          <Stack gap="xs" style={{ flex: 1, minWidth: 0 }}>
            <Text variant="label">{getActivityTitle(item)}</Text>
            <Text variant="bodySmall" color="secondary">
              {getActivitySubtitle(item)}
            </Text>
            <Text variant="bodySmall" color="secondary">
              {getActivityTimestamp(item)}
            </Text>
          </Stack>
        </Inline>

        <Text variant="label" color={getAmountTone(item)} align="right">
          {getActivityAmount(item)}
        </Text>
      </Inline>
    </Pressable>
  );
}

export function ActivityScenario({
  model,
  onRefresh,
  onAddCard,
  onSelectFilter,
  onOpenActivity,
}: ActivityScenarioProps) {
  return (
    <Stack gap="lg" style={{ flex: 1 }}>
      <Text variant="headingMedium">{model.title}</Text>

      <Inline gap="sm" wrap>
        {model.filters.map((filter) => (
          <FilterChip key={filter.key} filter={filter} onSelectFilter={onSelectFilter} />
        ))}
      </Inline>

      {model.state.error ? (
        <Surface variant="secondary" padding="lg" radius="xl" border="default" gap="sm">
          <Text variant="title">Unable to load activity</Text>
          <Text color="secondary">{model.state.error}</Text>
          <Pressable accessibilityRole="button" onPress={onRefresh}>
            <Text variant="label">Retry</Text>
          </Pressable>
        </Surface>
      ) : null}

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
          action={
            <Pressable accessibilityRole="button" onPress={onAddCard}>
              <Text variant="label">Add Card</Text>
            </Pressable>
          }
        />
      ) : (
        <Stack gap="lg" style={{ flex: 1 }}>
          {model.activityGroups.map((group) => (
            <Stack key={group.label} gap="md">
              <Text variant="label">{group.label}</Text>

              <Surface variant="secondary" padding="lg" radius="xl" border="default" gap="lg">
                {group.items.map((item) => (
                  <ActivityRow
                    key={String(item.conversionId ?? item.id)}
                    item={item}
                    onPress={() => onOpenActivity(item)}
                  />
                ))}
              </Surface>
            </Stack>
          ))}
        </Stack>
      )}
    </Stack>
  );
}
