import {
<<<<<<< HEAD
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
=======
  ArrowLeft,
  BadgeCheck,
  Bell,
  Camera,
  Check,
  CheckCheck,
  ChevronLeft,
  ChevronRight,
  CircleCheck,
  CircleQuestionMark,
  CircleUser,
  FaceSlightlySmiling,
  FileText,
  Globe,
  Heart,
  House,
  Image,
  ImagePlus,
  Leaf,
  LogIn,
  Mail,
  MapPin,
  MessageSquare,
  Mic,
  Package,
  Pencil,
  Phone,
  Plus,
  Search,
  Send,
  Settings,
  ShieldCheck,
  Star,
  Store,
  Tag,
  TriangleExclamationPoint,
  Upload,
  User,
  UserPlus,
  X,
>>>>>>> origin/main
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
<<<<<<< HEAD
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
=======
  if (variant === "outline") {
    return <CircleCheck size={size} color={color} strokeWidth={1.85} />;
  }

  return (
    <View
      style={{ width: size, height: size }}
      className="rounded-full bg-agro-primary items-center justify-center"
    >
      <Check size={Math.round(size * 0.58)} color="#FFFFFF" strokeWidth={2.75} />
    </View>
  );
>>>>>>> origin/main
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
<<<<<<< HEAD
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
=======
export function AgroUserPlusIcon({ size = 20, color = "#11520B" }: IconProps) {
  return <UserPlus size={size} color={color} strokeWidth={1.85} />;
}

/**
 * Image placeholder icon for marketplace produce cards, detail gallery, and avatars.
 */
export function AgroImagePlaceholderIcon({
  size = 34,
  color = "rgba(17, 82, 11, 0.7)",
}: IconProps) {
  return <Image size={size} color={color} strokeWidth={1.85} />;
>>>>>>> origin/main
}

/**
 * Photo-plus icon used inside the dashed Profile Picture upload square.
 */
<<<<<<< HEAD
export function AgroImagePlusIcon({
  size = 30,
  color = "#11520B",
}: IconProps) {
  return <ImagePlus size={size} color={color} strokeWidth={2} />;
=======
export function AgroImagePlusIcon({ size = 32, color = "#11520B" }: IconProps) {
  return <ImagePlus size={size} color={color} strokeWidth={1.85} />;
>>>>>>> origin/main
}

/**
 * Left chevron used on the "< Back" navigation header.
 */
export function AgroBackChevronIcon({
<<<<<<< HEAD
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
=======
  size = 10,
  color = "#11520B",
}: IconProps) {
  return <ChevronLeft size={size + 6} color={color} strokeWidth={2.25} />;
}

/**
 * Left arrow icon used in Product Detail and Chat Detail headers.
 */
export function AgroArrowLeftIcon({
  size = 18,
  color = "#11520B",
}: IconProps) {
  return <ArrowLeft size={size} color={color} strokeWidth={2} />;
}

/**
 * Right chevron icon used in Profile menu cards.
 */
export function AgroChevronRightIcon({
  size = 10,
  color = "#4A4E3D",
}: IconProps) {
  return <ChevronRight size={size + 8} color={color} strokeWidth={2} />;
}

/**
 * Magnifying glass search icon.
 */
export function AgroSearchIcon({ size = 18, color = "#11520B" }: IconProps) {
  return <Search size={size} color={color} strokeWidth={2} />;
}

/**
 * House icon for the Home tab.
 */
export function AgroHomeIcon({
  size = 20,
  color = "#1C2218",
  filled = false,
}: IconProps & { filled?: boolean }) {
  return (
    <House
      size={size}
      color={color}
      fill={filled ? color : "none"}
      strokeWidth={1.85}
    />
  );
>>>>>>> origin/main
}

/**
 * Speech bubble icon for the Chat tab.
 */
export function AgroChatIcon({
  size = 20,
  color = "#1C2218",
  filled = false,
}: IconProps & { filled?: boolean }) {
  return (
    <MessageSquare
      size={size}
      color={color}
      fill={filled ? color : "none"}
      strokeWidth={1.85}
    />
  );
}

/**
 * Notification bell icon for the Alerts tab.
 */
export function AgroBellIcon({
  size = 20,
  color = "#1C2218",
  filled = false,
}: IconProps & { filled?: boolean }) {
  return (
    <Bell
      size={size}
      color={color}
      fill={filled ? color : "none"}
      strokeWidth={1.85}
    />
  );
}

/**
 * Storefront icon for the Gig tab.
 */
export function AgroStoreIcon({ size = 20, color = "#1C2218" }: IconProps) {
  return <Store size={size} color={color} strokeWidth={1.85} />;
}

/**
 * Person icon for Profile tab and My Profile menu card.
 */
export function AgroUserIcon({
  size = 20,
  color = "#1C2218",
  filled = false,
  circled = false,
}: IconProps & { filled?: boolean; circled?: boolean }) {
  if (circled) {
    return <CircleUser size={size} color={color} strokeWidth={1.85} />;
  }

  return (
    <User
      size={size}
      color={color}
      fill={filled ? color : "none"}
      strokeWidth={1.85}
    />
  );
}

/**
 * Location map pin icon.
 */
export function AgroPinIcon({ size = 18, color = "#11520B" }: IconProps) {
  return <MapPin size={size} color={color} strokeWidth={1.85} />;
}

/**
 * Settings cog icon used on the Profile menu screen.
 */
export function AgroSettingsIcon({ size = 20, color = "#11520B" }: IconProps) {
  return <Settings size={size} color={color} strokeWidth={1.85} />;
}

/**
 * Question-mark circle icon used for Help & Voice Guide.
 */
export function AgroHelpCircleIcon({
  size = 20,
  color = "#11520B",
}: IconProps) {
  return <CircleQuestionMark size={size} color={color} strokeWidth={1.85} />;
}

/**
 * Login / switch account icon.
 */
export function AgroLoginIcon({ size = 20, color = "#11520B" }: IconProps) {
  return <LogIn size={size} color={color} strokeWidth={1.85} />;
}

/**
 * Heart icon for product favorite button.
 */
export function AgroHeartIcon({
  size = 18,
  color = "#11520B",
  filled = false,
}: IconProps & { filled?: boolean }) {
  return (
    <Heart
      size={size}
      color={color}
      fill={filled ? color : "none"}
      strokeWidth={2}
    />
  );
}

/**
 * Star icon for seller ratings and "Rate Seller" banner.
 */
export function AgroStarIcon({
  size = 14,
  color = "#D59F22",
  filled = true,
}: IconProps & { filled?: boolean }) {
  return (
    <Star
      size={size}
      color={color}
      fill={filled ? color : "none"}
      strokeWidth={1.6}
    />
  );
}

/**
 * Verified green badge icon next to seller names.
 */
export function AgroVerifiedBadgeIcon({ size = 16 }: IconProps) {
  return (
    <BadgeCheck
      size={size}
      color="#FFFFFF"
      fill="#11520B"
      strokeWidth={2}
    />
  );
}

/**
 * Warning triangle icon used inside the Report button.
 */
export function AgroAlertTriangleIcon({
  size = 16,
  color = "#5C1A1A",
}: IconProps) {
  return (
    <TriangleExclamationPoint size={size} color={color} strokeWidth={2} />
  );
}

/**
 * Microphone icon for voice input in the chat composer.
 */
export function AgroMicIcon({ size = 18, color = "#11520B" }: IconProps) {
  return <Mic size={size} color={color} strokeWidth={1.85} />;
}

/**
 * Smiley emoji icon in the chat composer.
 */
export function AgroSmileIcon({ size = 18, color = "#767A6C" }: IconProps) {
  return <FaceSlightlySmiling size={size} color={color} strokeWidth={1.75} />;
}

/**
 * Send paper-plane icon for the circular green Send button.
 */
export function AgroSendIcon({ size = 16, color = "#FFFFFF" }: IconProps) {
  return <Send size={size} color={color} strokeWidth={2} />;
}

/**
 * Plus (+) icon for the chat attachment button.
 */
export function AgroPlusIcon({ size = 16, color = "#11520B" }: IconProps) {
  return <Plus size={size} color={color} strokeWidth={2.2} />;
}

/**
 * Double checkmark indicator for delivered/read outgoing messages.
 */
export function AgroCheckDoubleIcon({ color = "#468921" }: { color?: string }) {
  return <CheckCheck size={14} color={color} strokeWidth={2.2} />;
}

/**
 * File document icon for sharing files/invoices in chat.
 */
export function AgroFileIcon({ size = 18, color = "#11520B" }: IconProps) {
  return <FileText size={size} color={color} strokeWidth={1.85} />;
}

/**
 * Camera icon for capturing and sharing photos in chat.
 */
export function AgroCameraIcon({ size = 18, color = "#11520B" }: IconProps) {
  return <Camera size={size} color={color} strokeWidth={1.85} />;
}

/**
 * Package icon for sharing crop/harvest listings in chat.
 */
export function AgroPackageIcon({ size = 18, color = "#11520B" }: IconProps) {
  return <Package size={size} color={color} strokeWidth={1.85} />;
}

/**
 * Price tag icon for sending price offers in chat.
 */
export function AgroTagIcon({ size = 18, color = "#11520B" }: IconProps) {
  return <Tag size={size} color={color} strokeWidth={1.85} />;
}

/**
 * Phone icon for sharing contact details in chat.
 */
export function AgroPhoneIcon({ size = 18, color = "#11520B" }: IconProps) {
  return <Phone size={size} color={color} strokeWidth={1.85} />;
}

/**
 * Close (X) icon for dismissing popup menus.
 */
export function AgroCloseIcon({ size = 16, color = "#11520B" }: IconProps) {
  return <X size={size} color={color} strokeWidth={2.2} />;
}

/**
 * Shield-check icon for approved gig status banners.
 */
export function AgroShieldCheckIcon({
  size = 18,
  color = "#FFFFFF",
}: IconProps) {
  return <ShieldCheck size={size} color={color} strokeWidth={2} />;
}

/**
 * Pencil edit icon for profile editing actions.
 */
export function AgroPencilIcon({ size = 16, color = "#FFFFFF" }: IconProps) {
  return <Pencil size={size} color={color} strokeWidth={2} />;
}

/**
 * Globe icon for seller website contact buttons.
 */
export function AgroGlobeIcon({ size = 16, color = "#FFFFFF" }: IconProps) {
  return <Globe size={size} color={color} strokeWidth={2} />;
}

/**
 * Mail icon for seller email contact buttons.
 */
export function AgroMailIcon({ size = 16, color = "#FFFFFF" }: IconProps) {
  return <Mail size={size} color={color} strokeWidth={2} />;
}

/**
 * Upload icon for selecting device image files.
 */
export function AgroUploadIcon({ size = 16, color = "#11520B" }: IconProps) {
  return <Upload size={size} color={color} strokeWidth={2} />;
}
