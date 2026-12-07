import { router, useLocalSearchParams } from "expo-router";
import React, { useState } from "react";
import { Pressable, Text, View } from "react-native";

import {
  AgroAlertTriangleIcon,
  AgroBottomNav,
  AgroButton,
  AgroCheckCircleIcon,
  AgroHeader,
  AgroImagePlaceholderIcon,
  AgroImagePlusIcon,
  AgroInput,
  AgroPinIcon,
  AgroShieldCheckIcon,
  ScreenWrapper,
} from "@/components";

interface ReportReason {
  id: string;
  title: string;
  description: string;
}

const REPORT_REASONS: ReportReason[] = [
  {
    id: "misleading-info",
    title: "Misleading price or quantity",
    description: "Listed LKR/kg rate or stock does not match actual offer.",
  },
  {
    id: "unclear-photos",
    title: "Fake or unclear harvest photos",
    description: "Photos appear reused, edited, or unrelated to the crop.",
  },
  {
    id: "suspected-fraud",
    title: "Suspected scam or fraud",
    description: "Unusual advance payment requests or suspicious behavior.",
  },
  {
    id: "poor-quality",
    title: "Spoiled or low-quality produce",
    description: "Delivered or inspected harvest quality is poor.",
  },
  {
    id: "spam-duplicate",
    title: "Duplicate or spam listing",
    description: "Repeated listing posted multiple times.",
  },
  {
    id: "other",
    title: "Other issue",
    description: "Explain another concern in the details box below.",
  },
];

/**
 * Report Listing Screen linked from Product Detail, allowing buyers
 * to select a reason, attach details/evidence, and submit a marketplace review.
 */
export default function ReportListingScreen() {
  const params = useLocalSearchParams<{
    title?: string;
    price?: string;
    location?: string;
    seller?: string;
  }>();

  const listingTitle = params.title ?? "Red Onions";
  const listingPrice = params.price ?? "380";
  const listingLocation = params.location ?? "Jaffna, Sri Lanka";
  const sellerName = params.seller ?? "Sunil Perera";

  const [selectedReason, setSelectedReason] = useState<string | null>(null);
  const [details, setDetails] = useState("");
  const [evidenceAttached, setEvidenceAttached] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleBack = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace("/product");
    }
  };

  const handleSubmit = () => {
    if (!selectedReason) {
      setFormError("Please select a reason for reporting this listing.");
      return;
    }
    if (selectedReason === "other" && !details.trim()) {
      setFormError("Please describe the issue in the details field.");
      return;
    }
    setFormError(null);
    setSubmitted(true);
  };

  const selectedReasonLabel =
    REPORT_REASONS.find((item) => item.id === selectedReason)?.title ?? "";

  return (
    <ScreenWrapper
      header={<AgroHeader showBack showProfileAction />}
      scrollable
      contentClassName="px-4 pt-3.5 pb-6"
      flushFooter
      footer={<AgroBottomNav activeTab="home" />}
    >
      {/* Reported Produce Summary Card */}
      <View className="agro-card p-4">
        <View className="self-start flex-row items-center gap-1.5 bg-agro-danger-bg border border-agro-danger-border rounded-full px-3 py-1">
          <AgroAlertTriangleIcon size={13} color="#5C1A1A" />
          <Text className="text-[11px] font-bold tracking-wider text-agro-danger-text">
            REPORT LISTING
          </Text>
        </View>

        <View className="flex-row items-center gap-3 mt-3">
          <View className="w-14 h-14 rounded-xl bg-agro-surface-alt border border-agro-border items-center justify-center">
            <AgroImagePlaceholderIcon size={24} color="#11520B" />
          </View>

          <View className="flex-1">
            <Text className="agro-heading-serif text-xl">{listingTitle}</Text>
            <Text className="text-xs font-medium text-agro-ink mt-0.5">
              Seller: {sellerName}
            </Text>
            <View className="flex-row items-center gap-1 mt-0.5">
              <AgroPinIcon size={12} color="#11520B" />
              <Text className="text-xs text-agro-muted">{listingLocation}</Text>
            </View>
          </View>

          <View className="bg-agro-primary rounded-full px-2.5 py-1">
            <Text className="font-mono text-xs font-semibold text-white">
              LKR {listingPrice}
            </Text>
          </View>
        </View>
      </View>

      {submitted ? (
        <View className="agro-card-white p-6 mt-4 items-center">
          <View className="w-14 h-14 rounded-full bg-agro-primary items-center justify-center">
            <AgroShieldCheckIcon size={28} color="#FFFFFF" />
          </View>

          <Text className="agro-heading-serif text-2xl text-center mt-4">
            Report Submitted
          </Text>

          <Text className="text-sm text-agro-muted text-center leading-5 mt-2">
            Thank you for helping keep Agro safe. Our moderation team will
            review &ldquo;{listingTitle}&rdquo; for:{" "}
            <Text className="font-semibold text-agro-ink">
              {selectedReasonLabel}
            </Text>
            .
          </Text>

          <View className="w-full gap-2.5 mt-6">
            <AgroButton
              label="Back to Listing"
              variant="primary"
              onPress={handleBack}
            />
            <AgroButton
              label="Browse Marketplace"
              variant="secondary"
              onPress={() => router.replace("/home")}
            />
          </View>
        </View>
      ) : (
        <>
          {/* Reason Selection Card */}
          <View className="agro-card-white p-4 mt-3.5">
            <Text className="text-base font-bold text-agro-primary">
              Why are you reporting this listing?
            </Text>
            <Text className="text-xs text-agro-muted mt-0.5 mb-3">
              Select the reason that best describes the issue.
            </Text>

            <View className="gap-2.5">
              {REPORT_REASONS.map((reason) => {
                const isSelected = selectedReason === reason.id;
                return (
                  <Pressable
                    key={reason.id}
                    onPress={() => {
                      setSelectedReason(reason.id);
                      if (formError) setFormError(null);
                    }}
                    accessibilityRole="radio"
                    accessibilityState={{ selected: isSelected }}
                    accessibilityLabel={reason.title}
                    className={`rounded-xl px-3.5 py-3 flex-row items-center justify-between gap-3 border ${
                      isSelected
                        ? "bg-agro-surface border-agro-primary"
                        : "bg-agro-cream/60 border-agro-border"
                    } active:opacity-85`}
                  >
                    <View className="flex-1">
                      <Text
                        className={`text-sm font-semibold ${
                          isSelected ? "text-agro-primary" : "text-agro-ink"
                        }`}
                      >
                        {reason.title}
                      </Text>
                      <Text className="text-xs text-agro-muted mt-0.5">
                        {reason.description}
                      </Text>
                    </View>

                    {isSelected ? (
                      <AgroCheckCircleIcon variant="filled" size={22} />
                    ) : (
                      <View className="w-[22px] h-[22px] rounded-full border-[1.75px] border-agro-border bg-white" />
                    )}
                  </Pressable>
                );
              })}
            </View>
          </View>

          {/* Details & Optional Evidence Card */}
          <View className="agro-card-white p-4 mt-3.5">
            <AgroInput
              label="Additional Details (Optional)"
              placeholder="Share what happened, chat offer discrepancies, or delivery issues..."
              value={details}
              onChangeText={(text) => {
                setDetails(text);
                if (formError) setFormError(null);
              }}
              multiline
              inputClassName="min-h-[88px]"
            />

            <Text className="text-sm font-semibold text-agro-ink mb-2">
              Evidence Photo (Optional)
            </Text>
            <Pressable
              onPress={() => setEvidenceAttached((prev) => !prev)}
              accessibilityRole="button"
              accessibilityLabel="Attach evidence photo"
              className={`w-full rounded-xl border-2 border-dashed py-4 px-4 flex-row items-center justify-center gap-3 ${
                evidenceAttached
                  ? "border-agro-primary bg-agro-surface-alt"
                  : "border-agro-border bg-agro-cream/40"
              } active:opacity-85`}
            >
              <AgroImagePlusIcon size={24} color="#11520B" />
              <Text className="text-sm font-medium text-agro-primary">
                {evidenceAttached
                  ? "1 Evidence Photo Attached (Tap to remove)"
                  : "Tap to attach screenshot or crop photo"}
              </Text>
            </Pressable>

            {formError ? (
              <Text className="text-xs text-red-700 mt-3">{formError}</Text>
            ) : null}
          </View>

          {/* Cancel / Submit Action Row */}
          <View className="flex-row gap-3 mt-4">
            <View className="flex-1">
              <AgroButton
                label="Cancel"
                variant="secondary"
                size="sm"
                onPress={handleBack}
              />
            </View>
            <View className="flex-1">
              <AgroButton
                label="Submit Report"
                variant="destructive"
                size="sm"
                onPress={handleSubmit}
              />
            </View>
          </View>
        </>
      )}
    </ScreenWrapper>
  );
}
