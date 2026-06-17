/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { View, Text, FlatList, Image, TouchableOpacity, StyleSheet } from "react-native";
import { SduiLayoutBlock } from "./types";
import { handleReactNativeAction } from "./ActionDispatcher";
import { rnCartStore } from "./CartStore";
import { useSduiNativeTheme } from "./ThemeContext";

interface DynamicCollectionProps {
  block: SduiLayoutBlock;
}

export const DynamicCollection: React.FC<DynamicCollectionProps> = ({ block }) => {
  const globalTheme = useSduiNativeTheme();

  // Telemetry registration
  rnCartStore.recordRender(block.id);

  if (!block.items || block.items.length === 0) {
    return null;
  }

  const renderItem = ({ item }: { item: any }) => {
    const handlePress = () => {
      handleReactNativeAction(item.action);
    };

    return (
      <TouchableOpacity
        activeOpacity={0.8}
        onPress={handlePress}
        style={styles.collectionCard}
      >
        <Image
          source={{ uri: item.image }}
          style={styles.itemImage}
          resizeMode="cover"
        />
        <View style={styles.cardOverlay}>
          <Text style={styles.cardTitle}>{item.title}</Text>
          {item.subtitle && (
            <Text style={styles.cardSubtitle}>{item.subtitle}</Text>
          )}
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      {block.title && (
        <View style={styles.header}>
          <Text style={styles.title}>{block.title}</Text>
          {block.subtitle && <Text style={styles.subtitle}>{block.subtitle}</Text>}
        </View>
      )}

      {/* FlatList configured for high-performance kinetic momentum and clean horizontal spacing */}
      <FlatList
        data={block.items}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContainer}
        snapToInterval={216} // 200 width + 16 margins
        decelerationRate="fast"
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingVertical: 12,
  },
  header: {
    paddingHorizontal: 14,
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
  scrollContainer: {
    paddingHorizontal: 14,
  },
  collectionCard: {
    width: 200,
    height: 125,
    marginRight: 16,
    borderRadius: 14,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 3,
    backgroundColor: "#E5E7EB",
  },
  itemImage: {
    width: "100%",
    height: "100%",
  },
  cardOverlay: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: "rgba(0,0,0,0.5)",
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  cardTitle: {
    color: "#FFFFFF",
    fontSize: 13,
    fontWeight: "700",
  },
  cardSubtitle: {
    color: "#D1D5DB",
    fontSize: 10,
    fontWeight: "400",
    marginTop: 1,
  },
});
