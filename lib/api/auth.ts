import { apiRequest } from './client';
import { AuthTokens, RegisterPayload, RegisterResponse, UserAccount } from './types';

/** POST /accounts/register/ — create a CUSTOMER account. */
export function registerApi(payload: RegisterPayload) {
  return apiRequest<RegisterResponse>('/accounts/register/', { method: 'POST', body: payload });
}

/** POST /accounts/login/ — exchange phone + password for JWT tokens. */
export function loginApi(phone_number: string, password: string) {
  return apiRequest<AuthTokens>('/accounts/login/', {
    method: 'POST',
    body: { phone_number, password },
  });
}

/** GET /accounts/profile/ — the signed-in user (requires bearer token). */
export function getProfileApi() {
  return apiRequest<UserAccount>('/accounts/profile/', { auth: true });
}

/** PATCH /accounts/profile/ — update editable profile fields. */
export function updateProfileApi(patch: Partial<Pick<UserAccount, 'full_name' | 'email' | 'phone_number'>>) {
  return apiRequest<UserAccount>('/accounts/profile/', { method: 'PATCH', auth: true, body: patch });
}
