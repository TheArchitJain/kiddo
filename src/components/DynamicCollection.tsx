/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useRef, useState, useEffect } from "react";
import { SduiLayoutBlock } from "../types";
import { useSduiTheme } from "./ThemeContext";
import { handleAction } from "./ActionDispatcher";
import { cartStore } from "./CartStore";
import { ShoppingBag, ChevronRight, Eye } from "lucide-react";

interface DynamicCollectionProps {
  block: SduiLayoutBlock;
}

export const DynamicCollection: React.FC<DynamicCollectionProps> = React.memo(({ block }) => {
  const theme = useSduiTheme();
  const listRef = useRef<HTMLDivElement>(null);
  
  // High performance visual render telemetry
  const renderCountRef = useRef(0);
  renderCountRef.current += 1;

  useEffect(() => {
    cartStore.recordRender(block.id);
  });

  // Mouse drag-to-scroll kinetic physics simulator for seamless scroll momentum 
  const [isDown, setIsDown] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);

  const handleMouseDown = (e: React.MouseEvent) => {
    if (!listRef.current) return;
    setIsDown(true);
    setStartX(e.pageX - listRef.current.offsetLeft);
    setScrollLeft(listRef.current.scrollLeft);
  };

  const handleMouseLeave = () => {
    setIsDown(false);
  };

  const handleMouseUp = () => {
    setIsDown(false);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDown || !listRef.current) return;
    e.preventDefault();
    const x = e.pageX - listRef.current.offsetLeft;
    const walk = (x - startX) * 1.5; // Scroll speed scaling factor
    listRef.current.scrollLeft = scrollLeft - walk;
  };

  // Safe checks for horizontal categories or products carousel data
  const hasItems = block.items && block.items.length > 0;
  const hasProducts = block.products && block.products.length > 0;

  if (!hasItems && !hasProducts) {
    return (
      <div className="p-5 border border-dashed border-gray-200 rounded-2xl bg-gray-50 flex items-center justify-center text-gray-400 font-mono text-xs">
        Empty horizontal collection block: {block.id}
      </div>
    );
  }

  return (
    <div 
      className="p-5 sm:p-6 rounded-3xl border border-gray-100 shadow-sm relative group bg-white"
      id={`block-${block.id}`}
    >
      {/* Structural Performance Auditor badge */}
      <div className="absolute top-4 right-4 z-10 flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-mono font-medium border border-blue-100/30 bg-gray-900/90 text-yellow-300 transition-all backdrop-blur-sm shadow-sm group-hover:scale-105">
        <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-pulse" />
        Module Render Ticks: <strong className="font-bold text-white">{renderCountRef.current}</strong>
      </div>

      {block.title && (
        <div className="mb-4 pr-16">
          <h3 
            className="text-lg sm:text-xl font-black tracking-tight"
            style={{ color: theme.text }}
          >
            {block.title}
          </h3>
          {block.subtitle && (
            <p className="mt-0.5 text-xs sm:text-sm text-gray-500 font-sans">
              {block.subtitle}
            </p>
          )}
        </div>
      )}

      {/* Touch-Friendly Horizontal Scrolling Slider with Drag-to-Scroll support */}
      <div
        ref={listRef}
        onMouseDown={handleMouseDown}
        onMouseLeave={handleMouseLeave}
        onMouseUp={handleMouseUp}
        onMouseMove={handleMouseMove}
        className={`flex gap-4 overflow-x-auto pb-3 pt-1 scrollbar-none select-none ${
          isDown ? "cursor-grabbing cursor-scale-98" : "cursor-grab"
        } scroll-smooth active:scroll-auto`}
        style={{
          WebkitOverflowScrolling: "touch",
        }}
        title="Draggable Carousel: Click and drag horizontally"
      >
        {/* Render horizontal content tiles */}
        {hasItems && block.items?.map((item) => (
          <div
            key={item.id}
            onClick={() => handleAction(item.action)}
            className="flex-shrink-0 w-44 bg-gray-50/50 hover:bg-white rounded-2xl border border-gray-100 hover:border-gray-200 p-3 hover:shadow-md transition-all duration-300 cursor-pointer flex flex-col justify-between"
          >
            <div>
              <div className="w-full aspect-[4/3] rounded-xl overflow-hidden bg-gray-100 mb-2.5 relative">
                <img
                  src={item.image}
                  alt={item.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover rounded-xl"
                  draggable={false}
                />
                <div className="absolute top-2 right-2 bg-black/60 backdrop-blur-md p-1.5 rounded-full text-white hover:scale-110 active:scale-90 transition-all">
                  <Eye className="w-3 h-3" />
                </div>
              </div>
              <h4 className="text-xs sm:text-sm font-bold text-gray-800 line-clamp-1">
                {item.title}
              </h4>
              {item.subtitle && (
                <p className="text-[10px] sm:text-xs text-gray-500 line-clamp-1 mt-0.5">
                  {item.subtitle}
                </p>
              )}
            </div>
            <div className="mt-3 flex items-center justify-between text-xs font-bold" style={{ color: theme.primary }}>
              <span>View Offers</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </div>
          </div>
        ))}

        {/* Resiliently supports nested horizontal product cards as well */}
        {hasProducts && block.products?.map((prod) => {
          // Inner high performance product card carousel wrapper
          return (
            <div key={prod.id} className="flex-shrink-0 w-48">
              <ProductCardSub item={prod} />
            </div>
          );
        })}
      </div>
    </div>
  );
});

// Extracted inner product card for DynamicCollection horizontally-nested performance
const ProductCardSub: React.FC<{ item: any }> = React.memo(({ item }) => {
  const theme = useSduiTheme();
  const [qty, setQty] = useState(() => cartStore.getQty(item.id));
  const cardRenderCount = useRef(0);
  cardRenderCount.current += 1;

  useEffect(() => {
    return cartStore.subscribeProduct(item.id, (q) => setQty(q));
  }, [item.id]);

  const handleIncrement = (e: React.MouseEvent) => {
    e.stopPropagation();
    cartStore.increment(item.id);
    cartStore.recordRender(`card-${item.id}`);
  };

  return (
    <div 
      onClick={() => handleAction(item.action)}
      className="bg-gray-50/50 hover:bg-white border border-gray-100 hover:border-gray-200 hover:shadow-md transition-all h-full p-3 rounded-2xl flex flex-col justify-between relative cursor-pointer"
    >
      <div className="absolute right-2 top-2 z-10 px-1.5 py-0.5 rounded-full text-[8px] font-mono bg-emerald-600 text-white font-semibold">
        Sub-Card Render: {cardRenderCount.current}
      </div>

      <div>
        <div className="w-full aspect-square rounded-xl bg-gray-100 mb-2 relative overflow-hidden">
          <img
            src={item.image}
            alt={item.name}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
            draggable={false}
          />
        </div>
        <h4 className="text-xs font-extrabold text-gray-800 line-clamp-1">{item.name}</h4>
      </div>

      <div className="mt-2.5 flex items-center justify-between gap-1.5">
        <span className="text-xs sm:text-sm font-black text-gray-900">₹{item.price}</span>
        {qty === 0 ? (
          <button
            onClick={handleIncrement}
            className="p-1.5 rounded-lg text-white font-bold text-[10px] hover:scale-105 active:scale-95 cursor-pointer outline-none flex items-center gap-1"
            style={{ backgroundColor: theme.primary }}
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            +
          </button>
        ) : (
          <div 
            className="px-2 py-0.5 rounded-lg text-xs font-bold font-mono border text-center flex items-center justify-center pointer-events-none"
            style={{ borderColor: theme.primary, backgroundColor: theme.pillBg, color: theme.text }}
          >
            Qty: {qty}
          </div>
        )}
      </div>
    </div>
  );
});

ProductCardSub.displayName = "ProductCardSub";
DynamicCollection.displayName = "DynamicCollection";
