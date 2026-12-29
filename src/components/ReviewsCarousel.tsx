import { useState } from 'react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { CUSTOMER_REVIEWS, STORE_INFO } from '../data/storeConfig';
import { ScrollReveal } from './ScrollReveal';

export function ReviewsCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const total = CUSTOMER_REVIEWS.length;
  const current = CUSTOMER_REVIEWS[activeIndex];

  function goPrev() {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }

  function goNext() {
    setActiveIndex((prev) => (prev + 1) % total);
  }

  return (
    <section id="reviews" className="border-t border-slate-200 bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-xl">
              <p className="text-sm font-medium text-blue-700">Customer Reviews</p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
                Trusted by Families Across Sawarde
              </h2>
              <p className="mt-2 text-base text-slate-600">
                Overall {STORE_INFO.reviewLabel} · Highlighted 5-star customer stories praising easy
                installation and polite service.
              </p>
            </div>

            {/* Carousel Controls */}
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous customer review"
                className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-300 bg-white text-slate-800 transition-colors hover:bg-slate-100"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Next customer review"
                className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-300 bg-white text-slate-800 transition-colors hover:bg-slate-100"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Active Featured Review Card */}
          <div
            className="mt-8 rounded-2xl border border-slate-200 bg-[#FAFAF9] p-6 sm:p-10"
            aria-live="polite"
          >
            <div className="flex items-center gap-1 text-amber-500" aria-label={`${current.rating} out of 5 stars`}>
              {Array.from({ length: current.rating }).map((_, idx) => (
                <Star key={idx} className="h-4 w-4 fill-current" aria-hidden="true" />
              ))}
              <span className="ml-2 text-xs font-medium text-slate-600 tabular-nums">
                {current.rating}.0 · {current.dateLabel}
              </span>
            </div>

            <blockquote className="mt-5 max-w-3xl font-display text-xl font-medium leading-relaxed text-slate-900 sm:text-2xl">
              “{current.quote}”
            </blockquote>

            <div className="mt-6 flex flex-col gap-1 border-t border-slate-200 pt-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-base font-semibold text-slate-950">{current.name}</p>
                <p className="text-sm text-slate-600">
                  {current.location} · {current.purchase}
                </p>
              </div>

              {/* Slide Indicators */}
              <div className="mt-3 flex items-center gap-2 sm:mt-0" role="tablist" aria-label="Choose a review">
                {CUSTOMER_REVIEWS.map((review, idx) => (
                  <button
                    key={review.id}
                    type="button"
                    role="tab"
                    aria-selected={idx === activeIndex}
                    aria-label={`Show review by ${review.name}`}
                    onClick={() => setActiveIndex(idx)}
                    className={`h-2.5 rounded-full transition-all duration-200 ${
                      idx === activeIndex ? 'w-7 bg-blue-700' : 'w-2.5 bg-slate-300 hover:bg-slate-400'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Secondary Compact Review Strip for scannability */}
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {CUSTOMER_REVIEWS.map((review, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={review.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`flex flex-col rounded-xl border p-4 text-left transition-colors ${
                    isSelected
                      ? 'border-blue-700 bg-blue-50/40'
                      : 'border-slate-200 bg-white hover:border-slate-300'
                  }`}
                >
                  <span className="text-sm font-semibold text-slate-900">{review.name}</span>
                  <span className="mt-0.5 text-xs text-slate-500">{review.location}</span>
                  <span className="mt-2 line-clamp-2 text-xs leading-relaxed text-slate-600">
                    “{review.quote}”
                  </span>
                </button>
              );
            })}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
