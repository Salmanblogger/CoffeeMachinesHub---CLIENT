// Homepage Best Sellers and Essentials product ids.
// Best Sellers is an explicit machine list so it does not depend on the Admin
// category title. Live navigation currently stores "Commercial Coffee Machines"
// while catalog machines use category "Machines", which left the old filter empty.
// Essentials is limited to photographed Coffee Tools & Accessories.

export const BEST_SELLER_IDS = [
  // Existing homepage machine order (first Machines listings in the built-in catalog).
  'nuova-simonelli-appia-life',
  'la-marzocco-linea-pb-av-2-group',
  'victoria-arduino-eagle-one-2-group-steelux',
  'nuova-simonelli-appia-life-2-group-black',
  'la-marzocco-gb5-s-2-group',
  'la-marzocco-strada-s-av-2-group',
  // Requested additions. Appia Life is already first in the list above.
  'nuova-simonelli-appia-ii-2-group',
  // La Spaziale S2 stays in the catalog, but it is left out of Best Sellers until a real photo is added.
  'la-spaziale-s5-2-group',
  'la-cimbali-m39-dosatron-2-group',
  'cime-co-05-2-group',
];

export const ESSENTIALS_IDS = [
  'puqpress-q2-automatic-tamper',
  'stainless-steel-milk-pitcher',
  'bench-knock-box',
  'under-counter-knock-box',
];

export const productsByIds = (products, ids) => {
  const byId = new Map((products || []).map((p) => [p.id, p]));
  return (ids || []).map((id) => byId.get(id)).filter(Boolean);
};
