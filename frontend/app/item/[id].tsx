
import React, { useMemo, useState } from "react";
import {
  View,
  Text,
  ScrollView,
  Image,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useDispatch, useSelector } from "react-redux";

import theme from "../../src/constant/theme";
import { RootState, AppDispatch } from "../../src/redux/store";
import {
  addCustomizedToCart,
  Extra,
} from "../../src/redux/features/cartSlice";

const sides = [
  { name: "Regular fries", price: 0 },
  { name: "Side salad", price: 15 },
  { name: "Onion rings", price: 20 },
  { name: "Sweet potato fries", price: 25 },
];

const drinks = [
  { name: "No drink", price: 0 },
  { name: "Cola", price: 18 },
  { name: "Lemonade", price: 18 },
  { name: "Orange juice", price: 22 },
  { name: "Bottled water", price: 15 },
];

const availableExtras: Extra[] = [
  { name: "Extra cheese", price: 12 },
  { name: "Bacon", price: 20 },
  { name: "Jalapeños", price: 8 },
  { name: "Extra sauce", price: 7 },
];

const ingredients = [
  "Lettuce",
  "Tomato",
  "Onion",
  "Pickles",
  "House sauce",
];

export default function FoodDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const dispatch = useDispatch<AppDispatch>();

  const menuItem = useSelector((state: RootState) =>
    state.menu.items.find((item) => item.id === id)
  );

  const [selectedSide, setSelectedSide] = useState(sides[0]);
  const [selectedDrink, setSelectedDrink] = useState(drinks[0]);
  const [selectedExtras, setSelectedExtras] = useState<Extra[]>([]);
  const [removedIngredients, setRemovedIngredients] = useState<string[]>([]);
  const [quantity, setQuantity] = useState(1);

  const totalPrice = useMemo(() => {
    const extrasTotal = selectedExtras.reduce(
      (total, extra) => total + extra.price,
      0
    );

    return (
      ((menuItem?.price ?? 0) +
        selectedSide.price +
        selectedDrink.price +
        extrasTotal) *
      quantity
    );
  }, [menuItem, selectedSide, selectedDrink, selectedExtras, quantity]);

  if (!menuItem) {
    return (
      <View style={styles.notFound}>
        <Ionicons
          name="restaurant-outline"
          size={55}
          color={theme.colors.secondary}
        />
        <Text style={styles.notFoundTitle}>Dish not found</Text>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.back()}
        >
          <Text style={styles.backButtonText}>Go back</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const toggleExtra = (extra: Extra) => {
    const alreadySelected = selectedExtras.some(
      (item) => item.name === extra.name
    );

    if (alreadySelected) {
      setSelectedExtras((current) =>
        current.filter((item) => item.name !== extra.name)
      );
    } else {
      setSelectedExtras((current) => [...current, extra]);
    }
  };

  const toggleIngredient = (ingredient: string) => {
    const alreadyRemoved = removedIngredients.includes(ingredient);

    if (alreadyRemoved) {
      setRemovedIngredients((current) =>
        current.filter((item) => item !== ingredient)
      );
    } else {
      setRemovedIngredients((current) => [
        ...current,
        ingredient,
      ]);
    }
  };

  const handleAddToCart = () => {
    dispatch(
      addCustomizedToCart({
        cartId: `${menuItem.id}-${Date.now()}`,
        menuItem,
        quantity,
        customization: {
          side: selectedSide.name,
          sidePrice: selectedSide.price,
          drink:
            selectedDrink.name === "No drink"
              ? null
              : selectedDrink.name,
          drinkPrice: selectedDrink.price,
          extras: selectedExtras,
          removedIngredients,
        },
      })
    );

    Alert.alert(
      "Added to your cart",
      `${quantity} × ${menuItem.name} has been added.`,
      [
        {
          text: "Continue shopping",
          onPress: () => router.back(),
        },
        {
          text: "View cart",
          onPress: () => router.push("./(tabs)/cart"),
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <TouchableOpacity
          style={styles.backRow}
          onPress={() => router.back()}
        >
          <Ionicons
            name="arrow-back"
            size={22}
            color={theme.colors.text}
          />
          <Text style={styles.backText}>Back to menu</Text>
        </TouchableOpacity>

        <Image
          source={{ uri: menuItem.image }}
          style={styles.foodImage}
        />

        <View style={styles.headingRow}>
          <View style={styles.headingText}>
            <Text style={styles.category}>
              {menuItem.category.toUpperCase()}
            </Text>
            <Text style={styles.title}>{menuItem.name}</Text>
          </View>

          <Text style={styles.basePrice}>
            R {menuItem.price.toFixed(2)}
          </Text>
        </View>

        <Text style={styles.description}>
          {menuItem.description}
        </Text>

        <View style={styles.customisationHeading}>
          <Text style={styles.sectionTitle}>Make it yours</Text>
          <Text style={styles.sectionSubtitle}>
            Customise your meal just the way you like it.
          </Text>
        </View>

        {/* Sides */}
        <View style={styles.optionSection}>
          <Text style={styles.optionTitle}>1. Choose your side</Text>

          {sides.map((side) => {
            const selected = selectedSide.name === side.name;

            return (
              <TouchableOpacity
                key={side.name}
                style={styles.optionRow}
                onPress={() => setSelectedSide(side)}
              >
                <View style={styles.optionLeft}>
                  <Ionicons
                    name={
                      selected
                        ? "radio-button-on"
                        : "radio-button-off"
                    }
                    size={21}
                    color={
                      selected
                        ? theme.colors.primary
                        : theme.colors.secondary
                    }
                  />
                  <Text style={styles.optionName}>{side.name}</Text>
                </View>

                <Text style={styles.optionPrice}>
                  {side.price === 0
                    ? "Included"
                    : `+ R ${side.price.toFixed(2)}`}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Drinks */}
        <View style={styles.optionSection}>
          <Text style={styles.optionTitle}>2. Choose your drink</Text>

          {drinks.map((drink) => {
            const selected = selectedDrink.name === drink.name;

            return (
              <TouchableOpacity
                key={drink.name}
                style={styles.optionRow}
                onPress={() => setSelectedDrink(drink)}
              >
                <View style={styles.optionLeft}>
                  <Ionicons
                    name={
                      selected
                        ? "radio-button-on"
                        : "radio-button-off"
                    }
                    size={21}
                    color={
                      selected
                        ? theme.colors.primary
                        : theme.colors.secondary
                    }
                  />
                  <Text style={styles.optionName}>{drink.name}</Text>
                </View>

                <Text style={styles.optionPrice}>
                  {drink.price === 0
                    ? "No drink"
                    : `+ R ${drink.price.toFixed(2)}`}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Extras */}
        <View style={styles.optionSection}>
          <Text style={styles.optionTitle}>3. Add extras</Text>
          <Text style={styles.optionHint}>
            Select as many as you want.
          </Text>

          {availableExtras.map((extra) => {
            const selected = selectedExtras.some(
              (item) => item.name === extra.name
            );

            return (
              <TouchableOpacity
                key={extra.name}
                style={styles.optionRow}
                onPress={() => toggleExtra(extra)}
              >
                <View style={styles.optionLeft}>
                  <Ionicons
                    name={
                      selected
                        ? "checkbox"
                        : "square-outline"
                    }
                    size={21}
                    color={
                      selected
                        ? theme.colors.primary
                        : theme.colors.secondary
                    }
                  />
                  <Text style={styles.optionName}>{extra.name}</Text>
                </View>

                <Text style={styles.optionPrice}>
                  + R {extra.price.toFixed(2)}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Ingredients */}
        <View style={styles.optionSection}>
          <Text style={styles.optionTitle}>
            4. Remove ingredients
          </Text>
          <Text style={styles.optionHint}>
            Select anything you don't want in your meal.
          </Text>

          <View style={styles.ingredientList}>
            {ingredients.map((ingredient) => {
              const removed = removedIngredients.includes(ingredient);

              return (
                <TouchableOpacity
                  key={ingredient}
                  style={[
                    styles.ingredientChip,
                    removed && styles.removedChip,
                  ]}
                  onPress={() => toggleIngredient(ingredient)}
                >
                  <Text
                    style={[
                      styles.ingredientText,
                      removed && styles.removedText,
                    ]}
                  >
                    {removed ? "✓ " : "+ "}
                    {ingredient}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {/* Quantity */}
        <View style={styles.quantitySection}>
          <Text style={styles.optionTitle}>Quantity</Text>

          <View style={styles.quantityControls}>
            <TouchableOpacity
              style={styles.quantityButton}
              onPress={() =>
                setQuantity((current) => Math.max(1, current - 1))
              }
            >
              <Ionicons
                name="remove"
                size={20}
                color={theme.colors.primary}
              />
            </TouchableOpacity>

            <Text style={styles.quantity}>{quantity}</Text>

            <TouchableOpacity
              style={styles.quantityButton}
              onPress={() => setQuantity((current) => current + 1)}
            >
              <Ionicons
                name="add"
                size={20}
                color={theme.colors.primary}
              />
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.bottomSpace} />
      </ScrollView>

      {/* Add to cart footer */}
      <View style={styles.footer}>
        <View>
          <Text style={styles.footerLabel}>TOTAL</Text>
          <Text style={styles.footerPrice}>
            R {totalPrice.toFixed(2)}
          </Text>
        </View>

        <TouchableOpacity
          style={styles.addButton}
          onPress={handleAddToCart}
        >
          <Ionicons
            name="bag-add-outline"
            size={19}
            color={theme.colors.white}
          />
          <Text style={styles.addButtonText}>Add to cart</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  scrollContent: {
    paddingHorizontal: 22,
    paddingTop: 55,
    paddingBottom: 30,
  },
  backRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 9,
    marginBottom: 18,
  },
  backText: {
    color: theme.colors.text,
    fontSize: 13,
    fontWeight: "700",
  },
  foodImage: {
    width: "100%",
    height: 230,
    borderRadius: 20,
    backgroundColor: theme.colors.border,
  },
  headingRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 10,
    marginTop: 20,
  },
  headingText: {
    flex: 1,
  },
  category: {
    color: theme.colors.secondary,
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 1,
    marginBottom: 6,
  },
  title: {
    color: theme.colors.text,
    fontSize: 24,
    fontWeight: "900",
  },
  basePrice: {
    color: theme.colors.primary,
    fontSize: 16,
    fontWeight: "900",
  },
  description: {
    color: theme.colors.secondary,
    fontSize: 13,
    lineHeight: 21,
    marginTop: 12,
  },
  customisationHeading: {
    marginTop: 28,
    marginBottom: 14,
  },
  sectionTitle: {
    color: theme.colors.text,
    fontSize: 21,
    fontWeight: "900",
  },
  sectionSubtitle: {
    color: theme.colors.secondary,
    fontSize: 12,
    marginTop: 5,
  },
  optionSection: {
    backgroundColor: theme.colors.white,
    borderRadius: 16,
    padding: 16,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  optionTitle: {
    color: theme.colors.text,
    fontSize: 15,
    fontWeight: "800",
    marginBottom: 13,
  },
  optionHint: {
    color: theme.colors.secondary,
    fontSize: 11,
    marginTop: -7,
    marginBottom: 12,
  },
  optionRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    minHeight: 43,
    gap: 8,
    borderTopWidth: 1,
    borderTopColor: theme.colors.border,
  },
  optionLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    flex: 1,
  },
  optionName: {
    color: theme.colors.text,
    fontSize: 13,
  },
  optionPrice: {
    color: theme.colors.primary,
    fontSize: 11,
    fontWeight: "700",
  },
  ingredientList: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  ingredientChip: {
    backgroundColor: theme.colors.lightGreen,
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 9,
  },
  removedChip: {
    backgroundColor: "#FBE9E7",
  },
  ingredientText: {
    color: theme.colors.primary,
    fontSize: 11,
    fontWeight: "700",
  },
  removedText: {
    color: theme.colors.danger,
  },
  quantitySection: {
    backgroundColor: theme.colors.white,
    borderRadius: 16,
    padding: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  quantityControls: {
    flexDirection: "row",
    alignItems: "center",
    gap: 17,
  },
  quantityButton: {
    backgroundColor: theme.colors.lightGreen,
    width: 35,
    height: 35,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  quantity: {
    color: theme.colors.text,
    fontSize: 16,
    fontWeight: "800",
  },
  bottomSpace: {
    height: 30,
  },
  footer: {
    backgroundColor: theme.colors.white,
    borderTopWidth: 1,
    borderTopColor: theme.colors.border,
    paddingHorizontal: 22,
    paddingVertical: 15,
    paddingBottom: 22,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  footerLabel: {
    color: theme.colors.secondary,
    fontSize: 10,
    fontWeight: "800",
  },
  footerPrice: {
    color: theme.colors.primary,
    fontSize: 20,
    fontWeight: "900",
    marginTop: 3,
  },
  addButton: {
    backgroundColor: theme.colors.primary,
    borderRadius: 12,
    height: 49,
    paddingHorizontal: 20,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 9,
  },
  addButtonText: {
    color: theme.colors.white,
    fontSize: 13,
    fontWeight: "800",
  },
  notFound: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: theme.colors.background,
  },
  notFoundTitle: {
    color: theme.colors.text,
    fontSize: 20,
    fontWeight: "800",
    marginTop: 15,
  },
  backButton: {
    backgroundColor: theme.colors.primary,
    borderRadius: 10,
    paddingHorizontal: 25,
    paddingVertical: 13,
    marginTop: 20,
  },
  backButtonText: {
    color: theme.colors.white,
    fontWeight: "700",
  },
});
