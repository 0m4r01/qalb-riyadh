import type { Metadata } from 'next'
import { GalleryGrid } from '@/components/gallery-grid'
import { BUSINESS, buildWhatsAppUrl } from '@/lib/site-data'
import { absoluteUrl, getBreadcrumbSchema } from '@/lib/seo'
import { JsonLd } from '@/components/json-ld'
import { WhatsAppIcon } from '@/components/whatsapp-icon'

export const metadata: Metadata = {
  title: 'معرض الأعمال | صور تنفيذ الستائر والكنب بالرياض',
  description:
    'نماذج حقيقية من أعمال تفصيل وتركيب ستائر الويفي والبلاك أوت والشيفون والرول والزيبرا والكنب والمجالس في منازل الرياض.',
  alternates: {
    canonical: '/gallery',
  },
  openGraph: {
    title: `معرض الأعمال | ${BUSINESS.name}`,
    description:
      'صور تنفيذ وتركيب ستائر الويفي والبلاك أوت والكنب والمجالس في الرياض.',
    url: absoluteUrl('/gallery'),
    images: [{ url: '/images/curtains/wave-cream-cove.webp', alt: BUSINESS.name }],
  },
}

export default function GalleryPage() {
  const breadcrumbSchema = getBreadcrumbSchema([
    { name: 'الرئيسية', path: '/' },
    { name: 'معرض الأعمال', path: '/gallery' },
  ])

  return (
    <div className="qr-section-light py-12 lg:py-16">
      <JsonLd data={breadcrumbSchema} />
      <div className="qr-container">
        <div className="mx-auto mb-10 max-w-3xl text-center">
          <span className="qr-eyebrow qr-eyebrow-light">أعمالنا في الرياض</span>
          <h1 className="mt-2.5 text-3xl font-semibold text-[#0e1110] sm:text-5xl">
            معرض أعمال الستائر والكنب
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-[#5a4d3a] sm:text-base">
            تصفح صوراً من تنفيذ وتركيب {BUSINESS.name} في منازل وصالات ومجالس الرياض.
          </p>
        </div>

        <GalleryGrid />

        <div className="mt-16 rounded-xl border border-white/12 bg-[#221710] p-8 text-center">
          <h2 className="text-2xl font-semibold text-[#f3ecdd]">
            أعجبك تصميم معين؟ ننفذه لك بمقاس بيتك
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-sm text-[#cabfa6]">
            احجز زيارة فني مجانية لأخذ المقاسات ومعاينة كتالوج الأقمشة في منزلك خلال الموعد الذي
            يناسبك.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="qr-btn-primary px-6 py-3 text-sm"
            >
              <WhatsAppIcon className="h-4 w-4" />
              <span>احجز عبر واتساب</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
