import React from 'react';
import Logo from './Logo';
import { Link, useLocation } from 'react-router-dom';
import { BRANCH_MAPS } from '../data/branchMaps';
import { CAFE_PLANNING_TOOLS } from '../data/cafeTools';
import { Instagram, Facebook, Youtube, AtSign } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { isSocialProfileUrl, resolveSocials } from '../data/socialProfiles';

type FooterLink = { label: string; href: string };

const FooterColumn: React.FC<{ title: string; links: FooterLink[] }> = ({ title, links }) => (
  <div className="flex flex-col items-start space-y-3">
    <h3 className="text-xs font-bold uppercase tracking-widest text-nomad-gold mb-1">{title}</h3>
    {links.map((link) => (
      <Link key={link.href + link.label} to={link.href} className="text-nomad-paper/70 hover:text-white transition-colors text-sm leading-snug">
        {link.label}
      </Link>
    ))}
  </div>
);

const Footer: React.FC = () => {
  const { siteContent } = useStore();
  const { pathname } = useLocation();
  const plainShowrooms = pathname === '/product/nuova-simonelli-appia-life';

  const description = siteContent.footer?.description || 'Espresso machines, commercial coffee machines, grinders and barista equipment, with technical support in Lahore and across Pakistan.';
  const resolvedSocials = resolveSocials(siteContent.socials);
  const socials = [
    { href: resolvedSocials.instagram, label: 'Instagram', Icon: Instagram },
    { href: resolvedSocials.facebook, label: 'Facebook', Icon: Facebook },
    { href: resolvedSocials.youtube, label: 'YouTube', Icon: Youtube },
    { href: resolvedSocials.twitter, label: 'X (Twitter)', Icon: AtSign },
  ].filter((s) => isSocialProfileUrl(s.href));

  const shopLinks: FooterLink[] = [
    { label: 'Commercial Coffee Machines', href: '/category/commercial-coffee-machines' },
    { label: 'Grinders', href: '/category/grinders' },
    { label: 'Blenders', href: '/category/blenders' },
    { label: 'Accessories', href: '/category/accessories' },
    { label: 'Pre-Owned', href: '/category/pre-owned' },
    { label: 'Office coffee machines', href: '/office-coffee-machines-pakistan' },
    { label: 'Commercial grinders', href: '/commercial-coffee-grinders-pakistan' },
    { label: 'La Marzocco', href: '/brands/la-marzocco' },
    { label: 'Nuova Simonelli', href: '/brands/nuova-simonelli' },
    { label: 'Rancilio', href: '/brands/rancilio' },
  ];
  const toolLinks: FooterLink[] = [
    ...CAFE_PLANNING_TOOLS.map((tool) => ({ label: tool.title, href: tool.href })),
    { label: '2027 price guide', href: '/commercial-coffee-machine-prices-pakistan' },
  ];
  const serviceLinks: FooterLink[] = [
    { label: 'Services', href: '/services' },
    { label: 'Service booking', href: '/coffee-machine-service-booking' },
    { label: 'Lahore repair', href: '/espresso-machine-repair-lahore' },
    { label: 'Islamabad repair', href: '/espresso-machine-repair-islamabad' },
    { label: 'Warranty', href: '/warranty' },
    { label: 'Book a showroom demo', href: '/book-showroom-demo' },
    { label: 'Coffee Academy Pakistan', href: '/coffee-academy-pakistan' },
  ];
  const companyLinks: FooterLink[] = [
    { label: 'Lahore showroom', href: '/commercial-coffee-machines-lahore' },
    { label: 'Islamabad showroom', href: '/commercial-coffee-machines-islamabad' },
    { label: 'Karachi machines', href: '/commercial-coffee-machines-karachi' },
    { label: 'Contact', href: '/contact' },
    { label: 'About', href: '/about' },
    { label: 'Blogs', href: '/blogs' },
    { label: 'Shipping Policy', href: '/shipping-policy' },
    { label: 'Returns & Exchange', href: '/returns-exchange' },
    { label: 'Privacy Policy', href: '/privacy-policy' },
    { label: 'Terms of Service', href: '/terms-of-service' },
  ];

  return (
    <footer className="w-full bg-nomad-black text-nomad-paper pt-20 md:pt-24 pb-12 relative z-0">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 mb-12 items-start">
          <div className="lg:col-span-4 flex flex-col items-start text-left">
            <div className="mb-6 inline-block">
              <Logo className="h-20 md:h-28 w-auto text-nomad-gold" />
            </div>
            <p className="text-2xl font-serif font-bold text-nomad-gold mb-4">Coffee Machines Hub</p>
            <p className="text-nomad-paper/80 text-sm leading-relaxed max-w-sm">{description}</p>
            <address className="not-italic text-nomad-paper/60 text-xs leading-relaxed mt-4 max-w-sm">
              <strong className="text-nomad-paper/80">{plainShowrooms ? 'Coffee Machines Hub:' : 'Lahore Showroom:'}</strong> 189/F, P Block, Model Town Extension, Lahore
              <br />
              <strong className="text-nomad-paper/80">{plainShowrooms ? 'Coffee Machines Hub:' : 'Islamabad Showroom:'}</strong> Street 2, Al Jannat Garden, Lehtrar Road, Islamabad
              <br />
              Open daily 11 AM – 11 PM
              <br />
              Phone / WhatsApp:{' '}
              <a href="tel:+923104811011" className="text-nomad-gold hover:text-white">+92 310 4811011</a>
              {' · '}
              <a href="https://wa.me/923104811011" target="_blank" rel="noopener noreferrer" className="text-nomad-gold hover:text-white">WhatsApp</a>
              <br />
              Email:{' '}
              <a href="mailto:coffeemachineshub@gmail.com" className="text-nomad-gold hover:text-white">
                coffeemachineshub@gmail.com
              </a>
              <span className="mt-2 flex flex-wrap gap-x-4 gap-y-1">
                {BRANCH_MAPS.map((b) => (
                  <a key={b.name} href={b.mapUrl} target="_blank" rel="noopener noreferrer" className="text-nomad-gold hover:text-white transition-colors underline underline-offset-2">
                    {b.name.replace(' Showroom', '')} map
                  </a>
                ))}
              </span>
            </address>
          </div>

          <div className="lg:col-span-8 grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-6">
            <FooterColumn title="Shop" links={shopLinks} />
            <FooterColumn title="Café Tools" links={toolLinks} />
            <FooterColumn title="Services" links={serviceLinks} />
            <FooterColumn title="Locations & Company" links={companyLinks} />
          </div>
        </div>

        <div className="border-t border-nomad-gold/20 pt-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <p className="text-nomad-paper/50 text-xs">© {new Date().getFullYear()} Coffee Machines Hub. All rights reserved.</p>
          {socials.length > 0 && (
            <div className="flex space-x-8">
              {socials.map(({ href, label, Icon }) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer" className="text-nomad-paper/60 hover:text-nomad-gold transition-colors" aria-label={label}>
                  <Icon size={20} />
                </a>
              ))}
            </div>
          )}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
