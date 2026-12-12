import { PROCESS_STEPS } from '../config/siteConfig';

export function ProcessSection() {
  return (
    <section id="process" className="scroll-mt-20 border-b border-white/10 bg-[#080C10] py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#00D9E7]">How It Works</p>
            <h2 className="mt-3 font-[var(--font-display)] text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Four straightforward steps from idea to launch
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#A1A1AA]">
            100% remote collaboration worldwide with zero mandatory sales calls or complicated
            onboarding meetings.
          </p>
        </div>

        <ol className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PROCESS_STEPS.map((step) => (
            <li
              key={step.number}
              className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0D151D] p-6"
            >
              <div>
                <div className="font-mono text-2xl font-medium text-[#00D9E7] tabular-nums">
                  {step.number}
                </div>
                <h3 className="mt-5 font-[var(--font-display)] text-lg font-semibold tracking-tight text-white">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA]">{step.description}</p>
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-[#A1A1AA] sm:text-sm">
          <span>100% Remote Delivery · Asynchronous updates by email · No mandatory meetings</span>
          <span>Clear scope confirmed in writing before production begins</span>
        </div>
      </div>
    </section>
  );
}
