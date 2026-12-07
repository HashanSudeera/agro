import { router } from "expo-router";
import { ArrowLeft } from "lucide-react-native";
import React from "react";
import { Pressable, Text, View } from "react-native";

import {
  AgroArrowLeftIcon,
  AgroBackChevronIcon,
  AgroImagePlaceholderIcon,
  AgroPencilIcon,
} from "./AgroIcons";

interface AgroHeaderProps {
  variant?: "brand" | "back";
  title?: string;
  showBack?: boolean;
  showProfileAction?: boolean;
  rightVariant?: "profile" | "edit";
  onBack?: () => void;
<<<<<<< HEAD
  showLeftBackArrow?: boolean;
  rightSlot?: React.ReactNode;
=======
  onProfilePress?: () => void;
>>>>>>> origin/main
}

/**
 * Top navigation header supporting the olive-cream Agro wordmark bar
<<<<<<< HEAD
 * (with optional left back arrow and right action slot) and the minimal "< Back" bar.
=======
 * (with optional back arrow and circular profile or edit action button)
 * and the minimal "< Back" bar used on registration screens.
>>>>>>> origin/main
 */
export function AgroHeader({
  variant = "brand",
  title = "Agro",
  showBack = false,
  showProfileAction = false,
  rightVariant = "profile",
  onBack,
<<<<<<< HEAD
  showLeftBackArrow = false,
  rightSlot,
=======
  onProfilePress,
>>>>>>> origin/main
}: AgroHeaderProps) {
  const handleBack = () => {
    if (onBack) {
      onBack();
      return;
    }
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace("/home");
    }
  };

  if (variant === "back") {
    return (
      <View className="w-full max-w-md self-center px-5 pt-3 pb-1">
        <Pressable
          onPress={handleBack}
          hitSlop={10}
          accessibilityRole="button"
          accessibilityLabel="Go back"
          className="flex-row items-center self-start gap-1 py-1.5 active:opacity-70"
        >
          <AgroBackChevronIcon size={18} />
          <Text className="text-base font-medium text-agro-primary">Back</Text>
        </Pressable>
      </View>
    );
  }

  const isEditAction = rightVariant === "edit";

  return (
    <View className="agro-header-bar">
<<<<<<< HEAD
      <View className="w-full max-w-md self-center flex-row items-center justify-between">
        <View className="w-10 items-start justify-center">
          {showLeftBackArrow ? (
            <Pressable
              onPress={onBack}
              hitSlop={10}
              accessibilityRole="button"
              accessibilityLabel="Back to Farmer Home"
              className="p-1 active:opacity-70"
            >
              <ArrowLeft size={20} color="#144D14" strokeWidth={2.2} />
            </Pressable>
          ) : null}
        </View>

        <Text className="agro-brand-title">{title}</Text>

        <View className="w-10 items-end justify-center">{rightSlot}</View>
=======
      <View className="w-10 items-start justify-center">
        {showBack ? (
          <Pressable
            onPress={handleBack}
            hitSlop={10}
            accessibilityRole="button"
            accessibilityLabel="Go back"
            className="w-9 h-9 items-center justify-center rounded-full active:opacity-70"
          >
            <AgroArrowLeftIcon size={18} color="#11520B" />
          </Pressable>
        ) : null}
      </View>

      <Text className="agro-brand-title">{title}</Text>

      <View className="w-10 items-end justify-center">
        {showProfileAction ? (
          <Pressable
            onPress={
              onProfilePress ??
              (() =>
                router.push(isEditAction ? "/edit-profile" : "/profile"))
            }
            hitSlop={8}
            accessibilityRole="button"
            accessibilityLabel={
              isEditAction ? "Edit profile" : "Open profile menu"
            }
            className={`w-9 h-9 rounded-full items-center justify-center active:opacity-80 ${
              isEditAction
                ? "bg-agro-primary"
                : "border border-agro-primary bg-agro-surface-alt"
            }`}
          >
            {isEditAction ? (
              <AgroPencilIcon size={16} color="#FFFFFF" />
            ) : (
              <AgroImagePlaceholderIcon size={15} color="#11520B" />
            )}
          </Pressable>
        ) : null}
>>>>>>> origin/main
      </View>
    </View>
  );
}
