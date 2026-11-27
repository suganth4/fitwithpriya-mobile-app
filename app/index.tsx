import { Link } from 'expo-router';
import { Text, View } from "react-native";
 
export default function App() {
  return (
    <View className="flex-1 items-center justify-center bg-white">
      <Text className="text-xl font-inter-bold text-blue-500">
        Welcome to Nativewind!
      </Text>
      <Link className="font-inter" href={{pathname: '/(auth)/sign-in'}}>Go to Sign in</Link>
    </View>
  );
}
