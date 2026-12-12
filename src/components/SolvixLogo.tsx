interface SolvixLogoProps {
  className?: string;
}

export function SolvixLogo({ className = '' }: SolvixLogoProps) {
  return (
    <span className={`inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 ${className}`}>
      <svg
        width="28"
        height="28"
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          x="1"
          y="1"
          width="62"
          height="62"
          rx="14"
          fill="#0D151D"
          stroke="rgba(255,255,255,0.14)"
          strokeWidth="2"
        />
        <path
          d="M19 23.5C19 18.8 22.8 15 27.5 15H44V22H28.2C26.5 22 25.2 23.3 25.2 25C25.2 26.7 26.5 28 28.2 28H36.8C41.5 28 45.3 31.8 45.3 36.5V40.5C45.3 45.2 41.5 49 36.8 49H20V42H35.8C37.5 42 38.8 40.7 38.8 39C38.8 37.3 37.5 36 35.8 36H27.5C22.8 36 19 32.2 19 27.5V23.5Z"
          fill="#00D9E7"
        />
        <circle cx="43.5" cy="18.5" r="3" fill="#FFFFFF" />
      </svg>
      <span className="font-[var(--font-display)] text-lg font-semibold tracking-tight text-white">
        Solvix <span className="text-[#00D9E7]">Studio</span>
      </span>
    </span>
  );
}
