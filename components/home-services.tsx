'use client'

import { useEffect, useRef, useState, type TouchEvent } from 'react'
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  CreditCard,
  MapPin,
  Ruler,
  ShieldCheck,
  Sparkles,
  Wrench,
} from 'lucide-react'
import type { FreeServiceItem } from '@/lib/site-data'

const SERVICE_ICONS: Record<string, typeof Ruler> = {
  'measure-samples': Ruler,
  'free-install': Wrench,
  'steam-iron': Sparkles,
  'all-riyadh': MapPin,
  'warranty-5y': ShieldCheck,
  cod: CreditCard,
}

const AUTOPLAY_DELAY = 2000

export function HomeServices({ services }: { services: FreeServiceItem[] }) {
  const [activeIndex, setActiveIndex] = useState(0)
  const [direction, setDirection] = useState<'next' | 'previous'>('next')
  const [isHovered, setIsHovered] = useState(false)
  const [isTouching, setIsTouching] = useState(false)
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false)
  const touchStartX = useRef<number | null>(null)
  const service = services[activeIndex]
  const isAutoAdvancing =
    services.length > 1 && !isHovered && !isTouching && !prefersReducedMotion

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    const updatePreference = () => setPrefersReducedMotion(mediaQuery.matches)
    updatePreference()
    mediaQuery.addEventListener('change', updatePreference)
    return () => mediaQuery.removeEventListener('change', updatePreference)
  }, [])

  useEffect(() => {
    if (!isAutoAdvancing) return

    const timeout = window.setTimeout(() => {
      setDirection('next')
      setActiveIndex((index) => (index + 1) % services.length)
    }, AUTOPLAY_DELAY)

    return () => window.clearTimeout(timeout)
  }, [activeIndex, isAutoAdvancing, services.length])

  if (!service) return null

  const Icon = SERVICE_ICONS[service.id] ?? CheckCircle2
  const showPrevious = () => {
    setDirection('previous')
    setActiveIndex((index) => (index - 1 + services.length) % services.length)
  }
  const showNext = () => {
    setDirection('next')
    setActiveIndex((index) => (index + 1) % services.length)
  }
  const handleTouchStart = (event: TouchEvent<HTMLElement>) => {
    touchStartX.current = event.touches[0]?.clientX ?? null
    setIsTouching(true)
  }
  const handleTouchEnd = (event: TouchEvent<HTMLElement>) => {
    const startX = touchStartX.current
    const endX = event.changedTouches[0]?.clientX
    touchStartX.current = null
    setIsTouching(false)

    if (startX === null || endX === undefined || Math.abs(endX - startX) < 45) return
    if (endX < startX) showNext()
    else showPrevious()
  }

  return (
    <div
      role="region"
      aria-label="خدماتنا"
      aria-roledescription="عارض بطاقات"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <article
        key={service.id}
        aria-live={isAutoAdvancing ? 'off' : 'polite'}
        aria-atomic="true"
        aria-roledescription="بطاقة خدمة"
        data-direction={direction}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        onTouchCancel={() => {
          touchStartX.current = null
          setIsTouching(false)
        }}
        className="qr-service-reveal relative isolate h-[360px] touch-pan-y overflow-hidden rounded-2xl border border-[#d29a8c]/25 bg-[linear-gradient(135deg,#2c1f15_0%,#20160e_58%,#160f0a_100%)] p-5 sm:h-[400px] sm:p-10 lg:h-[350px]"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-12 -top-14 -z-10 text-[#d29a8c]/[0.06]"
        >
          <Icon className="h-72 w-72" strokeWidth={0.8} />
        </div>

        <div className="relative flex h-full flex-col">
          <div className="flex items-center justify-between gap-4">
            <span className="qr-eyebrow">تفاصيل الخدمة</span>
            <span className="rounded-full border border-[#d29a8c]/25 bg-[#160f0a]/40 px-3 py-1 text-[11px] text-[#e6b6a8]">
              {service.badge}
            </span>
          </div>

          <div className="mt-4 flex flex-1 flex-col justify-center sm:mt-5 lg:mt-0 lg:flex-row lg:items-center lg:gap-10">
            <div className="mb-4 grid h-12 w-12 shrink-0 place-items-center rounded-2xl border border-[#d29a8c]/25 bg-[#d29a8c]/10 text-[#e6b6a8] sm:mb-5 lg:order-2 lg:mb-0 lg:h-24 lg:w-24">
              <Icon className="h-7 w-7 lg:h-11 lg:w-11" strokeWidth={1.5} />
            </div>
            <div className="lg:order-1 lg:flex-1">
              <h3 className="max-w-[22ch] text-xl font-semibold leading-snug text-[#f3ecdd] sm:text-2xl lg:text-3xl">
                {service.title}
              </h3>
              <p className="mt-3 max-w-[65ch] text-sm leading-relaxed text-[#cabfa6] sm:mt-4 sm:text-base sm:leading-loose">
                {service.description}
              </p>
            </div>
          </div>

          <div className="mt-3 flex items-center justify-between border-t border-white/10 pt-3 text-[10px] text-[#8d8068] sm:mt-4 sm:pt-4 sm:text-xs">
            <span>مؤسسة قلب الرياض</span>
          </div>
        </div>
      </article>

      <div className="mt-4 flex items-center gap-2 sm:hidden">
        <button
          type="button"
          aria-label="الخدمة السابقة"
          onClick={showPrevious}
          className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-[#703428] bg-[#703428] text-[#f3ecdd] shadow-sm transition-colors hover:border-[#5a2920] hover:bg-[#5a2920] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#703428]"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
        <div
          aria-label="مؤشر التنقل"
          className="flex min-w-0 flex-1 items-center justify-center gap-1"
        >
          {services.map((item, index) => (
            <button
              key={item.id}
              type="button"
              aria-label={`عرض خدمة ${item.title}`}
              aria-current={index === activeIndex ? 'step' : undefined}
              onClick={() => {
                setDirection(index >= activeIndex ? 'next' : 'previous')
                setActiveIndex(index)
              }}
              className="grid h-8 w-4 place-items-center"
            >
              <span className={`h-1 rounded-full transition-all ${index === activeIndex ? 'w-4 bg-[#703428]' : 'w-1 bg-[#9e8d73]'}`} />
            </button>
          ))}
        </div>
        <button
          type="button"
          aria-label="الخدمة التالية"
          onClick={showNext}
          className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-[#703428] bg-[#703428] text-[#f3ecdd] shadow-sm transition-colors hover:border-[#5a2920] hover:bg-[#5a2920] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#703428]"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
      </div>

      <div className="mt-4 hidden items-center justify-between gap-4 sm:flex">
        <button
          type="button"
          aria-label="الخدمة السابقة"
          onClick={showPrevious}
          // className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/15 text-[#cabfa6] transition-colors hover:border-[#d29a8c] hover:text-[#e6b6a8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d29a8c]"
          className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-[#703428] bg-[#703428] text-[#f3ecdd] shadow-sm transition-colors hover:border-[#5a2920] hover:bg-[#5a2920] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#703428]"
        >
          <ChevronRight className="h-5 w-5" />
        </button>

        <div role="group" aria-label="التنقل بين الخدمات" className="flex items-center gap-1">
          {services.map((item, index) => (
            <button
              key={item.id}
              type="button"
              aria-label={`عرض خدمة ${item.title}`}
              aria-current={index === activeIndex ? 'step' : undefined}
              onClick={() => {
                setDirection(index >= activeIndex ? 'next' : 'previous')
                setActiveIndex(index)
              }}
              className="grid h-10 w-6 shrink-0 place-items-center focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#703428]"
            >
              <span
                className={`h-1.5 rounded-full transition-all duration-300 motion-reduce:transition-none ${
                  index === activeIndex ? 'w-5 bg-[#703428]' : 'w-1.5 bg-[#9e8d73]'
                }`}
              />
            </button>
          ))}
        </div>

        <button
          type="button"
          aria-label="الخدمة التالية"
          onClick={showNext}
          className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-[#703428] bg-[#703428] text-[#f3ecdd] shadow-sm transition-colors hover:border-[#5a2920] hover:bg-[#5a2920] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#703428]"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
      </div>
    </div>
  )
}
