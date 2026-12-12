
import { NavLink, Product, BlogPost, FAQItem } from './types';

// Appending optimization parameters for production performance
const OPT = "&w=800&q=75&auto=format";

export const DEFAULT_PRODUCT_IMAGE = "https://images.unsplash.com/photo-1587491439243-7f722a84d4ae?auto=format&fit=crop&q=80&w=800";

export const NAVIGATION_LINKS: NavLink[] = [
  { label: 'HOME', href: '/' },
  { 
    label: 'SHOP', 
    href: '/shop'
  },
  { label: 'SERVICES', href: '/services' },
  { label: 'ABOUT', href: '/about' },
  { label: 'BLOGS', href: '/blogs' },
  { label: 'CONTACT', href: '/contact' },
];

export const INITIAL_CATEGORIES = [
  {
    title: 'Machines',
    items: ['Espresso Machines', 'Commercial Systems', 'Automatic', 'Manual Lever'],
    image: `https://images.unsplash.com/photo-1517686469429-8bdb88b9f907?${OPT}`,
    video: ''
  },
  {
    title: 'Grinders',
    items: ['Domestic Grinders', 'Commercial Grinders', 'Burr Sets', 'Accessories'],
    image: `https://images.unsplash.com/photo-1618116523910-1840b2f69830?${OPT}`,
    video: ''
  },
  {
    title: 'Blenders',
    items: ['High-Performance', 'Commercial Blenders', 'Personal Blenders'],
    image: `https://images.unsplash.com/photo-1570962386925-632003d52622?${OPT}`,
    video: ''
  },
  {
    title: 'Accessories',
    items: ['Barista Tools', 'Cleaning Supplies', 'Parts & Spares', 'Drinkware'],
    image: `https://images.unsplash.com/photo-1544655615-5654316d2e61?${OPT}`,
    video: ''
  }
];

// Commercial brands
export const BRAND_LOGOS = [
  'La Marzocco', 'Nuova Simonelli', 'Victoria Arduino', 'Faema', 'Sanremo', 'Rancilio', 'Mahlkönig', 'Fiorenzato', 'PUQpress'
];

// Domestic (home) brands
export const DOMESTIC_BRANDS = [
  'Gaggia', 'Breville', 'De\'Longhi', 'Lelit', 'Rocket Espresso', 'Baratza'
];

export const FAQS: FAQItem[] = [
  {
    question: 'How do I choose the right espresso machine?',
    answer: 'Consider your daily volume, space, and whether you prefer manual control or automated convenience. Our team in Lahore is available on WhatsApp for personalised advice on home, office and commercial coffee machines.'
  },
  {
    question: 'Do you offer warranty on equipment?',
    answer: 'Yes. Machines are covered by the warranty terms of each brand, and our technical team provides installation, servicing and after-sales support in Lahore and across Pakistan.'
  },
  {
    question: 'Do you deliver coffee machines across Pakistan?',
    answer: 'Yes. We deliver espresso machines, commercial coffee machines, grinders and barista equipment nationwide. Message us on WhatsApp for prices, stock and delivery times to your city.'
  },
  {
    question: 'Where is Coffee Machines Hub located?',
    answer: 'Our shop is at G-22, City Star Shopping Centre, Model Town Link Rd, Lahore, and is open daily from 11 AM to 11 PM.'
  }
];
