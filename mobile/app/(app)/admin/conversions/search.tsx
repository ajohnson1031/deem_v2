import { useRouter } from "expo-router";
import { useState } from "react";
import { ActivityIndicator, Pressable, ScrollView, TextInput, View } from "react-native";

import {
  searchAdminConversions,
  type AdminConversionDateRangeFilter,
  type AdminConversionFailureFilter,
  type AdminConversionProviderFilter,
  type AdminConversionSearchItemDto,
} from "@/src/api";
import { Badge, Button, Inline, Stack, Surface, Text, useTheme } from "@/src/design";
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
import { ScrollableScreen } from "@/src/layout";
import { useAuth } from "@/src/state/auth";

function SearchResultCard({ item }: { item: AdminConversionSearchItemDto }) {
  const router = useRouter();
  const theme = useTheme();

  return (
    <Pressable
      onPress={() =>
        router.push({
          pathname: "/(app)/admin/conversions/[id]",
          params: { id: item.id },
        })
      }
      style={({ pressed }) => ({
        borderRadius: theme.radius.xl,
        opacity: pressed ? theme.opacity.pressed : 1,
      })}
    >
      <Surface variant="elevated" padding="md" radius="xl" border="default" gap="sm">
        <Inline align="center" justify="space-between" gap="md">
          <Stack gap="xs" style={{ flex: 1, minWidth: 0 }}>
            <Text variant="title">{adminSearchTitle(item)}</Text>
            <Text variant="bodySmall" color="secondary">
              {adminSearchSubtitle(item)}
            </Text>
          </Stack>

          <Badge tone={item.failureReason ? "error" : "info"}>
            {item.displayStatus ?? item.status}
          </Badge>
        </Inline>

        <Inline align="center" justify="space-between" gap="md">
          <Text variant="bodySmall" color="secondary">
            {adminSearchAmount(item)}
          </Text>

          <Text variant="bodySmall" color="secondary" align="right">
            {adminSearchTimestamp(item)}
          </Text>
        </Inline>

        <Text variant="bodySmall" color="secondary">
          {item.id}
        </Text>
      </Surface>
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
  const theme = useTheme();

  return (
    <Stack gap="sm">
      <Text variant="label">{title}</Text>

      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        <Inline gap="sm">
          {items.map((item) => {
            const selected = item === value;

            return (
              <Pressable
                key={item}
                onPress={() => onChange(item)}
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
                    {labelFor(item)}
                  </Text>
                </Surface>
              </Pressable>
            );
          })}
        </Inline>
      </ScrollView>
    </Stack>
  );
}

export default function AdminConversionSearchScreen() {
  const { token } = useAuth();
  const theme = useTheme();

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
    <View style={{ flex: 1 }}>
      <ScrollableScreen>
        <Stack gap="lg">
          <Surface variant="elevated" padding="xl" radius="xl" border="default" gap="md">
            <Badge tone="warning">Developer only</Badge>

            <Stack gap="xs">
              <Text variant="headingMedium">Admin conversion search</Text>
              <Text color="secondary">
                Search and filter conversions by status, provider event, outcome, and recency.
              </Text>
            </Stack>

            <Text variant="bodySmall" color="secondary">
              This route stays hidden from primary navigation and is reachable from Profile
              developer tools.
            </Text>
          </Surface>

          <Surface variant="secondary" padding="lg" radius="xl" border="default" gap="md">
            <Stack gap="xs">
              <Text variant="title">Lookup</Text>
              <Text color="secondary">
                Search by conversion, user, email, phone, or card reference.
              </Text>
            </Stack>

            <TextInput
              value={query}
              onChangeText={setQuery}
              autoCapitalize="none"
              autoCorrect={false}
              placeholder="conv_, user_, email, phone..."
              placeholderTextColor={theme.colors.text.tertiary}
              style={{
                minHeight: 52,
                borderWidth: 1,
                borderColor: theme.colors.border.default,
                borderRadius: theme.radius.lg,
                paddingHorizontal: theme.spacing.md,
                paddingVertical: theme.spacing.sm,
                color: theme.colors.text.primary,
                backgroundColor: theme.colors.surface.primary,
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

            <Button onPress={onSearch} disabled={loading}>
              {loading ? "Searching…" : "Search conversions"}
            </Button>
          </Surface>

          {loading ? (
            <Surface variant="secondary" padding="lg" radius="xl" border="default">
              <Inline align="center" justify="center" gap="sm">
                <ActivityIndicator />
                <Text variant="label">Searching conversions…</Text>
              </Inline>
            </Surface>
          ) : null}

          {!!error ? (
            <Surface variant="secondary" padding="lg" radius="xl" border="default" gap="sm">
              <Badge tone="error">Error</Badge>
              <Text variant="title">Search failed</Text>
              <Text color="secondary">{error}</Text>
            </Surface>
          ) : null}

          {searched && !loading && !error ? (
            <Surface variant="secondary" padding="lg" radius="xl" border="default" gap="md">
              <Inline align="center" justify="space-between" gap="md">
                <Stack gap="xs" style={{ flex: 1 }}>
                  <Text variant="title">Results</Text>
                  <Text color="secondary">
                    {count} conversion{count === 1 ? "" : "s"} found
                  </Text>
                </Stack>

                <Badge tone={count ? "info" : "warning"}>{count ? "Found" : "Empty"}</Badge>
              </Inline>

              {items.length ? (
                <Stack gap="md">
                  {items.map((item) => (
                    <SearchResultCard key={item.id} item={item} />
                  ))}
                </Stack>
              ) : (
                <Surface variant="elevated" padding="lg" radius="xl" border="default" gap="sm">
                  <Text variant="title">{emptyStateCopy.search.noResultsTitle}</Text>
                  <Text color="secondary">{emptyStateCopy.search.noResultsDescription}</Text>
                </Surface>
              )}
            </Surface>
          ) : null}
        </Stack>
      </ScrollableScreen>
    </View>
  );
}
