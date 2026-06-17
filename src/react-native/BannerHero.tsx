/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { View, Text, ImageBackground, TouchableOpacity, StyleSheet } from "react-native";
import { SduiLayoutBlock } from "./types";
import { handleReactNativeAction } from "./ActionDispatcher";
import { rnCartStore } from "./CartStore";
import { useSduiNativeTheme } from "./ThemeContext";

interface BannerHeroProps {
  block: SduiLayoutBlock;
}

export const BannerHero: React.FC<BannerHeroProps> = ({ block }) => {
  const globalTheme = useSduiNativeTheme();

  // telemetry tracking
  rnCartStore.recordRender(block.id);

  // Default image dynamic fallback safeguard
  const backgroundSource = block.image_url 
    ? { uri: block.image_url } 
    : { uri: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1200&q=80" };

  const handlePress = () => {
    if (block.action) {
      handleReactNativeAction(block.action);
    }
  };

  return (
    <View style={styles.container}>
      <ImageBackground
        source={backgroundSource}
        style={styles.backgroundImage}
        resizeMode="cover"
      >
        <View style={styles.overlay}>
          {block.badge_text && (
            <View style={[styles.badgeContainer, { backgroundColor: globalTheme.accent }]}>
              <Text style={styles.badgeText}>{block.badge_text}</Text>
            </View>
          )}

          <Text style={styles.title}>{block.title || "Premium Selection"}</Text>
          <Text style={styles.subtitle}>{block.subtitle || "Handcrafted collection curated dynamically just for you."}</Text>

          {block.action && (
            <TouchableOpacity
              activeOpacity={0.8}
              onPress={handlePress}
              style={[styles.ctaButton, { backgroundColor: globalTheme.primary }]}
            >
              <Text style={styles.ctaText}>Explore Collection</Text>
            </TouchableOpacity>
          )}
        </View>
      </ImageBackground>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    margin: 12,
    borderRadius: 16,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
    height: 220,
  },
  backgroundImage: {
    width: "100%",
    height: "100%",
  },
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.45)",
    padding: 20,
    justifyContent: "center",
    alignItems: "flex-start",
  },
  badgeContainer: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 6,
    marginBottom: 8,
  },
  badgeText: {
    color: "#FFFFFF",
    fontSize: 10,
    fontWeight: "700",
    letterSpacing: 0.5,
  },
  title: {
    color: "#FFFFFF",
    fontSize: 24,
    fontWeight: "800",
    lineHeight: 30,
    marginBottom: 6,
  },
  subtitle: {
    color: "#E5E7EB",
    fontSize: 13,
    fontWeight: "400",
    lineHeight: 18,
    marginBottom: 16,
    maxWidth: "85%",
  },
  ctaButton: {
    paddingHorizontal: 16,
    paddingVertical: 9,
    borderRadius: 8,
  },
  ctaText: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "600",
  },
});
