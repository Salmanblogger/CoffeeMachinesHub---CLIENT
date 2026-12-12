/** Approximate reading time in minutes (200 words per minute). */
export const readTimeMinutes = (content: string): number =>
  Math.max(1, Math.round((content || '').split(/\s+/).filter(Boolean).length / 200));
