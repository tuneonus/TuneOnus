export const apps = [
  {
    slug: 'paisiq',
    showcaseWidth: 1794, showcaseHeight: 876,
    name: 'PaisiQ',
    brand: 'TuneOnus',
    category: 'Personal Finance',
    icon: '/apps/paisiq/icon.webp',
    showcase: '/apps/paisiq/showcase.webp',
    socialImage: '/apps/paisiq/feature-graphic.png',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.tuneonus.paisiq',
    tagline: 'Local-first personal expense and budget tracker.',
    description: 'A personal finance tracker that keeps expense and budget data on your device, with optional reminders, export support, and multiple currencies.',
    detailsPath: '/apps/paisiq',
    privacyPath: '/privacy/paisiq',
    features: [
      { title: 'Expenses and budgets', description: 'Track personal expenses and manage budgets with financial records stored on your device.' },
      { title: 'Multiple currencies', description: 'Keep track of your finances with support for multiple currencies.' },
      { title: 'Data exports', description: 'Export your records as PDF, CSV, or JSON when you choose to save or share them.' },
      { title: 'Optional reminders', description: 'Enable local reminders and budget alerts with notification permission.' },
    ],
  },
  {
    slug: 'tunestack', showcaseWidth: 1024, showcaseHeight: 500, name: 'TuneStack', brand: 'TuneOnus', category: 'Inventory & Stock',
    icon: '/apps/tunestack/icon.png',
    showcase: '/apps/tunestack/TuneStack_Feature_Graphic_1024x500.png',
    socialImage: '/apps/tunestack/TuneStack_Feature_Graphic_1024x500.png',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.tuneonus.tunestack',
    tagline: 'Offline inventory and stock management for your business.',
    description: 'Manage products, track stock, record sales and purchases, and follow estimated profit with business records stored on your device.',
    detailsPath: '/apps/tunestack', privacyPath: '/privacy/tunestack',
    features: [
      { title: 'Product catalogue', description: 'Organise products with photos, SKUs, barcodes, categories, and prices.' },
      { title: 'Stock movements', description: 'Record stock in, stock out, and adjustments with movement history.' },
      { title: 'Sales and purchases', description: 'Record transactions, payments, and returns, and scan barcodes to find products.' },
      { title: 'Offline records', description: 'Work offline in English, Tamil, or Hindi, with backups and exports you control.' },
    ],
  },
] as const;

export type AppItem = (typeof apps)[number];
