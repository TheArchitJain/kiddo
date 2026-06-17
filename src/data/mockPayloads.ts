/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { SduiPayload } from "../types";

export const backToSchoolPayload: SduiPayload = {
  campaign: "Back to School Mega-Sale",
  theme: {
    primary: "#F59E0B", // Bright energetic yellow-orange
    background: "#FEFCE8", // Soft warm tint background
    text: "#1E3A8A", // Master primary blue for text
    accent: "#3B82F6", // High contrast light blue
    pillBg: "#FEF08A" // Yellow pill background
  },
  overlay: {
    type: "FULL_SCREEN_OVERLAY",
    animation_url: "https://assets.example.com/school_pencils_airplanes.json"
  },
  layout: [
    {
      id: "hero_banner_1",
      type: "BANNER_HERO",
      title: "Smart Gear for Little Scholars!",
      subtitle: "Flat 25% Off on premium kids accessories & school kits.",
      image_url: "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?auto=format&fit=crop&q=80&w=800",
      badge_text: "BACK TO SCHOOL EXCLUSIVE",
      action: {
        type: "DEEP_LINK",
        payload: { url: "/exclusive/school-accessories" }
      }
    },
    {
      id: "anomalous_block_1",
      type: "NEW_COMPONENT_V2", // Resilience test: Unsupported node
      title: "Resilience Test: Unsupported Server Block",
      subtitle: "This element should be dropped from the feed list with zero UI crashes."
    },
    {
      id: "lunchbox_bags_grid",
      type: "PRODUCT_GRID_2X2",
      title: "Packs, Lunchboxes & Bottles",
      subtitle: "Eco-friendly, chemical-free and leakproof everyday gear",
      products: [
        {
          id: "school_bag_01",
          name: "Ergonomic Astronaut Backpack",
          price: 1899,
          originalPrice: 2499,
          image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&q=80&w=400",
          rating: 4.8,
          badge: "Best Seller",
          action: {
            type: "ADD_TO_CART",
            payload: { id: "school_bag_01", name: "Ergonomic Astronaut Backpack" }
          }
        },
        {
          id: "lunch_box_02",
          name: "Bento Leakproof Leak-free Box",
          price: 799,
          originalPrice: 999,
          image: "https://images.unsplash.com/photo-1606787366850-de6330128bfc?auto=format&fit=crop&q=80&w=400",
          rating: 4.6,
          badge: "Eco-Friendly",
          action: {
            type: "ADD_TO_CART",
            payload: { id: "lunch_box_02", name: "Bento Leakproof Leak-free Box" }
          }
        },
        {
          id: "water_bottle_03",
          name: "Insulated Double Wall Steel Flask",
          price: 950,
          originalPrice: 1200,
          image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&q=80&w=400",
          rating: 4.9,
          badge: "Steel Built",
          action: {
            type: "ADD_TO_CART",
            payload: { id: "water_bottle_03", name: "Insulated Double Wall Steel Flask" }
          }
        },
        {
          id: "kids_cutlery_04",
          name: "Bamboo Utensil Case Set",
          price: 490,
          image: "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&q=80&w=400",
          rating: 4.4,
          badge: "Organic",
          action: {
            type: "ADD_TO_CART",
            payload: { id: "kids_cutlery_04", name: "Bamboo Utensil Case Set" }
          }
        }
      ]
    },
    {
      id: "school_essentials_collection",
      type: "DYNAMIC_COLLECTION",
      title: "Essential Stationary & Craft Sets",
      subtitle: "Non-toxic crayons, dynamic modeling clay, and papercraft pads",
      items: [
        {
          id: "craft_kit_1",
          image: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&q=80&w=300",
          title: "Ultimate Art & Clay Studio",
          subtitle: "24 Vibrant Shades",
          action: {
            type: "DEEP_LINK",
            payload: { url: "/category/art-clay-studio" }
          }
        },
        {
          id: "pastel_set_2",
          image: "https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?auto=format&fit=crop&q=80&w=300",
          title: "Premium Soft Pastel Sticks",
          subtitle: "Dust-Free Clean Use",
          action: {
            type: "DEEP_LINK",
            payload: { url: "/category/wax-crayons" }
          }
        },
        {
          id: "notebook_pack_3",
          image: "https://images.unsplash.com/photo-1531346878377-a5be20888e57?auto=format&fit=crop&q=80&w=300",
          title: "Hand-Bound Recycled Notebooks",
          subtitle: "Set of 3 Plain Pads",
          action: {
            type: "DEEP_LINK",
            payload: { url: "/category/premium-notebooks" }
          }
        }
      ]
    }
  ]
};

export const summerPlayhousePayload: SduiPayload = {
  campaign: "Summer Playhouse Festival",
  theme: {
    primary: "#06B6D4", // Fresh turquoise ocean blue
    background: "#ECFEFF", // Delicate watery cool blue sky tint
    text: "#0F766E", // Deep teal for readability
    accent: "#0891B2", // Rich aqua tint
    pillBg: "#CFFAFE" // Light cool cyan pill background
  },
  overlay: {
    type: "FULL_SCREEN_OVERLAY",
    animation_url: "https://assets.example.com/water_splashes_beach_balls.json"
  },
  layout: [
    {
      id: "hero_banner_2",
      type: "BANNER_HERO",
      title: "Dive Into Summer Playhouse!",
      subtitle: "Breezy pool toys, inflatable slides, and safety UV swimwear.",
      image_url: "https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&q=80&w=800",
      badge_text: "SUMMER CARNIVAL IS LIVE",
      action: {
        type: "DEEP_LINK",
        payload: { url: "/exclusive/summer-splashes" }
      }
    },
    {
      id: "corrupted_block_resilience",
      type: "BANNER_HERO", // Missing critical parameters testing robustness
      title: "Fault Tolerant Banner (Missing Image)",
      subtitle: "This card handles undefined resources securely without critical error.",
      action: {
        type: "DEEP_LINK",
        payload: { url: "/help-faq" }
      }
    },
    {
      id: "petting_zoo_tickets_grid",
      type: "PRODUCT_GRID_2X2",
      title: "Interactive Playhouse Bookings",
      subtitle: "Pre-book tickets to Petting Zoo, Water Slides, and Magic Shows",
      products: [
        {
          id: "zoo_ticket_pass",
          name: "Petting Zoo Day Pass (Kids & Parents)",
          price: 1200,
          originalPrice: 1500,
          image: "https://images.unsplash.com/photo-1534567153574-2b12153a87f0?auto=format&fit=crop&q=80&w=400",
          rating: 4.9,
          badge: "Special Event",
          action: {
            type: "DEEP_LINK",
            payload: { url: "/event/petting-zoo-booking" }
          }
        },
        {
          id: "pool_slide_pass",
          name: "Aqua-Park All Day Access Ride Theme",
          price: 1599,
          originalPrice: 2000,
          image: "https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?auto=format&fit=crop&q=80&w=400",
          rating: 4.7,
          badge: "Most Popular",
          action: {
            type: "DEEP_LINK",
            payload: { url: "/event/aqua-ride-booking" }
          }
        },
        {
          id: "puppet_theatre_07",
          name: "Vintage Marionette Puppet Theatre Show",
          price: 450,
          image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&q=80&w=400",
          rating: 4.5,
          badge: "Classic Show",
          action: {
            type: "ADD_TO_CART",
            payload: { id: "puppet_theatre_07", name: "Vintage Marionette Puppet Show Ticket" }
          }
        },
        {
          id: "balloon_sculptor_08",
          name: "Expert Balloon Twisting Masterclass",
          price: 350,
          image: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&q=80&w=400",
          rating: 4.2,
          badge: "Craft Class",
          action: {
            type: "ADD_TO_CART",
            payload: { id: "balloon_sculptor_08", name: "Balloon Twisting Class Pass" }
          }
        }
      ]
    },
    {
      id: "summer_swimwear_collection",
      type: "DYNAMIC_COLLECTION",
      title: "Kids Anti-UV Protective Swim Gear",
      subtitle: "Shield young skin from harmful rays with UPF 50+ tested suits",
      items: [
        {
          id: "swim_suit_cyan",
          image: "https://images.unsplash.com/photo-1566410960983-67b667254821?auto=format&fit=crop&q=80&w=300",
          title: "Neon Swimsuit & Float Goggles",
          subtitle: "UPF 50+ Shield Guard",
          action: {
            type: "ADD_TO_CART",
            payload: { id: "swim_suit_cyan", name: "Neon Swimsuit & Goggles" }
          }
        },
        {
          id: "beach_towel_stripe",
          image: "https://images.unsplash.com/photo-1576426863848-c2df1559E045?auto=format&fit=crop&q=80&w=300",
          title: "Organic Candy-Stripe Beach Towel",
          subtitle: "100% Super-soft Cotton",
          action: {
            type: "ADD_TO_CART",
            payload: { id: "beach_towel_stripe", name: "Organic Beach Towel" }
          }
        },
        {
          id: "kids_sunglasses_sport",
          image: "https://images.unsplash.com/photo-1511556532299-8f662fc26c06?auto=format&fit=crop&q=80&w=300",
          title: "Flexible Shatterproof Sunglasses",
          subtitle: "Polarized UV Filter",
          action: {
            type: "ADD_TO_CART",
            payload: { id: "kids_sunglasses_sport", name: "Flexible Shatterproof Sunglasses" }
          }
        }
      ]
    }
  ]
};

export const mysteryGiftPayload: SduiPayload = {
  campaign: "Mystery Gift Carnival",
  theme: {
    primary: "#DC2626", // Festival Carnival red
    background: "#FFF5F5", // Warm red/pink tinted clean page content
    text: "#7F1D1D", // Deep burgundy-red accent
    accent: "#FBBF24", // Golden prize accent yellow
    pillBg: "#FEE2E2" // Gentle pink-red pill background
  },
  overlay: {
    type: "FULL_SCREEN_OVERLAY",
    animation_url: "https://assets.example.com/carnival_confetti_bursts.json"
  },
  layout: [
    {
      id: "hero_banner_3",
      type: "BANNER_HERO",
      title: "Mystery Carnival & Golden Tickets!",
      subtitle: "Add select items to cart and check out to reveal automatic high-value prize coupons and mystery plushies.",
      image_url: "https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&q=80&w=800",
      badge_text: "APPLY MYSTERY COUPON TO PLAY",
      action: {
        type: "DEEP_LINK",
        payload: { url: "/exclusive/mystery-box-gift" }
      }
    },
    {
      id: "coupon_macro_trigger_section",
      type: "BANNER_HERO",
      title: "⚡ Redeem Free Mystery Gift Voucher!",
      subtitle: "Tap below to immediately trigger the 'APPLY_MYSTERY_GIFT_COUPON' macro command via SDUI orchestration.",
      badge_text: "INSTANT COUPLING TEST",
      action: {
        type: "APPLY_MYSTERY_GIFT_COUPON",
        payload: { code: "GOLDEN_KIDDO_MYSTERY", reward: "Ultimate Teddy Plushie & Giftbox" }
      }
    },
    {
      id: "mystery_toy_grid_2x2",
      type: "PRODUCT_GRID_2X2",
      title: "Interactive Surprise Toys",
      subtitle: "Tap card targets to invoke ADD_TO_CART or macro coupon processes",
      products: [
        {
          id: "mystery_egg_giant",
          name: "Giant Dinosaur Hatching Magic Egg",
          price: 899,
          originalPrice: 1200,
          image: "https://images.unsplash.com/photo-1515488042361-404e9250afef?auto=format&fit=crop&q=80&w=400",
          rating: 4.8,
          badge: "Golden Mystery",
          action: {
            type: "ADD_TO_CART",
            payload: { id: "mystery_egg_giant", name: "Giant Dinosaur Hatching Egg" }
          }
        },
        {
          id: "robotic_companion_dog",
          name: "AI-Powered Barking Puppy Companion",
          price: 2490,
          originalPrice: 3500,
          image: "https://images.unsplash.com/photo-1589254065878-42c9da997008?auto=format&fit=crop&q=80&w=400",
          rating: 4.9,
          badge: "Grand Prize",
          action: {
            type: "ADD_TO_CART",
            payload: { id: "robotic_companion_dog", name: "AI barking Companion Dog" }
          }
        },
        {
          id: "wooden_castle_diy",
          name: "Medieval Wooden Modular Citadel DIY",
          price: 1899,
          image: "https://images.unsplash.com/photo-1485546246426-74dc88dec4d9?auto=format&fit=crop&q=80&w=400",
          rating: 4.7,
          badge: "DIY Timber",
          action: {
            type: "ADD_TO_CART",
            payload: { id: "wooden_castle_diy", name: "Medieval Wooden Modular Citadel DIY" }
          }
        },
        {
          id: "science_prism_scope",
          name: "Refraction Prism Lens Lab Kit",
          price: 650,
          image: "https://images.unsplash.com/photo-1507668077129-56e32842fceb?auto=format&fit=crop&q=80&w=400",
          rating: 4.3,
          badge: "STEM Lab",
          action: {
            type: "ADD_TO_CART",
            payload: { id: "science_prism_scope", name: "Refraction Prism Lab Kit" }
          }
        }
      ]
    },
    {
      id: "premium_wood_toys_carousel",
      type: "DYNAMIC_COLLECTION",
      title: "Eco-Friendly Heirloom Wooden Toys",
      subtitle: "Safest non-toxic food-grade mineral varnishes and sustainable cedarwood blocks",
      items: [
        {
          id: "stacking_ring_wood",
          image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?auto=format&fit=crop&q=80&w=300",
          title: "Rainbow Stackable Cedarwood Circles",
          subtitle: "Infant Friendly Sanding",
          action: {
            type: "ADD_TO_CART",
            payload: { id: "stacking_ring_wood", name: "Rainbow Stacking Circles" }
          }
        },
        {
          id: "wooden_train_pull",
          image: "https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?auto=format&fit=crop&q=80&w=300",
          title: "Interlocking Locomotive Train Pack",
          subtitle: "Smooth Roller Bearing Wheels",
          action: {
            type: "ADD_TO_CART",
            payload: { id: "wooden_train_pull", name: "Interlocking Locomotive Pack" }
          }
        },
        {
          id: "shape_sorter_cube",
          image: "https://images.unsplash.com/photo-1515488042361-404e9250afef?auto=format&fit=crop&q=80&w=300",
          title: "Classic Timber Form Sorting Sorter",
          subtitle: "Fosters Basic Geometry Skills",
          action: {
            type: "ADD_TO_CART",
            payload: { id: "shape_sorter_cube", name: "Classic Timber Sorter Cube" }
          }
        }
      ]
    }
  ]
};

export const campaignMap: Record<string, SduiPayload> = {
  "back_to_school": backToSchoolPayload,
  "summer_playhouse": summerPlayhousePayload,
  "mystery_gift": mysteryGiftPayload
};
