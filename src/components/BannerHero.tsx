/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useRef, useEffect } from "react";
import { SduiLayoutBlock } from "../types";
import { handleAction } from "./ActionDispatcher";
import { useSduiTheme } from "./ThemeContext";
import { cartStore } from "./CartStore";
import { ArrowRight, Sparkles } from "lucide-react";

interface BannerHeroProps {
  block: SduiLayoutBlock;
}

export const BannerHero: React.FC<BannerHeroProps> = React.memo(({ block }) => {
  const theme = useSduiTheme();
  
  // High-performance direct render tracker
  const renderCountRef = useRef(0);
  renderCountRef.current += 1;

  useEffect(() => {
    cartStore.recordRender(block.id);
  });

  // Defensive validation against empty/corrupted schemas
  if (!block.title && !block.subtitle && !block.image_url) {
    return (
      <div 
        className="p-5 border-2 border-dashed border-red-300 rounded-2xl bg-red-50 text-red-700 font-mono text-xs flex flex-col gap-2 relative transition-all"
        style={{ backgroundColor: `${theme.background}aa` }}
      >
        <span className="font-bold flex items-center gap-1.5 text-red-800 text-sm">
          ⚠️ Malformed Component Guard: BANNER_HERO
        </span>
        <p>No valid resources were received. Fault-shield isolated block successfully.</p>
        <div className="absolute top-2 right-2 px-2 py-0.5 rounded bg-red-200 text-red-800 font-bold text-[10px]">
          Failsafe Active
        </div>
      </div>
    );
  }

  const handleClick = () => {
    if (block.action) {
      handleAction(block.action);
    }
  };

  return (
    <div 
      className="group relative overflow-hidden rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300"
      id={`block-${block.id}`}
      style={{ background: `linear-gradient(135deg, ${theme.background}, #ffffff)` }}
    >
      {/* Absolute Performance Auditor Tag */}
      <div className="absolute top-3 right-3 z-10 flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-mono font-medium border border-blue-100/30 bg-gray-900/90 text-yellow-300 transition-all backdrop-blur-sm shadow-sm group-hover:scale-105">
        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
        Render Ticks: <strong className="font-bold text-white">{renderCountRef.current}</strong>
      </div>

      {block.badge_text && (
        <span 
          className="absolute top-4 left-4 z-10 text-[10px] sm:text-xs font-bold tracking-wide uppercase px-3 py-1 rounded-full text-white shadow-sm flex items-center gap-1"
          style={{ backgroundColor: theme.primary }}
        >
          <Sparkles className="w-3.5 h-3.5 animate-spin-slow" />
          {block.badge_text}
        </span>
      )}

      {/* Hero Body Content */}
      <div className="flex flex-col md:flex-row items-stretch">
        <div className="flex-1 p-6 sm:p-8 flex flex-col justify-center min-w-[280px]">
          <h2 
            className="text-2xl sm:text-3xl font-extrabold tracking-tight"
            style={{ color: theme.text }}
          >
            {block.title || "Kiddo Surprise Deals!"}
          </h2>
          <p className="mt-2.5 text-xs sm:text-sm text-gray-600 leading-relaxed font-sans max-w-sm">
            {block.subtitle || "Shop the highest quality curated gears today."}
          </p>
          
          <div className="mt-6 flex flex-wrap gap-3">
            <button
              onClick={handleClick}
              className="px-5 py-2.5 rounded-2xl text-xs font-bold text-white transition-all duration-300 hover:scale-102 hover:shadow-md active:scale-98 flex items-center gap-2 cursor-pointer outline-none"
              style={{ backgroundColor: theme.primary }}
            >
              Explore Now
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>
          </div>
        </div>

        {block.image_url && (
          <div className="flex-1 min-h-[160px] md:min-h-56 relative overflow-hidden bg-gray-50 flex items-center justify-center">
            <img
              src={block.image_url}
              alt="Kiddo Hero Graphic"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover transform scale-100 group-hover:scale-105 duration-700 transition-all"
            />
            {/* Ambient Shadow overlay */}
            <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-white/80 via-transparent to-transparent pointer-none" />
          </div>
        )}
      </div>
    </div>
  );
});

BannerHero.displayName = "BannerHero";
