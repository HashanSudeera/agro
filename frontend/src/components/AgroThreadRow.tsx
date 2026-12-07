import React from "react";
import { Pressable, Text, View } from "react-native";

import { AgroImagePlaceholderIcon } from "./AgroIcons";

interface AgroThreadRowProps {
  title: string;
  preview: string;
  timestamp: string;
  highlighted?: boolean;
  onPress?: () => void;
}

/**
 * Reusable inbox row used on both Chat List and Admin Alerts screens.
 * Highlighted (unread) items render on a crisp white row with a primary-bordered avatar.
 */
export function AgroThreadRow({
  title,
  preview,
  timestamp,
  highlighted = false,
  onPress,
}: AgroThreadRowProps) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`${title}: ${preview}`}
      className={`w-full border-b border-agro-border px-4 py-3.5 flex-row items-center gap-3.5 ${
        highlighted ? "bg-white" : "bg-agro-cream"
      } active:opacity-85`}
    >
      <View
        className={`w-12 h-12 rounded-full bg-agro-surface items-center justify-center ${
          highlighted
            ? "border border-agro-primary"
            : "border border-agro-border"
        }`}
      >
        <AgroImagePlaceholderIcon size={18} color="#11520B" />
      </View>

      <View className="flex-1">
        <View className="flex-row items-baseline justify-between gap-2">
          <Text
            numberOfLines={1}
            className="text-base font-bold text-agro-ink flex-1"
          >
            {title}
          </Text>
          <Text className="font-mono text-[11px] text-agro-muted">
            {timestamp}
          </Text>
        </View>

        <Text
          numberOfLines={2}
          className="text-sm text-agro-muted leading-5 mt-0.5"
        >
          {preview}
        </Text>
      </View>
    </Pressable>
  );
}
