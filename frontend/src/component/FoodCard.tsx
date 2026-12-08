
import React from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

import { MenuItem } from "../types/MenuItem";
import theme from "../constant/theme";

interface FoodCardProps {
  item: MenuItem;
  onAdd: () => void;
  onPress: () => void;
}

export default function FoodCard({
  item,
  onAdd,
  onPress,
}: FoodCardProps) {
  return (
    <View style={styles.card}>
      <TouchableOpacity activeOpacity={0.9} onPress={onPress}>
        <View>
          <Image
            source={{ uri: item.image }}
            style={styles.image}
          />

          {item.popular && (
            <View style={styles.popularBadge}>
              <Ionicons
                name="flame"
                size={12}
                color={theme.colors.primary}
              />
              <Text style={styles.popularText}>POPULAR</Text>
            </View>
          )}
        </View>
      </TouchableOpacity>

      <View style={styles.details}>
        <View style={styles.nameRow}>
          <TouchableOpacity
            style={styles.nameButton}
            onPress={onPress}
          >
            <Text style={styles.name}>{item.name}</Text>
          </TouchableOpacity>

          <Text style={styles.price}>
            R {item.price.toFixed(2)}
          </Text>
        </View>

        <Text style={styles.description} numberOfLines={2}>
          {item.description}
        </Text>

        <View style={styles.bottomRow}>
          <TouchableOpacity onPress={onPress}>
            <Text style={styles.detailsText}>View details →</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.addButton}
            onPress={onAdd}
            disabled={!item.available}
          >
            <Ionicons
              name="add"
              size={19}
              color={theme.colors.white}
            />
            <Text style={styles.addText}>
              {item.available ? "Quick add" : "Sold out"}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: theme.colors.white,
    borderRadius: 20,
    marginBottom: 18,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  image: {
    width: "100%",
    height: 175,
    backgroundColor: theme.colors.border,
  },
  popularBadge: {
    position: "absolute",
    top: 12,
    left: 12,
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    backgroundColor: theme.colors.accent,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 20,
  },
  popularText: {
    color: theme.colors.primary,
    fontSize: 10,
    fontWeight: "800",
  },
  details: {
    padding: 16,
  },
  nameRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 8,
  },
  nameButton: {
    flex: 1,
  },
  name: {
    fontSize: 17,
    fontWeight: "700",
    color: theme.colors.text,
  },
  price: {
    fontSize: 14,
    fontWeight: "800",
    color: theme.colors.primary,
  },
  description: {
    fontSize: 13,
    lineHeight: 20,
    color: theme.colors.secondary,
    marginTop: 9,
  },
  bottomRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 16,
  },
  detailsText: {
    fontSize: 12,
    fontWeight: "700",
    color: theme.colors.primary,
  },
  addButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: theme.colors.primary,
    borderRadius: 10,
    paddingHorizontal: 13,
    paddingVertical: 9,
    gap: 4,
  },
  addText: {
    color: theme.colors.white,
    fontSize: 12,
    fontWeight: "700",
  },
});
