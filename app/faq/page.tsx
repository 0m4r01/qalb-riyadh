import type { Metadata } from 'next'
import { ShieldCheck } from 'lucide-react'
import { FaqAccordion } from '@/components/faq-accordion'
import { BUSINESS, FAQ_ITEMS, FREE_SERVICES, buildWhatsAppUrl } from '@/lib/site-data'
import { absoluteUrl, getBreadcrumbSchema, getFaqSchema } from '@/lib/seo'
import { JsonLd } from '@/components/json-ld'
import { WhatsAppIcon } from '@/components/whatsapp-icon'

export const metadata: Metadata = {
  title: 'الأسئلة الشائعة والضمان',
  description:
    'إجابات شاملة حول أخذ المقاسات مجاناً، مدة التنفيذ 3-5 أيام، الدفع عند الاستلام، وضمان 5 سنوات من مؤسسة قلب الرياض للستائر.',
  alternates: {
    canonical: '/faq',
  },
  openGraph: {
    title: `الأسئلة الشائعة والضمان | ${BUSINESS.name}`,
    description:
      'مدة التفصيل 3-5 أيام، الدفع عند الاستلام، وضمان 5 سنوات في الرياض.',
    url: absoluteUrl('/faq'),
  },
}

export default function FaqPage() {
  const breadcrumbSchema = getBreadcrumbSchema([
    { name: 'الرئيسية', path: '/' },
    { name: 'الأسئلة الشائعة', path: '/faq' },
  ])

  return (
    <div className="qr-section-light py-12 lg:py-16">
      <JsonLd data={[breadcrumbSchema, getFaqSchema(FAQ_ITEMS)]} />
      <div className="qr-container">
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <span className="qr-eyebrow qr-eyebrow-light">دليل العميل</span>
          <h1 className="mt-2.5 text-3xl font-semibold text-[#0e1110] sm:text-5xl">
            الأسئلة الشائعة والشروط والضمان
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-[#5a4d3a] sm:text-base">
            كل ما تحتاج معرفته حول خدمات {BUSINESS.name}، مواعيد التنفيذ، والضمان.
          </p>
        </div>

        <FaqAccordion items={FAQ_ITEMS} tone="light" />

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          <div className="rounded-xl border border-white/12 bg-[#20160e] p-6">
            <div className="mb-3 flex items-center gap-2 text-[#dcc7a0]">
              <ShieldCheck className="h-5 w-5 text-[#d29a8c]" />
              <h2 className="text-xl font-semibold">تفاصيل الضمان والخدمات المجانية</h2>
            </div>
            <ul className="space-y-2.5 text-sm text-[#cabfa6]">
              {FREE_SERVICES.map((s) => (
                <li key={s.id} className="flex items-start gap-2">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#d29a8c]" />
                  <span>
                    <strong className="text-[#f3ecdd]">{s.title}:</strong> {s.description}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col justify-between rounded-xl border border-[#d29a8c]/30 bg-[#221710] p-6">
            <div>
              <span className="qr-eyebrow">هل لديك استفسار خاص؟</span>
              <h2 className="mt-2 text-2xl font-semibold text-[#f3ecdd]">
                تواصل معنا مباشرة في الرياض
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#cabfa6]">
                يسعد فريقنا بالإجابة عن استفساراتك وتنسيق موعد زيارة مجانية لأخذ المقاسات ومعاينة
                الأقمشة في منزلك.
              </p>
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="qr-btn-primary px-6 py-3 text-sm"
              >
                <WhatsAppIcon className="h-4 w-4" />
                <span>تواصل عبر واتساب ({BUSINESS.phoneDisplay})</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
