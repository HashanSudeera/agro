import { router } from "expo-router";
import React from "react";
import { Pressable, Text, View } from "react-native";

import {
  AgroBellIcon,
  AgroButton,
  AgroHeader,
  AgroImagePlaceholderIcon,
  AgroListEditIcon,
  AgroMicIcon,
  ScreenWrapper,
} from "@/components";

/**
 * Farmer Home / Dashboard Screen reached after completing or skipping the Agro Guide.
 */
export default function FarmerDashboardScreen() {
  return (
    <ScreenWrapper
      header={<AgroHeader title="Agro" />}
      scrollable
      contentClassName="px-5 pt-6 pb-8"
    >
      <View className="flex-row items-center justify-between mb-6">
        <View className="flex-1 pr-3">
          <Text className="agro-heading-serif text-2xl">
            Farmer Dashboard
          </Text>
          <Text className="text-sm text-agro-muted mt-1">
            Manage your harvests, track approvals, and talk with buyers.
          </Text>
        </View>

        <Pressable
          onPress={() => router.push("/farmer/guide")}
          accessibilityRole="button"
          accessibilityLabel="Open Agro Guide"
          className="rounded-full bg-agro-surface border border-agro-border px-3.5 py-2 active:opacity-80"
        >
          <Text className="text-xs font-semibold text-agro-primary">
            Agro Guide
          </Text>
        </Pressable>
      </View>

      {/* Quick Listing Actions */}
      <View className="agro-card p-5 mb-5">
        <Text className="text-sm font-semibold text-agro-ink mb-3">
          List a New Harvest
        </Text>

        <View className="gap-3">
          <AgroButton
            label="Speak to List Harvest"
            variant="primary"
            leftIcon={<AgroMicIcon size={16} color="#FFFFFF" />}
            onPress={() => {}}
          />

          <Pressable
            onPress={() => {}}
            accessibilityRole="button"
            className="w-full rounded-2xl bg-white border border-agro-primary py-3.5 px-4 flex-row items-center justify-center gap-2.5 active:opacity-85"
          >
            <AgroListEditIcon size={18} />
            <Text className="text-base font-semibold text-agro-primary">
              Post AD Manually
            </Text>
          </Pressable>
        </View>
      </View>

      {/* Active Harvest Listings Preview */}
      <Text className="text-sm font-semibold text-agro-ink mb-2.5">
        Active Listings
      </Text>

      <View className="bg-white rounded-3xl border border-agro-border p-4">
        <View className="flex-row items-center justify-between gap-3">
          <View className="w-14 h-14 rounded-2xl bg-agro-surface items-center justify-center">
            <AgroImagePlaceholderIcon size={24} />
          </View>

          <View className="flex-1">
            <Text className="text-base font-bold text-agro-ink">Red Onions</Text>
            <Text className="text-xs font-medium text-agro-primary mt-0.5">
              LKR 380 / kg
            </Text>
          </View>

          <View className="rounded-full bg-[#B9F4B1] px-3 py-1">
            <Text className="text-[11px] font-semibold text-agro-primary">
              Approved
            </Text>
          </View>
        </View>

        <View className="mt-4 bg-agro-surface rounded-xl px-3.5 py-2.5 flex-row items-center gap-2.5">
          <AgroBellIcon size={15} />
          <Text className="text-xs font-medium text-agro-ink">
            Listing #2541 is now live!
          </Text>
        </View>
      </View>
    </ScreenWrapper>
  );
}
