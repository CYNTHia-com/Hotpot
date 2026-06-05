import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { ImageSourcePropType } from 'react-native';
import { loginApi, registerApi, getProfileApi, updateProfileApi } from '../lib/api/auth';
import { setAuthToken } from '../lib/api/client';
import { saveTokens, loadTokens, clearTokens } from '../lib/api/tokenStore';
import { roleFromToken } from '../lib/api/jwt';
import { AuthTokens, RegisterPayload, UserAccount } from '../lib/api/types';

const DEFAULT_AVATAR = require('../assets/hotpot/customer/profile-avatar-9989eda5.jpg');

/** Resolve a user's avatar to an Image source (remote profile_image or the default). */
export function avatarSource(user: UserAccount | null): ImageSourcePropType {
  return user?.profile_image ? { uri: user.profile_image } : DEFAULT_AVATAR;
}

interface AuthValue {
  user: UserAccount | null;
  isLoggedIn: boolean;
  /** Phone awaiting OTP verification after registration (null when none). */
  pendingPhone: string | null;
  /** Real backend login. Returns the user's role (from JWT). Throws ApiError on failure. */
  login: (phone: string, password: string) => Promise<string | null>;
  /** Register a CUSTOMER, then route through the (currently mock) OTP step. Throws ApiError on failure. */
  register: (payload: RegisterPayload) => Promise<void>;
  /**
   * Verify the OTP and complete sign-in. MOCK for now (any 4-digit code passes,
   * then we log in with the pending credentials). Swap the mock check for the
   * backend OTP endpoint once it exists. Returns the role on success, null for a malformed code.
   */
  verifyOtp: (code: string) => Promise<string | null>;
  /** Re-send the OTP (no-op mock until the backend supports it). */
  resendOtp: () => void;
  /** Update editable profile fields (full_name/email persist; avatar is local). */
  updateProfile: (patch: Partial<UserAccount>) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<UserAccount | null>(null);
  const [, setTokens] = useState<AuthTokens | null>(null);
  // Credentials held between register and OTP verification.
  const [pending, setPending] = useState<{ phone_number: string; password: string } | null>(null);

  const applyTokens = useCallback((tokens: AuthTokens) => {
    setTokens(tokens);
    setAuthToken(tokens.access);
    saveTokens(tokens).catch(() => {});
  }, []);

  // Restore a persisted session on launch.
  useEffect(() => {
    let cancelled = false;
    (async () => {
      const tokens = await loadTokens();
      if (!tokens || cancelled) return;
      setTokens(tokens);
      setAuthToken(tokens.access);
      try {
        const role = roleFromToken(tokens.access);
        const profile = await getProfileApi();
        if (!cancelled) setUser({ ...profile, role: role ?? profile.role });
      } catch {
        // token expired/invalid (no refresh endpoint) — drop it
        await clearTokens();
        setAuthToken(null);
        setTokens(null);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const login = useCallback(
    async (phone: string, password: string) => {
      const tokens = await loginApi(phone, password);
      applyTokens(tokens);
      const role = roleFromToken(tokens.access);
      const profile = await getProfileApi();
      setUser({ ...profile, role: role ?? profile.role });
      return role;
    },
    [applyTokens],
  );

  const register = useCallback(async (payload: RegisterPayload) => {
    await registerApi(payload);
    // Backend has no OTP endpoint yet — stash creds and let the (mock) OTP
    // screen complete sign-in. Replace with a real "send OTP" call later.
    setPending({ phone_number: payload.phone_number, password: payload.password });
  }, []);

  const verifyOtp = useCallback(
    async (code: string) => {
      if (!/^\d{4}$/.test(code) || !pending) return null;
      // TODO(backend): POST the code to the OTP-verify endpoint before logging in.
      const role = await login(pending.phone_number, pending.password);
      setPending(null);
      return role ?? 'CUSTOMER';
    },
    [pending, login],
  );

  const resendOtp = useCallback(() => {
    // TODO(backend): call the resend-OTP endpoint when available.
  }, []);

  const updateProfile = useCallback(async (patch: Partial<UserAccount>) => {
    // Optimistic local update (covers locally-picked avatar uri).
    setUser((u) => (u ? { ...u, ...patch } : u));
    // Persist the text fields the backend accepts.
    const persistable: Partial<Pick<UserAccount, 'full_name' | 'email' | 'phone_number'>> = {};
    if (patch.full_name !== undefined) persistable.full_name = patch.full_name;
    if (patch.email !== undefined) persistable.email = patch.email;
    if (patch.phone_number !== undefined) persistable.phone_number = patch.phone_number;
    if (Object.keys(persistable).length) {
      try {
        const updated = await updateProfileApi(persistable);
        setUser((u) => (u ? { ...u, ...updated } : updated));
      } catch {
        // keep optimistic local state if the backend rejects
      }
    }
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    setTokens(null);
    setPending(null);
    setAuthToken(null);
    clearTokens().catch(() => {});
  }, []);

  const value = useMemo<AuthValue>(
    () => ({
      user,
      isLoggedIn: !!user,
      pendingPhone: pending?.phone_number ?? null,
      login,
      register,
      verifyOtp,
      resendOtp,
      updateProfile,
      logout,
    }),
    [user, pending, login, register, verifyOtp, resendOtp, updateProfile, logout],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within an AuthProvider');
  return ctx;
}

export { DEFAULT_AVATAR };
