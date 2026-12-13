// Homepage category tile pictures: local equipment photos (see docs/IMAGE-CREDITS.md).
// Used instead of the images saved in Admin > Categories, which included a wrong
// stock photo (hands kneading dough) and broken links.
export interface CategoryTile { image: string; alt: string }

export const categoryTile = (title?: string): CategoryTile => {
  const t = (title || '').toLowerCase();
  if (t.includes('pre-owned') || t.includes('preowned')) return { image: '/images/categories/pre-owned.jpg', alt: 'Pre-owned Sanremo Café Racer 3-group commercial espresso machine at Coffee Machines Hub' };
  if (t.includes('grind')) return { image: '/images/categories/grinders.jpg', alt: 'Commercial coffee grinder with portafilter at Coffee Machines Hub' };
  if (t.includes('blend')) return { image: '/images/categories/blenders.jpg', alt: 'Commercial blender for cafés and bars at Coffee Machines Hub' };
  if (t.includes('accessor') || t.includes('barista')) return { image: '/images/categories/accessories.jpg', alt: 'Commercial espresso machine with grinder and barista equipment on a counter' };
  return { image: '/images/categories/machines.jpg', alt: 'Commercial espresso machine and coffee grinder at Coffee Machines Hub, Lahore' };
};
