import { LoadingProvider } from '@/src/context/LoadingContext';
import { useFonts } from 'expo-font';
import { SplashScreen, Stack } from "expo-router";
import { useEffect } from 'react';
import '../global.css';

export default function RootLayout() {
  const [fontLoaded] = useFonts({
    'inter-regular': require('../assets/Inter/static/Inter_18pt-Regular.ttf'),
    'inter-bold': require('../assets/Inter/static/Inter_18pt-Bold.ttf'),
    'inter-medium': require('../assets/Inter/static/Inter_18pt-Medium.ttf'),
    'inter-semibold': require('../assets/Inter/static/Inter_18pt-SemiBold.ttf'),
    'inter-extrabold': require('../assets/Inter/static/Inter_18pt-ExtraBold.ttf'),
    'inter-light': require('../assets/Inter/static/Inter_18pt-Light.ttf'),
  });

  useEffect(() => {
    if (fontLoaded) {
      SplashScreen.hideAsync()
    }
  }, [fontLoaded]);

  if (!fontLoaded) return null;

  return <LoadingProvider>
    <Stack screenOptions={{ headerShown: false }} />
  </LoadingProvider>;
}
