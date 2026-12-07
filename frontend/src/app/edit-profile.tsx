import { router } from "expo-router";
import React, { useState } from "react";
import { Alert, Pressable, Text, View } from "react-native";

import {
  AgroBottomNav,
  AgroButton,
  AgroCameraIcon,
  AgroHeader,
  AgroImagePickerModal,
  AgroInput,
  AgroMediaPreview,
  AgroPinIcon,
  ScreenWrapper,
} from "@/components";
import { type ProfileMediaItem, useUserRole } from "@/context/RoleContext";

/**
 * Edit Farmer Profile Screen for updating profile background, profile picture,
 * personal details, farm address, verified location, bio, and business contacts.
 */
export default function EditFarmerProfileScreen() {
  const {
    profileMedia,
    setProfileMedia,
    backgroundMedia,
    setBackgroundMedia,
  } = useUserRole();

  const [avatarDraft, setAvatarDraft] = useState<ProfileMediaItem | null>(
    profileMedia
  );
  const [backgroundDraft, setBackgroundDraft] =
    useState<ProfileMediaItem | null>(backgroundMedia);
  const [pickerTarget, setPickerTarget] = useState<
    "profile" | "background" | null
  >(null);

  const [fullName, setFullName] = useState("Kasun Perera");
  const [email] = useState("kasun.p@agro.lk");
  const [primaryPhone, setPrimaryPhone] = useState("+94 77 123 4567");
  const [whatsapp, setWhatsapp] = useState("+94 77 123 4567");
  const [farmAddress, setFarmAddress] = useState(
    "12/A, Main Road, Dambulla, Sri Lanka"
  );
  const [verifiedLocation, setVerifiedLocation] = useState(
    "Dambulla, Central Province"
  );
  const [bio, setBio] = useState(
    "Organic vegetable farmer dedicated to sustainable practices and fresh produce. Supplying the central region with non-GMO crops for over 12 years."
  );
  const [facebook, setFacebook] = useState("facebook.com/kasun.farm");
  const [instagram, setInstagram] = useState("instagram.com/kasun.farm");
  const [youtube, setYoutube] = useState("youtube.com/@kasunfarm");

  const handleGoBack = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace("/profile");
    }
  };

  const handleSave = () => {
    setProfileMedia(avatarDraft);
    setBackgroundMedia(backgroundDraft);
    Alert.alert("Saved", "Farmer profile and photos updated.");
    handleGoBack();
  };

  return (
    <ScreenWrapper
      header={<AgroHeader showBack showProfileAction />}
      scrollable
      contentClassName="px-4 pt-3.5 pb-6"
      flushFooter
      footer={<AgroBottomNav role="farmer" activeTab="profile" />}
    >
      {/* Editable Profile Background Banner + Overlapping Profile Picture */}
      <View className="items-center">
        <Pressable
          onPress={() => setPickerTarget("background")}
          accessibilityRole="button"
          accessibilityLabel="Edit profile background"
          className="w-full h-36 rounded-2xl bg-agro-surface border border-agro-border overflow-hidden items-center justify-center relative active:opacity-90"
        >
          <AgroMediaPreview media={backgroundDraft} iconSize={34} />

          <View className="absolute top-3 right-3 flex-row items-center gap-1.5 rounded-full bg-white/95 border border-agro-primary px-3 py-1.5">
            <AgroCameraIcon size={13} color="#11520B" />
            <Text className="text-xs font-semibold text-agro-primary">
              Change Background
            </Text>
          </View>
        </Pressable>

        <View className="relative -mt-12">
          <Pressable
            onPress={() => setPickerTarget("profile")}
            accessibilityRole="button"
            accessibilityLabel="Change profile picture"
            className="w-24 h-24 rounded-full bg-agro-surface border-2 border-agro-primary overflow-hidden items-center justify-center active:opacity-90"
          >
            <AgroMediaPreview
              media={avatarDraft}
              iconSize={28}
              iconColor="#11520B"
            />
          </Pressable>
          <Pressable
            onPress={() => setPickerTarget("profile")}
            accessibilityRole="button"
            accessibilityLabel="Upload profile photo"
            className="absolute bottom-0 right-0 w-7 h-7 rounded-full bg-agro-primary border-2 border-agro-cream items-center justify-center active:opacity-80"
          >
            <AgroCameraIcon size={13} color="#FFFFFF" />
          </Pressable>
        </View>

        <Text className="text-xl font-bold text-agro-ink mt-2.5">
          {fullName || "Kasun Perera"}
        </Text>
        <Text className="text-xs text-agro-muted mt-0.5">
          Verified Enterprise • Joined May 2022
        </Text>

        <View className="flex-row items-center gap-2.5 mt-2.5">
          <Pressable
            onPress={() => setPickerTarget("profile")}
            accessibilityRole="button"
            accessibilityLabel="Change Photo"
            className="px-4 py-1 rounded-full bg-white border border-agro-primary active:bg-agro-surface-alt"
          >
            <Text className="text-xs font-semibold text-agro-primary">
              Change Photo
            </Text>
          </Pressable>

          <Pressable
            onPress={() => setPickerTarget("background")}
            accessibilityRole="button"
            accessibilityLabel="Edit Cover"
            className="px-4 py-1 rounded-full bg-agro-surface border border-agro-border active:bg-agro-surface-alt"
          >
            <Text className="text-xs font-semibold text-agro-ink">
              Edit Cover
            </Text>
          </Pressable>
        </View>
      </View>

      {/* Personal Information & Business Contacts Card */}
      <View className="agro-card-white p-4 mt-4">
        <Text className="text-base font-bold text-agro-primary">
          Personal Information
        </Text>
        <Text className="text-xs text-agro-muted mt-0.5 mb-3.5">
          Update your account identity and contact details.
        </Text>

        <AgroInput
          label="Full Name"
          value={fullName}
          onChangeText={setFullName}
          autoCapitalize="words"
        />

        <AgroInput
          label="Email Address"
          value={email}
          editable={false}
          inputContainerClassName="bg-agro-surface-alt"
          inputClassName="text-agro-muted"
        />

        <View className="flex-row gap-3">
          <View className="flex-1">
            <AgroInput
              label="Primary Phone"
              value={primaryPhone}
              onChangeText={setPrimaryPhone}
              keyboardType="phone-pad"
            />
          </View>
          <View className="flex-1">
            <AgroInput
              label="WhatsApp"
              value={whatsapp}
              onChangeText={setWhatsapp}
              keyboardType="phone-pad"
            />
          </View>
        </View>

        <AgroInput
          label="Farm Address"
          value={farmAddress}
          onChangeText={setFarmAddress}
          multiline
          inputClassName="min-h-[44px]"
        />

        <AgroInput
          label="Verified Location"
          value={verifiedLocation}
          onChangeText={setVerifiedLocation}
          leftIcon={<AgroPinIcon size={17} color="#11520B" />}
        />

        <AgroInput
          label="Bio / Description"
          value={bio}
          onChangeText={setBio}
          multiline
          inputClassName="min-h-[84px]"
          containerClassName="mb-1"
        />

        <View className="border-t border-agro-border my-4" />

        <Text className="text-base font-bold text-agro-primary mb-2.5">
          Business Contacts
        </Text>

        <AgroInput
          value={facebook}
          onChangeText={setFacebook}
          placeholder="facebook.com/your.farm"
          autoCapitalize="none"
          containerClassName="mb-2.5"
        />

        <AgroInput
          value={instagram}
          onChangeText={setInstagram}
          placeholder="instagram.com/your.farm"
          autoCapitalize="none"
          containerClassName="mb-2.5"
        />

        <AgroInput
          value={youtube}
          onChangeText={setYoutube}
          placeholder="youtube.com/@yourfarm"
          autoCapitalize="none"
          containerClassName="mb-0"
        />
      </View>

      {/* Bottom 4-Button Action Bar */}
      <View className="flex-row gap-2 mt-4">
        <View className="flex-1">
          <AgroButton
            label="Back"
            variant="secondary"
            size="sm"
            onPress={handleGoBack}
          />
        </View>

        <View className="flex-1">
          <AgroButton
            label="Delete"
            variant="destructive"
            size="sm"
            onPress={() =>
              Alert.alert(
                "Delete Account",
                "Are you sure you want to delete this farmer profile?"
              )
            }
          />
        </View>

        <View className="flex-1">
          <AgroButton
            label="Cancel"
            variant="secondary"
            size="sm"
            onPress={handleGoBack}
          />
        </View>

        <View className="flex-1">
          <AgroButton
            label="Save"
            variant="primary"
            size="sm"
            onPress={handleSave}
          />
        </View>
      </View>

      <AgroImagePickerModal
        visible={pickerTarget !== null}
        target={pickerTarget ?? "profile"}
        currentMedia={
          pickerTarget === "background" ? backgroundDraft : avatarDraft
        }
        onSelect={(media) => {
          if (pickerTarget === "background") {
            setBackgroundDraft(media);
          } else {
            setAvatarDraft(media);
          }
        }}
        onClose={() => setPickerTarget(null)}
      />
    </ScreenWrapper>
  );
}
