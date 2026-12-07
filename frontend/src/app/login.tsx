import { router } from "expo-router";
import React, { useState } from "react";
import { Alert, Text, View } from "react-native";

import {
  AgroButton,
  AgroCheckCircleIcon,
  AgroInput,
  AgroLeafIcon,
  AgroUserPlusIcon,
  RoleToggle,
  ScreenWrapper,
  type UserRole,
} from "@/components";
import { useUserRole } from "@/context/RoleContext";

/**
 * Login Screen (Image 3) with role selection, email/password fields,
 * Google sign-in button, and navigation to Farmer Home or Buyer marketplace.
 */
export default function LoginScreen() {
  const { role: currentRole, setRole: setAppRole } = useUserRole();
  const [role, setRole] = useState<UserRole>(currentRole);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleSignIn = () => {
    if (!email.trim() || !password.trim()) {
      setErrorMessage("Please enter your email and password.");
      return;
    }
    setErrorMessage(null);
    setAppRole(role);
    if (role === "farmer") {
      router.replace("/farmer");
      return;
    }
    router.push("/home");
  };

  const handleGoogleSignIn = () => {
    Alert.alert("Google Sign-In", "Continue with your Google account.");
  };

  return (
    <ScreenWrapper
      scrollable
      contentClassName="px-6 py-8 justify-center"
    >
      <View className="items-center mb-6">
        <View className="w-14 h-14 rounded-full bg-agro-primary items-center justify-center">
          <AgroLeafIcon size={26} />
        </View>
        <Text className="font-display text-3xl font-bold text-agro-primary mt-4">
          Login
        </Text>
        <Text className="text-base text-agro-muted text-center mt-1.5">
          Welcome back to Agro marketplace
        </Text>
      </View>

      <View className="mb-5">
        <RoleToggle value={role} onChange={setRole} />
      </View>

      <View className="w-full">
        <AgroInput
          label="Email"
          placeholder={
            role === "farmer" ? "kasun.p@agro.lk" : "priya.sharma@kitchen.lk"
          }
          value={email}
          onChangeText={(text) => {
            setEmail(text);
            if (errorMessage) setErrorMessage(null);
          }}
          keyboardType="email-address"
          autoCapitalize="none"
          autoComplete="email"
        />

        <AgroInput
          label="Password"
          placeholder="Enter your password"
          value={password}
          onChangeText={(text) => {
            setPassword(text);
            if (errorMessage) setErrorMessage(null);
          }}
          secureTextEntry
          autoCapitalize="none"
          containerClassName="mb-2"
        />

        {errorMessage ? (
          <Text className="text-xs text-red-700 mb-3">{errorMessage}</Text>
        ) : null}

        <AgroButton
          label="Sign In"
          onPress={handleSignIn}
          className="mt-3"
        />

        <View className="gap-3 mt-6">
          <AgroButton
            label="Join using Google account"
            variant="secondary"
            leftIcon={<AgroCheckCircleIcon variant="outline" size={20} />}
            onPress={handleGoogleSignIn}
          />

          <AgroButton
            label="Create Account"
            variant="outline"
            leftIcon={<AgroUserPlusIcon size={18} />}
            onPress={() => router.push("/register")}
          />
        </View>
      </View>
    </ScreenWrapper>
  );
}
