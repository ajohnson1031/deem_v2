import { ActivityIndicator, Pressable } from "react-native";

import { EmptyState, Inline, Stack, Surface, Text } from "@/src/design";
import { visualTokens } from "@/src/design/tokens/visual";
import { useScreenStickyHeader } from "@/src/layout";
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
        style={{
          minHeight: 40,
          borderRadius: visualTokens.cards.compactRadius,
          ...(filter.selected ? visualTokens.cards.subtleShadow : null),
        }}
      >
        <Inline align="center" gap="xs">
          <Text variant="bodySmall">{filter.label}</Text>
          <Text variant="caption" color="secondary">
            {filter.count}
          </Text>
        </Inline>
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
    const prefix = item.xrpAmount > 0 ? "+" : "";

    return `${prefix}${item.xrpAmount.toLocaleString(undefined, {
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

function getActivityGlyph(item: ActivityItem) {
  const tone = getAmountTone(item);

  if (tone === "error") return "!";
  if (tone === "warning") return "↻";

  return "✓";
}

function getActivityGlyphColor(item: ActivityItem) {
  const tone = getAmountTone(item);

  if (tone === "error") return visualTokens.finance.error;
  if (tone === "warning") return visualTokens.finance.warning;

  return visualTokens.finance.xrpPositive;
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
      <Surface
        variant="elevated"
        padding="md"
        radius="lg"
        border="default"
        style={{ borderRadius: 18 }}
      >
        <Inline align="center" justify="space-between" gap="md">
          <Inline align="center" gap="md" style={{ flex: 1, minWidth: 0 }}>
            <Surface variant="secondary" padding="sm" radius="round" border="subtle">
              <Text variant="label" style={{ color: getActivityGlyphColor(item) }}>
                {getActivityGlyph(item)}
              </Text>
            </Surface>

            <Stack gap="xs" style={{ flex: 1, minWidth: 0 }}>
              <Text variant="label">{getActivityTitle(item)}</Text>
              <Text variant="bodySmall" color="secondary">
                {getActivitySubtitle(item)}
              </Text>
              <Text variant="caption" color="secondary">
                {getActivityTimestamp(item)}
              </Text>
            </Stack>
          </Inline>

          <Stack gap="xs" style={{ alignItems: "flex-end", minWidth: 92 }}>
            <Text variant="label" color={getAmountTone(item)} align="right">
              {getActivityAmount(item)}
            </Text>
            <Text variant="caption" color="secondary" align="right">
              {item.displayStatus ?? item.status ?? ""}
            </Text>
          </Stack>
        </Inline>
      </Surface>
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
  useScreenStickyHeader(
    <Stack gap="md">
      <Text variant="headingMedium">{model.title}</Text>
      <Inline gap="sm" wrap>
        {model.filters.map((filter) => (
          <FilterChip key={filter.key} filter={filter} onSelectFilter={onSelectFilter} />
        ))}
      </Inline>
    </Stack>,
    [model.filters, model.title, onSelectFilter],
  );

  return (
    <Stack
      gap="lg"
      style={{
        flex: 1,
        backgroundColor: visualTokens.screen.background,
        paddingTop: 0,
      }}
    >
      {model.state.error ? (
        <Surface
          variant="secondary"
          padding="lg"
          radius="xl"
          border="default"
          gap="sm"
          style={{ borderRadius: visualTokens.cards.surfaceRadius }}
        >
          <Text variant="title">Unable to load activity</Text>
          <Text color="secondary">{model.state.error}</Text>
          <Pressable accessibilityRole="button" onPress={onRefresh}>
            <Text variant="label">Retry</Text>
          </Pressable>
        </Surface>
      ) : null}

      {model.state.loading ? (
        <Surface
          variant="secondary"
          padding="xl"
          radius="xl"
          border="default"
          gap="md"
          style={{ borderRadius: visualTokens.cards.surfaceRadius }}
        >
          <ActivityIndicator />
          <Text color="secondary" align="center">
            Loading activity…
          </Text>
        </Surface>
      ) : model.state.visibleCount === 0 ? (
        <Surface
          variant="secondary"
          padding="lg"
          radius="xl"
          border="default"
          style={{ borderRadius: visualTokens.cards.surfaceRadius }}
        >
          <EmptyState
            title={model.empty.title}
            description={model.empty.description}
            action={
              <Pressable accessibilityRole="button" onPress={onAddCard}>
                <Text variant="label">Add Card</Text>
              </Pressable>
            }
          />
        </Surface>
      ) : (
        <Stack gap="lg" style={{ flex: 1 }}>
          {model.activityGroups.map((group) => (
            <Stack key={group.label} gap="sm">
              <Text
                variant="label"
                color="secondary"
                style={{ letterSpacing: visualTokens.typography.sectionLabelLetterSpacing }}
              >
                {group.label}
              </Text>

              <Surface
                variant="secondary"
                padding="md"
                radius="xl"
                border="default"
                gap="md"
                style={{ borderRadius: visualTokens.cards.surfaceRadius }}
              >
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
