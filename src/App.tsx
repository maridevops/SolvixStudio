import { useEffect, useState } from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ServicesSection } from './components/ServicesSection';
import { PortfolioSection } from './components/PortfolioSection';
import { ProcessSection } from './components/ProcessSection';
import { PricingSection } from './components/PricingSection';
import { DifferentiatorsSection } from './components/DifferentiatorsSection';
import { FaqSection } from './components/FaqSection';
import { InquirySection } from './components/InquirySection';
import { Footer } from './components/Footer';
import { extractUtmAttribution, type UtmAttribution } from './lib/utm';

export default function App() {
  const [preselectedService, setPreselectedService] = useState('Free Sample ($0)');
  const [preselectedFreeSample, setPreselectedFreeSample] = useState(false);
  const [prefillNote, setPrefillNote] = useState('');
  const [selectionTimestamp, setSelectionTimestamp] = useState(0);
  const [utm, setUtm] = useState<UtmAttribution>(() =>
    extractUtmAttribution(
      typeof window !== 'undefined' ? window.location.search : '',
      typeof document !== 'undefined' ? document.referrer : '',
      typeof window !== 'undefined' ? window.location.pathname : '/'
    )
  );

  useEffect(() => {
    // Sync canonical and og:url to the deployed origin dynamically
    const currentUrl = window.location.origin + window.location.pathname;
    const canonicalEl = document.getElementById('canonical-link');
    if (canonicalEl) canonicalEl.setAttribute('href', currentUrl);
    const ogUrlEl = document.getElementById('og-url-meta');
    if (ogUrlEl) ogUrlEl.setAttribute('content', currentUrl);

    setUtm(
      extractUtmAttribution(
        window.location.search,
        document.referrer,
        window.location.pathname + window.location.hash
      )
    );
  }, []);

  const navigateToInquiry = (
    serviceValue: string,
    options?: { isFreeSample?: boolean; note?: string }
  ) => {
    setPreselectedService(serviceValue);
    setPreselectedFreeSample(Boolean(options?.isFreeSample));
    setPrefillNote(options?.note ?? '');
    setSelectionTimestamp(Date.now());

    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-[#080C10] text-white">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-[#00D9E7] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#080C10]"
      >
        Skip to main content
      </a>

      <Header
        onRequestFreeSample={() =>
          navigateToInquiry('Free Sample ($0)', { isFreeSample: true })
        }
      />

      <main id="main-content">
        <HeroSection
          onRequestFreeSample={() =>
            navigateToInquiry('Free Sample ($0)', { isFreeSample: true })
          }
        />

        <ServicesSection
          onSelectService={(serviceName) => navigateToInquiry(serviceName)}
        />

        <PortfolioSection
          onSelectService={(serviceName, note) =>
            navigateToInquiry(serviceName, { note })
          }
        />

        <ProcessSection />

        <PricingSection
          onSelectPlan={(serviceValue, isFreeSample) =>
            navigateToInquiry(serviceValue, { isFreeSample })
          }
        />

        <DifferentiatorsSection
          onStartProject={() =>
            navigateToInquiry('Business Transformation ($170)')
          }
        />

        <FaqSection />

        <InquirySection
          preselectedService={preselectedService}
          preselectedFreeSample={preselectedFreeSample}
          prefillNote={prefillNote}
          selectionTimestamp={selectionTimestamp}
          utm={utm}
        />
      </main>

      <Footer />
    </div>
  );
}
