import React from "react";
import { Pressable, Text, View } from "react-native";

import { AgroChevronRightIcon } from "./AgroIcons";

interface AgroMenuRowProps {
  title: string;
  icon: React.ReactNode;
  tone?: "surface" | "white";
  onPress?: () => void;
}

/**
 * Rounded menu card row used on the Profile / Settings screen with alternating surface and white tones.
 */
export function AgroMenuRow({
  title,
  icon,
  tone = "surface",
  onPress,
}: AgroMenuRowProps) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={title}
      className={`w-full rounded-2xl border border-agro-border px-4 py-4 flex-row items-center justify-between ${
        tone === "white"
          ? "bg-white active:bg-agro-cream"
          : "bg-agro-surface active:bg-agro-surface-alt"
      }`}
    >
      <View className="flex-row items-center gap-3.5 flex-1 pr-2">
        <View className="w-7 items-center justify-center">{icon}</View>
        <Text className="text-base font-semibold text-agro-ink">{title}</Text>
      </View>

      <AgroChevronRightIcon size={9} color="#4A4E3D" />
    </Pressable>
  );
}
