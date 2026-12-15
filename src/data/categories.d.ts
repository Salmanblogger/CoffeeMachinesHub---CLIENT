export interface CategoryChip { label: string; match?: string[]; }
export interface ShopCategory { name: string; slug: string; title: string; description: string; h1: string; intro: string; match: string[]; chips: CategoryChip[]; guides?: { label: string; path: string }[]; }
interface ProductLike { category?: string; tags?: string[]; }
export const SHOP_CATEGORIES: ShopCategory[];
export function categorySlug(name: string): string;
export function categoryBySlug(slug: string | undefined | null): ShopCategory | null;
export function categoryByName(name: string | undefined | null): ShopCategory | null;
export function categoryPath(name: string): string;
export function productInCategory(product: ProductLike, category: Pick<ShopCategory, 'name' | 'match'> | null): boolean;
export function productMatchesChip(product: ProductLike, chip: CategoryChip): boolean;
