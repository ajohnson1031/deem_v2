import { ActivityIndicator, Text, View } from "react-native";

type Props = {
  message: string;
};

export function AdminLoadingState({ message }: Props) {
  return (
    <View style={{ alignItems: "center", paddingVertical: 12 }}>
      <ActivityIndicator />
      <Text style={{ marginTop: 8, opacity: 0.75 }}>{message}</Text>
    </View>
  );
}
