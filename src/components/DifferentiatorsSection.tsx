import { DIFFERENTIATORS } from '../config/siteConfig';

interface DifferentiatorsSectionProps {
  onStartProject: () => void;
}

export function DifferentiatorsSection({ onStartProject }: DifferentiatorsSectionProps) {
  return (
    <section id="why-solvix" className="border-b border-white/10 bg-[#080C10] py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#00D9E7]">Why Solvix Studio</p>
            <h2 className="mt-3 font-[var(--font-display)] text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Practical creative standards without traditional agency overhead
            </h2>
          </div>
          <button
            type="button"
            onClick={onStartProject}
            className="inline-flex min-h-11 items-center justify-center rounded-lg border border-white/16 px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:border-[#00D9E7]/60 hover:text-[#00D9E7] cursor-pointer"
          >
            Let&apos;s Transform Your Business
          </button>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-x-8 gap-y-8 border-t border-white/10 pt-10 sm:grid-cols-2 lg:grid-cols-4">
          {DIFFERENTIATORS.map((item, idx) => (
            <div key={item.title} className="flex flex-col">
              <span className="font-mono text-xs text-[#00D9E7] tabular-nums">
                {String(idx + 1).padStart(2, '0')}
              </span>
              <h3 className="mt-2 font-[var(--font-display)] text-lg font-semibold text-white">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
