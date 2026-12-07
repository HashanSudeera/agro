import { router } from "expo-router";
import {
  Calendar,
  ChevronDown,
  CirclePlus,
  Image as LucideImage,
  MapPin,
  Minus,
  Plus,
} from "lucide-react-native";
import React, { useState } from "react";
import { Alert, Pressable, ScrollView, Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import {
  AgroButton,
  AgroCalendarModal,
  AgroHeader,
  AgroInput,
  FarmerBottomNav,
  type FarmerTabKey,
  type PickedProductImage,
  ProductImageDropzone,
} from "@/components";

const CATEGORIES = [
  "Vegetables",
  "Fruits",
  "Grains & Rice",
  "Root Crops",
  "Spices",
  "Leafy Greens",
];

/**
 * Post New Advertisement screen reached from "Post AD Manually" on Farmer Home.
 */
export default function PostAdManuallyScreen() {
  const [category, setCategory] = useState<string>("");
  const [isCategoryOpen, setIsCategoryOpen] = useState(false);
  const [variety, setVariety] = useState("");
  const [priceRange, setPriceRange] = useState("");
  const [location, setLocation] = useState("");
  const [quantity, setQuantity] = useState("100");
  const [harvestDate, setHarvestDate] = useState("");
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);
  const [images, setImages] = useState<PickedProductImage[]>([]);
  const [formError, setFormError] = useState<string | null>(null);

  const handleStepQuantity = (delta: number) => {
    const parsed = parseInt(quantity, 10);
    const current = Number.isNaN(parsed) ? 0 : parsed;
    const next = Math.max(1, current + delta);
    setQuantity(String(next));
  };

  const handlePublish = () => {
    if (!category || !variety.trim() || !priceRange.trim() || !location.trim()) {
      setFormError(
        "Please complete category, variety, price range, and location."
      );
      return;
    }
    setFormError(null);
    Alert.alert(
      "Post Published",
      `${variety.trim()} (${quantity} Kg) with ${images.length} photo(s) has been submitted for approval.`,
      [{ text: "OK", onPress: () => router.replace("/farmer") }]
    );
  };

  const handleTabPress = (tab: FarmerTabKey) => {
    if (tab === "home") {
      router.replace("/farmer");
      return;
    }
    const label = tab.charAt(0).toUpperCase() + tab.slice(1);
    Alert.alert(label, `${label} section is coming soon.`);
  };

  return (
    <SafeAreaView className="flex-1 bg-agro-cream" edges={["top"]}>
      <AgroHeader
        title="Agro"
        showLeftBackArrow
        onBack={() => {
          if (router.canGoBack()) {
            router.back();
          } else {
            router.replace("/farmer");
          }
        }}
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

      <ScrollView
        className="flex-1"
        contentContainerClassName="pb-6"
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View className="w-full max-w-md self-center px-5 pt-5">
          {/* Page Title */}
          <View className="flex-row items-center gap-2.5 mb-5">
            <CirclePlus size={22} color="#144D14" strokeWidth={2.2} />
            <Text className="text-lg font-bold text-agro-ink">
              Post New Advertisement
            </Text>
          </View>

          {/* Category Dropdown */}
          <View className="w-full mb-3.5">
            <Text className="text-sm font-semibold text-agro-ink mb-1.5">
              Category
            </Text>
            <Pressable
              onPress={() => setIsCategoryOpen((open) => !open)}
              accessibilityRole="button"
              accessibilityLabel="Select Category"
              className="w-full bg-white border border-agro-input-border rounded-xl px-4 py-3.5 flex-row items-center justify-between"
            >
              <Text
                className={`text-base ${
                  category ? "text-agro-ink font-medium" : "text-agro-ink"
                }`}
              >
                {category || "Select Category"}
              </Text>
              <ChevronDown size={18} color="#4A4E3D" strokeWidth={2} />
            </Pressable>

            {isCategoryOpen ? (
              <View className="mt-1.5 bg-white border border-agro-input-border rounded-xl overflow-hidden">
                {CATEGORIES.map((item, idx) => (
                  <Pressable
                    key={item}
                    onPress={() => {
                      setCategory(item);
                      setIsCategoryOpen(false);
                      if (formError) setFormError(null);
                    }}
                    className={`px-4 py-3 ${
                      idx > 0 ? "border-t border-agro-border/40" : ""
                    } ${
                      category === item ? "bg-agro-surface/60" : "bg-white"
                    } active:bg-agro-surface/40`}
                  >
                    <Text className="text-sm font-medium text-agro-ink">
                      {item}
                    </Text>
                  </Pressable>
                ))}
              </View>
            ) : null}
          </View>

          {/* Variety */}
          <AgroInput
            label="Variety"
            placeholder="e.g. Suwandel Paddy"
            value={variety}
            onChangeText={(text) => {
              setVariety(text);
              if (formError) setFormError(null);
            }}
          />

          {/* Price Range */}
          <AgroInput
            label="Price Range (LKR / kg)"
            placeholder="e.g. 320 - 380"
            value={priceRange}
            onChangeText={(text) => {
              setPriceRange(text);
              if (formError) setFormError(null);
            }}
          />

          {/* Location */}
          <AgroInput
            label="Location"
            placeholder="Enter District / City"
            value={location}
            onChangeText={(text) => {
              setLocation(text);
              if (formError) setFormError(null);
            }}
            leftIcon={<MapPin size={18} color="#144D14" strokeWidth={2} />}
          />

          {/* Quantity (Kg) Stepper */}
          <View className="w-full mb-3.5">
            <Text className="text-sm font-semibold text-agro-ink mb-1.5">
              Quantity (Kg)
            </Text>
            <View className="flex-row items-center gap-3">
              <Pressable
                onPress={() => handleStepQuantity(-5)}
                accessibilityRole="button"
                accessibilityLabel="Decrease quantity"
                className="w-12 h-12 rounded-xl bg-agro-surface border border-agro-border items-center justify-center active:bg-agro-surface-alt"
              >
                <Minus size={18} color="#144D14" strokeWidth={2.25} />
              </Pressable>

              <TextInput
                value={quantity}
                onChangeText={(val) =>
                  setQuantity(val.replace(/[^0-9]/g, ""))
                }
                keyboardType="numeric"
                className="flex-1 h-12 bg-white border border-agro-input-border rounded-xl px-4 text-center text-base font-medium text-agro-ink"
              />

              <Pressable
                onPress={() => handleStepQuantity(5)}
                accessibilityRole="button"
                accessibilityLabel="Increase quantity"
                className="w-12 h-12 rounded-xl bg-agro-surface border border-agro-border items-center justify-center active:bg-agro-surface-alt"
              >
                <Plus size={18} color="#144D14" strokeWidth={2.25} />
              </Pressable>
            </View>
          </View>

          {/* Harvest Date (Interactive Calendar Picker) */}
          <View className="w-full mb-3.5">
            <Text className="text-sm font-semibold text-agro-ink mb-1.5">
              Harvest Date
            </Text>
            <Pressable
              onPress={() => setIsCalendarOpen(true)}
              accessibilityRole="button"
              accessibilityLabel="Select Harvest Date"
              className="w-full bg-white border border-agro-input-border rounded-xl px-4 py-3.5 flex-row items-center gap-2.5 active:opacity-85"
            >
              <Calendar size={18} color="#144D14" strokeWidth={2} />
              <Text
                className={`text-base flex-1 ${
                  harvestDate ? "text-agro-ink font-medium" : "text-agro-placeholder"
                }`}
              >
                {harvestDate || "mm/dd/yyyy"}
              </Text>
            </Pressable>
          </View>

          {/* Product Images (Drag & Drop + Browse Files + Previews) */}
          <ProductImageDropzone
            images={images}
            onChangeImages={setImages}
            maxImages={5}
          />

          {formError ? (
            <Text className="text-xs text-red-700 mb-3">{formError}</Text>
          ) : null}

          <AgroButton
            label="Publish Post"
            variant="primary"
            onPress={handlePublish}
          />
        </View>
      </ScrollView>

      <AgroCalendarModal
        visible={isCalendarOpen}
        value={harvestDate}
        onSelect={setHarvestDate}
        onClose={() => setIsCalendarOpen(false)}
      />

      <FarmerBottomNav activeTab="home" onTabPress={handleTabPress} />
    </SafeAreaView>
  );
}
