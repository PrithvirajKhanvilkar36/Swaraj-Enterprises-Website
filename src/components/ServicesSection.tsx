import { ArrowUpRight } from 'lucide-react';
import { SERVICES, buildWhatsAppUrl } from '../data/storeConfig';
import { ScrollReveal } from './ScrollReveal';

export function ServicesSection() {
  return (
    <section id="services" className="border-t border-slate-200 bg-[#FAFAF9] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-blue-700">In-Store Services</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
              Complete Mobile Care Under One Roof
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Whether you are buying your first smartphone, exchanging an older one, or replacing a
              cracked screen guard, we handle it politely and transparently.
            </p>
          </div>
        </ScrollReveal>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {SERVICES.map((service, idx) => (
            <ScrollReveal key={service.id} delayMs={idx * 50}>
              <article className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
                <span className="font-display text-sm font-semibold text-blue-700 tabular-nums">
                  {service.number}.
                </span>

                <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight text-slate-950">
                  {service.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                  {service.description}
                </p>

                <div className="mt-auto flex flex-col gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:items-center sm:justify-between">
                  <span className="text-xs font-medium text-slate-500">{service.highlight}</span>

                  <a
                    href={buildWhatsAppUrl(service.whatsappMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-blue-700 transition-colors hover:text-blue-900 whitespace-nowrap shrink-0"
                  >
                    <span>{service.ctaLabel}</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
