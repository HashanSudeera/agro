import { Stack } from "expo-router";
import React from "react";

export default function FarmerLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: "#FAF6DD" },
        animation: "fade",
      }}
    />
  );
}
