import React from "react";
import { Text, View } from "react-native";

const GRAIN_OFFSETS = [
  { top: 24, inset: 46, angle: "38deg" },
  { top: 34, inset: 35, angle: "32deg" },
  { top: 47, inset: 27, angle: "25deg" },
  { top: 61, inset: 21, angle: "18deg" },
  { top: 76, inset: 17, angle: "10deg" },
  { top: 92, inset: 16, angle: "2deg" },
  { top: 108, inset: 18, angle: "-6deg" },
  { top: 123, inset: 23, angle: "-14deg" },
];

/**
 * Circular Agro brand emblem matching the splash logo screen:
 * green/gold rings, symmetrical paddy grains, AGRO wordmark with golden seed,
 * rising sun, terraced fields, and top/bottom dashed directional arcs.
 */
export function AgroLogo() {
  return (
    <View className="items-center justify-center py-8">
      {/* Top-left curved dashed golden arc indicator */}
      <View className="w-56 flex-row items-center justify-start pl-4 mb-2">
        <View
          style={{ transform: [{ rotate: "-14deg" }] }}
          className="w-24 border-t-[1.5px] border-dashed border-agro-gold"
        />
        <View
          style={{
            marginLeft: -2,
            marginTop: -6,
            borderTopWidth: 5,
            borderBottomWidth: 5,
            borderLeftWidth: 8,
            borderTopColor: "transparent",
            borderBottomColor: "transparent",
            borderLeftColor: "#D59F22",
          }}
        />
      </View>

      {/* Main circular crest */}
      <View className="w-56 h-56 rounded-full border-[4.5px] border-agro-accent items-center justify-center bg-agro-cream">
        <View className="w-[204px] h-[204px] rounded-full border-[2px] border-agro-gold items-center justify-center overflow-hidden">
          {/* Left paddy stalk grains */}
          {GRAIN_OFFSETS.map((grain, index) => (
            <View
              key={`left-${index}`}
              style={{
                top: grain.top,
                left: grain.inset,
                transform: [{ rotate: grain.angle }],
              }}
              className="absolute w-3.5 h-2 rounded-full bg-agro-gold border border-agro-gold"
            />
          ))}

          {/* Right paddy stalk grains */}
          {GRAIN_OFFSETS.map((grain, index) => (
            <View
              key={`right-${index}`}
              style={{
                top: grain.top,
                right: grain.inset,
                transform: [{ rotate: `-${grain.angle}` }],
              }}
              className="absolute w-3.5 h-2 rounded-full bg-agro-gold border border-agro-gold"
            />
          ))}

          {/* Center AGRO wordmark with golden seed above O */}
          <View className="flex-row items-center justify-center mt-2">
            <Text className="text-[31px] font-bold tracking-[2px] text-agro-accent">
              AGR
            </Text>
            <View className="items-center justify-center">
              <View
                style={{
                  transform: [{ rotate: "16deg" }],
                  borderTopLeftRadius: 8,
                  borderBottomRightRadius: 8,
                  borderTopRightRadius: 2,
                  borderBottomLeftRadius: 8,
                }}
                className="w-2.5 h-3.5 bg-agro-gold -mb-2.5 z-10"
              />
              <Text className="text-[31px] font-bold tracking-[2px] text-agro-accent">
                O
              </Text>
            </View>
          </View>

          {/* Rising sun above field terraces */}
          <View className="w-7 h-7 rounded-full bg-agro-gold mt-1.5" />

          {/* Curved terraced field lines */}
          <View className="items-center justify-center mt-1 w-36">
            <View className="w-32 h-1.5 rounded-full bg-agro-accent mb-1.5" />
            <View className="w-28 h-1.5 rounded-full bg-agro-gold mb-1.5" />
            <View className="w-24 h-1.5 rounded-full bg-agro-accent mb-1.5" />
            <View className="w-16 h-1 rounded-full bg-agro-gold" />
          </View>
        </View>
      </View>

      {/* Bottom-right curved dashed green arc indicator */}
      <View className="w-56 flex-row items-center justify-end pr-4 mt-2">
        <View
          style={{
            marginRight: -2,
            marginBottom: -6,
            borderTopWidth: 5,
            borderBottomWidth: 5,
            borderRightWidth: 8,
            borderTopColor: "transparent",
            borderBottomColor: "transparent",
            borderRightColor: "#468921",
          }}
        />
        <View
          style={{ transform: [{ rotate: "-14deg" }] }}
          className="w-24 border-t-[1.5px] border-dashed border-agro-accent"
        />
      </View>
    </View>
  );
}
