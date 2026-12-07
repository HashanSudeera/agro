import { router } from "expo-router";
import React from "react";
import { View } from "react-native";

import {
  AgroBottomNav,
  AgroHeader,
  AgroThreadRow,
  ScreenWrapper,
} from "@/components";

interface ChatPreview {
  id: string;
  name: string;
  lastMessage: string;
  timestamp: string;
  unread?: boolean;
}

const CONVERSATIONS: ChatPreview[] = [
  {
    id: "kasun-perera",
    name: "Kasun Perera",
    lastMessage: "Let's meet at 435 LKR/kg.",
    timestamp: "10:30 AM",
    unread: true,
  },
  {
    id: "anil-silva",
    name: "Anil Silva",
    lastMessage: "Is the price negotiable for 200 kg?",
    timestamp: "10:12 AM",
  },
  {
    id: "priya-sharma",
    name: "Priya Sharma",
    lastMessage: "Are you saying the option of delivery is available?",
    timestamp: "9:45 AM",
  },
  {
    id: "arjuna-perera",
    name: "Arjuna Perera",
    lastMessage: "Fresh Suwandel paddy batch is packed and ready.",
    timestamp: "Yesterday",
  },
  {
    id: "nadeesha-fernando",
    name: "Nadeesha Fernando",
    lastMessage: "Can you send 80 kg of carrots to Kandy tomorrow?",
    timestamp: "Yesterday",
  },
];

/**
 * Chats Inbox Screen listing active farmer/buyer negotiation threads.
 */
export default function ChatsScreen() {
  return (
    <ScreenWrapper
      header={<AgroHeader showProfileAction />}
      scrollable
      contentClassName="pb-4"
      flushFooter
      footer={<AgroBottomNav activeTab="chat" />}
    >
      <View className="w-full">
        {CONVERSATIONS.map((chat) => (
          <AgroThreadRow
            key={chat.id}
            title={chat.name}
            preview={chat.lastMessage}
            timestamp={chat.timestamp}
            highlighted={Boolean(chat.unread)}
            onPress={() =>
              router.push({
                pathname: "/chat",
                params: { name: chat.name },
              })
            }
          />
        ))}
      </View>
    </ScreenWrapper>
  );
}
