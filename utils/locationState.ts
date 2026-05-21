type LocationListener = (location: string) => void;

let currentLocation = 'Kicukiro, Kigali';
const listeners = new Set<LocationListener>();

export const locationState = {
  get() {
    return currentLocation;
  },
  set(newLocation: string) {
    currentLocation = newLocation;
    listeners.forEach(listener => listener(currentLocation));
  },
  subscribe(listener: LocationListener) {
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  }
};
