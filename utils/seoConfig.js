// /utils/seoConfig.js
export const siteSEO = {
  siteName: 'Allied Industries Nashik',
  defaultTitle: 'Allied Industries (Nashik) — Precision CNC Machining & Tyre Mold Manufacturer',
  defaultDescription:
    'Allied Industries, MIDC Ambad Nashik — precision CNC turning, 5-axis machining, VMC, VTL, EDM tyre mold manufacturing. Exporting to UK, France, Canada & USA since 2004.',
  baseUrl: 'https://www.alliedindustries.net',
  locale: 'en_IN',
  keywords: [
    'CNC machining Nashik',
    'precision engineering India',
    'tyre mold manufacturer',
    'CNC turning components',
    '5-axis machining',
    'VMC machining',
    'precision shafts manufacturer',
    'EDM tyre molds',
    'industrial components export India',
    'MIDC Ambad Nashik manufacturing',
  ],
};

export const jsonLd = {
  organization: {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Allied Industries (Nashik)',
    url: siteSEO.baseUrl,
    logo: `${siteSEO.baseUrl}/images/logo.png`,
    foundingDate: '2004',
    founder: { '@type': 'Person', name: 'Mr. Sateesh Pol' },
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'MIDC Ambad',
      addressLocality: 'Nashik',
      addressRegion: 'Maharashtra',
      postalCode: '422010',
      addressCountry: 'IN',
    },
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: '+91-XXXXXXXXXX',
      contactType: 'customer service',
      email: 'info@alliedindustries.net',
    },
    sameAs: [],
  },
  localBusiness: {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: 'Allied Industries (Nashik)',
    description:
      'Precision CNC machining, 5-axis machining, VMC, VTL job work, EDM tyre mold manufacturing. Exporting globally since 2004.',
    url: siteSEO.baseUrl,
    telephone: '+91-XXXXXXXXXX',
    email: 'info@alliedindustries.net',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'MIDC Ambad',
      addressLocality: 'Nashik',
      addressRegion: 'Maharashtra',
      postalCode: '422010',
      addressCountry: 'IN',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: '19.9975',
      longitude: '73.7985',
    },
    openingHours: 'Mo-Sa 09:00-18:00',
  },
};
