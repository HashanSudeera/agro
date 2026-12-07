import React from "react";
import { Text, TextInput, TextInputProps, View } from "react-native";

interface AgroInputProps extends TextInputProps {
  label: string;
  error?: string;
  containerClassName?: string;
}

/**
 * Reusable labeled input field styled with white surface and muted border from global.css.
 */
export function AgroInput({
  label,
  error,
  containerClassName = "",
  placeholderTextColor = "#767A6C",
  ...inputProps
}: AgroInputProps) {
  return (
    <View className={`w-full mb-3.5 ${containerClassName}`}>
      <Text className="text-sm font-semibold text-agro-ink mb-1.5">{label}</Text>
      <TextInput
        placeholderTextColor={placeholderTextColor}
        className={`agro-input-field ${
          error ? "border-red-600" : "border-agro-input-border"
        }`}
        {...inputProps}
      />
      {error ? (
        <Text className="text-xs text-red-700 mt-1">{error}</Text>
      ) : null}
    </View>
  );
}
