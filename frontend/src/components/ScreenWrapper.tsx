import React from "react";
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

interface ScreenWrapperProps {
  children: React.ReactNode;
  header?: React.ReactNode;
  footer?: React.ReactNode;
  flushFooter?: boolean;
  scrollable?: boolean;
  contentClassName?: string;
}

/**
 * Shared screen layout shell using the Agro cream canvas, safe-area insets,
 * optional sticky header/footer, and responsive max-width centering for web & mobile.
 */
export function ScreenWrapper({
  children,
  header,
  footer,
  flushFooter = false,
  scrollable = false,
  contentClassName = "",
}: ScreenWrapperProps) {
  const body = scrollable ? (
    <ScrollView
      className="flex-1"
      contentContainerClassName={`flex-grow pb-6 ${contentClassName}`}
      keyboardShouldPersistTaps="handled"
      showsVerticalScrollIndicator={false}
    >
      <View className="w-full max-w-md self-center flex-1">{children}</View>
    </ScrollView>
  ) : (
    <View className={`flex-1 w-full max-w-md self-center ${contentClassName}`}>
      {children}
    </View>
  );

  return (
    <SafeAreaView className="agro-screen" edges={["top", "bottom"]}>
      {header}
      <KeyboardAvoidingView
        className="flex-1"
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        {body}
      </KeyboardAvoidingView>
      {footer ? (
        flushFooter ? (
          <View className="w-full">{footer}</View>
        ) : (
          <View className="w-full border-t border-agro-border/60 bg-agro-cream px-5 pt-3 pb-4">
            <View className="w-full max-w-md self-center">{footer}</View>
          </View>
        )
      ) : null}
    </SafeAreaView>
  );
}
