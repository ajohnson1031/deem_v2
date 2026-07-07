import { StatusBar } from "expo-status-bar";
import * as SystemUI from "expo-system-ui";
import { Stack, useRouter, useSegments } from "expo-router";
import { useEffect } from "react";
import { ActivityIndicator, View } from "react-native";
import { SafeAreaProvider, initialWindowMetrics } from "react-native-safe-area-context";

import { DesignThemeProvider, visualTokens } from "../src/design";
import { AuthProvider, useAuth } from "../src/state/auth";

const shellBackground = visualTokens.screen.background;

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
          backgroundColor: shellBackground,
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
    void SystemUI.setBackgroundColorAsync(shellBackground);
  }, []);

  return (
    <SafeAreaProvider
      initialMetrics={initialWindowMetrics}
      style={{ flex: 1, backgroundColor: shellBackground }}
    >
      <StatusBar style="dark" backgroundColor={shellBackground} />
      <DesignThemeProvider preference="light">
        <AuthProvider>
          <Gate />
          <Stack
            screenOptions={{
              headerShown: false,
              contentStyle: {
                backgroundColor: shellBackground,
              },
            }}
          />
        </AuthProvider>
      </DesignThemeProvider>
    </SafeAreaProvider>
  );
}
