import { router } from "expo-router";
import React, { useState } from "react";

import {
  ApprovalAlertGuidePreview,
  BuyerChatGuidePreview,
  FarmerGuideLayout,
  type FarmerGuideStepData,
  ManualPostGuidePreview,
  VoiceGuidePreview,
} from "@/components";

const FARMER_GUIDE_STEPS: FarmerGuideStepData[] = [
  {
    badge: "Guide 01 of 04",
    title: "Speak to List Your Harvest",
    description:
      "Tell our friendly scarecrow assistant what crop you grew and how many kilograms you have\u2014no typing needed.",
    primaryLabel: "Next",
    renderPreview: () => <VoiceGuidePreview />,
  },
  {
    badge: "Guide 02 of 04",
    title: "Or Post Manually Anytime",
    description:
      "Prefer typing? Tap Post AD Manually to set your category, LKR price range, harvest date, and farm photos.",
    primaryLabel: "Next",
    renderPreview: () => <ManualPostGuidePreview />,
  },
  {
    badge: "Guide 03 of 04",
    title: "Track Approvals & Alerts",
    description:
      "Check your Gig tab to edit active listings and view instant admin updates in your Alerts feed.",
    primaryLabel: "Next",
    renderPreview: () => <ApprovalAlertGuidePreview />,
  },
  {
    badge: "Guide 04 of 04",
    title: "Chat Directly with Buyers",
    description:
      "Receive counter-offers, agree on delivery terms, and build trusted 5-star reviews across Sri Lanka.",
    primaryLabel: "Start Selling",
    renderPreview: () => <BuyerChatGuidePreview />,
  },
];

/**
 * 4-step Farmer Onboarding Guide (20a - 20d) shown after Farmer registration.
 */
export default function FarmerGuideScreen() {
  const [currentStep, setCurrentStep] = useState(0);
  const [direction, setDirection] = useState<"forward" | "backward">("forward");

  const totalSteps = FARMER_GUIDE_STEPS.length;
  const activeStep = FARMER_GUIDE_STEPS[currentStep];

  const handleComplete = () => {
    router.replace("/farmer/index");
  };

  const handleNext = () => {
    if (currentStep < totalSteps - 1) {
      setDirection("forward");
      setCurrentStep((prev) => prev + 1);
      return;
    }
    handleComplete();
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setDirection("backward");
      setCurrentStep((prev) => prev - 1);
    }
  };

  return (
    <FarmerGuideLayout
      step={activeStep}
      currentStep={currentStep}
      totalSteps={totalSteps}
      direction={direction}
      onSkip={handleComplete}
      onBack={handleBack}
      onNext={handleNext}
    />
  );
}
