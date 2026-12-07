import React from "react";
import { Pressable, Text, View } from "react-native";

import { AgroImagePlaceholderIcon, AgroPinIcon } from "./AgroIcons";

interface AgroGigCardProps {
  title: string;
  subtitle: string;
  location: string;
  price: string;
  onPress?: () => void;
}

/**
 * Large farmer gig card displaying a harvest image placeholder, crop title,
 * short summary, location pin, and forest-green price pill.
 */
export function AgroGigCard({
  title,
  subtitle,
  location,
  price,
  onPress,
}: AgroGigCardProps) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`${title}, ${price}, ${location}`}
      className="agro-card w-full p-4 active:opacity-90"
    >
      <View className="h-32 items-center justify-center">
        <AgroImagePlaceholderIcon size={40} />
      </View>

      <View className="flex-row items-end justify-between gap-3 mt-1">
        <View className="flex-1">
          <Text
            numberOfLines={1}
            className="text-base font-bold text-agro-ink"
          >
            {title}
          </Text>
          <Text
            numberOfLines={1}
            className="text-xs text-agro-muted mt-0.5"
          >
            {subtitle}
          </Text>
          <View className="flex-row items-center gap-1 mt-1.5">
            <AgroPinIcon size={13} color="#11520B" />
            <Text className="text-xs font-medium text-agro-primary">
              {location}
            </Text>
          </View>
        </View>

        <View className="bg-agro-primary rounded-full px-3 py-1.5">
          <Text className="font-mono text-xs font-semibold text-white">
            {price}
          </Text>
        </View>
      </View>
    </Pressable>
  );
}
