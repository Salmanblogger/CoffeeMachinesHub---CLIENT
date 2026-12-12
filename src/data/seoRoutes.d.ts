export interface SeoRoute { path: string; title: string; description: string; h1: string; intro: string; }
export const SEO_ROUTES: Record<'home' | 'shop' | 'services' | 'about' | 'blogs' | 'contact', SeoRoute>;
