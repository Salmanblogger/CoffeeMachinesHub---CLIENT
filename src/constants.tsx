
import { NavLink, Product, BlogPost, FAQItem } from './types';

// Appending optimization parameters for production performance
const OPT = "&w=800&q=75&auto=format";

export const DEFAULT_PRODUCT_IMAGE = "/images/placeholders/machines.svg";

export const NAVIGATION_LINKS: NavLink[] = [
  { label: 'HOME', href: '/' },
  { 
    label: 'SHOP', 
    href: '/shop'
  },
  { label: 'SERVICES', href: '/services' },
  { label: 'BOOK A DEMO', href: '/book-showroom-demo' },
  { label: 'ABOUT', href: '/about' },
  { label: 'BLOGS', href: '/blogs' },
  { label: 'CONTACT', href: '/contact' },
];

export const INITIAL_CATEGORIES = [
  {
    title: 'Machines',
    items: ['Commercial Espresso Machines', 'Multi-Group Machines', 'Automatic', 'Manual Lever'],
    image: `/images/categories/machines-product.webp`,
    video: ''
  },
  {
    title: 'Grinders',
    items: ['Automatic Coffee Grinders', 'Commercial Grinders', 'Burr Sets', 'Tampers & Dosing'],
    image: `/images/categories/grinders-product.webp`,
    video: ''
  },
  {
    title: 'Blenders',
    items: ['High-Performance', 'Commercial Blenders', 'Bar Blenders'],
    image: `/images/categories/blenders-product.webp`,
    video: ''
  },
  {
    title: 'Accessories',
    items: ['Barista Tools', 'Cleaning Supplies', 'Parts & Spares', 'Serveware'],
    image: `/images/categories/accessories-product.webp`,
    video: ''
  },
  {
    title: 'Pre-Owned',
    items: ['Pre-Owned Commercial Espresso Machines'],
    image: '/images/products/sanremo-cafe-racer-3-group.jpg',
    video: ''
  }
];

// Commercial brands shown on the homepage. Logo files are self-hosted official marks.
export interface SuppliedBrand {
  name: string;
  logo: string;
  href: string;
  darkTile?: boolean;
}

export const SUPPLIED_BRANDS: SuppliedBrand[] = [
  { name: 'La Marzocco', logo: '/images/brands/la-marzocco.svg', href: '/brands/la-marzocco' },
  { name: 'Nuova Simonelli', logo: '/images/brands/nuova-simonelli.svg', href: '/brands/nuova-simonelli' },
  { name: 'Rancilio', logo: '/images/brands/rancilio.png', href: '/brands/rancilio' },
  { name: 'La Cimbali', logo: '/images/brands/la-cimbali.png', href: '/shop?search=La%20Cimbali' },
  // Faema's current official site logo is a light wordmark made for dark headers.
  { name: 'Faema', logo: '/images/brands/faema.svg', href: '/shop?search=Faema', darkTile: true },
  { name: 'Casadio', logo: '/images/brands/casadio.png', href: '/shop?search=Casadio' },
  { name: 'Victoria Arduino', logo: '/images/brands/victoria-arduino.svg', href: '/shop?search=Victoria%20Arduino' },
  { name: 'Synesso', logo: '/images/brands/synesso.svg', href: '/shop?search=Synesso' },
  { name: 'Carimali', logo: '/images/brands/carimali.svg', href: '/shop?search=Carimali' },
  { name: 'La Spaziale', logo: '/images/brands/la-spaziale.png', href: '/shop?search=La%20Spaziale' },
  { name: 'Sanremo', logo: '/images/brands/sanremo.png', href: '/shop?search=Sanremo' },
  { name: 'Wega', logo: '/images/brands/wega.svg', href: '/shop?search=Wega' },
  { name: 'Mahlkönig', logo: '/images/brands/mahlkonig.png', href: '/shop?search=Mahlk%C3%B6nig' },
  { name: 'Fiorenzato', logo: '/images/brands/fiorenzato.png', href: '/shop?search=Fiorenzato' },
  { name: 'PUQpress', logo: '/images/brands/puqpress.png', href: '/shop?search=PUQpress' },
];

export const BRAND_LOGOS = SUPPLIED_BRANDS.map(brand => brand.name);

export const FAQS: FAQItem[] = [
  {
    question: 'How do I choose the right commercial coffee machine?',
    answer: 'Consider your peak-hour volume, space, and whether you prefer manual control or automated convenience. Our team in Lahore is available on WhatsApp for personalised advice on commercial coffee machines, automatic grinders and café equipment.'
  },
  {
    question: 'Do you offer warranty on equipment?',
    answer: 'Yes. Machines are covered by the warranty terms of each brand, and our technical team provides installation, servicing and after-sales support in Lahore and across Pakistan.'
  },
  {
    question: 'Do you deliver coffee machines across Pakistan?',
    answer: 'Yes. We deliver commercial coffee machines, automatic coffee grinders and barista equipment nationwide, with free delivery and installation in Lahore and Islamabad. Message us on WhatsApp for prices, stock and delivery times to your city.'
  },
  {
    question: 'Where is Coffee Machines Hub located?',
    answer: 'We have two showrooms. Lahore Showroom: 189/F, P Block, Model Town Extension, Lahore. Islamabad Showroom: Street 2, Al Jannat Garden, Lehtrar Road, Islamabad. Both are open daily from 11 AM to 11 PM.'
  }
];
