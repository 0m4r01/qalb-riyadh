import type { Metadata } from 'next'
import Link from 'next/link'
import { ChevronLeft, Clock3 } from 'lucide-react'
import { BLOG_ARTICLES, BUSINESS } from '@/lib/site-data'
import { absoluteUrl, getBreadcrumbSchema } from '@/lib/seo'
import { JsonLd } from '@/components/json-ld'

export const metadata: Metadata = {
  title: 'مدونة الستائر والتصميم',
  description:
    'مقالات عملية من قلب الرياض للستائر حول اختيار ستائر الصالونات وغرف النوم والمحركات الذكية في الرياض.',
  alternates: {
    canonical: '/blog',
  },
  openGraph: {
    title: `مدونة الستائر والتصميم | ${BUSINESS.name}`,
    description:
      'أفكار ونصائح عملية لاختيار ستائر الويفي والبلاك أوت والأنظمة الذكية في الرياض.',
    url: absoluteUrl('/blog'),
  },
}

export default function BlogPage() {
  const breadcrumbSchema = getBreadcrumbSchema([
    { name: 'الرئيسية', path: '/' },
    { name: 'المدونة', path: '/blog' },
  ])

  return (
    <div className="qr-section-light py-12 lg:py-16">
      <JsonLd data={breadcrumbSchema} />
      <div className="qr-container">
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <span className="qr-eyebrow qr-eyebrow-light">دليل الاختيار والتصميم</span>
          <h1 className="mt-2.5 text-3xl font-semibold text-[#0e1110] sm:text-5xl">
            مدونة الستائر والديكور
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-[#5a4d3a] sm:text-base">
            أفكار ونصائح عملية تساعدك على اختيار الستائر المناسبة لمساحتك ونمط حياتك.
          </p>
        </div>

        <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {BLOG_ARTICLES.map((article) => (
            <article key={article.slug} className="group qr-card-surface overflow-hidden rounded-xl">
              <Link href={`/blog/${article.slug}`} className="block">
                <div className="qr-media-frame aspect-[16/10]">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="p-5">
                  <div className="flex items-center justify-between gap-3 text-xs">
                    <span className="font-semibold text-[#d29a8c]">{article.category}</span>
                    <span className="flex items-center gap-1 text-[#a99c84]">
                      <Clock3 className="h-3.5 w-3.5" />
                      {article.readTime}
                    </span>
                  </div>
                  <h2 className="mt-3 text-xl font-semibold leading-snug text-[#f3ecdd]">
                    {article.title}
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#cabfa6]">{article.excerpt}</p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#d29a8c]">
                    قراءة المقال
                    <ChevronLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
                  </span>
                </div>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </div>
  )
}
