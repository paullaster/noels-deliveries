import type {
  CatalogSnapshot,
  StoreProduct,
  StoreProductsApiResponse,
} from '@/types/catalog';
import { getFallbackProductImage, SHOP_BASE_URL } from '@/lib/format';

/**
 * Browser-side fallback loader for the public CORS-enabled catalogue API.
 * Only invoked when server-side rendering receives an empty result
 * (e.g. if a CDN firewall blocks serverless data-center IPs with 403).
 */
export async function fetchCatalogFromBrowser(): Promise<CatalogSnapshot> {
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
        headers: { Accept: 'application/json' },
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

    const hydrated = collected.map((product) => ({
      ...product,
      imageUrl: product.imageUrl || getFallbackProductImage(product),
    }));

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

export async function fetchProductFromBrowser(
  slug: string,
): Promise<StoreProduct | null> {
  try {
    const response = await fetch(
      `${SHOP_BASE_URL}/api/store/products/${encodeURIComponent(slug)}`,
      { headers: { Accept: 'application/json' } },
    );
    if (!response.ok) {
      return null;
    }
    const raw = (await response.json()) as StoreProduct;
    return {
      ...raw,
      imageUrl: raw.imageUrl || getFallbackProductImage(raw),
    };
  } catch {
    return null;
  }
}
