import { readTime } from '../data/blogMarkup';

/** Approximate reading time in minutes (~200 words per minute, markup ignored). */
export const readTimeMinutes = (content: string): number => readTime(content || '');
