/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from "react";
import { View, Text, StyleSheet, SafeAreaView, ActivityIndicator } from "react-native";
import { FlashList } from "@shopify/flash-list"; // High performance list renderer specified by instructions
import { SduiPayload, SduiLayoutBlock } from "./types";
import { SduiNativeThemeProvider } from "./ThemeContext";
import { BannerHero } from "./BannerHero";
import { ProductGrid2x2 } from "./ProductGrid2x2";
import { DynamicCollection } from "./DynamicCollection";

// Component Registry Mapping - Elegant alternative to Switch-Cases
const COMPONENT_REGISTRY: Record<string, React.ComponentType<any>> = {
  "BANNER_HERO": BannerHero,
  "PRODUCT_GRID_2X2": ProductGrid2x2,
  "DYNAMIC_COLLECTION": DynamicCollection,
};

interface SduiNativeEngineProps {
  payload: SduiPayload;
  onLoggedFault?: (fault: string) => void;
}

export const SduiNativeEngine: React.FC<SduiNativeEngineProps> = ({ payload, onLoggedFault }) => {
  const unrecognizedFaultsRef = useRef<string[]>([]);

  useEffect(() => {
    if (unrecognizedFaultsRef.current.length > 0) {
      unrecognizedFaultsRef.current.forEach((fault) => {
        if (onLoggedFault) onLoggedFault(fault);
      });
      unrecognizedFaultsRef.current = [];
    }
  });

  // Safe item renderer for flash-list
  const renderItemBlock = ({ item }: { item: SduiLayoutBlock }) => {
    const Component = COMPONENT_REGISTRY[item.type];
    if (!Component) {
      const errorMessage = `Unrecognized signature: "${item.type}" (Block ID: ${item.id}). Omitted quietly to safeguard native runtime stability.`;
      unrecognizedFaultsRef.current.push(errorMessage);
      return null;
    }

    try {
      // Create local contextual theme matrix if theme_override is provided
      const themeState = item.theme_override
        ? { ...payload.theme, ...item.theme_override }
        : payload.theme;

      return (
        <SduiNativeThemeProvider theme={themeState}>
          <Component block={item} />
        </SduiNativeThemeProvider>
      );
    } catch (err: any) {
      const fallbackErrorMessage = `CRITICAL COMP_FAULT: Failure during execution of native ${item.type} [ID: ${item.id}]: ${err.message || err}`;
      unrecognizedFaultsRef.current.push(fallbackErrorMessage);

      // Safe silent visual fallback gracefully preserving list stability
      return (
        <View style={styles.errorCard}>
          <Text style={styles.errorText}>
            Block Error: {item.type} could not be rendered.
          </Text>
        </View>
      );
    }
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: payload.theme.background }]}>
      {/* Dynamic Master FlatList / FlashList for optimized high-performance list layout */}
      <FlashList
        data={payload.layout}
        renderItem={renderItemBlock}
        keyExtractor={(item) => item.id}
        estimatedItemSize={180}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  listContent: {
    paddingBottom: 24,
  },
  errorCard: {
    padding: 14,
    marginHorizontal: 12,
    marginVertical: 6,
    borderWidth: 1,
    borderColor: "#FCA5A5",
    backgroundColor: "#FEF2F2",
    borderRadius: 8,
  },
  errorText: {
    color: "#DC2626",
    fontSize: 12,
    fontWeight: "500",
  },
});
export default SduiNativeEngine;
