import BrandWordmark from "@/src/components/ui/BrandWordmark";
import { Stack } from "expo-router";
import { styled } from "nativewind";
import { SafeAreaView as RNSafeAreaView } from "react-native-safe-area-context";

const SafeAreaView = styled(RNSafeAreaView);

export default function AuthLayout() {
  return (
    <Stack
      screenOptions={{
        headerTransparent: false,
        header: () => (
          <SafeAreaView
            edges={["top", "left", "right"]}
            style={{ paddingHorizontal: 24, paddingTop: 24, paddingBottom: 24 }}
          >
            <BrandWordmark />
          </SafeAreaView>
        ),
      }}
    />
  );
}
