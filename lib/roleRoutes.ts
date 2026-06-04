import type { Href } from 'expo-router';

/** Landing route for a user's role (from the JWT). Defaults to the customer app. */
export function homeRouteForRole(role?: string | null): Href {
  switch ((role || '').toUpperCase()) {
    case 'ADMIN':
      return '/admin/dashboard';
    case 'KITCHEN':
      return '/kitchen/board';
    case 'DELIVERY':
      return '/delivery/map';
    default:
      return '/(tabs)/home';
  }
}

/** Human-readable role label for display (e.g. profile badge). */
export function roleLabel(role?: string | null): string {
  switch ((role || '').toUpperCase()) {
    case 'ADMIN':
      return 'Admin';
    case 'KITCHEN':
      return 'Kitchen Staff';
    case 'DELIVERY':
      return 'Delivery Rider';
    case 'CUSTOMER':
      return 'Customer';
    default:
      return 'Customer';
  }
}
