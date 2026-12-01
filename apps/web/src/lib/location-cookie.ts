const COOKIE_NAME = 'samudhra_location';
const MAX_AGE_SECONDS = 60 * 60 * 24; // 24 hours

/** Reads the saved location-card index, or null if the cookie is absent/expired. */
export function readLocationCookie(): number | null {
  if (typeof document === 'undefined') return null;
  const match = document.cookie.match(/(?:^|;\s*)samudhra_location=([^;]*)/);
  if (!match) return null;
  const index = Number.parseInt(decodeURIComponent(match[1]), 10);
  return Number.isInteger(index) ? index : null;
}

/** Remembers the chosen location for 24 hours so the gate doesn't re-show. */
export function writeLocationCookie(index: number): void {
  if (typeof document === 'undefined') return;
  document.cookie = `${COOKIE_NAME}=${index}; path=/; max-age=${MAX_AGE_SECONDS}; samesite=lax`;
}
