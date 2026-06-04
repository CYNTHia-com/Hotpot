import { apiRequest } from './client';

/**
 * Admin-only writes. These require a logged-in ADMIN token (sent automatically
 * when an admin account is signed in). Field shapes follow the Swagger spec;
 * confirm against the live API when the backend is up.
 */

export interface CreateMenuItemPayload {
  name: string;
  price: number;
  description?: string;
  category?: number | string;
}

/** POST /food/menu-items/ — add a meal to the menu. */
export function createMenuItem(payload: CreateMenuItemPayload) {
  return apiRequest('/food/menu-items/', { method: 'POST', auth: true, body: payload });
}

export interface RegisterStaffPayload {
  full_name: string;
  phone_number: string;
  password: string;
  re_enter_password: string;
  role: 'KITCHEN' | 'DELIVERY';
}

/** POST /accounts/register-staff/ — create a kitchen or delivery account. */
export function registerStaff(payload: RegisterStaffPayload) {
  return apiRequest('/accounts/register-staff/', { method: 'POST', auth: true, body: payload });
}
