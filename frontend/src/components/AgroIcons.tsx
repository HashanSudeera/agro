import {
  ArrowRight,
  Bell,
  Check,
  ChevronLeft,
  CircleCheck,
  FilePenLine,
  Image as LucideImage,
  ImagePlus,
  Leaf,
  Mic,
  UserPlus,
} from "lucide-react-native";
import React from "react";
import { View } from "react-native";

interface IconProps {
  size?: number;
  color?: string;
}

/**
 * Circular checkmark icon supporting filled (selected radio) and outline (Google button) variants.
 */
export function AgroCheckCircleIcon({
  variant = "filled",
  size = 24,
  color = "#11520B",
}: IconProps & { variant?: "filled" | "outline" }) {
  if (variant === "filled") {
    return (
      <View
        style={{ width: size, height: size }}
        className="rounded-full bg-agro-primary items-center justify-center"
      >
        <Check
          size={Math.round(size * 0.58)}
          color="#FFFFFF"
          strokeWidth={2.75}
        />
      </View>
    );
  }

  return <CircleCheck size={size} color={color} strokeWidth={2} />;
}

/**
 * Leaf emblem icon rendered inside the circular badge on the Login screen.
 */
export function AgroLeafIcon({ size = 26, color = "#FFFFFF" }: IconProps) {
  return <Leaf size={size} color={color} strokeWidth={2} />;
}

/**
 * User-plus icon used on the "Create Account" secondary button.
 */
export function AgroUserPlusIcon({ size = 18, color = "#11520B" }: IconProps) {
  return <UserPlus size={size} color={color} strokeWidth={2} />;
}

/**
 * Image placeholder icon for marketplace produce cards and guide thumbnails.
 */
export function AgroImagePlaceholderIcon({
  size = 34,
  color = "#4A6F40",
}: IconProps) {
  return <LucideImage size={size} color={color} strokeWidth={1.8} />;
}

/**
 * Photo-plus icon used inside the dashed Profile Picture upload square.
 */
export function AgroImagePlusIcon({
  size = 30,
  color = "#11520B",
}: IconProps) {
  return <ImagePlus size={size} color={color} strokeWidth={2} />;
}

/**
 * Left chevron used on the "< Back" navigation header.
 */
export function AgroBackChevronIcon({
  size = 18,
  color = "#11520B",
}: IconProps) {
  return <ChevronLeft size={size} color={color} strokeWidth={2.25} />;
}

/**
 * Microphone icon used inside the voice assistant speech bubble and dashboard button.
 */
export function AgroMicIcon({ size = 16, color = "#FFFFFF" }: IconProps) {
  return <Mic size={size} color={color} strokeWidth={2} />;
}

/**
 * Document-lines + edit pencil icon used inside Guide Step 2 and Post AD Manually.
 */
export function AgroListEditIcon({
  size = 20,
  color = "#11520B",
}: IconProps) {
  return <FilePenLine size={size} color={color} strokeWidth={2} />;
}

/**
 * Notification bell icon used inside live listing alert banners.
 */
export function AgroBellIcon({ size = 16, color = "#11520B" }: IconProps) {
  return <Bell size={size} color={color} strokeWidth={2} />;
}

/**
 * Right-pointing arrow icon for "Next ->" and "Start Selling ->" buttons.
 */
export function AgroArrowRightIcon({
  size = 16,
  color = "#11520B",
}: IconProps) {
  return <ArrowRight size={size} color={color} strokeWidth={2.25} />;
}
