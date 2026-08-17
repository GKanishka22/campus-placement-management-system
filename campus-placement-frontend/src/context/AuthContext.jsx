import { createContext, useCallback, useEffect, useMemo, useState } from 'react';
import { authService } from '../services/authService';
import { registerUnauthorizedHandler } from '../services/api';
import { STORAGE_KEYS } from '../utils/constants';

export const AuthContext = createContext(null);

const readStoredUser = () => {
  const raw = localStorage.getItem(STORAGE_KEYS.USER);
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(readStoredUser);
  const [token, setToken] = useState(() => localStorage.getItem(STORAGE_KEYS.TOKEN));
  const [isInitializing, setIsInitializing] = useState(true);

  useEffect(() => {
    // Nothing to fetch from the server yet (Phase 1 has no /me endpoint) —
    // a stored token + user is treated as a valid session until it 401s.
    setIsInitializing(false);
  }, []);

  const persistSession = useCallback((authResponse) => {
    const { token: newToken, ...userInfo } = authResponse;
    localStorage.setItem(STORAGE_KEYS.TOKEN, newToken);
    localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(userInfo));
    setToken(newToken);
    setUser(userInfo);
  }, []);

  const clearSession = useCallback(() => {
    localStorage.removeItem(STORAGE_KEYS.TOKEN);
    localStorage.removeItem(STORAGE_KEYS.USER);
    setToken(null);
    setUser(null);
  }, []);

  useEffect(() => {
    registerUnauthorizedHandler(() => clearSession());
  }, [clearSession]);

  const register = useCallback(
    async (payload) => {
      const response = await authService.register(payload);
      persistSession(response);
      return response;
    },
    [persistSession]
  );

  const login = useCallback(
    async (payload) => {
      const response = await authService.login(payload);
      persistSession(response);
      return response;
    },
    [persistSession]
  );

  const logout = useCallback(async () => {
    try {
      await authService.logout();
    } finally {
      clearSession();
    }
  }, [clearSession]);

  const value = useMemo(
    () => ({
      user,
      token,
      isAuthenticated: Boolean(token),
      isInitializing,
      register,
      login,
      logout,
    }),
    [user, token, isInitializing, register, login, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
