import { useEffect, useState } from 'react';
import { ArrowUpRight, Maximize2, Monitor, Smartphone, X } from 'lucide-react';
import {
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_ITEMS,
  type PortfolioCategory,
  type PortfolioItem,
} from '../config/portfolio';
import { filterPortfolioItems } from '../lib/portfolioFilter';
import { BeforeAfterSlider } from './BeforeAfterSlider';
import { WebsiteMockupCard } from './WebsiteMockupCard';

interface PortfolioSectionProps {
  onSelectService: (serviceName: string, prefillNote?: string) => void;
}

export function PortfolioSection({ onSelectService }: PortfolioSectionProps) {
  const [activeCategory, setActiveCategory] = useState<PortfolioCategory>('All');
  const [selectedItem, setSelectedItem] = useState<PortfolioItem | null>(null);
  const [mockupView, setMockupView] = useState<'desktop' | 'mobile'>('desktop');

  const filteredItems = filterPortfolioItems(PORTFOLIO_ITEMS, activeCategory);

  useEffect(() => {
    if (!selectedItem) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedItem(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedItem]);

  const openModal = (item: PortfolioItem) => {
    setMockupView('desktop');
    setSelectedItem(item);
  };

  return (
    <section id="portfolio" className="scroll-mt-20 border-b border-white/10 bg-[#0A1016] py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header & Honesty Note */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#00D9E7]">Interactive Portfolio</p>
            <h2 className="mt-3 font-[var(--font-display)] text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Compare every enhancement and explore responsive web concepts
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#A1A1AA]">
            Drag any horizontal slider to inspect lighting, color, and clarity improvements. All
            showcases below are transparently labeled as Demonstration Samples or Concept Projects.
          </p>
        </div>

        {/* Interactive Category Filter Controls (Functional Buttons) */}
        <div
          role="tablist"
          aria-label="Filter portfolio by category"
          className="mt-10 flex flex-wrap items-center gap-2 border-b border-white/10 pb-5"
        >
          {PORTFOLIO_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category)}
                className={`min-h-10 rounded-lg px-3.5 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer sm:text-sm ${
                  isActive
                    ? 'bg-[#00D9E7] text-[#080C10] font-semibold'
                    : 'bg-[#0D151D] text-[#A1A1AA] border border-white/10 hover:border-white/25 hover:text-white'
                }`}
              >
                {category}
              </button>
            );
          })}
          <span
            className="ml-auto text-xs text-[#A1A1AA] tabular-nums"
            data-testid="portfolio-count"
          >
            Showing {filteredItems.length} {filteredItems.length === 1 ? 'sample' : 'samples'}
          </span>
        </div>

        {/* Portfolio Grid */}
        <div
          className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2"
          data-testid="portfolio-grid"
        >
          {filteredItems.map((item) => (
            <article
              key={item.id}
              className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0D151D] p-5 sm:p-6"
            >
              <div>
                {/* Media Showcase */}
                {item.kind === 'photo' ? (
                  <BeforeAfterSlider
                    id={item.id}
                    title={item.title}
                    imageUrl={item.imageUrl}
                    alt={item.alt}
                    beforeFilter={item.beforeFilter}
                    beforeOverlayClass={item.beforeOverlayClass}
                  />
                ) : (
                  <WebsiteMockupCard item={item} viewMode="combined" />
                )}

                {/* Clean Unboxed Metadata */}
                <div className="mt-5 flex flex-wrap items-center gap-2 text-xs text-[#A1A1AA]">
                  <span className="font-medium text-[#00D9E7]">{item.label}</span>
                  <span aria-hidden="true">·</span>
                  <span>{item.category}</span>
                  {item.kind === 'website' && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span>{item.industry}</span>
                    </>
                  )}
                </div>

                <h3 className="mt-2 font-[var(--font-display)] text-xl font-semibold tracking-tight text-white">
                  {item.title}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">{item.subtitle}</p>

                <ul className="mt-4 space-y-1.5 border-t border-white/8 pt-4 text-xs text-white/80">
                  {(item.kind === 'photo' ? item.enhancements : item.deliverables).map((detail) => (
                    <li key={detail} className="flex items-center gap-2">
                      <span className="text-[#00D9E7]" aria-hidden="true">
                        —
                      </span>
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Card Actions */}
              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
                <button
                  type="button"
                  onClick={() => openModal(item)}
                  className="inline-flex min-h-10 items-center gap-2 text-xs font-semibold text-white transition-colors hover:text-[#00D9E7] cursor-pointer sm:text-sm"
                >
                  <Maximize2 className="h-4 w-4 text-[#A1A1AA]" aria-hidden="true" />
                  <span>Inspect Full View</span>
                </button>

                <button
                  type="button"
                  onClick={() =>
                    onSelectService(
                      item.serviceUsed,
                      `Interested in a result similar to "${item.title}" (${item.category}).`
                    )
                  }
                  className="inline-flex min-h-10 items-center gap-1.5 text-xs font-semibold text-[#00D9E7] transition-colors hover:text-white cursor-pointer sm:text-sm"
                >
                  <span>Request Similar</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Fullscreen Lightbox Inspection Modal */}
      {selectedItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="portfolio-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm sm:p-6"
          onClick={() => setSelectedItem(null)}
        >
          <div
            className="max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-white/15 bg-[#0D151D] p-5 shadow-2xl sm:p-7"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-4">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#A1A1AA]">
                  <span className="font-medium text-[#00D9E7]">{selectedItem.label}</span>
                  <span aria-hidden="true">·</span>
                  <span>{selectedItem.category}</span>
                </div>
                <h3
                  id="portfolio-modal-title"
                  className="mt-1 font-[var(--font-display)] text-xl font-semibold text-white sm:text-2xl"
                >
                  {selectedItem.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                aria-label="Close full view modal"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/15 text-white hover:border-white/35 hover:bg-white/5 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {selectedItem.kind === 'website' && (
              <div className="mt-4 flex items-center justify-between gap-4">
                <span className="text-xs text-[#A1A1AA]">Switch responsive device frame</span>
                <div className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-[#080C10] p-1">
                  <button
                    type="button"
                    onClick={() => setMockupView('desktop')}
                    className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium cursor-pointer ${
                      mockupView === 'desktop'
                        ? 'bg-[#00D9E7] text-[#080C10] font-semibold'
                        : 'text-[#A1A1AA] hover:text-white'
                    }`}
                  >
                    <Monitor className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Desktop</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setMockupView('mobile')}
                    className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium cursor-pointer ${
                      mockupView === 'mobile'
                        ? 'bg-[#00D9E7] text-[#080C10] font-semibold'
                        : 'text-[#A1A1AA] hover:text-white'
                    }`}
                  >
                    <Smartphone className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Smartphone</span>
                  </button>
                </div>
              </div>
            )}

            <div className="mt-5">
              {selectedItem.kind === 'photo' ? (
                <BeforeAfterSlider
                  id={`modal-${selectedItem.id}`}
                  title={selectedItem.title}
                  imageUrl={selectedItem.imageUrl}
                  alt={selectedItem.alt}
                  beforeFilter={selectedItem.beforeFilter}
                  beforeOverlayClass={selectedItem.beforeOverlayClass}
                  aspectClass="aspect-[16/10]"
                />
              ) : (
                <WebsiteMockupCard item={selectedItem} viewMode={mockupView} />
              )}
            </div>

            <div className="mt-6 flex flex-col justify-between gap-4 border-t border-white/10 pt-5 sm:flex-row sm:items-center">
              <p className="max-w-xl text-sm text-[#A1A1AA]">{selectedItem.subtitle}</p>
              <button
                type="button"
                onClick={() => {
                  const chosen = selectedItem;
                  setSelectedItem(null);
                  onSelectService(
                    chosen.serviceUsed,
                    `Interested in a project inspired by "${chosen.title}" (${chosen.category}).`
                  );
                }}
                className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-lg bg-[#00D9E7] px-5 py-2.5 text-sm font-semibold text-[#080C10] whitespace-nowrap hover:bg-[#2EE4F0] cursor-pointer"
              >
                <span>Start Your Project</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
