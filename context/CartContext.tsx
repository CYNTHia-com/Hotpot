import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { MenuItem } from '../data/menu';

export interface CartLine {
  item: MenuItem;
  qty: number;
}

interface CartValue {
  lines: CartLine[];
  count: number; // total number of items (sum of qty)
  subtotal: number; // RWF
  tax: number; // RWF
  deliveryFee: number; // RWF
  discount: number; // RWF (from applied promo)
  total: number; // RWF
  appliedCoupon: string | null;
  add: (item: MenuItem, qty?: number) => void;
  remove: (itemId: string) => void;
  setQty: (itemId: string, qty: number) => void;
  qtyOf: (itemId: string) => number;
  applyCoupon: (code: string) => boolean;
  clear: () => void;
}

const DELIVERY_FEE = 1500;
const TAX_RATE = 0.18; // 18% VAT
const COUPONS: Record<string, number> = { HOTPOT10: 0.1, FREESHIP: 0 };

const CartContext = createContext<CartValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [appliedCoupon, setAppliedCoupon] = useState<string | null>(null);

  const add = useCallback((item: MenuItem, qty = 1) => {
    setLines((prev) => {
      const idx = prev.findIndex((l) => l.item.id === item.id);
      if (idx === -1) return [...prev, { item, qty }];
      const next = [...prev];
      next[idx] = { ...next[idx], qty: next[idx].qty + qty };
      return next;
    });
  }, []);

  const remove = useCallback((itemId: string) => {
    setLines((prev) => prev.filter((l) => l.item.id !== itemId));
  }, []);

  const setQty = useCallback((itemId: string, qty: number) => {
    setLines((prev) =>
      qty <= 0
        ? prev.filter((l) => l.item.id !== itemId)
        : prev.map((l) => (l.item.id === itemId ? { ...l, qty } : l)),
    );
  }, []);

  const applyCoupon = useCallback((code: string) => {
    const key = code.trim().toUpperCase();
    if (key in COUPONS) {
      setAppliedCoupon(key);
      return true;
    }
    return false;
  }, []);

  const clear = useCallback(() => {
    setLines([]);
    setAppliedCoupon(null);
  }, []);

  const value = useMemo<CartValue>(() => {
    const count = lines.reduce((s, l) => s + l.qty, 0);
    const subtotal = lines.reduce((s, l) => s + l.item.price * l.qty, 0);
    const couponPct = appliedCoupon ? COUPONS[appliedCoupon] ?? 0 : 0;
    const discount = Math.round(subtotal * couponPct);
    const tax = Math.round(subtotal * TAX_RATE);
    const deliveryFee = count > 0 && appliedCoupon !== 'FREESHIP' ? DELIVERY_FEE : 0;
    const total = Math.max(0, subtotal + tax - discount + deliveryFee);
    return {
      lines,
      count,
      subtotal,
      tax,
      deliveryFee,
      discount,
      total,
      appliedCoupon,
      add,
      remove,
      setQty,
      qtyOf: (id: string) => lines.find((l) => l.item.id === id)?.qty ?? 0,
      applyCoupon,
      clear,
    };
  }, [lines, appliedCoupon, add, remove, setQty, applyCoupon, clear]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within a CartProvider');
  return ctx;
}
