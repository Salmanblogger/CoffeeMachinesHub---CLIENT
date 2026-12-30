import type { Product } from '../types';

export const BEST_SELLER_IDS: string[];
export const ESSENTIALS_IDS: string[];
export function productsByIds(products: Product[], ids: string[]): Product[];
