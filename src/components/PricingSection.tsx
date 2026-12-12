import { ArrowRight, Check, ExternalLink } from 'lucide-react';
import { PRICING_PLANS, SITE_CONFIG, type PricingPlan } from '../config/siteConfig';

interface PricingSectionProps {
  onSelectPlan: (serviceValue: string, isFreeSample?: boolean) => void;
}

export function PricingSection({ onSelectPlan }: PricingSectionProps) {
  const handlePlanClick = (plan: PricingPlan) => {
    // Only navigate to a live Stripe Payment Link if explicitly enabled AND configured by the owner
    if (SITE_CONFIG.payments.enabled && plan.stripeLinkKey) {
      const configuredUrl = SITE_CONFIG.payments.links[plan.stripeLinkKey];
      if (configuredUrl) {
        window.location.assign(configuredUrl);
        return;
      }
    }
    onSelectPlan(plan.serviceValue, plan.isFreeSample);
  };

  return (
    <section id="pricing" className="scroll-mt-20 border-b border-white/10 bg-[#0A1016] py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#00D9E7]">Transparent USD Pricing</p>
            <h2 className="mt-3 font-[var(--font-display)] text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Clear packages built for small and medium businesses
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#A1A1AA]">
            Start with a free sample photo or choose the package that matches your goals. All
            prices are in US Dollars (USD).
          </p>
        </div>

        {/* 6 Pricing Cards Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {PRICING_PLANS.map((plan) => {
            const hasDirectStripeLink =
              SITE_CONFIG.payments.enabled &&
              plan.stripeLinkKey &&
              Boolean(SITE_CONFIG.payments.links[plan.stripeLinkKey]);

            return (
              <article
                key={plan.id}
                className={`flex flex-col justify-between rounded-2xl border p-6 sm:p-7 ${
                  plan.featured
                    ? 'border-[#00D9E7]/60 bg-[#101C26]'
                    : 'border-white/10 bg-[#0D151D]'
                }`}
              >
                <div>
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="font-[var(--font-display)] text-xl font-semibold text-white">
                      {plan.name}
                    </h3>
                    {plan.badge && (
                      <span className="text-xs font-semibold text-[#00D9E7]">{plan.badge}</span>
                    )}
                  </div>

                  <div className="mt-4 flex items-baseline gap-1">
                    <span className="font-mono text-3xl font-semibold tracking-tight text-white tabular-nums sm:text-4xl">
                      {plan.priceLabel}
                    </span>
                    {plan.billingSuffix && (
                      <span className="text-sm text-[#A1A1AA]">{plan.billingSuffix}</span>
                    )}
                    {plan.priceLabel !== 'Custom' && (
                      <span className="ml-1.5 text-xs text-[#A1A1AA]">USD</span>
                    )}
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA]">{plan.summary}</p>

                  <ul className="mt-6 space-y-2.5 border-t border-white/10 pt-6">
                    {plan.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2.5 text-sm text-white/85"
                      >
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#00D9E7]"
                          aria-hidden="true"
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 pt-2">
                  <button
                    type="button"
                    onClick={() => handlePlanClick(plan)}
                    className={`inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold whitespace-nowrap transition-colors duration-150 cursor-pointer ${
                      plan.featured
                        ? 'bg-[#00D9E7] text-[#080C10] hover:bg-[#2EE4F0]'
                        : 'border border-white/16 bg-[#080C10] text-white hover:border-[#00D9E7]/60 hover:text-[#00D9E7]'
                    }`}
                  >
                    <span>{plan.ctaLabel}</span>
                    {hasDirectStripeLink ? (
                      <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    )}
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {/* Commercial Scope & International Stripe Payment Terms */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="rounded-2xl border border-white/10 bg-[#0D151D] p-6 sm:p-7 lg:col-span-7">
            <h3 className="font-[var(--font-display)] text-lg font-semibold text-white">
              International USD Payments &amp; Commercial Terms
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
              We prioritize simplicity and clarity. Every order begins with scope confirmation
              before any payment link is issued via Stripe.
            </p>

            {/* 6-step commercial sequence */}
            <ol className="mt-5 grid grid-cols-1 gap-2 border-t border-white/10 pt-5 text-xs text-white/85 sm:grid-cols-2">
              {SITE_CONFIG.payments.workflowSteps.map((step, index) => (
                <li key={step} className="flex items-baseline gap-2">
                  <span className="font-mono text-[#00D9E7] tabular-nums">0{index + 1}.</span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>

            <div className="mt-5 space-y-2.5 border-t border-white/10 pt-5">
              {SITE_CONFIG.payments.terms.map((term) => (
                <div key={term.label} className="text-xs leading-relaxed text-[#A1A1AA] sm:text-sm">
                  <span className="font-semibold text-white">{term.label}: </span>
                  <span>{term.detail}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#0D151D] p-6 sm:p-7 lg:col-span-5">
            <h3 className="font-[var(--font-display)] text-lg font-semibold text-white">
              Important Pricing Notes
            </h3>
            <ul className="mt-4 space-y-3 text-sm leading-relaxed text-[#A1A1AA]">
              <li>
                <strong className="font-medium text-white">Exclusions:</strong> Custom domain names,
                paid hosting subscriptions, third-party paid integrations, and additional custom
                features are not included in base package prices.
              </li>
              <li>
                <strong className="font-medium text-white">Delivery Timelines:</strong> Stated
                turnaround windows (3 or 7 business days) begin after we receive all required client
                materials and confirm commercial terms.
              </li>
              <li>
                <strong className="font-medium text-white">Free Sample Policy:</strong> Limited to
                one complimentary photo enhancement per business, subject to studio availability,
                with no obligation to purchase.
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
