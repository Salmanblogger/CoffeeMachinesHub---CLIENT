import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, MapPin, MessageCircle } from 'lucide-react';
import { useSeo, breadcrumbLd, faqLd } from '../utils/seo';
import {
  ACADEMY_PAGE,
  ACADEMY_FACTS,
  ACADEMY_COURSE_POINTS,
  ACADEMY_DAYS,
  ACADEMY_AUDIENCE,
  ACADEMY_INCLUDED,
  ACADEMY_FAQS,
} from '../data/growthPages';

const PAGE = ACADEMY_PAGE;
const WA =
  'https://wa.me/923104811011?text=' +
  encodeURIComponent(
    'Hello Coffee Academy Pakistan, I would like to enroll in the Coffee Basic Course.\n\nRef: coffee-academy-pakistan | Enrollment'
  );

const CoffeeAcademyPakistan: React.FC = () => {
  const crumbs = [
    { name: 'Home', path: '/' },
    { name: 'Coffee Academy Pakistan', path: PAGE.path },
  ];

  useSeo({
    title: PAGE.title,
    description: PAGE.description,
    path: PAGE.path,
    jsonLd: [
      breadcrumbLd(crumbs),
      faqLd(ACADEMY_FAQS),
      {
        '@context': 'https://schema.org',
        '@type': 'EducationalOrganization',
        name: 'Coffee Academy Pakistan',
        url: 'https://www.coffeemachineshub.com/coffee-academy-pakistan',
        foundingDate: '2026',
        sameAs: ['https://www.instagram.com/thecoffeeacademy.pk'],
        telephone: '+923104811011',
        address: {
          '@type': 'PostalAddress',
          streetAddress: '189/F, P Block, Model Town Extension',
          addressLocality: 'Lahore',
          addressCountry: 'PK',
        },
        parentOrganization: { '@type': 'Store', name: 'Coffee Machines Hub', url: 'https://www.coffeemachineshub.com/' },
      },
      {
        '@context': 'https://schema.org',
        '@type': 'Course',
        name: 'Coffee Basic Course',
        description:
          '7-day hands-on course covering espresso extraction, grinder dialling, milk steaming and latte art, machine cleaning and maintenance, and café workflow and hygiene.',
        provider: {
          '@type': 'EducationalOrganization',
          name: 'Coffee Academy Pakistan',
          sameAs: 'https://www.instagram.com/thecoffeeacademy.pk',
        },
        offers: {
          '@type': 'Offer',
          price: '25000',
          priceCurrency: 'PKR',
          category: 'Paid',
          availability: 'https://schema.org/InStock',
        },
        hasCourseInstance: {
          '@type': 'CourseInstance',
          courseMode: 'onsite',
          duration: 'P7D',
          location: {
            '@type': 'Place',
            name: 'Lahore Showroom',
            address: '189/F, P Block, Model Town Extension, Lahore',
          },
        },
      },
    ],
  });

  return (
    <div className="animate-fade-in bg-nomad-paper min-h-screen">
      <div className="bg-nomad-black text-white pt-32 pb-16 md:pt-40 relative overflow-hidden">
        <img
          src="/images/cafe-equipment-bar.jpg"
          alt="Commercial espresso machine and grinders used for barista training"
          className="absolute inset-0 w-full h-full object-cover object-[42%_55%]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-nomad-black via-nomad-black/75 to-nomad-black/45" aria-hidden="true"></div>
        <div className="container mx-auto px-6 md:px-12 max-w-5xl relative z-10">
          <p className="font-sans text-nomad-gold text-[10px] md:text-xs font-bold tracking-[0.3em] uppercase mb-4">{PAGE.eyebrow}</p>
          <h1 className="font-serif font-bold text-4xl md:text-6xl leading-[0.95] mb-6">{PAGE.h1}</h1>
          <p className="text-white/80 text-base md:text-xl max-w-3xl leading-relaxed">{PAGE.intro}</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a href={WA} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-500 text-white px-6 py-3 rounded-full text-xs font-bold uppercase tracking-widest">
              <MessageCircle size={16} /> WhatsApp enrollment
            </a>
            <a href="https://www.instagram.com/thecoffeeacademy.pk" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 border border-white/30 px-6 py-3 rounded-full text-xs font-bold uppercase tracking-widest hover:border-nomad-gold hover:text-nomad-gold">
              <Instagram size={16} /> @thecoffeeacademy.pk
            </a>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 md:px-12 max-w-5xl py-16 space-y-14">
        <section className="grid sm:grid-cols-2 gap-4">
          {ACADEMY_FACTS.map((fact) => (
            <div key={fact.label} className="bg-white rounded-2xl border border-gray-100 p-5">
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-nomad-gold mb-2">{fact.label}</p>
              <p className="text-nomad-black font-medium">{fact.value}</p>
            </div>
          ))}
        </section>

        <section className="bg-white rounded-[2rem] border border-gray-100 p-6 md:p-8">
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-nomad-gold mb-3">Course overview</p>
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-nomad-black mb-3">7-day Coffee Basic Course · Rs 25,000</h2>
          <p className="text-gray-600 leading-relaxed mb-4">
            Students train on real commercial Italian espresso machines and grinders with Coffee Machines Hub in Lahore. The course covers espresso extraction, grinder dialling, milk steaming and latte art, machine cleaning and maintenance, and café workflow and hygiene.
          </p>
          <ul className="space-y-2 text-gray-600 mb-6">
            {ACADEMY_COURSE_POINTS.map((point) => (
              <li key={point} className="flex gap-3">
                <span className="mt-2 h-2 w-2 rounded-full bg-nomad-gold shrink-0" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
          <a href={WA} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-green-600 text-white px-6 py-3 rounded-full text-xs font-bold uppercase tracking-widest">
            <MessageCircle size={16} /> Ask about enrollment
          </a>
        </section>

        <section>
          <h2 className="text-2xl md:text-4xl font-serif font-bold text-nomad-black mb-6">What students learn, day by day</h2>
          <div className="grid md:grid-cols-2 gap-4">
            {ACADEMY_DAYS.map((item) => (
              <article key={item.day} className="bg-white rounded-2xl border border-gray-100 p-5">
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-nomad-gold mb-2">{item.day}</p>
                <h3 className="font-serif text-xl font-bold text-nomad-black mb-2">{item.title}</h3>
                <p className="text-gray-600 leading-relaxed">{item.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-2xl md:text-4xl font-serif font-bold text-nomad-black mb-6">Who the course is for</h2>
          <div className="grid md:grid-cols-3 gap-4">
            {ACADEMY_AUDIENCE.map((item) => (
              <article key={item.title} className="bg-white rounded-2xl border border-gray-100 p-5">
                <h3 className="font-serif text-xl font-bold text-nomad-black mb-2">{item.title}</h3>
                <p className="text-gray-600 leading-relaxed">{item.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="bg-white rounded-2xl border border-gray-100 p-6 md:p-8">
          <h2 className="text-2xl md:text-3xl font-serif font-bold text-nomad-black mb-4">What is included</h2>
          <ul className="space-y-2 text-gray-600">
            {ACADEMY_INCLUDED.map((item) => (
              <li key={item} className="flex gap-3">
                <span className="mt-2 h-2 w-2 rounded-full bg-nomad-gold shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="bg-white rounded-2xl border border-gray-100 p-6 md:p-8">
          <h2 className="text-2xl md:text-3xl font-serif font-bold text-nomad-black mb-3">Lahore Showroom, schedule and booking</h2>
          <p className="text-gray-600 flex gap-2">
            <MapPin size={18} className="text-nomad-gold shrink-0 mt-1" />
            189/F, P Block, Model Town Extension, Lahore · Open daily 11:00 AM – 11:00 PM
          </p>
          <p className="text-gray-600 mt-4 leading-relaxed">
            Course dates and daily session times are confirmed when you book. Message WhatsApp +92 310 4811011 or Instagram{' '}
            <a href="https://www.instagram.com/thecoffeeacademy.pk" target="_blank" rel="noopener noreferrer" className="text-nomad-gold underline">
              @thecoffeeacademy.pk
            </a>
            .
          </p>
          <a href={WA} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center gap-2 bg-green-600 text-white px-6 py-3 rounded-full text-xs font-bold uppercase tracking-widest">
            <MessageCircle size={16} /> Book on WhatsApp
          </a>
        </section>

        <section>
          <h2 className="text-2xl md:text-4xl font-serif font-bold text-nomad-black mb-6">Questions</h2>
          {ACADEMY_FAQS.map((f) => (
            <div key={f.question} className="border-b border-nomad-black/10 pb-5 mb-5">
              <h3 className="text-lg font-serif font-bold text-nomad-black mb-2">{f.question}</h3>
              <p className="text-gray-600 leading-relaxed">{f.answer}</p>
            </div>
          ))}
        </section>

        <p className="text-gray-600 leading-relaxed">
          After training, browse <Link to="/category/commercial-coffee-machines" className="text-nomad-gold underline">commercial coffee machines</Link>,{' '}
          <Link to="/category/grinders" className="text-nomad-gold underline">commercial grinders</Link>,{' '}
          <Link to="/cafe-setup-bundles-pakistan" className="text-nomad-gold underline">café setup bundles</Link>,{' '}
          <Link to="/cafe-setup-packages" className="text-nomad-gold underline">café setup packages</Link> and the{' '}
          <Link to="/commercial-coffee-machines-lahore" className="text-nomad-gold underline">Lahore showroom</Link>.
        </p>
      </div>
    </div>
  );
};

export default CoffeeAcademyPakistan;
