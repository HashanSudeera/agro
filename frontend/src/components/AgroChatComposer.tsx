import React from "react";
import { Pressable, TextInput, View } from "react-native";

import {
  AgroCloseIcon,
  AgroMicIcon,
  AgroPlusIcon,
  AgroSendIcon,
  AgroSmileIcon,
} from "./AgroIcons";

interface AgroChatComposerProps {
  value: string;
  onChangeText: (text: string) => void;
  onSend: () => void;
  attachOpen?: boolean;
  onAttachPress?: () => void;
  onMicPress?: () => void;
  onEmojiPress?: () => void;
  placeholder?: string;
}

/**
 * Chat input toolbar with circular attachment toggle button, mic/emoji pill input, and green send button.
 */
export function AgroChatComposer({
  value,
  onChangeText,
  onSend,
  attachOpen = false,
  onAttachPress,
  onMicPress,
  onEmojiPress,
  placeholder = "Type message or counter-offer..",
}: AgroChatComposerProps) {
  return (
    <View className="w-full border-t border-agro-border bg-agro-cream px-3 py-2.5">
      <View className="w-full max-w-md self-center flex-row items-center gap-2">
        <Pressable
          onPress={onAttachPress}
          accessibilityRole="button"
          accessibilityState={{ expanded: attachOpen }}
          accessibilityLabel={
            attachOpen ? "Close sharing options" : "Open sharing options"
          }
          className={`w-10 h-10 rounded-full border items-center justify-center active:opacity-80 ${
            attachOpen
              ? "bg-agro-primary border-agro-primary"
              : "bg-agro-surface border-agro-border"
          }`}
        >
          {attachOpen ? (
            <AgroCloseIcon size={16} color="#FFFFFF" />
          ) : (
            <AgroPlusIcon size={16} color="#11520B" />
          )}
        </Pressable>

        <View className="flex-1 flex-row items-center bg-white border border-agro-input-border rounded-full px-3 py-2 gap-2">
          <Pressable
            onPress={onMicPress}
            hitSlop={8}
            accessibilityRole="button"
            accessibilityLabel="Voice message"
            className="active:opacity-70"
          >
            <AgroMicIcon size={18} color="#11520B" />
          </Pressable>

          <TextInput
            value={value}
            onChangeText={onChangeText}
            placeholder={placeholder}
            placeholderTextColor="#767A6C"
            returnKeyType="send"
            onSubmitEditing={onSend}
            className="flex-1 text-sm text-agro-ink py-0"
          />

          <Pressable
            onPress={onEmojiPress}
            hitSlop={8}
            accessibilityRole="button"
            accessibilityLabel="Insert emoji"
            className="active:opacity-70"
          >
            <AgroSmileIcon size={18} color="#767A6C" />
          </Pressable>
        </View>

        <Pressable
          onPress={onSend}
          accessibilityRole="button"
          accessibilityLabel="Send message"
          className="w-10 h-10 rounded-full bg-agro-primary items-center justify-center active:bg-agro-primary-hover"
        >
          <AgroSendIcon size={15} color="#FFFFFF" />
        </Pressable>
      </View>
    </View>
  );
}
