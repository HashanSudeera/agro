import { router, useLocalSearchParams } from "expo-router";
import React, { useState } from "react";
import { Pressable, Text, View } from "react-native";

import {
  AgroButton,
  AgroCameraIcon,
  AgroHeader,
  AgroImagePickerModal,
  AgroImagePlusIcon,
  AgroInput,
  AgroMediaPreview,
  RoleToggle,
  ScreenWrapper,
  type UserRole,
} from "@/components";
import { type ProfileMediaItem, useUserRole } from "@/context/RoleContext";

const ROLE_PLACEHOLDERS: Record<
  UserRole,
  {
    userName: string;
    email: string;
    phone: string;
    location: string;
  }
> = {
  buyer: {
    userName: "Priya Sharma",
    email: "priya.sharma@kitchen.lk",
    phone: "+94 71 984 2210",
    location: "Colombo 03, Western Province",
  },
  farmer: {
    userName: "Kasun Perera",
    email: "kasun.p@agro.lk",
    phone: "+94 77 123 4567",
    location: "Dambulla, Central Province",
  },
};

/**
 * Registration Screen supporting Buyer and Farmer forms via the role toggle,
 * with interactive Background Image and Profile Picture upload slots.
 */
export default function RegisterScreen() {
  const {
    role: currentRole,
    setRole: setAppRole,
    setProfileMedia,
    setBackgroundMedia,
  } = useUserRole();
  const { role: initialRole } = useLocalSearchParams<{ role?: string }>();
  const [role, setRole] = useState<UserRole>(
    initialRole === "farmer" || initialRole === "buyer"
      ? initialRole
      : currentRole
  );

  const [profileImage, setProfileImage] = useState<ProfileMediaItem | null>(
    null
  );
  const [backgroundImage, setBackgroundImage] =
    useState<ProfileMediaItem | null>(null);
  const [pickerTarget, setPickerTarget] = useState<
    "profile" | "background" | null
  >(null);

  const [userName, setUserName] = useState("");
  const [email, setEmail] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [location, setLocation] = useState("");
  const [nicNumber, setNicNumber] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [formError, setFormError] = useState<string | null>(null);

  const placeholders = ROLE_PLACEHOLDERS[role];

  const handleRegister = () => {
    if (!userName.trim() || !email.trim() || !password.trim()) {
      setFormError("Please fill in your required account details.");
      return;
    }
    if (password !== confirmPassword) {
      setFormError("Passwords do not match.");
      return;
    }
    setFormError(null);
<<<<<<< HEAD
    if (role === "farmer") {
      router.replace("/farmer/guide");
      return;
    }
    router.push("/marketplace");
=======
    setAppRole(role);
    setProfileMedia(profileImage);
    setBackgroundMedia(backgroundImage);
    router.push("/home");
>>>>>>> origin/main
  };

  return (
    <ScreenWrapper
      header={<AgroHeader variant="back" />}
      scrollable
      contentClassName="px-5 pt-2 pb-8"
    >
      <Text className="font-display text-3xl font-bold text-agro-primary text-center mb-5">
        Register
      </Text>

      <RoleToggle value={role} onChange={setRole} />

      {/* Background Cover & Profile Picture Upload Place */}
      <View className="items-center my-6">
        <Pressable
          onPress={() => setPickerTarget("background")}
          accessibilityRole="button"
          accessibilityLabel="Upload Profile Background"
          className="w-full h-32 rounded-2xl border-2 border-dashed border-agro-primary bg-agro-surface-alt overflow-hidden items-center justify-center relative active:opacity-85"
        >
          <AgroMediaPreview
            media={backgroundImage}
            fallbackIcon={
              <View className="items-center justify-center pb-4">
                <AgroImagePlusIcon size={26} />
                <Text className="text-xs font-medium text-agro-muted mt-1">
                  Add Background Image
                </Text>
              </View>
            }
          />
          <View className="absolute top-2.5 right-2.5 flex-row items-center gap-1 rounded-full bg-white/95 border border-agro-border px-2.5 py-1">
            <AgroCameraIcon size={12} color="#11520B" />
            <Text className="text-[11px] font-semibold text-agro-primary">
              {backgroundImage ? "Edit Cover" : "Cover"}
            </Text>
          </View>
        </Pressable>

        <View className="-mt-12 items-center">
          <Pressable
            onPress={() => setPickerTarget("profile")}
            accessibilityRole="button"
            accessibilityLabel="Upload Profile Picture"
            className="w-24 h-24 rounded-2xl border-2 border-dashed border-agro-primary bg-white items-center justify-center overflow-hidden shadow-sm active:opacity-85"
          >
            <AgroMediaPreview
              media={profileImage}
              fallbackIcon={<AgroImagePlusIcon size={30} />}
            />
          </Pressable>
          <Text className="text-xs font-medium text-agro-muted mt-2">
            Profile Picture (Tap to {profileImage ? "change" : "upload"})
          </Text>
        </View>
      </View>

      <View className="w-full">
        <AgroInput
          label="User Name"
          placeholder={placeholders.userName}
          value={userName}
          onChangeText={setUserName}
          autoCapitalize="words"
        />

        <AgroInput
          label="Email"
          placeholder={placeholders.email}
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
          autoComplete="email"
        />

        <AgroInput
          label="Phone Number"
          placeholder={placeholders.phone}
          value={phoneNumber}
          onChangeText={setPhoneNumber}
          keyboardType="phone-pad"
        />

        <AgroInput
          label="Location"
          placeholder={placeholders.location}
          value={location}
          onChangeText={setLocation}
        />

        {role === "farmer" ? (
          <AgroInput
            label="NIC Number"
            placeholder="199214502841"
            value={nicNumber}
            onChangeText={setNicNumber}
            autoCapitalize="characters"
          />
        ) : null}

        <AgroInput
          label="Password"
          placeholder="Create password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          autoCapitalize="none"
        />

        <AgroInput
          label="Confirm Password"
          placeholder="Re-enter password"
          value={confirmPassword}
          onChangeText={setConfirmPassword}
          secureTextEntry
          autoCapitalize="none"
          containerClassName="mb-2"
        />

        {formError ? (
          <Text className="text-xs text-red-700 mb-3">{formError}</Text>
        ) : null}

        <AgroButton
          label="Register"
          onPress={handleRegister}
          className="mt-4"
        />
      </View>

      <AgroImagePickerModal
        visible={pickerTarget !== null}
        target={pickerTarget ?? "profile"}
        currentMedia={
          pickerTarget === "background" ? backgroundImage : profileImage
        }
        onSelect={(media) => {
          if (pickerTarget === "background") {
            setBackgroundImage(media);
          } else {
            setProfileImage(media);
          }
        }}
        onClose={() => setPickerTarget(null)}
      />
    </ScreenWrapper>
  );
}
