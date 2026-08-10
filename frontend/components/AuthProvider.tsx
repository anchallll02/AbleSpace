'use client';

import { createContext, useContext, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { api, clearToken, setToken } from '@/lib/api';
import { useTheme } from './ThemeProvider';
import type { User } from '@/lib/types';

interface AuthContextValue {
  user: User | null;
  loading: boolean;
  loginAsGuest: () => Promise<void>;
  loginWithGoogle: (email: string, fullName?: string) => Promise<void>;
  logout: () => void;
  refreshUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const { setTheme, setColorMode } = useTheme();

  const applyUser = (u: User) => {
    setUser(u);
    setTheme(u.theme);
    setColorMode(u.colorMode);
  };

  const refreshUser = async () => {
    try {
      const me = await api.get<User>('/users/me');
      applyUser(me);
    } catch {
      clearToken();
      setUser(null);
    }
  };

  useEffect(() => {
    const token = typeof window !== 'undefined' ? localStorage.getItem('accessToken') : null;
    if (!token) {
      setLoading(false);
      return;
    }
    refreshUser().finally(() => setLoading(false));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const loginAsGuest = async () => {
    const { accessToken, user: u } = await api.post<{ accessToken: string; user: User }>(
      '/auth/guest',
    );
    setToken(accessToken);
    applyUser(u);
    router.push('/tasks');
  };

  const loginWithGoogle = async (email: string, fullName?: string) => {
    const { accessToken, user: u } = await api.post<{ accessToken: string; user: User }>(
      '/auth/google',
      { email, fullName },
    );
    setToken(accessToken);
    applyUser(u);
    router.push('/tasks');
  };

  const logout = () => {
    clearToken();
    setUser(null);
    router.push('/login');
  };

  return (
    <AuthContext.Provider
      value={{ user, loading, loginAsGuest, loginWithGoogle, logout, refreshUser }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
