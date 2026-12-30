import { SHOP_CATEGORIES } from './categories';

export interface SidebarLink {
  label: string;
  href: string;
}

export interface SidebarSection {
  title: string;
  links: SidebarLink[];
}

const CATEGORY_LABELS: Record<string, string> = {
  'commercial-coffee-machines': 'Commercial Coffee Machines',
  grinders: 'Grinders',
  blenders: 'Blenders',
  accessories: 'Accessories',
  'pre-owned': 'Pre-Owned',
};

export const SHOP_CATEGORY_LINKS: SidebarLink[] = [
  { label: 'All Equipment', href: '/shop' },
  ...SHOP_CATEGORIES.map((category) => ({
    label: CATEGORY_LABELS[category.slug] || category.h1 || category.name,
    href: '/category/' + category.slug,
  })),
  { label: 'Barista Tools', href: '/category/accessories?subcategory=Barista%20Tools' },
  { label: 'Cleaning Supplies', href: '/category/accessories?subcategory=Cleaning%20Supplies' },
  { label: 'Parts & Spares', href: '/category/accessories?subcategory=Parts%20%26%20Spares' },
];

export const SIDEBAR_SECTIONS: SidebarSection[] = [
  {
    title: 'Shop Categories',
    links: SHOP_CATEGORY_LINKS,
  },
  {
    title: 'Café Planning Tools',
    links: [
      { label: 'Café Setup Matcher', href: '/cafe-setup-matcher' },
      { label: 'Café ROI Calculator', href: '/cafe-roi-calculator' },
      { label: 'Turnkey Café Packages', href: '/cafe-setup-packages' },
      { label: 'Café Setup Bundles', href: '/cafe-setup-bundles-pakistan' },
      { label: 'Office Coffee Machines', href: '/office-coffee-machines-pakistan' },
      { label: 'Book a Demo', href: '/book-showroom-demo' },
    ],
  },
  {
    title: 'Service & Showrooms',
    links: [
      { label: 'Services', href: '/services' },
      { label: 'Coffee Academy Pakistan', href: '/coffee-academy-pakistan' },
      { label: 'Service booking', href: '/coffee-machine-service-booking' },
      { label: 'Lahore Repair', href: '/espresso-machine-repair-lahore' },
      { label: 'Islamabad Repair', href: '/espresso-machine-repair-islamabad' },
      { label: 'Karachi Commercial', href: '/commercial-coffee-machines-karachi' },
      { label: 'Warranty', href: '/warranty' },
    ],
  },
];

export const SIDEBAR_PRIMARY_LINKS: SidebarLink[] = [
  { label: 'Home', href: '/' },
  { label: 'Shop', href: '/shop' },
  { label: 'Services', href: '/services' },
  { label: 'Coffee Academy', href: '/coffee-academy-pakistan' },
  { label: 'Book a Demo', href: '/book-showroom-demo' },
  { label: 'About', href: '/about' },
  { label: 'Blogs', href: '/blogs' },
  { label: 'Contact', href: '/contact' },
];

export const isSidebarLinkActive = (href: string, pathname: string, search: string) => {
  const [path, query] = href.split('?');
  if (query) {
    const current = decodeURIComponent(search.replace(/^\?/, '').replace(/\+/g, ' '));
    const wanted = decodeURIComponent(query.replace(/\+/g, ' '));
    return pathname === path && current === wanted;
  }
  if (path === '/shop') return pathname === '/shop' && !search;
  return pathname === path && !search;
};
