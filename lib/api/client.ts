import { API_BASE_URL, BASE_HEADERS } from './config';

/** Error thrown for any non-2xx API response, with the parsed body + a readable message. */
export class ApiError extends Error {
  status: number;
  data: unknown;
  constructor(status: number, data: unknown, message: string) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.data = data;
  }
}

// In-memory bearer token (set by AuthContext on login/logout).
let authToken: string | null = null;
export function setAuthToken(token: string | null) {
  authToken = token;
}

interface RequestOptions {
  method?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
  body?: unknown;
  auth?: boolean; // attach the bearer token
  headers?: Record<string, string>;
}

function safeJson(text: string): unknown {
  try {
    return JSON.parse(text);
  } catch {
    return text || null;
  }
}

/** Turn a DRF error body into a single human-readable string. */
function messageFromBody(data: unknown, status: number): string {
  if (data && typeof data === 'object') {
    const obj = data as Record<string, unknown>;
    if (typeof obj.detail === 'string') return obj.detail;
    if (typeof obj.message === 'string') return obj.message;
    // Field errors: { phone_number: ["..."], password: ["..."] }
    const parts: string[] = [];
    for (const [key, val] of Object.entries(obj)) {
      const text = Array.isArray(val) ? val.join(' ') : String(val);
      parts.push(key === 'non_field_errors' ? text : `${text}`);
    }
    if (parts.length) return parts.join('\n');
  }
  if (typeof data === 'string' && data) return data;
  return `Request failed (${status}).`;
}

export async function apiRequest<T>(path: string, opts: RequestOptions = {}): Promise<T> {
  const { method = 'GET', body, auth = false, headers } = opts;
  let res: Response;
  try {
    res = await fetch(`${API_BASE_URL}${path}`, {
      method,
      headers: {
        Accept: 'application/json',
        ...(body ? { 'Content-Type': 'application/json' } : {}),
        ...BASE_HEADERS,
        ...(auth && authToken ? { Authorization: `Bearer ${authToken}` } : {}),
        ...headers,
      },
      body: body != null ? JSON.stringify(body) : undefined,
    });
  } catch {
    throw new ApiError(0, null, 'Network error. Check your connection and try again.');
  }

  const text = await res.text();
  const data = text ? safeJson(text) : null;
  if (!res.ok) throw new ApiError(res.status, data, messageFromBody(data, res.status));
  return data as T;
}
