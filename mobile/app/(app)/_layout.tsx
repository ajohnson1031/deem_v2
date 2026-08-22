import { Stack, useRouter, useSegments } from "expo-router";
import { useEffect } from "react";

import { AppShellRouter, APP_ROUTES } from "@/src/navigation";
import { useAuth } from "@/src/state/auth";

// A freshly-signed-up account still owes Create Profile and/or Notification
// Priming before landing on Home. This lives here (not in the root Gate)
// specifically so it never races the root Gate's own "token just became
// truthy, leave the auth group" redirect — that one always resolves to
// "/(app)", and this picks up from there once we're already inside it.
function OnboardingContinuationGate() {
  const { pendingOnboardingStep } = useAuth();
  const segments = useSegments();
  const router = useRouter();

  useEffect(() => {
    const currentScreen = segments[1];

    if (pendingOnboardingStep === "profile" && currentScreen !== "create-profile") {
      router.replace(APP_ROUTES.createProfile);
      return;
    }

    if (pendingOnboardingStep === "notifications" && currentScreen !== "notifications-priming") {
      router.replace(APP_ROUTES.notificationsPriming);
    }
  }, [pendingOnboardingStep, segments, router]);

  return null;
}

export default function AppLayout() {
  return (
    <AppShellRouter>
      <OnboardingContinuationGate />
      <Stack
        screenOptions={{
          headerShown: false,
        }}
      />
    </AppShellRouter>
  );
}
