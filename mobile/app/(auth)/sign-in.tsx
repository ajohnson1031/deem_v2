import { useRouter } from "expo-router";
import { useMemo, useState } from "react";
import { Alert, KeyboardAvoidingView, Platform } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { verifyAuth } from "@/src/api";
import { APP_ROUTES } from "@/src/navigation";
import { SignInScenario } from "@/src/scenarios";
import { createSignInModel } from "@/src/screens/signIn";
import { useAuth } from "@/src/state/auth";

export default function SignInScreen() {
  const router = useRouter();
  const { signIn } = useAuth();

  const [phone, setPhone] = useState("5551234567");
  const [code, setCode] = useState("123456");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const model = useMemo(
    () => createSignInModel({ phone, code, loading, error }),
    [phone, code, loading, error],
  );

  async function onSubmit() {
    if (!model.actions.canSubmit) return;

    setLoading(true);
    setError(null);

    try {
      const res = await verifyAuth({ phone, code });

      await signIn({
        token: res.token,
        userId: res.user.id,
        kycStatus: res.user.kycStatus ?? null,
        isNewAccount: res.user.isNewAccount,
      });

      router.replace(res.user.isNewAccount ? APP_ROUTES.createProfile : APP_ROUTES.home);
    } catch (e: any) {
      const message = e?.message ?? "Unable to sign in.";
      setError(message);
      Alert.alert("Sign in failed", message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <SafeAreaView style={{ flex: 1 }} edges={["top", "left", "right", "bottom"]}>
      <KeyboardAvoidingView
        style={{ flex: 1, paddingHorizontal: 24, paddingTop: 36, paddingBottom: 24 }}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <SignInScenario
          model={model}
          onChangePhone={setPhone}
          onChangeCode={setCode}
          onSubmit={onSubmit}
        />
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
