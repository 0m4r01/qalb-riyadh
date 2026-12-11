import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { CalendarDays, ChevronLeft, Clock3 } from 'lucide-react'
import { BLOG_ARTICLES, BUSINESS, buildWhatsAppUrl } from '@/lib/site-data'
import { absoluteUrl, getArticleSchema, getBreadcrumbSchema } from '@/lib/seo'
import { JsonLd } from '@/components/json-ld'
import { WhatsAppIcon } from '@/components/whatsapp-icon'

export function generateStaticParams() {
  return BLOG_ARTICLES.map((article) => ({ slug: article.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const article = BLOG_ARTICLES.find((item) => item.slug === slug)
  if (!article) return { title: 'المقال غير موجود' }
  const canonicalPath = `/blog/${article.slug}`
  return {
    title: article.title,
    description: article.excerpt,
    alternates: {
      canonical: canonicalPath,
    },
    openGraph: {
      title: `${article.title} | ${BUSINESS.name}`,
      description: article.excerpt,
      type: 'article',
      publishedTime: article.publishedAt,
      url: absoluteUrl(canonicalPath),
      images: [{ url: article.image, alt: article.title }],
    },
  }
}

export default async function BlogArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const article = BLOG_ARTICLES.find((item) => item.slug === slug)
  if (!article) notFound()

  const related = BLOG_ARTICLES.filter((item) => item.slug !== article.slug).slice(0, 2)

  const breadcrumbSchema = getBreadcrumbSchema([
    { name: 'الرئيسية', path: '/' },
    { name: 'المدونة', path: '/blog' },
    { name: article.title, path: `/blog/${article.slug}` },
  ])

  return (
    <div>
      <JsonLd data={[breadcrumbSchema, getArticleSchema(article)]} />
      <div className="border-b border-white/10">
        <nav
          aria-label="مسار التنقل"
          className="qr-container flex items-center gap-2 py-4 text-xs text-[#a99c84]"
        >
          <Link href="/" className="transition-colors hover:text-[#d29a8c]">
            الرئيسية
          </Link>
          <ChevronLeft className="h-3.5 w-3.5 opacity-45" />
          <Link href="/blog" className="transition-colors hover:text-[#d29a8c]">
            المدونة
          </Link>
          <ChevronLeft className="h-3.5 w-3.5 opacity-45" />
          <span className="line-clamp-1 text-[#cabfa6]">{article.category}</span>
        </nav>
      </div>

      <div className="qr-section-light py-10 lg:py-14">
        <article className="qr-container">
          <header className="mx-auto max-w-4xl text-center">
            <span className="qr-eyebrow qr-eyebrow-light">{article.category}</span>
            <h1 className="mt-3 text-3xl font-semibold leading-tight text-[#0e1110] sm:text-5xl">
              {article.title}
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[#5a4d3a]">
              {article.excerpt}
            </p>
            <div className="mt-5 flex flex-wrap items-center justify-center gap-4 text-xs text-[#6a5d48]">
              <span className="flex items-center gap-1.5">
                <CalendarDays className="h-4 w-4 text-[#9e6c55]" />
                <time dateTime={article.publishedAt}>7 ديسمبر 2026</time>
              </span>
              <span className="flex items-center gap-1.5">
                <Clock3 className="h-4 w-4 text-[#9e6c55]" />
                وقت القراءة: {article.readTime}
              </span>
            </div>
          </header>

          <div className="mx-auto mt-9 max-w-5xl overflow-hidden rounded-xl border border-black/12">
            <img
              src={article.image}
              alt={article.title}
              className="aspect-[16/7] w-full object-cover"
            />
          </div>

          <div className="mx-auto mt-10 max-w-3xl">
            {article.sections.map((section) => (
              <section key={section.heading} className="mt-9 first:mt-0">
                <h2 className="text-2xl font-semibold text-[#703428]">{section.heading}</h2>
                <div className="mt-3 space-y-4">
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph} className="text-base leading-8 text-[#5a4d3a]">
                      {paragraph}
                    </p>
                  ))}
                </div>
                {section.bullets && (
                  <ul className="mt-5 space-y-2.5 rounded-xl border border-white/10 bg-[#20160e] p-5">
                    {section.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2.5 text-sm text-[#cabfa6]">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#d29a8c]" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}

            <div className="mt-12 rounded-xl border border-[#d29a8c]/30 bg-[#221710] p-6 text-center">
              <h2 className="text-xl font-semibold text-[#f3ecdd]">تريد معرفة الأنسب لمنزلك؟</h2>
              <p className="mt-2 text-sm text-[#cabfa6]">
                احجز موعداً مجانياً لمعاينة العينات وأخذ المقاسات في منزلك بالرياض.
              </p>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="qr-btn-primary mt-5 px-6 py-3 text-sm"
              >
                <WhatsAppIcon className="h-4 w-4" />
                <span>احجز عبر واتساب</span>
              </a>
            </div>
          </div>

          {related.length > 0 && (
            <section className="mx-auto mt-16 max-w-5xl border-t border-black/10 pt-10">
              <h2 className="mb-6 text-2xl font-semibold text-[#0e1110]">مقالات قد تهمك</h2>
              <div className="grid gap-5 sm:grid-cols-2">
                {related.map((item) => (
                  <Link
                    key={item.slug}
                    href={`/blog/${item.slug}`}
                    className="group qr-card-surface flex gap-4 rounded-xl p-4"
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      className="h-24 w-28 shrink-0 rounded-lg object-cover"
                    />
                    <div>
                      <span className="text-xs font-semibold text-[#d29a8c]">{item.category}</span>
                      <h3 className="mt-1 text-sm font-semibold leading-snug text-[#f3ecdd] group-hover:text-[#e6b6a8]">
                        {item.title}
                      </h3>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </article>
      </div>
    </div>
  )
}
