import { router } from "expo-router";
import React from "react";
import { View } from "react-native";

import {
  AgroButton,
  AgroHeader,
  HeroBannerCard,
  ProductCard,
  ScreenWrapper,
} from "@/components";

interface HarvestItem {
  id: string;
  title: string;
  price: string;
}

const HARVEST_ROWS: [HarvestItem, HarvestItem][] = [
  [
    { id: "organic-carrot", title: "Organic Carrot", price: "Rs.250" },
    { id: "sweet-carrots", title: "Sweet Carrots", price: "Rs.260" },
  ],
  [
    { id: "red-onions", title: "Red Onions", price: "Rs.380" },
    { id: "jaffna-shallots", title: "Jaffna Shallots", price: "Rs.350" },
  ],
  [
    { id: "veggie-basket", title: "Veggie Basket", price: "Rs.420" },
    { id: "suwandel-rice", title: "Suwandel Rice", price: "Rs.320" },
  ],
];

/**
 * Marketplace Preview Screen (Image 4) showcasing fresh harvest produce cards
 * and a sticky Get Started call-to-action.
 */
export default function MarketplacePreviewScreen() {
  return (
    <ScreenWrapper
      header={<AgroHeader />}
      scrollable
      contentClassName="px-4 pt-4"
      footer={
        <AgroButton
          label="Get Started"
          onPress={() => router.push("/login")}
        />
      }
    >
      <HeroBannerCard onPress={() => router.push("/login")} />

      <View className="gap-3.5 mt-4">
        {HARVEST_ROWS.map(([leftItem, rightItem], rowIndex) => (
          <View key={rowIndex} className="flex-row gap-3.5">
            <ProductCard
              title={leftItem.title}
              price={leftItem.price}
              onPress={() => router.push("/login")}
            />
            <ProductCard
              title={rightItem.title}
              price={rightItem.price}
              onPress={() => router.push("/login")}
            />
          </View>
        ))}
      </View>
    </ScreenWrapper>
  );
}
