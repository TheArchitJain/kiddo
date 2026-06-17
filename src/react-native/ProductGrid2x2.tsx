/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { SduiLayoutBlock } from "./types";
import { ProductCard } from "./ProductCard";
import { rnCartStore } from "./CartStore";

interface ProductGrid2x2Props {
  block: SduiLayoutBlock;
}

export const ProductGrid2x2: React.FC<ProductGrid2x2Props> = ({ block }) => {
  // Tracking render telemetry
  rnCartStore.recordRender(block.id);

  if (!block.products || block.products.length === 0) {
    return null;
  }

  // Double-column row constructor
  const rows: any[][] = [];
  for (let i = 0; i < block.products.length; i += 2) {
    rows.push(block.products.slice(i, i + 2));
  }

  return (
    <View style={styles.container}>
      {block.title && (
        <View style={styles.header}>
          <Text style={styles.title}>{block.title}</Text>
          {block.subtitle && <Text style={styles.subtitle}>{block.subtitle}</Text>}
        </View>
      )}

      {rows.map((row, rowIndex) => (
        <View key={rowIndex} style={styles.row}>
          {row.map((item) => (
            <ProductCard key={item.id} product={item} />
          ))}
          {row.length === 1 && <View style={styles.placeholderCard} />}
        </View>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 6,
    paddingVertical: 12,
  },
  header: {
    paddingHorizontal: 8,
    marginBottom: 10,
  },
  title: {
    fontSize: 18,
    fontWeight: "700",
    color: "#111827",
  },
  subtitle: {
    fontSize: 12,
    color: "#6B7280",
    marginTop: 2,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  placeholderCard: {
    flex: 1,
    margin: 6,
  },
});
