import React from "react";
import { Text, TextInput, TextInputProps, View } from "react-native";

interface AgroInputProps extends TextInputProps {
  label: string;
  leftIcon?: React.ReactNode;
  error?: string;
  containerClassName?: string;
}

/**
 * Reusable labeled input field styled with white surface and muted border from global.css.
 */
export function AgroInput({
  label,
  leftIcon,
  error,
  containerClassName = "",
  placeholderTextColor = "#767A6C",
  ...inputProps
}: AgroInputProps) {
  return (
    <View className={`w-full mb-3.5 ${containerClassName}`}>
      <Text className="text-sm font-semibold text-agro-ink mb-1.5">{label}</Text>
      {leftIcon ? (
        <View
          className={`w-full bg-white border rounded-xl px-4 flex-row items-center gap-2.5 ${
            error ? "border-red-600" : "border-agro-input-border"
          }`}
        >
          <View>{leftIcon}</View>
          <TextInput
            placeholderTextColor={placeholderTextColor}
            className="flex-1 py-3.5 text-base text-agro-ink"
            {...inputProps}
          />
        </View>
      ) : (
        <TextInput
          placeholderTextColor={placeholderTextColor}
          className={`agro-input-field ${
            error ? "border-red-600" : "border-agro-input-border"
          }`}
          {...inputProps}
        />
      )}
      {error ? (
        <Text className="text-xs text-red-700 mt-1">{error}</Text>
      ) : null}
    </View>
  );
}
