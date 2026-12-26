"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { useRouter } from "next/navigation";
import { useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import {
  getMe,
  setAccessToken,
  setOnApiError,
  setOnAuthError,
  setOnTokenRefresh,
  setRefreshToken,
} from "@repo/api-client";
import type { User } from "@repo/schema";
import {
  clearAuthStorage,
  readAuthStorage,
  writeAuthTokens,
  writeSocietyCreated,
} from "@/lib/auth-storage";

type AuthContextValue = {
  user: User | null;
  isAuthenticated: boolean;
  isSocietyCreated: boolean;
  isLoading: boolean;
  signIn: (
    accessToken: string,
    refreshToken: string,
    societyCreatedStatus: boolean,
  ) => Promise<User | null>;
  markSocietyCreated: () => void;
  signOut: () => void;
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isSocietyCreated, setIsSocietyCreated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const isBootstrapping = useRef(true);
  const queryClient = useQueryClient();
  const router = useRouter();

  const signOut = useCallback(() => {
    clearAuthStorage();
    queryClient.clear();
    setAccessToken(null);
    setRefreshToken(null);
    setIsAuthenticated(false);
    setIsSocietyCreated(false);
    setUser(null);
    if (
      typeof window !== "undefined" &&
      window.location.pathname !== "/" &&
      !window.location.pathname.startsWith("/login") &&
      !window.location.pathname.startsWith("/register") &&
      !window.location.pathname.startsWith("/verify") &&
      !window.location.pathname.startsWith("/forgot-password") &&
      !window.location.pathname.startsWith("/reset-password")
    ) {
      router.replace("/login");
    }
  }, [queryClient, router]);

  const signIn = useCallback(
    async (
      accessToken: string,
      refreshToken: string,
      societyCreatedStatus: boolean,
    ) => {
      queryClient.clear();
      writeAuthTokens(accessToken, refreshToken);
      writeSocietyCreated(societyCreatedStatus);
      setAccessToken(accessToken);
      setRefreshToken(refreshToken);
      setIsAuthenticated(true);
      setIsSocietyCreated(societyCreatedStatus);

      try {
        const profile = await getMe();
        setUser(profile);
        return profile;
      } catch {
        signOut();
        return null;
      }
    },
    [queryClient, signOut],
  );

  const markSocietyCreated = useCallback(() => {
    writeSocietyCreated(true);
    setIsSocietyCreated(true);
  }, []);

  useEffect(() => {
    setOnTokenRefresh(({ accessToken, refreshToken }) => {
      writeAuthTokens(accessToken, refreshToken);
    });

    setOnAuthError(() => {
      signOut();
      if (!isBootstrapping.current) {
        toast.error("Your session has expired. Please sign in again.");
      }
    });

    setOnApiError((message) => {
      if (!isBootstrapping.current) {
        toast.error(message);
      }
    });

    const bootstrap = async () => {
      const stored = readAuthStorage();
      if (stored.accessToken && stored.refreshToken) {
        setAccessToken(stored.accessToken);
        setRefreshToken(stored.refreshToken);
        setIsAuthenticated(true);
        setIsSocietyCreated(stored.isSocietyCreated);

        try {
          const profile = await getMe();
          setUser(profile);
        } catch {
          signOut();
        }
      }

      isBootstrapping.current = false;
      setIsLoading(false);
    };

    void bootstrap();
  }, [signOut]);

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated,
        isSocietyCreated,
        isLoading,
        signIn,
        markSocietyCreated,
        signOut,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
