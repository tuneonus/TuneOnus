import type { AppItem } from '@/features/products/content/apps';
import { absoluteUrl, siteConfig } from '@/shared/lib/site';

const appCategories: Record<string, string> = {
  paisiq: 'FinanceApplication',
  tunestack: 'BusinessApplication',
  onusfit: 'HealthApplication',
};

/** MobileApplication + BreadcrumbList structured data for an app detail page. */
export function appJsonLd(app: AppItem) {
  const url = absoluteUrl(app.detailsPath);
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: siteConfig.url },
        { '@type': 'ListItem', position: 2, name: 'Apps', item: absoluteUrl('/apps') },
        { '@type': 'ListItem', position: 3, name: app.name, item: url },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'MobileApplication',
      name: app.name,
      description: app.description,
      url,
      image: absoluteUrl(app.icon),
      operatingSystem: 'Android',
      applicationCategory: appCategories[app.slug] ?? 'UtilitiesApplication',
      ...(app.playStoreUrl ? { installUrl: app.playStoreUrl, downloadUrl: app.playStoreUrl } : {}),
      author: { '@id': `${siteConfig.url}/#organization` },
      publisher: { '@id': `${siteConfig.url}/#organization` },
    },
  ];
}
