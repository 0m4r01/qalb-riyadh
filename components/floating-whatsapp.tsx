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
      <a
        href={BUSINESS.telHref}
        aria-label={`اتصل بمؤسسة قلب الرياض للستائر على ${BUSINESS.phoneDisplay}`}
        className="fixed bottom-[84px] left-5 z-40 flex h-[52px] w-[52px] items-center justify-center rounded-full border border-[#dcc7a0]/40 bg-[#221710] text-[#dcc7a0] shadow-[0_10px_30px_-8px_rgba(0,0,0,0.5)] transition-all duration-300 hover:scale-105 hover:bg-[#703428] hover:text-[#f4ecdd] sm:bottom-[92px] sm:left-6 sm:h-[58px] sm:w-[58px]"
      >
        <Phone className="h-5 w-5 sm:h-6 sm:w-6" />
      </a>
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
