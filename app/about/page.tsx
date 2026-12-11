import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft, Check, Clock, MapPin, Phone, ShieldCheck } from 'lucide-react'
import {
  BUSINESS,
  GOOGLE_REVIEWS_SUMMARY,
  OPENING_HOURS,
  STORE_FEATURES,
  buildWhatsAppUrl,
} from '@/lib/site-data'
import { absoluteUrl, getBreadcrumbSchema } from '@/lib/seo'
import { JsonLd } from '@/components/json-ld'
import { GoogleReviewsBand } from '@/components/google-reviews-band'
import { WhatsAppIcon } from '@/components/whatsapp-icon'

export const metadata: Metadata = {
  title: 'من نحن | قصة مؤسسة قلب الرياض للستائر والكنب',
  description:
    'تعرف على مؤسسة قلب الرياض للستائر في حي الملك فهد – أسواق العويس بالرياض. متخصصون في تفصيل ستائر الويفي والبلاك أوت والكنب والجلسات الخارجية بخبرة موثوقة وتقييم 4.2 من 256 مراجعة.',
  alternates: {
    canonical: '/about',
  },
  openGraph: {
    title: `من نحن | ${BUSINESS.name}`,
    description:
      'تفصيل ستائر الويفي والبلاك أوت والكنب والمجالس والجلسات الخارجية في الرياض – أسواق العويس مع مقاسات وعينات وتركيب مجاني.',
    url: absoluteUrl('/about'),
    images: [{ url: '/images/sofas/majlis-double-height.webp', alt: BUSINESS.name }],
  },
}

export default function AboutPage() {
  const breadcrumbSchema = getBreadcrumbSchema([
    { name: 'الرئيسية', path: '/' },
    { name: 'من نحن', path: '/about' },
  ])

  const aboutSchema = {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    name: `من نحن — ${BUSINESS.name}`,
    url: absoluteUrl('/about'),
    inLanguage: 'ar-SA',
    mainEntity: {
      '@id': `${BUSINESS.siteUrl}/#store`,
    },
  }

  return (
    <div>
      <JsonLd data={[breadcrumbSchema, aboutSchema]} />

      {/* Breadcrumb Bar */}
      <div className="border-b border-white/10">
        <nav
          aria-label="مسار التنقل"
          className="qr-container flex items-center gap-2 py-4 text-xs text-[#a99c84]"
        >
          <Link href="/" className="transition-colors hover:text-[#d29a8c]">
            الرئيسية
          </Link>
          <span className="opacity-45">/</span>
          <span className="text-[#cabfa6]">من نحن</span>
        </nav>
      </div>

      {/* Editorial Hero */}
      <section className="relative overflow-hidden border-b border-white/10 py-20 text-center lg:py-28">
        <div className="absolute inset-0 z-0">
          <img
            src="/images/sofas/majlis-double-height.webp"
            alt={`معرض وتنفيذ ${BUSINESS.name} للستائر والكنب في الرياض`}
            className="h-full w-full object-cover opacity-190"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#160f0a]/65 via-[#160f0a]/75 to-[#160f0a]/95" />
        </div>

        <div className="qr-container relative z-10 max-w-3xl">
          <span className="qr-eyebrow">{BUSINESS.location}</span>
          <h1 className="mt-3 text-4xl font-semibold leading-tight text-[#f3ecdd] sm:text-5xl lg:text-6xl">
            حرفية التفصيل وأناقة المساحات <span className="text-[#e6b6a8]">في الرياض</span>
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[#cabfa6] sm:text-lg">
            في {BUSINESS.name} نجمع بين دقة تفصيل ستائر الويفي والبلاك أوت والأنظمة الذكية، وبين
            تفصيل الكنب والمجالس والجلسات الخارجية لتتكامل تفاصيل منزلك في زيارة واحدة.
          </p>
        </div>
      </section>

      {/* 4-Column Value Props Hairline Strip */}
      <section className="border-b border-white/10 bg-[#221710]">
        <div className="qr-container grid grid-cols-2 gap-px bg-white/10 sm:grid-cols-4">
          {[
            {
              num: `${GOOGLE_REVIEWS_SUMMARY.ratingValue} ★`,
              lbl: `${GOOGLE_REVIEWS_SUMMARY.reviewCount} مراجعة على Google`,
            },
            { num: `${BUSINESS.warrantyYears} سنوات`, lbl: 'ضمان التركيب والمجرى' },
            { num: '3–5 أيام', lbl: 'مدة التفصيل والتركيب' },
            { num: 'مجاناً', lbl: 'المقاسات والعينات والتركيب' },
          ].map((stat) => (
            <div key={stat.lbl} className="bg-[#221710] px-4 py-8 text-center">
              <div className="qr-display text-3xl font-semibold leading-none text-[#dcc7a0] sm:text-4xl">
                {stat.num}
              </div>
              <div className="mt-2 text-xs text-[#a99c84]">{stat.lbl}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Story Section */}
      <section className="qr-section-light py-16 lg:py-24">
        <div className="qr-container grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="aspect-[4/3] overflow-hidden rounded-xl border border-white/12 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.75)]">
            <img
              src="/images/curtains/wave-cream-cove.webp"
              alt="تنفيذ ستائر ويفي من السقف إلى الأرض — مؤسسة قلب الرياض للستائر"
              className="h-full w-full object-cover"
            />
          </div>

          <div className="space-y-5">
            <span className="qr-eyebrow qr-eyebrow-light">قصتنا ومنهج عملنا</span>
            <h2 className="text-3xl font-semibold leading-snug text-[#0e1110] sm:text-4xl">
              من أسواق العويس إلى جميع أحياء الرياض
            </h2>
            <p className="text-base leading-relaxed text-[#5a4d3a]">
              انطلقنا من مقرنا في <strong>أسواق العويس بحي الملك فهد</strong> في الرياض لنقدم تجربة
              تفصيل مريحة وواضحة بعيداً عن التخمين أو المفاجآت. سواء كنت تجهز صالة معيشة، غرفة
              نوم، مجلس ضيوف، أو جلسة خارجية، يزورك فريقنا المختص ومعه كتالوج الأقمشة والدرجات
              لتعاينها تحت إضاءة منزلك الحقيقية.
            </p>
            <p className="text-base leading-relaxed text-[#5a4d3a]">
              نلتزم بمواصفات تنفيذ ثابتة: وفرة قماش 3.50 لستائر الويفي، مجرى ألمنيوم مبطن لحركة
              صامتة، تركيب من السقف إلى الأرض مع ترك 2 سم عن الأرضية، ثم الكوي بالبخار والتدبيس
              مجاناً بعد التركيب مع خيار الدفع عند الاستلام.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link href="/products" className="qr-btn-outline qr-btn-outline-light px-5 py-3 text-sm">
                <span>استكشف الستائر والكنب</span>
                <ArrowLeft className="h-4 w-4" />
              </Link>
              <Link href="/contact" className="qr-btn-primary px-5 py-3 text-sm">
                <span>احجز موعد قياس</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 3 Pillars Section */}
      <section className="border-y border-white/10 bg-[#221710] py-16 lg:py-22">
        <div className="qr-container">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <span className="qr-eyebrow">ما يميزنا</span>
            <h2 className="mt-2 text-3xl font-semibold text-[#f3ecdd] sm:text-4xl">
              ثلاث ركائز في كل طلب
            </h2>
          </div>

          <div className="grid gap-px overflow-hidden rounded-xl border border-white/10 bg-white/10 lg:grid-cols-3">
            {[
              {
                num: '01',
                title: 'خامات ومجاري مختارة بعناية',
                desc: 'أقمشة كتان وبلاك أوت وشيفون وبوكلية ومخمل ثابتة اللون، مع مجرى ألمنيوم مبطن بالبلاستيك وخيارات محرك ذكي للويفي والرول.',
              },
              {
                num: '02',
                title: 'سرعة في التنفيذ ودقة بالمواعيد',
                desc: 'ننجز التفصيل والتركيب خلال 3 إلى 5 أيام عمل، مع متابعة مباشرة من فريقنا لضمان استلامك بالضبط كما اتفقنا.',
              },
              {
                num: '03',
                title: 'شفافية تامة وضمان 5 سنوات',
                desc: 'معاينة وأخذ مقاسات وتركيب وكوي بالبخار مجاناً، مع ضمان 5 سنوات على التركيب والسكة والإكسسوارات والدفع عند الاستلام.',
              },
            ].map((pillar) => (
              <article key={pillar.num} className="bg-[#160f0a] p-8">
                <span className="qr-display text-2xl font-semibold text-[#d29a8c]">
                  {pillar.num}
                </span>
                <h3 className="mt-3 text-xl font-semibold text-[#f3ecdd]">{pillar.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-[#a99c84]">{pillar.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Showroom Details, Hours & Amenities (from Google Business Profile / Apify) */}
      <section className="qr-section-light py-16 lg:py-22">
        <div className="qr-container">
          <div className="mb-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="qr-eyebrow qr-eyebrow-light">معلومات المعرض والخدمة</span>
              <h2 className="mt-2 text-3xl font-semibold text-[#0e1110] sm:text-4xl">
                زيارتنا في أسواق العويس وساعات العمل
              </h2>
            </div>
            <a
              href={BUSINESS.googleMapsProfileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="qr-btn-outline qr-btn-outline-light px-5 py-2.5 text-xs sm:text-sm"
            >
              <MapPin className="h-4 w-4 text-[#9e6c55]" />
              <span>ملفنا على خرائط Google</span>
            </a>
          </div>

          <div className="grid gap-6 lg:grid-cols-12">
            <div className="space-y-6 rounded-xl border border-black/10 bg-[#f8f2e5] p-6 lg:col-span-5">
              <div className="flex items-start gap-3">
                <Clock className="mt-1 h-5 w-5 shrink-0 text-[#9e6c55]" />
                <div className="w-full">
                  <h3 className="text-lg font-semibold text-[#703428]">ساعات العمل الرسمية</h3>
                  <div className="mt-3 divide-y divide-black/10 text-sm">
                    {OPENING_HOURS.map((slot) => (
                      <div key={slot.day} className="flex justify-between gap-4 py-2.5">
                        <span className="font-medium text-[#0e1110]">{slot.day}</span>
                        <span className="text-[#5a4d3a]">{slot.hours}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="border-t border-black/10 pt-5 text-sm text-[#5a4d3a]">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-1 h-5 w-5 shrink-0 text-[#9e6c55]" />
                  <div>
                    <p className="font-semibold text-[#0e1110]">{BUSINESS.googleTitle}</p>
                    <p className="mt-1 text-xs text-[#5a4d3a]">{BUSINESS.streetAddress}</p>
                    <p className="mt-0.5 text-xs text-[#6a5d48]">Plus Code: {BUSINESS.plusCode}</p>
                  </div>
                </div>
                <div className="mt-4 flex flex-wrap gap-3">
                  <a
                    href={BUSINESS.telHref}
                    className="qr-btn-outline qr-btn-outline-light px-4 py-2 text-xs"
                  >
                    <Phone className="h-3.5 w-3.5 text-[#9e6c55]" />
                    <bdi dir="ltr">{BUSINESS.phoneDisplay}</bdi>
                  </a>
                  <a
                    href={BUSINESS.secondaryTelHref}
                    className="qr-btn-outline qr-btn-outline-light px-4 py-2 text-xs"
                  >
                    <Phone className="h-3.5 w-3.5 text-[#9e6c55]" />
                    <bdi dir="ltr">{BUSINESS.secondaryPhoneDisplay}</bdi>
                  </a>
                  <a
                    href={buildWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="qr-btn-primary px-4 py-2 text-xs"
                  >
                    <WhatsAppIcon className="h-3.5 w-3.5" />
                    <span>واتساب مباشر</span>
                  </a>
                </div>
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-3 lg:col-span-7">
              {STORE_FEATURES.map((group) => (
                <div
                  key={group.title}
                  className="rounded-xl border border-black/10 bg-[#f8f2e5] p-5"
                >
                  <div className="mb-3 flex items-center gap-2 text-[#703428]">
                    <ShieldCheck className="h-4 w-4 text-[#9e6c55]" />
                    <h3 className="text-base font-semibold">{group.title}</h3>
                  </div>
                  <ul className="space-y-2.5 text-xs leading-relaxed text-[#5a4d3a]">
                    {group.items.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#9e6c55]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Google Reviews Band */}
      <GoogleReviewsBand limit={6} />

      {/* Final CTA */}
      <section className="py-16 text-center lg:py-22">
        <div className="qr-container max-w-2xl">
          <span className="qr-eyebrow">نخدم جميع أحياء الرياض</span>
          <h2 className="mt-2 text-3xl font-semibold text-[#f3ecdd] sm:text-4xl">
            دعنا نساعدك في اختيار الأنسب لمنزلك
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#a99c84] sm:text-base">
            تواصل معنا الآن لحجز زيارة مجانية لأخذ المقاسات ومعاينة الأقمشة والكنب على الطبيعة.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="qr-btn-primary px-7 py-3.5 text-sm"
            >
              <WhatsAppIcon className="h-4 w-4" />
              <span>تواصل عبر واتساب</span>
            </a>
            <Link href="/contact" className="qr-btn-outline px-7 py-3.5 text-sm">
              حجز موعد قياس
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
