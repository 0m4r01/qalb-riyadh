import {
  BUSINESS,
  GOOGLE_REVIEWS,
  GOOGLE_REVIEWS_SUMMARY,
} from '@/lib/site-data'

export function GoogleReviewsBand({ limit = 3 }: { limit?: number }) {
  const reviews = GOOGLE_REVIEWS.slice(0, limit)
  const fillPercent = Math.round((GOOGLE_REVIEWS_SUMMARY.ratingValue / 5) * 100)

  return (
    <section className="border-y border-black/10 bg-[#f3ead9] py-16 text-[#160f0a] lg:py-22">
      <div className="qr-container">
        <div className="mx-auto mb-7 max-w-2xl text-center">
          <span className="inline-block text-xs font-bold tracking-wider text-[#a8623f]">
            آراء عملائنا الموثّقة
          </span>
          <h2 className="mt-2 text-3xl font-semibold text-[#160f0a] sm:text-4xl">
            موثوقون في بيوت الرياض
          </h2>
        </div>

        <div className="mb-10 flex flex-col items-center gap-2.5 text-center">
          <div className="inline-flex items-center gap-3">
            <b className="qr-display text-4xl font-semibold leading-none text-[#160f0a]">
              {GOOGLE_REVIEWS_SUMMARY.ratingValue}
            </b>
            <span
              dir="ltr"
              aria-label={`تقييم ${GOOGLE_REVIEWS_SUMMARY.ratingValue} من 5`}
              className="text-xl tracking-[0.14em]"
              style={{
                background: `linear-gradient(90deg, #c2754b ${fillPercent}%, rgba(22,15,10,0.18) ${fillPercent}%)`,
                WebkitBackgroundClip: 'text',
                backgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              ★★★★★
            </span>
          </div>

          <a
            href={BUSINESS.googleMapsProfileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="border-b border-[#160f0a]/30 pb-0.5 text-xs font-medium text-[#6a5d48] transition-colors hover:border-[#a8623f] hover:text-[#a8623f]"
          >
            تقييم {GOOGLE_REVIEWS_SUMMARY.ratingValue} على Google · {GOOGLE_REVIEWS_SUMMARY.reviewCount} مراجعة
          </a>

          <div className="mt-2 flex flex-wrap items-center justify-center gap-2">
            {GOOGLE_REVIEWS_SUMMARY.topTags.map((tag) => (
              <span
                key={tag.label}
                className="rounded-full border border-[#160f0a]/12 bg-[#fdf8ec] px-3 py-1 text-[11px] font-semibold text-[#5a4d3a]"
              >
                {tag.label} ({tag.count})
              </span>
            ))}
          </div>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {reviews.map((rev) => (
            <article
              key={rev.id}
              className="flex flex-col justify-between gap-4 rounded-xl border border-[#160f0a]/10 bg-[#fdf8ec] p-6 shadow-[0_14px_30px_-20px_rgba(22,15,10,0.35)]"
            >
              <div>
                <div
                  dir="ltr"
                  aria-label={`${rev.stars} نجوم`}
                  className="mb-3 inline-block text-sm tracking-[0.12em] text-[#c2754b]"
                >
                  {'★'.repeat(rev.stars)}
                </div>
                <p className="text-[15px] leading-relaxed text-[#41342a]">{rev.text}</p>
              </div>

              <div className="flex items-center gap-3 pt-1">
                <div className="qr-display flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#d29a8c] to-[#a96a4d] text-base font-semibold text-[#fff7ea]">
                  {rev.initial}
                </div>
                <div>
                  <div className="text-sm font-semibold text-[#160f0a]">{rev.authorLabel}</div>
                  <div className="text-[11px] text-[#8a7866]">{rev.sourceLabel}</div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
