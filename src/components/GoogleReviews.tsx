import React from 'react';

const GOOGLE_REVIEWS_URL =
  'https://www.google.com/maps/place/Coffee+Machines+Hub/@31.4715847,74.3094049,17z/data=!4m15!1m8!3m7!1s0x391904003640a861:0x1aa1d6872b037ac7!2s189F,+Model+Town+Extension+Block+P+Road,+Lahore,+54700,+Pakistan!3b1!8m2!3d31.4715802!4d74.3142758!16s%2Fg%2F11pysc75c9!3m5!1s0x391907000f725d23:0xac5ce7dc76d9a8b4!8m2!3d31.4712783!4d74.3143421!16s%2Fg%2F11xyjk0dgv';

const REVIEWS = [
  {
    name: 'Muhammad Samran',
    quote: 'The services of yours is too good. The staff is cooperative and i really appreciate it!',
  },
  {
    name: 'Maan Ali',
    quote: 'Good stock of coffee machines and cafe equipment in Lahore and Islamabad.',
  },
  {
    name: 'Moazzam Ali',
    quote: 'I had Best experience with coffee machines hub',
  },
  {
    name: 'Aoun Qaiser',
    quote: 'Best Coffee machines dealer ❤️',
  },
  {
    name: 'Sufian Zafar',
    quote: 'Best coffee machines for cafes',
  },
];

const GoogleG: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
    <path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.2-2.27H12v4.3h6.46a5.52 5.52 0 0 1-2.4 3.62v3h3.88c2.27-2.09 3.55-5.17 3.55-8.65Z" />
    <path fill="#34A853" d="M12 24c3.24 0 5.96-1.07 7.95-2.91l-3.88-3c-1.08.72-2.47 1.15-4.07 1.15-3.13 0-5.78-2.11-6.73-4.96H1.27v3.09A12 12 0 0 0 12 24Z" />
    <path fill="#FBBC05" d="M5.27 14.28A7.2 7.2 0 0 1 4.89 12c0-.79.14-1.56.38-2.28V6.63H1.27A12 12 0 0 0 0 12c0 1.94.46 3.77 1.27 5.37l4-3.09Z" />
    <path fill="#EA4335" d="M12 4.75c1.76 0 3.34.6 4.59 1.79l3.44-3.44C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.69 1.27 6.63l4 3.09C6.22 6.86 8.87 4.75 12 4.75Z" />
  </svg>
);

const GoogleReviews: React.FC = () => (
  <section
    id="google-reviews"
    className="bg-white rounded-t-[3rem] md:rounded-t-[5rem] pt-20 pb-20 md:pt-28 md:pb-28 shadow-[0_-20px_40px_rgba(0,0,0,0.05)] relative z-30 -mt-10"
    aria-labelledby="google-reviews-heading"
  >
    <div className="container mx-auto px-6 md:px-12">
      <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16 fade-up-init">
        <h2 id="google-reviews-heading" className="text-3xl md:text-5xl lg:text-6xl font-serif font-bold text-nomad-black leading-tight">
          What Our Customers Say.
        </h2>
        <p className="mt-5 inline-flex items-center gap-2 rounded-full border border-nomad-gold/25 bg-nomad-paper px-4 py-2 text-[11px] md:text-xs font-bold uppercase tracking-[0.16em] text-nomad-black">
          <GoogleG className="h-4 w-4" />
          <span>4.7 ★ on Google · 30 ratings</span>
        </p>
      </div>

      <div className="flex flex-wrap justify-center gap-5 md:gap-6">
        {REVIEWS.map((review, idx) => (
          <figure
            key={review.name}
            className="fade-up-init w-full md:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)] bg-nomad-paper rounded-2xl md:rounded-3xl p-6 md:p-7 border border-nomad-black/5 shadow-[0_10px_30px_rgba(59,38,27,0.05)] flex flex-col"
            style={{ transitionDelay: `${idx * 0.08}s` }}
          >
            <figcaption className="flex items-start justify-between gap-3">
              <div>
                <p className="text-sm md:text-base font-bold text-nomad-black">{review.name}</p>
                <p className="mt-1 inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-nomad-gold">
                  <GoogleG className="h-3.5 w-3.5" />
                  Google Review
                </p>
              </div>
            </figcaption>
            <blockquote className="mt-4 pt-4 border-t border-nomad-black/10 text-sm md:text-[0.95rem] text-gray-600 leading-relaxed">
              “{review.quote}”
            </blockquote>
          </figure>
        ))}
      </div>

      <div className="mt-12 md:mt-14 text-center">
        <a
          href={GOOGLE_REVIEWS_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center px-8 py-3.5 bg-nomad-gold text-white rounded-full text-[10px] md:text-xs font-bold uppercase tracking-[0.18em] hover:bg-nomad-black transition-colors"
        >
          Read All Reviews on Google
        </a>
      </div>
    </div>
  </section>
);

export default GoogleReviews;
