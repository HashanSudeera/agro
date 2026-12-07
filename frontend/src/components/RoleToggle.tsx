import React from "react";
import { Pressable, Text, View } from "react-native";

import type { UserRole } from "@/context/RoleContext";

export type { UserRole };

interface RoleToggleProps {
  value: UserRole;
  onChange: (role: UserRole) => void;
}

const ROLE_OPTIONS: { key: UserRole; label: string }[] = [
  { key: "farmer", label: "Farmer" },
  { key: "buyer", label: "Buyer" },
];

/**
 * Segmented Farmer / Buyer role switcher used on the Register screen.
 */
export function RoleToggle({ value, onChange }: RoleToggleProps) {
  return (
    <View className="w-full max-w-[270px] self-center flex-row rounded-xl border border-agro-border overflow-hidden bg-agro-surface">
      {ROLE_OPTIONS.map((option) => {
        const isActive = value === option.key;
        return (
          <Pressable
            key={option.key}
            onPress={() => onChange(option.key)}
            accessibilityRole="tab"
            accessibilityState={{ selected: isActive }}
            className={`flex-1 py-2.5 items-center justify-center ${
              isActive ? "bg-agro-primary" : "bg-agro-surface"
            }`}
          >
            <Text
              className={`text-sm font-semibold ${
                isActive ? "text-white" : "text-agro-ink"
              }`}
            >
              {option.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}
