import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { SolvixLogo } from './SolvixLogo';

interface HeaderProps {
  onRequestFreeSample: () => void;
}

const NAV_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Process', href: '#process' },
  { label: 'FAQ', href: '#faq' },
];

export function Header({ onRequestFreeSample }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleMobileCta = () => {
    setMobileMenuOpen(false);
    onRequestFreeSample();
  };

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#080C10]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#top"
          aria-label="Solvix Studio Home"
          className="whitespace-nowrap shrink-0 rounded-md focus-visible:outline-2 focus-visible:outline-[#00D9E7]"
        >
          <SolvixLogo />
        </a>

        {/* Zone 2: 5 concise single-line text links */}
        <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-7">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 text-sm font-medium text-[#A1A1AA] transition-colors duration-150 hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onRequestFreeSample}
            className="hidden sm:inline-flex min-h-10 items-center justify-center rounded-lg bg-[#00D9E7] px-4 py-2 text-sm font-semibold text-[#080C10] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#2EE4F0] cursor-pointer"
          >
            Get a Free Sample
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/12 text-white md:hidden hover:border-white/25 cursor-pointer"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-nav-drawer"
          className="border-t border-white/10 bg-[#0D151D] px-4 py-5 md:hidden"
        >
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex min-h-11 items-center rounded-md px-3 text-base font-medium text-white/90 hover:bg-white/5 hover:text-white"
              >
                {link.label}
              </a>
            ))}
            <div className="mt-3 border-t border-white/10 pt-4">
              <button
                type="button"
                onClick={handleMobileCta}
                className="flex min-h-11 w-full items-center justify-center rounded-lg bg-[#00D9E7] px-4 py-2.5 text-sm font-semibold text-[#080C10] hover:bg-[#2EE4F0] cursor-pointer"
              >
                Get a Free Sample
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
