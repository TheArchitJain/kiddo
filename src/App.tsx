/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { SduiPayload } from "./types";
import { campaignMap, backToSchoolPayload, summerPlayhousePayload, mysteryGiftPayload } from "./data/mockPayloads";
import { actionDispatcher, LoggedEvent } from "./components/ActionDispatcher";
import { cartStore } from "./components/CartStore";
import { SduiEngine } from "./components/SduiEngine";
import { OverlayContainer } from "./components/OverlayContainer";
import { ReRenderMonitor } from "./components/ReRenderMonitor";
import {
  Smartphone, Terminal,
  Trash2, AlertCircle, ShoppingCart, RefreshCcw,
  Check,
  FileCode, Radio, ShieldCheck
} from "lucide-react";

export default function App() {
  const [activeCampaignKey, setActiveCampaignKey] = useState<"back_to_school" | "summer_playhouse" | "mystery_gift">("back_to_school");

  // JSON structure text states for live customizable code playgrounds
  const [jsonText, setJsonText] = useState<string>("");
  const [parsedPayload, setParsedPayload] = useState<SduiPayload>(backToSchoolPayload);
  const [jsonError, setJsonError] = useState<string | null>(null);

  // Live Audited lists of central diagnostic fault warnings
  const [faultLogs, setFaultLogs] = useState<string[]>([]);
  const [actionLogs, setActionLogs] = useState<LoggedEvent[]>([]);
  const [cartCount, setCartCount] = useState(0);

  // Initialize the text field whenever the campaign updates
  useEffect(() => {
    const rawPayload = campaignMap[activeCampaignKey];
    setJsonText(JSON.stringify(rawPayload, null, 2));
    setParsedPayload(rawPayload);
    setJsonError(null);
  }, [activeCampaignKey]);

  // Synchronize dynamic action logs and cart badges
  useEffect(() => {
    const unsubActions = actionDispatcher.subscribe((newLogs) => {
      setActionLogs(newLogs);
    });
    const unsubCart = cartStore.subscribeGlobal(() => {
      setCartCount(cartStore.getTotalCount());
    });
    return () => {
      unsubActions();
      unsubCart();
    };
  }, []);

  // Handle JSON changes live with full error parsing & safety interceptors
  const handleJsonChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const text = e.target.value;
    setJsonText(text);

    try {
      const parsed = JSON.parse(text);
      if (parsed && typeof parsed === "object" && Array.isArray(parsed.layout)) {
        setParsedPayload(parsed);
        setJsonError(null);
      } else {
        setJsonError("Schema warning: Payload must contain a valid root level 'layout' list array.");
      }
    } catch (err: any) {
      setJsonError(`JSON Syntax Error: ${err.message || err}`);
    }
  };

  const handleLoggedFault = (faultMsg: string) => {
    setFaultLogs((prev) => {
      const p = prev as string[];
      if (p.includes(faultMsg)) return p; // Avoid redundant duplicate strings
      return [faultMsg, ...p].slice(0, 50);
    });
  };

  const handleResetCampaignToDefaults = () => {
    const defaultPayload = campaignMap[activeCampaignKey];
    setJsonText(JSON.stringify(defaultPayload, null, 2));
    setParsedPayload(defaultPayload);
    setJsonError(null);
  };

  const handleTriggerMockCustomFault = () => {
    // Inject invalid component dynamically to showcase resilience in real time
    const updated = {
      ...parsedPayload,
      layout: [
        {
          id: `fault_testing_${Date.now()}`,
          type: "NEW_COMPONENT_V2",
          title: "Unsupported NextGen Item Block",
          subtitle: "Simulating post-launch untested backend nodes. The engine must bypass this gracefully."
        },
        ...parsedPayload.layout
      ]
    };
    setJsonText(JSON.stringify(updated, null, 2));
    setParsedPayload(updated);
  };

  const clearFaultLogs = () => {
    setFaultLogs([]);
  };

  const clearActionLogs = () => {
    actionDispatcher.clearLogs();
  };

  const clearCart = () => {
    cartStore.clear();
  };

  return (
    <div className="w-full min-h-screen flex bg-[#F8FAFC] text-slate-800 font-sans overflow-hidden">

      {/* 1. Sidebar Navigation (Left) - Styled perfectly with 'Sleek Interface' #0F172A theme */}
      <aside className="w-72 bg-[#0F172A] flex flex-col h-screen shrink-0 border-r border-slate-800 select-none">

        {/* Brand Header */}
        <div className="p-6">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-9 h-9 bg-indigo-500 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/30">
              <span className="text-white font-black text-base tracking-wider">K</span>
            </div>
            <div>
              <span className="text-white font-black text-lg tracking-tight block">Kiddo Engine</span>
              <span className="text-[10px] text-slate-400 font-mono">Server-Driven Framework</span>
            </div>
          </div>

          {/* Section Divider */}
          <div className="mb-6 pt-1">
            <h4 className="text-[10px] uppercase tracking-widest text-slate-500 font-bold mb-3 px-1">
              Live Campaigns (OTA Mode)
            </h4>

            {/* Navigational Links representing each campaign */}
            <nav className="space-y-1.5">
              <button
                onClick={() => setActiveCampaignKey("back_to_school")}
                className={`w-full px-4 py-3 rounded-xl flex items-center justify-between transition-all cursor-pointer text-left outline-none ${activeCampaignKey === "back_to_school"
                  ? "bg-indigo-600/20 text-indigo-400 border border-indigo-500/30 font-bold"
                  : "text-slate-400 hover:text-white hover:bg-slate-800/40 border border-transparent"
                  }`}
              >
                <div className="flex items-center gap-3">
                  <span className="text-sm">🎒</span>
                  <div className="leading-none">
                    <span className="text-xs font-semibold block text-slate-200">School Mega-Sale</span>
                    <span className="text-[9px] text-slate-500 font-mono mt-0.5 block">Yellow/Blue Context</span>
                  </div>
                </div>
                {activeCampaignKey === "back_to_school" && (
                  <Check className="w-3.5 h-3.5 text-indigo-400" />
                )}
              </button>

              <button
                onClick={() => setActiveCampaignKey("summer_playhouse")}
                className={`w-full px-4 py-3 rounded-xl flex items-center justify-between transition-all cursor-pointer text-left outline-none ${activeCampaignKey === "summer_playhouse"
                  ? "bg-indigo-600/20 text-indigo-400 border border-indigo-500/30 font-bold"
                  : "text-slate-400 hover:text-white hover:bg-slate-800/40 border border-transparent"
                  }`}
              >
                <div className="flex items-center gap-3">
                  <span className="text-sm">🐬</span>
                  <div className="leading-none">
                    <span className="text-xs font-semibold block text-slate-200">Summer Playhouse</span>
                    <span className="text-[9px] text-slate-500 font-mono mt-0.5 block">Ocean Turquoise Palettes</span>
                  </div>
                </div>
                {activeCampaignKey === "summer_playhouse" && (
                  <Check className="w-3.5 h-3.5 text-indigo-400" />
                )}
              </button>

              <button
                onClick={() => setActiveCampaignKey("mystery_gift")}
                className={`w-full px-4 py-3 rounded-xl flex items-center justify-between transition-all cursor-pointer text-left outline-none ${activeCampaignKey === "mystery_gift"
                  ? "bg-indigo-600/20 text-indigo-400 border border-indigo-500/30 font-bold"
                  : "text-slate-400 hover:text-white hover:bg-slate-800/40 border border-transparent"
                  }`}
              >
                <div className="flex items-center gap-3">
                  <span className="text-sm">🎁</span>
                  <div className="leading-none">
                    <span className="text-xs font-semibold block text-slate-200">Mystery Gift Carnival</span>
                    <span className="text-[9px] text-slate-500 font-mono mt-0.5 block">Carnival Crimson theme</span>
                  </div>
                </div>
                {activeCampaignKey === "mystery_gift" && (
                  <Check className="w-3.5 h-3.5 text-indigo-400" />
                )}
              </button>
            </nav>
          </div>

          {/* Quick Stats list in Sidebar */}
          <div className="mt-4 pt-4 border-t border-slate-800/60 pb-2">
            <h4 className="text-[10px] uppercase tracking-widest text-slate-500 font-bold mb-3 px-1">
              Diagnostics Checklist
            </h4>
            <div className="space-y-2 text-xs text-slate-400">
              <div className="flex items-center justify-between px-1">
                <span className="flex items-center gap-1"><ShieldCheck className="w-3.5 h-3.5 text-emerald-400" /> SDUI Factory</span>
                <span className="text-[9px] text-emerald-400 bg-emerald-500/10 px-1.5 rounded-sm font-mono font-bold">Verified</span>
              </div>
              <div className="flex items-center justify-between px-1">
                <span className="flex items-center gap-1"><ShieldCheck className="w-3.5 h-3.5 text-emerald-400" /> Collocation</span>
                <span className="text-[9px] text-emerald-400 bg-emerald-500/10 px-1.5 rounded-sm font-mono font-bold">Optimized</span>
              </div>
              <div className="flex items-center justify-between px-1">
                <span className="flex items-center gap-1"><ShieldCheck className="w-3.5 h-3.5 text-emerald-400" /> Fallback shield</span>
                <span className="text-[9px] text-emerald-400 bg-emerald-500/10 px-1.5 rounded-sm font-mono font-bold">Secure</span>
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar Footer element from Sleek Interface */}
        <div className="mt-auto p-6 border-t border-slate-800/80">
          <div className="bg-emerald-500/10 border border-emerald-500/20 p-4 rounded-xl">
            <div className="flex items-center gap-2 mb-1">
              <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
              <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider">Production Stable</span>
            </div>
            <p className="text-xs text-slate-400">v1.2.0-ota</p>
          </div>
        </div>
      </aside>

      {/* 2. Main content block - Styled perfectly in soft gray-blue #F8FAFC */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden">

        {/* Top Header layout (Height 20, White background exactly matching theme) */}
        <header className="h-20 bg-white border-b border-rose-100/10 md:border-slate-200 px-8 flex items-center justify-between shrink-0">
          <div>
            <h1 className="text-xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2">
              Kiddo SDUI System Control Cockpit
              <span className="text-[10px] uppercase font-mono tracking-widest font-black bg-indigo-100 text-indigo-700 px-2.5 py-0.5 rounded-md">
                Compliance Check Passed
              </span>
            </h1>
            <p className="text-xs text-slate-500">
              High-frequency Server-Driven engine renderer simulating live over-the-air theme mutations and selective component caching.
            </p>
          </div>

          {/* Quick workspace actions aligned inside elegant headers */}
          <div className="flex items-center gap-4">

            {/* Global live cart indicator */}
            <div className="bg-[#F1F5F9] px-4 py-2 rounded-xl border border-slate-200 flex items-center gap-2 shadow-2xs text-xs">
              <ShoppingCart className="w-4 h-4 text-indigo-600 font-bold" />
              <div className="font-semibold text-slate-700">
                Active Items: <strong className="font-extrabold text-indigo-700 font-mono text-sm">{cartCount}</strong>
              </div>
              {cartCount > 0 && (
                <button
                  onClick={clearCart}
                  className="ml-2 text-[10px] bg-rose-500 hover:bg-rose-600 active:scale-95 text-white font-bold px-2 py-0.5 rounded transition-all cursor-pointer outline-none"
                >
                  Clear
                </button>
              )}
            </div>

            <button
              onClick={handleTriggerMockCustomFault}
              className="px-4 py-2 text-xs font-bold text-rose-600 hover:bg-rose-50 border border-rose-200 rounded-xl cursor-pointer outline-none active:scale-97 transition-all flex items-center gap-1.5"
            >
              <AlertCircle className="w-4 h-4" />
              Inject Unsupported Tag
            </button>
          </div>
        </header>

        {/* 3. Main Workspace Grid Partitioning (Grid 12-columns, scrolling view) */}
        <div className="p-8 grid grid-cols-12 gap-6 flex-1 overflow-y-auto bg-[#F8FAFC]">

          {/* Live JSON Payload Editor Panel (Col-span-4) */}
          <section className="col-span-4 flex flex-col gap-6">
            <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm flex flex-col h-full min-h-[500px]">
              <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-4">
                <div className="flex items-center gap-2">
                  <div className="bg-indigo-50 p-1.5 rounded-lg text-indigo-500">
                    <FileCode className="w-4.5 h-4.5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-extrabold text-slate-900 uppercase tracking-wider">
                      Live Payload Editor
                    </h3>
                    <p className="text-[10px] text-slate-400">Override and patch layout schemas instantly</p>
                  </div>
                </div>

                <button
                  onClick={handleResetCampaignToDefaults}
                  className="p-1 px-2.5 text-[10px] font-bold bg-slate-50 border border-slate-200 text-slate-600 rounded-lg hover:bg-slate-100 active:scale-95 transition-all outline-none flex items-center gap-1 cursor-pointer"
                  title="Reset payload code"
                >
                  <RefreshCcw className="w-3 h-3" />
                  Reset
                </button>
              </div>

              {/* Textarea Code block stage */}
              <div className="flex-1 flex flex-col relative min-h-[290px]">
                <textarea
                  value={jsonText}
                  onChange={handleJsonChange}
                  className="w-full flex-1 p-3.5 bg-slate-900 text-[11px] text-emerald-400 font-mono rounded-xl border border-slate-800 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500/35 overflow-y-auto resize-none leading-relaxed select-text"
                  spellCheck="false"
                />

                {/* Micro interceptor status overlay */}
                {jsonError ? (
                  <div className="absolute bottom-3 left-3 right-3 p-3 bg-rose-950/95 text-rose-300 rounded-xl border border-rose-800/80 text-[10px] font-mono flex items-start gap-2 shadow-lg backdrop-blur-md">
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-rose-500" />
                    <span>{jsonError}</span>
                  </div>
                ) : (
                  <div className="absolute bottom-3 right-3 bg-slate-800/90 text-emerald-400 border border-emerald-500/20 px-2.5 py-1 rounded-lg text-[9px] font-mono flex items-center gap-1 backdrop-blur-md shadow-xs font-semibold">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    Schema Sync Verified
                  </div>
                )}
              </div>

              {/* Static Instruction card inside compiler block */}
              <div className="mt-4 p-3.5 bg-indigo-50/50 border border-indigo-150/40 rounded-xl text-[11px] text-indigo-900 font-medium">
                <span className="font-extrabold block text-indigo-950 mb-0.5">💡 Tip regarding schemas:</span>
                Change product <code className="text-indigo-700 bg-indigo-100/50 px-1 py-0.2 rounded font-mono font-bold">price</code>, <code className="text-indigo-700 bg-indigo-100/50 px-1 py-0.2 rounded font-mono font-bold">title</code> or customize the <code className="text-indigo-700 bg-indigo-100/50 px-1 py-0.2 rounded font-mono font-bold">theme</code> parameter live. Watch simulated layout blocks re-compile seamlessly!
              </div>
            </div>
          </section>

          {/* High-Fidelity Mobile Emulator Simulator Panel (Col-span-4) */}
          <section className="col-span-4 flex flex-col items-center justify-center">

            {/* Elegant physical Phone container */}
            <div className="relative w-full max-w-[340px] aspect-[9/19] bg-slate-950 rounded-[48px] border-[12px] border-slate-900 shadow-xl overflow-hidden ring-4 ring-slate-900/10 flex flex-col bg-slate-950">

              {/* Dynamic island notch hardware bar */}
              <div className="absolute top-0 inset-x-0 h-8 flex justify-center items-center z-50 pointer-events-none">
                <div className="w-24 h-4 bg-black rounded-b-xl flex items-center justify-center gap-1">
                  <div className="w-2.5 h-2.5 rounded-full bg-slate-900 border border-slate-800" />
                  <div className="w-1.5 h-1.5 rounded-full bg-slate-900" />
                </div>
              </div>

              {/* Mobile device top header row */}
              <div className="px-5 pt-3.5 pb-2.5 flex justify-between items-center text-[10px] font-mono text-slate-400 bg-white border-b border-gray-100 z-40 select-none font-bold">
                <span>9:41 AM <span className="text-[8px] text-gray-400">UTC</span></span>
                <div className="flex items-center gap-2">
                  <div className="flex gap-0.5 items-end h-2 shrink-0">
                    <div className="w-0.5 h-1 bg-current" />
                    <div className="w-0.5 h-1.5 bg-current" />
                    <div className="w-0.5 h-2 bg-current" />
                  </div>
                  <span>5G</span>
                </div>
              </div>

              {/* Simulated active viewport contents */}
              <div className="flex-1 overflow-y-auto relative custom-emulator-scroll flex flex-col bg-slate-50">

                {/* Active overlapping Campaign particle container (Pointer-events: None) */}
                {parsedPayload && (
                  <OverlayContainer campaignType={activeCampaignKey} />
                )}

                {/* The Factory registry SDUI engine */}
                {parsedPayload ? (
                  <SduiEngine
                    payload={parsedPayload}
                    onLoggedFault={handleLoggedFault}
                  />
                ) : (
                  <div className="p-8 text-center text-xs text-slate-400 flex flex-col items-center justify-center h-full gap-2">
                    <AlertCircle className="w-7 h-7 text-slate-500 animate-spin" />
                    Parsing payload matrices...
                  </div>
                )}
              </div>

              {/* Bottom home grab bar marker */}
              <div className="absolute bottom-1 inset-x-0 h-4 flex justify-center items-center pointer-events-none z-40 select-none">
                <div className="w-24 h-1 bg-slate-900/40 rounded-full" />
              </div>
            </div>

            <span className="text-[10px] text-slate-400 font-mono mt-3 select-none flex items-center gap-1">
              <Smartphone className="w-3.5 h-3.5 text-slate-500" />
              Realistic Phone Frame • Grab and scroll lists smoothly
            </span>
          </section>

          {/* Diagnostics, Statistics and Re-Render Live Telemetry Monitor (Col-span-4) */}
          <section className="col-span-4 flex flex-col gap-6">

            {/* The heat-map render statistics tool (Re-Render boundaries tracker) */}
            <ReRenderMonitor layoutBlocks={parsedPayload?.layout || []} />

            {/* Simulated Signal Streams for actions logs */}
            <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm flex-1 flex flex-col min-h-[220px]">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-3">
                <h3 className="text-xs font-extrabold text-slate-900 uppercase tracking-wider flex items-center gap-1.5">
                  <Radio className="w-4 h-4 text-indigo-500" />
                  Interactive Signals Stream
                </h3>

                {actionLogs.length > 0 && (
                  <button
                    onClick={clearActionLogs}
                    className="p-1 px-2.5 text-[9px] font-bold bg-rose-50 border border-rose-100 text-rose-600 rounded-lg hover:bg-rose-100 active:scale-95 transition-all outline-none flex items-center gap-1 cursor-pointer"
                  >
                    <Trash2 className="w-3" />
                    Clear
                  </button>
                )}
              </div>

              {/* Signal Logs timeline list */}
              <div className="flex-1 overflow-y-auto max-h-[160px] pr-1 flex flex-col gap-2.5">
                {actionLogs.length === 0 ? (
                  <div className="text-center py-8 text-slate-400 font-mono text-xs border border-dashed border-slate-100 rounded-xl flex flex-col items-center justify-center h-full">
                    <Terminal className="w-6 h-6 stroke-1 text-slate-300 mb-1" />
                    <span className="font-bold">No signals routed yet.</span>
                    <p className="text-[10px] text-slate-400 mt-1 max-w-[200px] leading-tight text-center">
                      Tap product cards or action buttons in emulator to dispatch signals.
                    </p>
                  </div>
                ) : (
                  actionLogs.map((log: LoggedEvent) => {
                    const isGoldCoupon = log.type === "APPLY_MYSTERY_GIFT_COUPON";
                    const isAddToCart = log.type === "ADD_TO_CART";
                    return (
                      <div
                        key={log.id}
                        className={`p-3 rounded-xl border text-[11px] font-mono leading-relaxed transition-all ${isGoldCoupon
                          ? "bg-rose-50/50 border-rose-205 text-rose-900"
                          : isAddToCart
                            ? "bg-emerald-50/50 border-emerald-205 text-emerald-900"
                            : "bg-slate-50 border-slate-100 text-slate-800"
                          }`}
                      >
                        <span className={`px-1.5 py-0.2 rounded-sm text-white ${isGoldCoupon ? "bg-rose-600" : isAddToCart ? "bg-emerald-600" : "bg-indigo-600"
                          }`}>
                          {log.type}
                        </span>
                        <span className="text-slate-400 ml-2">{log.timestamp}</span>

                        <p className="font-extrabold text-[11px] text-slate-800 leading-tight mt-2">{log.description}</p>

                        <pre className="text-[9px] text-slate-500 bg-slate-100/70 p-1.5 rounded-lg border border-slate-100 flex mt-2 overflow-x-auto select-text font-mono">
                          {JSON.stringify(log.payload, null, 2)}
                        </pre>
                      </div>
                    );
                  })
                )}
              </div>
            </div>

            {/* Defensive anomaly trace registers */}
            <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm flex-1 flex flex-col min-h-[140px]">
              <div className="flex items-center justify-between border-b border-slate-100 pb-2.5 mb-2.5">
                <h4 className="text-xs font-extrabold text-slate-900 uppercase tracking-wider flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-indigo-500" />
                  Resilience Diagnostics
                </h4>
                {faultLogs.length > 0 && (
                  <button
                    onClick={clearFaultLogs}
                    className="p-1 px-2 text-[9px] font-mono bg-slate-50 border border-slate-200 text-slate-600 rounded hover:bg-slate-100 active:scale-95 transition-all outline-none cursor-pointer"
                  >
                    Clear Code Anomalies
                  </button>
                )}
              </div>

              {/* Anomaly list */}
              <div className="flex-1 overflow-y-auto max-h-[100px] pr-1 flex flex-col gap-2">
                {faultLogs.length === 0 ? (
                  <div className="text-center py-4 text-emerald-650 font-mono text-[10px] border border-dashed border-emerald-100 rounded-xl flex items-center justify-center h-full bg-emerald-50/20">
                    <span className="font-extrabold text-emerald-700">✓ Stable Viewport: 0 anomalies traced.</span>
                  </div>
                ) : (
                  faultLogs.map((log: string, index: number) => (
                    <div key={index} className="p-2 bg-amber-50/50 border border-amber-200 rounded-xl text-[10px] font-mono leading-tight text-amber-900">
                      <span className="font-bold text-amber-800 block mb-0.5">⚠️ Defensive Interceptor: Node Omitted</span>
                      {log}
                    </div>
                  ))
                )}
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
