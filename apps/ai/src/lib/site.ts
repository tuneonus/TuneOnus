export const siteConfig = {
  name: "TuneOnus AI",
  url: "https://ai.tuneonus.com",
  mainSiteUrl: "https://www.tuneonus.com",
  email: "support@tuneonus.com",
  title: "TuneOnus AI | AI Products by TuneOnus",
  description:
    "TuneOnus AI is the home of AI products built by TuneOnus, starting with OnusSync, an AI-powered business automation and customer engagement platform.",
  ogImage: "/og-image.jpg",
  ogImageWidth: 1200,
  ogImageHeight: 630,
  // Bump this when page content changes, so search engines see a fresh lastmod in the sitemap.
  lastUpdated: "2026-12-11",
} as const;

export type Product = {
  name: string;
  tagline: string;
  description: string;
  url: string;
};

// Add a new entry here when another TuneOnus AI product launches.
export const products: Product[] = [
  {
    name: "OnusSync",
    tagline: "Connect. Automate. Grow.",
    description:
      "An AI-powered business automation and customer engagement platform that connects your business tools and automates everyday work.",
    url: "https://onussync.tuneonus.com",
  },
];

export function absoluteUrl(path = "/") {
  return new URL(path, siteConfig.url).toString();
}
