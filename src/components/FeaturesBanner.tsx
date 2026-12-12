
import React from 'react';
import { useStore } from '../context/StoreContext';
import { BRAND_LOGOS, DOMESTIC_BRANDS } from '../constants';

const FeaturesBanner: React.FC = () => {
  const { siteContent } = useStore();
  
  const commercialBrands = siteContent.home?.brands && siteContent.home.brands.length > 0 
    ? siteContent.home.brands 
    : BRAND_LOGOS;
  const domesticBrands = siteContent.home?.domesticBrands && siteContent.home.domesticBrands.length > 0 
    ? siteContent.home.domesticBrands 
    : DOMESTIC_BRANDS;

  return (
    <div className="w-full bg-nomad-paper rounded-b-[3rem] md:rounded-b-[5rem] relative z-10 pt-24 pb-32 shadow-[0_20px_60px_rgba(0,0,0,0.15)]">
      
      {/* Brands Section: commercial and domestic, shown as crawlable text */}
      <div className="mb-20 container mx-auto px-6 max-w-6xl">
          <div className="text-center mb-12">
              <h2 className="text-[10px] font-bold uppercase tracking-[0.3em] text-nomad-black/40">Coffee Machine Brands We Supply</h2>
          </div>

          <div className="grid grid-cols-1 gap-12">
              <section aria-labelledby="commercial-brands" className="text-center">
                  <h3 id="commercial-brands" className="text-xs font-bold uppercase tracking-[0.25em] text-nomad-gold mb-6">Commercial Brands</h3>
                  <ul className="flex flex-wrap justify-center gap-x-8 gap-y-3 md:gap-x-12">
                      {commercialBrands.map((brand, i) => (
                          <li key={'c' + i} className="text-xl md:text-3xl font-serif font-bold text-nomad-black/30 uppercase tracking-wider">{brand}</li>
                      ))}
                  </ul>
              </section>
              <section aria-labelledby="domestic-brands" className="text-center">
                  <h3 id="domestic-brands" className="text-xs font-bold uppercase tracking-[0.25em] text-nomad-gold mb-6">Domestic Brands</h3>
                  <ul className="flex flex-wrap justify-center gap-x-8 gap-y-3 md:gap-x-12">
                      {domesticBrands.map((brand, i) => (
                          <li key={'d' + i} className="text-xl md:text-3xl font-serif font-bold text-nomad-black/30 uppercase tracking-wider">{brand}</li>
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
