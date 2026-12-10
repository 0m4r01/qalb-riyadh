'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useMemo, useState } from 'react'
import { Phone, Search, X } from 'lucide-react'
import {
  BLOG_ARTICLES,
  BUSINESS,
  CURTAIN_PRODUCTS,
  SOFA_PRODUCTS,
  buildWhatsAppUrl,
} from '@/lib/site-data'
import { WhatsAppIcon } from '@/components/whatsapp-icon'

const NAV_LINKS = [
  { href: '/', label: 'الرئيسية' },
  { href: '/products', label: 'الستائر والكنب' },
  { href: '/gallery', label: 'معرض الأعمال' },
  { href: '/about', label: 'من نحن' },
  { href: '/blog', label: 'المدونة' },
]

export function SiteHeader() {
  const pathname = usePathname()
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [query, setQuery] = useState('')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSearchOpen(false)
        setMobileOpen(false)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  useEffect(() => {
    document.body.style.overflow = mobileOpen || searchOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileOpen, searchOpen])

  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return []
    const curtains = CURTAIN_PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.englishName.toLowerCase().includes(q) ||
        p.shortDesc.toLowerCase().includes(q)
    ).map((p) => ({
      href: `/products/${p.slug}`,
      title: p.name,
      sub: 'أنظمة الستائر',
      image: p.image,
    }))
    const sofas = SOFA_PRODUCTS.filter(
      (s) =>
        s.name.toLowerCase().includes(q) ||
        s.englishName.toLowerCase().includes(q) ||
        s.category.toLowerCase().includes(q) ||
        s.shortDesc.toLowerCase().includes(q)
    ).map((s) => ({
      href: `/products/${s.slug}`,
      title: s.name,
      sub: `قسم الكنب · ${s.category}`,
      image: s.image,
    }))
    const articles = BLOG_ARTICLES.filter(
      (a) => a.title.toLowerCase().includes(q) || a.excerpt.toLowerCase().includes(q)
    ).map((a) => ({
      href: `/blog/${a.slug}`,
      title: a.title,
      sub: 'المدونة',
      image: a.image,
    }))
    return [...curtains, ...sofas, ...articles].slice(0, 6)
  }, [query])

  return (
    <>
      <div className="qr-topbar hidden sm:block">
        <span className="tb-a">
          تفصيل حسب الطلب لجميع أحياء الرياض · <b>مقاسات وعينات وتركيب مجاناً</b>
        </span>
        <span className="tb-sep" aria-hidden="true">
          ·
        </span>
        <span className="tb-b">ضمان 5 سنوات · الدفع عند الاستلام</span>
      </div>

      <header className={`qr-nav ${scrolled ? 'scrolled' : ''}`}>
        <div className="qr-container flex items-center justify-between gap-4 py-3.5">
          <Link
            href="/"
            className="flex items-center gap-2.5 text-[#dcc7a0] transition-opacity hover:opacity-90"
            aria-label={BUSINESS.name}
          >
            <img
              src="/logo.svg"
              alt={BUSINESS.name}
              className="h-12 w-auto max-w-[240px] object-contain"
              width="720"
              height="240"
            />
          </Link>

          <nav aria-label="التنقل الرئيسي" className="hidden items-center gap-6 lg:flex">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`qr-nav-link ${pathname === link.href ? 'active' : ''}`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2.5 sm:gap-3">
            <a
              href={BUSINESS.telHref}
              className="hidden items-center gap-1.5 rounded-full border border-[rgba(241,233,218,0.22)] px-3 py-1.5 text-xs font-normal text-[#a99c84] transition-colors hover:border-[#d29a8c] hover:text-[#f3ecdd] sm:inline-flex"
              aria-label={`اتصل على ${BUSINESS.phoneDisplay}`}
            >
              <Phone className="h-3.5 w-3.5 text-[#d29a8c]" />
              <bdi dir="ltr">{BUSINESS.phoneDisplay}</bdi>
            </a>

            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-2 rounded-full bg-[#703428] px-4 py-2 text-xs font-bold text-[#f4ecdd] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#e6b6a8] hover:text-[#160f0a] sm:inline-flex"
            >
              <WhatsAppIcon className="h-4 w-4" />
              <span>واتساب</span>
            </a>

            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="بحث في المنتجات"
              className="grid h-9 w-9 place-items-center rounded-full border border-[rgba(241,233,218,0.22)] text-[#cabfa6] transition-colors hover:border-[#d29a8c] hover:text-[#d29a8c]"
            >
              <Search className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="flex flex-col gap-[5px] p-1.5 lg:hidden"
              aria-label="فتح القائمة"
            >
              <span className="h-0.5 w-6 bg-[#f3ecdd]" />
              <span className="h-0.5 w-6 bg-[#f3ecdd]" />
              <span className="h-0.5 w-6 bg-[#f3ecdd]" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="fixed inset-0 bg-[#080604]/70 backdrop-blur-xs"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="fixed inset-y-0 right-0 flex w-[min(360px,86vw)] flex-col overflow-y-auto border-l border-[rgba(241,233,218,0.22)] bg-[#221710] shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/10 px-6 py-5">
              <img
                src="/logo.svg"
                alt={BUSINESS.name}
                className="h-12 w-auto max-w-[220px] object-contain"
                width="720"
                height="240"
              />
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                className="flex h-8 w-8 items-center justify-center text-[#f3ecdd]"
                aria-label="إغلاق القائمة"
              >
                <X className="h-6 w-6" />
              </button>
            </div>

            <div className="flex-1 px-6 py-5">
              <span className="mb-2 block text-[11px] font-semibold tracking-wider text-[#d29a8c]">
                الستائر والكنب
              </span>
              {CURTAIN_PRODUCTS.map((product) => (
                <Link
                  key={product.slug}
                  href={`/products/${product.slug}`}
                  onClick={() => setMobileOpen(false)}
                  className="block py-2 text-base text-[#cabfa6] transition-all hover:pr-1.5 hover:text-[#e6b6a8]"
                >
                  {product.name}
                </Link>
              ))}

              {SOFA_PRODUCTS.map((sofa) => (
                <Link
                  key={sofa.slug}
                  href={`/products/${sofa.slug}`}
                  onClick={() => setMobileOpen(false)}
                  className="block py-2 text-base text-[#cabfa6] transition-all hover:pr-1.5 hover:text-[#e6b6a8]"
                >
                  {sofa.name}
                </Link>
              ))}

              <span className="mt-5 mb-2 block text-[11px] font-semibold tracking-wider text-[#d29a8c]">
                المؤسسة
              </span>
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="block py-2 text-base text-[#cabfa6] transition-all hover:pr-1.5 hover:text-[#e6b6a8]"
                >
                  {link.label}
                </Link>
              ))}
            </div>

            <div className="grid gap-2.5 border-t border-white/10 px-6 py-5">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 rounded-md bg-[#703428] py-3.5 text-sm font-bold text-[#f4ecdd]"
              >
                <WhatsAppIcon className="h-4 w-4" />
                <span>تواصل عبر واتساب</span>
              </a>
              <a
                href={BUSINESS.telHref}
                className="flex items-center justify-center gap-2 rounded-md border border-white/15 py-2.5 text-sm text-[#cabfa6]"
              >
                <Phone className="h-4 w-4 text-[#d29a8c]" />
                <bdi dir="ltr">{BUSINESS.phoneDisplay}</bdi>
              </a>
            </div>
          </aside>
        </div>
      )}

      {/* Search Overlay */}
      {searchOpen && (
        <div
          className="fixed inset-0 z-50 flex flex-col bg-[rgba(11,14,13,0.97)] p-6 backdrop-blur-md sm:p-14"
          role="dialog"
          aria-modal="true"
          aria-label="البحث في المنتجات"
        >
          <div className="mx-auto mt-[6vh] flex w-full max-w-[760px] items-center gap-4 border-b border-[rgba(241,233,218,0.22)] pb-4">
            <input
              type="search"
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="ابحث عن ستائر أو كنب..."
              aria-label="ابحث عن ستائر أو كنب"
              className="qr-display min-w-0 flex-1 bg-transparent text-2xl text-[#f3ecdd] placeholder:text-[#a99c84] focus:outline-none sm:text-4xl"
            />
            <button
              type="button"
              onClick={() => setSearchOpen(false)}
              aria-label="إغلاق البحث"
              className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-[rgba(241,233,218,0.22)] text-xl text-[#f3ecdd] transition-colors hover:bg-[#d29a8c] hover:text-[#160f0a]"
            >
              ×
            </button>
          </div>

          <p className="mx-auto mt-5 w-full max-w-[760px] text-sm text-[#a99c84]">
            تصفّح مباشرة:{' '}
            <Link
              href="/products/wave-curtains"
              onClick={() => setSearchOpen(false)}
              className="text-[#d29a8c] underline underline-offset-4"
            >
              ستائر الويفي
            </Link>
            {' · '}
            <Link
              href="/products/blackout-curtains"
              onClick={() => setSearchOpen(false)}
              className="text-[#d29a8c] underline underline-offset-4"
            >
              البلاك أوت
            </Link>
            {' · '}
            <Link
              href="/products#sofas"
              onClick={() => setSearchOpen(false)}
              className="text-[#d29a8c] underline underline-offset-4"
            >
              قسم الكنب والمجالس
            </Link>
          </p>

          {query.trim() && (
            <div className="mx-auto mt-6 grid w-full max-w-[760px] gap-3 overflow-y-auto sm:grid-cols-2">
              {searchResults.length > 0 ? (
                searchResults.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => {
                      setSearchOpen(false)
                      setQuery('')
                    }}
                    className="flex items-center gap-3.5 rounded-lg border border-white/10 bg-[#20160e] p-3 transition-colors hover:border-[#d29a8c]"
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      className="h-14 w-16 shrink-0 rounded object-cover"
                    />
                    <div className="min-w-0">
                      <span className="block text-[11px] font-semibold text-[#d29a8c]">
                        {item.sub}
                      </span>
                      <span className="block truncate text-sm font-semibold text-[#f3ecdd]">
                        {item.title}
                      </span>
                    </div>
                  </Link>
                ))
              ) : (
                <p className="text-sm text-[#a99c84]">
                  لم نجد نتائج مطابقة لـ «{query}». جرّب البحث عن: ويفي، بلاك أوت، رول، بوكلية، مجلس.
                </p>
              )}
            </div>
          )}
        </div>
      )}
    </>
  )
}
