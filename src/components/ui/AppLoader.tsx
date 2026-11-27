import {
    ActivityIndicator,
    Text,
    View,
} from "react-native";

export default function AppLoader() {
  return (
    <View
      style={{
        flex: 1,
        backgroundColor: "#F7FAF6",
        justifyContent: "center",
        alignItems: "center",
        gap: 16,
      }}
    >
      <Text
        style={{
          fontSize: 24,
          fontWeight: "800",
          color: "#182720",
        }}
      >
        FIT WITH SELVA
      </Text>

      <ActivityIndicator
        size="large"
        color="#182720"
      />

      <Text style={{ color: "#64748B" }}>
        Getting things ready...
      </Text>
    </View>
  );
}