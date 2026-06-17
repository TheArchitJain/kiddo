/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { SduiAction } from "../types";
import { cartStore } from "./CartStore";

export interface LoggedEvent {
  id: string;
  timestamp: string;
  type: string;
  payload: Record<string, any>;
  description: string;
}

type DispatcherListener = (logs: LoggedEvent[]) => void;

class UniversalActionDispatcher {
  private logs: LoggedEvent[] = [];
  private listeners = new Set<DispatcherListener>();

  handleAction(action: SduiAction) {
    const timestamp = new Date().toLocaleTimeString();
    const id = `${Date.now()}-${Math.random().toString(36).substring(2, 7)}`;
    let description = "";

    // Decoupled Business Validation/Routing
    switch (action.type) {
      case "ADD_TO_CART": {
        const prodId = action.payload.id || "unknown";
        const prodName = action.payload.name || "Product";
        cartStore.increment(prodId);
        description = `Added item to cart. Quantity: ${cartStore.getQty(prodId)}x. Product ID: ${prodId} ("${prodName}")`;
        break;
      }
      case "DEEP_LINK": {
        const url = action.payload.url || "/";
        description = `Navigated internally via declarative redirect path to: "${url}"`;
        break;
      }
      case "APPLY_MYSTERY_GIFT_COUPON": {
        const code = action.payload.code || "UNKNOWN";
        const reward = action.payload.reward || "Secret Present";
        description = `🎁 Macro Coupon triggered! Code ${code} applied successfully. Reward unlocked: ${reward}!`;
        break;
      }
      default: {
        description = `Dispatched unhandled declarative action: "${action.type}". Payload contents are logged below.`;
        break;
      }
    }

    const newLog: LoggedEvent = {
      id,
      timestamp,
      type: action.type,
      payload: action.payload,
      description
    };

    this.logs = [newLog, ...this.logs].slice(0, 100); // Keep last 100 entries
    this.notify();
  }

  getLogs(): LoggedEvent[] {
    return this.logs;
  }

  clearLogs() {
    this.logs = [];
    this.notify();
  }

  subscribe(l: DispatcherListener) {
    this.listeners.add(l);
    return () => {
      this.listeners.delete(l);
    };
  }

  private notify() {
    this.listeners.forEach((l) => l([...this.logs]));
  }
}

export const actionDispatcher = new UniversalActionDispatcher();
export const handleAction = (act: SduiAction) => actionDispatcher.handleAction(act);
