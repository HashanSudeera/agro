import React from "react";
import { Pressable, Text, TextInput, View } from "react-native";

import { AgroSearchIcon } from "./AgroIcons";

export interface FilterChipItem {
  key: string;
  label: string;
}

interface AgroFilterBarProps {
  filters: FilterChipItem[];
  activeFilter?: string | null;
  onFilterPress: (key: string) => void;
  searchOpen: boolean;
  searchQuery: string;
  onSearchToggle: () => void;
  onSearchChange: (text: string) => void;
}

/**
 * Search toggle button + horizontal Location / Category / Sort filter pill bar.
 */
export function AgroFilterBar({
  filters,
  activeFilter,
  onFilterPress,
  searchOpen,
  searchQuery,
  onSearchToggle,
  onSearchChange,
}: AgroFilterBarProps) {
  return (
    <View className="w-full gap-2.5">
      <View className="flex-row items-center gap-2">
        <Pressable
          onPress={onSearchToggle}
          accessibilityRole="button"
          accessibilityLabel="Toggle search"
          className={`w-10 h-10 rounded-full border items-center justify-center ${
            searchOpen
              ? "bg-agro-primary border-agro-primary"
              : "bg-white border-agro-border"
          } active:opacity-80`}
        >
          <AgroSearchIcon
            size={17}
            color={searchOpen ? "#FFFFFF" : "#11520B"}
          />
        </Pressable>

        {filters.map((filter) => {
          const isSelected = activeFilter === filter.key;
          return (
            <Pressable
              key={filter.key}
              onPress={() => onFilterPress(filter.key)}
              accessibilityRole="button"
              accessibilityState={{ selected: isSelected }}
              accessibilityLabel={`Filter by ${filter.label}`}
              className={`rounded-full border px-4 py-2 items-center justify-center ${
                isSelected
                  ? "bg-agro-primary border-agro-primary"
                  : "bg-white border-agro-border"
              } active:opacity-85`}
            >
              <Text
                className={`text-sm font-medium ${
                  isSelected ? "text-white" : "text-agro-ink"
                }`}
              >
                {filter.label}
              </Text>
            </Pressable>
          );
        })}
      </View>

      {searchOpen ? (
        <View className="flex-row items-center bg-white border border-agro-input-border rounded-full px-4 py-2 gap-2">
          <AgroSearchIcon size={16} color="#767A6C" />
          <TextInput
            value={searchQuery}
            onChangeText={onSearchChange}
            placeholder="Search fresh crops, rice, spices..."
            placeholderTextColor="#767A6C"
            autoFocus
            className="flex-1 text-sm text-agro-ink py-0.5"
          />
        </View>
      ) : null}
    </View>
  );
}
