import { Clock, Landmark } from "lucide-react-native";
import { Pressable, View } from "react-native";

import { Button, Inline, Stack, Surface, Text } from "@/src/design";
import { visualTokens } from "@/src/design/tokens/visual";
import { MaskedNumberRow, ProviderMark } from "@/src/features/conversions";
import type { ActivityItem } from "@/src/lib/contracts";
import type { ActivityFilter } from "@/src/screens/activity";

import type { ActivityScenarioProps } from "./ActivityScenario.types";

const ink = "#0F172A";
const muted = "#94A3B8";
const secondary = "#64748B";
const divider = "#E2E8F0";
const surfaceTint = "#F8FAFC";
const border = "#E3E6EB";
const green = "#16A34A";
const red = "#EF4444";

function FilterTab({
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
        flex: 1,
        minHeight: 38,
        borderRadius: 10,
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: filter.selected ? ink : surfaceTint,
        borderWidth: 1,
        borderColor: filter.selected ? ink : border,
        opacity: pressed ? 0.8 : 1,
      })}
    >
      <Text
        variant="label"
        style={{
          fontSize: 12,
          fontWeight: "800",
          color: filter.selected ? "#FFFFFF" : secondary,
        }}
      >
        {filter.label}
      </Text>
    </Pressable>
  );
}

function FilterRow({
  filters,
  onSelectFilter,
}: {
  filters: ActivityFilter[];
  onSelectFilter: (filter: ActivityFilter["key"]) => void;
}) {
  return (
    <Inline gap="sm">
      {filters.map((filter) => (
        <FilterTab key={filter.key} filter={filter} onSelectFilter={onSelectFilter} />
      ))}
    </Inline>
  );
}

function getActivityAmount(item: ActivityItem) {
  if (typeof item.xrpAmount === "number") {
    // Withdrawals always read as outgoing, regardless of the (positive)
    // stored amount — conversions keep their existing sign-of-value prefix.
    const prefix = item.kind === "withdrawal" ? "-" : item.xrpAmount > 0 ? "+" : "";

    return `${prefix}${item.xrpAmount.toLocaleString(undefined, {
      maximumFractionDigits: 6,
    })} XRP`;
  }

  return item.failureReason ? "0 XRP" : "";
}

function getAmountColor(item: ActivityItem) {
  const status = `${item.displayStatus ?? ""}`.toLowerCase();

  if (status === "failed") return muted;
  if (item.kind === "withdrawal") return red;
  if (status === "completed") return green;

  return ink;
}

function BankMark({ size }: { size: number }) {
  return (
    <View
      style={{
        width: size,
        height: size,
        borderRadius: 10,
        backgroundColor: ink,
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0,
      }}
    >
      <Landmark size={Math.round(size * 0.45)} strokeWidth={2} color="#FFFFFF" />
    </View>
  );
}

function ActivityRow({
  item,
  isLast,
  onPress,
}: {
  item: ActivityItem;
  isLast: boolean;
  onPress: () => void;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => ({
        opacity: pressed ? 0.72 : 1,
      })}
    >
      <Inline
        align="center"
        gap="md"
        style={{
          paddingVertical: 10,
          borderBottomWidth: isLast ? 0 : 1,
          borderBottomColor: divider,
        }}
      >
        {item.kind === "withdrawal" ? (
          <BankMark size={40} />
        ) : (
          <ProviderMark brand={item.giftCard?.brand} size={40} />
        )}

        <Stack gap="xxs" style={{ flex: 1, minWidth: 0 }}>
          <Text
            variant="label"
            numberOfLines={1}
            style={{ color: ink, fontSize: 13.5, fontWeight: "700" }}
          >
            {item.title}
          </Text>
          <MaskedNumberRow
            last4={item.kind === "withdrawal" ? item.bankAccount?.last4 : item.giftCard?.last4}
          />
        </Stack>

        <Stack gap="xxs" style={{ alignItems: "flex-end", flexShrink: 0 }}>
          <Text
            variant="label"
            align="right"
            style={{ color: getAmountColor(item), fontSize: 13.5, fontWeight: "800" }}
          >
            {getActivityAmount(item)}
          </Text>
          <Text variant="caption" align="right" style={{ color: muted, fontSize: 10.5 }}>
            {item.updatedAt ?? item.createdAt ?? ""}
          </Text>
        </Stack>
      </Inline>
    </Pressable>
  );
}

function SkeletonRow({ titleWidth }: { titleWidth: number }) {
  return (
    <Inline align="center" gap="md" style={{ paddingVertical: 10 }}>
      <View
        style={{
          width: 40,
          height: 40,
          borderRadius: 10,
          backgroundColor: "rgba(100,116,139,0.12)",
        }}
      />
      <Stack gap="xs" style={{ flex: 1 }}>
        <View
          style={{
            width: titleWidth,
            height: 9,
            borderRadius: 999,
            backgroundColor: "rgba(100,116,139,0.14)",
          }}
        />
        <View
          style={{
            width: 70,
            height: 9,
            borderRadius: 999,
            backgroundColor: "rgba(100,116,139,0.14)",
          }}
        />
      </Stack>
    </Inline>
  );
}

function LoadingList() {
  return (
    <Stack gap="none">
      <SkeletonRow titleWidth={110} />
      <SkeletonRow titleWidth={130} />
      <SkeletonRow titleWidth={90} />
    </Stack>
  );
}

function EmptyList({ title, description }: { title: string; description: string }) {
  return (
    <Stack align="center" style={{ paddingVertical: 60, paddingHorizontal: 20 }}>
      <View
        style={{
          width: 56,
          height: 56,
          borderRadius: 16,
          backgroundColor: surfaceTint,
          borderWidth: 2,
          borderStyle: "dashed",
          borderColor: border,
          alignItems: "center",
          justifyContent: "center",
          marginBottom: 14,
        }}
      >
        <Clock size={26} strokeWidth={2} color={muted} />
      </View>
      <Text
        variant="label"
        align="center"
        style={{ color: ink, fontSize: 14.5, fontWeight: "800" }}
      >
        {title}
      </Text>
      <Text
        variant="bodySmall"
        align="center"
        style={{ color: secondary, fontSize: 12, marginTop: 6, lineHeight: 17, maxWidth: 230 }}
      >
        {description}
      </Text>
    </Stack>
  );
}

export function ActivityScenario({
  model,
  onRefresh,
  onSelectFilter,
  onOpenActivity,
}: ActivityScenarioProps) {
  const { totalCount, visibleCount, loading, error } = model.state;
  const showFilters = !error && (loading || totalCount > 0);

  return (
    <Stack
      gap="lg"
      style={{
        flex: 1,
        backgroundColor: visualTokens.screen.background,
        paddingTop: 0,
      }}
    >
      {error ? (
        <Surface
          variant="secondary"
          padding="lg"
          radius="xl"
          border="default"
          gap="sm"
          style={{ borderRadius: visualTokens.cards.surfaceRadius }}
        >
          <Text variant="title">Unable to load activity</Text>
          <Text color="secondary">{error}</Text>
          <Button onPress={onRefresh}>Retry</Button>
        </Surface>
      ) : (
        <Stack gap="md">
          {showFilters ? (
            <FilterRow filters={model.filters} onSelectFilter={onSelectFilter} />
          ) : null}

          {loading ? (
            <LoadingList />
          ) : visibleCount === 0 ? (
            <EmptyList title={model.empty.title} description={model.empty.description} />
          ) : (
            <Stack gap="lg">
              {model.activityGroups.map((group) => (
                <Stack key={group.label} gap="sm">
                  <Text
                    variant="label"
                    style={{
                      color: muted,
                      fontSize: 12,
                      fontWeight: "800",
                      textTransform: "uppercase",
                      letterSpacing: visualTokens.typography.sectionLabelLetterSpacing,
                    }}
                  >
                    {group.label}
                  </Text>

                  <Stack gap="none">
                    {group.items.map((item, index) => (
                      <ActivityRow
                        key={String(item.conversionId ?? item.id)}
                        item={item}
                        isLast={index === group.items.length - 1}
                        onPress={() => onOpenActivity(item)}
                      />
                    ))}
                  </Stack>
                </Stack>
              ))}
            </Stack>
          )}
        </Stack>
      )}
    </Stack>
  );
}
