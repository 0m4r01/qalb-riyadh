import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft, CheckCircle2, Phone } from 'lucide-react'
import {
  BUSINESS,
  CURTAIN_PRODUCTS,
  FAQ_ITEMS,
  FREE_SERVICES,
  GOOGLE_REVIEWS_SUMMARY,
  SOFA_PRODUCTS,
  buildWhatsAppUrl,
} from '@/lib/site-data'
import { getFaqSchema, getWebsiteSchema } from '@/lib/seo'
import { JsonLd } from '@/components/json-ld'
import { FaqAccordion } from '@/components/faq-accordion'
import { GoogleReviewsBand } from '@/components/google-reviews-band'
import { HomeServices } from '@/components/home-services'
import { WhatsAppIcon } from '@/components/whatsapp-icon'

export const metadata: Metadata = {
  alternates: {
    canonical: '/',
  },
}

export default function HomePage() {
  return (
    <div>
      <JsonLd data={[getWebsiteSchema(), getFaqSchema(FAQ_ITEMS)]} />
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-white/10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-28 -left-20 h-[560px] w-[560px] rounded-full bg-[radial-gradient(circle,rgba(210,154,140,0.16),transparent_62%)]"
        />
        <div className="qr-container relative z-10 grid items-center gap-10 py-12 lg:grid-cols-12 lg:gap-12 lg:py-20">
          <div className="qr-animate-in space-y-6 lg:col-span-6">
            <span className="qr-eyebrow">{BUSINESS.location} · خدمة جميع أحياء الرياض</span>
            <h1 className="text-[clamp(2.25rem,4.8vw,3.9rem)] font-semibold leading-[1.15] text-[#f3ecdd]">
              ستائر وكنب <br />
              <span className="text-[#e6b6a8]">على مقاس بيتك بالرياض</span>
            </h1>
            <p className="max-w-[46ch] text-base leading-relaxed text-[#cabfa6] sm:text-lg">
              ستائر الويفي، البلاك أوت، الشيفون، الرول، الزيبرا، والستائر الكهربائية الذكية مع
              تنسيق الكنب والمجالس.
            </p>

            <div className="flex items-center gap-2.5 pt-1 sm:flex-wrap sm:gap-3.5">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="qr-btn-primary flex-1 px-3 py-3 text-xs sm:flex-none sm:px-6 sm:py-3.5 sm:text-base"
              >
                <WhatsAppIcon className="h-5 w-5" />
                <span>احجز موعد قياس</span>
              </a>
              <Link href="/products" className="qr-btn-outline flex-1 px-3 py-3 text-xs sm:flex-none sm:px-6 sm:py-3.5 sm:text-base">
                <span>استكشف المنتجات</span>
                <ArrowLeft className="h-4 w-4" />
              </Link>
            </div>

            {/* <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 text-xs text-[#a99c84]">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-[#d29a8c]" />
                التنفيذ خلال 3 إلى 5 أيام عمل
              </span>
            </div> */}
          </div>

          <div className="relative lg:col-span-6">
            <div className="relative h-[440px] overflow-hidden rounded-md border border-[rgba(241,233,218,0.22)] shadow-[0_40px_90px_-40px_rgba(0,0,0,0.85)] sm:aspect-[4/3] sm:h-auto">
              <img
                src="/images/curtains/hero-living-wave.webp"
                alt="ستائر ويفي فاخرة مركبة من السقف إلى الأرض في صالة بالرياض"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Trust Bar matching template .home-trust */}
      <section className="border-b border-white/10 bg-[#221710]">
        <div className="qr-container grid grid-cols-3 gap-px bg-white/10">
          {[
            { num: '3–5 أيام', lbl: 'مدة التفصيل والتركيب' },
            { num: '5 سنوات', lbl: 'ضمان التركيب والمجرى' },
            {
              num: `${GOOGLE_REVIEWS_SUMMARY.ratingValue} ★`,
              lbl: `${GOOGLE_REVIEWS_SUMMARY.reviewCount} مراجعة على Google`,
            },
          ].map((item) => (
            <div key={item.lbl} className="bg-[#221710] px-2 py-4 text-center sm:px-4 sm:py-7">
              <div className="qr-display text-xl font-semibold leading-none text-[#f3ecdd] sm:text-3xl">
                {item.num}
              </div>
              <div className="mt-2 text-[10px] leading-snug text-[#a99c84] sm:text-xs">
                {item.lbl}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Free Services Architectural Hairline Grid */}
      <section className="qr-section-light py-10 sm:py-14 lg:py-22">
        <div className="qr-container">
          <div className="mx-auto mb-8 max-w-2xl text-center sm:mb-12">
            <span className="qr-eyebrow qr-eyebrow-light">خدماتنا المتكاملة</span>
            <h2 className="mt-2 text-2xl font-semibold text-[#0e1110] sm:text-4xl">
              خدماتنا في قلب الرياض
            </h2>
            <p className="mt-3 text-sm text-[#5a4d3a] sm:text-base">
              تجربة مريحة من لحظة اختيار العينات في منزلك وحتى الكوي بالبخار بعد التركيب دون أي
              رسوم إضافية. اضغط على أي خدمة لعرض تفاصيلها.
            </p>
          </div>

          <HomeServices services={FREE_SERVICES} />
        </div>
      </section>

      {/* Curtain Products Grid */}
      <section className="border-y border-white/10 bg-[#221710] py-16 lg:py-22">
        <div className="qr-container">
          <div className="mb-12 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="qr-eyebrow">تشكيلة الستائر</span>
              <h2 className="mt-2 text-3xl font-semibold text-[#f3ecdd] sm:text-4xl">
                منتجاتنا وأنظمة الستائر
              </h2>
              <p className="mt-2 max-w-xl text-sm text-[#a99c84] sm:text-base">
                القماش والتفصيل والإكسسوارات والتركيب والكوي بالبخار ضمن باقة واحدة متكاملة.
              </p>
            </div>
            <Link href="/products" className="qr-btn-outline px-5 py-2.5 text-sm">
              <span>عرض جميع المنتجات</span>
              <ArrowLeft className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {CURTAIN_PRODUCTS.map((product) => (
              <article
                key={product.slug}
                className="group qr-card-surface flex flex-col overflow-hidden rounded-xl"
              >
                <Link href={`/products/${product.slug}`} className="qr-media-frame block aspect-[4/3]">
                  <img
                    src={product.image}
                    alt={product.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </Link>

                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className="text-xl font-semibold text-[#f3ecdd]">
                        <Link
                          href={`/products/${product.slug}`}
                          className="transition-colors hover:text-[#e6b6a8]"
                        >
                          {product.name}
                        </Link>
                      </h3>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-[#cabfa6]">
                      {product.shortDesc}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between gap-3 border-t border-white/10 pt-4">
                    <Link
                      href={`/products/${product.slug}`}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-[#cabfa6] transition-colors hover:text-[#e6b6a8]"
                    >
                      <span>التفاصيل والمواصفات</span>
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

      {/* Sofas & Majlis Showcase Section (Alternating #160f0a surface) */}
      <section className="qr-section-light py-16 lg:py-22">
        <div className="qr-container">
          <div className="mb-12 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="qr-eyebrow qr-eyebrow-light">قسم الكنب والمجالس</span>
              <h2 className="mt-2 text-3xl font-semibold text-[#0e1110] sm:text-4xl">
                تفصيل الكنب والمجالس المتناسقة مع الستائر
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-[#5a4d3a] sm:text-base">
                نماذج متكاملة لتفصيل الكنب والمجالس بمقاسات غرفتك وألوان تتناغم مع ستائر منزلك في
                الرياض.
              </p>
            </div>
            <Link href="/products#sofas" className="qr-btn-outline qr-btn-outline-light px-5 py-2.5 text-sm">
              <span>تصفح قسم الكنب</span>
              <ArrowLeft className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {SOFA_PRODUCTS.map((sofa) => (
              <article
                key={sofa.id}
                className="group qr-card-surface qr-card-light flex flex-col overflow-hidden rounded-xl"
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
                      <span className="text-xs font-semibold text-[#9e6c55]">{sofa.category}</span>
                    </div>
                    <h3 className="mt-1 text-lg font-semibold text-[#0e1110]">
                      <Link
                        href={`/products/${sofa.slug}`}
                        className="transition-colors hover:text-[#703428]"
                      >
                        {sofa.name}
                      </Link>
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#5a4d3a]">{sofa.shortDesc}</p>
                  </div>

                  <div className="mt-5 flex items-center justify-between gap-3 border-t border-black/10 pt-4">
                    <Link
                      href={`/products/${sofa.slug}`}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-[#5a4d3a] transition-colors hover:text-[#703428]"
                    >
                      <span>التفاصيل والمواصفات</span>
                      <ArrowLeft className="h-3.5 w-3.5" />
                    </Link>
                    <a
                      href={buildWhatsAppUrl(
                        `السلام عليكم، أستفسر عن تفصيل "${sofa.name}" مع تنسيق الستائر من ${BUSINESS.name}.`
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

      {/* Craftsmanship Light Champagne Section matching .home-craft */}
      <section className="border-y border-white/10 bg-[#f1e7d0] py-16 text-[#0e1110] lg:py-22">
        <div className="qr-container grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
          <div className="aspect-[4/3] overflow-hidden rounded-lg shadow-[0_30px_60px_-30px_rgba(40,30,15,0.5)]">
            <img
              src="/images/curtains/linen-pleats-closeup.webp"
              alt="تفاصيل كسرات ستائر الويفي بنسبة وفرة قماش 3.50"
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </div>

          <div className="space-y-6">
            <span className="inline-block text-xs font-bold tracking-wider text-[#9e6c55]">
              معايير التنفيذ والتفصيل
            </span>
            <h2 className="text-3xl font-semibold text-[#0e1110] sm:text-4xl">
              دقة التفصيل من السقف إلى الأرض
            </h2>
            <p className="max-w-[52ch] text-base leading-relaxed text-[#5a4d3a]">
              نعتمد في {BUSINESS.name} مواصفات فنية دقيقة تمنح ستائرك مظهراً انسيابياً متساوياً
              وحركة صامتة تدوم لسنوات طويلة.
            </p>

            <div className="space-y-4">
              {[
                {
                  num: '01',
                  title: 'وفرة قماش 3.50 ومجرى ألمنيوم مبطن',
                  desc: 'تُفصَّل ستائر الويفي بنسبة كسرات 3.50 على مجرى ألمنيوم مبطن بالبلاستيك لضمان الهدوء والانسيابية.',
                },
                {
                  num: '02',
                  title: 'ارتفاع قياسي مع خلوص 2 سم',
                  desc: 'تركيب احترافي من السقف إلى الأرض مع ترك مسافة 2 سم عن الأرضية للحفاظ على نظافة القماش واستقامة الكسرات.',
                },
                {
                  num: '03',
                  title: 'كوي بالبخار وتدبيس مجاني وضمان 5 سنوات',
                  desc: 'بعد التركيب نقوم بالكوي بالبخار وتثبيت الكسرات مجاناً مع ضمان 5 سنوات على التركيب والسكة والإكسسوارات.',
                },
              ].map((item) => (
                <div key={item.num} className="flex items-start gap-4">
                  <span className="qr-display w-7 shrink-0 text-lg font-semibold leading-none text-[#9e6c55]">
                    {item.num}
                  </span>
                  <div>
                    <h3 className="text-base font-bold text-[#0e1110]">{item.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-[#6a5d48]">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4-Step VIP Process matching template .vip-sec */}
      <section className="border-b border-white/10 bg-gradient-to-b from-[#1a120d] to-[#160f0a] py-16 lg:py-20">
        <div className="qr-container max-w-[1080px] text-center">
          <span className="qr-eyebrow">خطوات الطلب السهلة</span>
          <h2 className="mt-2 mb-8 text-2xl font-semibold text-[#f3ecdd] sm:text-4xl">
            من اختيار العينات إلى التركيب
          </h2>

          <div className="mb-8 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                title: 'حجز الموعد',
                desc: 'تواصل معنا عبر واتساب أو اتصل على 050 644 9226 أو 053 273 9462 وأرسل موقعك في الرياض.',
              },
              {
                title: 'المقاسات والعينات مجاناً',
                desc: 'يصلك الفني بالعينات لأخذ المقاسات بدقة ومطابقة الألوان مع أثاثك وإضاءة الغرفة.',
              },
              {
                title: 'التفصيل خلال 3–5 أيام',
                desc: 'يتم تفصيل الستائر وتجهيز المجرى والإكسسوارات خلال 3 إلى 5 أيام عمل.',
              },
              {
                title: 'التركيب والكوي والدفع',
                desc: 'نركّب ونكوي بالبخار مجاناً، وتدفع عند الاستلام بعد التأكد من جودة العمل.',
              },
            ].map((s) => (
              <div
                key={s.title}
                className="relative rounded-[14px] border border-[rgba(243,234,217,0.09)] bg-[rgba(243,234,217,0.035)] px-4 py-6"
              >
                <CheckCircle2
                  aria-hidden="true"
                  className="absolute right-3 top-3 h-4 w-4 text-[#d29a8c]"
                />
                <h3 className="mt-2 text-base font-semibold text-[#f3ecdd]">{s.title}</h3>
                <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#beb3a2]">{s.desc}</p>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap justify-center gap-3">
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="qr-btn-primary px-6 py-3 text-sm"
            >
              <WhatsAppIcon className="h-4 w-4" />
              <span>احجز زيارة منزلية مجانية</span>
            </a>
            <Link href="/gallery" className="qr-btn-outline px-6 py-3 text-sm">
              شاهد أعمالنا المنفذة
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="qr-section-light py-16 lg:py-22">
        <div className="qr-container">
          <div className="mx-auto mb-10 max-w-2xl text-center">
            <span className="qr-eyebrow qr-eyebrow-light">كل ما تحتاج معرفته</span>
            <h2 className="mt-2 text-3xl font-semibold text-[#0e1110] sm:text-4xl">
              الأسئلة الشائعة
            </h2>
          </div>

          <FaqAccordion items={FAQ_ITEMS} tone="light" />
        </div>
      </section>

      {/* Google Reviews Band */}
      <GoogleReviewsBand limit={3} />

      {/* Final CTA matching .home-cta */}
      <section className="relative overflow-hidden py-18 text-center lg:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-1/3 left-1/2 h-[120%] w-4/5 -translate-x-1/2 bg-[radial-gradient(circle,rgba(210,154,140,0.16),transparent_64%)]"
        />
        <div className="qr-container relative z-10 max-w-[680px]">
          <span className="qr-eyebrow">
            {BUSINESS.location} · {BUSINESS.coverage}
          </span>
          <h2 className="mt-3 text-3xl font-semibold text-[#f3ecdd] sm:text-5xl">
            جاهز لتفصيل ستائر منزلك؟{' '}
            <span className="text-[#e6b6a8]">المقاسات والعينات علينا</span>
          </h2>
          <p className="mx-auto mt-4 max-w-[52ch] text-sm leading-relaxed text-[#a99c84] sm:text-base">
            تواصل معنا الآن لحجز موعد زيارة مجانية في أي حي بالرياض ومعاينة الأقمشة والكنب على
            الطبيعة.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="qr-btn-primary px-7 py-3.5 text-sm sm:text-base"
            >
              <WhatsAppIcon className="h-5 w-5" />
              <span>تواصل عبر واتساب ({BUSINESS.phoneDisplay})</span>
            </a>
            <a
              href={BUSINESS.telHref}
              className="qr-btn-outline px-7 py-3.5 text-sm sm:text-base"
            >
              <Phone className="h-4 w-4 text-[#d29a8c]" />
              <span>اتصال مباشر</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
