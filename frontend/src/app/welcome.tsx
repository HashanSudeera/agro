import { router } from "expo-router";
import React, { useEffect } from "react";
import { Pressable, Text } from "react-native";

import { ScreenWrapper } from "@/components";

/**
 * Wordmark Splash Screen (Image 2) displaying the centered serif Agro brand title.
 * Tapping anywhere or waiting briefly advances to language selection.
 */
export default function WordmarkSplashScreen() {
  useEffect(() => {
    const timer = setTimeout(() => {
      router.push("/language");
    }, 1800);

    return () => clearTimeout(timer);
  }, []);

  return (
    <ScreenWrapper>
      <Pressable
        onPress={() => router.push("/language")}
        accessibilityRole="button"
        accessibilityLabel="Continue to language selection"
        className="flex-1 items-center justify-center px-6"
      >
        <Text className="font-display text-4xl font-bold text-agro-primary tracking-tight">
          Agro
        </Text>
      </Pressable>
    </ScreenWrapper>
  );
}
