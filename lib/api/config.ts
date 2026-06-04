/**
 * Backend API configuration. Override the base URL with EXPO_PUBLIC_API_URL
 * (e.g. in a .env file) without touching code.
 */
export const API_BASE_URL = (
  process.env.EXPO_PUBLIC_API_URL || 'https://designer-sagging-frisbee.ngrok-free.dev/api'
).replace(/\/+$/, '');

/**
 * ngrok's free tier serves an HTML interstitial to "browser" clients unless this
 * header is present. Harmless against non-ngrok hosts, so we always send it.
 */
export const BASE_HEADERS: Record<string, string> = {
  'ngrok-skip-browser-warning': 'true',
};
