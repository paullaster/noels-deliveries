import type { MetadataRoute } from 'next';
import { getCatalog } from '@/lib/catalog';
import { getSiteUrl, toAbsoluteUrl } from '@/lib/seo';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const siteUrl = getSiteUrl();
  const snapshot = await getCatalog();
  const now = new Date();

  const staticEntries: MetadataRoute.Sitemap = [
    {
      url: `${siteUrl}/`,
      lastModified: now,
      changeFrequency: 'daily',
      priority: 1,
      images: [
        toAbsoluteUrl('/images/tilapia-platter-hero.jpg'),
        toAbsoluteUrl('/images/tilapia-fresh-cut.jpg'),
        toAbsoluteUrl('/images/chicken-crispy-wings.jpg'),
        toAbsoluteUrl('/images/farm-indigenous-greens.jpg'),
      ],
    },
    {
      url: `${siteUrl}/catalogue`,
      lastModified: now,
      changeFrequency: 'daily',
      priority: 0.95,
    },
    {
      url: `${siteUrl}/services`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.85,
    },
    {
      url: `${siteUrl}/our-standard`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.75,
    },
  ];

  const categoryEntries: MetadataRoute.Sitemap = snapshot.categories.map(
    (cat) => ({
      url: `${siteUrl}/catalogue?category=${encodeURIComponent(cat.name)}`,
      lastModified: now,
      changeFrequency: 'daily',
      priority: 0.85,
    }),
  );

  const productEntries: MetadataRoute.Sitemap = snapshot.products.map(
    (product) => {
      const updated = product.updatedAt ? new Date(product.updatedAt) : now;
      const validDate = Number.isNaN(updated.getTime()) ? now : updated;
      const images = [product.imageUrl, ...(product.additionalImages ?? [])]
        .filter((img): img is string => Boolean(img))
        .map((img) => toAbsoluteUrl(img));

      return {
        url: `${siteUrl}/products/${encodeURIComponent(product.slug)}`,
        lastModified: validDate,
        changeFrequency: 'daily',
        priority: 0.9,
        ...(images.length > 0 ? { images: images.slice(0, 4) } : {}),
      };
    },
  );

  return [...staticEntries, ...categoryEntries, ...productEntries];
}
