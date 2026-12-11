'use client'

import { useState } from 'react'
import { Plus } from 'lucide-react'
import type { FaqItem } from '@/lib/site-data'

export function FaqAccordion({ items, tone = 'dark' }: { items: FaqItem[]; tone?: 'dark' | 'light' }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0)
  const isLight = tone === 'light'

  return (
    <div
      className={`mx-auto max-w-[820px] divide-y ${
        isLight ? 'divide-black/12 border-b border-black/12' : 'divide-white/12 border-b border-white/12'
      }`}
    >
      {items.map((item, idx) => {
        const isOpen = openIndex === idx
        return (
          <div key={item.question}>
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              className={`qr-display flex w-full items-center justify-between gap-4 py-5 text-right text-lg font-medium transition-colors sm:py-5.5 sm:text-xl ${
                isLight
                  ? 'text-[#0e1110] hover:text-[#703428]'
                  : 'text-[#f3ecdd] hover:text-[#e6b6a8]'
              }`}
            >
              <span>{item.question}</span>
              <Plus
                className={`h-5 w-5 shrink-0 ${
                  isLight ? 'text-[#9e6c55]' : 'text-[#d29a8c]'
                } transition-transform duration-300 ${
                  isOpen ? 'rotate-45' : ''
                }`}
              />
            </button>
            {isOpen && (
              <div
                className={`max-w-[72ch] pb-5.5 text-sm leading-loose sm:text-base ${
                  isLight ? 'text-[#5a4d3a]' : 'text-[#cabfa6]'
                }`}
              >
                {item.answer}
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
}
