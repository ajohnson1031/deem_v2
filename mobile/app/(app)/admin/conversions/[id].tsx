import { useLocalSearchParams, useRouter } from "expo-router";
import { useCallback, useEffect, useState } from "react";
import { ActivityIndicator, ScrollView, Text, View } from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";

import { getAdminConversionDetail, type AdminConversionDetailDto } from "@/src/api";
import { PrimaryButton, ScreenHeader, SectionCard } from "@/src/components/ui";
import {
  adminAmountRows,
  adminIdentityRows,
  adminStatusLabel,
  adminSubtitle,
  eventSummary,
} from "@/src/features/admin/adminConversionFormat";
import emptyStateCopy from "@/src/features/admin/adminEmptyStateCopy";
import { AdminEmptyState } from "@/src/features/admin/components/AdminEmptyState";
import { safeJson } from "@/src/features/conversions";
import { useAuth } from "@/src/state/auth";

function Row({ label, value }: { label: string; value: string }) {
  return (
    <View style={{ flexDirection: "row", justifyContent: "space-between", gap: 12, marginTop: 10 }}>
      <Text style={{ opacity: 0.68, flex: 1 }}>{label}</Text>
      <Text style={{ fontWeight: "800", flex: 1, textAlign: "right" }}>{value}</Text>
    </View>
  );
}

export default function AdminConversionDetailScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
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
        <ScreenHeader title="Admin conversion detail" subtitle={conversionId || "Missing ID"} />

        {!conversionId ? (
          <SectionCard style={{ marginTop: 16 }}>
            <Text style={{ fontWeight: "900", fontSize: 18 }}>Missing conversion ID</Text>
            <Text style={{ marginTop: 6, opacity: 0.75 }}>
              Open this screen with a conversion ID to inspect admin details.
            </Text>
            <PrimaryButton
              label="Go home"
              onPress={() => router.replace("/(app)")}
              style={{ marginTop: 16 }}
            />
          </SectionCard>
        ) : null}

        {loading ? (
          <SectionCard style={{ marginTop: 16 }}>
            <View style={{ alignItems: "center", paddingVertical: 12 }}>
              <ActivityIndicator />
              <Text style={{ marginTop: 8, opacity: 0.75 }}>Loading admin detail…</Text>
            </View>
          </SectionCard>
        ) : null}

        {!!error ? (
          <SectionCard style={{ marginTop: 16 }}>
            <Text style={{ fontWeight: "900", fontSize: 18 }}>Unable to load conversion</Text>
            <Text style={{ marginTop: 6, opacity: 0.75 }}>{error}</Text>
            <PrimaryButton label="Try again" onPress={load} style={{ marginTop: 16 }} />
          </SectionCard>
        ) : null}

        {conversion ? (
          <>
            <SectionCard style={{ marginTop: 16 }}>
              <Text style={{ fontWeight: "900", fontSize: 20 }}>
                {adminStatusLabel(conversion)}
              </Text>
              <Text style={{ marginTop: 6, opacity: 0.75, lineHeight: 20 }}>
                {adminSubtitle(conversion)}
              </Text>
              <Text style={{ marginTop: 10, opacity: 0.65 }}>
                Internal status: {conversion.status}
              </Text>
              <Text style={{ marginTop: 4, opacity: 0.65 }}>
                Stage: {conversion.ui?.currentStage ?? "—"}
              </Text>
              <Text style={{ marginTop: 4, opacity: 0.65 }}>
                Next action: {conversion.ui?.nextAction ?? "—"}
              </Text>

              <PrimaryButton
                label="Open reconciliation event log"
                onPress={() =>
                  router.push({
                    pathname: "/(app)/admin/conversions/[id]/events",
                    params: { id: conversion.id },
                  })
                }
                style={{ marginTop: 16 }}
              />
            </SectionCard>

            <SectionCard style={{ marginTop: 16 }}>
              <Text style={{ fontWeight: "900", fontSize: 17 }}>Amounts</Text>
              {adminAmountRows(conversion).map(([label, value]) => (
                <Row key={label} label={label} value={value} />
              ))}
            </SectionCard>

            <SectionCard style={{ marginTop: 16 }}>
              <Text style={{ fontWeight: "900", fontSize: 17 }}>Linked records</Text>
              {adminIdentityRows(conversion).map(([label, value]) => (
                <Row key={label} label={label} value={value} />
              ))}
            </SectionCard>

            <SectionCard style={{ marginTop: 16 }}>
              <Text style={{ fontWeight: "900", fontSize: 17 }}>Events</Text>
              <Text style={{ marginTop: 6, opacity: 0.72 }}>
                {conversion.events.length} event{conversion.events.length === 1 ? "" : "s"}
              </Text>

              <View style={{ marginTop: 12 }}>
                {conversion.events.map((event) => (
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
                    <Text style={{ fontWeight: "800" }}>{eventSummary(event)}</Text>
                    <Text style={{ marginTop: 6, opacity: 0.82 }}>{safeJson(event.payload)}</Text>
                  </View>
                ))}
              </View>
            </SectionCard>
          </>
        ) : null}
        {!loading && !error && conversionId && !conversion ? (
          <SectionCard style={{ marginTop: 16 }}>
            <AdminEmptyState
              title={emptyStateCopy.detail.missingTitle}
              description={emptyStateCopy.detail.missingDescription}
            />
          </SectionCard>
        ) : null}
      </ScrollView>
    </SafeAreaView>
  );
}
