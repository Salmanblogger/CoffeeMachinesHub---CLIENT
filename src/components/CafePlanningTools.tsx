import React from 'react';
import { Link } from 'react-router-dom';
import { Calculator, ClipboardList, Package, Boxes, ArrowRight } from 'lucide-react';
import { CAFE_PLANNING_TOOLS } from '../data/cafeTools';

const ICONS = {
  calculator: Calculator,
  matcher: ClipboardList,
  packages: Package,
  bundles: Boxes,
};

const CafePlanningTools: React.FC = () => (
  <section className="bg-nomad-paper rounded-t-[3rem] md:rounded-t-[5rem] pt-20 pb-24 md:pt-28 md:pb-32 relative z-20 -mt-16">
    <div className="container mx-auto px-6 md:px-12">
      <div className="max-w-3xl mb-12 md:mb-16 fade-up-init">
        <span className="text-nomad-gold text-xs font-bold tracking-[0.3em] uppercase mb-4 block">Café Planning Tools</span>
        <h2 className="text-3xl md:text-5xl font-serif font-bold text-nomad-black leading-tight mb-4">
          Plan the bar before you buy
        </h2>
        <p className="text-gray-600 text-base md:text-lg leading-relaxed">
          Use these tools to estimate setup cost, match a machine and grinder, and compare café packages and bundles. Every machine remains Price on Request.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
        {CAFE_PLANNING_TOOLS.map((tool, idx) => {
          const Icon = ICONS[tool.icon];
          return (
            <Link
              key={tool.id}
              to={tool.href}
              className="group bg-white rounded-2xl border border-nomad-black/5 p-6 md:p-7 shadow-[0_10px_30px_rgba(0,0,0,0.04)] hover:border-nomad-gold/40 hover:shadow-[0_16px_40px_rgba(0,0,0,0.08)] transition-all fade-up-init"
              style={{ transitionDelay: `${idx * 0.08}s` }}
            >
              <div className="w-12 h-12 rounded-full bg-nomad-gold/10 text-nomad-gold flex items-center justify-center mb-5 group-hover:bg-nomad-gold group-hover:text-white transition-colors">
                <Icon size={22} />
              </div>
              <h3 className="font-serif font-bold text-xl text-nomad-black mb-2 group-hover:text-nomad-gold transition-colors">
                {tool.title}
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed mb-5">{tool.description}</p>
              <span className="inline-flex items-center text-[10px] font-bold uppercase tracking-widest text-nomad-black border-b border-nomad-gold/40 pb-1">
                Open tool <ArrowRight size={14} className="ml-2" />
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  </section>
);

export default CafePlanningTools;
