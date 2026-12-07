import { router, useLocalSearchParams } from "expo-router";
import React, { useState } from "react";
import { Alert, Pressable, Text, View } from "react-native";

import {
  AgroButton,
  AgroHeader,
  AgroImagePlusIcon,
  AgroInput,
  RoleToggle,
  ScreenWrapper,
  type UserRole,
} from "@/components";
import { useUserRole } from "@/context/RoleContext";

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
 * Registration Screen supporting both Buyer (Image 5) and Farmer (Image 6)
 * forms via the segmented Farmer / Buyer role toggle.
 */
export default function RegisterScreen() {
  const { role: currentRole, setRole: setAppRole } = useUserRole();
  const { role: initialRole } = useLocalSearchParams<{ role?: string }>();
  const [role, setRole] = useState<UserRole>(
    initialRole === "farmer" || initialRole === "buyer"
      ? initialRole
      : currentRole
  );

  const [userName, setUserName] = useState("");
  const [email, setEmail] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [location, setLocation] = useState("");
  const [nicNumber, setNicNumber] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [formError, setFormError] = useState<string | null>(null);

  const placeholders = ROLE_PLACEHOLDERS[role];

  const handleProfilePicturePress = () => {
    Alert.alert("Profile Picture", "Select a profile photo from your device.");
  };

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
    setAppRole(role);
    router.push("/home");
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

      <View className="items-center my-6">
        <Pressable
          onPress={handleProfilePicturePress}
          accessibilityRole="button"
          accessibilityLabel="Upload Profile Picture"
          className="w-24 h-24 rounded-2xl border-2 border-dashed border-agro-primary bg-white items-center justify-center active:opacity-80"
        >
          <AgroImagePlusIcon size={30} />
        </Pressable>
        <Text className="text-xs font-medium text-agro-muted mt-2">
          Profile Picture
        </Text>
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
    </ScreenWrapper>
  );
}
