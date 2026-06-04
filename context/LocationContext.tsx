import React, { createContext, useContext, useMemo, useState } from 'react';

interface LocationValue {
  location: string;
  setLocation: (loc: string) => void;
}

const DEFAULT_LOCATION = 'Kicukiro, Kigali';
const LocationContext = createContext<LocationValue | null>(null);

export function LocationProvider({ children }: { children: React.ReactNode }) {
  const [location, setLocation] = useState(DEFAULT_LOCATION);
  const value = useMemo(() => ({ location, setLocation }), [location]);
  return <LocationContext.Provider value={value}>{children}</LocationContext.Provider>;
}

export function useLocation(): LocationValue {
  const ctx = useContext(LocationContext);
  if (!ctx) throw new Error('useLocation must be used within a LocationProvider');
  return ctx;
}
