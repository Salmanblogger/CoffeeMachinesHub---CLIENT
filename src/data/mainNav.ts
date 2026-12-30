export interface NavChild {
  label: string;
  href: string;
}

export interface NavGroup {
  title: string;
  links: NavChild[];
}

export interface MainNavItem {
  label: string;
  href: string;
  groups?: NavGroup[];
}

export const BRAND_NAV_LINKS: NavChild[] = [
  { label: 'La Marzocco', href: '/brands/la-marzocco' },
  { label: 'Nuova Simonelli', href: '/brands/nuova-simonelli' },
  { label: 'Rancilio', href: '/brands/rancilio' },
  { label: 'Victoria Arduino', href: '/shop?search=Victoria%20Arduino' },
  { label: 'Faema', href: '/shop?search=Faema' },
  { label: 'Sanremo', href: '/shop?search=Sanremo' },
  { label: 'Mahlkönig', href: '/shop?search=Mahlkonig' },
  { label: 'Fiorenzato', href: '/shop?search=Fiorenzato' },
];

export const SERVICE_NAV_LINKS: NavChild[] = [
  { label: 'All services', href: '/services' },
  { label: 'Lahore repair', href: '/espresso-machine-repair-lahore' },
  { label: 'Islamabad repair', href: '/espresso-machine-repair-islamabad' },
  { label: 'Service booking', href: '/coffee-machine-service-booking' },
  { label: 'Annual maintenance', href: '/services#amc' },
  { label: 'Warranty', href: '/warranty' },
  { label: 'Book a showroom demo', href: '/book-showroom-demo' },
];

export const CAFE_TOOL_NAV_LINKS: NavChild[] = [
  { label: 'Café setup matcher', href: '/cafe-setup-matcher' },
  { label: 'Café ROI calculator', href: '/cafe-roi-calculator' },
  { label: 'Turnkey café packages', href: '/cafe-setup-packages' },
  { label: 'Café setup bundles', href: '/cafe-setup-bundles-pakistan' },
  { label: 'Office coffee machines', href: '/office-coffee-machines-pakistan' },
];

export const LOCATION_NAV_LINKS: NavChild[] = [
  { label: 'Lahore showroom', href: '/commercial-coffee-machines-lahore' },
  { label: 'Islamabad showroom', href: '/commercial-coffee-machines-islamabad' },
  { label: 'Karachi delivery', href: '/commercial-coffee-machines-karachi' },
];

export const MAIN_NAV: MainNavItem[] = [
  { label: 'Shop', href: '/shop' },
  {
    label: 'Brands',
    href: '/brands/la-marzocco',
    groups: [{ title: 'Commercial brands', links: BRAND_NAV_LINKS }],
  },
  {
    label: 'Services',
    href: '/services',
    groups: [{ title: 'Repair, booking and AMC', links: SERVICE_NAV_LINKS }],
  },
  { label: 'Coffee Academy', href: '/coffee-academy-pakistan' },
  {
    label: 'Café Tools',
    href: '/cafe-setup-matcher',
    groups: [{ title: 'Plan a café setup', links: CAFE_TOOL_NAV_LINKS }],
  },
  {
    label: 'Locations',
    href: '/commercial-coffee-machines-lahore',
    groups: [{ title: 'Showrooms and delivery', links: LOCATION_NAV_LINKS }],
  },
  { label: 'Blogs', href: '/blogs' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
];

export const isNavHrefActive = (href: string, pathname: string, search: string) => {
  const [path, query] = href.split('?');
  if (query) {
    const current = decodeURIComponent(search.replace(/^\?/, '').replace(/\+/g, ' '));
    const wanted = decodeURIComponent(query.replace(/\+/g, ' '));
    return pathname === path && current === wanted;
  }
  if (path === '/shop') return pathname === '/shop' || pathname.startsWith('/category/');
  if (path.startsWith('/brands/')) return pathname.startsWith('/brands/');
  if (path === '/services') {
    return (
      pathname === '/services' ||
      pathname.startsWith('/espresso-machine-repair-') ||
      pathname === '/coffee-machine-service-booking' ||
      pathname === '/warranty'
    );
  }
  if (path === '/cafe-setup-matcher') {
    return CAFE_TOOL_NAV_LINKS.some((link) => pathname === link.href);
  }
  if (path === '/commercial-coffee-machines-lahore') {
    return LOCATION_NAV_LINKS.some((link) => pathname === link.href);
  }
  return pathname === path;
};
