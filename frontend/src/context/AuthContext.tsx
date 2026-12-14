import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode
} from 'react';
import { authService } from '../services/authService';
import { AUTH_INVALID_EVENT, clearStoredToken, getStoredToken, storeToken } from '../services/apiClient';
import type { AuthUser, LoginPayload, LoginResult, RegisterPayload } from '../types/auth';
import { realtimeService } from '../services/realtime';

type AuthContextValue = {
  user: AuthUser | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (payload: LoginPayload) => Promise<LoginResult>;
  verifyTwoFactor: (challengeToken: string, code: string) => Promise<void>;
  register: (payload: RegisterPayload) => Promise<void>;
  logout: () => void;
  refreshCurrentUser: () => Promise<void>;
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [token, setToken] = useState<string | null>(() => getStoredToken());
  const [isLoading, setIsLoading] = useState(true);

  const setSession = useCallback((nextUser: AuthUser, nextToken: string) => {
    storeToken(nextToken);
    setUser(nextUser);
    setToken(nextToken);
  }, []);

  const logout = useCallback(() => {
    authService.logout();
    setUser(null);
    setToken(null);
  }, []);

  const refreshCurrentUser = useCallback(async () => {
    const storedToken = getStoredToken();

    if (!storedToken) {
      setIsLoading(false);
      return;
    }

    try {
      const currentUser = await authService.getCurrentUser();
      setUser(currentUser);
      setToken(storedToken);
    } catch {
      clearStoredToken();
      setUser(null);
      setToken(null);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    void refreshCurrentUser();
  }, [refreshCurrentUser]);

  useEffect(() => {
    if (token && user) realtimeService.connect(token);
    else realtimeService.disconnect();
    return () => realtimeService.disconnect();
  }, [token, user]);

  useEffect(() => {
    const clearInvalidSession = () => {
      setUser(null);
      setToken(null);
      setIsLoading(false);
    };
    window.addEventListener(AUTH_INVALID_EVENT, clearInvalidSession);
    return () => window.removeEventListener(AUTH_INVALID_EVENT, clearInvalidSession);
  }, []);

  const login = useCallback(
    async (payload: LoginPayload) => {
      const result = await authService.login(payload);
      if ('token' in result) setSession(result.user, result.token);
      return result;
    },
    [setSession]
  );

  const verifyTwoFactor = useCallback(async (challengeToken: string, code: string) => {
    const result = await authService.verifyTwoFactor(challengeToken, code);
    setSession(result.user, result.token);
  }, [setSession]);

  const register = useCallback(
    async (payload: RegisterPayload) => {
      const result = await authService.register(payload);
      // A mentor awaiting Admin approval gets no session.
      if (!result.pendingApproval) setSession(result.user, result.token);
    },
    [setSession]
  );

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      token,
      isAuthenticated: Boolean(token && user),
      isLoading,
      login,
      verifyTwoFactor,
      register,
      logout,
      refreshCurrentUser
    }),
    [isLoading, login, logout, refreshCurrentUser, register, token, user, verifyTwoFactor]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error('useAuth must be used inside AuthProvider');
  }

  return context;
}
