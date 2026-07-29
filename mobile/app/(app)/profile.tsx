import { useRouter } from "expo-router";
import { useMemo, useState } from "react";
import { Alert } from "react-native";

import { Text } from "@/src/design";
import { ScrollableScreen } from "@/src/layout";
import { APP_ROUTES } from "@/src/navigation";
import { ProfileScenario } from "@/src/scenarios";
import { createProfileModel, type ProfileActionKey } from "@/src/screens/profile";
import { useAuth } from "@/src/state/auth";

export default function ProfileScreen() {
  const router = useRouter();
  const { userId, kycStatus, signOut } = useAuth();

  const [signingOut, setSigningOut] = useState(false);

  const model = useMemo(
    () =>
      createProfileModel({
        userId,
        kycStatus,
        signingOut,
      }),
    [kycStatus, signingOut, userId],
  );

  async function onAction(action: ProfileActionKey) {
    if (action === "banks") {
      router.push(APP_ROUTES.wallet);
      return;
    }

    if (action === "finishVerification") {
      router.push(APP_ROUTES.verifyIdentity);
      return;
    }

    if (action === "admin") {
      router.push(APP_ROUTES.adminConversions);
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
    <ScrollableScreen stickyHeader={<Text variant="headingMedium">{model.title}</Text>}>
      <ProfileScenario model={model} onAction={onAction} />
    </ScrollableScreen>
  );
}
