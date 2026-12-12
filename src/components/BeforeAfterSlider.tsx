import { useState } from 'react';
import { MoveHorizontal } from 'lucide-react';
import { clampComparisonPercent } from '../lib/portfolioFilter';

interface BeforeAfterSliderProps {
  id: string;
  title: string;
  imageUrl: string;
  alt: string;
  beforeFilter: string;
  beforeOverlayClass?: string;
  initialPercent?: number;
  aspectClass?: string;
  compactLabels?: boolean;
}

export function BeforeAfterSlider({
  id,
  title,
  imageUrl,
  alt,
  beforeFilter,
  beforeOverlayClass = 'bg-slate-900/20',
  initialPercent = 50,
  aspectClass = 'aspect-[4/3]',
  compactLabels = false,
}: BeforeAfterSliderProps) {
  const [position, setPosition] = useState<number>(() => clampComparisonPercent(initialPercent));
  const [imageFailed, setImageFailed] = useState(false);

  const handleRangeChange = (value: number) => {
    setPosition(clampComparisonPercent(value));
  };

  return (
    <div
      className={`relative w-full overflow-hidden rounded-xl border border-white/10 bg-[#0D151D] select-none ${aspectClass}`}
      data-testid={`before-after-${id}`}
      data-position={position}
    >
      {imageFailed ? (
        <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#0D151D] to-[#121E29] p-6 text-center">
          <span className="text-sm font-medium text-white">{title}</span>
          <span className="mt-1 text-xs text-[#A1A1AA]">Visual sample preview</span>
        </div>
      ) : (
        <>
          {/* Enhanced "After" Base Layer */}
          <img
            src={imageUrl}
            alt={alt}
            referrerPolicy="no-referrer"
            loading="lazy"
            onError={() => setImageFailed(true)}
            className="h-full w-full object-cover"
          />

          {/* Original "Before" Clipped Layer (identical subject geometry, unedited raw smartphone lighting grade) */}
          <div
            className="pointer-events-none absolute inset-0 overflow-hidden"
            style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
            aria-hidden="true"
          >
            <img
              src={imageUrl}
              alt=""
              referrerPolicy="no-referrer"
              loading="lazy"
              className="h-full w-full object-cover"
              style={{ filter: beforeFilter }}
            />
            <div className={`absolute inset-0 ${beforeOverlayClass}`} />
          </div>

          {/* Measured Top & Bottom Contrast Scrims */}
          <div
            className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-black/75 via-black/30 to-transparent"
            aria-hidden="true"
          />

          {/* Clean Unboxed Before / After Indicators */}
          <div
            className="pointer-events-none absolute inset-x-0 top-0 flex items-center justify-between px-3.5 py-2.5 text-xs font-medium tracking-wide"
            aria-hidden="true"
          >
            <span className="text-white/90 drop-shadow">
              {compactLabels ? 'Before' : 'Before · Original'}
            </span>
            <span className="text-[#00D9E7] drop-shadow">
              {compactLabels ? 'After' : 'After · Enhanced'}
            </span>
          </div>

          {/* Vertical Split Divider & Grab Handle */}
          <div
            className="pointer-events-none absolute inset-y-0 z-10 w-0.5 bg-white/90 shadow-[0_0_12px_rgba(0,0,0,0.65)]"
            style={{ left: `${position}%` }}
            aria-hidden="true"
          >
            <div className="absolute top-1/2 left-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-[#080C10] bg-[#00D9E7] text-[#080C10] shadow-lg">
              <MoveHorizontal className="h-4 w-4" strokeWidth={2.4} />
            </div>
          </div>

          {/* Full-Area Accessible Range Control (mouse drag, touch drag, keyboard arrows) */}
          <input
            type="range"
            min={4}
            max={96}
            value={position}
            onChange={(e) => handleRangeChange(Number(e.target.value))}
            aria-label={`Compare before and after photo enhancement for ${title}`}
            aria-valuetext={`${position}% original, ${100 - position}% enhanced`}
            className="comparison-range absolute inset-0 z-20 h-full w-full opacity-0"
          />
        </>
      )}
    </div>
  );
}
