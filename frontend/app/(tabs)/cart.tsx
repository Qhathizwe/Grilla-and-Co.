
import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useDispatch, useSelector } from "react-redux";

import { RootState, AppDispatch } from "../../src/redux/store";
import {
  increaseQuantity,
  decreaseQuantity,
  removeFromCart,
  clearCart,
} from "../../src/redux/features/cartSlice";
import theme from "../../src/constant/theme";

export default function CartScreen() {
  const dispatch = useDispatch<AppDispatch>();

  const cartItems = useSelector(
    (state: RootState) => state.cart.items
  );

  const getUnitPrice = (item: (typeof cartItems)[number]) => {
    const extrasTotal = item.customization.extras.reduce(
      (total, extra) => total + extra.price,
      0
    );

    return (
      item.menuItem.price +
      item.customization.sidePrice +
      item.customization.drinkPrice +
      extrasTotal
    );
  };

  const total = cartItems.reduce(
    (sum, item) => sum + getUnitPrice(item) * item.quantity,
    0
  );

  const itemCount = cartItems.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  const handleClearCart = () => {
    Alert.alert(
      "Clear cart",
      "Remove all items from your cart?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Clear",
          style: "destructive",
          onPress: () => dispatch(clearCart()),
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.brand}>GRILLA & CO.</Text>
        <Text style={styles.title}>Your cart</Text>
        <Text style={styles.subtitle}>
          Your delicious choices, all in one place.
        </Text>

        {cartItems.length === 0 ? (
          <View style={styles.empty}>
            <Ionicons
              name="bag-outline"
              size={65}
              color={theme.colors.secondary}
            />

            <Text style={styles.emptyTitle}>
              Your cart is empty
            </Text>

            <Text style={styles.emptyText}>
              Looks like you haven't added anything yet.
              Head over to the menu and find your favourites.
            </Text>
          </View>
        ) : (
          <>
            <View style={styles.cartHeader}>
              <Text style={styles.itemCount}>
                {itemCount} {itemCount === 1 ? "item" : "items"}
              </Text>

              <TouchableOpacity onPress={handleClearCart}>
                <Text style={styles.clearText}>Clear cart</Text>
              </TouchableOpacity>
            </View>

            {cartItems.map((item) => {
              const unitPrice = getUnitPrice(item);

              return (
                <View key={item.cartId} style={styles.cartItem}>
                  <View style={styles.itemDetails}>
                    <Text style={styles.itemName}>
                      {item.menuItem.name}
                    </Text>

                    <Text style={styles.itemPrice}>
                      Base price: R {item.menuItem.price.toFixed(2)}
                    </Text>

                    {item.customization.side && (
                      <Text style={styles.customText}>
                        Side: {item.customization.side}
                      </Text>
                    )}

                    {item.customization.drink && (
                      <Text style={styles.customText}>
                        Drink: {item.customization.drink}
                      </Text>
                    )}

                    {item.customization.extras.length > 0 && (
                      <Text style={styles.customText}>
                        Extras:{" "}
                        {item.customization.extras
                          .map((extra) => extra.name)
                          .join(", ")}
                      </Text>
                    )}

                    {item.customization.removedIngredients.length > 0 && (
                      <Text style={styles.removedText}>
                        Without:{" "}
                        {item.customization.removedIngredients.join(", ")}
                      </Text>
                    )}

                    <Text style={styles.lineTotal}>
                      R {(unitPrice * item.quantity).toFixed(2)}
                    </Text>

                    <Text style={styles.unitPrice}>
                      R {unitPrice.toFixed(2)} per meal
                    </Text>

                    <View style={styles.quantityRow}>
                      <TouchableOpacity
                        style={styles.quantityButton}
                        onPress={() =>
                          dispatch(decreaseQuantity(item.cartId))
                        }
                      >
                        <Ionicons
                          name="remove"
                          size={18}
                          color={theme.colors.primary}
                        />
                      </TouchableOpacity>

                      <Text style={styles.quantity}>
                        {item.quantity}
                      </Text>

                      <TouchableOpacity
                        style={styles.quantityButton}
                        onPress={() =>
                          dispatch(increaseQuantity(item.cartId))
                        }
                      >
                        <Ionicons
                          name="add"
                          size={18}
                          color={theme.colors.primary}
                        />
                      </TouchableOpacity>
                    </View>
                  </View>

                  <TouchableOpacity
                    onPress={() =>
                      dispatch(removeFromCart(item.cartId))
                    }
                  >
                    <Ionicons
                      name="trash-outline"
                      size={21}
                      color={theme.colors.danger}
                    />
                  </TouchableOpacity>
                </View>
              );
            })}

            <View style={styles.summary}>
              <Text style={styles.summaryTitle}>
                Order summary
              </Text>

              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>Subtotal</Text>
                <Text style={styles.summaryValue}>
                  R {total.toFixed(2)}
                </Text>
              </View>

              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>Delivery</Text>
                <Text style={styles.summaryValue}>
                  Calculated at checkout
                </Text>
              </View>

              <View style={styles.divider} />

              <View style={styles.summaryRow}>
                <Text style={styles.totalLabel}>Total</Text>
                <Text style={styles.totalValue}>
                  R {total.toFixed(2)}
                </Text>
              </View>

              <TouchableOpacity
                style={styles.checkoutButton}
                onPress={() =>
                  Alert.alert(
                    "Checkout",
                    "We'll connect checkout and customer accounts in the next stage."
                  )
                }
              >
                <Text style={styles.checkoutText}>
                  Continue to checkout
                </Text>

                <Ionicons
                  name="arrow-forward"
                  size={18}
                  color={theme.colors.white}
                />
              </TouchableOpacity>
            </View>
          </>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  content: {
    padding: 24,
    paddingTop: 55,
    paddingBottom: 35,
  },
  brand: {
    color: theme.colors.primary,
    fontSize: 15,
    fontWeight: "900",
    letterSpacing: 1,
  },
  title: {
    fontSize: 29,
    fontWeight: "900",
    color: theme.colors.text,
    marginTop: 18,
  },
  subtitle: {
    color: theme.colors.secondary,
    fontSize: 13,
    marginTop: 7,
    marginBottom: 25,
  },
  empty: {
    backgroundColor: theme.colors.white,
    borderRadius: 20,
    padding: 35,
    alignItems: "center",
    marginTop: 25,
  },
  emptyTitle: {
    color: theme.colors.text,
    fontSize: 19,
    fontWeight: "800",
    marginTop: 18,
  },
  emptyText: {
    color: theme.colors.secondary,
    fontSize: 13,
    lineHeight: 21,
    textAlign: "center",
    marginTop: 10,
  },
  cartHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 15,
  },
  itemCount: {
    color: theme.colors.secondary,
    fontSize: 13,
    fontWeight: "600",
  },
  clearText: {
    color: theme.colors.danger,
    fontSize: 13,
    fontWeight: "700",
  },
  cartItem: {
    backgroundColor: theme.colors.white,
    borderRadius: 15,
    padding: 16,
    marginBottom: 12,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  itemDetails: {
    flex: 1,
    paddingRight: 12,
  },
  itemName: {
    fontSize: 15,
    fontWeight: "800",
    color: theme.colors.text,
  },
  itemPrice: {
    color: theme.colors.secondary,
    fontSize: 11,
    marginTop: 6,
  },
  customText: {
    color: theme.colors.secondary,
    fontSize: 11,
    marginTop: 5,
  },
  removedText: {
    color: theme.colors.danger,
    fontSize: 11,
    marginTop: 5,
  },
  lineTotal: {
    color: theme.colors.primary,
    fontSize: 15,
    fontWeight: "900",
    marginTop: 10,
  },
  unitPrice: {
    color: theme.colors.secondary,
    fontSize: 10,
    marginTop: 3,
  },
  quantityRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
    marginTop: 12,
  },
  quantityButton: {
    backgroundColor: theme.colors.lightGreen,
    width: 30,
    height: 30,
    borderRadius: 9,
    justifyContent: "center",
    alignItems: "center",
  },
  quantity: {
    fontWeight: "800",
    color: theme.colors.text,
  },
  summary: {
    backgroundColor: theme.colors.white,
    borderRadius: 18,
    padding: 18,
    marginTop: 18,
  },
  summaryTitle: {
    color: theme.colors.text,
    fontSize: 18,
    fontWeight: "800",
    marginBottom: 18,
  },
  summaryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 14,
    gap: 10,
  },
  summaryLabel: {
    color: theme.colors.secondary,
    fontSize: 13,
  },
  summaryValue: {
    color: theme.colors.text,
    fontSize: 12,
    fontWeight: "600",
    textAlign: "right",
  },
  divider: {
    height: 1,
    backgroundColor: theme.colors.border,
    marginVertical: 7,
  },
  totalLabel: {
    color: theme.colors.text,
    fontSize: 16,
    fontWeight: "800",
  },
  totalValue: {
    color: theme.colors.primary,
    fontSize: 19,
    fontWeight: "900",
  },
  checkoutButton: {
    height: 52,
    backgroundColor: theme.colors.primary,
    borderRadius: 12,
    marginTop: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
  },
  checkoutText: {
    color: theme.colors.white,
    fontSize: 13,
    fontWeight: "800",
  },
});
