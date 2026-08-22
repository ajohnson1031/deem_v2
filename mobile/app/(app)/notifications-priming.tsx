import { useRouter } from "expo-router";
import { useMemo } from "react";
import * as Notifications from "expo-notifications";

import { ScrollableScreen } from "@/src/layout";
import { APP_ROUTES } from "@/src/navigation";
import { NotificationsPrimingScenario } from "@/src/scenarios";
import { createNotificationsPrimingModel } from "@/src/screens/notificationsPriming";
import { useAuth } from "@/src/state/auth";

export default function NotificationsPrimingScreen() {
  const router = useRouter();
  const { completeOnboardingStep } = useAuth();

  const model = useMemo(() => createNotificationsPrimingModel(), []);

  function finish() {
    completeOnboardingStep(null);
    router.replace(APP_ROUTES.home);
  }

  // Whether the user grants or denies here, the flow moves on the same way —
  // declining just means they don't get the native prompt right now; it can
  // be asked again contextually later (e.g. after a first successful
  // conversion), not only at this one first-run moment.
  async function onEnable() {
    try {
      await Notifications.requestPermissionsAsync();
    } finally {
      finish();
    }
  }

  return (
    <ScrollableScreen>
      <NotificationsPrimingScenario model={model} onEnable={onEnable} onNotNow={finish} />
    </ScrollableScreen>
  );
}
