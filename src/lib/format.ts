import type { StoreProduct } from '@/types/catalog';

const DEFAULT_SHOP_URL = 'https://shop.noelsdeliveries.com';

function normalizeBaseUrl(raw: string | undefined): string {
  const candidate = raw?.trim();
  if (!candidate) return DEFAULT_SHOP_URL;
  const withProtocol = /^https?:\/\//i.test(candidate)
    ? candidate
    : `https://${candidate}`;
  return withProtocol.replace(/\/+$/, '');
}

export const SHOP_BASE_URL = normalizeBaseUrl(process.env.NEXT_PUBLIC_SHOP_URL);

export const SHOP_HOST = (() => {
  try {
    return new URL(SHOP_BASE_URL).hostname;
  } catch {
    return 'shop.noelsdeliveries.com';
  }
})();

export const WHATSAPP_NUMBER = '254799049181';
export const COMPANY_PHONE_DISPLAY = '+254 799 049 181';
export const COMPANY_BRANCHES = [
  {
    name: 'Jogoo Road Branch',
    streetAddress: 'Nile Road, off Jogoo Road, Opp. Makadara Law Courts',
    locality: 'Nairobi',
    fullAddress: 'Nile Road, off Jogoo Road, Opp. Makadara Law Courts, Nairobi',
  },
  {
    name: 'Lavington Branch',
    streetAddress: 'Starry Park by Westfield, along Ole Dume Road, Lavington',
    locality: 'Nairobi',
    fullAddress: 'Starry Park by Westfield, along Ole Dume Road, Lavington, Nairobi',
  },
] as const;

export const COMPANY_ADDRESS =
  'Nile Road, off Jogoo Road (Opp. Makadara Law Courts) & Starry Park by Westfield, Ole Dume Road, Lavington, Nairobi';

export function formatKes(amount: number): string {
  return `KES ${new Intl.NumberFormat('en-KE', {
    maximumFractionDigits: 0,
  }).format(amount)}`;
}

export function formatProductTitle(raw: string): string {
  const cleaned = raw
    .replace(/\s{2,}/g, ' ')
    .replace(/\bblanced\b/gi, 'Blanched')
    .replace(/\bkienyenji\b/gi, 'Kienyeji')
    .replace(/\bsheveve\b/gi, 'Sheveve')
    .replace(/\bmrenda\b/gi, 'Mrenda')
    .replace(/\bobambo\b/gi, 'Obambo')
    .replace(/sardines\(Omena\)/gi, 'Sardines (Omena)')
    .trim();

  const minorWords = new Set(['with', 'and', 'of', 'in', 'for']);
  return cleaned
    .split(' ')
    .map((word, index) => {
      if (word.startsWith('(') || /\d+(kg|g)\b/i.test(word)) {
        return word;
      }
      if (index > 0 && minorWords.has(word.toLowerCase())) {
        return word.toLowerCase();
      }
      if (word.includes('-')) {
        return word
          .split('-')
          .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
          .join('-');
      }
      return word.charAt(0).toUpperCase() + word.slice(1);
    })
    .join(' ');
}

export function cleanDescription(raw: string): string {
  if (!raw) return '';
  return raw
    .replace(/^#{1,6}\s*(Packaging|Description|About product)\s*/gim, '')
    .replace(/^#{1,6}\s*/gm, '')
    .replace(/\beach\s+each\b/gi, 'each')
    .replace(/goes\s+@(\d+)/gi, 'is KES $1')
    .replace(/\bCome\s+(in|as)\b/gi, 'Comes $1')
    .replace(/\s{2,}/g, ' ')
    .replace(/\n{2,}/g, ' ')
    .trim();
}

export function getEditorialProductSummary(product: StoreProduct): string {
  const cleaned = cleanDescription(product.description);
  if (cleaned.length >= 12) {
    return cleaned;
  }

  const lower = product.name.toLowerCase();
  if (lower.includes('fillet')) {
    return 'Boneless Lake Victoria tilapia fillets, trimmed clean and vacuum-packed in a 1kg pack.';
  }
  if (lower.includes('mrenda')) {
    return 'Freshly harvested Kenyan jute mallow (Mrenda), gently blanched and sealed for quick home cooking or travel.';
  }
  if (lower.includes('sheveve')) {
    return 'Traditional pumpkin leaves (Seveve), sorted, blanched, and hygienically packed ready for the pot.';
  }
  if (lower.includes('obambo')) {
    return 'Sun-dried Lake Victoria tilapia (Obambo), traditionally cured for deep smoky richness in stews.';
  }
  if (lower.includes('kienyenji') || lower.includes('kienyeji')) {
    return 'Authentic free-range Kienyeji chicken, hygienically dressed, chilled, and sealed for full flavour.';
  }
  if (lower.includes('chilli')) {
    return 'Free-range Kienyeji chicken slow-boiled with warming chilli, ready to roast, fry, or pack for travel.';
  }
  if (lower.includes('pre boiled chicken')) {
    return 'Tender free-range Kienyeji chicken gently pre-boiled and sealed to save prep time at home or abroad.';
  }
  return `Sourced fresh, hygienically cleaned, and sealed per ${product.baseUnitName.toLowerCase()}.`;
}

export function getFallbackProductImage(product: StoreProduct): string {
  const lower = `${product.name} ${product.category}`.toLowerCase();

  if (lower.includes('mrenda') || lower.includes('sheveve') || lower.includes('farm products')) {
    return '/images/farm-indigenous-greens.jpg';
  }
  if (lower.includes('raw kienyenji') || lower.includes('raw kienyeji')) {
    return '/images/chicken-raw-kienyeji.jpg';
  }
  if (lower.includes('chicken')) {
    return '/images/chicken-crispy-wings.jpg';
  }
  if (lower.includes('fillet')) {
    return '/images/tilapia-fresh-cut.jpg';
  }
  if (lower.includes('omena') || lower.includes('obambo')) {
    return '/images/tilapia-smoked-fried.jpg';
  }
  if (lower.includes('deep fried')) {
    if (lower.includes('largest')) return '/images/tilapia-platter-hero.jpg';
    if (lower.includes('extra-large')) return '/images/tilapia-and-chicken-board.jpg';
    if (lower.includes('large')) return '/images/tilapia-smoked-fried.jpg';
    if (lower.includes('medium')) return '/images/family-dining-table.jpg';
    return '/images/tilapia-fresh-cut.jpg';
  }
  if (lower.includes('fresh whole tilapia')) {
    if (lower.includes('largest')) return '/images/tilapia-platter-hero.jpg';
    if (lower.includes('extra-large')) return '/images/tilapia-fresh-cut.jpg';
    if (lower.includes('large')) return '/images/family-dining-table.jpg';
    if (lower.includes('medium')) return '/images/tilapia-and-chicken-board.jpg';
    return '/images/tilapia-smoked-fried.jpg';
  }
  return '/images/tilapia-fresh-cut.jpg';
}

export function getPreparationStyle(product: StoreProduct): string {
  const lower = product.name.toLowerCase();
  if (lower.includes('deep fried') || lower.includes('crispy')) {
    return 'Crispy Deep-Fried';
  }
  if (lower.includes('pre boiled')) {
    return 'Pre-Boiled & Ready';
  }
  if (lower.includes('sun dried')) {
    return 'Sun-Dried';
  }
  if (lower.includes('blanced') || lower.includes('blanched')) {
    return 'Blanched Greens';
  }
  return 'Fresh & Raw';
}

export function getShopProductUrl(slug: string): string {
  return `${SHOP_BASE_URL}/product/${encodeURIComponent(slug)}`;
}

export function buildShopCheckoutHandoffUrl(
  items: ReadonlyArray<{ id: string; quantity: number }>,
): string {
  const payload = items
    .filter(
      (item) =>
        typeof item.id === 'string' &&
        item.id.length > 0 &&
        Number.isFinite(item.quantity) &&
        item.quantity > 0,
    )
    .slice(0, 100)
    .map((item) => ({ id: item.id, quantity: Math.floor(item.quantity) }));

  if (payload.length === 0) {
    return `${SHOP_BASE_URL}/checkout`;
  }

  return `${SHOP_BASE_URL}/checkout?handoff=${encodeURIComponent(
    JSON.stringify(payload),
  )}`;
}

export function buildWhatsAppOrderUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
