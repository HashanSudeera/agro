import { router } from "expo-router";
import React from "react";
import { Alert, Pressable, Text, View } from "react-native";

import {
  AgroBottomNav,
  AgroGlobeIcon,
  AgroHeader,
  AgroMailIcon,
  AgroMediaPreview,
  AgroPhoneIcon,
  AgroStarIcon,
  AgroVerifiedBadgeIcon,
  ScreenWrapper,
} from "@/components";
import { useUserRole } from "@/context/RoleContext";

interface BuyerReview {
  id: string;
  author: string;
  age: string;
  rating: number;
  comment: string;
}

const BUYER_REVIEWS: BuyerReview[] = [
  {
    id: "rev-1",
    author: "Sithum M.",
    age: "2 days ago",
    rating: 5,
    comment:
      "The organic carrots were exceptionally sweet and crunchy. Packaging was very clean—no bruising on delivery to Colombo.",
  },
  {
    id: "rev-2",
    author: "Raveen K.",
    age: "1 week ago",
    rating: 4,
    comment:
      "Great quality Ceylon cinnamon quills with rich aroma. Will order again for my restaurant kitchen.",
  },
];

/**
 * Farmer / Seller Public Profile Screen displaying cover banner, avatar,
 * verified identity, quick contact actions, stats card, bio, and buyer reviews.
 */
export default function SellerProfileScreen() {
  const { profileMedia, backgroundMedia } = useUserRole();

  return (
    <ScreenWrapper
      header={
        <AgroHeader
          showBack
          showProfileAction
          rightVariant="edit"
          onProfilePress={() => router.push("/edit-profile")}
        />
      }
      scrollable
      contentClassName="pb-6"
      flushFooter
      footer={<AgroBottomNav role="farmer" activeTab="profile" />}
    >
      {/* Cover Banner */}
      <View className="w-full h-28 bg-agro-surface items-center justify-center border-b border-agro-border overflow-hidden">
        <AgroMediaPreview media={backgroundMedia} iconSize={34} />
      </View>

      {/* Overlapping Square Avatar & Identity */}
      <View className="items-center px-4">
        <View className="w-20 h-20 rounded-2xl bg-white border border-agro-border -mt-10 items-center justify-center shadow-sm overflow-hidden">
          <AgroMediaPreview
            media={profileMedia}
            iconSize={24}
            iconColor="#11520B"
          />
        </View>

        <View className="flex-row items-center gap-1.5 mt-3">
          <Text className="agro-heading-serif text-2xl">Arjuna Perera</Text>
          <AgroVerifiedBadgeIcon size={18} />
        </View>

        <Text className="text-xs font-semibold tracking-wider text-agro-primary mt-1">
          PREMIUM ORGANIC SELLER
        </Text>

        {/* Quick Contact Circles */}
        <View className="flex-row items-center gap-3.5 mt-3.5">
          <Pressable
            onPress={() =>
              Alert.alert("Website", "Opening seller storefront website...")
            }
            accessibilityRole="button"
            accessibilityLabel="Seller website"
            className="w-9 h-9 rounded-full bg-agro-primary items-center justify-center active:bg-agro-primary-hover"
          >
            <AgroGlobeIcon size={16} color="#FFFFFF" />
          </Pressable>

          <Pressable
            onPress={() =>
              router.push({
                pathname: "/chat",
                params: { name: "Arjuna Perera" },
              })
            }
            accessibilityRole="button"
            accessibilityLabel="Message seller"
            className="w-9 h-9 rounded-full bg-agro-primary items-center justify-center active:bg-agro-primary-hover"
          >
            <AgroMailIcon size={16} color="#FFFFFF" />
          </Pressable>

          <Pressable
            onPress={() =>
              Alert.alert("Call Seller", "Calling Arjuna Perera (+94 77 334 1120)...")
            }
            accessibilityRole="button"
            accessibilityLabel="Call seller"
            className="w-9 h-9 rounded-full bg-agro-primary items-center justify-center active:bg-agro-primary-hover"
          >
            <AgroPhoneIcon size={16} color="#FFFFFF" />
          </Pressable>
        </View>

        {/* Rating / Joined / Location Card */}
        <View className="agro-card-white w-full p-4 mt-4 gap-3">
          <View className="flex-row items-center justify-between">
            <Text className="text-xs font-semibold tracking-wider text-agro-muted">
              RATING
            </Text>
            <View className="flex-row items-center gap-1.5">
              <AgroStarIcon size={13} color="#1C2218" />
              <Text className="font-mono text-sm font-bold text-agro-ink">
                4.9 (128 Reviews)
              </Text>
            </View>
          </View>

          <View className="flex-row items-center justify-between">
            <Text className="text-xs font-semibold tracking-wider text-agro-muted">
              JOINED
            </Text>
            <Text className="text-sm font-semibold text-agro-ink">
              March 2021
            </Text>
          </View>

          <View className="flex-row items-center justify-between">
            <Text className="text-xs font-semibold tracking-wider text-agro-muted">
              LOCATION
            </Text>
            <Text className="text-sm font-semibold text-agro-ink">
              Kandy, Sri Lanka
            </Text>
          </View>
        </View>

        {/* About Card */}
        <View className="agro-card-white w-full p-4 mt-3.5">
          <Text className="text-base font-bold text-agro-primary mb-1.5">
            About Arjuna&apos;s Harvest
          </Text>
          <Text className="text-sm leading-5 text-agro-ink">
            With over 20 years of experience in the highlands of Kandy, I
            specialize in heirloom vegetables and organic spices. Every harvest
            is picked within 24 hours of dispatch for peak freshness.
          </Text>
        </View>

        {/* Buyer Reviews Card */}
        <View className="agro-card-white w-full p-4 mt-3.5">
          <View className="flex-row items-center justify-between mb-3">
            <Text className="text-base font-bold text-agro-primary">
              Buyer Reviews
            </Text>
            <View className="bg-green-100 rounded-full px-3 py-1">
              <Text className="text-xs font-semibold text-green-800">
                Most Recent
              </Text>
            </View>
          </View>

          {BUYER_REVIEWS.map((review, index) => (
            <View
              key={review.id}
              className={
                index > 0
                  ? "border-t border-agro-border/60 pt-3 mt-3"
                  : undefined
              }
            >
              <View className="flex-row items-center justify-between mb-1">
                <Text className="text-sm font-bold text-agro-ink">
                  {review.author} • {review.age}
                </Text>
                <View className="flex-row items-center gap-0.5">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <AgroStarIcon
                      key={star}
                      size={12}
                      color={star <= review.rating ? "#D59F22" : "#C9C598"}
                      filled={star <= review.rating}
                    />
                  ))}
                </View>
              </View>

              <Text className="text-sm leading-5 text-agro-muted">
                {review.comment}
              </Text>
            </View>
          ))}
        </View>
      </View>
    </ScreenWrapper>
  );
}
