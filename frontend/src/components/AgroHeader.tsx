import { router } from "expo-router";
import { ArrowLeft } from "lucide-react-native";
import React from "react";
import { Pressable, Text, View } from "react-native";

import { AgroBackChevronIcon } from "./AgroIcons";

interface AgroHeaderProps {
  variant?: "brand" | "back";
  title?: string;
  onBack?: () => void;
  showLeftBackArrow?: boolean;
  rightSlot?: React.ReactNode;
}

/**
 * Top navigation header supporting the olive-cream Agro wordmark bar
 * (with optional left back arrow and right action slot) and the minimal "< Back" bar.
 */
export function AgroHeader({
  variant = "brand",
  title = "Agro",
  onBack,
  showLeftBackArrow = false,
  rightSlot,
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
      <View className="w-full max-w-md self-center flex-row items-center justify-between">
        <View className="w-10 items-start justify-center">
          {showLeftBackArrow ? (
            <Pressable
              onPress={onBack}
              hitSlop={10}
              accessibilityRole="button"
              accessibilityLabel="Back to Farmer Home"
              className="p-1 active:opacity-70"
            >
              <ArrowLeft size={20} color="#144D14" strokeWidth={2.2} />
            </Pressable>
          ) : null}
        </View>

        <Text className="agro-brand-title">{title}</Text>

        <View className="w-10 items-end justify-center">{rightSlot}</View>
      </View>
    </View>
  );
}
