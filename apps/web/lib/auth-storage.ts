const AUTH_STORAGE_KEYS = {
  accessToken: "portl_access_token",
  refreshToken: "portl_refresh_token",
  isSocietyCreated: "portl_is_society_created",
} as const;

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

export function readAuthStorage(): StoredAuth {
  return {
    accessToken: readItem(AUTH_STORAGE_KEYS.accessToken),
    refreshToken: readItem(AUTH_STORAGE_KEYS.refreshToken),
    isSocietyCreated:
      readItem(AUTH_STORAGE_KEYS.isSocietyCreated) === "true",
  };
}

export function writeAuthTokens(
  accessToken: string,
  refreshToken: string,
): void {
  writeItem(AUTH_STORAGE_KEYS.accessToken, accessToken);
  writeItem(AUTH_STORAGE_KEYS.refreshToken, refreshToken);
}

export function writeSocietyCreated(isSocietyCreated: boolean): void {
  writeItem(AUTH_STORAGE_KEYS.isSocietyCreated, String(isSocietyCreated));
}

export function clearAuthStorage(): void {
  removeItems(Object.values(AUTH_STORAGE_KEYS));
}
