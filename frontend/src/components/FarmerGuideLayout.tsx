import React from "react";
import { Pressable, Text, View } from "react-native";
import Animated, { FadeInLeft, FadeInRight } from "react-native-reanimated";
import { SafeAreaView } from "react-native-safe-area-context";

import { AgroArrowRightIcon } from "./AgroIcons";
import { GuideProgressDots } from "./GuideProgressDots";

export interface FarmerGuideStepData {
  badge: string;
  title: string;
  description: string;
  primaryLabel: string;
  renderPreview: () => React.ReactNode;
}

interface FarmerGuideLayoutProps {
  step: FarmerGuideStepData;
  currentStep: number;
  totalSteps: number;
  direction: "forward" | "backward";
  onSkip: () => void;
  onBack: () => void;
  onNext: () => void;
}

/**
 * Shared two-tone curved onboarding shell for the 4-step Agro Farmer Guide.
 */
export function FarmerGuideLayout({
  step,
  currentStep,
  totalSteps,
  direction,
  onSkip,
  onBack,
  onNext,
}: FarmerGuideLayoutProps) {
  const isFirstStep = currentStep === 0;
  const stepEntering =
    direction === "forward"
      ? FadeInRight.duration(300).springify().damping(18)
      : FadeInLeft.duration(300).springify().damping(18);

  return (
    <SafeAreaView className="flex-1 bg-agro-cream" edges={["top"]}>
      <View className="flex-1 w-full max-w-md self-center justify-between">
        {/* Top bar: Agro Guide + Skip */}
        <View className="flex-row items-center justify-between px-6 pt-3 pb-2">
          <Text className="font-display text-xl font-bold text-agro-primary">
            Agro Guide
          </Text>
          <Pressable
            onPress={onSkip}
            hitSlop={10}
            accessibilityRole="button"
            accessibilityLabel="Skip guide"
            className="py-1 px-2 active:opacity-60"
          >
            <Text className="text-sm font-medium text-agro-muted">Skip</Text>
          </Pressable>
        </View>

        {/* Top Cream Illustration Zone */}
        <View className="flex-1 items-center justify-center py-4">
          <Animated.View
            key={`preview-${currentStep}`}
            entering={stepEntering}
            className="w-full items-center justify-center"
          >
            {step.renderPreview()}
          </Animated.View>
        </View>

        {/* Bottom Curved Dark Forest Green Section */}
        <View className="w-full overflow-hidden pt-7">
          {/* Smooth upward dome cap matching the curved transition */}
          <View
            style={{
              width: 1500,
              height: 1500,
              borderRadius: 750,
              top: 0,
              alignSelf: "center",
            }}
            className="absolute bg-agro-primary"
          />

          <SafeAreaView edges={["bottom"]} className="bg-transparent">
            <View className="px-6 pt-6 pb-6 justify-between min-h-[340px]">
              {/* Step Pill + Animated Copy */}
              <Animated.View
                key={`copy-${currentStep}`}
                entering={stepEntering}
                className="items-center"
              >
                <View className="rounded-full bg-white/15 px-3.5 py-1 mb-4">
                  <Text className="text-xs font-medium tracking-wider text-white">
                    {step.badge}
                  </Text>
                </View>

                <Text className="font-display text-[26px] leading-8 font-bold text-white text-center">
                  {step.title}
                </Text>

                <Text className="text-sm leading-6 text-white/90 text-center mt-3 px-2">
                  {step.description}
                </Text>
              </Animated.View>

              {/* Progress Dots + Action Row */}
              <View className="mt-8 gap-5">
                <GuideProgressDots
                  totalSteps={totalSteps}
                  currentStep={currentStep}
                />

                <View className="flex-row items-center gap-3">
                  {!isFirstStep ? (
                    <Pressable
                      onPress={onBack}
                      accessibilityRole="button"
                      accessibilityLabel="Previous step"
                      className="rounded-2xl bg-white/15 px-6 py-4 items-center justify-center active:opacity-80"
                    >
                      <Text className="text-base font-semibold text-white">
                        Back
                      </Text>
                    </Pressable>
                  ) : null}

                  <Pressable
                    onPress={onNext}
                    accessibilityRole="button"
                    accessibilityLabel={step.primaryLabel}
                    className="flex-1 rounded-2xl bg-agro-cream py-4 px-5 flex-row items-center justify-center gap-2 active:opacity-90"
                  >
                    <Text className="text-base font-semibold text-agro-primary">
                      {step.primaryLabel}
                    </Text>
                    <AgroArrowRightIcon size={16} color="#11520B" />
                  </Pressable>
                </View>
              </View>
            </View>
          </SafeAreaView>
        </View>
      </View>
    </SafeAreaView>
  );
}
