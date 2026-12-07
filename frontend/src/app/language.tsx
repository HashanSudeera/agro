import { router } from "expo-router";
import React, { useState } from "react";
import { Text, View } from "react-native";

import {
  AgroButton,
  AgroHeader,
  LanguageOptionCard,
  ScreenWrapper,
} from "@/components";

type LanguageCode = "si" | "en";

const LANGUAGES: {
  code: LanguageCode;
  title: string;
  subtitle: string;
}[] = [
  {
    code: "si",
    title: "සිංහල",
    subtitle: "Sinhala",
  },
  {
    code: "en",
    title: "English",
    subtitle: "Default marketplace language",
  },
];

/**
 * Language Selection Screen (Image 1) allowing the user to pick Sinhala or English.
 */
export default function LanguageSelectionScreen() {
  const [selectedLanguage, setSelectedLanguage] = useState<LanguageCode>("en");

  return (
    <ScreenWrapper
      header={<AgroHeader />}
      scrollable
      contentClassName="px-5 pt-7"
      footer={
        <AgroButton
          label="Continue"
          onPress={() => router.push("/marketplace")}
        />
      }
    >
      <View className="mb-6">
        <Text className="agro-heading-serif text-3xl leading-9">
          Choose Your Language
        </Text>
        <Text className="text-base leading-6 text-agro-muted mt-2">
          Select your preferred language to browse harvests and speak with our
          voice assistant.
        </Text>
      </View>

      <View className="gap-4">
        {LANGUAGES.map((lang) => (
          <LanguageOptionCard
            key={lang.code}
            title={lang.title}
            subtitle={lang.subtitle}
            selected={selectedLanguage === lang.code}
            onPress={() => setSelectedLanguage(lang.code)}
          />
        ))}
      </View>
    </ScreenWrapper>
  );
}
