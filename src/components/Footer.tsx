import { Instagram, Mail, MessageCircle } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import { SolvixLogo } from './SolvixLogo';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-[#06090C] py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-start">
          <div className="max-w-sm">
            <SolvixLogo />
            <p className="mt-3 text-sm text-white/85">{SITE_CONFIG.signature}</p>
            <p className="mt-2 text-xs leading-relaxed text-[#A1A1AA]">
              {SITE_CONFIG.segment} · {SITE_CONFIG.serviceModel} · Prices in {SITE_CONFIG.currency}
            </p>
          </div>

          <nav aria-label="Footer Navigation" className="flex flex-wrap gap-x-7 gap-y-3 text-sm">
            <a href="#services" className="text-[#A1A1AA] transition-colors hover:text-white">
              Services
            </a>
            <a href="#portfolio" className="text-[#A1A1AA] transition-colors hover:text-white">
              Portfolio
            </a>
            <a href="#process" className="text-[#A1A1AA] transition-colors hover:text-white">
              Process
            </a>
            <a href="#pricing" className="text-[#A1A1AA] transition-colors hover:text-white">
              Pricing
            </a>
            <a href="#faq" className="text-[#A1A1AA] transition-colors hover:text-white">
              FAQ
            </a>
            <a href="#contact" className="text-[#A1A1AA] transition-colors hover:text-white">
              Request a Quote
            </a>
          </nav>

          {/* Configurable Social & Business Contact Icons */}
          {(SITE_CONFIG.contact.email ||
            SITE_CONFIG.contact.instagramUrl ||
            SITE_CONFIG.contact.whatsappUrl) && (
            <div className="flex items-center gap-3">
              {SITE_CONFIG.contact.email && (
                <a
                  href={`mailto:${SITE_CONFIG.contact.email}`}
                  aria-label="Email Solvix Studio"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/12 text-[#A1A1AA] hover:border-[#00D9E7]/60 hover:text-white"
                >
                  <Mail className="h-4 w-4" />
                </a>
              )}
              {SITE_CONFIG.contact.instagramUrl && (
                <a
                  href={SITE_CONFIG.contact.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Solvix Studio on Instagram"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/12 text-[#A1A1AA] hover:border-[#00D9E7]/60 hover:text-white"
                >
                  <Instagram className="h-4 w-4" />
                </a>
              )}
              {SITE_CONFIG.contact.whatsappUrl && (
                <a
                  href={SITE_CONFIG.contact.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Solvix Studio on WhatsApp Business"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/12 text-[#A1A1AA] hover:border-[#00D9E7]/60 hover:text-white"
                >
                  <MessageCircle className="h-4 w-4" />
                </a>
              )}
            </div>
          )}
        </div>

        <div className="mt-10 flex flex-col justify-between gap-3 border-t border-white/8 pt-6 text-xs text-[#A1A1AA] sm:flex-row sm:items-center">
          <p>© {year} Solvix Studio. All rights reserved.</p>
          <p>
            Portfolio visuals marked &ldquo;Demonstration Sample&rdquo; or &ldquo;Concept
            Project&rdquo; showcase studio capability prior to authorized client case studies.
          </p>
        </div>
      </div>
    </footer>
  );
}
