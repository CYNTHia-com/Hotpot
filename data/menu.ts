import { ImageSourcePropType } from 'react-native';

/**
 * HotPot customer mock data — categories, menu items and promo slides.
 * Prices are numeric RWF (format with lib/currency.ts). Images are the real
 * Figma-export photos under assets/hotpot/customer (mapped by visual content).
 */

export type CategoryId = 'pizza' | 'burger' | 'shawarma' | 'fries' | 'chicken' | 'main';

export interface Category {
  id: CategoryId;
  name: string;
  /** Iconify id resolved by components/Icon.tsx */
  icon: string;
}

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number; // RWF
  rating: number; // e.g. 4.8
  ratingCount: string; // e.g. "85+"
  prepTime: string; // e.g. "20 min"
  deliveryFee: string; // "Free" | "1,500"
  category: CategoryId;
  image: ImageSourcePropType;
  popular?: boolean;
}

// Category pills shown on Home. "Pizza" is the default-active tile in the spec.
export const CATEGORIES: Category[] = [
  { id: 'pizza', name: 'Pizza', icon: 'mdi:pizza' },
  { id: 'burger', name: 'Burger', icon: 'mdi:hamburger' },
  { id: 'shawarma', name: 'Shawarma', icon: 'mdi:food' },
  { id: 'fries', name: 'Fries & Side', icon: 'mdi:french-fries' },
  { id: 'chicken', name: 'Chicken', icon: 'mdi:food-drumstick' },
];

// Full-menu sub-tabs on Home (the spec lists: All / Pizza / Burger / Main Dishes).
export const MENU_TABS: { label: string; category: CategoryId | 'all' }[] = [
  { label: 'All', category: 'all' },
  { label: 'Pizza', category: 'pizza' },
  { label: 'Burger', category: 'burger' },
  { label: 'Main Dishes', category: 'main' },
];

const img = {
  pepperoniPlated: require('../assets/hotpot/customer/00d6db934d1f7d9b.png'),
  pepperoniPlain: require('../assets/hotpot/customer/cart-57b3658c.jpg'),
  margherita: require('../assets/hotpot/customer/pizza-53851599.jpg'),
  pizzaLoaded: require('../assets/hotpot/customer/pizza-0f19e06a.png'),
  promoPizza: require('../assets/hotpot/customer/80889e513065ed1c-promo-pizza.jpg'),
  crispyChickenBurger: require('../assets/hotpot/customer/burger-2b6bdbe0.png'),
  beefBurger: require('../assets/hotpot/customer/burger-ad3327ad.png'),
  cheeseburgerDeluxe: require('../assets/hotpot/customer/cart-d862af8b.jpg'),
  veggieBurger: require('../assets/hotpot/customer/burger-307ed600.png'),
  beefShawarma: require('../assets/hotpot/customer/shawarma-7547f4b7.png'),
  chickenShawarma: require('../assets/hotpot/customer/shawarma-ba72f3eb.png'),
  veggieShawarma: require('../assets/hotpot/customer/shawarma-2025582a.png'),
  chickenCheese: require('../assets/hotpot/customer/chicken-cheese-0b681e03.png'),
  plainChips: require('../assets/hotpot/customer/sides-fd9eb605.png'),
  friedChips: require('../assets/hotpot/customer/sides-71f81ab5.png'),
  chipsSalad: require('../assets/hotpot/customer/sides-cf39bd76.png'),
  beefCheesePotatoes: require('../assets/hotpot/customer/sides-413dbfd6.png'),
  friedRice: require('../assets/hotpot/customer/sides-44e5343f.png'),
};

export const MENU: MenuItem[] = [
  // ---- Pizza (all 11,000 RWF) ----
  {
    id: 'pizza-pepperoni',
    name: 'Pepperoni Pizza',
    description: 'Loaded with spicy pepperoni and melted mozzarella on a hand-tossed crust.',
    price: 11000, rating: 4.8, ratingCount: '210+', prepTime: '20 min', deliveryFee: 'Free',
    category: 'pizza', image: img.pepperoniPlated, popular: true,
  },
  {
    id: 'pizza-bolognese',
    name: 'Bolognese Pizza',
    description: 'Rich beef bolognese, mozzarella and a hint of basil.',
    price: 11000, rating: 4.7, ratingCount: '120+', prepTime: '22 min', deliveryFee: '1,500',
    category: 'pizza', image: img.margherita,
  },
  {
    id: 'pizza-bbq-chicken',
    name: 'BBQ Chicken Pizza',
    description: 'Smoky BBQ chicken, red onion and mozzarella.',
    price: 11000, rating: 4.8, ratingCount: '95+', prepTime: '22 min', deliveryFee: '1,500',
    category: 'pizza', image: img.pizzaLoaded,
  },
  {
    id: 'pizza-vegetable',
    name: 'Vegetable Pizza',
    description: 'Fresh peppers, mushrooms, olives and onions on a crispy crust.',
    price: 11000, rating: 4.6, ratingCount: '85+', prepTime: '20 min', deliveryFee: '1,500',
    category: 'pizza', image: img.margherita,
  },
  {
    id: 'pizza-four-seasons',
    name: 'Four Seasons Pizza',
    description: 'Four toppings, four corners — mushrooms, ham, artichokes and olives.',
    price: 11000, rating: 4.9, ratingCount: '150+', prepTime: '24 min', deliveryFee: '1,500',
    category: 'pizza', image: img.pizzaLoaded,
  },

  // ---- Burger ----
  {
    id: 'burger-crispy-chicken',
    name: 'Crispy Chicken Burger',
    description: 'Crispy fried chicken breast, fresh lettuce, tomato, and zesty mayo on a toasted bun.',
    price: 6000, rating: 4.7, ratingCount: '180+', prepTime: '18 min', deliveryFee: '1,500',
    category: 'burger', image: img.crispyChickenBurger, popular: true,
  },
  {
    id: 'burger-beef',
    name: 'Beef Burger',
    description: 'Juicy flame-grilled beef patty with melted cheddar, lettuce and onion.',
    price: 6000, rating: 4.8, ratingCount: '160+', prepTime: '18 min', deliveryFee: '1,500',
    category: 'burger', image: img.beefBurger,
  },
  {
    id: 'burger-cheeseburger-deluxe',
    name: 'Cheeseburger Deluxe',
    description: 'Double cheddar, beef patty, pickles and house sauce stacked tall.',
    price: 8500, rating: 4.9, ratingCount: '140+', prepTime: '20 min', deliveryFee: '1,500',
    category: 'burger', image: img.cheeseburgerDeluxe,
  },
  {
    id: 'burger-vegetable',
    name: 'Plain Vegetable Burger',
    description: 'Hearty bean-and-veg patty, avocado and sprouts with green goddess sauce.',
    price: 4500, rating: 4.5, ratingCount: '70+', prepTime: '16 min', deliveryFee: '1,500',
    category: 'burger', image: img.veggieBurger,
  },

  // ---- Shawarma ----
  {
    id: 'shawarma-beef',
    name: 'Beef Shawarma',
    description: 'Juicy gourmet beef shawarma with fresh vegetables and signature tahini sauce.',
    price: 6500, rating: 4.8, ratingCount: '200+', prepTime: '15 min', deliveryFee: '1,500',
    category: 'shawarma', image: img.beefShawarma,
  },
  {
    id: 'shawarma-chicken',
    name: 'Chicken Shawarma',
    description: 'Tender marinated chicken wrapped with crisp veg and garlic sauce.',
    price: 7000, rating: 4.9, ratingCount: '230+', prepTime: '15 min', deliveryFee: '1,500',
    category: 'shawarma', image: img.chickenShawarma, popular: true,
  },
  {
    id: 'shawarma-vegetable',
    name: 'Vegetable Shawarma',
    description: 'Falafel and grilled vegetables with pickles and tahini in a warm wrap.',
    price: 4500, rating: 4.5, ratingCount: '60+', prepTime: '14 min', deliveryFee: '1,500',
    category: 'shawarma', image: img.veggieShawarma,
  },

  // ---- Chicken ----
  {
    id: 'chicken-cheese-potatoes',
    name: 'Chicken Cheese Potatoes',
    description: 'Tender grilled chicken and crispy potatoes smothered in a rich, melted cheese sauce.',
    price: 7000, rating: 4.8, ratingCount: '110+', prepTime: '22 min', deliveryFee: '1,500',
    category: 'chicken', image: img.chickenCheese, popular: true,
  },

  // ---- Fries & Sides ----
  {
    id: 'fries-plain-chips',
    name: 'Plain Chips',
    description: 'Golden hand-cut chips, lightly salted.',
    price: 3000, rating: 4.6, ratingCount: '90+', prepTime: '12 min', deliveryFee: '1,500',
    category: 'fries', image: img.plainChips,
  },
  {
    id: 'fries-fried-chips',
    name: 'Fried Chips',
    description: 'Crispy crinkle-cut fries fried to a deep golden crunch.',
    price: 3500, rating: 4.6, ratingCount: '80+', prepTime: '12 min', deliveryFee: '1,500',
    category: 'fries', image: img.friedChips,
  },
  {
    id: 'fries-chips-salad',
    name: 'Chips Salad',
    description: 'Fresh greens and cherry tomatoes topped with warm chips.',
    price: 3500, rating: 4.4, ratingCount: '50+', prepTime: '12 min', deliveryFee: '1,500',
    category: 'fries', image: img.chipsSalad,
  },
  {
    id: 'fries-fried-rice',
    name: 'Fried Rice',
    description: 'Wok-tossed rice with mixed vegetables and a savory soy glaze.',
    price: 3000, rating: 4.5, ratingCount: '65+', prepTime: '15 min', deliveryFee: '1,500',
    category: 'fries', image: img.friedRice,
  },

  // ---- Main Dishes ----
  {
    id: 'main-beef-cheese-potatoes',
    name: 'Beef Cheese Potatoes',
    description: 'Slow-cooked beef with creamy cheese potatoes — comfort on a plate.',
    price: 7000, rating: 4.7, ratingCount: '85+', prepTime: '25 min', deliveryFee: '1,500',
    category: 'main', image: img.beefCheesePotatoes,
  },
  {
    id: 'main-beef-stew',
    name: 'Beef Stew',
    description: 'Tender beef simmered low and slow in a rich tomato and onion gravy.',
    price: 7500, rating: 4.7, ratingCount: '75+', prepTime: '28 min', deliveryFee: '1,500',
    category: 'main', image: img.beefCheesePotatoes,
  },
  {
    id: 'main-chicken-stew',
    name: 'Chicken Stew',
    description: 'Hearty chicken stew with carrots and potatoes in a savory broth.',
    price: 6500, rating: 4.6, ratingCount: '70+', prepTime: '26 min', deliveryFee: '1,500',
    category: 'main', image: img.chickenCheese,
  },
];

export interface PromoSlide {
  id: string;
  badge: string;
  title: string;
  cta: string;
  image: ImageSourcePropType;
}

export const PROMO_SLIDES: PromoSlide[] = [
  { id: 'promo-1', badge: 'Limited Offer', title: 'Buy 1 Get 1\nFree Pizza', cta: 'Order Now', image: img.promoPizza },
  { id: 'promo-2', badge: 'New', title: 'Shawarma\nWeekend Combo', cta: 'Order Now', image: img.chickenShawarma },
  { id: 'promo-3', badge: 'Hot Deal', title: 'Free Delivery\nOver 15,000', cta: 'Order Now', image: img.crispyChickenBurger },
];

export const POPULAR: MenuItem[] = MENU.filter((m) => m.popular);

export function itemsByCategory(cat: CategoryId | 'all'): MenuItem[] {
  if (cat === 'all') return MENU;
  return MENU.filter((m) => m.category === cat);
}

export function getItem(id: string): MenuItem | undefined {
  return MENU.find((m) => m.id === id);
}
