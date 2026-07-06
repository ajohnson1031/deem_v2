import { useLocalSearchParams, useRouter } from "expo-router";
import { useCallback, useEffect, useState } from "react";
import { ActivityIndicator, View } from "react-native";

import { getAdminConversionDetail, type AdminConversionDetailDto } from "@/src/api";
import { Badge, Button, Inline, Stack, Surface, Text } from "@/src/design";
import {
  adminAmountRows,
  adminIdentityRows,
  adminStatusLabel,
  adminSubtitle,
  eventSummary,
} from "@/src/features/admin/adminConversionFormat";
import emptyStateCopy from "@/src/features/admin/adminEmptyStateCopy";
import { safeJson } from "@/src/features/conversions";
import { ScrollableScreen } from "@/src/layout";
import { useAuth } from "@/src/state/auth";

function Row({ label, value }: { label: string; value: string }) {
  return (
    <Inline align="flex-start" justify="space-between" gap="md">
      <Text variant="bodySmall" color="secondary" style={{ flex: 1 }}>
        {label}
      </Text>

      <Text variant="label" align="right" style={{ flex: 1 }}>
        {value}
      </Text>
    </Inline>
  );
}

function EventCard({ event }: { event: AdminConversionDetailDto["events"][number] }) {
  return (
    <Surface variant="elevated" padding="md" radius="lg" border="default" gap="sm">
      <Inline align="center" justify="space-between" gap="md">
        <Text variant="label" style={{ flex: 1 }}>
          {eventSummary(event)}
        </Text>

        {event.category ? (
          <Badge tone={event.category === "error" ? "error" : "info"}>{event.category}</Badge>
        ) : null}
      </Inline>

      <Text variant="bodySmall" color="secondary">
        {event.createdAt ?? "No timestamp"}
      </Text>

      <Text variant="bodySmall" color="secondary">
        {safeJson(event.payload)}
      </Text>
    </Surface>
  );
}

export default function AdminConversionDetailScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ id?: string }>();
  const conversionId = params.id ?? "";
  const { token } = useAuth();

  const [conversion, setConversion] = useState<AdminConversionDetailDto | null>(null);
  const [loading, setLoading] = useState(Boolean(conversionId));
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    if (!token || !conversionId) return;

    setLoading(true);
    setError(null);

    try {
      const res = await getAdminConversionDetail({ token, conversionId });
      setConversion(res.conversion);
    } catch (e: any) {
      setError(e?.message ?? "Failed to load admin conversion detail.");
    } finally {
      setLoading(false);
    }
  }, [conversionId, token]);

  useEffect(() => {
    load();
  }, [load]);

  const eventPreview = conversion?.events.slice(0, 4) ?? [];

  return (
    <View style={{ flex: 1 }}>
      <ScrollableScreen>
        <Stack gap="lg">
          <Surface variant="elevated" padding="xl" radius="xl" border="default" gap="md">
            <Inline align="center" justify="space-between" gap="md">
              <Badge tone="warning">Developer only</Badge>
              <Badge tone="info">Detail</Badge>
            </Inline>

            <Stack gap="xs">
              <Text variant="headingMedium">Admin conversion detail</Text>
              <Text color="secondary">{conversionId || "Missing conversion ID"}</Text>
            </Stack>

            <Text variant="bodySmall" color="secondary">
              Inspect internal conversion state, linked records, amount contracts, and event
              diagnostics without exposing this route in primary navigation.
            </Text>
          </Surface>

          {!conversionId ? (
            <Surface variant="secondary" padding="lg" radius="xl" border="default" gap="md">
              <Badge tone="warning">Missing ID</Badge>
              <Text variant="title">Missing conversion ID</Text>
              <Text color="secondary">
                Open this screen with a conversion ID to inspect admin details.
              </Text>
              <Button onPress={() => router.replace("/(app)")}>Go home</Button>
            </Surface>
          ) : null}

          {loading ? (
            <Surface variant="secondary" padding="lg" radius="xl" border="default">
              <Inline align="center" justify="center" gap="sm">
                <ActivityIndicator />
                <Text variant="label">Loading admin detail…</Text>
              </Inline>
            </Surface>
          ) : null}

          {!!error ? (
            <Surface variant="secondary" padding="lg" radius="xl" border="default" gap="md">
              <Badge tone="error">Error</Badge>
              <Text variant="title">Unable to load conversion</Text>
              <Text color="secondary">{error}</Text>
              <Button onPress={load}>Try again</Button>
            </Surface>
          ) : null}

          {conversion ? (
            <>
              <Surface variant="secondary" padding="lg" radius="xl" border="default" gap="md">
                <Inline align="center" justify="space-between" gap="md">
                  <Stack gap="xs" style={{ flex: 1 }}>
                    <Text variant="title">{adminStatusLabel(conversion)}</Text>
                    <Text color="secondary">{adminSubtitle(conversion)}</Text>
                  </Stack>

                  <Badge tone={conversion.failureReason ? "error" : "info"}>
                    {conversion.status}
                  </Badge>
                </Inline>

                <Stack gap="md">
                  <Row label="Internal status" value={conversion.status} />
                  <Row label="Stage" value={conversion.ui?.currentStage ?? "—"} />
                  <Row label="Next action" value={conversion.ui?.nextAction ?? "—"} />
                  <Row label="Failure reason" value={conversion.failureReason ?? "—"} />
                </Stack>

                <Button
                  onPress={() =>
                    router.push({
                      pathname: "/(app)/admin/conversions/[id]/events",
                      params: { id: conversion.id },
                    })
                  }
                >
                  Open reconciliation event log
                </Button>
              </Surface>

              <Surface variant="secondary" padding="lg" radius="xl" border="default" gap="md">
                <Text variant="title">Amounts</Text>
                <Stack gap="md">
                  {adminAmountRows(conversion).map(([label, value]) => (
                    <Row key={label} label={label} value={value} />
                  ))}
                </Stack>
              </Surface>

              <Surface variant="secondary" padding="lg" radius="xl" border="default" gap="md">
                <Text variant="title">Linked records</Text>
                <Stack gap="md">
                  {adminIdentityRows(conversion).map(([label, value]) => (
                    <Row key={label} label={label} value={value} />
                  ))}
                </Stack>
              </Surface>

              <Surface variant="secondary" padding="lg" radius="xl" border="default" gap="md">
                <Text variant="title">Quote metadata</Text>
                <Stack gap="md">
                  <Row label="Quote ID" value={conversion.quote?.id ?? conversion.quoteId ?? "—"} />
                  <Row
                    label="Quote balance"
                    value={
                      typeof conversion.quote?.balanceUsd === "number"
                        ? `$${conversion.quote.balanceUsd.toFixed(2)}`
                        : "—"
                    }
                  />
                  <Row
                    label="XRP estimate"
                    value={
                      conversion.quote?.xrpEstimate == null
                        ? "—"
                        : `${conversion.quote.xrpEstimate} XRP`
                    }
                  />
                  <Row label="Expires" value={conversion.quote?.expiresAt ?? "—"} />
                </Stack>
              </Surface>

              <Surface variant="secondary" padding="lg" radius="xl" border="default" gap="md">
                <Inline align="center" justify="space-between" gap="md">
                  <Stack gap="xs" style={{ flex: 1 }}>
                    <Text variant="title">Event diagnostics</Text>
                    <Text color="secondary">
                      {conversion.events.length} event{conversion.events.length === 1 ? "" : "s"}
                    </Text>
                  </Stack>

                  <Badge tone={conversion.events.length ? "info" : "warning"}>
                    {conversion.events.length ? "Events" : "Empty"}
                  </Badge>
                </Inline>

                {eventPreview.length ? (
                  <Stack gap="md">
                    {eventPreview.map((event) => (
                      <EventCard key={event.id} event={event} />
                    ))}
                  </Stack>
                ) : (
                  <Surface variant="elevated" padding="lg" radius="xl" border="default" gap="sm">
                    <Text variant="title">No events recorded</Text>
                    <Text color="secondary">
                      No diagnostic events were returned for this conversion.
                    </Text>
                  </Surface>
                )}

                <Button
                  variant="secondary"
                  onPress={() =>
                    router.push({
                      pathname: "/(app)/admin/conversions/[id]/events",
                      params: { id: conversion.id },
                    })
                  }
                >
                  View raw events
                </Button>
              </Surface>

              <Button
                variant="secondary"
                onPress={() => router.replace("/(app)/admin/conversions/search")}
              >
                Back to search
              </Button>
            </>
          ) : null}

          {!loading && !error && conversionId && !conversion ? (
            <Surface variant="secondary" padding="lg" radius="xl" border="default" gap="sm">
              <Text variant="title">{emptyStateCopy.detail.missingTitle}</Text>
              <Text color="secondary">{emptyStateCopy.detail.missingDescription}</Text>
            </Surface>
          ) : null}
        </Stack>
      </ScrollableScreen>
    </View>
  );
}
