import { useLocalSearchParams, useRouter } from "expo-router";
import { useCallback, useEffect, useState } from "react";
import { ActivityIndicator, Pressable, ScrollView, View } from "react-native";

import {
  getAdminConversionEvents,
  type AdminConversionEventsResponse,
  type AdminEventCategory,
  type AdminConversionEventDto,
} from "@/src/api";
import { Badge, Button, Inline, Stack, Surface, Text, useTheme } from "@/src/design";
import emptyStateCopy from "@/src/features/admin/adminEmptyStateCopy";
import {
  ADMIN_EVENT_FILTERS,
  adminEventCategoryLabel,
  adminEventSubtitle,
  adminEventSummaryCount,
  adminEventTitle,
} from "@/src/features/admin/adminEventLogFormat";
import { safeJson } from "@/src/features/conversions";
import { ScrollableScreen } from "@/src/layout";
import { useAuth } from "@/src/state/auth";

function toneForCategory(category?: string | null) {
  if (category === "error" || category === "job") return "error";
  if (category === "provider" || category === "ledger") return "warning";
  if (category === "status" || category === "step") return "success";

  return "info";
}

function EventFilterChip({
  item,
  selected,
  onPress,
}: {
  item: AdminEventCategory | "all";
  selected: boolean;
  onPress: () => void;
}) {
  const theme = useTheme();

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => ({
        borderRadius: 999,
        opacity: pressed ? theme.opacity.pressed : 1,
      })}
    >
      <Surface
        variant={selected ? "elevated" : "secondary"}
        padding="sm"
        radius="pill"
        border={selected ? "strong" : "default"}
      >
        <Text variant="label" color={selected ? "primary" : "secondary"}>
          {adminEventCategoryLabel(item)}
        </Text>
      </Surface>
    </Pressable>
  );
}

function EventCard({ event }: { event: AdminConversionEventDto }) {
  return (
    <Surface variant="elevated" padding="md" radius="xl" border="default" gap="sm">
      <Inline align="center" justify="space-between" gap="md">
        <Stack gap="xs" style={{ flex: 1, minWidth: 0 }}>
          <Text variant="title">{adminEventTitle(event)}</Text>
          <Text variant="bodySmall" color="secondary">
            {adminEventSubtitle(event)}
          </Text>
        </Stack>

        <Badge tone={toneForCategory(event.category)}>{event.category ?? "misc"}</Badge>
      </Inline>

      <Stack gap="xs">
        <Text variant="bodySmall" color="secondary">
          {event.createdAt ?? "No timestamp"}
        </Text>

        {event.provider ? (
          <Text variant="bodySmall" color="secondary">
            Provider: {event.provider}
            {event.op ? ` · ${event.op}` : ""}
            {event.result ? ` · ${event.result}` : ""}
          </Text>
        ) : null}

        {event.reason ? (
          <Text variant="bodySmall" color="secondary">
            Reason: {event.reason}
          </Text>
        ) : null}

        {event.providerRef ? (
          <Text variant="bodySmall" color="secondary">
            Provider ref: {event.providerRef}
          </Text>
        ) : null}

        <Text variant="bodySmall" color="secondary">
          {safeJson(event.payload)}
        </Text>
      </Stack>
    </Surface>
  );
}

export default function AdminConversionEventsScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ id?: string }>();
  const conversionId = params.id ?? "";
  const { token } = useAuth();

  const [category, setCategory] = useState<AdminEventCategory | "all">("all");
  const [data, setData] = useState<AdminConversionEventsResponse | null>(null);
  const [loading, setLoading] = useState(Boolean(conversionId));
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    if (!token || !conversionId) return;

    setLoading(true);
    setError(null);

    try {
      const res = await getAdminConversionEvents({ token, conversionId, category });
      setData(res);
    } catch (e: any) {
      setError(e?.message ?? "Failed to load reconciliation events.");
    } finally {
      setLoading(false);
    }
  }, [category, conversionId, token]);

  useEffect(() => {
    load();
  }, [load]);

  return (
    <View style={{ flex: 1 }}>
      <ScrollableScreen>
        <Stack gap="lg">
          <Surface variant="elevated" padding="xl" radius="xl" border="default" gap="md">
            <Inline align="center" justify="space-between" gap="md">
              <Badge tone="warning">Developer only</Badge>
              <Badge tone="info">Diagnostics</Badge>
            </Inline>

            <Stack gap="xs">
              <Text variant="headingMedium">Reconciliation event log</Text>
              <Text color="secondary">{conversionId || "Missing conversion ID"}</Text>
            </Stack>

            <Text variant="bodySmall" color="secondary">
              Inspect status, provider, ledger, job, and error events for a conversion without
              exposing this route in primary navigation.
            </Text>
          </Surface>

          {!conversionId ? (
            <Surface variant="secondary" padding="lg" radius="xl" border="default" gap="md">
              <Badge tone="warning">Missing ID</Badge>
              <Text variant="title">Missing conversion ID</Text>
              <Text color="secondary">
                Open this screen with a conversion ID to inspect reconciliation events.
              </Text>
              <Button onPress={() => router.replace("/(app)")}>Go home</Button>
            </Surface>
          ) : null}

          <Surface variant="secondary" padding="lg" radius="xl" border="default" gap="md">
            <Stack gap="xs">
              <Text variant="title">Event category</Text>
              <Text color="secondary">
                Filter raw events by the diagnostic lane you want to inspect.
              </Text>
            </Stack>

            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              <Inline gap="sm">
                {ADMIN_EVENT_FILTERS.map((item) => (
                  <EventFilterChip
                    key={item}
                    item={item}
                    selected={item === category}
                    onPress={() => setCategory(item)}
                  />
                ))}
              </Inline>
            </ScrollView>
          </Surface>

          {loading ? (
            <Surface variant="secondary" padding="lg" radius="xl" border="default">
              <Inline align="center" justify="center" gap="sm">
                <ActivityIndicator />
                <Text variant="label">Loading events…</Text>
              </Inline>
            </Surface>
          ) : null}

          {!!error ? (
            <Surface variant="secondary" padding="lg" radius="xl" border="default" gap="md">
              <Badge tone="error">Error</Badge>
              <Text variant="title">Unable to load events</Text>
              <Text color="secondary">{error}</Text>
              <Button onPress={load}>Try again</Button>
            </Surface>
          ) : null}

          {data ? (
            <>
              <Surface variant="secondary" padding="lg" radius="xl" border="default" gap="md">
                <Inline align="center" justify="space-between" gap="md">
                  <Stack gap="xs" style={{ flex: 1 }}>
                    <Text variant="title">Summary</Text>
                    <Text color="secondary">
                      Showing {adminEventCategoryLabel(data.category)} ·{" "}
                      {adminEventSummaryCount(data.summary)}
                    </Text>
                  </Stack>

                  <Badge tone={data.conversion.failureReason ? "error" : "info"}>
                    {data.conversion.status}
                  </Badge>
                </Inline>

                {data.conversion.failureReason ? (
                  <Surface variant="elevated" padding="md" radius="lg" border="default" gap="xs">
                    <Text variant="label">Failure reason</Text>
                    <Text variant="bodySmall" color="secondary">
                      {data.conversion.failureReason}
                    </Text>
                  </Surface>
                ) : null}
              </Surface>

              <Surface variant="secondary" padding="lg" radius="xl" border="default" gap="md">
                <Inline align="center" justify="space-between" gap="md">
                  <Stack gap="xs" style={{ flex: 1 }}>
                    <Text variant="title">Events</Text>
                    <Text color="secondary">
                      {data.items.length} event{data.items.length === 1 ? "" : "s"} returned
                    </Text>
                  </Stack>

                  <Badge tone={data.items.length ? "info" : "warning"}>
                    {data.items.length ? "Raw" : "Empty"}
                  </Badge>
                </Inline>

                {data.items.length ? (
                  <Stack gap="md">
                    {data.items.map((event) => (
                      <EventCard key={event.id} event={event} />
                    ))}
                  </Stack>
                ) : (
                  <Surface variant="elevated" padding="lg" radius="xl" border="default" gap="sm">
                    <Text variant="title">{emptyStateCopy.events.noEventsTitle}</Text>
                    <Text color="secondary">{emptyStateCopy.events.noEventsDescription}</Text>
                  </Surface>
                )}
              </Surface>

              <Button
                variant="secondary"
                onPress={() =>
                  router.replace({
                    pathname: "/(app)/admin/conversions/[id]",
                    params: { id: conversionId },
                  })
                }
              >
                Back to admin detail
              </Button>
            </>
          ) : null}
        </Stack>
      </ScrollableScreen>
    </View>
  );
}
