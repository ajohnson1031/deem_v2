import { useRouter } from "expo-router";
import { Pressable, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import type { AppDestination } from "@/src/navigation";
import { bottomNavIconFor, getBottomNavDestinations } from "@/src/navigation";

type Props = {
  destinations: AppDestination[];
  activeKey: string;
};

export function AppBottomNav({ destinations, activeKey }: Props) {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const bottomDestinations = getBottomNavDestinations(destinations);

  return (
    <View
      style={{
        borderTopWidth: 1,
        borderColor: "#2b2b2b",
        paddingTop: 8,
        paddingBottom: Math.max(insets.bottom, 10),
        paddingHorizontal: 12,
      }}
    >
      <View style={{ flexDirection: "row", gap: 8 }}>
        {bottomDestinations.map((destination) => {
          const active = destination.key === activeKey;

          return (
            <Pressable
              key={destination.key}
              accessibilityRole="button"
              accessibilityState={{ selected: active }}
              onPress={() => router.push(destination.route as any)}
              style={{
                flex: 1,
                alignItems: "center",
                borderRadius: 16,
                paddingVertical: 8,
                backgroundColor: active ? "#242424" : "transparent",
              }}
            >
              <Text style={{ fontSize: 20, fontWeight: "900", opacity: active ? 1 : 0.62 }}>
                {bottomNavIconFor(destination.iconName)}
              </Text>
              <Text
                style={{
                  marginTop: 3,
                  fontSize: 11,
                  fontWeight: active ? "900" : "700",
                  opacity: active ? 1 : 0.62,
                }}
                numberOfLines={1}
              >
                {destination.label}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}
