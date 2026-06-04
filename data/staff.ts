import { ImageSourcePropType } from 'react-native';

/** Mock data for the staff roles (Admin / Kitchen / Delivery). UI-only. */

export const ADMIN_AVATAR = require('../assets/hotpot/admin/avatar-bf461fcd.jpg');
export const RIDER_AVATAR = require('../assets/hotpot/delivery/avatar-af8fbb86.jpg');
export const DELIVERY_MAP = require('../assets/hotpot/delivery/map-bg-e34dcd27.png');
export const DELIVERY_ORDER_IMG = require('../assets/hotpot/delivery/order-1f23cdeb.png');

// ---- Admin dashboard ----
export interface Stat {
  key: string;
  label: string;
  value: string;
  delta?: string;
  tone: 'up' | 'pending' | 'done';
}
export const ADMIN_STATS: Stat[] = [
  { key: 'orders', label: 'TOTAL ORDERS', value: '25', delta: '+12%', tone: 'up' },
  { key: 'revenue', label: 'REVENUE', value: '320k RWF', delta: '+8%', tone: 'up' },
  { key: 'pending', label: 'PENDING', value: '5', tone: 'pending' },
  { key: 'completed', label: 'COMPLETED', value: '12', tone: 'done' },
];

export interface PopularMeal {
  id: string;
  name: string;
  sold: number;
  image: ImageSourcePropType;
}
export const POPULAR_MEALS: PopularMeal[] = [
  { id: 'm1', name: 'Four Seasons Pizza', sold: 42, image: require('../assets/hotpot/admin/meal-443610fa.jpg') },
  { id: 'm2', name: 'Chicken Burger', sold: 38, image: require('../assets/hotpot/admin/meal-2b6bdbe0.png') },
  { id: 'm3', name: 'Beef Shawarma', sold: 25, image: require('../assets/hotpot/admin/meal-7547f4b7.png') },
];

export interface StaffMember {
  id: string;
  name: string;
  role: string;
  online: boolean;
}
export const KITCHEN_TEAM: StaffMember[] = [
  { id: 'k1', name: 'Musa K.', role: 'Head Chef', online: true },
  { id: 'k2', name: 'Alice U.', role: 'Sous Chef', online: true },
];
export const DELIVERY_TEAM: StaffMember[] = [
  { id: 'd1', name: 'Jean P.', role: 'Rider', online: true },
  { id: 'd2', name: 'Eric N.', role: 'Rider', online: false },
];

export type PayStatus = 'PAID' | 'PENDING';
export interface RecentOrder {
  id: string;
  customer: string;
  items: string;
  amount: string;
  status: PayStatus;
}
export const RECENT_ORDERS: RecentOrder[] = [
  { id: 'o1', customer: 'Kevin', items: '2× Spicy Pizza', amount: '15,000 RWF', status: 'PAID' },
  { id: 'o2', customer: 'Sarah', items: '1× Beef Burger', amount: '8,500 RWF', status: 'PENDING' },
  { id: 'o3', customer: 'Mike', items: '4× Healthy Bowl', amount: '22,000 RWF', status: 'PAID' },
];

// ---- Kitchen tickets ----
export type TicketStatus = 'new' | 'preparing' | 'delayed' | 'ready';
export interface TicketItem {
  qty: number;
  name: string;
  mods?: string;
}
export interface Ticket {
  id: string;
  number: string;
  status: TicketStatus;
  items: TicketItem[];
  time?: string;
  note?: string;
}
export const TICKETS: Ticket[] = [
  {
    id: 't1',
    number: '4021',
    status: 'new',
    items: [
      { qty: 2, name: 'Beef Shawarma Wrap', mods: 'Extra Tahini, No Onions' },
      { qty: 1, name: 'Pepperoni Pizza', mods: 'Large, No Olives' },
    ],
  },
  {
    id: 't2',
    number: '4019',
    status: 'preparing',
    items: [
      { qty: 1, name: 'Chicken Burger' },
      { qty: 2, name: 'Fried Chips' },
    ],
    time: '18m ago',
    note: 'No onions in bowls.',
  },
  {
    id: 't3',
    number: '4015',
    status: 'delayed',
    items: [{ qty: 1, name: 'Family BBQ Bucket' }],
    time: '25m ago',
  },
  {
    id: 't4',
    number: '4012',
    status: 'ready',
    items: [
      { qty: 1, name: 'Four Seasons Pizza' },
      { qty: 1, name: 'Coke (500ml)' },
    ],
  },
];

export const TICKET_COUNTS = { active: 12, preparing: 5, ready: 24 };

// ---- Kitchen notifications ----
export type KNotifType = 'new' | 'delayed' | 'rider' | 'ready';
export interface KNotif {
  id: string;
  type: KNotifType;
  title: string;
  body: string;
  time: string;
}
export const KITCHEN_NOTIFS: KNotif[] = [
  { id: 'n1', type: 'new', title: 'New Order #4026', body: '2× Beef Shawarma Wrap, 1× Pepperoni Pizza', time: 'Just now' },
  { id: 'n2', type: 'delayed', title: 'Delayed Order #4015', body: 'Family BBQ Bucket is 5 minutes over estimated prep time. Requires immediate attention.', time: '2m ago' },
  { id: 'n3', type: 'rider', title: 'Rider Arrived', body: 'Rider for Order #4012 is at the pickup point.', time: '5m ago' },
  { id: 'n4', type: 'ready', title: 'Order Ready', body: 'Order #4019 marked as ready for pickup.', time: '15m ago' },
];

// ---- Delivery ----
export type DeliveryStatus = 'in_transit' | 'ready' | 'delivered';
export interface DeliveryOrder {
  id: string;
  number: string;
  item: string;
  status: DeliveryStatus;
  courier: string;
  rating: number;
  eta: string;
  address: string;
  customer: string;
  payment: string;
  image: ImageSourcePropType;
}
export const DELIVERY_ORDERS: DeliveryOrder[] = [
  {
    id: '8842',
    number: '8842',
    item: 'Spicy Ramen Bowl',
    status: 'in_transit',
    courier: 'Marcus Chen',
    rating: 4.9,
    eta: '12:45 PM',
    address: 'Kicukiro, Kigali',
    customer: 'Marcus Thompson',
    payment: 'Paid 15,000 RWF via Card',
    image: DELIVERY_ORDER_IMG,
  },
  {
    id: '8843',
    number: '8843',
    item: 'Beef Burger Combo',
    status: 'ready',
    courier: 'Jean P.',
    rating: 4.7,
    eta: '1:05 PM',
    address: 'Remera, Kigali',
    customer: 'Aline Uwase',
    payment: 'Pays 10,000 RWF on delivery (Cash)',
    image: DELIVERY_ORDER_IMG,
  },
];

export function getDeliveryOrder(id: string) {
  return DELIVERY_ORDERS.find((o) => o.id === id);
}
