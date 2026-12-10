'use client'

import { useState } from 'react'
import { X } from 'lucide-react'
import { BUSINESS, GALLERY_ITEMS, buildWhatsAppUrl, type GalleryItem } from '@/lib/site-data'
import { WhatsAppIcon } from '@/components/whatsapp-icon'

export function GalleryGrid() {
  const [filter, setFilter] = useState<'all' | 'curtains' | 'sofas'>('all')
  const [lightbox, setLightbox] = useState<GalleryItem | null>(null)

  const filtered =
    filter === 'all' ? GALLERY_ITEMS : GALLERY_ITEMS.filter((item) => item.category === filter)

  return (
    <div>
      <div className="mb-10 flex flex-wrap items-center justify-center gap-2.5">
        {[
          { key: 'all', label: 'جميع الأعمال' },
          { key: 'curtains', label: 'أعمال الستائر' },
          { key: 'sofas', label: 'الكنب والمجالس' },
        ].map((tab) => {
          const active = filter === tab.key
          return (
            <button
              key={tab.key}
              type="button"
              onClick={() => setFilter(tab.key as 'all' | 'curtains' | 'sofas')}
              className={`rounded-full border px-5 py-2 text-xs font-semibold transition-all sm:text-sm ${
                active
                  ? 'border-[#d29a8c] bg-[#703428] text-[#f4ecdd]'
                  : 'border-[rgba(241,233,218,0.2)] bg-[#20160e] text-[#cabfa6] hover:border-[#d29a8c]/50 hover:text-[#f3ecdd]'
              }`}
            >
              {tab.label}
            </button>
          )
        })}
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setLightbox(item)}
            className="group qr-card-surface relative overflow-hidden rounded-xl text-right"
          >
            <div className="qr-media-frame aspect-[4/3]">
              <img
                src={item.image}
                alt={item.title}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            <div className="p-4.5">
              <span className="inline-block text-[11px] font-semibold text-[#d29a8c]">
                {item.tag}
              </span>
              <h3 className="mt-1 text-base font-semibold text-[#f3ecdd]">{item.title}</h3>
            </div>
          </button>
        ))}
      </div>

      {lightbox && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          onClick={() => setLightbox(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-4xl overflow-hidden rounded-xl border border-white/20 bg-[#20160e]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightbox(null)}
              aria-label="إغلاق الصورة"
              className="absolute top-3 left-3 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/70 text-[#f3ecdd] transition-colors hover:border-[#d29a8c]"
            >
              <X className="h-5 w-5" />
            </button>
            <div className="max-h-[75vh] overflow-hidden bg-black">
              <img
                src={lightbox.image}
                alt={lightbox.title}
                className="mx-auto max-h-[75vh] w-auto object-contain"
              />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 p-4">
              <div>
                <span className="text-xs font-semibold text-[#d29a8c]">{lightbox.tag}</span>
                <p className="text-base font-semibold text-[#f3ecdd]">{lightbox.title}</p>
              </div>
              <a
                href={buildWhatsAppUrl(
                  `السلام عليكم، أعجبني نموذج "${lightbox.title}" من معرض ${BUSINESS.name} وأرغب بتنفيذ مثله.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="qr-btn-primary px-4 py-2 text-xs"
              >
                <WhatsAppIcon className="h-3.5 w-3.5" />
                <span>اطلب تصميم مشابه</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
