/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from "react";
import { SduiProduct } from "../types";
import { cartStore } from "./CartStore";
import { useSduiTheme } from "./ThemeContext";
import { Plus, Minus, Star, ShoppingBag } from "lucide-react";

interface ProductCardProps {
  product: SduiProduct;
}

export const ProductCard: React.FC<ProductCardProps> = React.memo(({ product }) => {
  const theme = useSduiTheme();
  
  // High performance: retrieve current quantity and subscribe to changes for JUST this product!
  const [qty, setQty] = useState<number>(() => cartStore.getQty(product.id));
  
  // Track this product card's personal render count to showcase selective collocation
  const cardRenderCount = useRef(0);
  cardRenderCount.current += 1;

  useEffect(() => {
    // Register local pub-sub listener on mount
    const unsubscribe = cartStore.subscribeProduct(product.id, (newQty) => {
      setQty(newQty);
    });
    return unsubscribe;
  }, [product.id]);

  const handleIncrement = (e: React.MouseEvent) => {
    e.stopPropagation();
    cartStore.increment(product.id);
    cartStore.recordRender(`card-${product.id}`);
  };

  const handleDecrement = (e: React.MouseEvent) => {
    e.stopPropagation();
    cartStore.decrement(product.id);
    cartStore.recordRender(`card-${product.id}`);
  };

  return (
    <div 
      className="group relative flex flex-col bg-white rounded-2xl border border-gray-100 p-3 sm:p-4 hover:border-gray-200 hover:shadow-md transition-all duration-300 relative justify-between h-full"
      id={`card-${product.id}`}
    >
      {/* Individual Visual Performance Telemetry Overlay */}
      <div 
        className="absolute bottom-2 right-2 z-10 flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[9px] font-mono border border-emerald-100/50 bg-emerald-500 text-white font-semibold shadow-xs pointer-events-none"
        title="Selective Collocation Counter. Mutating this product card does not re-render neighbor blocks."
      >
        <span className="w-1 h-1 rounded-full bg-yellow-300 animate-ping" />
        Card Render: {cardRenderCount.current}
      </div>

      <div>
        {/* Brand / Rating / Badge row */}
        <div className="flex items-center justify-between gap-1 mb-2">
          {product.badge ? (
            <span 
              className="text-[9px] sm:text-xs font-bold px-2 py-0.5 rounded-full"
              style={{ backgroundColor: theme.pillBg, color: theme.text }}
            >
              {product.badge}
            </span>
          ) : (
            <span className="w-2" />
          )}

          {product.rating && (
            <div className="flex items-center gap-0.5 bg-amber-50 px-1.5 py-0.5 rounded-md text-[9px] sm:text-xs text-amber-600 font-bold">
              <Star className="w-3 h-3 fill-current text-amber-500" />
              {product.rating}
            </div>
          )}
        </div>

        {/* Product Image Stage */}
        <div className="relative w-full aspect-square rounded-xl overflow-hidden bg-gray-50 flex items-center justify-center mb-3 group-hover:scale-101 transition-transform">
          <img
            src={product.image}
            alt={product.name}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover rounded-xl"
          />
        </div>

        {/* Product Metadata */}
        <h4 className="text-xs sm:text-sm font-bold text-gray-800 line-clamp-2 h-9 leading-tight">
          {product.name}
        </h4>
      </div>

      <div className="mt-3 flex flex-col gap-2">
        {/* Price layout */}
        <div className="flex items-baseline gap-1.5">
          <span className="text-sm sm:text-base font-extrabold text-gray-900 font-mono">
            ₹{product.price}
          </span>
          {product.originalPrice && (
            <span className="text-[10px] sm:text-xs text-gray-400 line-through font-mono">
              ₹{product.originalPrice}
            </span>
          )}
        </div>

        {/* Dynamic ADD_TO_CART Button or Quantity State Toggler */}
        {qty === 0 ? (
          <button
            onClick={handleIncrement}
            className="w-full py-2 rounded-xl text-xs sm:text-sm font-bold text-white transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-sm hover:brightness-105 active:scale-97 outline-none"
            style={{ backgroundColor: theme.primary }}
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            Add to Cart
          </button>
        ) : (
          <div 
            className="w-full flex items-center justify-between rounded-xl p-1 shadow-sm border"
            style={{ borderColor: theme.primary, backgroundColor: `${theme.background}35` }}
          >
            <button
              onClick={handleDecrement}
              className="w-8 h-8 rounded-lg flex items-center justify-center transition-all cursor-pointer hover:bg-white active:scale-90 text-gray-700 outline-none"
            >
              <Minus className="w-4 h-4" />
            </button>
            <span className="font-extrabold text-sm sm:text-base text-gray-800 font-mono">
              {qty}
            </span>
            <button
              onClick={handleIncrement}
              className="w-8 h-8 rounded-lg flex items-center justify-center transition-all cursor-pointer hover:bg-white active:scale-90 text-gray-700 outline-none"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
});

ProductCard.displayName = "ProductCard";
