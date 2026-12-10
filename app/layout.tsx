import type { Metadata, Viewport } from 'next'
import { Bodoni_Moda, Cairo, Hanken_Grotesk, Tajawal } from 'next/font/google'
import './globals.css'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { FloatingWhatsApp } from '@/components/floating-whatsapp'
import { JsonLd } from '@/components/json-ld'
import { getLocalBusinessSchema } from '@/lib/seo'
import { BUSINESS } from '@/lib/site-data'

const cairo = Cairo({
  subsets: ['arabic', 'latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-cairo',
  display: 'swap',
})

const tajawal = Tajawal({
  subsets: ['arabic', 'latin'],
  weight: ['300', '400', '500', '700'],
  variable: '--font-tajawal',
  display: 'swap',
})

const bodoni = Bodoni_Moda({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-bodoni',
  display: 'swap',
})

const hanken = Hanken_Grotesk({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-hanken',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL(BUSINESS.siteUrl),
  title: {
    default: `${BUSINESS.name} | تفصيل وتركيب ستائر ويفي وكنب في الرياض`,
    template: `%s | ${BUSINESS.name}`,
  },
  description:
    'مؤسسة قلب الرياض للستائر — تفصيل وتركيب ستائر الويفي والبلاك أوت والشيفون والرول والزيبرا والستائر الكهربائية الذكية وتفصيل الكنب والمجالس والجلسات الخارجية في الرياض (حي الملك فهد – أسواق العويس). مقاسات وعينات وتركيب وكوي بالبخار مجاناً مع ضمان 5 سنوات والدفع عند الاستلام.',
  keywords: [
    'قلب الرياض للستائر',
    'تفصيل ستائر الرياض',
    'ستائر ويفي الرياض',
    'ستائر بلاك أوت',
    'ستائر شيفون',
    'ستائر رول',
    'ستائر زيبرا',
    'ستائر كهربائية ذكية',
    'أسواق العويس ستائر',
    'حي الملك فهد الرياض ستائر',
    'تفصيل كنب الرياض',
    'جلسات خارجية الرياض',
    'مجالس تفصيل الرياض',
  ],
  alternates: {
    canonical: '/',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: [{ url: '/favicon.svg', type: 'image/svg+xml' }],
    apple: '/icon.svg',
  },
  openGraph: {
    title: `${BUSINESS.name} | تفصيل ستائر ويفي وكنب في الرياض`,
    description:
      'تفصيل ستائر الويفي والبلاك أوت والشيفون والرول والزيبرا مع محرك ذكي، وتفصيل الكنب والمجالس. مقاسات وعينات وتركيب وكوي بالبخار مجاناً لجميع أحياء الرياض.',
    locale: 'ar_SA',
    type: 'website',
    siteName: BUSINESS.name,
    url: BUSINESS.siteUrl,
    images: [
      {
        url: '/images/curtains/hero-living-wave.webp',
        width: 1200,
        height: 900,
        alt: `${BUSINESS.name} — تفصيل ستائر ويفي وكنب بالرياض`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${BUSINESS.name} | تفصيل ستائر وكنب في الرياض`,
    description:
      'ستائر ويفي، بلاك أوت، شيفون، رول، زيبرا، محركات ذكية وتفصيل كنب في الرياض – أسواق العويس.',
    images: ['/images/curtains/hero-living-wave.webp'],
  },
  other: {
    'geo.region': 'SA-01',
    'geo.placename': 'Riyadh, King Fahd, Al Owais Markets',
    'geo.position': `${BUSINESS.geo.lat};${BUSINESS.geo.lng}`,
    ICBM: `${BUSINESS.geo.lat}, ${BUSINESS.geo.lng}`,
  },
}

export const viewport: Viewport = {
  themeColor: '#160f0a',
  colorScheme: 'dark',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="ar"
      dir="rtl"
      className={`${cairo.variable} ${tajawal.variable} ${bodoni.variable} ${hanken.variable}`}
    >
      <body className="min-h-screen flex flex-col antialiased">
        <JsonLd data={getLocalBusinessSchema()} />
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
        <FloatingWhatsApp />
      </body>
    </html>
  )
}
