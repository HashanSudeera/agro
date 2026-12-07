import { Bell, Home, MessageSquare, Store, User } from "lucide-react-native";
import React from "react";
import { Pressable, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export type FarmerTabKey = "alerts" | "gig" | "home" | "chat" | "profile";

interface FarmerBottomNavProps {
  activeTab: FarmerTabKey;
  onTabPress?: (tab: FarmerTabKey) => void;
}

const NAV_ITEMS: {
  key: FarmerTabKey;
  label: string;
  Icon: typeof Bell;
}[] = [
  { key: "alerts", label: "Alerts", Icon: Bell },
  { key: "gig", label: "Gig", Icon: Store },
  { key: "home", label: "Home", Icon: Home },
  { key: "chat", label: "Chat", Icon: MessageSquare },
  { key: "profile", label: "Profile", Icon: User },
];

/**
 * Shared Farmer bottom navigation bar matching Screen 07 & Screen 08.
 */
export function FarmerBottomNav({
  activeTab,
  onTabPress,
}: FarmerBottomNavProps) {
  return (
    <SafeAreaView
      edges={["bottom"]}
      className="w-full bg-agro-surface border-t border-agro-border"
    >
      <View className="w-full max-w-md self-center flex-row items-center justify-around px-2 py-2">
        {NAV_ITEMS.map(({ key, label, Icon }) => {
          const isActive = activeTab === key;
          return (
            <Pressable
              key={key}
              onPress={() => onTabPress?.(key)}
              accessibilityRole="tab"
              accessibilityState={{ selected: isActive }}
              accessibilityLabel={label}
              className={`items-center justify-center min-w-[60px] py-1.5 px-3 rounded-2xl ${
                isActive ? "bg-agro-primary" : "bg-transparent"
              } active:opacity-80`}
            >
              <Icon
                size={20}
                color={isActive ? "#FFFFFF" : "#4A4E3D"}
                strokeWidth={2}
              />
              <Text
                className={`text-[11px] mt-1 ${
                  isActive
                    ? "font-semibold text-white"
                    : "font-medium text-agro-muted"
                }`}
              >
                {label}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </SafeAreaView>
  );
}
