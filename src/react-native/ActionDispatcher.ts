/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Alert, Linking } from "react-native";
import { SduiAction } from "./types";
import { rnCartStore } from "./CartStore";

export const handleReactNativeAction = async (action: SduiAction) => {
  if (!action) return;

  console.log(`[ReactNative SDUI Action] Executing action of type: ${action.type}`, action.payload);

  switch (action.type) {
    case "DEEP_LINK": {
      const url = action.payload.url;
      if (url) {
        try {
          const supported = await Linking.canOpenURL(url);
          if (supported) {
            await Linking.openURL(url);
          } else {
            Alert.alert("Link Unsupported", `Unable to open deep link destination dynamically: ${url}`);
          }
        } catch (error) {
          console.error("Failed to open URL via Linking: ", error);
          Alert.alert("Navigation Failure", `Dynamic redirection failed: ${url}`);
        }
      }
      break;
    }

    case "ADD_TO_CART": {
      const productId = action.payload.productId;
      if (productId) {
        rnCartStore.addToCart(productId);
      }
      break;
    }

    case "SHOW_NOTIFICATION": {
      const title = action.payload.title || "Server Driven Alert";
      const body = action.payload.body || "Dynamic payload successfully executed on local viewport.";
      Alert.alert(title, body);
      break;
    }

    default:
      console.warn(`Unregistered dynamic native macro type detected: "${action.type}"`);
      break;
  }
};
