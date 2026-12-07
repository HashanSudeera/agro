import React from "react";
import { Pressable, Text, View } from "react-native";

import { AgroCheckCircleIcon } from "./AgroIcons";

interface LanguageOptionCardProps {
  title: string;
  subtitle: string;
  selected: boolean;
  onPress: () => void;
}

/**
 * Selectable language option card matching the Choose Your Language screen.
 */
export function LanguageOptionCard({
  title,
  subtitle,
  selected,
  onPress,
}: LanguageOptionCardProps) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="radio"
      accessibilityState={{ selected }}
      accessibilityLabel={`${title} - ${subtitle}`}
      className={`w-full rounded-2xl px-5 py-4 flex-row items-center justify-between ${
        selected
          ? "bg-agro-surface border-2 border-agro-primary"
          : "bg-agro-surface border border-agro-border"
      } active:opacity-90`}
    >
      <View className="flex-1 pr-3">
        <Text
          className={`text-xl font-bold ${
            selected ? "text-agro-primary" : "text-agro-ink"
          }`}
        >
          {title}
        </Text>
        <Text className="text-sm text-agro-muted mt-0.5">{subtitle}</Text>
      </View>

      {selected ? (
        <AgroCheckCircleIcon variant="filled" size={24} />
      ) : (
        <View className="w-6 h-6 rounded-full border-[1.75px] border-agro-border" />
      )}
    </Pressable>
  );
}
