
import React from "react";
import {
  View,
  Text,
  ScrollView,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  Alert,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useDispatch, useSelector } from "react-redux";
import { useRouter } from "expo-router";

import FoodCard from "../../src/component/FoodCard";
import theme from "../../src/constant/theme";
import { RootState, AppDispatch } from "../../src/redux/store";
import {
  setCategory,
  setSearchText,
} from "../../src/redux/features/menuSlice";
import { addToCart } from "../../src/redux/features/cartSlice";
import { MenuCategory } from "../../src/types/MenuItem";

const categories: (MenuCategory | "All")[] = [
  "All",
  "Starters",
  "Burgers",
  "Mains",
  "Dessert",
  "Beverages",
  "Alcohols",
];

export default function HomeScreen() {
  const dispatch = useDispatch<AppDispatch>();
  const router = useRouter();

  const { items, selectedCategory, searchText } = useSelector(
    (state: RootState) => state.menu
  );

  const cartCount = useSelector((state: RootState) =>
    state.cart.items.reduce(
      (total, item) => total + item.quantity,
      0
    )
  );

  const filteredItems = items.filter((item) => {
    const matchesCategory =
      selectedCategory === "All" ||
      item.category === selectedCategory;

    const matchesSearch =
      item.name.toLowerCase().includes(searchText.toLowerCase()) ||
      item.description.toLowerCase().includes(searchText.toLowerCase());

    return matchesCategory && matchesSearch && item.available;
  });

  const handleAddToCart = (item: (typeof items)[number]) => {
    dispatch(addToCart(item));

    Alert.alert(
      "Added to cart",
      `${item.name} has been added to your cart.`
    );
  };

  const openFoodDetails = (id: string) => {
    router.push({
      pathname: "./item/[id]",
      params: { id },
    });
  };

  return (
    <View style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.header}>
          <View>
            <Text style={styles.brand}>GRILLA & CO.</Text>
            <Text style={styles.tagline}>
              GOOD FOOD. GREAT COMPANY.
            </Text>
          </View>

          <View style={styles.openBadge}>
            <View style={styles.openDot} />
            <Text style={styles.openText}>Open now</Text>
          </View>
        </View>

        <TouchableOpacity
          style={styles.location}
          onPress={() =>
            Alert.alert(
              "Delivery address",
              "You can set your delivery address when you create your account."
            )
          }
        >
          <Ionicons
            name="location-outline"
            size={23}
            color={theme.colors.primary}
          />

          <View style={styles.locationText}>
            <Text style={styles.locationLabel}>DELIVER TO</Text>
            <Text style={styles.locationValue}>
              Set your delivery address ›
            </Text>
          </View>
        </TouchableOpacity>

        <View style={styles.banner}>
          <Text style={styles.bannerLabel}>
            FRESH OFF THE FLAME
          </Text>

          <Text style={styles.bannerTitle}>
            Good food.{"\n"}Great mood.
          </Text>

          <Text style={styles.bannerSubtitle}>
            Your favourites, made your way.
          </Text>

          <View style={styles.bannerDecoration}>
            <Ionicons
              name="flame"
              size={75}
              color="rgba(214,242,107,0.16)"
            />
          </View>
        </View>

        <View style={styles.searchBox}>
          <Ionicons
            name="search-outline"
            size={22}
            color={theme.colors.secondary}
          />

          <TextInput
            style={styles.searchInput}
            placeholder="Search dishes, ingredients..."
            placeholderTextColor={theme.colors.secondary}
            value={searchText}
            onChangeText={(value) =>
              dispatch(setSearchText(value))
            }
          />

          {searchText.length > 0 && (
            <TouchableOpacity
              onPress={() => dispatch(setSearchText(""))}
            >
              <Ionicons
                name="close-circle"
                size={20}
                color={theme.colors.secondary}
              />
            </TouchableOpacity>
          )}
        </View>

        <Text style={styles.sectionTitle}>Find your flavour</Text>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoryList}
        >
          {categories.map((category) => {
            const selected = selectedCategory === category;

            return (
              <TouchableOpacity
                key={category}
                style={[
                  styles.categoryButton,
                  selected && styles.selectedCategory,
                ]}
                onPress={() => dispatch(setCategory(category))}
              >
                <Text
                  style={[
                    styles.categoryText,
                    selected && styles.selectedCategoryText,
                  ]}
                >
                  {category}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>
            {selectedCategory === "All"
              ? "Flame-grilled favourites"
              : selectedCategory}
          </Text>

          <Text style={styles.itemCount}>
            {filteredItems.length} items
          </Text>
        </View>

        {filteredItems.length > 0 ? (
          filteredItems.map((item) => (
            <FoodCard
              key={item.id}
              item={item}
              onAdd={() => handleAddToCart(item)}
              onPress={() => openFoodDetails(item.id)}
            />
          ))
        ) : (
          <View style={styles.emptyState}>
            <Ionicons
              name="restaurant-outline"
              size={42}
              color={theme.colors.secondary}
            />

            <Text style={styles.emptyTitle}>No dishes found</Text>

            <Text style={styles.emptyText}>
              Try another search or select a different category.
            </Text>
          </View>
        )}

        <Text style={styles.disclaimer}>
          Alcohol is available to customers aged 18+ only.
          Valid age verification is required.
        </Text>

        <Text style={styles.cartSummary}>
          {cartCount} {cartCount === 1 ? "item" : "items"} in your cart
        </Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  scrollContent: {
    paddingHorizontal: 24,
    paddingTop: 55,
    paddingBottom: 30,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 25,
  },
  brand: {
    fontSize: 21,
    fontWeight: "900",
    letterSpacing: 1,
    color: theme.colors.primary,
  },
  tagline: {
    fontSize: 9,
    letterSpacing: 1.3,
    fontWeight: "700",
    color: theme.colors.secondary,
    marginTop: 4,
  },
  openBadge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: theme.colors.lightGreen,
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 8,
  },
  openDot: {
    width: 7,
    height: 7,
    borderRadius: 5,
    backgroundColor: theme.colors.primary,
    marginRight: 6,
  },
  openText: {
    color: theme.colors.primary,
    fontSize: 11,
    fontWeight: "700",
  },
  location: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 22,
    gap: 12,
  },
  locationText: {
    flex: 1,
  },
  locationLabel: {
    color: theme.colors.secondary,
    fontSize: 10,
    fontWeight: "800",
    marginBottom: 4,
  },
  locationValue: {
    color: theme.colors.text,
    fontSize: 13,
    fontWeight: "600",
  },
  banner: {
    backgroundColor: theme.colors.primary,
    borderRadius: 20,
    padding: 22,
    marginBottom: 20,
    minHeight: 190,
    justifyContent: "center",
    overflow: "hidden",
  },
  bannerLabel: {
    color: theme.colors.accent,
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 1.2,
    marginBottom: 12,
  },
  bannerTitle: {
    color: theme.colors.white,
    fontSize: 34,
    fontWeight: "900",
    lineHeight: 42,
  },
  bannerSubtitle: {
    color: "#E0EBDD",
    fontSize: 13,
    marginTop: 10,
  },
  bannerDecoration: {
    position: "absolute",
    right: 10,
    bottom: 10,
  },
  searchBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: theme.colors.white,
    borderRadius: 12,
    paddingHorizontal: 14,
    height: 52,
    marginBottom: 27,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  searchInput: {
    flex: 1,
    marginLeft: 10,
    fontSize: 13,
    color: theme.colors.text,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "800",
    color: theme.colors.text,
  },
  categoryList: {
    gap: 8,
    paddingVertical: 16,
  },
  categoryButton: {
    paddingHorizontal: 16,
    paddingVertical: 11,
    backgroundColor: theme.colors.white,
    borderRadius: 30,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  selectedCategory: {
    backgroundColor: theme.colors.primary,
    borderColor: theme.colors.primary,
  },
  categoryText: {
    fontSize: 12,
    fontWeight: "600",
    color: theme.colors.secondary,
  },
  selectedCategoryText: {
    color: theme.colors.white,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
    marginTop: 4,
  },
  itemCount: {
    fontSize: 11,
    color: theme.colors.secondary,
  },
  emptyState: {
    backgroundColor: theme.colors.white,
    borderRadius: 16,
    padding: 30,
    alignItems: "center",
    marginVertical: 15,
  },
  emptyTitle: {
    fontSize: 17,
    fontWeight: "700",
    color: theme.colors.text,
    marginTop: 12,
  },
  emptyText: {
    fontSize: 13,
    color: theme.colors.secondary,
    textAlign: "center",
    marginTop: 7,
    lineHeight: 20,
  },
  disclaimer: {
    fontSize: 10,
    lineHeight: 16,
    color: theme.colors.secondary,
    marginTop: 8,
  },
  cartSummary: {
    fontSize: 11,
    color: theme.colors.primary,
    fontWeight: "700",
    textAlign: "center",
    marginTop: 15,
  },
});
