import { useRouter } from "expo-router";
import { useMemo, useState } from "react";
import { Alert } from "react-native";

import { updateProfile } from "@/src/api";
import { ScrollableScreen } from "@/src/layout";
import { APP_ROUTES } from "@/src/navigation";
import { CreateProfileScenario } from "@/src/scenarios";
import { createCreateProfileModel } from "@/src/screens/createProfile";
import { useAuth } from "@/src/state/auth";

export default function CreateProfileScreen() {
  const router = useRouter();
  const { token, completeOnboardingStep } = useAuth();

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const model = useMemo(
    () => createCreateProfileModel({ firstName, lastName, email, loading, error }),
    [firstName, lastName, email, loading, error],
  );

  async function onContinue() {
    if (!token || !model.actions.canContinue) return;

    setLoading(true);
    setError(null);

    try {
      await updateProfile({
        token,
        body: {
          firstName: firstName.trim(),
          lastName: lastName.trim(),
          ...(email.trim() ? { email: email.trim() } : {}),
        },
      });

      completeOnboardingStep("notifications");
      router.replace(APP_ROUTES.notificationsPriming);
    } catch (e: any) {
      const message = e?.message ?? "Unable to save your profile.";
      setError(message);
      Alert.alert("Something went wrong", message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <ScrollableScreen>
      <CreateProfileScenario
        model={model}
        onChangeFirstName={setFirstName}
        onChangeLastName={setLastName}
        onChangeEmail={setEmail}
        onContinue={onContinue}
      />
    </ScrollableScreen>
  );
}
