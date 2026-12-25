"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  fetchCareerSession,
  loginCareer,
  logoutCareer,
  saveCareerProfile,
  signupCareer,
} from "@/lib/auth/api";
import type { UserAccount, UserProfile } from "@/lib/auth/types";

interface AuthContextValue {
  user: UserAccount | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<{ error?: string }>;
  signup: (
    email: string,
    password: string,
    firstName: string,
    lastName: string,
  ) => Promise<{ error?: string }>;
  logout: () => Promise<void>;
  updateProfile: (profile: UserProfile) => Promise<{ error?: string }>;
  refreshUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<UserAccount | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const refreshUser = useCallback(async () => {
    const session = await fetchCareerSession();
    setUser(session);
  }, []);

  useEffect(() => {
    refreshUser().finally(() => setIsLoading(false));
  }, [refreshUser]);

  const login = useCallback(async (email: string, password: string) => {
    const result = await loginCareer(email, password);
    if (result.error || !result.user) return { error: result.error || "Could not sign in." };
    setUser(result.user);
    return {};
  }, []);

  const signup = useCallback(
    async (email: string, password: string, firstName: string, lastName: string) => {
      const result = await signupCareer(email, password, firstName, lastName);
      if (result.error || !result.user) return { error: result.error || "Could not create the account." };
      setUser(result.user);
      return {};
    },
    [],
  );

  const logout = useCallback(async () => {
    await logoutCareer();
    setUser(null);
  }, []);

  const updateProfile = useCallback(async (profile: UserProfile) => {
    const result = await saveCareerProfile(profile);
    if (result.error || !result.user) return { error: result.error || "Could not save the profile." };
    setUser(result.user);
    return {};
  }, []);

  const value = useMemo(
    () => ({ user, isLoading, login, signup, logout, updateProfile, refreshUser }),
    [user, isLoading, login, signup, logout, updateProfile, refreshUser],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
