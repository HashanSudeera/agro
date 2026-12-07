import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { StatusBar } from "expo-status-bar";
import React, { useEffect } from "react";
import { LogBox } from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";

import { RoleProvider } from "@/context/RoleContext";

import "../global.css";

// Suppress upstream NativeWind/react-native-css-interop RN 0.88 deprecation notice
LogBox.ignoreLogs(["ImageBackground is deprecated"]);

SplashScreen.preventAutoHideAsync().catch(() => {});

export default function RootLayout() {
  useEffect(() => {
    SplashScreen.hideAsync().catch(() => {});
  }, []);

  return (
    <SafeAreaProvider>
      <RoleProvider>
        <StatusBar style="dark" />
        <Stack
          screenOptions={{
            headerShown: false,
            contentStyle: { backgroundColor: "#FAF6DD" },
            animation: "fade",
          }}
        />
      </RoleProvider>
    </SafeAreaProvider>
  );
}
