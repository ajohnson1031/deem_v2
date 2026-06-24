import { useRouter } from "expo-router";
import { useState } from "react";
import { ActivityIndicator, Pressable, ScrollView, Text, TextInput, View } from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";

import {
  searchAdminConversions,
  type AdminConversionDateRangeFilter,
  type AdminConversionFailureFilter,
  type AdminConversionProviderFilter,
  type AdminConversionSearchItemDto,
} from "@/src/api";
import { PrimaryButton, ScreenHeader, SectionCard } from "@/src/components/ui";
import {
  ADMIN_CONVERSION_DATE_RANGE_FILTERS,
  ADMIN_CONVERSION_FAILURE_FILTERS,
  ADMIN_CONVERSION_PROVIDER_FILTERS,
  ADMIN_CONVERSION_STATUS_FILTERS,
  adminDateRangeFilterLabel,
  adminFailureFilterLabel,
  adminProviderFilterLabel,
  adminSearchAmount,
  adminSearchStatusLabel,
  adminSearchSubtitle,
  adminSearchTimestamp,
  adminSearchTitle,
} from "@/src/features/admin/adminConversionSearchFormat";
import emptyStateCopy from "@/src/features/admin/adminEmptyStateCopy";
import { AdminEmptyState } from "@/src/features/admin/components/AdminEmptyState";
import { useAuth } from "@/src/state/auth";

function SearchResultCard({ item }: { item: AdminConversionSearchItemDto }) {
  const router = useRouter();

  return (
    <Pressable
      onPress={() =>
        router.push({
          pathname: "/(app)/admin/conversions/[id]",
          params: { id: item.id },
        })
      }
      style={{
        borderWidth: 1,
        borderColor: "#333",
        borderRadius: 14,
        padding: 12,
        marginTop: 10,
      }}
    >
      <Text style={{ fontWeight: "900", fontSize: 16 }}>{adminSearchTitle(item)}</Text>
      <Text style={{ marginTop: 6, opacity: 0.72, lineHeight: 20 }}>
        {adminSearchSubtitle(item)}
      </Text>

      <View
        style={{ flexDirection: "row", justifyContent: "space-between", gap: 12, marginTop: 10 }}
      >
        <Text style={{ opacity: 0.68 }}>{adminSearchAmount(item)}</Text>
        <Text style={{ opacity: 0.68 }}>{adminSearchTimestamp(item)}</Text>
      </View>

      <Text style={{ marginTop: 8, opacity: 0.55, fontSize: 12 }}>{item.id}</Text>
    </Pressable>
  );
}

function FilterChips<T extends string>({
  title,
  items,
  value,
  labelFor,
  onChange,
}: {
  title: string;
  items: T[];
  value: T;
  labelFor: (item: T) => string;
  onChange: (item: T) => void;
}) {
  return (
    <View style={{ marginTop: 12 }}>
      <Text style={{ fontWeight: "800", opacity: 0.84 }}>{title}</Text>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginTop: 8 }}>
        <View style={{ flexDirection: "row", gap: 8 }}>
          {items.map((item) => {
            const selected = item === value;

            return (
              <Pressable
                key={item}
                onPress={() => onChange(item)}
                style={{
                  borderWidth: 1,
                  borderColor: selected ? "#fff" : "#333",
                  borderRadius: 999,
                  paddingHorizontal: 12,
                  paddingVertical: 8,
                }}
              >
                <Text style={{ fontWeight: selected ? "900" : "700", opacity: selected ? 1 : 0.7 }}>
                  {labelFor(item)}
                </Text>
              </Pressable>
            );
          })}
        </View>
      </ScrollView>
    </View>
  );
}

export default function AdminConversionSearchScreen() {
  const insets = useSafeAreaInsets();
  const { token } = useAuth();

  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("all");
  const [provider, setProvider] = useState<AdminConversionProviderFilter>("all");
  const [failure, setFailure] = useState<AdminConversionFailureFilter>("all");
  const [dateRange, setDateRange] = useState<AdminConversionDateRangeFilter>("all");
  const [items, setItems] = useState<AdminConversionSearchItemDto[]>([]);
  const [count, setCount] = useState(0);
  const [searched, setSearched] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onSearch() {
    if (!token) return;

    setLoading(true);
    setError(null);

    try {
      const res = await searchAdminConversions({
        token,
        query,
        status,
        provider,
        failure,
        dateRange,
      });

      setItems(res.items);
      setCount(res.count);
      setSearched(true);
    } catch (e: any) {
      setError(e?.message ?? "Search failed.");
      setItems([]);
      setCount(0);
      setSearched(true);
    } finally {
      setLoading(false);
    }
  }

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
          title="Admin conversion search"
          subtitle="Search and filter conversions by status, provider events, outcome, and recency."
        />

        <SectionCard style={{ marginTop: 16 }}>
          <Text style={{ fontWeight: "900", fontSize: 17 }}>Search</Text>

          <TextInput
            value={query}
            onChangeText={setQuery}
            autoCapitalize="none"
            autoCorrect={false}
            placeholder="conv_, user_, email, phone..."
            style={{
              marginTop: 10,
              borderWidth: 1,
              borderColor: "#333",
              borderRadius: 12,
              padding: 12,
            }}
            onSubmitEditing={onSearch}
          />

          <FilterChips
            title="Status"
            items={ADMIN_CONVERSION_STATUS_FILTERS}
            value={status}
            labelFor={adminSearchStatusLabel}
            onChange={setStatus}
          />

          <FilterChips
            title="Provider event"
            items={ADMIN_CONVERSION_PROVIDER_FILTERS}
            value={provider}
            labelFor={adminProviderFilterLabel}
            onChange={setProvider}
          />

          <FilterChips
            title="Outcome"
            items={ADMIN_CONVERSION_FAILURE_FILTERS}
            value={failure}
            labelFor={adminFailureFilterLabel}
            onChange={setFailure}
          />

          <FilterChips
            title="Updated"
            items={ADMIN_CONVERSION_DATE_RANGE_FILTERS}
            value={dateRange}
            labelFor={adminDateRangeFilterLabel}
            onChange={setDateRange}
          />

          <PrimaryButton
            label={loading ? "Searching..." : "Search conversions"}
            onPress={onSearch}
            disabled={loading}
            style={{ marginTop: 14 }}
          />
        </SectionCard>

        {loading ? (
          <SectionCard style={{ marginTop: 16 }}>
            <View style={{ alignItems: "center", paddingVertical: 12 }}>
              <ActivityIndicator />
              <Text style={{ marginTop: 8, opacity: 0.75 }}>Searching conversions…</Text>
            </View>
          </SectionCard>
        ) : null}

        {!!error ? (
          <SectionCard style={{ marginTop: 16 }}>
            <Text style={{ fontWeight: "900", fontSize: 17 }}>Search failed</Text>
            <Text style={{ marginTop: 6, opacity: 0.75 }}>{error}</Text>
          </SectionCard>
        ) : null}

        {searched && !loading && !error ? (
          <SectionCard style={{ marginTop: 16 }}>
            <Text style={{ fontWeight: "900", fontSize: 17 }}>Results</Text>
            <Text style={{ marginTop: 6, opacity: 0.72 }}>
              {count} conversion{count === 1 ? "" : "s"} found
            </Text>

            {items.length ? (
              <View style={{ marginTop: 10 }}>
                {items.map((item) => (
                  <SearchResultCard key={item.id} item={item} />
                ))}
              </View>
            ) : (
              <AdminEmptyState
                title={emptyStateCopy.search.noResultsTitle}
                description={emptyStateCopy.search.noResultsDescription}
              />
            )}
          </SectionCard>
        ) : null}
      </ScrollView>
    </SafeAreaView>
  );
}
