// Shared Store/LocalBusiness JSON-LD for the Lahore and Islamabad showrooms.
// Reuses the department @id values from index.html so city pages, repair pages
// and the site graph describe the same local entities.
import { LAHORE_MAP_URL, ISLAMABAD_MAP_URL } from './branchMaps.js';

const SITE = 'https://www.coffeemachineshub.com';

export const SHOWROOM_HOURS = [{
  '@type': 'OpeningHoursSpecification',
  dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
  opens: '11:00',
  closes: '23:00',
}];

export const SHOWROOM_BRANCHES = {
  lahore: {
    schemaId: SITE + '/#lahore-showroom',
    name: 'Coffee Machines Hub - Lahore Showroom',
    url: SITE + '/commercial-coffee-machines-lahore',
    streetAddress: '189/F, P Block, Model Town Extension',
    addressLocality: 'Lahore',
    addressRegion: 'Punjab',
    latitude: 31.4712783,
    longitude: 74.3143421,
    hasMap: LAHORE_MAP_URL,
    areaServed: 'Lahore',
  },
  islamabad: {
    schemaId: SITE + '/#islamabad-showroom',
    name: 'Coffee Machines Hub - Islamabad Showroom',
    url: SITE + '/commercial-coffee-machines-islamabad',
    streetAddress: 'Street 2, Al Jannat Garden, Lehtrar Road',
    addressLocality: 'Islamabad',
    addressRegion: 'Islamabad Capital Territory',
    latitude: 33.6304986,
    longitude: 73.1269125,
    hasMap: ISLAMABAD_MAP_URL,
    areaServed: ['Islamabad', 'Rawalpindi'],
  },
};

export const branchCityForLanding = (id) => {
  if (id === 'lahore' || id === 'repair-lahore') return 'lahore';
  if (id === 'islamabad' || id === 'repair-islamabad') return 'islamabad';
  return null;
};

export const branchStoreLd = (city) => {
  const branch = SHOWROOM_BRANCHES[city];
  if (!branch) return null;
  return {
    '@context': 'https://schema.org',
    '@type': ['Store', 'LocalBusiness'],
    '@id': branch.schemaId,
    name: branch.name,
    url: branch.url,
    address: {
      '@type': 'PostalAddress',
      streetAddress: branch.streetAddress,
      addressLocality: branch.addressLocality,
      addressRegion: branch.addressRegion,
      addressCountry: 'PK',
    },
    telephone: '+923104811011',
    openingHoursSpecification: SHOWROOM_HOURS,
    geo: { '@type': 'GeoCoordinates', latitude: branch.latitude, longitude: branch.longitude },
    hasMap: branch.hasMap,
    areaServed: branch.areaServed,
    branchOf: { '@id': SITE + '/#store' },
  };
};
