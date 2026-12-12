export type InlineToken = { t: 'text'; v: string } | { t: 'bold'; children: InlineToken[] } | { t: 'link'; label: string; href: string };
export interface OlItem { title: string; text: string; }
export type Block =
  | { type: 'h2' | 'h3'; text: string; id: string }
  | { type: 'p'; text: string }
  | { type: 'ul'; items: string[] }
  | { type: 'ol'; items: OlItem[] }
  | { type: 'table'; head: string[]; rows: string[][] }
  | { type: 'img'; src: string; alt: string }
  | { type: 'callout'; variant: 'tip' | 'warning' | 'note'; label: string; text: string };
export function slugify(text: string): string;
export function safeImageSrc(src: string): string | null;
export function safeHref(href: string): string | null;
export function parseInline(text: string): InlineToken[];
export function parseBlocks(content: string): Block[];
export function stripInline(text: string): string;
export function countWords(content: string): number;
export function readTime(content: string): number;
export function tableOfContents(blocks: Block[]): { id: string; text: string }[];
export function howToSteps(blocks: Block[], section?: string): { name: string; text: string }[];
