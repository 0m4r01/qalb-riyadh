import { buildWhatsAppUrl } from '@/lib/site-data'
import { WhatsAppIcon } from '@/components/whatsapp-icon'

export function FloatingWhatsApp() {
  return (
    <a
      href={buildWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="تواصل عبر واتساب مع مؤسسة قلب الرياض للستائر"
      className="fixed bottom-5 left-5 z-40 flex h-[52px] w-[52px] items-center justify-center rounded-full bg-[#703428] text-[#f4ecdd] shadow-[0_10px_30px_-8px_rgba(112,52,40,0.65)] transition-all duration-300 hover:scale-105 hover:shadow-[0_14px_36px_-8px_rgba(112,52,40,0.75)] sm:bottom-6 sm:left-6 sm:h-[58px] sm:w-[58px]"
    >
      <WhatsAppIcon className="h-[27px] w-[27px] sm:h-[30px] sm:w-[30px]" />
    </a>
  )
}
