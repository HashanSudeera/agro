import React from "react";
import { Pressable, Text, View } from "react-native";

import { AgroImagePlaceholderIcon } from "./AgroIcons";

interface HeroBannerCardProps {
  onPress?: () => void;
}

/**
 * Featured hero placeholder card shown at the top of the Marketplace Preview screen.
 */
export function HeroBannerCard({ onPress }: HeroBannerCardProps) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel="Featured harvest showcase"
      className="agro-card w-full h-44 items-center justify-center active:opacity-90"
    >
      <AgroImagePlaceholderIcon size={40} />
    </Pressable>
  );
}

interface ProductCardProps {
  title: string;
  price: string;
  onPress?: () => void;
}

/**
 * Marketplace produce card displaying an image placeholder, crop title, and forest-green price pill.
 */
export function ProductCard({ title, price, onPress }: ProductCardProps) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`${title}, ${price}`}
      className="agro-card flex-1 p-3 justify-between min-h-[164px] active:opacity-90"
    >
      <View className="flex-1 items-center justify-center py-4">
        <AgroImagePlaceholderIcon size={34} />
      </View>

      <View className="flex-row items-center justify-between gap-1.5 mt-2">
        <Text
          numberOfLines={1}
          className="text-[12px] font-medium text-agro-ink flex-1"
        >
          {title}
        </Text>
        <View className="bg-agro-primary rounded-full px-2.5 py-1">
          <Text className="font-mono text-[10px] font-semibold text-white">
            {price}
          </Text>
        </View>
      </View>
    </Pressable>
  );
}
