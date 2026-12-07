import React, { useEffect } from "react";
import { View } from "react-native";
import Animated, {
  cancelAnimation,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withRepeat,
  withSequence,
  withTiming,
} from "react-native-reanimated";

interface AudioWaveformProps {
  active: boolean;
}

const BAR_CONFIGS = [
  { rest: 10, peak: 18, delay: 0 },
  { rest: 18, peak: 26, delay: 90 },
  { rest: 12, peak: 22, delay: 180 },
  { rest: 20, peak: 28, delay: 60 },
  { rest: 12, peak: 18, delay: 140 },
];

function WaveformBar({
  active,
  rest,
  peak,
  delay,
}: {
  active: boolean;
  rest: number;
  peak: number;
  delay: number;
}) {
  const height = useSharedValue(rest);

  useEffect(() => {
    if (active) {
      height.value = withDelay(
        delay,
        withRepeat(
          withSequence(
            withTiming(peak, { duration: 220 }),
            withTiming(Math.max(6, rest - 4), { duration: 220 })
          ),
          -1,
          true
        )
      );
    } else {
      cancelAnimation(height);
      height.value = withTiming(rest, { duration: 160 });
    }

    return () => {
      cancelAnimation(height);
    };
  }, [active, rest, peak, delay, height]);

  const barStyle = useAnimatedStyle(() => ({
    height: height.value,
  }));

  return (
    <Animated.View
      style={[
        {
          width: 3.5,
          borderRadius: 999,
          backgroundColor: "#144D14",
        },
        barStyle,
      ]}
    />
  );
}

/**
 * Animated 5-bar voice waveform pill shown beside the Speaking button.
 */
export function AudioWaveform({ active }: AudioWaveformProps) {
  return (
    <View className="h-11 px-3.5 rounded-full bg-agro-surface border border-agro-border flex-row items-center justify-center gap-1.5">
      {BAR_CONFIGS.map((bar, idx) => (
        <WaveformBar
          key={idx}
          active={active}
          rest={bar.rest}
          peak={bar.peak}
          delay={bar.delay}
        />
      ))}
    </View>
  );
}
