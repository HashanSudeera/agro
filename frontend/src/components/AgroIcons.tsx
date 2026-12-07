import React from "react";
import { View } from "react-native";

interface IconProps {
  size?: number;
}

/**
 * Circular checkmark icon supporting filled (selected radio) and outline (Google button) variants.
 */
export function AgroCheckCircleIcon({
  variant = "filled",
  size = 24,
}: IconProps & { variant?: "filled" | "outline" }) {
  const isFilled = variant === "filled";
  const tickWidth = Math.round(size * 0.28);
  const tickHeight = Math.round(size * 0.46);

  return (
    <View
      style={{ width: size, height: size }}
      className={
        isFilled
          ? "rounded-full bg-agro-primary items-center justify-center"
          : "rounded-full border-[1.75px] border-agro-primary items-center justify-center"
      }
    >
      <View
        style={{
          width: tickWidth,
          height: tickHeight,
          marginTop: -Math.round(size * 0.08),
          transform: [{ rotate: "42deg" }],
        }}
        className={
          isFilled
            ? "border-r-2 border-b-2 border-white"
            : "border-r-[1.75px] border-b-[1.75px] border-agro-primary"
        }
      />
    </View>
  );
}

/**
 * Leaf emblem icon rendered inside the circular badge on the Login screen.
 */
export function AgroLeafIcon({ size = 26 }: IconProps) {
  return (
    <View
      style={{ width: size, height: size }}
      className="items-center justify-center"
    >
      <View
        style={{
          width: size * 0.78,
          height: size * 0.78,
          borderTopLeftRadius: size * 0.78,
          borderBottomRightRadius: size * 0.78,
          borderTopRightRadius: size * 0.14,
          borderBottomLeftRadius: size * 0.14,
          transform: [{ rotate: "-8deg" }],
        }}
        className="border-2 border-white items-center justify-center"
      >
        <View
          style={{
            width: size * 0.45,
            height: 2,
            transform: [{ rotate: "-42deg" }],
          }}
          className="bg-white rounded-full"
        />
      </View>
    </View>
  );
}

/**
 * User-plus icon used on the "Create Account" secondary button.
 */
export function AgroUserPlusIcon({ size = 20 }: IconProps) {
  return (
    <View
      style={{ width: size + 4, height: size }}
      className="flex-row items-center justify-center"
    >
      <View className="items-center">
        <View className="w-2.5 h-2.5 rounded-full border-[1.75px] border-agro-primary" />
        <View className="w-4 h-2 rounded-t-full border-t-[1.75px] border-l-[1.75px] border-r-[1.75px] border-agro-primary mt-0.5" />
      </View>
      <View className="ml-0.5 -mt-2 items-center justify-center w-2.5 h-2.5">
        <View className="w-2 h-[1.75px] bg-agro-primary rounded-full" />
        <View className="w-[1.75px] h-2 bg-agro-primary rounded-full -mt-[5px]" />
      </View>
    </View>
  );
}

/**
 * Image placeholder icon (framed mountain peaks and sun) for marketplace produce cards.
 */
export function AgroImagePlaceholderIcon({ size = 34 }: IconProps) {
  const frameWidth = size;
  const frameHeight = Math.round(size * 0.82);

  return (
    <View
      style={{ width: frameWidth, height: frameHeight }}
      className="rounded-md border-[2.5px] border-agro-primary/70 overflow-hidden items-center justify-end bg-transparent"
    >
      <View
        style={{
          width: Math.max(4, Math.round(size * 0.16)),
          height: Math.max(4, Math.round(size * 0.16)),
          top: Math.round(size * 0.12),
          left: Math.round(size * 0.16),
        }}
        className="absolute rounded-full bg-agro-primary/70"
      />
      <View className="flex-row items-end justify-center w-full">
        <View
          style={{
            width: Math.round(size * 0.34),
            height: Math.round(size * 0.34),
            marginBottom: -Math.round(size * 0.18),
            marginRight: -Math.round(size * 0.08),
            transform: [{ rotate: "45deg" }],
          }}
          className="bg-agro-primary/70"
        />
        <View
          style={{
            width: Math.round(size * 0.44),
            height: Math.round(size * 0.44),
            marginBottom: -Math.round(size * 0.22),
            transform: [{ rotate: "45deg" }],
          }}
          className="bg-agro-primary/70"
        />
      </View>
    </View>
  );
}

/**
 * Framed photo-plus icon used inside the dashed Profile Picture upload square.
 */
export function AgroImagePlusIcon({ size = 32 }: IconProps) {
  return (
    <View
      style={{ width: size + 8, height: size + 6 }}
      className="items-center justify-center"
    >
      <View
        style={{ width: size, height: Math.round(size * 0.84) }}
        className="rounded-md border-[2.5px] border-agro-primary overflow-hidden items-center justify-end"
      >
        <View
          style={{
            width: 5,
            height: 5,
            top: 4,
            left: 5,
          }}
          className="absolute rounded-full bg-agro-primary"
        />
        <View className="flex-row items-end justify-center w-full">
          <View
            style={{
              width: 11,
              height: 11,
              marginBottom: -6,
              marginRight: -3,
              transform: [{ rotate: "45deg" }],
            }}
            className="bg-agro-primary"
          />
          <View
            style={{
              width: 14,
              height: 14,
              marginBottom: -7,
              transform: [{ rotate: "45deg" }],
            }}
            className="bg-agro-primary"
          />
        </View>
      </View>

      <View className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-white items-center justify-center">
        <View className="w-2.5 h-[2.5px] bg-agro-primary rounded-full" />
        <View className="w-[2.5px] h-2.5 bg-agro-primary rounded-full -mt-[6.25px]" />
      </View>
    </View>
  );
}

/**
 * Clean left chevron used on the "< Back" navigation header.
 */
export function AgroBackChevronIcon({ size = 10 }: IconProps) {
  return (
    <View
      style={{
        width: size,
        height: size,
        transform: [{ rotate: "45deg" }],
      }}
      className="border-l-2 border-b-2 border-agro-primary"
    />
  );
}
