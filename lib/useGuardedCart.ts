import { useRouter } from 'expo-router';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import type { MenuItem } from '../data/menu';

/**
 * Cart add that enforces the app's required-login rule: if the user isn't
 * signed in, route to login instead of adding. Returns true if added.
 */
export function useGuardedCart() {
  const { add } = useCart();
  const { isLoggedIn } = useAuth();
  const router = useRouter();

  const guardedAdd = (item: MenuItem, qty = 1): boolean => {
    if (!isLoggedIn) {
      router.push('/(auth)/login');
      return false;
    }
    add(item, qty);
    router.push('/(tabs)/cart');
    return true;
  };

  return { guardedAdd, isLoggedIn };
}
