export const AUTH_STORAGE_KEYS = {
  accessToken: "portl_access_token",
  refreshToken: "portl_refresh_token",
  isSocietyCreated: "portl_is_society_created",
} as const;

const COOKIE_MAX_AGE_SECONDS = 60 * 60 * 24 * 30;

export type StoredAuth = {
  accessToken: string | null;
  refreshToken: string | null;
  isSocietyCreated: boolean;
};

function readItem(key: string): string | null {
  if (typeof window === "undefined") return null;
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

function writeItem(key: string, value: string): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(key, value);
  } catch {
    return;
  }
}

function removeItems(keys: readonly string[]): void {
  if (typeof window === "undefined") return;
  try {
    for (const key of keys) {
      window.localStorage.removeItem(key);
    }
  } catch {
    return;
  }
}

function setCookie(key: string, value: string): void {
  if (typeof document === "undefined") return;
  document.cookie = `${key}=${encodeURIComponent(value)}; path=/; max-age=${COOKIE_MAX_AGE_SECONDS}; SameSite=Lax`;
}

function clearCookie(key: string): void {
  if (typeof document === "undefined") return;
  document.cookie = `${key}=; path=/; max-age=0; SameSite=Lax`;
}

export function readAuthStorage(): StoredAuth {
  const accessToken = readItem(AUTH_STORAGE_KEYS.accessToken);
  const refreshToken = readItem(AUTH_STORAGE_KEYS.refreshToken);
  const isSocietyCreated =
    readItem(AUTH_STORAGE_KEYS.isSocietyCreated) === "true";

  // Keep cookies in sync for existing sessions when proxy.ts checks auth on the server.
  if (accessToken) setCookie(AUTH_STORAGE_KEYS.accessToken, accessToken);
  if (refreshToken) setCookie(AUTH_STORAGE_KEYS.refreshToken, refreshToken);
  if (accessToken) {
    setCookie(AUTH_STORAGE_KEYS.isSocietyCreated, String(isSocietyCreated));
  }

  return {
    accessToken,
    refreshToken,
    isSocietyCreated,
  };
}

export function writeAuthTokens(
  accessToken: string,
  refreshToken: string,
): void {
  writeItem(AUTH_STORAGE_KEYS.accessToken, accessToken);
  writeItem(AUTH_STORAGE_KEYS.refreshToken, refreshToken);
  setCookie(AUTH_STORAGE_KEYS.accessToken, accessToken);
  setCookie(AUTH_STORAGE_KEYS.refreshToken, refreshToken);
}

export function writeSocietyCreated(isSocietyCreated: boolean): void {
  const value = String(isSocietyCreated);
  writeItem(AUTH_STORAGE_KEYS.isSocietyCreated, value);
  setCookie(AUTH_STORAGE_KEYS.isSocietyCreated, value);
}

export function clearAuthStorage(): void {
  const keys = Object.values(AUTH_STORAGE_KEYS);
  removeItems(keys);
  for (const key of keys) {
    clearCookie(key);
  }
}
