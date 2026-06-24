import { useLocalSearchParams, useRouter } from "expo-router";
import { useCallback, useEffect, useState } from "react";
import { ActivityIndicator, Pressable, ScrollView, Text, View } from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";

import {
  getAdminConversionEvents,
  type AdminConversionEventsResponse,
  type AdminEventCategory,
} from "@/src/api";
import { PrimaryButton, ScreenHeader, SectionCard } from "@/src/components/ui";
import emptyStateCopy from "@/src/features/admin/adminEmptyStateCopy";
import {
  ADMIN_EVENT_FILTERS,
  adminEventCategoryLabel,
  adminEventSubtitle,
  adminEventSummaryCount,
  adminEventTitle,
} from "@/src/features/admin/adminEventLogFormat";
import { AdminEmptyState } from "@/src/features/admin/components/AdminEmptyState";
import { safeJson } from "@/src/features/conversions";
import { useAuth } from "@/src/state/auth";

export default function AdminConversionEventsScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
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
    <SafeAreaView style={{ flex: 1 }} edges={["top", "left", "right", "bottom"]}>
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{
          padding: 16,
          paddingBottom: insets.bottom + 28,
          flexGrow: 1,
        }}
      >
        <ScreenHeader
          title="Reconciliation event log"
          subtitle={conversionId || "Missing conversion ID"}
        />

        {!conversionId ? (
          <SectionCard style={{ marginTop: 16 }}>
            <Text style={{ fontWeight: "900", fontSize: 18 }}>Missing conversion ID</Text>
            <Text style={{ marginTop: 6, opacity: 0.75 }}>
              Open this screen with a conversion ID to inspect reconciliation events.
            </Text>
            <PrimaryButton
              label="Go home"
              onPress={() => router.replace("/(app)")}
              style={{ marginTop: 16 }}
            />
          </SectionCard>
        ) : null}

        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginTop: 16 }}>
          <View style={{ flexDirection: "row", gap: 8 }}>
            {ADMIN_EVENT_FILTERS.map((item) => {
              const selected = item === category;

              return (
                <Pressable
                  key={item}
                  onPress={() => setCategory(item)}
                  style={{
                    borderWidth: 1,
                    borderColor: selected ? "#fff" : "#333",
                    borderRadius: 999,
                    paddingHorizontal: 12,
                    paddingVertical: 8,
                  }}
                >
                  <Text
                    style={{ fontWeight: selected ? "900" : "700", opacity: selected ? 1 : 0.7 }}
                  >
                    {adminEventCategoryLabel(item)}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </ScrollView>

        {loading ? (
          <SectionCard style={{ marginTop: 16 }}>
            <View style={{ alignItems: "center", paddingVertical: 12 }}>
              <ActivityIndicator />
              <Text style={{ marginTop: 8, opacity: 0.75 }}>Loading events…</Text>
            </View>
          </SectionCard>
        ) : null}

        {!!error ? (
          <SectionCard style={{ marginTop: 16 }}>
            <Text style={{ fontWeight: "900", fontSize: 18 }}>Unable to load events</Text>
            <Text style={{ marginTop: 6, opacity: 0.75 }}>{error}</Text>
            <PrimaryButton label="Try again" onPress={load} style={{ marginTop: 16 }} />
          </SectionCard>
        ) : null}

        {data ? (
          <>
            <SectionCard style={{ marginTop: 16 }}>
              <Text style={{ fontWeight: "900", fontSize: 17 }}>Summary</Text>
              <Text style={{ marginTop: 6, opacity: 0.75 }}>
                Showing {adminEventCategoryLabel(data.category)} ·{" "}
                {adminEventSummaryCount(data.summary)}
              </Text>
              <Text style={{ marginTop: 6, opacity: 0.75 }}>Status: {data.conversion.status}</Text>
              {data.conversion.failureReason ? (
                <Text style={{ marginTop: 6, opacity: 0.75 }}>
                  Failure: {data.conversion.failureReason}
                </Text>
              ) : null}
            </SectionCard>

            <SectionCard style={{ marginTop: 16 }}>
              <Text style={{ fontWeight: "900", fontSize: 17 }}>Events</Text>

              {data.items.length ? (
                <View style={{ marginTop: 10 }}>
                  {data.items.map((event) => (
                    <View
                      key={event.id}
                      style={{
                        borderWidth: 1,
                        borderColor: "#333",
                        borderRadius: 12,
                        padding: 10,
                        marginTop: 10,
                      }}
                    >
                      <Text style={{ fontWeight: "900" }}>{adminEventTitle(event)}</Text>
                      <Text style={{ marginTop: 6, opacity: 0.72, lineHeight: 20 }}>
                        {adminEventSubtitle(event)}
                      </Text>
                      <Text style={{ marginTop: 8, opacity: 0.82 }}>{safeJson(event.payload)}</Text>
                    </View>
                  ))}
                </View>
              ) : (
                <AdminEmptyState
                  title={emptyStateCopy.events.noEventsTitle}
                  description={emptyStateCopy.events.noEventsDescription}
                />
              )}
            </SectionCard>
          </>
        ) : null}
      </ScrollView>
    </SafeAreaView>
  );
}
