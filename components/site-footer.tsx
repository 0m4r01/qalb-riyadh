'use client'

import Link from 'next/link'
import { useState, type FormEvent } from 'react'
import { Clock, Mail, MapPin, Phone, ShieldCheck } from 'lucide-react'
import {
  BUSINESS,
  CURTAIN_PRODUCTS,
  GOOGLE_REVIEWS_SUMMARY,
  SOFA_PRODUCTS,
  buildWhatsAppUrl,
} from '@/lib/site-data'
import { WhatsAppIcon } from '@/components/whatsapp-icon'

export function SiteFooter() {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [district, setDistrict] = useState('')
  const [sent, setSent] = useState(false)

  function handleQuickLead(e: FormEvent) {
    e.preventDefault()
    if (!name.trim() || !phone.trim()) return
    const msg = `السلام عليكم، أطلب حجز موعد قياس مجاني وتوصيل عينات:\nالاسم: ${name}\nرقم الجوال: ${phone}\nالحي في الرياض: ${district || 'سيتم التحديد'}`
    window.open(buildWhatsAppUrl(msg), '_blank', 'noopener,noreferrer')
    setSent(true)
  }

  return (
    <footer className="qr-foot">
      <div className="qr-container">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.55fr_1fr_1fr_1.35fr]">
          {/* Col 1: Brand + Promises + Underline Lead Form + Circular Socials */}
          <div className="md:col-span-2 lg:col-span-1">
            <img
              src="/logo.svg"
              alt={BUSINESS.name}
              className="mb-4 h-16 w-auto max-w-[280px] object-contain"
              width="720"
              height="240"
            />

            <ul className="qr-foot-desc">
              <li>تفصيل ستائر وكنب ومجالس حسب المقاس في الرياض</li>
              <li>أخذ المقاسات وتوصيل العينات والتركيب مجاناً</li>
              <li>الكوي بالبخار والتدبيس مجاناً بعد التركيب</li>
              <li>ضمان 5 سنوات مع خيار الدفع عند الاستلام</li>
            </ul>

            <form onSubmit={handleQuickLead} className="qr-foot-lead" noValidate>
              <div className="mb-1.5 text-[11px] font-semibold tracking-wider text-[#d29a8c]">
                حجز فوري مجاني
              </div>
              <div className="qr-display mb-1 text-xl font-semibold text-[#f3ecdd]">
                اطلب زيارة الفني والعينات
              </div>
              <p className="mb-4 text-[13px] leading-relaxed text-[#a99c84]">
                اترك بياناتك وسنفتح لك محادثة واتساب مباشرة لتأكيد الموعد في حيك بالرياض.
              </p>

              {!sent ? (
                <div className="grid grid-cols-1 gap-x-4 gap-y-2 sm:grid-cols-2">
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="الاسم"
                    aria-label="الاسم"
                    className="qr-foot-lead-in"
                  />
                  <input
                    type="tel"
                    inputMode="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="الجوال (05XXXXXXXX)"
                    aria-label="رقم الجوال"
                    className="qr-foot-lead-in"
                  />
                  <input
                    type="text"
                    value={district}
                    onChange={(e) => setDistrict(e.target.value)}
                    placeholder="الحي في الرياض (اختياري)"
                    aria-label="الحي في الرياض"
                    className="qr-foot-lead-in sm:col-span-2"
                  />
                  <button
                    type="submit"
                    className="mt-3 w-full rounded-md bg-[#703428] py-3 text-xs font-semibold tracking-wide text-[#f4ecdd] shadow-[0_10px_26px_-14px_rgba(112,52,40,0.9)] transition-all hover:-translate-y-0.5 hover:bg-[#5a2920] sm:col-span-2"
                  >
                    اطلب موعد عبر واتساب
                  </button>
                </div>
              ) : (
                <p className="pt-1 text-sm leading-relaxed text-[#e6b6a8]">
                  شكراً لك — تم تجهيز طلبك وإرساله إلى واتساب، يمكنك متابعة المحادثة الآن.
                </p>
              )}
            </form>

            <div className="mt-5 flex flex-wrap gap-2.5">
              <a
                href={BUSINESS.tiktokUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="تيك توك"
                className="grid h-9.5 w-9.5 place-items-center rounded-full border border-[rgba(241,233,218,0.22)] text-[#cabfa6] transition-colors hover:border-[#d29a8c] hover:bg-[#d29a8c]/10 hover:text-[#d29a8c]"
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
                  <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.18 8.18 0 0 0 4.78 1.52V6.74a4.85 4.85 0 0 1-1.01-.05Z" />
                </svg>
              </a>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="واتساب"
                className="grid h-9.5 w-9.5 place-items-center rounded-full border border-[rgba(241,233,218,0.22)] text-[#cabfa6] transition-colors hover:border-[#d29a8c] hover:bg-[#d29a8c]/10 hover:text-[#d29a8c]"
              >
                <WhatsAppIcon className="h-4 w-4" />
              </a>
              <a
                href={BUSINESS.telHref}
                aria-label={`اتصل على ${BUSINESS.phoneDisplay}`}
                className="grid h-9.5 w-9.5 place-items-center rounded-full border border-[rgba(241,233,218,0.22)] text-[#cabfa6] transition-colors hover:border-[#d29a8c] hover:bg-[#d29a8c]/10 hover:text-[#d29a8c]"
              >
                <Phone className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Col 2: Products */}
          <div className="qr-foot-col hidden md:block">
            <h4 className="mb-4 text-xs font-semibold tracking-wider text-[#d29a8c]">المنتجات</h4>
            {CURTAIN_PRODUCTS.map((product) => (
              <Link key={product.slug} href={`/products/${product.slug}`}>
                {product.name}
              </Link>
            ))}
            <Link href="/products#sofas" className="text-[#dcc7a0]!">
              قسم الكنب والمجالس
            </Link>
            {SOFA_PRODUCTS.slice(0, 3).map((sofa) => (
              <Link key={sofa.slug} href={`/products/${sofa.slug}`}>
                {sofa.name}
              </Link>
            ))}
          </div>

          {/* Col 3: Company / Links */}
          <div className="qr-foot-col hidden md:block">
            <h4 className="mb-4 text-xs font-semibold tracking-wider text-[#d29a8c]">المؤسسة</h4>
            <Link href="/">الرئيسية</Link>
            <Link href="/about">من نحن</Link>
            <Link href="/products">جميع الستائر والكنب</Link>
            <Link href="/gallery">معرض الأعمال المنفذة</Link>
            <Link href="/blog">مدونة الستائر والتصميم</Link>
            <Link href="/faq">الأسئلة الشائعة والضمان</Link>
            <Link href="/contact">حجز موعد أخذ المقاسات</Link>
          </div>

          <div className="grid gap-2 md:hidden">
            <details className="group rounded-lg border border-white/10 bg-[#20160e]">
              <summary className="flex cursor-pointer list-none items-center justify-between px-4 py-3 text-sm font-semibold text-[#d29a8c]">
                الستائر والكنب
                <span className="text-lg transition-transform group-open:rotate-45">+</span>
              </summary>
              <div className="grid grid-cols-1 gap-1 border-t border-white/10 px-4 py-3">
                {CURTAIN_PRODUCTS.map((product) => (
                  <Link
                    key={product.slug}
                    href={`/products/${product.slug}`}
                    className="py-1.5 text-sm text-[#cabfa6]"
                  >
                    {product.name}
                  </Link>
                ))}
                <Link href="/products#sofas" className="py-1.5 text-sm text-[#dcc7a0]">
                  قسم الكنب والمجالس
                </Link>
                {SOFA_PRODUCTS.slice(0, 3).map((sofa) => (
                  <Link
                    key={sofa.slug}
                    href={`/products/${sofa.slug}`}
                    className="py-1.5 text-sm text-[#cabfa6]"
                  >
                    {sofa.name}
                  </Link>
                ))}
              </div>
            </details>

            <details className="group rounded-lg border border-white/10 bg-[#20160e]">
              <summary className="flex cursor-pointer list-none items-center justify-between px-4 py-3 text-sm font-semibold text-[#d29a8c]">
                المؤسسة
                <span className="text-lg transition-transform group-open:rotate-45">+</span>
              </summary>
              <div className="grid grid-cols-2 gap-x-3 border-t border-white/10 px-4 py-3">
                <Link href="/" className="py-1.5 text-sm text-[#cabfa6]">الرئيسية</Link>
                <Link href="/about" className="py-1.5 text-sm text-[#cabfa6]">من نحن</Link>
                <Link href="/gallery" className="py-1.5 text-sm text-[#cabfa6]">معرض الأعمال</Link>
                <Link href="/blog" className="py-1.5 text-sm text-[#cabfa6]">المدونة</Link>
                <Link href="/faq" className="py-1.5 text-sm text-[#cabfa6]">الأسئلة الشائعة</Link>
                <Link href="/contact" className="py-1.5 text-sm text-[#cabfa6]">حجز موعد قياس</Link>
              </div>
            </details>
          </div>

          {/* Col 4: Showroom Map + Icon-Led Info */}
          <div className="md:col-span-2 lg:col-span-1">
            <h4 className="mb-4 text-xs font-semibold tracking-wider text-[#d29a8c]">زر معرضنا</h4>

            <a
              href={BUSINESS.googleMapsProfileUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`موقع ${BUSINESS.name} على خرائط Google`}
              className="qr-foot-map"
            >
              <iframe
                height="148"
                width="100%"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                src={`https://maps.google.com/maps?q=${BUSINESS.geo.lat},${BUSINESS.geo.lng}&t=&z=15&ie=UTF8&iwloc=&output=embed`}
                title={`خريطة موقع ${BUSINESS.name} في أسواق العويس بالرياض`}
                style={{ border: 0, pointerEvents: 'none', display: 'block' }}
              />
            </a>

            <div className="mt-1 grid">
              <a
                href={BUSINESS.googleMapsProfileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="qr-foot-info-row"
              >
                <MapPin className="mt-0.5 h-4.5 w-4.5 shrink-0 text-[#d29a8c]" />
                <span>
                  <b className="font-semibold text-[#cabfa6]">{BUSINESS.name}</b>،{' '}
                  {BUSINESS.streetAddress}
                </span>
              </a>

              <div className="qr-foot-info-row">
                <Clock className="mt-0.5 h-4.5 w-4.5 shrink-0 text-[#d29a8c]" />
                <span>
                  السبت – الخميس: 9:00 ص – 11:00 م
                  <br />
                  الجمعة: 1:00 ظهراً – 11:00 مساءً
                </span>
              </div>

              <a href={BUSINESS.telHref} className="qr-foot-info-row">
                <Phone className="mt-0.5 h-4.5 w-4.5 shrink-0 text-[#d29a8c]" />
                <span>
                  <bdi dir="ltr">{BUSINESS.phoneDisplay}</bdi>
                </span>
              </a>
              <a href={BUSINESS.secondaryTelHref} className="qr-foot-info-row">
                <Phone className="mt-0.5 h-4.5 w-4.5 shrink-0 text-[#d29a8c]" />
                <span>
                  <bdi dir="ltr">{BUSINESS.secondaryPhoneDisplay}</bdi>
                </span>
              </a>

              <a href="mailto:qalb.riyadh@gmail.com" className="qr-foot-info-row">
                <Mail className="mt-0.5 h-4.5 w-4.5 shrink-0 text-[#d29a8c]" />
                <bdi dir="ltr">qalb.riyadh@gmail.com</bdi>
              </a>

              <a
                href={BUSINESS.googleMapsProfileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="qr-foot-info-row"
              >
                <ShieldCheck className="mt-0.5 h-4.5 w-4.5 shrink-0 text-[#d29a8c]" />
                <span>
                  تقييم {GOOGLE_REVIEWS_SUMMARY.ratingValue} ★ ({GOOGLE_REVIEWS_SUMMARY.reviewCount}{' '}
                  مراجعة) · ضمان {BUSINESS.warrantyYears} سنوات
                </span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-center text-xs text-[#a99c84] sm:flex-row sm:text-right">
          <span>
            © {new Date().getFullYear()} <span className="text-[#d29a8c]">{BUSINESS.name}</span> ·
            جميع الحقوق محفوظة
            . <Link  href={"https://wa.me/967775995459"} target="_blank" rel="noopener noreferrer">By Omar Al-Athwary</Link>
          </span>
          
          <span className="flex items-center gap-3">
            <Link href="/faq" className="underline underline-offset-4 hover:text-[#f3ecdd]">
              الأسئلة الشائعة
            </Link>
            <span>·</span>
            <Link href="/contact" className="underline underline-offset-4 hover:text-[#f3ecdd]">
              احجز موعد قياس
            </Link>
          </span>
        </div>
      </div>
    </footer>
  )
}
