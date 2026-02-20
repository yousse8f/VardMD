export const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL ??
  "https://api-vardmd.quantumbytesolution.site/api/v1";

/**
 * Get auth session from localStorage or sessionStorage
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
 * Retrieve the current auth token
 */
export function getAuthToken(): string | null {
  try {
    // 1️⃣ Check auth-session in LOCAL storage first
    const localSession = localStorage.getItem("auth-session");
    if (localSession) {
      try {
        const parsed = JSON.parse(localSession);
        if (parsed?.accessToken) return parsed.accessToken;
      } catch {}
    }

    // 2️⃣ Check direct accessToken in LOCAL storage
    const localToken = localStorage.getItem("accessToken");
    if (localToken) return localToken;

    // 3️⃣ Check auth-session in SESSION storage
    const sessionSession = sessionStorage.getItem("auth-session");
    if (sessionSession) {
      try {
        const parsed = JSON.parse(sessionSession);
        if (parsed?.accessToken) return parsed.accessToken;
      } catch {}
    }

    // 4️⃣ Check direct accessToken in SESSION storage
    const sessionToken = sessionStorage.getItem("accessToken");
    if (sessionToken) return sessionToken;

    // 5️⃣ Legacy fallback (old system)
    return (
      localStorage.getItem("vardmd_token") ||
      sessionStorage.getItem("vardmd_token") ||
      null
    );

  } catch {
    return null;
  }
}


/**
 * Build default headers including Bearer token if available
 */
export function getDefaultHeaders(): HeadersInit {
  const token = getAuthToken();

  const headers: HeadersInit = {
    "Content-Type": "application/json",
    Accept: "application/json",
  };

  if (token) {
    (headers as Record<string, string>).Authorization = `Bearer ${token}`;
  }

  return headers;
}

