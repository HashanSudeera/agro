import { useLocalSearchParams } from "expo-router";
import React, { useState } from "react";
import { Alert, Pressable, Text, View } from "react-native";

import {
  AgroBottomNav,
  AgroChatAttachmentMenu,
  AgroChatBubble,
  AgroChatComposer,
  AgroHeader,
  AgroStarIcon,
  ScreenWrapper,
  type AttachmentOptionKey,
} from "@/components";

interface ChatMessage {
  id: string;
  sender?: string;
  text: string;
  timestamp: string;
  isOutgoing: boolean;
  read?: boolean;
}

const ATTACHMENT_MESSAGES: Record<AttachmentOptionKey, string> = {
  files: "Shared File: Harvest_Quality_Certificate.pdf",
  images: "Shared Image: Fresh_Harvest_Batch.jpg",
  camera: "Captured Photo: Crop_Sample_Today.jpg",
  location: "Shared Location: Dambulla Farm, Central Province",
  listing: "Shared Listing: Red Onions (LKR 380 / kg)",
  offer: "Counter-Offer Sent: 430 LKR/kg for 100 kg",
  contact: "Shared Contact: +94 77 123 4567",
};

/**
 * Chat Negotiation Thread Screen with "Rate Seller" banner,
 * incoming/outgoing offer bubbles, attachment popup menu, and message composer.
 */
export default function ChatThreadScreen() {
  const { name } = useLocalSearchParams<{ name?: string }>();
  const partnerName = name ?? "Kasun Perera";

  const [draft, setDraft] = useState("");
  const [attachMenuOpen, setAttachMenuOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "msg-1",
      sender: partnerName,
      text: "The initial offer for 50kg is 450 LKR/kg. This price includes premium sorting and farm-to-door delivery within the Colombo district.",
      timestamp: "10:15 AM",
      isOutgoing: false,
    },
    {
      id: "msg-2",
      text: "Can we do 420 LKR/kg? I'll take 100kg if we can lock in this price for bi-weekly deliveries over the next quarter.",
      timestamp: "10:20 AM",
      isOutgoing: true,
      read: true,
    },
    {
      id: "msg-3",
      sender: partnerName,
      text: "For 100kg bi-weekly orders, I can meet you at 435 LKR/kg with morning dispatch included.",
      timestamp: "10:30 AM",
      isOutgoing: false,
    },
  ]);

  const appendOutgoingMessage = (text: string) => {
    setMessages((prev) => [
      ...prev,
      {
        id: `msg-${Date.now()}`,
        text,
        timestamp: "Just now",
        isOutgoing: true,
        read: false,
      },
    ]);
  };

  const handleSend = () => {
    const trimmed = draft.trim();
    if (!trimmed) return;
    appendOutgoingMessage(trimmed);
    setDraft("");
    setAttachMenuOpen(false);
  };

  const handleSelectAttachment = (option: AttachmentOptionKey) => {
    setAttachMenuOpen(false);
    appendOutgoingMessage(ATTACHMENT_MESSAGES[option]);
  };

  return (
    <ScreenWrapper
      header={<AgroHeader showBack showProfileAction />}
      scrollable
      contentClassName="px-4 pt-3 pb-4"
      flushFooter
      footer={
        <View>
          <AgroChatAttachmentMenu
            visible={attachMenuOpen}
            onSelect={handleSelectAttachment}
            onClose={() => setAttachMenuOpen(false)}
          />
          <AgroChatComposer
            value={draft}
            onChangeText={setDraft}
            onSend={handleSend}
            attachOpen={attachMenuOpen}
            onAttachPress={() => setAttachMenuOpen((prev) => !prev)}
            onMicPress={() => {
              setAttachMenuOpen(false);
              Alert.alert("Voice Input", "Speak your message or counter-offer.");
            }}
            onEmojiPress={() => {
              setAttachMenuOpen(false);
              setDraft((prev) => `${prev} 👍`);
            }}
          />
          <AgroBottomNav activeTab="chat" />
        </View>
      }
    >
      {/* Rate Seller Pill Banner */}
      <Pressable
        onPress={() => {
          setAttachMenuOpen(false);
          Alert.alert("Rate Seller", `Leave a rating for ${partnerName}.`);
        }}
        accessibilityRole="button"
        accessibilityLabel="Rate Seller"
        className="w-full bg-agro-primary-soft rounded-full py-2.5 px-4 flex-row items-center justify-center gap-2 mb-4 active:bg-agro-primary"
      >
        <AgroStarIcon size={15} color="#FFFFFF" />
        <Text className="text-sm font-semibold text-white">Rate Seller</Text>
      </Pressable>

      {/* Message History (tapping closes attachment menu if open) */}
      <Pressable
        onPress={() => {
          if (attachMenuOpen) setAttachMenuOpen(false);
        }}
        className="flex-1"
      >
        {messages.map((message) => (
          <AgroChatBubble
            key={message.id}
            sender={message.sender}
            text={message.text}
            timestamp={message.timestamp}
            isOutgoing={message.isOutgoing}
            read={message.read}
          />
        ))}
      </Pressable>
    </ScreenWrapper>
  );
}
