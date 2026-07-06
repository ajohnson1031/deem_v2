import { useRouter } from "expo-router";
import { useMemo, useState } from "react";
import { Alert } from "react-native";

import { ScrollableScreen } from "@/src/layout";
import { APP_ROUTES } from "@/src/navigation";
import { ProfileScenario } from "@/src/scenarios";
import { createProfileModel, type ProfileActionKey } from "@/src/screens/profile";
import { useAuth } from "@/src/state/auth";

export default function ProfileScreen() {
  const router = useRouter();
  const { userId, kycStatus, isAuthenticated, signOut } = useAuth();

  const [signingOut, setSigningOut] = useState(false);
  const [versionTapCount, setVersionTapCount] = useState(0);
  const [adminUnlocked, setAdminUnlocked] = useState(false);

  const model = useMemo(
    () =>
      createProfileModel({
        userId,
        kycStatus,
        isAuthenticated,
        signingOut,
        adminUnlocked,
        versionTapCount,
      }),
    [adminUnlocked, isAuthenticated, kycStatus, signingOut, userId, versionTapCount],
  );

  async function onAction(action: ProfileActionKey) {
    if (action === "banks") {
      router.push(APP_ROUTES.wallet);
      return;
    }

    if (action === "version") {
      setVersionTapCount((current) => {
        const next = Math.min(5, current + 1);

        if (next >= 5) {
          setAdminUnlocked(true);
        }

        return next;
      });

      return;
    }

    if (action === "admin") {
      if (!adminUnlocked) {
        Alert.alert("Developer access hidden", "Long press the version row 5 times to access.");
        return;
      }

      router.push(APP_ROUTES.adminConversionSearch);
      return;
    }

    if (action === "signOut") {
      setSigningOut(true);

      try {
        await signOut();
        router.replace(APP_ROUTES.auth);
      } finally {
        setSigningOut(false);
      }

      return;
    }

    Alert.alert("Coming soon", "This profile setting will be connected in a later PR.");
  }

  return (
    <ScrollableScreen>
      <ProfileScenario model={model} onAction={onAction} />
    </ScrollableScreen>
  );
}
