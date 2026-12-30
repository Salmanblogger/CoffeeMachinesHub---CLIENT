// Storefront navigation helpers. Admin can still save older subcategory names;
// the public menus hide home / domestic / retired filters so the shop stays
// commercial-only.

const HIDDEN_SUBCATEGORY = /^(domestic(\s+grinders?)?|personal(\s+blenders?)?|home(\s+.*)?|drinkware|serveware|cups|mugs)$/i;

export const isHiddenStorefrontSubcategory = (label) => HIDDEN_SUBCATEGORY.test(String(label || '').trim());

export const storefrontSubcategories = (items) =>
  (items || []).filter((item) => item && !isHiddenStorefrontSubcategory(item));

export const CATEGORY_DISPLAY_LABELS = {
  Machines: 'Commercial Coffee Machines',
  'Commercial Coffee Machines': 'Commercial Coffee Machines',
  Grinders: 'Grinders',
  Blenders: 'Blenders',
  Accessories: 'Accessories',
  'Pre-Owned': 'Pre-Owned',
};

export const categoryDisplayLabel = (title) => CATEGORY_DISPLAY_LABELS[title] || title;

const HOME_PRODUCT = /\b(domestic|home espresso|home coffee machine|personal blender|for home use)\b/i;

export const isHomeOrDomesticProduct = (product) => {
  if (!product) return false;
  const hay = [product.title, product.subtitle, product.category, product.description, ...(product.tags || [])]
    .filter(Boolean)
    .join(' ');
  return HOME_PRODUCT.test(hay);
};
