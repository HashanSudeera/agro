import React from "react";
import { Pressable, Text, View } from "react-native";

import {
  AgroCameraIcon,
  AgroCloseIcon,
  AgroFileIcon,
  AgroImagePlaceholderIcon,
  AgroPackageIcon,
  AgroPhoneIcon,
  AgroPinIcon,
  AgroTagIcon,
} from "./AgroIcons";

export type AttachmentOptionKey =
  | "files"
  | "images"
  | "camera"
  | "location"
  | "listing"
  | "offer"
  | "contact";

interface AttachmentOption {
  key: AttachmentOptionKey;
  label: string;
  subtitle: string;
  icon: React.ReactNode;
}

const ATTACHMENT_OPTIONS: AttachmentOption[] = [
  {
    key: "files",
    label: "Files",
    subtitle: "PDF, invoice, quality cert",
    icon: <AgroFileIcon size={18} color="#11520B" />,
  },
  {
    key: "images",
    label: "Images",
    subtitle: "Photos from gallery",
    icon: <AgroImagePlaceholderIcon size={18} color="#11520B" />,
  },
  {
    key: "camera",
    label: "Camera",
    subtitle: "Take harvest photo",
    icon: <AgroCameraIcon size={18} color="#11520B" />,
  },
  {
    key: "location",
    label: "Location",
    subtitle: "Farm or drop-off pin",
    icon: <AgroPinIcon size={18} color="#11520B" />,
  },
];

interface AgroChatAttachmentMenuProps {
  visible: boolean;
  onSelect: (option: AttachmentOptionKey) => void;
  onClose: () => void;
}

/**
 * Popup dropdown menu anchored above the chat composer's "+" button,
 * showing Files, Images, Camera, Location, Crop Listing, Price Offer, and Contact sharing options.
 */
export function AgroChatAttachmentMenu({
  visible,
  onSelect,
  onClose,
}: AgroChatAttachmentMenuProps) {
  if (!visible) return null;

  return (
    <View className="w-full px-3 pb-2">
      <View className="w-full max-w-md self-center">
        <View className="w-72 rounded-2xl bg-white border border-agro-border p-2.5 shadow-sm">
          <View className="flex-row items-center justify-between px-2 pb-2 mb-1.5 border-b border-agro-border/70">
            <Text className="text-xs font-bold uppercase tracking-wider text-agro-primary">
              Share in Chat
            </Text>
            <Pressable
              onPress={onClose}
              hitSlop={8}
              accessibilityRole="button"
              accessibilityLabel="Close sharing menu"
              className="w-6 h-6 rounded-full bg-agro-cream items-center justify-center active:opacity-70"
            >
              <AgroCloseIcon size={14} color="#4A4E3D" />
            </Pressable>
          </View>

          <View className="gap-1">
            {ATTACHMENT_OPTIONS.map((item) => (
              <Pressable
                key={item.key}
                onPress={() => onSelect(item.key)}
                accessibilityRole="button"
                accessibilityLabel={`Share ${item.label}`}
                className="flex-row items-center gap-3 rounded-xl px-2.5 py-2 active:bg-agro-cream"
              >
                <View className="w-9 h-9 rounded-full bg-agro-surface border border-agro-border items-center justify-center">
                  {item.icon}
                </View>
                <View className="flex-1">
                  <Text className="text-sm font-semibold text-agro-ink">
                    {item.label}
                  </Text>
                  <Text className="text-[11px] text-agro-muted">
                    {item.subtitle}
                  </Text>
                </View>
              </Pressable>
            ))}
          </View>
        </View>
      </View>
    </View>
  );
}
