
import React from 'react';
import Logo from './Logo';
import { Link, useLocation } from 'react-router-dom';
import { BRANCH_MAPS } from '../data/branchMaps';
import { categoryPath } from '../data/categories';
import { Instagram, Facebook, Youtube, AtSign } from 'lucide-react';
import { useStore } from '../context/StoreContext';

const Footer: React.FC = () => {
  const { siteContent, categories } = useStore();
  const { pathname } = useLocation();
  const plainShowrooms = pathname === '/product/nuova-simonelli-appia-life';
  
  // Safe fallback
  const description = siteContent.footer?.description || "Espresso machines, commercial coffee machines, grinders and barista equipment, with technical support in Lahore and across Pakistan.";
  // Only render social icons that point at a real profile (not a bare homepage).
  const isRealProfile = (url?: string) => !!url && /^https?:\/\/[^/]+\/[^/\s]+/i.test(url);
  const socials = [
    { href: siteContent.socials?.instagram, label: 'Instagram', Icon: Instagram },
    { href: siteContent.socials?.facebook, label: 'Facebook', Icon: Facebook },
    { href: siteContent.socials?.youtube, label: 'YouTube', Icon: Youtube },
    { href: siteContent.socials?.twitter, label: 'X (Twitter)', Icon: AtSign },
  ].filter(s => isRealProfile(s.href));
  const companyLinks = siteContent.footer?.companyLinks || [
    { label: "Our Story", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Journal", href: "/blogs" },
    { label: "Contact", href: "/contact" }
  ];
  const guideLinks = [
    { label: '2026 price guide', href: '/commercial-coffee-machine-prices-pakistan' },
    { label: 'Lahore showroom', href: '/commercial-coffee-machines-lahore' },
    { label: 'Islamabad showroom', href: '/commercial-coffee-machines-islamabad' },
    { label: 'Commercial grinders', href: '/commercial-coffee-grinders-pakistan' },
    { label: 'Lahore repair', href: '/espresso-machine-repair-lahore' },
    { label: 'Islamabad repair', href: '/espresso-machine-repair-islamabad' },
    { label: 'Karachi machines', href: '/commercial-coffee-machines-karachi' },
    { label: 'Café ROI calculator', href: '/cafe-roi-calculator' },
    { label: 'Café setup matcher', href: '/cafe-setup-matcher' },
    { label: 'Café setup packages', href: '/cafe-setup-packages' },
    { label: 'Café setup bundles', href: '/cafe-setup-bundles-pakistan' },
    { label: 'Office coffee machines', href: '/office-coffee-machines-pakistan' },
    { label: 'Coffee Academy Pakistan', href: '/coffee-academy-pakistan' },
    { label: 'Book a showroom demo', href: '/book-showroom-demo' },
    { label: 'Service booking', href: '/coffee-machine-service-booking' },
    { label: 'Warranty', href: '/warranty' },
    { label: 'La Marzocco', href: '/brands/la-marzocco' },
    { label: 'Nuova Simonelli', href: '/brands/nuova-simonelli' },
    { label: 'Rancilio', href: '/brands/rancilio' },
  ];
  const legalLinks = siteContent.footer?.legalLinks || [
      { label: "Shipping Policy", href: "/contact" },
      { label: "Returns & Exchange", href: "/contact" },
      { label: "Privacy Policy", href: "/contact" },
      { label: "Terms of Service", href: "/contact" }
  ];

  return (
    <footer className="w-full bg-nomad-black text-nomad-paper pt-24 pb-12 relative z-0">
      <div className="container mx-auto px-6 md:px-12">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-12 mb-12 items-start">
            
            {/* Brand Column */}
            <div className="md:col-span-4 flex flex-col items-center md:items-start text-center md:text-left">
                <div className="mb-6 inline-block">
                    <Logo className="h-24 md:h-32 w-auto text-nomad-gold" />
                </div>
                <p className="text-2xl font-serif font-bold text-nomad-gold mb-4">
                  Coffee Machines Hub
                </p>
                <p className="text-nomad-paper/80 text-sm leading-relaxed max-w-xs">
                   {description}
                </p>
                <address className="not-italic text-nomad-paper/60 text-xs leading-relaxed mt-4 max-w-xs">
                   <strong className="text-nomad-paper/80">{plainShowrooms ? 'Coffee Machines Hub:' : 'Lahore Showroom:'}</strong> 189/F, P Block, Model Town Extension, Lahore<br />
                   <strong className="text-nomad-paper/80">{plainShowrooms ? 'Coffee Machines Hub:' : 'Islamabad Showroom:'}</strong> Street 2, Al Jannat Garden, Lehtrar Road, Islamabad<br />
                   Open daily 11 AM – 11 PM<br />
                   Phone / WhatsApp: +92 310 4811011<br />
                   Email: <a href="mailto:coffeemachineshub@gmail.com" className="text-nomad-gold hover:text-white">coffeemachineshub@gmail.com</a>
                   <span className="mt-2 flex flex-wrap gap-x-4 gap-y-1">
                     {BRANCH_MAPS.map(b => (
                       <a key={b.name} href={b.mapUrl} target="_blank" rel="noopener noreferrer" className="text-nomad-gold hover:text-white transition-colors underline underline-offset-2">{b.name.replace(' Showroom','')} map</a>
                     ))}
                   </span>
                </address>
            </div>

            {/* Links Column 1: Dynamic Categories */}
            <div className="md:col-span-2 md:col-start-6 flex flex-col items-center md:items-start space-y-4">
               <h3 className="text-xs font-bold uppercase tracking-widest text-nomad-gold mb-2">Shop</h3>
               {categories.slice(0, 5).map(cat => (
                   <Link key={cat.title} to={categoryPath(cat.title)} className="text-nomad-paper/70 hover:text-white transition-colors text-sm">
                       {cat.title}
                   </Link>
               ))}
            </div>

            {/* Links Column 2: Company */}
            <div className="md:col-span-2 flex flex-col items-center md:items-start space-y-4">
               <h3 className="text-xs font-bold uppercase tracking-widest text-nomad-gold mb-2">Company</h3>
               {companyLinks.map((link, idx) => (
                   <Link key={idx} to={link.href} className="text-nomad-paper/70 hover:text-white transition-colors text-sm">
                       {link.label}
                   </Link>
               ))}
               {guideLinks.map((link) => (
                   <Link key={link.href} to={link.href} className="text-nomad-paper/70 hover:text-white transition-colors text-sm">
                       {link.label}
                   </Link>
               ))}
            </div>

            {/* Links Column 3: Legal */}
            <div className="md:col-span-2 flex flex-col items-center md:items-start space-y-4">
               <h3 className="text-xs font-bold uppercase tracking-widest text-nomad-gold mb-2">Legal</h3>
               {legalLinks.map((link, idx) => (
                   <Link key={idx} to={link.href} className="text-nomad-paper/70 hover:text-white transition-colors text-sm">
                       {link.label}
                   </Link>
               ))}
            </div>
        </div>

        <div className="border-t border-nomad-gold/20 pt-8 flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-nomad-paper/50 text-xs font-mono text-center md:text-left order-2 md:order-1">
              © {new Date().getFullYear()} Coffee Machines Hub. All rights reserved.
            </p>
            
            {socials.length > 0 && (
              <div className="flex space-x-8 order-1 md:order-2">
                {socials.map(({ href, label, Icon }) => (
                  <a key={label} href={href} target="_blank" rel="noopener noreferrer" className="text-nomad-paper/60 hover:text-nomad-gold transition-colors" aria-label={label}><Icon size={20} /></a>
                ))}
              </div>
            )}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
