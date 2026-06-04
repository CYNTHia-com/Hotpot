import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { MenuItem, MENU } from '../data/menu';

interface FavoritesValue {
  ids: string[];
  isFavorite: (id: string) => boolean;
  toggle: (id: string) => void;
  items: MenuItem[];
}

const FavoritesContext = createContext<FavoritesValue | null>(null);

export function FavoritesProvider({ children }: { children: React.ReactNode }) {
  // Seed a couple so the Favorites screen isn't empty on first open.
  const [ids, setIds] = useState<string[]>(['pizza-pepperoni', 'shawarma-chicken']);

  const toggle = useCallback((id: string) => {
    setIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  }, []);

  const value = useMemo<FavoritesValue>(
    () => ({
      ids,
      isFavorite: (id: string) => ids.includes(id),
      toggle,
      items: MENU.filter((m) => ids.includes(m.id)),
    }),
    [ids, toggle],
  );

  return <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>;
}

export function useFavorites(): FavoritesValue {
  const ctx = useContext(FavoritesContext);
  if (!ctx) throw new Error('useFavorites must be used within a FavoritesProvider');
  return ctx;
}
