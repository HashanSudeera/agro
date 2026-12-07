import { router } from "expo-router";
import React, { useMemo, useState } from "react";
import { Text, TextInput, View } from "react-native";

import {
  AgroBottomNav,
  AgroGigCard,
  AgroHeader,
  AgroSearchIcon,
  ScreenWrapper,
} from "@/components";

interface FarmerGigItem {
  id: string;
  title: string;
  subtitle: string;
  location: string;
  detailLocation: string;
  price: string;
  numericPrice: string;
  stock: string;
  harvestDate: string;
}

const FARMER_GIGS: FarmerGigItem[] = [
  {
    id: "red-onions-grade-a",
    title: "Red Onions — Grade A",
    subtitle: "450 kg organic highland harvest",
    location: "Polonnaruwa, NCP",
    detailLocation: "Jaffna, Sri Lanka",
    price: "Rs.380",
    numericPrice: "380",
    stock: "450  kg",
    harvestDate: "Oct 12, 2024",
  },
  {
    id: "nuwara-eliya-carrots",
    title: "Nuwara Eliya Carrots",
    subtitle: "Freshly washed morning harvest",
    location: "Dambulla, Central",
    detailLocation: "Dambulla, Sri Lanka",
    price: "Rs.250",
    numericPrice: "250",
    stock: "320  kg",
    harvestDate: "Oct 14, 2024",
  },
  {
    id: "suwandel-heirloom-paddy",
    title: "Suwandel Heirloom Paddy",
    subtitle: "Sun-dried traditional rice stock",
    location: "Kurunegala, NWP",
    detailLocation: "Kurunegala, Sri Lanka",
    price: "Rs.320",
    numericPrice: "320",
    stock: "600  kg",
    harvestDate: "Oct 08, 2024",
  },
];

/**
 * Farmer Gigs Feed Screen displaying a searchable list of active produce gigs.
 */
export default function FarmerGigsScreen() {
  const [query, setQuery] = useState("");

  const filteredGigs = useMemo(() => {
    const term = query.trim().toLowerCase();
    if (!term) return FARMER_GIGS;
    return FARMER_GIGS.filter(
      (gig) =>
        gig.title.toLowerCase().includes(term) ||
        gig.subtitle.toLowerCase().includes(term) ||
        gig.location.toLowerCase().includes(term)
    );
  }, [query]);

  return (
    <ScreenWrapper
      header={<AgroHeader showProfileAction />}
      scrollable
      contentClassName="px-4 pt-3.5"
      flushFooter
      footer={<AgroBottomNav role="farmer" activeTab="gig" />}
    >
      {/* Search Pill */}
      <View className="w-full bg-white border border-agro-border rounded-full px-4 py-2.5 flex-row items-center gap-2.5">
        <AgroSearchIcon size={17} color="#11520B" />
        <TextInput
          value={query}
          onChangeText={setQuery}
          placeholder="Search your produce gigs..."
          placeholderTextColor="#767A6C"
          className="flex-1 text-sm text-agro-ink py-0.5"
        />
      </View>

      {/* Gig Cards List */}
      <View className="gap-4 mt-4">
        {filteredGigs.length === 0 ? (
          <View className="agro-card p-6 items-center">
            <Text className="text-base font-semibold text-agro-ink">
              No matching gigs found
            </Text>
            <Text className="text-xs text-agro-muted mt-1 text-center">
              Try searching another crop name or district.
            </Text>
          </View>
        ) : (
          filteredGigs.map((gig) => (
            <AgroGigCard
              key={gig.id}
              title={gig.title}
              subtitle={gig.subtitle}
              location={gig.location}
              price={gig.price}
              onPress={() =>
                router.push({
                  pathname: "/gig-detail",
                  params: {
                    title: gig.title.split(" — ")[0],
                    price: gig.numericPrice,
                    location: gig.detailLocation,
                    stock: gig.stock,
                    harvestDate: gig.harvestDate,
                  },
                })
              }
            />
          ))
        )}
      </View>
    </ScreenWrapper>
  );
}
