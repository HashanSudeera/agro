import { router, useLocalSearchParams } from "expo-router";
import React, { useState } from "react";
import { Alert, Pressable, Text, View } from "react-native";

import {
  AgroAlertTriangleIcon,
  AgroBottomNav,
  AgroButton,
  AgroHeader,
  AgroHeartIcon,
  AgroImagePlaceholderIcon,
  AgroPinIcon,
  AgroStarIcon,
  AgroVerifiedBadgeIcon,
  ScreenWrapper,
} from "@/components";

const THUMBNAILS = [0, 1, 2, 3, 4];

/**
 * Produce Detail Screen displaying hero image, organic badge, favorite toggle,
 * thumbnail strip, pricing/stock/harvest metadata, verified seller card, and contact actions.
 */
export default function ProductDetailScreen() {
  const params = useLocalSearchParams<{
    title?: string;
    price?: string;
    location?: string;
    stock?: string;
    harvestDate?: string;
  }>();

  const title = params.title ?? "Red Onions";
  const price = params.price ?? "380";
  const location = params.location ?? "Jaffna, Sri Lanka";
  const stock = params.stock ?? "450  kg";
  const harvestDate = params.harvestDate ?? "Oct 12, 2024";

  const [selectedThumb, setSelectedThumb] = useState(0);
  const [favorited, setFavorited] = useState(false);

  return (
    <ScreenWrapper
      header={<AgroHeader showBack showProfileAction />}
      scrollable
      contentClassName="px-4 pt-3.5"
      flushFooter
      footer={<AgroBottomNav activeTab="home" />}
    >
      {/* Hero Product Image Card */}
      <View className="agro-card w-full h-52 items-center justify-center relative overflow-hidden">
        <View className="absolute top-3 left-3 bg-agro-primary rounded-full px-3 py-1">
          <Text className="text-[11px] font-bold tracking-wider text-white">
            ORGANIC
          </Text>
        </View>

        <Pressable
          onPress={() => setFavorited((prev) => !prev)}
          accessibilityRole="button"
          accessibilityLabel={
            favorited ? "Remove from favorites" : "Save to favorites"
          }
          className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white items-center justify-center border border-agro-border/60 active:opacity-80"
        >
          <AgroHeartIcon
            size={18}
            color="#11520B"
            filled={favorited}
          />
        </Pressable>

        <AgroImagePlaceholderIcon size={44} />
      </View>

      {/* Thumbnail Gallery Strip */}
      <View className="flex-row gap-2.5 mt-3">
        {THUMBNAILS.map((index) => {
          const isSelected = selectedThumb === index;
          return (
            <Pressable
              key={index}
              onPress={() => setSelectedThumb(index)}
              accessibilityRole="button"
              accessibilityState={{ selected: isSelected }}
              accessibilityLabel={`Product image ${index + 1}`}
              className={`flex-1 h-14 rounded-xl bg-agro-surface items-center justify-center ${
                isSelected
                  ? "border-2 border-agro-primary"
                  : "border border-agro-border"
              } active:opacity-85`}
            >
              <AgroImagePlaceholderIcon size={18} />
            </Pressable>
          );
        })}
      </View>

      {/* Product Pricing & Harvest Details Card */}
      <View className="agro-card p-4 mt-3.5">
        <View className="flex-row items-start justify-between gap-3">
          <View className="flex-1">
            <Text className="agro-heading-serif text-2xl">{title}</Text>
            <View className="flex-row items-center gap-1 mt-1">
              <AgroPinIcon size={14} color="#11520B" />
              <Text className="text-sm text-agro-muted">{location}</Text>
            </View>
          </View>

          <View className="flex-row items-baseline gap-1 pt-0.5">
            <Text className="font-mono text-lg font-bold text-agro-primary">
              LKR {price}
            </Text>
            <Text className="text-xs text-agro-muted">/ kg</Text>
          </View>
        </View>

        <View className="border-t border-agro-border my-3.5" />

        <View className="flex-row items-center justify-between">
          <View>
            <Text className="text-xs text-agro-muted">Stock Available</Text>
            <Text className="text-base font-bold text-agro-ink mt-0.5">
              {stock}
            </Text>
          </View>

          <View className="items-end">
            <Text className="text-xs text-agro-muted">Harvest Date</Text>
            <Text className="text-base font-bold text-agro-ink mt-0.5">
              {harvestDate}
            </Text>
          </View>
        </View>
      </View>

      {/* Verified Seller Card */}
      <View className="agro-card-white p-3.5 mt-3.5 flex-row items-center gap-3.5">
        <View className="w-14 h-14 rounded-full bg-agro-surface border border-agro-primary items-center justify-center">
          <AgroImagePlaceholderIcon size={20} color="#11520B" />
        </View>

        <View className="flex-1">
          <View className="flex-row items-center gap-1.5">
            <Text className="text-base font-bold text-agro-ink">
              Sunil Perera
            </Text>
            <AgroVerifiedBadgeIcon size={16} />
          </View>

          <Text className="text-xs text-agro-muted mt-0.5">
            Master Cultivator since 1998
          </Text>

          <View className="flex-row items-center gap-1 mt-1">
            <View className="flex-row items-center gap-0.5">
              {[0, 1, 2, 3, 4].map((star) => (
                <AgroStarIcon key={star} size={13} color="#D59F22" />
              ))}
            </View>
            <Text className="text-xs text-agro-muted ml-1">
              (124 reviews)
            </Text>
          </View>
        </View>
      </View>

      {/* Report Listing Button */}
      <AgroButton
        label="Report"
        variant="danger"
        size="sm"
        leftIcon={<AgroAlertTriangleIcon size={15} color="#5C1A1A" />}
        onPress={() =>
          router.push({
            pathname: "/report",
            params: {
              title,
              price,
              location,
              seller: "Sunil Perera",
            },
          })
        }
        className="mt-3.5"
      />

      {/* Contact Action Buttons */}
      <View className="flex-row gap-2.5 mt-3">
        <View className="flex-1">
          <AgroButton
            label="Call"
            variant="primary"
            size="sm"
            onPress={() =>
              Alert.alert("Call Seller", "Calling Sunil Perera (+94 77 412 8890)...")
            }
          />
        </View>
        <View className="flex-1">
          <AgroButton
            label="Chat"
            variant="soft"
            size="sm"
            onPress={() =>
              router.push({
                pathname: "/chat",
                params: { name: "Sunil Perera" },
              })
            }
          />
        </View>
        <View className="flex-1">
          <AgroButton
            label="WhatsApp"
            variant="primary"
            size="sm"
            onPress={() =>
              Alert.alert(
                "WhatsApp",
                "Opening WhatsApp conversation with Sunil Perera..."
              )
            }
          />
        </View>
      </View>
    </ScreenWrapper>
  );
}
