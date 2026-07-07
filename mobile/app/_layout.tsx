import * as SystemUI from "expo-system-ui";
import { Stack, useRouter, useSegments } from "expo-router";
import { useEffect } from "react";
import { ActivityIndicator, View } from "react-native";
import { SafeAreaProvider, initialWindowMetrics } from "react-native-safe-area-context";

import { DesignThemeProvider, visualTokens } from "../src/design";
import { AuthProvider, useAuth } from "../src/state/auth";

function Gate() {
  const { booting, token } = useAuth();
  const segments = useSegments();
  const router = useRouter();

  useEffect(() => {
    if (booting) return;

    const inAuthGroup = segments[0] === "(auth)";

    if (!token && !inAuthGroup) {
      router.replace("/(auth)");
      return;
    }

    if (token && inAuthGroup) {
      router.replace("/(app)");
    }
  }, [booting, token, segments, router]);

  if (booting) {
    return (
      <View
        style={{
          flex: 1,
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: visualTokens.screen.background,
        }}
      >
        <ActivityIndicator />
      </View>
    );
  }

  return null;
}

export default function RootLayout() {
  useEffect(() => {
    void SystemUI.setBackgroundColorAsync(visualTokens.screen.background);
  }, []);

  return (
    <SafeAreaProvider initialMetrics={initialWindowMetrics}>
      <DesignThemeProvider>
        <AuthProvider>
          <Gate />
          <Stack
            screenOptions={{
              headerShown: false,
              contentStyle: {
                backgroundColor: visualTokens.screen.background,
              },
            }}
          />
        </AuthProvider>
      </DesignThemeProvider>
    </SafeAreaProvider>
  );
}
