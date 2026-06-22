import { Text, View } from "react-native";

import { StatusVisual } from "./StatusVisual";

export function ProgressEtaCard({
  eta,
  requiresAction,
}: {
  eta: string | null;
  requiresAction: boolean;
}) {
  if (requiresAction) {
    return (
      <View
        style={{
          borderWidth: 1,
          borderColor: "#333",
          borderRadius: 16,
          padding: 16,
          marginBottom: 16,
        }}
      >
        <View style={{ flexDirection: "row", alignItems: "center", gap: 12 }}>
          <StatusVisual tone="warn" />

          <View style={{ flex: 1 }}>
            <Text
              style={{
                fontWeight: "900",
                fontSize: 16,
              }}
            >
              Action required
            </Text>

            <Text
              style={{
                marginTop: 6,
                opacity: 0.75,
                lineHeight: 20,
              }}
            >
              Link a bank account to continue this cashout.
            </Text>
          </View>
        </View>
      </View>
    );
  }

  if (!eta) {
    return null;
  }

  return (
    <View
      style={{
        borderWidth: 1,
        borderColor: "#333",
        borderRadius: 16,
        padding: 16,
        marginBottom: 16,
      }}
    >
      <View style={{ flexDirection: "row", alignItems: "center", gap: 12 }}>
        <StatusVisual tone={eta === "Completed" ? "good" : "processing"} />

        <View style={{ flex: 1 }}>
          <Text
            style={{
              fontWeight: "900",
              fontSize: 16,
            }}
          >
            Estimated completion
          </Text>

          <Text
            style={{
              marginTop: 6,
              opacity: 0.75,
            }}
          >
            {eta}
          </Text>
        </View>
      </View>
    </View>
  );
}
