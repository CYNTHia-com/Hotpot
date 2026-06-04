import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { ImageSourcePropType } from 'react-native';
import { CartLine } from './CartContext';
import { getItem } from '../data/menu';

export type OrderStatus = 'confirmed' | 'preparing' | 'picked_up' | 'delivered';
export const STATUS_FLOW: OrderStatus[] = ['confirmed', 'preparing', 'picked_up', 'delivered'];

export interface OrderItem {
  id: string;
  name: string;
  price: number;
  qty: number;
  image: ImageSourcePropType;
}

export interface Order {
  id: string;
  items: OrderItem[];
  subtotal: number;
  deliveryFee: number;
  discount: number;
  total: number;
  address: string;
  placedLabel: string; // e.g. "Today, 12:30 PM"
  statusIndex: number; // index into STATUS_FLOW
}

interface OrdersValue {
  orders: Order[];
  active: Order[];
  past: Order[];
  placeOrder: (lines: CartLine[], totals: { subtotal: number; deliveryFee: number; discount: number; total: number }, address: string) => string;
  getOrder: (id: string) => Order | undefined;
}

// One realistic delivered order so the Orders tab has history on first run.
function seedPastOrder(): Order {
  const pep = getItem('pizza-pepperoni')!;
  const fries = getItem('fries-fried-chips')!;
  return {
    id: 'HP-100231',
    items: [
      { id: pep.id, name: pep.name, price: pep.price, qty: 1, image: pep.image },
      { id: fries.id, name: fries.name, price: fries.price, qty: 2, image: fries.image },
    ],
    subtotal: pep.price + fries.price * 2,
    deliveryFee: 1500,
    discount: 0,
    total: pep.price + fries.price * 2 + 1500,
    address: 'Kicukiro, Kigali',
    placedLabel: 'Yesterday, 7:15 PM',
    statusIndex: STATUS_FLOW.indexOf('delivered'),
  };
}

const OrdersContext = createContext<OrdersValue | null>(null);

let seq = 100232;

export function OrdersProvider({ children }: { children: React.ReactNode }) {
  const [orders, setOrders] = useState<Order[]>([seedPastOrder()]);
  const timers = useRef<Record<string, ReturnType<typeof setInterval>>>({});

  const placeOrder = useCallback<OrdersValue['placeOrder']>((lines, totals, address) => {
    const id = `HP-${seq++}`;
    const order: Order = {
      id,
      items: lines.map((l) => ({ id: l.item.id, name: l.item.name, price: l.item.price, qty: l.qty, image: l.item.image })),
      subtotal: totals.subtotal,
      deliveryFee: totals.deliveryFee,
      discount: totals.discount,
      total: totals.total,
      address,
      placedLabel: 'Today',
      statusIndex: 0,
    };
    setOrders((prev) => [order, ...prev]);

    // Advance the status every 7s until delivered.
    timers.current[id] = setInterval(() => {
      setOrders((prev) =>
        prev.map((o) => {
          if (o.id !== id) return o;
          if (o.statusIndex >= STATUS_FLOW.length - 1) {
            clearInterval(timers.current[id]);
            delete timers.current[id];
            return o;
          }
          return { ...o, statusIndex: o.statusIndex + 1 };
        }),
      );
    }, 7000);

    return id;
  }, []);

  useEffect(() => {
    const t = timers.current;
    return () => {
      Object.values(t).forEach(clearInterval);
    };
  }, []);

  const value = useMemo<OrdersValue>(() => {
    const isDelivered = (o: Order) => o.statusIndex >= STATUS_FLOW.length - 1;
    return {
      orders,
      active: orders.filter((o) => !isDelivered(o)),
      past: orders.filter(isDelivered),
      placeOrder,
      getOrder: (id: string) => orders.find((o) => o.id === id),
    };
  }, [orders, placeOrder]);

  return <OrdersContext.Provider value={value}>{children}</OrdersContext.Provider>;
}

export function useOrders(): OrdersValue {
  const ctx = useContext(OrdersContext);
  if (!ctx) throw new Error('useOrders must be used within an OrdersProvider');
  return ctx;
}
