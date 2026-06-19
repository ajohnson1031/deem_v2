import { useRouter } from "expo-router";
import { useState } from "react";
import { ActivityIndicator, Alert, Pressable, Text, TextInput, View } from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";

import { apiFetch } from "@/src/lib/api";
import { useAuth } from "@/src/state/auth";

type VerifyAuthResponse = {
  token: string;
  user: {
    id: string;
    kycStatus?: "NOT_STARTED" | "PENDING" | "VERIFIED" | "REJECTED" | null;
  };
};

export default function AuthScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { signIn } = useAuth();

  const [phone, setPhone] = useState("5551234567");
  const [code, setCode] = useState("123456");
  const [loading, setLoading] = useState(false);

  async function onSignIn() {
    try {
      setLoading(true);

      const res = await apiFetch<VerifyAuthResponse>("/auth/verify", {
        method: "POST",
        body: {
          phone,
          code,
        },
      });

      await signIn({
        token: res.token,
        userId: res.user.id,
        kycStatus: res.user.kycStatus ?? null,
      });

      router.replace("/(app)");
    } catch (e: any) {
      Alert.alert("Sign in failed", e?.message ?? "Unable to sign in.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <SafeAreaView style={{ flex: 1 }} edges={["top", "left", "right", "bottom"]}>
      <View
        style={{
          flex: 1,
          padding: 16,
          paddingBottom: Math.max(insets.bottom, 16),
          justifyContent: "center",
        }}
      >
        <Text style={{ fontSize: 28, fontWeight: "900" }}>Deem</Text>
        <Text style={{ marginTop: 8, opacity: 0.75, lineHeight: 20 }}>
          Sign in to convert gift card balances into XRP and cash out.
        </Text>

        <View
          style={{
            marginTop: 24,
            borderWidth: 1,
            borderColor: "#333",
            borderRadius: 16,
            padding: 16,
          }}
        >
          <Text style={{ fontWeight: "800" }}>Phone</Text>
          <TextInput
            value={phone}
            onChangeText={setPhone}
            keyboardType="phone-pad"
            autoCapitalize="none"
            editable={!loading}
            style={{
              marginTop: 8,
              borderWidth: 1,
              borderColor: "#333",
              borderRadius: 10,
              padding: 12,
            }}
          />

          <Text style={{ fontWeight: "800", marginTop: 16 }}>Code</Text>
          <TextInput
            value={code}
            onChangeText={setCode}
            keyboardType="number-pad"
            autoCapitalize="none"
            editable={!loading}
            style={{
              marginTop: 8,
              borderWidth: 1,
              borderColor: "#333",
              borderRadius: 10,
              padding: 12,
            }}
          />

          <Pressable
            onPress={onSignIn}
            disabled={loading}
            style={{
              marginTop: 18,
              backgroundColor: "#fff",
              borderRadius: 14,
              paddingVertical: 14,
              alignItems: "center",
              opacity: loading ? 0.6 : 1,
            }}
          >
            {loading ? <ActivityIndicator /> : <Text style={{ fontWeight: "900" }}>Sign In</Text>}
          </Pressable>
        </View>
      </View>
    </SafeAreaView>
  );
}
