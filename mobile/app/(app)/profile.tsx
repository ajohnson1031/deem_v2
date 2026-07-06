import { useRouter } from "expo-router";
import { useMemo, useState } from "react";
import { View } from "react-native";

import { APP_ROUTES } from "@/src/navigation";
import { ProfileScenario } from "@/src/scenarios";
import { createProfileModel, type ProfileActionKey } from "@/src/screens/profile";
import { useAuth } from "@/src/state/auth";

export default function ProfileScreen() {
  const router = useRouter();
  const { userId, kycStatus, isAuthenticated, signOut } = useAuth();

  const [signingOut, setSigningOut] = useState(false);

  const model = useMemo(
    () =>
      createProfileModel({
        userId,
        kycStatus,
        isAuthenticated,
        signingOut,
      }),
    [isAuthenticated, kycStatus, signingOut, userId],
  );

  async function onAction(action: ProfileActionKey) {
    if (action === "openWallet") {
      router.push(APP_ROUTES.wallet);
      return;
    }

    if (action === "openActivity") {
      router.push(APP_ROUTES.activity);
      return;
    }

    if (action === "openCards") {
      router.push(APP_ROUTES.cards);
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
    }
  }

  return (
    <View style={{ flex: 1 }}>
      <ProfileScenario model={model} onAction={onAction} />
    </View>
  );
}
