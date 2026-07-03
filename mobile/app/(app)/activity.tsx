import { useRouter } from "expo-router";
import { useCallback, useEffect, useMemo, useState } from "react";
import { FlatList, RefreshControl, View } from "react-native";

import { getActivity } from "@/src/api";
import { ActivityCard } from "@/src/features/activity";
import type { ActivityItem } from "@/src/lib/contracts";
import { APP_ROUTES, getConversionRoute } from "@/src/navigation";
import { ActivityScenario } from "@/src/scenarios";
import { createActivityModel, type ActivityFilterKey } from "@/src/screens/activity";
import { useAuth } from "@/src/state/auth";

export default function ActivityScreen() {
  const router = useRouter();
  const { token } = useAuth();

  const [activity, setActivity] = useState<ActivityItem[]>([]);
  const [selectedFilter, setSelectedFilter] = useState<ActivityFilterKey>("all");
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);

  const loadActivity = useCallback(async () => {
    if (!token) return;

    const response = await getActivity({ token });

    setActivity(response.items ?? []);
    setLoadError(null);
  }, [token]);

  useEffect(() => {
    let mounted = true;

    async function run() {
      if (!token) return;

      setLoading(true);

      try {
        await loadActivity();
      } catch (e: any) {
        if (!mounted) return;
        setActivity([]);
        setLoadError(e?.message ?? "Unable to load activity.");
      } finally {
        if (mounted) setLoading(false);
      }
    }

    run();

    return () => {
      mounted = false;
    };
  }, [loadActivity, token]);

  const onRefresh = useCallback(async () => {
    setRefreshing(true);

    try {
      await loadActivity();
    } catch (e: any) {
      setLoadError(e?.message ?? "Unable to refresh activity.");
    } finally {
      setRefreshing(false);
    }
  }, [loadActivity]);

  const model = useMemo(
    () =>
      createActivityModel({
        activity,
        selectedFilter,
        loading,
        refreshing,
        error: loadError,
      }),
    [activity, loadError, loading, refreshing, selectedFilter],
  );

  return (
    <View style={{ flex: 1 }}>
      <ActivityScenario
        model={model}
        onRefresh={onRefresh}
        onAddCard={() => router.push(APP_ROUTES.addCard)}
        onSelectFilter={setSelectedFilter}
        activityList={
          <FlatList
            data={model.visibleActivity}
            keyExtractor={(item, index) =>
              String(item.conversionId ?? item.id ?? `${item.status ?? "activity"}-${index}`)
            }
            refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
            ItemSeparatorComponent={() => <View style={{ height: 10 }} />}
            renderItem={({ item }) => {
              const targetId = item.conversionId ?? item.id;

              return (
                <ActivityCard
                  item={item}
                  onPress={() => {
                    if (targetId) {
                      router.push(getConversionRoute(String(targetId)));
                      return;
                    }

                    onRefresh();
                  }}
                />
              );
            }}
            contentContainerStyle={{
              paddingBottom: 24,
              flexGrow: model.visibleActivity.length === 0 ? 1 : 0,
            }}
          />
        }
      />
    </View>
  );
}
