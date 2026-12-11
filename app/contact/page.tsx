import type { Metadata } from 'next'
import { Clock, MapPin, Phone, ShieldCheck } from 'lucide-react'
import { BUSINESS, OPENING_HOURS, STORE_FEATURES, buildWhatsAppUrl } from '@/lib/site-data'
import { absoluteUrl, getBreadcrumbSchema } from '@/lib/seo'
import { JsonLd } from '@/components/json-ld'
import { BookingForm } from '@/components/booking-form'
import { WhatsAppIcon } from '@/components/whatsapp-icon'

export const metadata: Metadata = {
  title: 'تواصل معنا واحجز موعد قياس',
  description:
    'تواصل مع مؤسسة قلب الرياض للستائر — حي الملك فهد أسواق العويس، الرياض 12274، هاتف وواتساب 050 644 9226 أو 053 273 9462. نخدم جميع أحياء الرياض يومياً من 9 صباحاً حتى 11 مساءً.',
  alternates: {
    canonical: '/contact',
  },
  openGraph: {
    title: `تواصل معنا واحجز موعد قياس | ${BUSINESS.name}`,
    description:
      'موقعنا في حي الملك فهد – أسواق العويس بالرياض. حجز موعد زيارة مجانية لأخذ المقاسات وتوصيل العينات لجميع أحياء الرياض.',
    url: absoluteUrl('/contact'),
  },
}

export default function ContactPage() {
  const breadcrumbSchema = getBreadcrumbSchema([
    { name: 'الرئيسية', path: '/' },
    { name: 'تواصل معنا', path: '/contact' },
  ])

  const contactSchema = {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    name: `تواصل معنا — ${BUSINESS.name}`,
    url: absoluteUrl('/contact'),
    mainEntity: {
      '@id': `${BUSINESS.siteUrl}/#store`,
    },
  }

  return (
    <div className="qr-section-light py-12 lg:py-16">
      <JsonLd data={[breadcrumbSchema, contactSchema]} />
      <div className="qr-container">
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <span className="qr-eyebrow qr-eyebrow-light">خدمة جميع أحياء الرياض</span>
          <h1 className="mt-2.5 text-3xl font-semibold text-[#0e1110] sm:text-5xl">
            تواصل معنا واحجز موعد القياس المجاني
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-[#5a4d3a] sm:text-base">
            يمكنك زيارتنا في {BUSINESS.location} أو حجز موعد زيارة منزلية مجانية لأخذ المقاسات
            وتوصيل العينات أينما كنت في الرياض.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-5">
            <div className="divide-y divide-white/10 rounded-[14px] border border-white/12 bg-[#20160e] p-6">
              <div className="flex items-start gap-3.5 pb-5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#160f0a] text-[#d29a8c]">
                  <MapPin className="h-5 w-5" />
                </span>
                <div>
                  <h2 className="text-base font-semibold text-[#dcc7a0]">الموقع ونطاق الخدمة</h2>
                  <p className="mt-1 text-sm text-[#f3ecdd]">{BUSINESS.location}</p>
                  <p className="mt-0.5 text-xs text-[#a99c84]">{BUSINESS.streetAddress}</p>
                  <p className="mt-0.5 text-xs text-[#8d8068]">Plus Code: {BUSINESS.plusCode}</p>
                  <p className="mt-1 text-xs text-[#a99c84]">{BUSINESS.coverage}</p>
                  <a
                    href={BUSINESS.googleMapsProfileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-block text-xs font-semibold text-[#e6b6a8] hover:underline"
                  >
                    الاتجاهات إلى الموقع على خرائط Google
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5 py-5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#160f0a] text-[#d29a8c]">
                  <Phone className="h-5 w-5" />
                </span>
                <div>
                  <h2 className="text-base font-semibold text-[#dcc7a0]">الهاتف والواتساب</h2>
                  <a
                    href={BUSINESS.telHref}
                    className="mt-1 block w-fit text-lg font-semibold text-[#f3ecdd] hover:text-[#e6b6a8]"
                    dir="ltr"
                    aria-label={`الرقم الرئيسي ${BUSINESS.phoneDisplay}`}
                  >
                    {BUSINESS.phoneDisplay}
                  </a>
                  <a
                    href={BUSINESS.secondaryTelHref}
                    className="mt-1 block w-fit text-base font-medium text-[#cabfa6] hover:text-[#e6b6a8]"
                    dir="ltr"
                    aria-label={`رقم إضافي ${BUSINESS.secondaryPhoneDisplay}`}
                  >
                    {BUSINESS.secondaryPhoneDisplay}
                  </a>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    <a
                      href={buildWhatsAppUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="qr-btn-primary px-4 py-2 text-xs"
                    >
                      <WhatsAppIcon className="h-3.5 w-3.5" />
                      <span>مراسلة واتساب</span>
                    </a>
                    <a
                      href={BUSINESS.tiktokUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="qr-btn-outline qr-btn-outline-light px-4 py-2 text-xs"
                    >
                      حساب تيك توك
                    </a>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3.5 py-5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#160f0a] text-[#d29a8c]">
                  <Clock className="h-5 w-5" />
                </span>
                <div className="w-full">
                  <h2 className="text-base font-semibold text-[#dcc7a0]">ساعات العمل والتنفيذ</h2>
                  <div className="mt-2 space-y-1 text-xs text-[#cabfa6]">
                    {OPENING_HOURS.map((slot) => (
                      <div key={slot.day} className="flex justify-between gap-3">
                        <span>{slot.day}</span>
                        <span className="text-[#a99c84]">{slot.hours}</span>
                      </div>
                    ))}
                  </div>
                  <p className="mt-2 text-xs text-[#a99c84]">
                    مدة التفصيل والتركيب: {BUSINESS.leadTime}.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 pt-5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#160f0a] text-[#d29a8c]">
                  <ShieldCheck className="h-5 w-5" />
                </span>
                <div>
                  <h2 className="text-base font-semibold text-[#dcc7a0]">الضمان والدفع والمواقف</h2>
                  <p className="mt-1 text-xs leading-relaxed text-[#cabfa6]">
                    ضمان 5 سنوات على التركيب والمجرى والإكسسوارات · يتوفر الدفع عند الاستلام ومدى
                    وبطاقات الائتمان وNFC · مواقف مجانية ومدخل مهيأ في أسواق العويس.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <BookingForm />
          </div>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-3">
          {STORE_FEATURES.map((group) => (
            <div
              key={group.title}
              className="rounded-xl border border-white/10 bg-[#20160e] p-5"
            >
              <h3 className="text-sm font-semibold text-[#dcc7a0]">{group.title}</h3>
              <ul className="mt-2.5 space-y-1.5 text-xs text-[#a99c84]">
                {group.items.map((item) => (
                  <li key={item}>• {item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
