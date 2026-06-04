import { Platform } from 'react-native';
import * as SecureStore from 'expo-secure-store';
import { AuthTokens } from './types';

/**
 * Persistent token storage. Uses expo-secure-store on native (encrypted) and
 * falls back to localStorage on web (SecureStore is unavailable there).
 */
const ACCESS_KEY = 'hp_access_token';
const REFRESH_KEY = 'hp_refresh_token';
const isWeb = Platform.OS === 'web';

async function setItem(key: string, value: string | null): Promise<void> {
  if (value == null) return removeItem(key);
  if (isWeb) {
    try { globalThis.localStorage?.setItem(key, value); } catch {}
    return;
  }
  await SecureStore.setItemAsync(key, value);
}

async function getItem(key: string): Promise<string | null> {
  if (isWeb) {
    try { return globalThis.localStorage?.getItem(key) ?? null; } catch { return null; }
  }
  return SecureStore.getItemAsync(key);
}

async function removeItem(key: string): Promise<void> {
  if (isWeb) {
    try { globalThis.localStorage?.removeItem(key); } catch {}
    return;
  }
  await SecureStore.deleteItemAsync(key);
}

export async function saveTokens(tokens: AuthTokens): Promise<void> {
  await Promise.all([setItem(ACCESS_KEY, tokens.access), setItem(REFRESH_KEY, tokens.refresh)]);
}

export async function loadTokens(): Promise<AuthTokens | null> {
  const [access, refresh] = await Promise.all([getItem(ACCESS_KEY), getItem(REFRESH_KEY)]);
  return access && refresh ? { access, refresh } : null;
}

export async function clearTokens(): Promise<void> {
  await Promise.all([removeItem(ACCESS_KEY), removeItem(REFRESH_KEY)]);
}
