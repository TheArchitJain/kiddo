/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface SduiAction {
  type: string;
  payload: Record<string, any>;
}

export interface SduiProduct {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  rating?: number;
  badge?: string;
  action: SduiAction;
}

export interface SduiTheme {
  primary: string;
  background: string;
  text: string;
  accent: string;
  pillBg: string;
}

export interface SduiLayoutBlock {
  id: string;
  type: string; // "BANNER_HERO" | "PRODUCT_GRID_2X2" | "DYNAMIC_COLLECTION" | etc.
  title?: string;
  subtitle?: string;
  image_url?: string;
  badge_text?: string;
  theme_override?: Partial<SduiTheme>;
  action?: SduiAction;
  products?: SduiProduct[];
  items?: Array<{
    id: string;
    image: string;
    title: string;
    subtitle?: string;
    action: SduiAction;
  }>;
}

export interface SduiPayload {
  campaign: string;
  theme: SduiTheme;
  overlay?: {
    type: string; // "FULL_SCREEN_OVERLAY"
    animation_url: string;
  };
  layout: SduiLayoutBlock[];
}
