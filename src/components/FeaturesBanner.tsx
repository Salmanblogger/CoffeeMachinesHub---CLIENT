import React from 'react';
import { Link } from 'react-router-dom';
import { SUPPLIED_BRANDS } from '../constants';

const FeaturesBanner: React.FC = () => {
  return (
    <div className="w-full bg-nomad-paper rounded-b-[3rem] md:rounded-b-[5rem] relative z-10 pt-24 pb-32 shadow-[0_20px_60px_rgba(0,0,0,0.15)]">
      
      {/* Brands Section: official logos, self-hosted */}
      <div className="mb-20 container mx-auto px-6 max-w-6xl">
          <div className="text-center mb-12">
              <h2 className="text-[10px] font-bold uppercase tracking-[0.3em] text-nomad-black/40">Commercial Coffee Machine Brands We Supply</h2>
          </div>

          <div className="grid grid-cols-1 gap-12">
              <section aria-labelledby="commercial-brands" className="text-center">
                  <h3 id="commercial-brands" className="text-xs font-bold uppercase tracking-[0.25em] text-nomad-gold mb-8">Commercial Brands</h3>
                  <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-x-4 gap-y-8 md:gap-x-8 md:gap-y-10 items-center justify-items-center">
                      {SUPPLIED_BRANDS.map(brand => (
                          <li key={brand.name} className="w-full flex items-center justify-center">
                              <Link
                                to={brand.href}
                                className={`flex h-14 md:h-16 w-full max-w-[11rem] items-center justify-center rounded-2xl px-3 transition-opacity duration-300 hover:opacity-100 ${brand.darkTile ? 'bg-nomad-black' : 'opacity-90'}`}
                                aria-label={`${brand.name} logo`}
                              >
                                  <img
                                    src={brand.logo}
                                    alt={`${brand.name} logo`}
                                    width={180}
                                    height={56}
                                    className="max-h-10 md:max-h-12 w-auto max-w-full object-contain"
                                    loading="lazy"
                                  />
                              </Link>
                          </li>
                      ))}
                  </ul>
              </section>
          </div>
      </div>

      <div className="container mx-auto px-6 max-w-6xl">
        <div className="flex flex-col md:flex-row justify-center items-center text-center divide-y md:divide-y-0 md:divide-x divide-nomad-black/10 gap-8 md:gap-0">
          
          <div className="w-full md:w-1/3 px-4 md:px-12 flex flex-col items-center justify-center pt-8 md:pt-0 pb-8 md:pb-0 first:pt-0 last:pb-0">
            <span className="text-lg md:text-xl font-medium tracking-wide text-nomad-black font-sans">
                Expert Technical Support
            </span>
          </div>

          <div className="w-full md:w-1/3 px-4 md:px-12 flex flex-col items-center justify-center pt-8 md:pt-0 pb-8 md:pb-0">
             <span className="text-lg md:text-xl font-medium tracking-wide text-nomad-black font-sans">
                Free Delivery &amp; Installation in Lahore &amp; Islamabad
             </span>
          </div>

          <div className="w-full md:w-1/3 px-4 md:px-12 flex flex-col items-center justify-center pt-8 md:pt-0 pb-8 md:pb-0 last:pb-0">
             <span className="text-lg md:text-xl font-medium tracking-wide text-nomad-black font-sans">
                One-Stop Shop for Coffee Machines
             </span>
          </div>

        </div>
      </div>
    </div>
  );
};

export default FeaturesBanner;
