import { Stack } from "expo-router";

import { AppShellRouter } from "@/src/navigation";

export default function AppLayout() {
  return (
    <AppShellRouter>
      <Stack
        screenOptions={{
          headerShown: false,
        }}
      />
    </AppShellRouter>
  );
}
