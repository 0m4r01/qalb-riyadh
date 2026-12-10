'use client'

import { useState } from 'react'
import { Plus } from 'lucide-react'
import type { FaqItem } from '@/lib/site-data'

export function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <div className="mx-auto max-w-[820px] divide-y divide-white/12 border-b border-white/12">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx
        return (
          <div key={item.question}>
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              className="qr-display flex w-full items-center justify-between gap-4 py-5 text-right text-lg font-medium text-[#f3ecdd] transition-colors hover:text-[#e6b6a8] sm:py-5.5 sm:text-xl"
            >
              <span>{item.question}</span>
              <Plus
                className={`h-5 w-5 shrink-0 text-[#d29a8c] transition-transform duration-300 ${
                  isOpen ? 'rotate-45' : ''
                }`}
              />
            </button>
            {isOpen && (
              <div className="max-w-[72ch] pb-5.5 text-sm leading-loose text-[#cabfa6] sm:text-base">
                {item.answer}
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
}
