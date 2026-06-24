import { Text, View } from "react-native";

type Props = {
  title: string;
  description: string;
};

export function AdminEmptyState({ title, description }: Props) {
  return (
    <View
      style={{
        paddingVertical: 24,
        alignItems: "center",
      }}
    >
      <Text
        style={{
          fontSize: 16,
          fontWeight: "800",
        }}
      >
        {title}
      </Text>

      <Text
        style={{
          marginTop: 8,
          textAlign: "center",
          opacity: 0.7,
          lineHeight: 20,
          maxWidth: 320,
        }}
      >
        {description}
      </Text>
    </View>
  );
}
