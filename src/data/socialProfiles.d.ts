export const DEFAULT_SOCIALS: {
  instagram: string;
  facebook: string;
  youtube: string;
  twitter: string;
};

export function isSocialProfileUrl(url?: string | null): boolean;
export function resolveSocials(saved?: Partial<typeof DEFAULT_SOCIALS> | null): typeof DEFAULT_SOCIALS;
export function socialSameAs(saved?: Partial<typeof DEFAULT_SOCIALS> | null): string[];
