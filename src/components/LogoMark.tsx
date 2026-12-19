interface LogoMarkProps {
  className?: string;
  size?: 'sm' | 'md';
}

const PULSE_BARS = [4, 7, 11, 6, 15, 22, 12, 26, 18, 10, 14, 7, 4];

export function LogoMark({ className = '', size = 'md' }: LogoMarkProps) {
  const textClass =
    size === 'sm' ? 'text-[22px] tracking-tight' : 'text-[26px] tracking-tight';
  const svgWidth = size === 'sm' ? 38 : 44;
  const svgHeight = size === 'sm' ? 22 : 26;

  return (
    <span className={`inline-flex items-center gap-1.5 select-none whitespace-nowrap shrink-0 ${className}`}>
      <span className={`font-sans font-extrabold leading-none ${textClass}`}>
        <span className="text-white">Zeta</span>
        <span className="text-[#16c2f3]">Pulso</span>
      </span>
      <svg
        width={svgWidth}
        height={svgHeight}
        viewBox="0 0 46 28"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        {PULSE_BARS.map((h, idx) => (
          <rect
            key={idx}
            x={idx * 3.5}
            y={(28 - h) / 2}
            width="2"
            height={h}
            rx="1"
            fill="#16c2f3"
          />
        ))}
      </svg>
    </span>
  );
}
