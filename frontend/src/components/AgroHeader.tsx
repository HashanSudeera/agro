import { router } from "expo-router";
import React from "react";
import { Pressable, Text, View } from "react-native";

import { AgroBackChevronIcon } from "./AgroIcons";

interface AgroHeaderProps {
  variant?: "brand" | "back";
  title?: string;
  onBack?: () => void;
}

/**
 * Top navigation header supporting the olive-cream Agro wordmark bar
 * and the minimal "< Back" bar used on registration screens.
 */
export function AgroHeader({
  variant = "brand",
  title = "Agro",
  onBack,
}: AgroHeaderProps) {
  if (variant === "back") {
    const handleBack = () => {
      if (onBack) {
        onBack();
        return;
      }
      if (router.canGoBack()) {
        router.back();
      } else {
        router.replace("/login");
      }
    };

    return (
      <View className="w-full max-w-md self-center px-5 pt-3 pb-1">
        <Pressable
          onPress={handleBack}
          hitSlop={10}
          accessibilityRole="button"
          accessibilityLabel="Go back"
          className="flex-row items-center self-start gap-1 py-1.5 active:opacity-70"
        >
          <AgroBackChevronIcon size={18} />
          <Text className="text-base font-medium text-agro-primary">Back</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View className="agro-header-bar">
      <Text className="agro-brand-title">{title}</Text>
    </View>
  );
}
