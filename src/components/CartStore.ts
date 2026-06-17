/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

type Listener = (cart: Record<string, number>) => void;
type SingleProductListener = (qty: number) => void;

class ElasticCartStore {
  private cart: Record<string, number> = {};
  private globalListeners = new Set<Listener>();
  private productListeners = new Map<string, Set<SingleProductListener>>();
  private renderCounters = new Map<string, number>();

  getQty(productId: string): number {
    return this.cart[productId] || 0;
  }

  getTotalCount(): number {
    return Object.values(this.cart).reduce((sum, qty) => sum + qty, 0);
  }

  setQty(productId: string, quantity: number) {
    const prevQty = this.cart[productId] || 0;
    const qty = Math.max(0, quantity);
    if (prevQty === qty) return;

    if (qty === 0) {
      delete this.cart[productId];
    } else {
      this.cart[productId] = qty;
    }

    // Notify global listeners (like the main cart badge in the header)
    this.notifyGlobal();

    // Trigger specific listeners for this product ONLY to prevent massive re-renders!
    this.notifyProduct(productId, qty);
  }

  increment(productId: string) {
    const qty = this.getQty(productId);
    this.setQty(productId, qty + 1);
  }

  decrement(productId: string) {
    const qty = this.getQty(productId);
    this.setQty(productId, qty - 1);
  }

  clear() {
    this.cart = {};
    this.notifyGlobal();
    for (const [productId] of this.productListeners) {
      this.notifyProduct(productId, 0);
    }
  }

  // Record a visual render count for specific components to display on the screen
  recordRender(componentId: string) {
    const count = this.renderCounters.get(componentId) || 0;
    this.renderCounters.set(componentId, count + 1);
    this.notifyGlobal(); // Trigger global stats sync
  }

  resetRenderCounters() {
    this.renderCounters.clear();
    this.notifyGlobal();
  }

  getRenderCount(componentId: string): number {
    return this.renderCounters.get(componentId) || 0;
  }

  getAllRenderStats(): Record<string, number> {
    const stats: Record<string, number> = {};
    this.renderCounters.forEach((val, key) => {
      stats[key] = val;
    });
    return stats;
  }

  // Global subscription (e.g., cart count, render stats)
  subscribeGlobal(l: Listener) {
    this.globalListeners.add(l);
    return () => {
      this.globalListeners.delete(l);
    };
  }

  // Single-product high performance subscription
  subscribeProduct(productId: string, l: SingleProductListener) {
    if (!this.productListeners.has(productId)) {
      this.productListeners.set(productId, new Set());
    }
    this.productListeners.get(productId)!.add(l);
    return () => {
      const set = this.productListeners.get(productId);
      if (set) {
        set.delete(l);
        if (set.size === 0) {
          this.productListeners.delete(productId);
        }
      }
    };
  }

  private notifyGlobal() {
    const current = { ...this.cart };
    this.globalListeners.forEach((l) => l(current));
  }

  private notifyProduct(productId: string, qty: number) {
    const listeners = this.productListeners.get(productId);
    if (listeners) {
      listeners.forEach((l) => l(qty));
    }
  }
}

export const cartStore = new ElasticCartStore();
