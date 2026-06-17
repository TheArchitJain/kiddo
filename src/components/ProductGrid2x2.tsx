/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useRef, useEffect } from "react";
import { SduiLayoutBlock } from "../types";
import { ProductCard } from "./ProductCard";
import { useSduiTheme } from "./ThemeContext";
import { cartStore } from "./CartStore";
import { LayoutGrid } from "lucide-react";

interface ProductGrid2x2Props {
  block: SduiLayoutBlock;
}

export const ProductGrid2x2: React.FC<ProductGrid2x2Props> = React.memo(({ block }) => {
  const theme = useSduiTheme();
  
  // Track structural wrapper render ticks to verify state isolation limits
  const gridRenderCount = useRef(0);
  gridRenderCount.current += 1;

  useEffect(() => {
    cartStore.recordRender(block.id);
  });

  // Defensive resilient structure guards
  if (!block.products || block.products.length === 0) {
    return (
      <div 
        className="p-5 border border-dashed border-gray-200 rounded-2xl bg-gray-50 text-gray-400 font-mono text-xs flex flex-col items-center justify-center py-8 text-center"
      >
        <LayoutGrid className="w-8 h-8 text-gray-300 stroke-1 mb-2" />
        <span className="font-bold text-gray-500">Empty Catalog Section: PRODUCT_GRID_2X2</span>
        <p className="max-w-xs mt-1 text-[11px]">The server emitted an empty products list for this node block.</p>
      </div>
    );
  }

  return (
    <div 
      className="p-5 sm:p-6 rounded-3xl border border-gray-100 shadow-sm relative group"
      id={`block-${block.id}`}
      style={{ backgroundColor: "#ffffff" }}
    >
      {/* Structural Performance Auditor badge */}
      <div className="absolute top-4 right-4 z-10 flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-mono font-medium border border-blue-100/30 bg-gray-900/90 text-yellow-300 transition-all backdrop-blur-sm shadow-sm group-hover:scale-105">
        <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
        Module Render Ticks: <strong className="font-bold text-white">{gridRenderCount.current}</strong>
      </div>

      {block.title && (
        <div className="mb-4 sm:mb-5 max-w-sm sm:max-w-md">
          <h3 
            className="text-lg sm:text-xl font-black tracking-tight leading-none"
            style={{ color: theme.text }}
          >
            {block.title}
          </h3>
          {block.subtitle && (
            <p className="mt-1 text-xs sm:text-sm text-gray-500 font-sans">
              {block.subtitle}
            </p>
          )}
        </div>
      )}

      {/* Strict 2x2 Grid container matching design spec perfectly */}
      <div className="grid grid-cols-2 gap-3 sm:gap-4 md:gap-5">
        {block.products.slice(0, 4).map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
});

ProductGrid2x2.displayName = "ProductGrid2x2";
