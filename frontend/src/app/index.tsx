import { router } from "expo-router";
import React, { useEffect } from "react";
import { Pressable } from "react-native";

import { AgroLogo, ScreenWrapper } from "@/components";

/**
 * Initial Splash Logo Screen (Image 7) displaying the circular AGRO crest.
 * Tapping anywhere or waiting briefly advances to the wordmark splash screen.
 */
export default function SplashEmblemScreen() {
  useEffect(() => {
    const timer = setTimeout(() => {
      router.push("/welcome");
    }, 2200);

    return () => clearTimeout(timer);
  }, []);

  return (
    <ScreenWrapper>
      <Pressable
        onPress={() => router.push("/welcome")}
        accessibilityRole="button"
        accessibilityLabel="Continue to Agro"
        className="flex-1 items-center justify-center px-6"
      >
        <AgroLogo />
      </Pressable>
    </ScreenWrapper>
  );
}
