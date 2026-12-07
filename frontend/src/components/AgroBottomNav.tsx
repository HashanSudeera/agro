import { router } from "expo-router";
import React from "react";
import { Pressable, Text, View } from "react-native";

import { useUserRole, type UserRole } from "@/context/RoleContext";

import {
  AgroBellIcon,
  AgroChatIcon,
  AgroHomeIcon,
  AgroSearchIcon,
  AgroStoreIcon,
  AgroUserIcon,
} from "./AgroIcons";

export type BottomNavTab =
  | "search"
  | "alerts"
  | "gig"
  | "home"
  | "chat"
  | "profile";

interface AgroBottomNavProps {
  /** Override the active role nav; defaults to the shared UserRole context. */
  role?: UserRole;
  activeTab: BottomNavTab;
  onSearchPress?: () => void;
}

interface TabItemConfig {
  key: BottomNavTab;
  label: string;
  route: "/alerts" | "/marketplace" | "/home" | "/chats" | "/profile";
}

const FARMER_TABS: TabItemConfig[] = [
  { key: "alerts", label: "Alerts", route: "/alerts" },
  { key: "gig", label: "Gig", route: "/marketplace" },
  { key: "home", label: "Home", route: "/home" },
  { key: "chat", label: "Chat", route: "/chats" },
  { key: "profile", label: "Profile", route: "/profile" },
];

const BUYER_TABS: TabItemConfig[] = [
  { key: "search", label: "Search", route: "/home" },
  { key: "home", label: "Home", route: "/home" },
  { key: "chat", label: "Chat", route: "/chats" },
  { key: "profile", label: "Profile", route: "/profile" },
];

function renderTabIcon(tab: BottomNavTab, active: boolean) {
  const color = active ? "#FFFFFF" : "#1C2218";
  switch (tab) {
    case "search":
      return <AgroSearchIcon size={18} color={color} />;
    case "alerts":
      return <AgroBellIcon size={18} color={color} filled={active} />;
    case "gig":
      return <AgroStoreIcon size={18} color={color} />;
    case "home":
      return <AgroHomeIcon size={18} color={color} filled={active} />;
    case "chat":
      return <AgroChatIcon size={18} color={color} filled={active} />;
    case "profile":
      return <AgroUserIcon size={18} color={color} filled={active} />;
  }
}

/**
 * Common bottom navigation bar shared across Farmer and Buyer flows:
 * - Farmer: Alerts, Gig, Home, Chat, Profile
 * - Buyer:  Search, Home, Chat, Profile
 */
export function AgroBottomNav({
  role: roleProp,
  activeTab,
  onSearchPress,
}: AgroBottomNavProps) {
  const { role: contextRole } = useUserRole();
  const activeRole = roleProp ?? contextRole;
  const tabs = activeRole === "farmer" ? FARMER_TABS : BUYER_TABS;

  return (
    <View className="agro-bottom-nav">
      <View className="w-full max-w-md flex-row items-center justify-around">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.key;
          return (
            <Pressable
              key={tab.key}
              onPress={() => {
                if (tab.key === "search") {
                  if (onSearchPress) {
                    onSearchPress();
                  } else {
                    router.push({
                      pathname: "/home",
                      params: { search: "1" },
                    });
                  }
                  return;
                }
                if (!isActive) {
                  router.push(tab.route);
                }
              }}
              accessibilityRole="tab"
              accessibilityState={{ selected: isActive }}
              accessibilityLabel={tab.label}
              className={`items-center justify-center rounded-2xl py-1.5 ${
                isActive
                  ? "bg-agro-primary px-5 min-w-[74px]"
                  : "px-3 min-w-[56px] active:opacity-70"
              }`}
            >
              {renderTabIcon(tab.key, isActive)}
              <Text
                className={`text-[11px] mt-0.5 ${
                  isActive
                    ? "font-semibold text-white"
                    : "font-medium text-agro-ink"
                }`}
              >
                {tab.label}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}
