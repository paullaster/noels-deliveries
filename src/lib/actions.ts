'use server';

import { updateTag } from 'next/cache';

/**
 * Purges and refreshes the cached shop.noelsdeliveries.com catalogue
 * across Server Components.
 */
export async function refreshCatalogAction(): Promise<{ refreshedAt: string }> {
  updateTag('noels-catalog');
  return { refreshedAt: new Date().toISOString() };
}
