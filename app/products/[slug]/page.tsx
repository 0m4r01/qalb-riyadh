import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, CalendarCheck, Check, ChevronLeft, ShieldCheck } from 'lucide-react'
import {
  BUSINESS,
  CURTAIN_PRODUCTS,
  SOFA_PRODUCTS,
  buildWhatsAppUrl,
} from '@/lib/site-data'
import { absoluteUrl, getBreadcrumbSchema, getProductSchema } from '@/lib/seo'
import { JsonLd } from '@/components/json-ld'
import { ProductGallery } from '@/components/product-gallery'
import { WhatsAppIcon } from '@/components/whatsapp-icon'

export function generateStaticParams() {
  return [
    ...CURTAIN_PRODUCTS.map((p) => ({ slug: p.slug })),
    ...SOFA_PRODUCTS.map((s) => ({ slug: s.slug })),
  ]
}

function findProductBySlug(slug: string) {
  const curtain = CURTAIN_PRODUCTS.find((p) => p.slug === slug)
  if (curtain) return { kind: 'curtain' as const, item: curtain }
  const sofa = SOFA_PRODUCTS.find((s) => s.slug === slug)
  if (sofa) return { kind: 'sofa' as const, item: sofa }
  return null
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const match = findProductBySlug(slug)
  if (!match) return { title: 'المنتج غير موجود' }
  const canonicalPath = `/products/${match.item.slug}`
  return {
    title: `${match.item.name} (${match.item.englishName})`,
    description: match.item.description,
    alternates: {
      canonical: canonicalPath,
    },
    openGraph: {
      title: `${match.item.name} | ${BUSINESS.name}`,
      description: match.item.description,
      url: absoluteUrl(canonicalPath),
      images: [{ url: match.item.image, alt: match.item.name }],
    },
  }
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const match = findProductBySlug(slug)
  if (!match) notFound()

  const isSofa = match.kind === 'sofa'
  const product = match.item
  const related = isSofa
    ? SOFA_PRODUCTS.filter((s) => s.slug !== product.slug).slice(0, 3)
    : CURTAIN_PRODUCTS.filter((p) => p.slug !== product.slug).slice(0, 3)

  const whatsappMsg = isSofa
    ? `السلام عليكم، أرغب بالاستفسار عن تفصيل "${product.name}" وتنسيق الأقمشة والستائر وحجز موعد قياس مجاني من ${BUSINESS.name}.`
    : `السلام عليكم، أرغب بطلب تفصيل "${product.name}" وحجز موعد لأخذ المقاسات وتوصيل العينات مجاناً من ${BUSINESS.name}.`

  const breadcrumbItems = isSofa
    ? [
        { name: 'الرئيسية', path: '/' },
        { name: 'المنتجات', path: '/products' },
        { name: 'قسم الكنب والمجالس', path: '/products#sofas' },
        { name: product.name, path: `/products/${product.slug}` },
      ]
    : [
        { name: 'الرئيسية', path: '/' },
        { name: 'المنتجات', path: '/products' },
        { name: product.name, path: `/products/${product.slug}` },
      ]

  return (
    <div>
      <JsonLd
        data={[
          getBreadcrumbSchema(breadcrumbItems),
          getProductSchema(product, `/products/${product.slug}`),
        ]}
      />
      {/* Editorial Breadcrumb Bar matching template .crumbs */}
      <div className="border-b border-white/10">
        <nav
          aria-label="مسار التنقل"
          className="qr-container flex flex-wrap items-center gap-2 py-4 text-xs text-[#a99c84]"
        >
          <Link href="/" className="transition-colors hover:text-[#d29a8c]">
            الرئيسية
          </Link>
          <ChevronLeft className="h-3.5 w-3.5 opacity-45" />
          <Link href="/products" className="transition-colors hover:text-[#d29a8c]">
            المنتجات
          </Link>
          {isSofa && (
            <>
              <ChevronLeft className="h-3.5 w-3.5 opacity-45" />
              <Link href="/products#sofas" className="transition-colors hover:text-[#d29a8c]">
                قسم الكنب والمجالس
              </Link>
            </>
          )}
          <ChevronLeft className="h-3.5 w-3.5 opacity-45" />
          <span className="text-[#cabfa6]">{product.name}</span>
        </nav>
      </div>

      <div className="qr-section-light py-10 lg:py-14">
        <div className="qr-container">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <ProductGallery images={product.gallery} title={product.name} />
            </div>

            <div className="space-y-7 lg:col-span-6">
              <div>
                <div className="flex flex-wrap items-center gap-3">
                  {'category' in product && isSofa && (
                    <span className="rounded-full border border-black/15 px-3 py-0.5 text-[11px] font-medium text-[#703428]">
                      {product.category}
                    </span>
                  )}
                </div>
                <h1 className="mt-3 text-3xl font-semibold leading-tight text-[#0e1110] sm:text-4xl">
                  {product.name}
                </h1>
                <p className="mt-4 text-base leading-relaxed text-[#5a4d3a]">
                  {product.description}
                </p>
              </div>

              <div>
                <h2 className="mb-3 text-lg font-semibold text-[#0e1110]">
                  {isSofa ? 'خيارات التفصيل والتخصيص' : 'الخيارات المتاحة'}
                </h2>
                <ul className="space-y-2.5">
                  {product.options.map((opt) => (
                    <li key={opt} className="flex items-start gap-2.5 text-sm text-[#5a4d3a]">
                      <Check className="mt-1 h-4 w-4 shrink-0 text-[#9e6c55]" />
                      <span>{opt}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h2 className="mb-3 text-lg font-semibold text-[#0e1110]">المواصفات التفصيلية</h2>
                <div className="divide-y divide-black/10 border-y border-black/12">
                  {product.specs.map((spec) => (
                    <div
                      key={spec.label}
                      className="grid gap-1 py-3 text-sm sm:grid-cols-[170px_1fr] sm:items-baseline sm:gap-4"
                    >
                      <span className="font-semibold text-[#703428]">{spec.label}</span>
                      <span className="text-[#5a4d3a]">{spec.value}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-1">
                <a
                  href={buildWhatsAppUrl(whatsappMsg)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="qr-btn-primary flex-1 px-6 py-3.5 text-sm"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  <span>{isSofa ? 'اطلب عرض سعر عبر واتساب' : 'اطلب عبر واتساب'}</span>
                </a>
                <Link href="/contact" className="qr-btn-outline qr-btn-outline-light px-6 py-3.5 text-sm">
                  <CalendarCheck className="h-4 w-4 text-[#9e6c55]" />
                  <span>احجز موعد قياس</span>
                </Link>
              </div>

              <div className="flex items-start gap-3 border-t border-black/10 pt-4 text-xs leading-relaxed text-[#6a5d48]">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#9e6c55]" />
                <span>
                  {isSofa
                    ? 'أخذ المقاسات وتوصيل كتالوج الأقمشة مجاناً في جميع أحياء الرياض · إمكانية تنسيق الكنب مع الستائر في نفس الموعد.'
                    : 'أخذ المقاسات والعينات والتركيب والكوي بالبخار مجاناً · تنفيذ خلال 3–5 أيام عمل · ضمان 5 سنوات والدفع عند الاستلام.'}
                </span>
              </div>
            </div>
          </div>

          {/* Related Products */}
          <section className="mt-16 border-t border-black/10 pt-12">
            <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
              <div>
                <span className="qr-eyebrow qr-eyebrow-light">
                  {isSofa ? 'قسم الكنب والمجالس' : 'تشكيلة الستائر'}
                </span>
                <h2 className="mt-1 text-2xl font-semibold text-[#0e1110] sm:text-3xl">
                  {isSofa ? 'موديلات كنب ومجالس أخرى' : 'أنظمة ستائر أخرى قد تهمك'}
                </h2>
              </div>
              <Link
                href={isSofa ? '/products#sofas' : '/products'}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#703428] transition-colors hover:text-[#9e6c55]"
              >
                <span>عرض الكل</span>
                <ArrowLeft className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="grid gap-6 sm:grid-cols-3">
              {related.map((item) => (
                <article
                  key={item.slug}
                  className="group qr-card-surface flex flex-col overflow-hidden rounded-xl"
                >
                  <Link href={`/products/${item.slug}`} className="qr-media-frame block aspect-[4/3]">
                    <img
                      src={item.image}
                      alt={item.name}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </Link>
                  <div className="flex flex-1 flex-col justify-between gap-3 p-4">
                    <div>
                      <span className="text-[11px] font-medium text-[#a99c84]">
                      </span>
                      <h3 className="mt-0.5 text-lg font-semibold text-[#f3ecdd]">{item.name}</h3>
                    </div>
                    <div className="flex items-center justify-between border-t border-white/10 pt-3">
                      <Link
                        href={`/products/${item.slug}`}
                        className="inline-flex items-center gap-1 text-xs text-[#cabfa6] transition-colors hover:text-[#e6b6a8]"
                      >
                        <span>عرض التفاصيل</span>
                        <ArrowLeft className="h-3.5 w-3.5" />
                      </Link>
                      <a
                        href={buildWhatsAppUrl(
                          `السلام عليكم، أستفسر عن "${item.name}" من ${BUSINESS.name}.`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 px-3 py-1.5 text-xs font-semibold text-[#e6b6a8] transition-colors hover:border-[#d29a8c] hover:bg-[#703428] hover:text-[#f4ecdd]"
                      >
                        <WhatsAppIcon className="h-3.5 w-3.5" />
                        <span>استفسر</span>
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}
