import React from "react";
import { ActivityIndicator, Pressable, Text, View } from "react-native";

type ButtonVariant = "primary" | "secondary" | "outline";

interface AgroButtonProps {
  label: string;
  onPress?: () => void;
  variant?: ButtonVariant;
  leftIcon?: React.ReactNode;
  disabled?: boolean;
  loading?: boolean;
  className?: string;
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary: "agro-btn-primary",
  secondary: "agro-btn-secondary",
  outline: "agro-btn-outline",
};

const LABEL_CLASSES: Record<ButtonVariant, string> = {
  primary: "text-white text-base font-semibold tracking-wide",
  secondary: "text-agro-ink text-base font-medium",
  outline: "text-agro-ink text-base font-medium",
};

/**
 * Reusable Agro action button with consistent theme variants and pressed states.
 */
export function AgroButton({
  label,
  onPress,
  variant = "primary",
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
      className={`${VARIANT_CLASSES[variant]} ${
        isDisabled ? "opacity-60" : ""
      } ${className}`}
    >
      {loading ? (
        <ActivityIndicator
          color={variant === "primary" ? "#FFFFFF" : "#11520B"}
          size="small"
        />
      ) : (
        <View className="flex-row items-center justify-center gap-2.5">
          {leftIcon ? <View>{leftIcon}</View> : null}
          <Text className={LABEL_CLASSES[variant]}>{label}</Text>
        </View>
      )}
    </Pressable>
  );
}
