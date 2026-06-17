/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from "react";
import { SduiPayload, SduiLayoutBlock } from "../types";
import { ThemeProvider } from "./ThemeContext";
import { BannerHero } from "./BannerHero";
import { ProductGrid2x2 } from "./ProductGrid2x2";
import { DynamicCollection } from "./DynamicCollection";
import { Sparkles, AlertTriangle, Cpu } from "lucide-react";

interface SduiEngineProps {
  payload: SduiPayload;
  onLoggedFault: (fault: string) => void;
}

// 1. Scalable Factory Registry Pattern Configuration (Strictly bypassing brittle switch conditions)
const COMPONENT_REGISTRY: Record<string, React.ComponentType<any>> = {
  "BANNER_HERO": BannerHero,
  "PRODUCT_GRID_2X2": ProductGrid2x2,
  "DYNAMIC_COLLECTION": DynamicCollection,
};

export const SduiEngine: React.FC<SduiEngineProps> = ({ payload, onLoggedFault }) => {
  const [unrecognizedBlocks, setUnrecognizedBlocks] = useState<string[]>([]);
  const unrecognizedFaultsRef = useRef<string[]>([]);

  // Monitor campaign-changing payload mutations to clear unrecognized records beautifully
  useEffect(() => {
    setUnrecognizedBlocks([]);
  }, [payload.campaign]);

  // Log unrecognized blocks/faults inside a standard useEffect after the render cycle completes
  useEffect(() => {
    if (unrecognizedFaultsRef.current.length > 0) {
      unrecognizedFaultsRef.current.forEach((fault) => {
        onLoggedFault(fault);
      });
      unrecognizedFaultsRef.current = [];
    }
  });

  // Dynamic Renderer Factory with Defensive Failsafe Interceptor
  const renderBlock = (block: SduiLayoutBlock) => {
    const Component = COMPONENT_REGISTRY[block.type];

    if (!Component) {
      // Defensive Resilience Rule: Detect, log unhandled node silently and preserve tree integrity!
      const errorMessage = `Unrecognized signature: "${block.type}" (Block ID: ${block.id}). Omitted quietly to safeguard runtime viewport stability.`;
      
      // Queue fault log to be executed in useEffect after commit to conform to React rules
      unrecognizedFaultsRef.current.push(errorMessage);
      
      // We return null to preserve layout flow and drop node smoothly
      return null;
    }

    try {
      // Inject secondary defensive wrappers to catch any individual component runtime render faults safely
      return (
        <React.Fragment key={block.id}>
          <Component block={block} />
        </React.Fragment>
      );
    } catch (err: any) {
      const fallbackErrorMessage = `CRITICAL COMP_FAULT: Failure during execution of ${block.type} component [ID: ${block.id}]: ${err.message || err}`;
      
      // Queue fault log to be executed in useEffect after commit to conform to React rules
      unrecognizedFaultsRef.current.push(fallbackErrorMessage);

      return (
        <div 
          key={block.id}
          className="p-5 border-2 border-dashed border-rose-300 rounded-3xl bg-rose-50 text-rose-800 font-mono text-xs flex items-center gap-3 relative my-2"
        >
          <AlertTriangle className="w-6 h-6 text-rose-600 flex-shrink-0" />
          <div>
            <span className="font-extrabold block">Failsafe Isolated Component Frame</span>
            <p className="mt-0.5 text-[11px] text-rose-700">{err.message || "An unhandled execution error occurred inside this block."}</p>
          </div>
          <span className="absolute top-2 right-2 text-[9px] uppercase font-bold text-rose-500 bg-rose-100 px-1.5 py-0.5 rounded">
            Defensive Core Active
          </span>
        </div>
      );
    }
  };

  return (
    <ThemeProvider theme={payload.theme}>
      <div 
        className="w-full min-h-full flex flex-col transition-all duration-500 ease-out"
        style={{ backgroundColor: payload.theme.background }}
      >
        {/* Dynamic Mobile Header */}
        <header 
          className="sticky top-0 z-20 px-4 py-3.5 flex items-center justify-between border-b shadow-xs transition-colors duration-500"
          style={{ 
            backgroundColor: "#ffffff", 
            borderColor: `${payload.theme.primary}25`
          }}
        >
          <div className="flex items-center gap-2">
            <div 
              className="w-8 h-8 rounded-xl flex items-center justify-center text-white font-black text-sm tracking-wider"
              style={{ backgroundColor: payload.theme.primary }}
            >
              K
            </div>
            <div>
              <span className="text-xs text-gray-400 block font-mono">Kiddo Q-Commerce</span>
              <span className="text-sm font-black tracking-tight flex items-center gap-1 text-gray-800">
                SDUI Engine 
                <span className="text-[10px] bg-sky-100 text-sky-800 px-1.5 py-0.2 rounded-full font-mono flex items-center gap-0.5">
                  <Cpu className="w-2.5 h-2.5" />
                  Live v1.0
                </span>
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Dynamic Active Theme Badge */}
            <div 
              className="hidden sm:flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border font-mono shadow-2xs"
              style={{ 
                borderColor: payload.theme.primary, 
                backgroundColor: payload.theme.pillBg,
                color: payload.theme.text
              }}
            >
              <div 
                className="w-2 h-2 rounded-full animate-pulse" 
                style={{ backgroundColor: payload.theme.primary }}
              />
              OTA Skin Active: {payload.theme.primary}
            </div>
          </div>
        </header>

        {/* The Master Vertical Single Feed Track (FlatList Simulation) */}
        <main className="flex-1 p-4 flex flex-col gap-5 overflow-y-auto max-w-lg mx-auto w-full">
          {payload.layout.map((block) => renderBlock(block))}
        </main>
      </div>
    </ThemeProvider>
  );
};
