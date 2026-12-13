import type { Product } from '../types';
type P = Product;
export interface Intent { key: string; label: string; message: string; url: string; }
export const SITE_URL: string; export const SITE_NAME: string; export const PHONE: string; export const WHATSAPP_NUMBER: string; export const OFFER_TEXT: string; export const HOURS_TEXT: string;
export const BRANCHES: { name: string; address: string }[];
export function isPreOwnedProduct(p: Pick<P, 'category' | 'tags'>): boolean;
export function isQuoteProduct(p: Pick<P, 'price' | 'priceOnRequest'>): boolean;
export function productPath(p: Pick<P, 'id'>): string;
export function productSeoTitle(p: P): string;
export function productSeoDescription(p: P): string;
export function productImageAlt(p: P, index?: number): string;
export function productGlance(p: P): { label: string; value: string }[];
export function productIdealFor(p: P): string[];
export function productIncluded(p: P): string[];
export function productFaq(p: P): { question: string; answer: string }[];
export function whatsAppIntents(p: P): Intent[];
export function productJsonLd(p: P): Record<string, unknown>;
export function faqJsonLd(faqs: { question: string; answer: string }[]): Record<string, unknown>;
export function breadcrumbJsonLd(items: { name: string; path: string }[]): Record<string, unknown>;
