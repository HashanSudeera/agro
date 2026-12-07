import React, { useEffect } from "react";
import { View } from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from "react-native-reanimated";

interface GuideProgressDotsProps {
  totalSteps: number;
  currentStep: number;
}

function ProgressDot({ active }: { active: boolean }) {
  const width = useSharedValue(active ? 28 : 8);
  const opacity = useSharedValue(active ? 1 : 0.35);

  useEffect(() => {
    width.value = withSpring(active ? 28 : 8, {
      damping: 16,
      stiffness: 180,
    });
    opacity.value = withTiming(active ? 1 : 0.35, { duration: 220 });
  }, [active, width, opacity]);

  const animatedStyle = useAnimatedStyle(() => ({
    width: width.value,
    opacity: opacity.value,
  }));

  return (
    <Animated.View
      style={animatedStyle}
      className="h-2 rounded-full bg-agro-cream"
    />
  );
}

/**
 * Animated 4-dot progress indicator with an expanding pill for the active step.
 */
export function GuideProgressDots({
  totalSteps,
  currentStep,
}: GuideProgressDotsProps) {
  return (
    <View
      accessibilityRole="progressbar"
      accessibilityValue={{ min: 1, max: totalSteps, now: currentStep + 1 }}
      className="flex-row items-center justify-center gap-2.5"
    >
      {Array.from({ length: totalSteps }).map((_, index) => (
        <ProgressDot key={index} active={index === currentStep} />
      ))}
    </View>
  );
}
