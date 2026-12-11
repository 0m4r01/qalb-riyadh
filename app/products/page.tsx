import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft, Check } from 'lucide-react'
import {
  BUSINESS,
  CURTAIN_PRODUCTS,
  SOFA_PRODUCTS,
  buildWhatsAppUrl,
} from '@/lib/site-data'
import { absoluteUrl, getBreadcrumbSchema } from '@/lib/seo'
import { JsonLd } from '@/components/json-ld'
import { WhatsAppIcon } from '@/components/whatsapp-icon'

export const metadata: Metadata = {
  title: 'المنتجات | الستائر والكنب والمجالس المفصّلة',
  description:
    'تصفح تشكيلة الستائر في مؤسسة قلب الرياض: ستائر الويفي، البلاك أوت، الشيفون، الرول، الزيبرا، المحرك الذكي، وقسم الكنب والمجالس المفصّلة في الرياض.',
  alternates: {
    canonical: '/products',
  },
  openGraph: {
    title: `المنتجات | ${BUSINESS.name}`,
    description:
      'ستائر الويفي والبلاك أوت والشيفون والرول والزيبرا والمحرك الذكي وقسم الكنب والمجالس المفصّلة في الرياض.',
    url: absoluteUrl('/products'),
    images: [{ url: '/images/curtains/wave-cream-cove.webp', alt: BUSINESS.name }],
  },
}

export default function ProductsPage() {
  const breadcrumbSchema = getBreadcrumbSchema([
    { name: 'الرئيسية', path: '/' },
    { name: 'المنتجات', path: '/products' },
  ])

  const collectionSchema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: `منتجات ${BUSINESS.name}`,
    url: absoluteUrl('/products'),
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: [...CURTAIN_PRODUCTS, ...SOFA_PRODUCTS].map((item, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        url: absoluteUrl(`/products/${item.slug}`),
        name: item.name,
      })),
    },
  }

  return (
    <div>
      <JsonLd data={[breadcrumbSchema, collectionSchema]} />
      {/* Page Header */}
      <section className="relative isolate overflow-hidden border-b border-white/10 py-14 lg:py-18">
        <div className="absolute inset-0 z-0" aria-hidden="true">
          <img
            src="/images/curtains/hero-living-wave.webp"
            alt=""
            className="h-full w-full object-cover opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#160f0a]/65 via-[#160f0a]/80 to-[#160f0a]/95" />
        </div>
        <div className="qr-container relative z-10 text-center">
          <span className="qr-eyebrow">تشكيلة {BUSINESS.name}</span>
          <h1 className="mt-2.5 text-3xl font-semibold text-[#f3ecdd] sm:text-5xl">
            الستائر والأنظمة الذكية والكنب
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-[#cabfa6] sm:text-base">
            خدماتنا شاملة القماش والتفصيل والإكسسوارات والتركيب والكوي بالبخار مجاناً.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3 text-xs">
            <a
              href="#curtains"
              className="rounded-full border border-[rgba(241,233,218,0.22)] px-4 py-2 font-medium text-[#f3ecdd] transition-colors hover:border-[#d29a8c] hover:text-[#e6b6a8]"
            >
              أنظمة الستائر ({CURTAIN_PRODUCTS.length})
            </a>
            <a
              href="#sofas"
              className="rounded-full border border-[rgba(241,233,218,0.22)] px-4 py-2 font-medium text-[#dcc7a0] transition-colors hover:border-[#d29a8c] hover:text-[#e6b6a8]"
            >
              قسم الكنب والمجالس ({SOFA_PRODUCTS.length})
            </a>
          </div>
        </div>
      </section>

      {/* Curtains Products */}
      <section id="curtains" className="qr-section-light py-14 lg:py-18">
        <div className="qr-container">
          <div className="mb-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="qr-eyebrow qr-eyebrow-light">تفصيل حسب المقاس</span>
              <h2 className="mt-1.5 text-2xl font-semibold text-[#0e1110] sm:text-3xl">
                أنظمة الستائر
              </h2>
            </div>
            <span className="text-xs text-[#5a4d3a]">
              تشمل المقاسات والعينات والتركيب والكوي بالبخار مجاناً
            </span>
          </div>

          <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {CURTAIN_PRODUCTS.map((product) => (
              <article
                key={product.slug}
                className="group qr-card-surface flex flex-col overflow-hidden rounded-xl"
              >
                <Link href={`/products/${product.slug}`} className="qr-media-frame block aspect-[4/3]">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </Link>

                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <div className="flex items-baseline justify-between gap-3">
                      <h3 className="text-xl font-semibold text-[#f3ecdd]">
                        <Link
                          href={`/products/${product.slug}`}
                          className="transition-colors hover:text-[#e6b6a8]"
                        >
                          {product.name}
                        </Link>
                      </h3>
                    </div>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#cabfa6]">
                      {product.shortDesc}
                    </p>
                    <ul className="mt-4 space-y-1.5 text-xs text-[#a99c84]">
                      {product.options.slice(0, 2).map((opt) => (
                        <li key={opt} className="flex items-start gap-2">
                          <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#d29a8c]" />
                          <span>{opt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-5 flex items-center justify-between gap-3 border-t border-white/10 pt-4">
                    <Link
                      href={`/products/${product.slug}`}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-[#cabfa6] transition-colors hover:text-[#e6b6a8]"
                    >
                      <span>عرض التفاصيل</span>
                      <ArrowLeft className="h-3.5 w-3.5" />
                    </Link>
                    <a
                      href={buildWhatsAppUrl(
                        `السلام عليكم، أستفسر عن "${product.name}" من ${BUSINESS.name}.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#703428] px-3 py-1.5 text-xs font-semibold text-[#f4ecdd]"
                    >
                      <WhatsAppIcon className="h-3.5 w-3.5" />
                      <span>اطلب عرض سعر</span>
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Sofas & Majlis Section */}
      <section id="sofas" className="border-t border-white/10 bg-[#221710] py-16 lg:py-20">
        <div className="qr-container">
          <div className="mb-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="qr-eyebrow">قسم الكنب والمجالس</span>
              <h2 className="mt-1.5 text-3xl font-semibold text-[#f3ecdd]">
                تفصيل الكنب والمجالس المتناسقة مع الستائر
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-[#a99c84]">
                كل موديل يُفصّل حسب أبعاد مساحتك مع اختيار الأقمشة والألوان ومطابقتها مع الستائر
                من نفس الكتالوج. اضغط على أي موديل لعرض المواصفات والخيارات الكاملة.
              </p>
            </div>
            <a
              href={buildWhatsAppUrl(
                `السلام عليكم، أرغب بالاستفسار عن تفصيل الكنب والمجالس وتنسيقها مع الستائر.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="qr-btn-primary px-5 py-2.5 text-sm"
            >
              <WhatsAppIcon className="h-4 w-4" />
              <span>استشارة تفصيل الكنب</span>
            </a>
          </div>

          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {SOFA_PRODUCTS.map((sofa) => (
              <article
                key={sofa.id}
                className="group qr-card-surface flex flex-col overflow-hidden rounded-xl"
              >
                <Link href={`/products/${sofa.slug}`} className="qr-media-frame block aspect-[4/3]">
                  <img
                    src={sofa.image}
                    alt={sofa.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </Link>

                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="text-xs font-semibold text-[#d29a8c]">{sofa.category}</span>
                    </div>
                    <h3 className="mt-1 text-xl font-semibold text-[#f3ecdd]">
                      <Link
                        href={`/products/${sofa.slug}`}
                        className="transition-colors hover:text-[#e6b6a8]"
                      >
                        {sofa.name}
                      </Link>
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#cabfa6]">{sofa.shortDesc}</p>
                    <ul className="mt-4 space-y-1.5 text-xs text-[#a99c84]">
                      {sofa.options.slice(0, 2).map((opt) => (
                        <li key={opt} className="flex items-start gap-2">
                          <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#d29a8c]" />
                          <span>{opt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-5 flex items-center justify-between gap-3 border-t border-white/10 pt-4">
                    <Link
                      href={`/products/${sofa.slug}`}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-[#cabfa6] transition-colors hover:text-[#e6b6a8]"
                    >
                      <span>عرض التفاصيل</span>
                      <ArrowLeft className="h-3.5 w-3.5" />
                    </Link>
                    <a
                      href={buildWhatsAppUrl(
                        `السلام عليكم، أستفسر عن "${sofa.name}" وتفصيله حسب المقاس في ${BUSINESS.name}.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#703428] px-3 py-1.5 text-xs font-semibold text-[#f4ecdd]"
                    >
                      <WhatsAppIcon className="h-3.5 w-3.5" />
                      <span>اطلب عرض سعر</span>
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
