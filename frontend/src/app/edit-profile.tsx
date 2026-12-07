import { router } from "expo-router";
import React, { useState } from "react";
import { Alert, Pressable, Text, View } from "react-native";

import {
  AgroBottomNav,
  AgroButton,
  AgroCameraIcon,
  AgroHeader,
  AgroImagePlaceholderIcon,
  AgroInput,
  AgroPinIcon,
  ScreenWrapper,
} from "@/components";

/**
 * Edit Farmer Profile Screen for updating personal details, farm address,
 * verified location, bio, and business social contacts.
 */
export default function EditFarmerProfileScreen() {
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

  return (
    <ScreenWrapper
      header={<AgroHeader showBack showProfileAction />}
      scrollable
      contentClassName="px-4 pt-4 pb-6"
      flushFooter
      footer={<AgroBottomNav role="farmer" activeTab="profile" />}
    >
      {/* Profile Photo Header */}
      <View className="items-center">
        <View className="relative">
          <View className="w-24 h-24 rounded-full bg-agro-surface border-2 border-agro-primary items-center justify-center">
            <AgroImagePlaceholderIcon size={28} color="#11520B" />
          </View>
          <Pressable
            onPress={() =>
              Alert.alert("Change Photo", "Choose a new farm profile photo.")
            }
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

        <Pressable
          onPress={() =>
            Alert.alert("Change Photo", "Choose a new farm profile photo.")
          }
          accessibilityRole="button"
          accessibilityLabel="Change Photo"
          className="mt-2.5 px-4 py-1 rounded-full bg-white border border-agro-primary active:bg-agro-surface-alt"
        >
          <Text className="text-xs font-semibold text-agro-primary">
            Change Photo
          </Text>
        </Pressable>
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
            onPress={() => {
              Alert.alert("Saved", "Farmer profile changes saved.");
              handleGoBack();
            }}
          />
        </View>
      </View>
    </ScreenWrapper>
  );
}
