/** Minimal JWT payload decoder (no verification — just reads claims like `role`). */

const B64 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';

function base64Decode(input: string): string {
  // Prefer the runtime's atob when present (web + Hermes), else decode manually.
  const g = globalThis as unknown as { atob?: (s: string) => string };
  if (typeof g.atob === 'function') return g.atob(input);
  let str = input.replace(/=+$/, '');
  let output = '';
  for (let bc = 0, bs = 0, i = 0; i < str.length; i++) {
    const idx = B64.indexOf(str.charAt(i));
    if (idx === -1) continue;
    bs = bc % 4 ? bs * 64 + idx : idx;
    if (bc++ % 4) output += String.fromCharCode(255 & (bs >> ((-2 * bc) & 6)));
  }
  return output;
}

export function decodeJwt(token: string): Record<string, unknown> | null {
  try {
    const payload = token.split('.')[1];
    if (!payload) return null;
    const b64 = payload.replace(/-/g, '+').replace(/_/g, '/');
    const json = base64Decode(b64);
    return JSON.parse(json);
  } catch {
    return null;
  }
}

/** Extract the `role` claim (CUSTOMER | KITCHEN | DELIVERY | ADMIN). */
export function roleFromToken(token: string): string | null {
  const payload = decodeJwt(token);
  const role = payload?.role;
  return typeof role === 'string' ? role : null;
}
