// Homepage category tile pictures. Machines, grinders, blenders and accessories
// use real catalogue product photos (see docs/IMAGE-CREDITS.md). Pre-Owned keeps
// the existing Sanremo Café Racer photo.
export interface CategoryTile {
  image: string;
  alt: string;
  fit: 'cover' | 'contain';
}

export const categoryTile = (title?: string): CategoryTile => {
  const t = (title || '').toLowerCase();
  if (t.includes('pre-owned') || t.includes('preowned')) {
    return {
      image: '/images/categories/pre-owned.jpg',
      alt: 'Pre-owned Sanremo Café Racer 3-group commercial espresso machine at Coffee Machines Hub',
      fit: 'cover',
    };
  }
  if (t.includes('grind')) {
    return {
      image: '/images/categories/grinders-product.webp',
      alt: 'Mazzer 83mm on-demand commercial coffee grinder at Coffee Machines Hub',
      fit: 'contain',
    };
  }
  if (t.includes('blend')) {
    return {
      image: '/images/categories/blenders-product.webp',
      alt: 'Blendtec commercial blender with sound enclosure for cafés and bars',
      fit: 'contain',
    };
  }
  if (t.includes('accessor') || t.includes('barista')) {
    return {
      image: '/images/categories/accessories-product.webp',
      alt: 'Stainless steel milk pitchers for commercial espresso service',
      fit: 'contain',
    };
  }
  return {
    image: '/images/categories/machines-product.webp',
    alt: 'Nuova Simonelli Appia Life 2-group commercial espresso machine',
    fit: 'contain',
  };
};
