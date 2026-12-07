import { router } from "expo-router";
import React from "react";
import { Alert, View } from "react-native";

import {
  AgroBottomNav,
  AgroHeader,
  AgroHelpCircleIcon,
  AgroLoginIcon,
  AgroMenuRow,
  AgroPinIcon,
  AgroSettingsIcon,
  AgroUserIcon,
  ScreenWrapper,
} from "@/components";

/**
 * Profile & Account Menu Screen displaying alternating olive-surface and white option cards.
 */
export default function ProfileScreen() {
  return (
    <ScreenWrapper
      header={<AgroHeader showProfileAction />}
      scrollable
      contentClassName="px-4 pt-5"
      flushFooter
      footer={<AgroBottomNav activeTab="profile" />}
    >
      <View className="gap-3.5">
        <AgroMenuRow
          title="My Profile"
          tone="surface"
          icon={<AgroUserIcon size={22} color="#11520B" circled />}
          onPress={() =>
            Alert.alert("My Profile", "Signed in as Kasun Perera (Farmer).")
          }
        />

        <AgroMenuRow
          title="Location"
          tone="white"
          icon={<AgroPinIcon size={21} color="#11520B" />}
          onPress={() =>
            Alert.alert("Location", "Current region: Dambulla, Central Province.")
          }
        />

        <AgroMenuRow
          title="Settings"
          tone="surface"
          icon={<AgroSettingsIcon size={21} color="#11520B" />}
          onPress={() => router.push("/language")}
        />

        <AgroMenuRow
          title="Help & Voice Guide"
          tone="white"
          icon={<AgroHelpCircleIcon size={21} color="#11520B" />}
          onPress={() =>
            Alert.alert(
              "Help & Voice Guide",
              "Speak naturally in Sinhala or English to list crops or search harvests."
            )
          }
        />

        <AgroMenuRow
          title="Login / Switch Account"
          tone="surface"
          icon={<AgroLoginIcon size={21} color="#11520B" />}
          onPress={() => router.push("/login")}
        />
      </View>
    </ScreenWrapper>
  );
}
