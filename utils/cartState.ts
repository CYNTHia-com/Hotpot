export interface CartItem {
  id: string;
  name: string;
  price: number; // numeric price for calculation (e.g. 11000)
  priceStr: string; // string price for display (e.g. "11,000 RWF")
  quantity: number;
  image: string;
}

type CartListener = (state: { items: CartItem[]; subtotal: number; deliveryFee: number; taxes: number; total: number }) => void;

let cartItems: CartItem[] = [];
const DELIVERY_FEE = 1500; // 1,500 RWF delivery fee
const TAX_RATE = 0.18; // 18% VAT

const listeners = new Set<CartListener>();

function parsePrice(price: string | number): number {
  if (typeof price === 'number') return price;
  // Clean string and extract numbers (e.g. "11,000rwf" -> 11000)
  const cleaned = price.replace(/[^\d]/g, '');
  const parsed = parseInt(cleaned, 10);
  return isNaN(parsed) ? 0 : parsed;
}

function calculateState() {
  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const taxes = Math.round(subtotal * TAX_RATE);
  const total = subtotal > 0 ? subtotal + DELIVERY_FEE + taxes : 0;

  return {
    items: [...cartItems],
    subtotal,
    deliveryFee: subtotal > 0 ? DELIVERY_FEE : 0,
    taxes,
    total
  };
}

function notify() {
  const state = calculateState();
  listeners.forEach(listener => listener(state));
}

export const cartState = {
  get() {
    return calculateState();
  },
  
  addToCart(item: { id: string; name: string; price: string | number; image: string }) {
    const numericPrice = parsePrice(item.price);
    const existingIndex = cartItems.findIndex(i => i.id === item.id || i.name === item.name);
    
    if (existingIndex > -1) {
      cartItems[existingIndex].quantity += 1;
    } else {
      cartItems.push({
        id: item.id || Math.random().toString(),
        name: item.name,
        price: numericPrice,
        priceStr: typeof item.price === 'string' ? item.price : `${item.price.toLocaleString()} RWF`,
        quantity: 1,
        image: item.image
      });
    }
    notify();
  },
  
  removeFromCart(itemId: string) {
    cartItems = cartItems.filter(item => item.id !== itemId);
    notify();
  },
  
  updateQuantity(itemId: string, quantity: number) {
    const itemIndex = cartItems.findIndex(item => item.id === itemId);
    if (itemIndex > -1) {
      if (quantity <= 0) {
        cartItems.splice(itemIndex, 1);
      } else {
        cartItems[itemIndex].quantity = quantity;
      }
      notify();
    }
  },
  
  clearCart() {
    cartItems = [];
    notify();
  },
  
  subscribe(listener: CartListener) {
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  }
};
