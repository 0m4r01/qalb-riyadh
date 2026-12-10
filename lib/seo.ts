import {
  BUSINESS,
  CURTAIN_PRODUCTS,
  GOOGLE_REVIEWS,
  GOOGLE_REVIEWS_SUMMARY,
  OPENING_HOURS,
  SOFA_PRODUCTS,
  type BlogArticle,
  type CurtainProduct,
  type FaqItem,
  type SofaProduct,
} from '@/lib/site-data'

export function absoluteUrl(path = '/'): string {
  const base = BUSINESS.siteUrl.replace(/\/$/, '')
  const clean = path.startsWith('/') ? path : `/${path}`
  return `${base}${clean}`
}

export function getLocalBusinessSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'FurnitureStore',
    '@id': `${BUSINESS.siteUrl}/#store`,
    name: BUSINESS.name,
    alternateName: [BUSINESS.shortName, BUSINESS.googleTitle],
    description:
      'مؤسسة قلب الرياض للستائر — تفصيل وتركيب ستائر الويفي والبلاك أوت والشيفون والرول والزيبرا والستائر الكهربائية الذكية، وتفصيل الكنب والمجالس والجلسات الخارجية في الرياض (حي الملك فهد – أسواق العويس).',
    url: BUSINESS.siteUrl,
    telephone: `+${BUSINESS.phoneIntl}`,
    image: absoluteUrl('/images/curtains/hero-living-wave.webp'),
    logo: absoluteUrl('/icon.svg'),
    priceRange: '$$',
    currenciesAccepted: 'SAR',
    paymentAccepted: 'Cash, Credit Card, Debit Card, Mada, NFC',
    areaServed: {
      '@type': 'City',
      name: 'الرياض',
      sameAs: 'https://www.wikidata.org/wiki/Q3692',
    },
    address: {
      '@type': 'PostalAddress',
      streetAddress: BUSINESS.streetAddress,
      addressLocality: BUSINESS.neighborhood,
      addressRegion: 'الرياض',
      postalCode: BUSINESS.postalCode,
      addressCountry: 'SA',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: BUSINESS.geo.lat,
      longitude: BUSINESS.geo.lng,
    },
    hasMap: BUSINESS.googleMapsProfileUrl,
    openingHoursSpecification: OPENING_HOURS.map((slot) => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: slot.schemaDays,
      opens: slot.opens,
      closes: slot.closes,
    })),
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: GOOGLE_REVIEWS_SUMMARY.ratingValue.toString(),
      reviewCount: GOOGLE_REVIEWS_SUMMARY.reviewCount.toString(),
      bestRating: '5',
      worstRating: '1',
    },
    review: GOOGLE_REVIEWS.slice(0, 3).map((r) => ({
      '@type': 'Review',
      author: {
        '@type': 'Person',
        name: r.authorLabel,
      },
      datePublished: r.publishAt,
      reviewRating: {
        '@type': 'Rating',
        ratingValue: r.stars.toString(),
        bestRating: '5',
      },
      reviewBody: r.text,
    })),
    sameAs: [BUSINESS.tiktokUrl, BUSINESS.googleMapsProfileUrl, BUSINESS.mapsUrl],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'ستائر وكنب مؤسسة قلب الرياض',
      itemListElement: [
        ...CURTAIN_PRODUCTS.map((p) => ({
          '@type': 'OfferCatalog',
          name: p.name,
          url: absoluteUrl(`/products/${p.slug}`),
        })),
        ...SOFA_PRODUCTS.map((s) => ({
          '@type': 'OfferCatalog',
          name: s.name,
          url: absoluteUrl(`/products/${s.slug}`),
        })),
      ],
    },
  }
}

export function getWebsiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${BUSINESS.siteUrl}/#website`,
    url: BUSINESS.siteUrl,
    name: BUSINESS.name,
    inLanguage: 'ar-SA',
    publisher: {
      '@id': `${BUSINESS.siteUrl}/#store`,
    },
  }
}

export function getBreadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  }
}

export function getFaqSchema(items: FaqItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  }
}

export function getProductSchema(product: CurtainProduct | SofaProduct, path: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    alternateName: product.englishName,
    description: product.description,
    image: product.gallery.map((img) => absoluteUrl(img)),
    url: absoluteUrl(path),
    brand: {
      '@type': 'Brand',
      name: BUSINESS.name,
    },
    offers: {
      '@type': 'Offer',
      availability: 'https://schema.org/MadeToOrder',
      priceCurrency: 'SAR',
      areaServed: 'الرياض',
      seller: {
        '@id': `${BUSINESS.siteUrl}/#store`,
      },
    },
  }
}

export function getArticleSchema(article: BlogArticle) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.excerpt,
    image: [absoluteUrl(article.image)],
    datePublished: article.publishedAt,
    dateModified: article.publishedAt,
    inLanguage: 'ar-SA',
    author: {
      '@type': 'Organization',
      name: BUSINESS.name,
      url: BUSINESS.siteUrl,
    },
    publisher: {
      '@type': 'Organization',
      name: BUSINESS.name,
      logo: {
        '@type': 'ImageObject',
        url: absoluteUrl('/icon.svg'),
      },
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': absoluteUrl(`/blog/${article.slug}`),
    },
  }
}
