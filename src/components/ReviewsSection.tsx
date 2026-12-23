import { useState } from 'react';
import { ArrowUpRight, Star } from 'lucide-react';
import {
  DIRECTORY_REVIEWS,
  GOOGLE_REVIEW_PLACEHOLDERS,
  SALON_INFO,
} from '../data/salonData';

type ReviewTab = 'google' | 'directories';

function StarRow({ count = 5 }: { count?: number }) {
  return (
    <div
      className="flex items-center gap-0.5 text-[#D4AF77]"
      aria-label={`${count} out of 5 stars`}
    >
      {Array.from({ length: count }).map((_, idx) => (
        <Star key={idx} className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
      ))}
    </div>
  );
}

export function ReviewsSection() {
  const [activeTab, setActiveTab] = useState<ReviewTab>('directories');

  return (
    <section
      id="reviews"
      className="bg-[#F8F5EF] py-20 text-[#171615] md:py-28"
    >
      <div className="mx-auto w-full max-w-[1280px] px-6 md:px-10">
        <div className="max-w-2xl">
          <p className="mb-4 text-xs font-medium tracking-[0.2em] text-[#8C6A34] uppercase">
            Client Reputation
          </p>
          <h2 className="font-display text-[clamp(2.15rem,4vw,3.4rem)] leading-[1.1] font-medium text-[#171615]">
            Google reviews and trusted client voices
          </h2>
          <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-[#5C564E]">
            Rated {SALON_INFO.googleRating} stars across approximately 1,500
            customer reviews on Google, making Sparkle Matrix Salon one of
            Saharanpur’s most trusted beauty destinations.
          </p>
        </div>

        {/* Prominent Verified Google Business Summary Card */}
        <div className="mt-10 flex flex-col justify-between gap-8 border border-[#D4AF77]/35 bg-[#0B0B0B] p-8 text-[#F8F5EF] md:flex-row md:items-center md:p-10">
          <div className="flex flex-wrap items-center gap-6">
            <p className="font-display text-6xl leading-none font-semibold text-[#D4AF77] tabular-nums">
              {SALON_INFO.googleRating}
            </p>
            <div>
              <StarRow count={5} />
              <p className="mt-2 text-sm font-medium text-[#F8F5EF]">
                Google Business Profile Rating
              </p>
              <p className="mt-0.5 text-xs text-[#B8B0A4] tabular-nums">
                Based on {SALON_INFO.googleReviewCountExact} public Google reviews
              </p>
            </div>
          </div>

          <a
            href={SALON_INFO.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[46px] shrink-0 items-center justify-center gap-2 whitespace-nowrap bg-[#D4AF77] px-7 py-3 text-xs font-semibold tracking-[0.14em] text-[#0B0B0B] uppercase transition-colors hover:bg-[#E5C99B]"
          >
            Read All Google Reviews
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        {/* Switcher: Live Google Feed Slots vs Verified Public Directory Highlights */}
        <div
          role="tablist"
          aria-label="Review source tabs"
          className="mt-10 flex flex-wrap gap-2"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'directories'}
            onClick={() => setActiveTab('directories')}
            className={`min-h-[42px] cursor-pointer whitespace-nowrap px-5 py-2.5 text-xs font-medium tracking-[0.12em] uppercase transition-colors ${
              activeTab === 'directories'
                ? 'bg-[#0B0B0B] text-[#D4AF77]'
                : 'border border-[#171615]/20 bg-transparent text-[#171615] hover:border-[#0B0B0B]'
            }`}
          >
            Public Directory Highlights (6)
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'google'}
            onClick={() => setActiveTab('google')}
            className={`min-h-[42px] cursor-pointer whitespace-nowrap px-5 py-2.5 text-xs font-medium tracking-[0.12em] uppercase transition-colors ${
              activeTab === 'google'
                ? 'bg-[#0B0B0B] text-[#D4AF77]'
                : 'border border-[#171615]/20 bg-transparent text-[#171615] hover:border-[#0B0B0B]'
            }`}
          >
            Google Business Profile (API Ready)
          </button>
        </div>

        {activeTab === 'google' ? (
          <div data-testid="google-reviews-panel" className="mt-8">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {GOOGLE_REVIEW_PLACEHOLDERS.map((slot) => (
                <article
                  key={slot.id}
                  className="flex min-h-[210px] flex-col justify-between gap-6 border border-dashed border-[#171615]/25 bg-[#E8DFD2]/55 p-7"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <StarRow count={5} />
                      <span className="text-xs text-[#5C564E]">
                        {slot.slotLabel}
                      </span>
                    </div>
                    <p className="mt-4 text-sm leading-relaxed text-[#5C564E]">
                      {slot.summary}
                    </p>
                  </div>
                  <div className="border-t border-[#171615]/10 pt-4 text-xs text-[#5C564E]">
                    <span className="font-semibold text-[#171615]">
                      Awaiting Live Google Sync
                    </span>
                    <span aria-hidden="true" className="mx-2">
                      ·
                    </span>
                    <span>Authentic Reviews Only</span>
                  </div>
                </article>
              ))}
            </div>

            <div className="mt-6 flex flex-col justify-between gap-4 border border-[#D4AF77]/45 bg-[#E8DFD2]/40 p-5 text-sm text-[#171615] sm:flex-row sm:items-center">
              <p className="max-w-[70ch] text-[#5C564E]">
                <strong className="font-semibold text-[#171615]">
                  Authenticity Notice:
                </strong>{' '}
                Individual Google review text cannot be pulled statically
                without a Google Places API connection. No names, quotes, or
                dates are fabricated. View genuine indexed reviews in{' '}
                <em>Public Directory Highlights</em> or open Google Maps directly.
              </p>
              <a
                href={SALON_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] shrink-0 items-center justify-center whitespace-nowrap border border-[#171615]/30 px-4 py-2 text-xs font-medium tracking-[0.12em] text-[#171615] uppercase transition-colors hover:bg-[#0B0B0B] hover:text-[#F8F5EF]"
              >
                Open Google Maps
              </a>
            </div>
          </div>
        ) : (
          <div
            data-testid="directory-reviews-panel"
            className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
          >
            {DIRECTORY_REVIEWS.map((review) => (
              <article
                key={review.id}
                className="flex min-h-[210px] flex-col justify-between gap-6 border border-[#171615]/12 bg-white p-7 transition-colors hover:border-[#D4AF77]"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <StarRow count={review.stars} />
                    <span className="text-xs font-medium text-[#8C6A34] tabular-nums">
                      {review.ratingLabel} · {review.source}
                    </span>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-[#171615]">
                    “{review.quote}”
                  </p>
                </div>

                <div className="flex items-center gap-3 border-t border-[#171615]/10 pt-4">
                  <div
                    aria-hidden="true"
                    className="font-display flex h-10 w-10 shrink-0 items-center justify-center bg-[#0B0B0B] text-lg font-semibold text-[#D4AF77]"
                  >
                    {review.initial}
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-[#171615]">
                      {review.author}
                    </p>
                    <p className="text-xs text-[#5C564E]">{review.note}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
