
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
  { label: 'BOOK A CONSULTATION', href: '/#book-consultation' },
  { label: 'ABOUT', href: '/about' },
  { label: 'BLOGS', href: '/blogs' },
  { label: 'CONTACT', href: '/contact' },
];

export const INITIAL_CATEGORIES = [
  {
    title: 'Machines',
    items: ['Commercial Espresso Machines', 'Multi-Group Machines', 'Automatic', 'Manual Lever'],
    image: `/images/categories/machines.jpg`,
    video: ''
  },
  {
    title: 'Grinders',
    items: ['Automatic Coffee Grinders', 'Commercial Grinders', 'Burr Sets', 'Tampers & Dosing'],
    image: `/images/categories/grinders.jpg`,
    video: ''
  },
  {
    title: 'Blenders',
    items: ['High-Performance', 'Commercial Blenders', 'Bar Blenders'],
    image: `/images/categories/blenders.jpg`,
    video: ''
  },
  {
    title: 'Accessories',
    items: ['Barista Tools', 'Cleaning Supplies', 'Parts & Spares', 'Serveware'],
    image: `/images/categories/accessories.jpg`,
    video: ''
  },
  {
    title: 'Pre-Owned',
    items: ['Pre-Owned Commercial Espresso Machines'],
    image: '/images/products/sanremo-cafe-racer-3-group.jpg',
    video: ''
  }
];

// Commercial brands
export const BRAND_LOGOS = [
  'La Marzocco', 'Nuova Simonelli', 'Victoria Arduino', 'Faema', 'Sanremo', 'Rancilio', 'Mahlkönig', 'Fiorenzato', 'PUQpress'
];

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
    answer: 'We have two branches. Lahore Branch: 189/F, P Block, Model Town Extension, Lahore. Islamabad Branch: Street 2, Al Jannat Garden, Lehtrar Road, Islamabad. Both are open daily from 11 AM to 11 PM.'
  }
];
