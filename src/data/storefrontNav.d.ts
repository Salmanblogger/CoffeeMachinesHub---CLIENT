import type { Product } from '../types';

export function isHiddenStorefrontSubcategory(label: string): boolean;
export function storefrontSubcategories(items: string[] | undefined): string[];
export const CATEGORY_DISPLAY_LABELS: Record<string, string>;
export function categoryDisplayLabel(title: string): string;
export function isHomeOrDomesticProduct(product: Partial<Product> | null | undefined): boolean;
