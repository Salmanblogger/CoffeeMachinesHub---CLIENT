// Homepage category tile pictures. Each image is a full-bleed studio or counter
// scene so the tile can crop edge to edge with object-fit: cover.
export interface CategoryTile {
  image: string;
  hero: string;
  alt: string;
  position: string;
  tileAlt?: string;
  tilePosition?: string;
  webp?: string;
  mobileWebp?: string;
  mobileImage?: string;
}

export const categoryTile = (title?: string): CategoryTile => {
  const t = (title || '').toLowerCase();
  if (t.includes('pre-owned') || t.includes('preowned')) {
    return {
      image: '/images/categories/pre-owned-banner.jpg',
      hero: '/images/categories/pre-owned-hero.jpg',
      alt: 'Pre-owned Sanremo Café Racer 3-group commercial espresso machine at Coffee Machines Hub',
      position: '50% 48%',
    };
  }
  if (t.includes('grind')) {
    return {
      image: '/images/categories/grinders-fiorenzato-f64.jpg',
      webp: '/images/categories/grinders-fiorenzato-f64.webp',
      mobileImage: '/images/categories/grinders-fiorenzato-f64-mobile.jpg',
      mobileWebp: '/images/categories/grinders-fiorenzato-f64-mobile.webp',
      hero: '/images/categories/grinders-hero.jpg',
      alt: 'Commercial coffee grinder on a dark café counter at Coffee Machines Hub',
      tileAlt: 'Fiorenzato F64 commercial coffee grinder',
      position: '38% 50%',
      tilePosition: '50% 50%',
    };
  }
  if (t.includes('blend')) {
    return {
      image: '/images/categories/blenders-banner.jpg',
      hero: '/images/categories/blenders-hero.jpg',
      alt: 'Blendtec commercial blender with sound enclosure for cafés and bars',
      position: '50% 46%',
    };
  }
  if (t.includes('accessor') || t.includes('barista')) {
    return {
      image: '/images/categories/accessories-banner.jpg',
      hero: '/images/categories/accessories-hero.jpg',
      alt: 'Stainless steel milk pitchers for commercial espresso service',
      position: '50% 52%',
    };
  }
  return {
    image: '/images/categories/machines-banner.jpg',
    hero: '/images/categories/machines-hero.jpg',
    alt: 'Commercial espresso machine and grinder on a café bar at Coffee Machines Hub',
    position: '42% 55%',
  };
};
