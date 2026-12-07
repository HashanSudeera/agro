import React from "react";
import { ActivityIndicator, Pressable, Text, View } from "react-native";

type ButtonVariant =
  | "primary"
  | "soft"
  | "secondary"
  | "outline"
  | "danger"
  | "destructive";
type ButtonSize = "md" | "sm";

interface AgroButtonProps {
  label: string;
  onPress?: () => void;
  variant?: ButtonVariant;
  size?: ButtonSize;
  leftIcon?: React.ReactNode;
  disabled?: boolean;
  loading?: boolean;
  className?: string;
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary: "agro-btn-primary active:bg-agro-primary-hover",
  soft: "w-full bg-agro-primary-soft rounded-2xl py-3.5 px-5 flex-row items-center justify-center active:bg-agro-primary",
  secondary: "agro-btn-secondary active:bg-agro-surface-alt",
  outline: "agro-btn-outline active:bg-agro-surface-alt",
  danger: "agro-btn-danger active:opacity-80",
  destructive:
    "w-full bg-red-700 rounded-2xl py-3.5 px-5 flex-row items-center justify-center active:bg-red-800",
};

const LABEL_CLASSES: Record<ButtonVariant, string> = {
  primary: "text-white text-base font-semibold tracking-wide",
  soft: "text-white text-base font-semibold tracking-wide",
  secondary: "text-agro-ink text-base font-medium",
  outline: "text-agro-ink text-base font-medium",
  danger: "text-agro-danger-text text-sm font-semibold",
  destructive: "text-white text-base font-semibold tracking-wide",
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  md: "",
  sm: "py-3 px-3 rounded-2xl",
};

/**
 * Reusable Agro action button with consistent theme variants, sizes, and pressed states.
 */
export function AgroButton({
  label,
  onPress,
  variant = "primary",
  size = "md",
  leftIcon,
  disabled = false,
  loading = false,
  className = "",
}: AgroButtonProps) {
  const isDisabled = disabled || loading;

  return (
    <Pressable
      onPress={onPress}
      disabled={isDisabled}
      accessibilityRole="button"
      accessibilityLabel={label}
      className={`${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${
        isDisabled ? "opacity-60" : ""
      } ${className}`}
    >
      {loading ? (
        <ActivityIndicator
          color={
            variant === "primary" ||
            variant === "soft" ||
            variant === "destructive"
              ? "#FFFFFF"
              : "#11520B"
          }
          size="small"
        />
      ) : (
        <View className="flex-row items-center justify-center gap-2">
          {leftIcon ? <View>{leftIcon}</View> : null}
          <Text className={LABEL_CLASSES[variant]}>{label}</Text>
        </View>
      )}
    </Pressable>
  );
}
