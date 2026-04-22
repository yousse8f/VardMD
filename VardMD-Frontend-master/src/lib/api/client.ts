import { API_BASE_URL, getDefaultHeaders } from "./config";

export interface ApiErrorShape {
  status: number;
  code?: string;
  message: string;
  details?: unknown;
}

let refreshPromise: Promise<string | null> | null = null;

/**
 * Get session from localStorage or sessionStorage
 */
function getSession(): any | null {
  const sessionRaw =
    localStorage.getItem("auth-session") || sessionStorage.getItem("auth-session");
  if (!sessionRaw) return null;

  try {
    return JSON.parse(sessionRaw);
  } catch {
    return null;
  }
}

/**
 * Save session back to the correct storage
 */
function saveSession(session: any, accessToken: string) {
  if (localStorage.getItem("auth-session")) {
    localStorage.setItem("auth-session", JSON.stringify(session));
    localStorage.setItem("accessToken", accessToken);
  } else {
    sessionStorage.setItem("auth-session", JSON.stringify(session));
    sessionStorage.setItem("accessToken", accessToken);
  }
}

async function refreshAccessToken(): Promise<string | null> {
  if (refreshPromise) return refreshPromise;

  refreshPromise = (async () => {
    try {
      const session = getSession();
      if (!session) return null;

      const refreshToken = session?.refreshToken;
      if (!refreshToken || typeof refreshToken !== "string") return null;

      const res = await fetch(`${API_BASE_URL}/auth/refresh`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({ refreshToken }),
      });

      const data: any = await res.json().catch(() => null);
      if (!res.ok || !data) return null;

      const newAccessToken =
        data?.data?.accessToken ?? data?.accessToken ?? null;
      const newRefreshToken =
        data?.data?.refreshToken ?? data?.refreshToken ?? refreshToken;
      const expiresAt =
        data?.data?.expiresAt ??
        data?.expiresAt ??
        new Date(Date.now() + 5 * 60 * 1000).toISOString();

      if (!newAccessToken) return null;

      const newSession = { ...session, accessToken: newAccessToken, refreshToken: newRefreshToken, expiresAt };
      saveSession(newSession, newAccessToken);

      return newAccessToken;
    } catch {
      return null;
    } finally {
      refreshPromise = null;
    }
  })();

  return refreshPromise;
}

/**
 * Build headers dynamically from local/session storage
 */
function buildHeaders(customHeaders?: Record<string, string>): Record<string, string> {
  const session = getSession();
  const token = session?.accessToken;

  return {
    "Content-Type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...(customHeaders ?? {}),
  };
}

async function performRequest<T>(
  path: string,
  options: RequestInit,
  hasRetried: boolean
): Promise<T> {
  const url = path.startsWith("http") ? path : `${API_BASE_URL}${path}`;

  const init: RequestInit = {
    ...options,
    headers: buildHeaders(options.headers as Record<string, string>),
  };

  const response = await fetch(url, init);

  const contentType = response.headers.get("content-type") ?? "";
  const isJson = contentType.includes("application/json");

  let body: any = null;
  if (isJson) body = await response.json().catch(() => null);
  else body = await response.text().catch(() => null);

  if (import.meta.env.DEV) {
    try {
      console.debug("[apiRequest]", {
        url,
        method: init.method ?? "GET",
        status: response.status,
        ok: response.ok,
      });
    } catch { }
  }

  if (!response.ok) {
    const message: string =
      body?.error?.message ?? body?.message ?? `Request failed with status ${response.status}`;

    if (response.status === 401 && !hasRetried) {
      // Check if we have a refresh token before attempting refresh
      const session = getSession();
      const hasRefreshToken = session?.refreshToken && typeof session.refreshToken === "string";

      // Try to refresh if we have a refresh token
      if (hasRefreshToken) {
        const refreshed = await refreshAccessToken();
        if (refreshed) {
          // Successfully refreshed, retry the request
          return performRequest<T>(path, options, true);
        }
        // Refresh failed even though we had a token → logout
        console.warn("Token refresh failed, logging out user");
        localStorage.removeItem("auth-user");
        localStorage.removeItem("auth-session");
        localStorage.removeItem("accessToken");
        localStorage.removeItem("refreshToken");
        sessionStorage.removeItem("auth-session");
        sessionStorage.removeItem("accessToken");

        if (!window.location.pathname.includes("/auth")) window.location.href = "/";
        // Don't throw error here, redirect will happen
        throw new Error("Authentication failed");
      } else {
        // No refresh token available - this might be a legitimate auth error
        // Don't logout immediately, let the component handle it
        console.warn("401 error but no refresh token available");
      }
    }

    if (response.status === 401 && hasRetried) {
      // We already tried to refresh and it failed, or we're here after a retry
      // Only logout if we actually attempted a refresh
      const session = getSession();
      const hadRefreshToken = session?.refreshToken;

      if (hadRefreshToken) {
        console.warn("401 after token refresh attempt, logging out user");
        localStorage.removeItem("auth-user");
        localStorage.removeItem("auth-session");
        localStorage.removeItem("accessToken");
        localStorage.removeItem("refreshToken");
        sessionStorage.removeItem("auth-session");
        sessionStorage.removeItem("accessToken");

        if (!window.location.pathname.includes("/auth")) window.location.href = "/";
        throw new Error("Authentication failed after refresh");
      }
    }

    const error: ApiErrorShape = {
      status: response.status,
      code: body?.error?.code ?? undefined,
      message,
      details: body?.error?.details ?? body,
    };
    throw error;
  }

  return (body?.data ?? body) as T;
}

export async function apiRequest<T>(path: string, options: RequestInit = {}): Promise<T> {
  return performRequest<T>(path, options, false);
}
