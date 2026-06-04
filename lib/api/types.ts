/** Shapes from the HotPot backend (accounts domain). */

export interface UserAccount {
  id: number;
  full_name: string;
  phone_number: string;
  email: string | null;
  profile_image: string | null;
  role?: string; // CUSTOMER | KITCHEN | DELIVERY | ADMIN (from JWT/register; not in profile GET)
  is_active?: boolean;
  is_staff?: boolean;
  is_first_login?: boolean;
  created_at?: string;
}

export interface AuthTokens {
  access: string;
  refresh: string;
}

export interface RegisterPayload {
  full_name: string;
  phone_number: string;
  password: string;
  re_enter_password: string;
}

export interface RegisterResponse {
  message: string;
  user: UserAccount;
}
