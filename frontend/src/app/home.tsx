import { router, useLocalSearchParams } from "expo-router";
import React, { useEffect, useMemo, useState } from "react";
import { Text, View } from "react-native";

import {
  AgroBottomNav,
  AgroFilterBar,
  AgroHeader,
  ProductCard,
  ScreenWrapper,
  type FilterChipItem,
} from "@/components";

interface ProduceListing {
  id: string;
  title: string;
  price: string;
  numericPrice: number;
  location: string;
  category: string;
  stock: string;
  harvestDate: string;
}

const PRODUCE_LISTINGS: ProduceListing[] = [
  {
    id: "organic-carrot",
    title: "Organic Carrot",
    price: "Rs.250",
    numericPrice: 250,
    location: "Nuwara Eliya, Sri Lanka",
    category: "Vegetables",
    stock: "320 kg",
    harvestDate: "Oct 14, 2024",
  },
  {
    id: "sweet-carrots",
    title: "Sweet Carrots",
    price: "Rs.270",
    numericPrice: 270,
    location: "Bandarawela, Sri Lanka",
    category: "Vegetables",
    stock: "210 kg",
    harvestDate: "Oct 13, 2024",
  },
  {
    id: "red-onions",
    title: "Red Onions",
    price: "Rs.380",
    numericPrice: 380,
    location: "Jaffna, Sri Lanka",
    category: "Vegetables",
    stock: "450 kg",
    harvestDate: "Oct 12, 2024",
  },
  {
    id: "jaffna-shallots",
    title: "Jaffna Shallots",
    price: "Rs.360",
    numericPrice: 360,
    location: "Jaffna, Sri Lanka",
    category: "Vegetables",
    stock: "180 kg",
    harvestDate: "Oct 11, 2024",
  },
  {
    id: "suwandel-rice",
    title: "Suwandel Rice",
    price: "Rs.320",
    numericPrice: 320,
    location: "Anuradhapura, Sri Lanka",
    category: "Grains",
    stock: "600 kg",
    harvestDate: "Oct 08, 2024",
  },
  {
    id: "ceylon-spices",
    title: "Ceylon Spices",
    price: "Rs.290",
    numericPrice: 290,
    location: "Matale, Sri Lanka",
    category: "Spices",
    stock: "95 kg",
    harvestDate: "Oct 10, 2024",
  },
  {
    id: "garden-basket",
    title: "Garden Basket",
    price: "Rs.420",
    numericPrice: 420,
    location: "Dambulla, Sri Lanka",
    category: "Bundles",
    stock: "75 kg",
    harvestDate: "Oct 15, 2024",
  },
  {
    id: "kandy-carrots",
    title: "Kandy Carrots",
    price: "Rs.240",
    numericPrice: 240,
    location: "Kandy, Sri Lanka",
    category: "Vegetables",
    stock: "280 kg",
    harvestDate: "Oct 14, 2024",
  },
];

const FILTER_CHIPS: FilterChipItem[] = [
  { key: "location", label: "Location" },
  { key: "category", label: "Category" },
  { key: "sort", label: "Sort" },
];

/**
 * Marketplace Home Browse Screen matching the 2-column produce grid,
 * search & filter pills, Agro header, and bottom navigation bar.
 */
export default function HomeScreen() {
  const { search } = useLocalSearchParams<{ search?: string }>();
  const [searchOpen, setSearchOpen] = useState(search === "1");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState<string | null>(null);

  useEffect(() => {
    if (search === "1") {
      setSearchOpen(true);
    }
  }, [search]);

  const visibleItems = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    let list = PRODUCE_LISTINGS.filter(
      (item) =>
        !query ||
        item.title.toLowerCase().includes(query) ||
        item.location.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query)
    );

    if (activeFilter === "sort") {
      list = [...list].sort((a, b) => a.numericPrice - b.numericPrice);
    } else if (activeFilter === "location") {
      list = [...list].sort((a, b) => a.location.localeCompare(b.location));
    } else if (activeFilter === "category") {
      list = [...list].sort((a, b) => a.category.localeCompare(b.category));
    }

    return list;
  }, [searchQuery, activeFilter]);

  const rows = useMemo(() => {
    const pairs: [ProduceListing, ProduceListing | null][] = [];
    for (let i = 0; i < visibleItems.length; i += 2) {
      pairs.push([visibleItems[i], visibleItems[i + 1] ?? null]);
    }
    return pairs;
  }, [visibleItems]);

  const handleFilterPress = (key: string) => {
    setActiveFilter((prev) => (prev === key ? null : key));
  };

  const openProduct = (item: ProduceListing) => {
    router.push({
      pathname: "/product",
      params: {
        id: item.id,
        title: item.title,
        price: String(item.numericPrice),
        location: item.location,
        stock: item.stock,
        harvestDate: item.harvestDate,
      },
    });
  };

  return (
    <ScreenWrapper
      header={<AgroHeader showProfileAction />}
      scrollable
      contentClassName="px-4 pt-3.5"
      flushFooter
      footer={
        <AgroBottomNav
          activeTab="home"
          onSearchPress={() => setSearchOpen((prev) => !prev)}
        />
      }
    >
      <AgroFilterBar
        filters={FILTER_CHIPS}
        activeFilter={activeFilter}
        onFilterPress={handleFilterPress}
        searchOpen={searchOpen}
        searchQuery={searchQuery}
        onSearchToggle={() => setSearchOpen((prev) => !prev)}
        onSearchChange={setSearchQuery}
      />

      {rows.length === 0 ? (
        <View className="agro-card p-6 mt-5 items-center">
          <Text className="text-base font-semibold text-agro-ink">
            No matching harvests found
          </Text>
          <Text className="text-sm text-agro-muted mt-1 text-center">
            Try clearing your search query or switching filters.
          </Text>
        </View>
      ) : (
        <View className="gap-3.5 mt-4">
          {rows.map(([leftItem, rightItem], rowIndex) => (
            <View key={rowIndex} className="flex-row gap-3.5">
              <ProductCard
                title={leftItem.title}
                price={leftItem.price}
                onPress={() => openProduct(leftItem)}
              />
              {rightItem ? (
                <ProductCard
                  title={rightItem.title}
                  price={rightItem.price}
                  onPress={() => openProduct(rightItem)}
                />
              ) : (
                <View className="flex-1" />
              )}
            </View>
          ))}
        </View>
      )}
    </ScreenWrapper>
  );
}
