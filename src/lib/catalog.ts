import { cacheLife, cacheTag } from 'next/cache';
import type {
  CatalogSnapshot,
  StoreProduct,
  StoreProductsApiResponse,
} from '@/types/catalog';
import { getFallbackProductImage, SHOP_BASE_URL } from '@/lib/format';

function buildShopImageProbeUrl(rawUrl: string, width: 828 | 384 = 828): string {
  return `${SHOP_BASE_URL}/_next/image?url=${encodeURIComponent(rawUrl)}&w=${width}&q=75`;
}

function buildLocalShopImageUrl(rawUrl: string, width: 828 | 384 = 828): string {
  return `/api/shop-image?url=${encodeURIComponent(rawUrl)}&w=${width}`;
}

/**
 * Resolves a healthy image URL for an upstream product photo:
 * 1. Direct signed Contabo S3 URL if still valid.
 * 2. Cached official photo from shop.noelsdeliveries.com's image optimizer,
 *    served inline through /api/shop-image so browsers never hit ORB blocks.
 */
async function resolveHealthyRemoteImage(
  url: string | null | undefined,
): Promise<string | null> {
  if (!url) return null;

  try {
    const res = await fetch(url, {
      method: 'GET',
      headers: { Range: 'bytes=0-15' },
      signal: AbortSignal.timeout(2500),
    });
    if (res.body) {
      res.body.cancel().catch(() => {});
    }
    const contentType = res.headers.get('content-type') ?? '';
    if (res.ok && contentType.startsWith('image/')) {
      return url;
    }
  } catch {
    // Fall through to shop image cache probe.
  }

  // Some expired S3 URLs are still served from shop.noelsdeliveries.com's CDN cache.
  if (url.startsWith('https://')) {
    for (const width of [828, 384] as const) {
      const probeUrl = buildShopImageProbeUrl(url, width);
      try {
        const res = await fetch(probeUrl, {
          method: 'HEAD',
          signal: AbortSignal.timeout(2800),
        });
        const contentType = res.headers.get('content-type') ?? '';
        if (res.ok && contentType.startsWith('image/')) {
          return buildLocalShopImageUrl(url, width);
        }
      } catch {
        // Try next width or fall back to local profile photography.
      }
    }
  }

  return null;
}

async function hydrateProductMedia(product: StoreProduct): Promise<StoreProduct> {
  const localPhoto = getFallbackProductImage(product);
  const [resolvedPrimary, additionalResults] = await Promise.all([
    resolveHealthyRemoteImage(product.imageUrl),
    Promise.all(
      (product.additionalImages ?? []).map((img) => resolveHealthyRemoteImage(img)),
    ),
  ]);

  const healthyAdditional = additionalResults.filter(
    (img): img is string => Boolean(img),
  );

  const primaryImage = resolvedPrimary ?? healthyAdditional[0] ?? localPhoto;

  const fallbackExtras =
    product.category === 'Fresh Fish'
      ? [
          '/images/tilapia-platter-hero.jpg',
          '/images/tilapia-fresh-cut.jpg',
          '/images/tilapia-smoked-fried.jpg',
        ]
      : product.category === 'Speciality Products'
        ? ['/images/chicken-crispy-wings.jpg', '/images/chicken-raw-kienyeji.jpg']
        : ['/images/farm-indigenous-greens.jpg'];

  return {
    ...product,
    imageUrl: primaryImage,
    additionalImages:
      healthyAdditional.length > 0
        ? healthyAdditional
        : fallbackExtras.filter((img) => img !== primaryImage),
  };
}

const STORE_FETCH_HEADERS = {
  Accept: 'application/json',
  'Accept-Language': 'en-KE,en;q=0.9',
  'User-Agent':
    'Mozilla/5.0 (compatible; NoelsFishDelivery/1.0; +https://www.noelsdeliveries.com)',
};

/**
 * Fetches the full product catalogue from shop.noelsdeliveries.com
 * and caches it via Next.js 16 Cache Components (`'use cache'`).
 */
export async function getCatalog(): Promise<CatalogSnapshot> {
  'use cache';
  cacheLife('minutes');
  cacheTag('noels-catalog');

  const collected: StoreProduct[] = [];
  let cursor: string | null = null;
  let total = 0;

  try {
    for (let pageIndex = 0; pageIndex < 10; pageIndex++) {
      const url = new URL(`${SHOP_BASE_URL}/api/store/products`);
      if (cursor) {
        url.searchParams.set('cursor', cursor);
      }

      const response = await fetch(url.toString(), {
        headers: STORE_FETCH_HEADERS,
        signal: AbortSignal.timeout(8000),
      });

      if (!response.ok) {
        throw new Error(`Catalogue returned status ${response.status}`);
      }

      const data = (await response.json()) as StoreProductsApiResponse;
      if (Array.isArray(data.products)) {
        collected.push(...data.products);
      }
      total = data.pagination?.total ?? collected.length;
      cursor = data.pagination?.nextCursor ?? null;

      if (!cursor) {
        break;
      }
    }

    // Verify each product's upstream image individually in parallel so working
    // official shop photos display directly while expired signatures fall back cleanly.
    const hydrated = await Promise.all(
      collected.map((item) => hydrateProductMedia(item)),
    );

    const categoryMap = new Map<string, number>();
    for (const item of hydrated) {
      const categoryName = item.category?.trim() || 'Other Products';
      categoryMap.set(categoryName, (categoryMap.get(categoryName) ?? 0) + 1);
    }

    const categories = Array.from(categoryMap.entries())
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));

    return {
      products: hydrated,
      categories,
      total: total || hydrated.length,
      syncedAt: new Date().toISOString(),
      error: null,
    };
  } catch (err) {
    // Keep upstream failures cached very briefly so recovery is immediate.
    cacheLife({ stale: 0, revalidate: 10, expire: 30 });
    return {
      products: [],
      categories: [],
      total: 0,
      syncedAt: new Date().toISOString(),
      error:
        err instanceof Error
          ? err.message
          : 'Unable to reach the shop catalogue right now.',
    };
  }
}

/**
 * Fetches a single product by slug or ID from shop.noelsdeliveries.com
 * using Next.js 16 `'use cache'` with granular tag-based invalidation.
 */
export async function getProductBySlug(slug: string): Promise<StoreProduct | null> {
  'use cache';
  cacheLife('minutes');
  cacheTag('noels-catalog', `noels-product-${slug}`);

  try {
    const response = await fetch(
      `${SHOP_BASE_URL}/api/store/products/${encodeURIComponent(slug)}`,
      {
        headers: STORE_FETCH_HEADERS,
        signal: AbortSignal.timeout(8000),
      },
    );

    if (response.status === 404) {
      return null;
    }

    if (!response.ok) {
      throw new Error(`Product feed returned status ${response.status}`);
    }

    const raw = (await response.json()) as StoreProduct;
    return await hydrateProductMedia(raw);
  } catch {
    cacheLife({ stale: 0, revalidate: 10, expire: 30 });
    return null;
  }
}
