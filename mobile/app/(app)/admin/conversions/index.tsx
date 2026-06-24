import { useRouter } from "expo-router";
import { useState } from "react";
import { Text, TextInput, View } from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";

import { PrimaryButton, ScreenHeader, SectionCard } from "@/src/components/ui";

export default function AdminConversionLookupScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [conversionId, setConversionId] = useState("");

  const trimmed = conversionId.trim();

  return (
    <SafeAreaView style={{ flex: 1 }} edges={["top", "left", "right", "bottom"]}>
      <View style={{ flex: 1, padding: 16, paddingBottom: insets.bottom + 28 }}>
        <ScreenHeader
          title="Admin conversions"
          subtitle="Search conversions or open a known conversion by ID."
        />

        <SectionCard style={{ marginTop: 16 }}>
          <Text style={{ fontWeight: "900", fontSize: 17 }}>Search conversions</Text>
          <Text style={{ marginTop: 6, opacity: 0.75, lineHeight: 20 }}>
            Search by conversion ID, user ID, email, phone, status, gift card, or bank account.
          </Text>

          <PrimaryButton
            label="Open conversion search"
            onPress={() => router.push("/(app)/admin/conversions/search")}
            style={{ marginTop: 14 }}
          />
        </SectionCard>

        <SectionCard style={{ marginTop: 16 }}>
          <Text style={{ fontWeight: "900", fontSize: 17 }}>Open by conversion ID</Text>

          <TextInput
            value={conversionId}
            onChangeText={setConversionId}
            autoCapitalize="none"
            autoCorrect={false}
            placeholder="conv_..."
            style={{
              marginTop: 10,
              borderWidth: 1,
              borderColor: "#333",
              borderRadius: 12,
              padding: 12,
            }}
          />

          <PrimaryButton
            label="Open conversion"
            disabled={!trimmed}
            onPress={() =>
              router.push({
                pathname: "/(app)/admin/conversions/[id]",
                params: { id: trimmed },
              })
            }
            style={{ marginTop: 14 }}
          />
        </SectionCard>
      </View>
    </SafeAreaView>
  );
}
