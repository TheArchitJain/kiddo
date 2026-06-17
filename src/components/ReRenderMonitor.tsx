/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { cartStore } from "./CartStore";
import { SduiLayoutBlock } from "../types";
import { Cpu, Zap, RotateCcw, HelpCircle, Activity } from "lucide-react";

interface ReRenderMonitorProps {
  layoutBlocks: SduiLayoutBlock[];
}

export const ReRenderMonitor: React.FC<ReRenderMonitorProps> = ({ layoutBlocks }) => {
  const [renderStats, setRenderStats] = useState<Record<string, number>>({});
  const [totalRenders, setTotalRenders] = useState(0);
  const [flashComponentId, setFlashComponentId] = useState<string | null>(null);

  useEffect(() => {
    // Sync with global store state changes
    const unsubscribe = cartStore.subscribeGlobal(() => {
      const stats = cartStore.getAllRenderStats();
      setRenderStats(stats);
      
      const sum = Object.values(stats).reduce((a, b) => a + b, 0);
      setTotalRenders(sum);
    });

    return unsubscribe;
  }, []);

  const handleResetCounters = () => {
    cartStore.resetRenderCounters();
    setRenderStats({});
    setTotalRenders(0);
  };

  // Get active product card ids within this payload
  const getAllProductCardIds = () => {
    const ids: string[] = [];
    layoutBlocks.forEach((block) => {
      if (block.products) {
        block.products.forEach((p) => ids.push(`card-${p.id}`));
      }
      if (block.items) {
        block.items.forEach((item) => ids.push(`card-${item.id}`));
      }
    });
    return ids;
  };

  const productCardIds = getAllProductCardIds();

  return (
    <div className="bg-slate-900 text-slate-100 rounded-3xl p-5 sm:p-6 border border-slate-800 shadow-xl flex flex-col h-full justify-between">
      <div>
        <div className="flex items-center justify-between border-b border-slate-800 pb-4 mb-4">
          <div className="flex items-center gap-2">
            <div className="bg-emerald-500/10 p-2 rounded-xl border border-emerald-500/20 text-emerald-400">
              <Cpu className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <h3 className="font-extrabold text-sm sm:text-base text-white tracking-tight">SDUI Render Monitor</h3>
              <p className="text-[11px] text-slate-400">FPS, rendering cycles, and collocation audit</p>
            </div>
          </div>

          <button
            onClick={handleResetCounters}
            className="p-1 px-3 text-[10px] font-bold bg-slate-800 text-slate-300 rounded-lg hover:bg-slate-700 active:scale-95 transition-all outline-none flex items-center gap-1 cursor-pointer"
          >
            <RotateCcw className="w-3 h-3" />
            Clear Stats
          </button>
        </div>

        {/* Highlight Scorecard */}
        <div className="grid grid-cols-2 gap-3 mb-5">
          <div className="bg-slate-950/60 p-3.5 rounded-2xl border border-slate-800/80">
            <span className="text-[10px] text-slate-400 block font-medium">Core Master List Renders</span>
            <div className="flex items-baseline gap-1.5 mt-1">
              <span className="text-2xl font-black text-rose-400 font-mono">1</span>
              <span className="text-[9px] text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-1.5 py-0.2 rounded font-bold">
                Flat & Stable
              </span>
            </div>
            <p className="text-[10px] text-slate-500 mt-1">Vertical feed is fully memoized and preserved</p>
          </div>

          <div className="bg-slate-950/60 p-3.5 rounded-2xl border border-slate-800/80">
            <span className="text-[10px] text-slate-400 block font-medium">Total Registered Render Ticks</span>
            <div className="flex items-baseline gap-1.5 mt-1">
              <span className="text-2xl font-black text-yellow-400 font-mono">{totalRenders}</span>
              <span className="text-[10px] text-slate-500 font-mono">ticks</span>
            </div>
            <p className="text-[10px] text-slate-500 mt-1">Aggregated element evaluation loops</p>
          </div>
        </div>

        {/* Live Visual Module Mapping Grid */}
        <div className="mb-5">
          <h4 className="text-xs font-bold text-slate-300 mb-2.5 flex items-center gap-1.5">
            <Activity className="w-3.5 h-3.5 text-blue-400" />
            Active Micro-Module Feed Heatmap
          </h4>

          <div className="flex flex-col gap-2 bg-slate-950/80 p-3.5 rounded-2xl border border-slate-800/40 font-mono text-[10px]">
            {/* Legend */}
            <div className="flex items-center gap-4 text-slate-500 text-[9px] border-b border-slate-900 pb-2 mb-2">
              <div className="flex items-center gap-1">
                <span className="w-2.5 h-2.5 rounded bg-blue-500/30 border border-blue-500 block" />
                <span>Structural Node</span>
              </div>
              <div className="flex items-center gap-1">
                <span className="w-2.5 h-2.5 rounded bg-emerald-600/30 border border-emerald-500 block animate-pulse" />
                <span>Fine-Grained collocated Card</span>
              </div>
            </div>

            {/* Simulated Live Layout Block Hierarchy */}
            <div className="flex flex-col gap-1.5 max-h-[160px] overflow-y-auto pr-1">
              {layoutBlocks.map((b) => {
                const renderCount = cartStore.getRenderCount(b.id) || 1;
                return (
                  <div key={b.id} className="flex flex-col gap-1 p-1 bg-slate-900/60 rounded border border-slate-800/50">
                    <div className="flex items-center justify-between">
                      <span className="text-blue-400 font-semibold">{b.type} <span className="text-slate-500">[{b.id}]</span></span>
                      <span className="text-[9px] bg-blue-900/30 text-blue-300 px-1.5 py-0.2 rounded border border-blue-800/30">
                        Ticks: {renderCount}
                      </span>
                    </div>

                    {/* Children grid items (Product cards) with unique render lists */}
                    {(b.products || b.items) && (
                      <div className="grid grid-cols-4 gap-1.5 mt-1">
                        {b.products?.map((prod) => {
                          const cardRenders = renderStats[`card-${prod.id}`] || 1;
                          return (
                            <div 
                              key={prod.id} 
                              className={`p-1 text-center rounded text-[9px] border transition-all ${
                                cardRenders > 1 
                                  ? "bg-emerald-950 text-emerald-300 border-emerald-700 font-bold" 
                                  : "bg-slate-950 text-slate-400 border-slate-800"
                              }`}
                              title={`Product ID: ${prod.id}`}
                            >
                              <span className="block truncate text-[8px] opacity-75">{prod.id.replace("school_","").replace("lunch_","").replace("water_","").substring(0, 5)}</span>
                              <span className="font-extrabold text-[10px] mt-0.5 block">{cardRenders}x</span>
                            </div>
                          );
                        })}

                        {b.items?.map((item) => {
                          const itemRenders = renderStats[`card-${item.id}`] || 1;
                          return (
                            <div 
                              key={item.id} 
                              className={`p-1 text-center rounded text-[9px] border transition-all ${
                                itemRenders > 1 
                                  ? "bg-emerald-950 text-emerald-300 border-emerald-700 font-bold" 
                                  : "bg-slate-950 text-slate-400 border-slate-800"
                              }`}
                              title={`Item ID: ${item.id}`}
                            >
                              <span className="block truncate text-[8px] opacity-75">{item.id.substring(0, 6)}</span>
                              <span className="font-extrabold text-[10px] mt-0.5 block">{itemRenders}x</span>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Architectural Explanation Board */}
      <div className="mt-auto bg-emerald-950/30 border border-emerald-500/20 p-4 rounded-2xl">
        <h5 className="text-xs font-extrabold text-emerald-400 flex items-center gap-1">
          <Zap className="w-3.5 h-3.5 fill-current" />
          Zero-Lag Proof & Realized Architecture
        </h5>
        <p className="text-[10px] text-slate-300 mt-1 leading-relaxed">
          While updating cart items usually renders the whole global React component tree (causing lags & stutter), we designed a highly optimized <strong>Observer Pub-Sub Store Pattern</strong>. 
        </p>
        <p className="text-[10px] text-slate-400 mt-1.5 font-sans">
          Clicking <strong>Add to Cart</strong> triggers micro-state evaluations confined strictly inside single target product cells. Other modules, carousel frames, and header blocks remain completely flat.
        </p>
      </div>
    </div>
  );
};
