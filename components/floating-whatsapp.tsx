'use client'

import { useEffect, useState } from 'react'
import { ArrowUp, Phone } from 'lucide-react'
import { BUSINESS, buildWhatsAppUrl } from '@/lib/site-data'
import { WhatsAppIcon } from '@/components/whatsapp-icon'

export function FloatingWhatsApp() {
  const [showBackToTop, setShowBackToTop] = useState(false)

  useEffect(() => {
    const updateVisibility = () => setShowBackToTop(window.scrollY > 300)
    updateVisibility()
    window.addEventListener('scroll', updateVisibility, { passive: true })
    return () => window.removeEventListener('scroll', updateVisibility)
  }, [])

  return (
    <>
      <details className="group fixed bottom-[84px] left-5 z-40 sm:bottom-[92px] sm:left-6">
        <summary
          aria-label="عرض أرقام الاتصال"
          className="grid h-[52px] w-[52px] cursor-pointer list-none place-items-center rounded-full border border-[#dcc7a0]/40 bg-[#221710] text-[#dcc7a0] shadow-[0_10px_30px_-8px_rgba(0,0,0,0.5)] transition-all duration-300 hover:scale-105 hover:bg-[#703428] hover:text-[#f4ecdd] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d29a8c] [&::-webkit-details-marker]:hidden sm:h-[58px] sm:w-[58px]"
        >
          <Phone className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden="true" />
        </summary>
        <div
          dir="rtl"
          className="absolute bottom-full left-0 mb-3 w-64 rounded-2xl border border-[#dcc7a0]/25 bg-[#20160e]/95 p-3 text-right shadow-[0_16px_40px_-12px_rgba(0,0,0,0.75)] backdrop-blur-md"
        >
          <p className="px-2 pb-2 text-xs font-semibold text-[#dcc7a0]">اختر رقم الاتصال</p>
          <a
            href={BUSINESS.telHref}
            aria-label={`اتصل على الرقم الرئيسي ${BUSINESS.phoneDisplay}`}
            className="block rounded-xl px-3 py-2 transition-colors hover:bg-white/5 focus-visible:outline-2 focus-visible:outline-[#d29a8c]"
          >
            <span className="block text-[11px] text-[#a99c84]">الرقم الرئيسي</span>
            <bdi dir="ltr" className="mt-0.5 block text-sm font-semibold text-[#f3ecdd]">
              {BUSINESS.phoneDisplay}
            </bdi>
          </a>
          <a
            href={BUSINESS.secondaryTelHref}
            aria-label={`اتصل على الرقم الإضافي ${BUSINESS.secondaryPhoneDisplay}`}
            className="mt-1 block rounded-xl px-3 py-2 transition-colors hover:bg-white/5 focus-visible:outline-2 focus-visible:outline-[#d29a8c]"
          >
            <span className="block text-[11px] text-[#a99c84]">رقم إضافي</span>
            <bdi dir="ltr" className="mt-0.5 block text-sm font-semibold text-[#f3ecdd]">
              {BUSINESS.secondaryPhoneDisplay}
            </bdi>
          </a>
        </div>
      </details>
      <a
        href={buildWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="تواصل عبر واتساب مع مؤسسة قلب الرياض للستائر"
        className="fixed bottom-5 left-5 z-40 flex h-[52px] w-[52px] items-center justify-center rounded-full bg-[#703428] text-[#f4ecdd] shadow-[0_10px_30px_-8px_rgba(112,52,40,0.65)] transition-all duration-300 hover:scale-105 hover:shadow-[0_14px_36px_-8px_rgba(112,52,40,0.75)] sm:bottom-6 sm:left-6 sm:h-[58px] sm:w-[58px]"
      >
        <WhatsAppIcon className="h-[27px] w-[27px] sm:h-[30px] sm:w-[30px]" />
      </a>
      {showBackToTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="العودة إلى أعلى الصفحة"
          className="fixed right-5 bottom-5 z-40 flex h-[52px] w-[52px] items-center justify-center rounded-full border border-[#dcc7a0]/40 bg-[#221710] text-[#dcc7a0] shadow-[0_10px_30px_-8px_rgba(0,0,0,0.5)] transition-all duration-300 hover:scale-105 hover:bg-[#703428] hover:text-[#f4ecdd] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d29a8c] sm:right-6 sm:bottom-6 sm:h-[58px] sm:w-[58px]"
        >
          <ArrowUp className="h-5 w-5 sm:h-6 sm:w-6" />
        </button>
      )}
    </>
  )
}
