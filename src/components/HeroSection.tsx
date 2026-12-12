import { ArrowRight, ArrowDownRight } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import { PORTFOLIO_ITEMS, type PhotoComparisonItem, type WebsiteMockupItem } from '../config/portfolio';
import { BeforeAfterSlider } from './BeforeAfterSlider';

interface HeroSectionProps {
  onRequestFreeSample: () => void;
}

export function HeroSection({ onRequestFreeSample }: HeroSectionProps) {
  const featuredPhoto = PORTFOLIO_ITEMS.find(
    (item): item is PhotoComparisonItem => item.id === 'demo-food-bistro'
  )!;
  const featuredWebsite = PORTFOLIO_ITEMS.find(
    (item): item is WebsiteMockupItem => item.id === 'concept-hotel-landing'
  )!;

  return (
    <section id="top" className="relative border-b border-white/10 bg-[#080C10]">
      <div className="mx-auto max-w-7xl px-4 pt-12 pb-12 sm:px-6 lg:px-8 lg:pt-16 lg:pb-16">
        {/* Two-column split with matched height */}
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Brand Value Proposition & Primary Actions */}
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <p className="text-sm font-medium tracking-wide text-[#00D9E7]">
                {SITE_CONFIG.signature}
              </p>

              <h1 className="mt-5 font-[var(--font-display)] text-[clamp(2.25rem,4.1vw,3.75rem)] font-bold leading-[1.08] tracking-tight text-white">
                Transform Your Business. Elevate Your Digital Presence.
              </h1>

              <p className="mt-6 max-w-xl text-base leading-relaxed text-[#A1A1AA] sm:text-lg">
                We help businesses worldwide stand out with stunning visuals, professional websites
                and smart digital solutions — without the traditional agency price tag.
              </p>

              {/* Primary + Secondary CTAs */}
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={onRequestFreeSample}
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-[#00D9E7] px-6 py-3 text-sm font-semibold text-[#080C10] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#2EE4F0] cursor-pointer"
                >
                  <span>Get a Free Sample</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>

                <a
                  href="#services"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-white/16 bg-transparent px-6 py-3 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-white/35 hover:bg-white/5"
                >
                  <span>Explore Our Services</span>
                  <ArrowDownRight className="h-4 w-4 text-[#A1A1AA]" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Quiet Unboxed Commercial Metadata Anchor */}
            <div className="mt-10 border-t border-white/10 pt-6">
              <div className="grid grid-cols-3 gap-4 sm:gap-6">
                <div>
                  <div className="font-mono text-lg font-medium text-white tabular-nums sm:text-xl">
                    $30
                  </div>
                  <div className="mt-1 text-xs text-[#A1A1AA]">10 enhanced photos</div>
                </div>
                <div>
                  <div className="font-mono text-lg font-medium text-white tabular-nums sm:text-xl">
                    $150
                  </div>
                  <div className="mt-1 text-xs text-[#A1A1AA]">Custom landing page</div>
                </div>
                <div>
                  <div className="font-mono text-lg font-medium text-white tabular-nums sm:text-xl">
                    3–7 days
                  </div>
                  <div className="mt-1 text-xs text-[#A1A1AA]">Remote USD delivery</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Live Visual Transformation Composition (Interactive Photo + Website Preview) */}
          <div className="flex flex-col justify-between gap-4 lg:col-span-6">
            <div className="rounded-2xl border border-white/10 bg-[#0D151D] p-4 sm:p-5">
              <div className="mb-3 flex flex-col gap-0.5 text-xs text-[#A1A1AA] sm:flex-row sm:items-center sm:justify-between sm:gap-4">
                <span className="font-medium text-white">Interactive Photo Enhancement</span>
                <span>Drag slider · {featuredPhoto.label}</span>
              </div>

              <BeforeAfterSlider
                id="hero-showcase"
                title={featuredPhoto.title}
                imageUrl={featuredPhoto.imageUrl}
                alt={featuredPhoto.alt}
                beforeFilter={featuredPhoto.beforeFilter}
                beforeOverlayClass={featuredPhoto.beforeOverlayClass}
                initialPercent={48}
                aspectClass="aspect-[16/10]"
                compactLabels
              />

              {/* Compact Modern Website Mockup Strip paired beneath */}
              <div className="mt-4 flex flex-col gap-3 border-t border-white/10 pt-4 sm:flex-row sm:items-center">
                <div className="relative h-20 w-full shrink-0 overflow-hidden rounded-lg border border-white/10 bg-[#080C10] sm:w-36">
                  <img
                    src={featuredWebsite.heroImageUrl}
                    alt={featuredWebsite.heroImageAlt}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                  <span className="absolute bottom-1.5 left-2 font-mono text-[10px] text-white/90">
                    {featuredWebsite.brandName}
                  </span>
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 text-xs text-[#A1A1AA]">
                    <span className="text-white font-medium">Custom Responsive Websites</span>
                    <span aria-hidden="true">·</span>
                    <span>{featuredWebsite.label}</span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-[#A1A1AA]">
                    Pair your enhanced visuals with a fast, mobile-first website designed to turn
                    visitors into real inquiries.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width Industries Strip Below Split (Unboxed Text Metadata with Typographic Separators) */}
        <div className="mt-12 border-t border-white/10 pt-6">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:gap-4">
            <span className="shrink-0 text-xs font-medium text-white">Built for businesses worldwide</span>
            <p className="text-xs leading-relaxed text-[#A1A1AA]">
              {SITE_CONFIG.industries.map((industry, idx) => (
                <span key={industry}>
                  {industry}
                  {idx < SITE_CONFIG.industries.length - 1 && (
                    <span className="mx-2 text-white/25" aria-hidden="true">
                      ·
                    </span>
                  )}
                </span>
              ))}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
