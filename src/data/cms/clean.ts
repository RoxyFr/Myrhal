/** Normalise ce qu'écrit Pages CMS : '' → null, '/images/…' → 'images/…'. */
export const img = (v: unknown): string | null =>
  typeof v === 'string' && v.trim() ? v.trim().replace(/^\/+/, '') : null;
export const str = (v: unknown): string | null => (typeof v === 'string' && v.trim() ? v.trim() : null);
