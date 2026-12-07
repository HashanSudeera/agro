import { router } from "expo-router";
import * as Speech from "expo-speech";
import { FilePenLine, Image as LucideImage, Mic } from "lucide-react-native";
import React, { useCallback, useEffect, useRef, useState } from "react";
import { Alert, Pressable, ScrollView, Text, View } from "react-native";
import Animated, {
  cancelAnimation,
  FadeIn,
  FadeInUp,
  LinearTransition,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withSequence,
  withTiming,
} from "react-native-reanimated";
import { SafeAreaView } from "react-native-safe-area-context";

import {
  AgroHeader,
  AudioWaveform,
  FarmerBottomNav,
  type FarmerTabKey,
  ScarecrowMascot,
} from "@/components";

interface VoiceChatMessage {
  id: string;
  sender: "ai" | "farmer";
  text: string;
}

interface VoiceTurnStep {
  aiMessages: string[];
  spokenPrompt: string;
  listeningLabel: string;
  simulatedFarmerReply: string;
}

const VOICE_FLOW_STEPS: VoiceTurnStep[] = [
  {
    aiMessages: ["Hello!", "What do you want to sell?"],
    spokenPrompt: "Hello! What do you want to sell?",
    listeningLabel: "Listening for crop name...",
    simulatedFarmerReply: "I want to sell carrot",
  },
  {
    aiMessages: ["How much quantity do you want to sell?"],
    spokenPrompt: "How much quantity do you want to sell?",
    listeningLabel: "Listening for quantity in kg...",
    simulatedFarmerReply: "100 kg",
  },
  {
    aiMessages: ["What price per kg in LKR?"],
    spokenPrompt: "What price per kilogram in LKR?",
    listeningLabel: "Listening for price in LKR...",
    simulatedFarmerReply: "250 LKR per kg",
  },
];

const FINAL_AI_MESSAGE =
  "Great! Your 100kg carrot listing at 250 LKR/kg is ready.";
const FINAL_SPOKEN_SUMMARY =
  "Great! Your 100 kilogram carrot listing at 250 rupees per kilogram is ready.";

/**
 * Farmer Home (AI Voice) screen combining Screen 07 & Screen 08 seamlessly.
 * Displays the animated waving & lip-syncing Scarecrow mascot, collapses the
 * manual listing button when voice chat opens, and runs a turn-by-turn
 * expo-speech + microphone voice listing flow.
 */
export default function FarmerHomeScreen() {
  const [activeTab, setActiveTab] = useState<FarmerTabKey>("home");
  const [isVoiceChatOpen, setIsVoiceChatOpen] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [turnIndex, setTurnIndex] = useState(0);
  const [isConversationComplete, setIsConversationComplete] = useState(false);
  const [messages, setMessages] = useState<VoiceChatMessage[]>([]);

  const scrollViewRef = useRef<React.ComponentRef<typeof ScrollView>>(null);
  const speechFallbackTimerRef = useRef<ReturnType<typeof setTimeout> | null>(
    null
  );
  const listenTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const isMountedRef = useRef(true);
  const hasGreetedRef = useRef(false);

  const pulseScale = useSharedValue(1);
  const pulseOpacity = useSharedValue(0.35);

  const clearTimers = useCallback(() => {
    if (speechFallbackTimerRef.current) {
      clearTimeout(speechFallbackTimerRef.current);
      speechFallbackTimerRef.current = null;
    }
    if (listenTimerRef.current) {
      clearTimeout(listenTimerRef.current);
      listenTimerRef.current = null;
    }
  }, []);

  const stopSpeechSafely = useCallback(() => {
    clearTimers();
    Speech.stop().catch(() => {});
    if (isMountedRef.current) {
      setIsSpeaking(false);
    }
  }, [clearTimers]);

  const speakUtterance = useCallback(
    (text: string) => {
      clearTimers();
      Speech.stop().catch(() => {});

      if (!isMountedRef.current) return;
      setIsSpeaking(true);

      // Safety timeout in case a platform TTS engine omits onDone
      const estimatedMs = Math.max(2200, text.length * 75);
      speechFallbackTimerRef.current = setTimeout(() => {
        if (isMountedRef.current) {
          setIsSpeaking(false);
        }
      }, estimatedMs);

      const finishSpeech = () => {
        if (speechFallbackTimerRef.current) {
          clearTimeout(speechFallbackTimerRef.current);
          speechFallbackTimerRef.current = null;
        }
        if (isMountedRef.current) {
          setIsSpeaking(false);
        }
      };

      try {
        Speech.speak(text, {
          language: "en-US",
          rate: 0.95,
          pitch: 1.0,
          onStart: () => {
            if (isMountedRef.current) setIsSpeaking(true);
          },
          onDone: finishSpeech,
          onStopped: finishSpeech,
          onError: finishSpeech,
        });
      } catch {
        finishSpeech();
      }
    },
    [clearTimers]
  );

  // Greet farmer on initial landing & cleanup speech/timers on unmount
  useEffect(() => {
    isMountedRef.current = true;
    if (!hasGreetedRef.current) {
      hasGreetedRef.current = true;
      speakUtterance("Welcome Govi mahattayo! Give me your command.");
    }
    return () => {
      isMountedRef.current = false;
      clearTimers();
      Speech.stop().catch(() => {});
    };
  }, [clearTimers, speakUtterance]);

  // Pulsing ring animation around the green microphone button while listening
  useEffect(() => {
    if (isListening) {
      pulseScale.value = withRepeat(
        withSequence(
          withTiming(1.24, { duration: 650 }),
          withTiming(1.0, { duration: 650 })
        ),
        -1,
        false
      );
      pulseOpacity.value = withRepeat(
        withSequence(
          withTiming(0.12, { duration: 650 }),
          withTiming(0.45, { duration: 650 })
        ),
        -1,
        false
      );
    } else {
      cancelAnimation(pulseScale);
      cancelAnimation(pulseOpacity);
      pulseScale.value = withTiming(1, { duration: 180 });
      pulseOpacity.value = withTiming(0.28, { duration: 180 });
    }

    return () => {
      cancelAnimation(pulseScale);
      cancelAnimation(pulseOpacity);
    };
  }, [isListening, pulseScale, pulseOpacity]);

  const pulseRingStyle = useAnimatedStyle(() => ({
    transform: [{ scale: pulseScale.value }],
    opacity: pulseOpacity.value,
  }));

  const appendAiStepMessages = useCallback(
    (stepIdx: number) => {
      const step = VOICE_FLOW_STEPS[stepIdx];
      if (!step) return;

      const nextMessages: VoiceChatMessage[] = step.aiMessages.map(
        (text, idx) => ({
          id: `ai-${stepIdx}-${idx}-${Date.now()}`,
          sender: "ai",
          text,
        })
      );

      setMessages((prev) => [...prev, ...nextMessages]);
      speakUtterance(step.spokenPrompt);
    },
    [speakUtterance]
  );

  const openVoiceConversation = () => {
    setIsVoiceChatOpen(true);
    setTurnIndex(0);
    setIsConversationComplete(false);
    setIsListening(false);
    setMessages([]);

    const initialStep = VOICE_FLOW_STEPS[0];
    setMessages(
      initialStep.aiMessages.map((text, idx) => ({
        id: `ai-0-${idx}-${Date.now()}`,
        sender: "ai",
        text,
      }))
    );
    speakUtterance(initialStep.spokenPrompt);
  };

  const closeVoiceConversation = () => {
    stopSpeechSafely();
    setIsListening(false);
    setIsVoiceChatOpen(false);
  };

  const handleMicButtonPress = () => {
    if (isConversationComplete) {
      openVoiceConversation();
      return;
    }

    if (isListening) {
      return;
    }

    // Stop current AI utterance if farmer interrupts to speak
    if (isSpeaking) {
      stopSpeechSafely();
    }

    const currentStep = VOICE_FLOW_STEPS[turnIndex];
    if (!currentStep) return;

    setIsListening(true);

    listenTimerRef.current = setTimeout(() => {
      if (!isMountedRef.current) return;

      setIsListening(false);
      setMessages((prev) => [
        ...prev,
        {
          id: `farmer-${turnIndex}-${Date.now()}`,
          sender: "farmer",
          text: currentStep.simulatedFarmerReply,
        },
      ]);

      const nextTurn = turnIndex + 1;
      if (nextTurn < VOICE_FLOW_STEPS.length) {
        setTurnIndex(nextTurn);
        appendAiStepMessages(nextTurn);
      } else {
        setIsConversationComplete(true);
        setMessages((prev) => [
          ...prev,
          {
            id: `ai-final-${Date.now()}`,
            sender: "ai",
            text: FINAL_AI_MESSAGE,
          },
        ]);
        speakUtterance(FINAL_SPOKEN_SUMMARY);
      }
    }, 1500);
  };

  const handleTabPress = (tab: FarmerTabKey) => {
    setActiveTab(tab);
    if (tab !== "home") {
      const label = tab.charAt(0).toUpperCase() + tab.slice(1);
      Alert.alert(label, `${label} section is coming soon.`);
      setActiveTab("home");
    }
  };

  const currentStep = VOICE_FLOW_STEPS[turnIndex];
  const micStatusText = isConversationComplete
    ? "Listing ready! Tap mic to start again."
    : isListening
      ? currentStep?.listeningLabel ?? "Listening..."
      : isSpeaking
        ? "Scarecrow is speaking..."
        : currentStep?.listeningLabel ?? "Tap microphone to reply...";

  return (
    <SafeAreaView className="flex-1 bg-agro-cream" edges={["top"]}>
      <AgroHeader
        title="Agro"
        showLeftBackArrow={isVoiceChatOpen}
        onBack={closeVoiceConversation}
        rightSlot={
          <Pressable
            onPress={() => router.push("/farmer/guide")}
            accessibilityRole="button"
            accessibilityLabel="Open Agro Guide"
            className="w-9 h-9 rounded-full border border-agro-primary items-center justify-center bg-agro-cream/60 active:opacity-75"
          >
            <LucideImage size={16} color="#144D14" strokeWidth={2} />
          </Pressable>
        }
      />

      <View className="flex-1 min-h-0 w-full max-w-md self-center px-5 pt-3">
        {/* Greeting Header (hidden once active voice conversation starts) */}
        {!isVoiceChatOpen ? (
          <View className="mb-3 shrink-0">
            <Text className="text-sm font-medium text-agro-muted">
              Good Morning
            </Text>
            <Text className="font-display text-2xl font-bold text-agro-primary mt-0.5">
              Welcome Govi mahattayo
            </Text>
          </View>
        ) : null}

        {/* Command Subheader */}
        <View className="items-center mb-3 shrink-0">
          <Text className="text-lg font-bold text-agro-ink">
            Give me your command
          </Text>
          <Text className="text-xs font-medium text-agro-primary mt-0.5">
            {isVoiceChatOpen
              ? "I will create your listing step by step"
              : "I will create your harvest listing"}
          </Text>
        </View>

        {/* Persistent Animated Scarecrow Card (Large in Screen 07, Compact Row in Screen 08) */}
        <Animated.View layout={LinearTransition.duration(260)} className="shrink-0">
          {isVoiceChatOpen ? (
            <View className="w-full rounded-2xl bg-white border border-agro-border px-3.5 py-2.5 flex-row items-center gap-3.5 mb-3">
              <ScarecrowMascot isSpeaking={isSpeaking} compact />

              <View className="flex-1 justify-center">
                <Text className="text-sm font-bold text-agro-primary">
                  Scarecrow Assistant
                </Text>
                <Text className="text-xs text-agro-muted mt-0.5">
                  {isSpeaking
                    ? "Speaking aloud..."
                    : isListening
                      ? "Listening to your voice..."
                      : "Tap the mic below to answer"}
                </Text>
                <View className="mt-2 self-start">
                  <AudioWaveform active={isSpeaking || isListening} />
                </View>
              </View>
            </View>
          ) : (
            <View className="w-full rounded-3xl bg-white border border-agro-border py-4 px-4 items-center justify-center mb-4">
              <ScarecrowMascot isSpeaking={isSpeaking} />
            </View>
          )}
        </Animated.View>

        {/* Screen 07 Initial Controls vs Screen 08 Step-by-Step Voice Thread */}
        {!isVoiceChatOpen ? (
          <ScrollView
            className="flex-1 min-h-0"
            contentContainerClassName="pb-4 items-center"
            showsVerticalScrollIndicator={false}
          >
            <View className="flex-row items-center justify-center gap-3">
              <Pressable
                onPress={openVoiceConversation}
                accessibilityRole="button"
                accessibilityLabel="Start voice listing conversation"
                className="bg-agro-primary rounded-full px-5 py-3 flex-row items-center gap-2.5 active:bg-agro-primary-hover"
              >
                <Mic size={17} color="#FFFFFF" strokeWidth={2.2} />
                <Text className="text-sm font-semibold text-white">
                  {isSpeaking
                    ? "Speaking... Tap to Pause"
                    : "Speaking... Tap to Start"}
                </Text>
              </Pressable>

              <AudioWaveform active={isSpeaking} />
            </View>

            <Pressable
              onPress={openVoiceConversation}
              accessibilityRole="button"
              className="mt-3.5 py-1 active:opacity-70"
            >
              <Text className="text-sm font-medium text-agro-primary underline">
                Open full voice conversation
              </Text>
            </Pressable>

            {/* Post AD Manually Button (Smoothly hidden in Active Voice State) */}
            <Pressable
              onPress={() =>
                Alert.alert(
                  "Post AD Manually",
                  "Manual harvest listing form selected."
                )
              }
              accessibilityRole="button"
              accessibilityLabel="Post AD Manually"
              className="w-full mt-5 bg-agro-surface border border-agro-border rounded-2xl py-4 px-5 flex-row items-center justify-center gap-2.5 active:bg-agro-surface-alt"
            >
              <FilePenLine size={18} color="#144D14" strokeWidth={2} />
              <Text className="text-base font-semibold text-agro-ink">
                Post AD Manually
              </Text>
            </Pressable>
          </ScrollView>
        ) : (
          <View className="flex-1 min-h-0">
            {/* Scrollable Voice Chat Bubbles */}
            <View className="flex-1 min-h-0">
              <ScrollView
                ref={scrollViewRef}
                className="flex-1"
                contentContainerClassName="gap-3 pb-3"
                showsVerticalScrollIndicator={false}
                onContentSizeChange={() =>
                  scrollViewRef.current?.scrollToEnd({ animated: true })
                }
              >
                {messages.map((msg) => {
                  const isAi = msg.sender === "ai";
                  return (
                    <Animated.View
                      key={msg.id}
                      entering={FadeInUp.duration(220)}
                      className={
                        isAi
                          ? "self-start max-w-[88%]"
                          : "self-end max-w-[82%]"
                      }
                    >
                      <View
                        className={
                          isAi
                            ? "flex-row items-center gap-2.5"
                            : "flex-row items-center justify-end"
                        }
                      >
                        {isAi ? (
                          <View className="w-8 h-8 rounded-full bg-agro-surface border border-agro-primary/50 items-center justify-center shrink-0">
                            <LucideImage
                              size={14}
                              color="#144D14"
                              strokeWidth={2}
                            />
                          </View>
                        ) : null}

                        <View
                          className={
                            isAi
                              ? "bg-white border border-agro-border rounded-2xl px-4 py-2.5 flex-row items-center gap-2 shrink"
                              : "bg-agro-primary rounded-2xl px-4 py-2.5 flex-row items-center gap-2"
                          }
                        >
                          <Mic
                            size={15}
                            color={isAi ? "#144D14" : "#FFFFFF"}
                            strokeWidth={2.2}
                          />
                          <Text
                            className={
                              isAi
                                ? "text-sm font-medium text-agro-ink shrink"
                                : "text-sm font-semibold text-white shrink"
                            }
                          >
                            {msg.text}
                          </Text>
                        </View>
                      </View>
                    </Animated.View>
                  );
                })}

                {isConversationComplete ? (
                  <Animated.View
                    entering={FadeIn.delay(150).duration(250)}
                    className="mt-2 self-center"
                  >
                    <Pressable
                      onPress={() =>
                        Alert.alert(
                          "Listing Published",
                          "100kg Carrot at LKR 250/kg has been submitted!"
                        )
                      }
                      className="bg-agro-primary rounded-full px-5 py-2.5 active:bg-agro-primary-hover"
                    >
                      <Text className="text-xs font-semibold text-white">
                        Confirm & Publish Listing
                      </Text>
                    </Pressable>
                  </Animated.View>
                ) : null}
              </ScrollView>
            </View>

            {/* Pinned Bottom Pulsing Green Microphone Control (Always Visible) */}
            <View className="shrink-0 items-center pt-3 pb-3 bg-agro-cream border-t border-agro-border/40">
              <View className="items-center justify-center">
                <Animated.View
                  style={[
                    {
                      position: "absolute",
                      width: 80,
                      height: 80,
                      borderRadius: 24,
                      backgroundColor: "#144D14",
                    },
                    pulseRingStyle,
                  ]}
                />
                <Pressable
                  onPress={handleMicButtonPress}
                  accessibilityRole="button"
                  accessibilityLabel={micStatusText}
                  className="w-[68px] h-[68px] rounded-[20px] bg-agro-primary items-center justify-center active:bg-agro-primary-hover"
                >
                  <Mic size={28} color="#F7F4E1" strokeWidth={2.2} />
                </Pressable>
              </View>

              <Text className="text-xs font-medium text-agro-muted mt-2 text-center">
                {micStatusText}
              </Text>
            </View>
          </View>
        )}
      </View>

      <FarmerBottomNav activeTab={activeTab} onTabPress={handleTabPress} />
    </SafeAreaView>
  );
}
