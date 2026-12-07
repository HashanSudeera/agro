import React from "react";
import { Text, View } from "react-native";

import { AgroCheckDoubleIcon } from "./AgroIcons";

interface AgroChatBubbleProps {
  sender?: string;
  text: string;
  timestamp: string;
  isOutgoing: boolean;
  read?: boolean;
}

/**
 * Negotiation chat bubble supporting white incoming bubbles with sender name
 * and forest-green outgoing bubbles with delivery checkmarks.
 */
export function AgroChatBubble({
  sender,
  text,
  timestamp,
  isOutgoing,
  read = false,
}: AgroChatBubbleProps) {
  return (
    <View
      className={`w-full mb-3.5 ${isOutgoing ? "items-end" : "items-start"}`}
    >
      {!isOutgoing && sender ? (
        <Text className="text-xs font-semibold text-agro-primary mb-1 ml-1">
          {sender}
        </Text>
      ) : null}

      <View
        className={`max-w-[84%] rounded-2xl px-4 py-3 ${
          isOutgoing
            ? "bg-agro-primary"
            : "bg-white border border-agro-border"
        }`}
      >
        <Text
          className={`text-[15px] leading-6 ${
            isOutgoing ? "text-white" : "text-agro-ink"
          }`}
        >
          {text}
        </Text>
      </View>

      <View className="flex-row items-center gap-1 mt-1 px-1">
        <Text className="font-mono text-[11px] text-agro-muted">
          {timestamp}
        </Text>
        {isOutgoing && read ? <AgroCheckDoubleIcon color="#468921" /> : null}
      </View>
    </View>
  );
}
