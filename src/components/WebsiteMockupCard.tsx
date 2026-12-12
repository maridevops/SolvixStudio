import { useState } from 'react';
import type { WebsiteMockupItem } from '../config/portfolio';

interface WebsiteMockupCardProps {
  item: WebsiteMockupItem;
  viewMode?: 'combined' | 'desktop' | 'mobile';
}

export function WebsiteMockupCard({ item, viewMode = 'combined' }: WebsiteMockupCardProps) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <div className="relative flex w-full items-end justify-center overflow-hidden rounded-xl border border-white/10 bg-[#0A1118] p-4 sm:p-5">
      {/* Desktop Browser Mockup */}
      {viewMode !== 'mobile' && (
        <div
          className={`w-full overflow-hidden rounded-lg border border-white/12 bg-[#080C10] shadow-xl ${
            viewMode === 'combined' ? 'mr-0 sm:mr-10' : ''
          }`}
        >
          {/* Minimal Browser Chrome */}
          <div className="flex items-center justify-between border-b border-white/10 bg-[#101923] px-3 py-2">
            <div className="flex items-center gap-1.5" aria-hidden="true">
              <span className="h-2 w-2 rounded-full bg-white/25" />
              <span className="h-2 w-2 rounded-full bg-white/25" />
              <span className="h-2 w-2 rounded-full bg-white/25" />
            </div>
            <span className="truncate font-mono text-[11px] text-[#A1A1AA]">
              {item.domainPreview}
            </span>
            <span className="w-8" aria-hidden="true" />
          </div>

          {/* Simulated Website Header */}
          <div className="flex items-center justify-between border-b border-white/8 bg-[#0B1016] px-4 py-2.5">
            <span className="font-[var(--font-display)] text-xs font-semibold tracking-tight text-white">
              {item.brandName}
            </span>
            <div className="hidden sm:flex items-center gap-3 text-[10px] text-white/65">
              {item.navItems.map((nav) => (
                <span key={nav}>{nav}</span>
              ))}
            </div>
            <span
              className="rounded px-2 py-0.5 text-[10px] font-semibold text-[#080C10]"
              style={{ backgroundColor: item.accentColor }}
            >
              {item.primaryCta}
            </span>
          </div>

          {/* Simulated Website Hero */}
          <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#0D151D]">
            {imageFailed ? (
              <div className="flex h-full w-full items-center justify-center bg-[#121E29] text-xs text-[#A1A1AA]">
                {item.brandName} Preview
              </div>
            ) : (
              <img
                src={item.heroImageUrl}
                alt={item.heroImageAlt}
                referrerPolicy="no-referrer"
                loading="lazy"
                onError={() => setImageFailed(true)}
                className="h-full w-full object-cover"
              />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/45 to-black/15" />
            <div
              className={`absolute inset-x-0 bottom-0 p-4 sm:p-5 ${
                viewMode === 'combined' ? 'sm:pr-36' : ''
              }`}
            >
              <p className="max-w-sm font-[var(--font-display)] text-sm font-semibold leading-snug text-white sm:text-base">
                {item.heroHeadline}
              </p>
              <p className="mt-1 hidden max-w-xs text-[11px] leading-relaxed text-white/80 sm:block">
                {item.heroSubcopy}
              </p>
            </div>
          </div>

          {/* Simulated Footer Highlight Strip */}
          <div className="grid grid-cols-3 divide-x divide-white/8 border-t border-white/8 bg-[#0B1016] px-2 py-2.5 text-center">
            {item.highlights.map((h) => (
              <div key={h.label} className="px-2">
                <div className="text-[10px] text-[#A1A1AA]">{h.label}</div>
                <div className="mt-0.5 text-[11px] font-medium text-white">{h.value}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Responsive Smartphone Frame */}
      {viewMode !== 'desktop' && (
        <div
          className={`${
            viewMode === 'combined'
              ? 'hidden sm:flex absolute right-4 bottom-4 w-32 flex-col'
              : 'mx-auto flex w-56 flex-col'
          } overflow-hidden rounded-[22px] border-2 border-white/20 bg-[#080C10] shadow-2xl`}
          aria-label={`Mobile responsive preview for ${item.brandName}`}
        >
          <div className="flex justify-center bg-[#0B1016] pt-2 pb-1">
            <span className="h-1 w-9 rounded-full bg-white/25" aria-hidden="true" />
          </div>
          <div className="flex items-center justify-between border-b border-white/8 bg-[#0B1016] px-2.5 py-1.5">
            <span className="truncate font-[var(--font-display)] text-[9px] font-semibold text-white">
              {item.brandName}
            </span>
            <span className="h-1.5 w-3 border-y border-white/60" aria-hidden="true" />
          </div>
          <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#121E29]">
            {!imageFailed && (
              <img
                src={item.heroImageUrl}
                alt=""
                referrerPolicy="no-referrer"
                loading="lazy"
                className="h-full w-full object-cover"
              />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-2.5">
              <p className="font-[var(--font-display)] text-[10px] font-semibold leading-tight text-white">
                {item.heroHeadline}
              </p>
              <span
                className="mt-2 block w-full rounded py-1 text-center text-[9px] font-semibold text-[#080C10]"
                style={{ backgroundColor: item.accentColor }}
              >
                {item.primaryCta}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
