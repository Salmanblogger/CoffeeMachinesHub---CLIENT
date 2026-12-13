import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

// Homepage trust strip: only facts supplied by Coffee Machines Hub.
const STATS = [
  { value: '5 Years', label: 'Leading supplier of Italian commercial coffee machines in Lahore' },
  { value: '300+', label: 'Cafés & restaurants supplied with equipment' },
  { value: '2 Branches', label: 'Lahore & Islamabad' },
  { value: 'Free', label: 'Delivery & installation in Lahore and Islamabad' },
];

const TrustStrip: React.FC = () => (
  <section id="why-coffee-machines-hub" className="container mx-auto px-6 md:px-12 pt-16 md:pt-24 relative" aria-labelledby="why-cmh-heading">
    <div className="text-center max-w-3xl mx-auto mb-10 md:mb-14">
      <span className="text-nomad-gold text-xs font-bold tracking-[0.3em] uppercase mb-4 block">Trusted across Pakistan</span>
      <h2 id="why-cmh-heading" className="text-3xl md:text-5xl font-serif font-bold text-nomad-black">Why Coffee Machines Hub</h2>
    </div>
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
      {STATS.map((s) => (
        <div key={s.value} className="bg-nomad-black text-nomad-paper rounded-2xl md:rounded-3xl p-5 md:p-8 text-center border border-nomad-gold/20 shadow-lg">
          <p className="font-serif text-3xl md:text-5xl text-nomad-gold font-bold mb-2 md:mb-3 leading-none">{s.value}</p>
          <p className="text-xs md:text-sm text-nomad-paper/80 leading-relaxed">{s.label}</p>
        </div>
      ))}
    </div>
    <div className="mt-10 md:mt-14 max-w-3xl mx-auto text-center">
      <h3 className="text-xl md:text-2xl font-serif font-bold text-nomad-black mb-3">About Coffee Machines Hub</h3>
      <p className="text-gray-600 text-sm md:text-base leading-relaxed">
        For five years, Coffee Machines Hub has been a leading supplier of Italian commercial coffee machines in Lahore, and we have successfully delivered equipment to 300+ cafés and restaurants.
        We supply commercial espresso machines, automatic coffee grinders, commercial blenders and barista equipment, plus pre-owned machines that are inspected, serviced and calibrated, with free delivery and installation in Lahore and Islamabad and technical support across Pakistan.
      </p>
      <Link to="/about" className="inline-flex items-center mt-5 text-xs font-bold uppercase tracking-widest text-nomad-black border-b border-nomad-gold pb-1 hover:text-nomad-gold transition-colors">
        More about us <ArrowRight size={14} className="ml-2" />
      </Link>
    </div>
  </section>
);

export default TrustStrip;
