const API_KEY = "6908805d396f2a48dcac5ac045452754";
const USER = "jonheslop";

/**
 * Calls a Last.fm API method for my user. Returns null on any failure
 * (network error, non-2xx, or an API-level error payload) so pages can
 * render a fallback rather than failing the build.
 */
export async function lastfm<T>(
  method: string,
  params: Record<string, string | number> = {},
): Promise<T | null> {
  const url = new URL("https://ws.audioscrobbler.com/2.0/");
  url.searchParams.set("method", method);
  url.searchParams.set("user", USER);
  url.searchParams.set("api_key", API_KEY);
  url.searchParams.set("format", "json");
  for (const [key, value] of Object.entries(params)) {
    url.searchParams.set(key, String(value));
  }

  try {
    const response = await fetch(url);
    const data = await response.json();
    if (!response.ok || data.error) {
      console.warn(
        `[lastfm] ${method} failed (${response.status}): ${data.message ?? "unknown error"}`,
      );
      return null;
    }
    return data as T;
  } catch (error) {
    console.warn(`[lastfm] ${method} failed:`, error);
    return null;
  }
}
