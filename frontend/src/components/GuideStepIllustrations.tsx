import React, { useEffect } from "react";
import { Text, View } from "react-native";
import Animated, {
  FadeIn,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withSpring,
  withTiming,
} from "react-native-reanimated";

import {
  AgroBellIcon,
  AgroImagePlaceholderIcon,
  AgroListEditIcon,
  AgroMicIcon,
} from "./AgroIcons";

function AnimatedScaleCard({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const scale = useSharedValue(0.93);
  const opacity = useSharedValue(0);

  useEffect(() => {
    scale.value = withSpring(1, { damping: 16, stiffness: 150 });
    opacity.value = withTiming(1, { duration: 300 });
  }, [scale, opacity]);

  const style = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
    opacity: opacity.value,
  }));

  return (
    <Animated.View style={style} className={className}>
      {children}
    </Animated.View>
  );
}

/**
 * Step 1 (01 / 04): Scarecrow voice assistant illustration placeholder + speech bubble.
 */
export function VoiceGuidePreview() {
  const bubbleOpacity = useSharedValue(0);
  const bubbleScale = useSharedValue(0.9);

  useEffect(() => {
    bubbleOpacity.value = withDelay(140, withTiming(1, { duration: 280 }));
    bubbleScale.value = withDelay(
      140,
      withSpring(1, { damping: 15, stiffness: 160 })
    );
  }, [bubbleOpacity, bubbleScale]);

  const bubbleStyle = useAnimatedStyle(() => ({
    opacity: bubbleOpacity.value,
    transform: [{ scale: bubbleScale.value }],
  }));

  return (
    <View className="items-center justify-center w-full px-6">
      <AnimatedScaleCard className="w-48 h-48 rounded-full bg-agro-surface border-2 border-agro-border items-center justify-center">
        <AgroImagePlaceholderIcon size={44} />
      </AnimatedScaleCard>

      <Animated.View
        style={bubbleStyle}
        className="mt-5 bg-agro-primary rounded-full px-5 py-2.5 flex-row items-center gap-2.5"
      >
        <AgroMicIcon size={16} color="#FFFFFF" />
        <Text className="text-sm font-medium text-white">
          &ldquo;I want to sell 100kg carrots&rdquo;
        </Text>
      </Animated.View>
    </View>
  );
}

/**
 * Step 2 (02 / 04): Manual listing preview card showing Post AD Manually button.
 */
export function ManualPostGuidePreview() {
  return (
    <View className="w-full px-7">
      <AnimatedScaleCard className="w-full bg-white rounded-3xl border border-agro-border/80 px-5 py-6 items-center">
        <View className="w-12 h-12 rounded-full bg-agro-surface items-center justify-center mb-4">
          <AgroListEditIcon size={22} />
        </View>

        <View className="w-full bg-agro-primary rounded-full py-3.5 px-5 items-center justify-center">
          <Text className="text-sm font-semibold text-white">
            Post AD Manually
          </Text>
        </View>

        <Text className="text-xs leading-5 text-agro-muted text-center mt-4 px-2">
          Choose category, quantity in kg, and upload up to 5 farm photos.
        </Text>
      </AnimatedScaleCard>
    </View>
  );
}

/**
 * Step 3 (03 / 04): Listing approval & live alert preview card.
 */
export function ApprovalAlertGuidePreview() {
  return (
    <View className="w-full px-7">
      <AnimatedScaleCard className="w-full bg-white rounded-3xl border border-agro-border/80 p-4">
        <View className="flex-row items-center justify-between gap-3">
          <View className="w-14 h-14 rounded-2xl bg-agro-surface items-center justify-center">
            <AgroImagePlaceholderIcon size={24} />
          </View>

          <View className="flex-1">
            <Text className="text-base font-bold text-agro-ink">Red Onions</Text>
            <Text className="text-xs font-medium text-agro-primary mt-0.5">
              LKR 380 / kg
            </Text>
          </View>

          <View className="rounded-full bg-[#B9F4B1] px-3 py-1">
            <Text className="text-[11px] font-semibold text-agro-primary">
              Approved
            </Text>
          </View>
        </View>

        <Animated.View
          entering={FadeIn.delay(180).duration(300)}
          className="mt-4 bg-agro-surface rounded-xl px-3.5 py-2.5 flex-row items-center gap-2.5"
        >
          <AgroBellIcon size={15} />
          <Text className="text-xs font-medium text-agro-ink">
            Listing #2541 is now live!
          </Text>
        </Animated.View>
      </AnimatedScaleCard>
    </View>
  );
}

/**
 * Step 4 (04 / 04): Buyer-to-farmer chat bubble preview card.
 */
export function BuyerChatGuidePreview() {
  return (
    <View className="w-full px-7">
      <AnimatedScaleCard className="w-full bg-white rounded-3xl border border-agro-border/80 p-4 gap-3">
        <Animated.View
          entering={FadeIn.delay(100).duration(280)}
          className="self-start max-w-[82%] bg-agro-surface rounded-2xl rounded-tl-sm px-4 py-3"
        >
          <Text className="text-xs leading-5 font-medium text-agro-ink">
            Can we book 100kg at 420 LKR/kg?
          </Text>
        </Animated.View>

        <Animated.View
          entering={FadeIn.delay(240).duration(280)}
          className="self-end max-w-[82%] bg-agro-primary rounded-2xl rounded-tr-sm px-4 py-3"
        >
          <Text className="text-xs leading-5 font-medium text-white">
            Deal! Ready for morning dispatch.
          </Text>
        </Animated.View>
      </AnimatedScaleCard>
    </View>
  );
}
