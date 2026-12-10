'use client'

import { useState } from 'react'

export function ProductGallery({ images, title }: { images: string[]; title: string }) {
  const [active, setActive] = useState(0)
  const current = images[active] ?? images[0]

  return (
    <div className="space-y-3">
      <div className="aspect-[4/3] overflow-hidden rounded-2xl border border-white/15 bg-[#20160e]">
        <img
          src={current}
          alt={`${title} — صورة ${active + 1}`}
          className="h-full w-full object-cover"
        />
      </div>
      {images.length > 1 && (
        <div className="grid grid-cols-4 gap-2.5 sm:grid-cols-6">
          {images.map((img, idx) => (
            <button
              key={img}
              type="button"
              onClick={() => setActive(idx)}
              className={`aspect-square overflow-hidden rounded-xl border transition-all ${
                idx === active
                  ? 'border-[#d29a8c] ring-2 ring-[#d29a8c]/40'
                  : 'border-white/15 opacity-70 hover:opacity-100'
              }`}
            >
              <img
                src={img}
                alt={`${title} مصغرة ${idx + 1}`}
                className="h-full w-full object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
