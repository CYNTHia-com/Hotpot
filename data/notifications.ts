export type NotifType = 'order' | 'promo' | 'delivery' | 'system';

export interface AppNotification {
  id: string;
  type: NotifType;
  title: string;
  body: string;
  time: string; // relative label
  read: boolean;
}

export const NOTIFICATIONS: AppNotification[] = [
  {
    id: 'n1',
    type: 'delivery',
    title: 'Your order is on its way',
    body: 'Order #HP-100231 — your rider is 5 minutes away.',
    time: 'Just now',
    read: false,
  },
  {
    id: 'n2',
    type: 'order',
    title: 'Order confirmed',
    body: 'We received your order #HP-100231. The kitchen is on it!',
    time: '12m ago',
    read: false,
  },
  {
    id: 'n3',
    type: 'promo',
    title: 'Buy 1 Get 1 Free Pizza 🍕',
    body: 'Limited offer this weekend — tap to order now.',
    time: '2h ago',
    read: true,
  },
  {
    id: 'n4',
    type: 'system',
    title: 'Welcome to HotPot',
    body: 'Hot meals, delivered fast across Kigali.',
    time: 'Yesterday',
    read: true,
  },
];

export const NOTIF_ICON: Record<NotifType, string> = {
  order: 'mdi:receipt-text',
  promo: 'material-symbols:star-rounded',
  delivery: 'mdi:moped',
  system: 'material-symbols:notifications-rounded',
};
