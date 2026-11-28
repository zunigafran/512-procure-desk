import "@/global.css";

import { DMMono_400Regular } from "@expo-google-fonts/dm-mono";
import {
  InterTight_200ExtraLight,
  InterTight_400Regular,
  InterTight_500Medium,
} from "@expo-google-fonts/inter-tight";
import { useFonts } from "expo-font";
import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { StatusBar } from "expo-status-bar";
import { useEffect } from "react";

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [loaded, error] = useFonts({
    InterTight_200ExtraLight,
    InterTight_400Regular,
    InterTight_500Medium,
    DMMono_400Regular,
  });

  useEffect(() => {
    if (loaded || error) SplashScreen.hideAsync();
  }, [loaded, error]);

  if (!loaded && !error) return null;

  return (
    <>
      <StatusBar style="auto" />
      <Stack>
        <Stack.Screen name="index" options={{ headerShown: false }} />
        <Stack.Screen
          name="1_products/index"
          options={{ headerShown: false }}
        />
        <Stack.Screen name="1_products/[id]" options={{ title: "Product" }} />
        <Stack.Screen name="6_test/index" options={{ headerShown: false }} />
        <Stack.Screen name="7_test2/index" options={{ headerShown: false }} />
        <Stack.Screen name="2_spaces" options={{ headerShown: false }} />
      </Stack>
    </>
  );
}
