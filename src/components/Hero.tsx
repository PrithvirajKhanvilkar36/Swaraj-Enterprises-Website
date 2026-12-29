import { useState } from 'react';
import { ArrowDownRight, MessageCircle, Smartphone } from 'lucide-react';
import { HERO_IMAGE, STORE_INFO, TRUST_PILLARS, buildWhatsAppUrl } from '../data/storeConfig';

/**
 * Hero section with balanced split layout + immediate 4-column Why Choose Us strip
 * directly beneath for strong claim-to-proof adjacency.
 */
export function Hero() {
  const [imgError, setImgError] = useState(false);

  const heroWhatsAppUrl = buildWhatsAppUrl(
    'Hello Swara Enterprises, I would like to enquire about smartphones and accessories available at your Sawarde store.'
  );

  return (
    <section id="home" className="bg-[#FAFAF9]">
      <div className="mx-auto max-w-6xl px-4 pt-10 pb-12 sm:px-6 sm:pt-14 lg:px-8 lg:pt-16 lg:pb-16">
        <div className="grid items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left Copy Column */}
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="text-sm font-medium text-blue-700">
              Dervan Fata, Sawarde · Ratnagiri 415606
            </p>

            <h1 className="mt-3 font-display text-[clamp(2.25rem,4.4vw,3.5rem)] font-bold leading-[1.08] tracking-tight text-slate-950">
              Your Trusted Mobile Destination in Sawarde
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
              Over 26 years of honest advice, genuine sealed-box smartphones, original accessories,
              and friendly after-sales care near Riwaj Hotel.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href="#products"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-blue-700 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-800 whitespace-nowrap shrink-0"
              >
                <span>Browse Phones</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={heroWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-green-700 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-green-800 whitespace-nowrap shrink-0"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>WhatsApp Us</span>
              </a>
            </div>

            {/* Clean unboxed local metadata */}
            <div className="mt-7 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-slate-600 sm:text-sm tabular-nums">
              <span>{STORE_INFO.experienceYears} Years in Business</span>
              <span aria-hidden="true" className="text-slate-300">
                ·
              </span>
              <span>{STORE_INFO.reviewLabel}</span>
              <span aria-hidden="true" className="text-slate-300">
                ·
              </span>
              <span>{STORE_INFO.hoursShort}</span>
            </div>
          </div>

          {/* Right Showroom Photography Column */}
          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[260px] overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 sm:min-h-[360px]">
              {!imgError ? (
                <img
                  src={HERO_IMAGE}
                  alt="Bright modern mobile phone showroom counters at Swara Enterprises in Sawarde"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="h-full w-full object-cover lg:h-full"
                />
              ) : (
                <div className="flex h-full min-h-[300px] flex-col items-center justify-center bg-gradient-to-br from-slate-100 via-blue-50 to-slate-200 p-8 text-center">
                  <Smartphone className="h-12 w-12 text-blue-700" aria-hidden="true" />
                  <p className="mt-4 font-display text-2xl font-semibold text-slate-900">
                    {STORE_INFO.name}
                  </p>
                  <p className="mt-1 text-sm text-slate-600">{STORE_INFO.addressLine1}</p>
                </div>
              )}

              {/* Bottom caption scrim with high WCAG contrast */}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/80 via-slate-950/45 to-transparent px-5 pt-12 pb-4 text-white">
                <p className="text-sm font-semibold">Visit our showroom near Riwaj Hotel</p>
                <p className="mt-0.5 text-xs text-slate-200">
                  Try phones in hand, check exchange value, and get screen guards fitted on spot.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Why Choose Us — 4 crisp trust pillars directly under hero split */}
        <div
          aria-label="Why choose Swara Enterprises"
          className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-slate-200 bg-slate-200 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4"
        >
          {TRUST_PILLARS.map((pillar) => (
            <div key={pillar.label} className="bg-white p-6">
              <p className="font-display text-xl font-bold tracking-tight text-slate-950 tabular-nums">
                {pillar.value}
              </p>
              <h2 className="mt-1 text-sm font-semibold text-blue-700">{pillar.label}</h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{pillar.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
