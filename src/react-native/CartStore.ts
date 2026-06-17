/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

type Listener = () => void;

class ReactNativeCartStore {
  // Map of productId -> quantity
  private cart: Map<string, number> = new Map();
  private listeners: Set<Listener> = new Set();
  
  // Real-time render monitor for native metrics
  private renderCounts: Map<string, number> = new Map();
  private renderListeners: Set<Listener> = new Set();

  public getQuantity(productId: string): number {
    return this.cart.get(productId) || 0;
  }

  public addToCart(productId: string) {
    const current = this.cart.get(productId) || 0;
    this.cart.set(productId, current + 1);
    this.notify();
  }

  public removeFromCart(productId: string) {
    const current = this.cart.get(productId) || 0;
    if (current <= 1) {
      this.cart.delete(productId);
    } else {
      this.cart.set(productId, current - 1);
    }
    this.notify();
  }

  public subscribe(listener: Listener): () => void {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  public recordRender(componentId: string) {
    const current = this.renderCounts.get(componentId) || 0;
    this.renderCounts.set(componentId, current + 1);
    this.notifyRender();
  }

  public getRenderCount(componentId: string): number {
    return this.renderCounts.get(componentId) || 0;
  }

  public subscribeRenders(listener: Listener): () => void {
    this.renderListeners.add(listener);
    return () => {
      this.renderListeners.delete(listener);
    };
  }

  private notify() {
    this.listeners.forEach((listener) => {
      try {
        listener();
      } catch (err) {
        console.error("CartStore listener error: ", err);
      }
    });
  }

  private notifyRender() {
    this.renderListeners.forEach((listener) => {
      try {
        listener();
      } catch (err) {
        console.error("CartStore render listener error: ", err);
      }
    });
  }
}

export const rnCartStore = new ReactNativeCartStore();
