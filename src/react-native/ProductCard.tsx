/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { View, Text, Image, TouchableOpacity, StyleSheet } from "react-native";
import { SduiProduct } from "./types";
import { rnCartStore } from "./CartStore";
import { handleReactNativeAction } from "./ActionDispatcher";
import { useSduiNativeTheme } from "./ThemeContext";

interface ProductCardProps {
  product: SduiProduct;
}

export const ProductCard: React.FC<ProductCardProps> = React.memo(({ product }) => {
  const globalTheme = useSduiNativeTheme();
  const [quantity, setQuantity] = useState(() => rnCartStore.getQuantity(product.id));

  // High performance telemetry
  rnCartStore.recordRender(product.id);

  // Subscribe dynamically strictly to this component's ID to prevent ancestor component cascades
  useEffect(() => {
    const unsubscribe = rnCartStore.subscribe(() => {
      const currentQty = rnCartStore.getQuantity(product.id);
      setQuantity(currentQty);
    });
    return unsubscribe;
  }, [product.id]);

  const handlePress = () => {
    handleReactNativeAction(product.action);
  };

  const handleIncrement = () => {
    rnCartStore.addToCart(product.id);
  };

  const handleDecrement = () => {
    rnCartStore.removeFromCart(product.id);
  };

  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={handlePress}
      style={[
        styles.card,
        {
          borderColor: "#E5E7EB",
          backgroundColor: "#FFFFFF",
        },
      ]}
    >
      {/* Badge Overlay */}
      {product.badge && (
        <View style={[styles.badgeContainer, { backgroundColor: globalTheme.accent }]}>
          <Text style={styles.badgeText}>{product.badge}</Text>
        </View>
      )}

      {/* Product Image */}
      <Image
        source={{ uri: product.image }}
        style={styles.image}
        resizeMode="cover"
      />

      <View style={styles.content}>
        {/* Rating Row */}
        {product.rating !== undefined && (
          <View style={styles.ratingRow}>
            <Text style={styles.starText}>★</Text>
            <Text style={styles.ratingText}> {product.rating.toFixed(1)}</Text>
          </View>
        )}

        {/* Title */}
        <Text numberOfLines={2} style={styles.title}>
          {product.name}
        </Text>

        {/* Price Tag Row */}
        <View style={styles.priceContainer}>
          <Text style={[styles.price, { color: globalTheme.primary }]}>
            ${product.price.toFixed(2)}
          </Text>
          {product.originalPrice && (
            <Text style={styles.originalPrice}>
              ${product.originalPrice.toFixed(2)}
            </Text>
          )}
        </View>

        {/* Localized Cart Actions */}
        <View style={styles.actionContainer}>
          {quantity === 0 ? (
            <TouchableOpacity
              activeOpacity={0.7}
              onPress={handleIncrement}
              style={[styles.addButton, { backgroundColor: globalTheme.primary }]}
            >
              <Text style={styles.addButtonText}>Add to Cart</Text>
            </TouchableOpacity>
          ) : (
            <View style={styles.stepperContainer}>
              <TouchableOpacity
                activeOpacity={0.7}
                onPress={handleDecrement}
                style={[styles.stepButton, { backgroundColor: "#F3F4F6" }]}
              >
                <Text style={styles.stepButtonText}>-</Text>
              </TouchableOpacity>
              <Text style={styles.qtyText}>{quantity}</Text>
              <TouchableOpacity
                activeOpacity={0.7}
                onPress={handleIncrement}
                style={[styles.stepButton, { backgroundColor: "#F3F4F6" }]}
              >
                <Text style={styles.stepButtonText}>+</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>
      </View>
    </TouchableOpacity>
  );
});

const styles = StyleSheet.create({
  card: {
    flex: 1,
    margin: 6,
    borderRadius: 12,
    borderWidth: 1,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  badgeContainer: {
    position: "absolute",
    top: 10,
    left: 10,
    zIndex: 10,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  badgeText: {
    color: "#FFFFFF",
    fontSize: 10,
    fontWeight: "600",
  },
  image: {
    width: "100%",
    height: 140,
  },
  content: {
    padding: 10,
    flex: 1,
    justifyContent: "space-between",
  },
  ratingRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 4,
  },
  starText: {
    color: "#FBBF24",
    fontSize: 12,
  },
  ratingText: {
    fontSize: 11,
    color: "#6B7280",
    fontWeight: "500",
  },
  title: {
    fontSize: 13,
    fontWeight: "500",
    color: "#111827",
    height: 36,
    lineHeight: 18,
    marginBottom: 6,
  },
  priceContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
  },
  price: {
    fontSize: 14,
    fontWeight: "700",
  },
  originalPrice: {
    fontSize: 11,
    color: "#9CA3AF",
    textDecorationLine: "line-through",
    marginLeft: 6,
  },
  actionContainer: {
    width: "100%",
  },
  addButton: {
    height: 32,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  addButtonText: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "600",
  },
  stepperContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    height: 32,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 8,
    overflow: "hidden",
  },
  stepButton: {
    flex: 1,
    height: "100%",
    alignItems: "center",
    justifyContent: "center",
  },
  stepButtonText: {
    color: "#374151",
    fontSize: 16,
    fontWeight: "500",
  },
  qtyText: {
    flex: 1.2,
    textAlign: "center",
    fontSize: 13,
    fontWeight: "600",
    color: "#111827",
  },
});
