import { ArrowUpRight, Check } from 'lucide-react';
import { SERVICES } from '../config/siteConfig';

interface ServicesSectionProps {
  onSelectService: (serviceName: string) => void;
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  return (
    <section id="services" className="scroll-mt-20 border-b border-white/10 bg-[#080C10] py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#00D9E7]">Services</p>
            <h2 className="mt-3 font-[var(--font-display)] text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Visual craft and web engineering designed for small business growth
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
            Focused digital deliverables with honest pricing, clear revision counts, and human
            quality control on every project.
          </p>
        </div>

        {/* Asymmetric Editorial Bento Grid: 2 Primary Marquee Services + 2 Complementary Custom Services */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {SERVICES.map((service, index) => {
            const isMarquee = index < 2;
            return (
              <article
                key={service.id}
                className={`flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0D151D] p-6 sm:p-8 ${
                  isMarquee ? 'lg:col-span-6' : 'lg:col-span-6'
                }`}
              >
                <div>
                  <div className="flex flex-wrap items-baseline justify-between gap-3">
                    <span className="font-mono text-sm font-medium text-[#00D9E7] tabular-nums">
                      {service.number}.
                    </span>
                    <span className="text-xs text-[#A1A1AA]">{service.pricingNote}</span>
                  </div>

                  <h3 className="mt-4 font-[var(--font-display)] text-2xl font-semibold tracking-tight text-white">
                    {service.title}
                  </h3>

                  {service.highlight && (
                    <p className="mt-3 text-sm font-medium text-white/95">
                      “{service.highlight}”
                    </p>
                  )}

                  <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA]">
                    {service.description}
                  </p>

                  <ul className="mt-6 grid grid-cols-1 gap-2.5 border-t border-white/10 pt-6 sm:grid-cols-2">
                    {service.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-white/85"
                      >
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#00D9E7]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  {service.disclaimer && (
                    <p className="mt-6 border-t border-white/8 pt-4 text-xs leading-relaxed text-[#A1A1AA]">
                      {service.disclaimer}
                    </p>
                  )}
                </div>

                <div className="mt-8 pt-2">
                  <button
                    type="button"
                    onClick={() => onSelectService(service.defaultFormService)}
                    className="inline-flex min-h-10 items-center gap-2 text-sm font-semibold text-[#00D9E7] transition-colors duration-150 hover:text-white cursor-pointer"
                  >
                    <span>
                      {isMarquee ? 'Start Your Project' : 'Request a Quote'}
                    </span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
