import { Image } from "expo-image";
import React, { useEffect, useState } from "react";
import { Modal, Platform, Pressable, Text, View } from "react-native";

import type { ProfileMediaItem } from "@/context/RoleContext";

import { AgroButton } from "./AgroButton";
import {
  AgroCameraIcon,
  AgroCheckCircleIcon,
  AgroCloseIcon,
  AgroImagePlaceholderIcon,
  AgroUploadIcon,
} from "./AgroIcons";
import { AgroInput } from "./AgroInput";

interface MediaPreset {
  id: string;
  label: string;
  color: string;
}

const BACKGROUND_PRESETS: MediaPreset[] = [
  { id: "bg-forest", label: "Highland Forest", color: "#11520B" },
  { id: "bg-leaf", label: "Paddy Green", color: "#468921" },
  { id: "bg-gold", label: "Golden Harvest", color: "#D59F22" },
  { id: "bg-olive", label: "Olive Meadow", color: "#C9C598" },
];

const AVATAR_PRESETS: MediaPreset[] = [
  { id: "av-forest", label: "Forest Badge", color: "#11520B" },
  { id: "av-leaf", label: "Sprout Green", color: "#468921" },
  { id: "av-gold", label: "Harvest Gold", color: "#D59F22" },
  { id: "av-cream", label: "Olive Surface", color: "#E5E0AC" },
];

interface AgroMediaPreviewProps {
  media: ProfileMediaItem | null;
  fallbackIcon?: React.ReactNode;
  iconSize?: number;
  iconColor?: string;
}

/**
 * Renders a selected image URI (via expo-image), preset theme swatch, or placeholder icon.
 */
export function AgroMediaPreview({
  media,
  fallbackIcon,
  iconSize = 26,
  iconColor = "#11520B",
}: AgroMediaPreviewProps) {
  if (media?.uri) {
    return (
      <Image
        source={{ uri: media.uri }}
        style={{ width: "100%", height: "100%" }}
        contentFit="cover"
      />
    );
  }

  if (media?.presetColor) {
    const isLight =
      media.presetColor === "#E5E0AC" || media.presetColor === "#C9C598";
    return (
      <View
        style={{ backgroundColor: media.presetColor }}
        className="w-full h-full items-center justify-center"
      >
        <AgroImagePlaceholderIcon
          size={iconSize}
          color={isLight ? "#11520B" : "#FFFFFF"}
        />
      </View>
    );
  }

  return (
    fallbackIcon ?? (
      <AgroImagePlaceholderIcon size={iconSize} color={iconColor} />
    )
  );
}

interface AgroImagePickerModalProps {
  visible: boolean;
  target: "profile" | "background";
  currentMedia: ProfileMediaItem | null;
  onSelect: (media: ProfileMediaItem | null) => void;
  onClose: () => void;
}

/**
 * Cross-platform modal for choosing, uploading, pasting URL, or clearing
 * a profile picture or background cover image.
 */
export function AgroImagePickerModal({
  visible,
  target,
  currentMedia,
  onSelect,
  onClose,
}: AgroImagePickerModalProps) {
  const [urlInput, setUrlInput] = useState(currentMedia?.uri ?? "");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (visible) {
      setUrlInput(currentMedia?.uri ?? "");
      setError(null);
    }
  }, [visible, target, currentMedia]);

  const presets =
    target === "background" ? BACKGROUND_PRESETS : AVATAR_PRESETS;
  const title =
    target === "background"
      ? "Edit Profile Background"
      : "Edit Profile Picture";

  const handlePickFromDevice = () => {
    if (Platform.OS === "web" && typeof document !== "undefined") {
      const input = document.createElement("input");
      input.type = "file";
      input.accept = "image/*";
      input.onchange = () => {
        const file = input.files?.[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
          if (typeof reader.result === "string") {
            onSelect({ uri: reader.result });
            onClose();
          }
        };
        reader.readAsDataURL(file);
      };
      input.click();
      return;
    }

    // Fallback preset selection when native photo picker module is unavailable
    const fallback = presets[0];
    onSelect({ presetColor: fallback.color, presetLabel: fallback.label });
    onClose();
  };

  const handleApplyUrl = () => {
    const trimmed = urlInput.trim();
    if (!trimmed) {
      setError("Enter an image URL or pick an option below.");
      return;
    }
    setError(null);
    onSelect({ uri: trimmed });
    onClose();
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <Pressable
        onPress={onClose}
        className="flex-1 bg-black/45 justify-end px-3 pb-4"
      >
        <Pressable
          onPress={() => {}}
          className="w-full max-w-md self-center bg-agro-cream border border-agro-border rounded-3xl p-4"
        >
          <View className="flex-row items-center justify-between pb-3 border-b border-agro-border">
            <View className="flex-row items-center gap-2">
              <AgroCameraIcon size={18} color="#11520B" />
              <Text className="text-base font-bold text-agro-primary">
                {title}
              </Text>
            </View>
            <Pressable
              onPress={onClose}
              hitSlop={8}
              accessibilityRole="button"
              accessibilityLabel="Close image picker"
              className="w-8 h-8 rounded-full bg-white border border-agro-border items-center justify-center active:opacity-75"
            >
              <AgroCloseIcon size={15} color="#4A4E3D" />
            </Pressable>
          </View>

          <View className="mt-3.5 gap-3">
            <AgroButton
              label={
                Platform.OS === "web"
                  ? "Upload Image from Device"
                  : "Choose Theme Photo Preset"
              }
              variant="secondary"
              size="sm"
              leftIcon={<AgroUploadIcon size={16} color="#11520B" />}
              onPress={handlePickFromDevice}
            />

            <View className="bg-white border border-agro-border rounded-2xl p-3">
              <Text className="text-xs font-semibold text-agro-muted mb-2">
                Quick Theme Swatches
              </Text>
              <View className="flex-row gap-2">
                {presets.map((preset) => {
                  const isSelected = currentMedia?.presetColor === preset.color;
                  return (
                    <Pressable
                      key={preset.id}
                      onPress={() => {
                        onSelect({
                          presetColor: preset.color,
                          presetLabel: preset.label,
                        });
                        onClose();
                      }}
                      accessibilityRole="button"
                      accessibilityLabel={preset.label}
                      className="flex-1 items-center gap-1 active:opacity-80"
                    >
                      <View
                        style={{ backgroundColor: preset.color }}
                        className={`w-full h-11 rounded-xl items-center justify-center border ${
                          isSelected
                            ? "border-2 border-agro-ink"
                            : "border-agro-border"
                        }`}
                      >
                        {isSelected ? (
                          <AgroCheckCircleIcon variant="filled" size={18} />
                        ) : null}
                      </View>
                      <Text
                        numberOfLines={1}
                        className="text-[10px] text-agro-muted font-medium"
                      >
                        {preset.label}
                      </Text>
                    </Pressable>
                  );
                })}
              </View>
            </View>

            <View className="bg-white border border-agro-border rounded-2xl p-3">
              <AgroInput
                label="Or Paste Image URL"
                placeholder="https://example.com/farm-photo.jpg"
                value={urlInput}
                onChangeText={(text) => {
                  setUrlInput(text);
                  if (error) setError(null);
                }}
                autoCapitalize="none"
                error={error ?? undefined}
                containerClassName="mb-2"
              />
              <AgroButton
                label="Apply Image URL"
                variant="primary"
                size="sm"
                onPress={handleApplyUrl}
              />
            </View>

            {currentMedia ? (
              <AgroButton
                label={
                  target === "background"
                    ? "Remove Background"
                    : "Remove Profile Picture"
                }
                variant="danger"
                size="sm"
                onPress={() => {
                  onSelect(null);
                  onClose();
                }}
              />
            ) : null}
          </View>
        </Pressable>
      </Pressable>
    </Modal>
  );
}
