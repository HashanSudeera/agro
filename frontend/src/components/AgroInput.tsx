import React from "react";
import { Text, TextInput, TextInputProps, View } from "react-native";

interface AgroInputProps extends TextInputProps {
<<<<<<< HEAD
  label: string;
  leftIcon?: React.ReactNode;
=======
  label?: string;
>>>>>>> origin/main
  error?: string;
  leftIcon?: React.ReactNode;
  containerClassName?: string;
  inputContainerClassName?: string;
  inputClassName?: string;
}

/**
 * Reusable labeled input field styled with white surface and muted border from global.css.
 */
export function AgroInput({
  label,
  leftIcon,
  error,
  leftIcon,
  containerClassName = "",
  inputContainerClassName = "",
  inputClassName = "",
  placeholderTextColor = "#767A6C",
  multiline = false,
  ...inputProps
}: AgroInputProps) {
  return (
    <View className={`w-full mb-3.5 ${containerClassName}`}>
<<<<<<< HEAD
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
=======
      {label ? (
        <Text className="text-sm font-semibold text-agro-ink mb-1.5">
          {label}
        </Text>
      ) : null}
      <View
        className={`w-full bg-white border rounded-xl px-4 flex-row ${
          multiline ? "items-start py-3" : "items-center py-3"
        } ${error ? "border-red-600" : "border-agro-input-border"} ${inputContainerClassName}`}
      >
        {leftIcon ? <View className="mr-2.5 mt-0.5">{leftIcon}</View> : null}
        <TextInput
          placeholderTextColor={placeholderTextColor}
          multiline={multiline}
          textAlignVertical={multiline ? "top" : "center"}
          className={`flex-1 text-base text-agro-ink py-0 ${inputClassName}`}
          {...inputProps}
        />
      </View>
>>>>>>> origin/main
      {error ? (
        <Text className="text-xs text-red-700 mt-1">{error}</Text>
      ) : null}
    </View>
  );
}
