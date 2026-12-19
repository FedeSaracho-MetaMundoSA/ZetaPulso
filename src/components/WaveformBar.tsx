interface WaveformBarProps {
  variant?: 'hero' | 'banner-left' | 'banner-right';
  className?: string;
  onClick?: () => void;
}

const HERO_PATTERN = [
  14, 24, 18, 36, 20, 12, 28, 42, 30, 16, 48, 26, 18, 34, 62, 76, 40, 22, 54,
  30, 16, 44, 28, 14, 38, 22, 16, 58, 34, 18, 48, 26, 14, 32, 20, 12, 28, 46,
  24, 16, 36, 52, 28, 18, 30, 22, 14, 42, 26, 16, 38, 24, 18, 48, 30, 20, 62,
  34, 16, 44, 24, 18, 56, 38, 22, 46, 28, 16, 34, 20, 12, 30, 42, 26, 18, 52,
  32, 20, 38, 24, 14, 28, 44, 22, 16, 34, 48, 26, 18, 30, 20, 14, 42, 28, 16,
  36, 22, 14, 28, 40, 24, 16, 32, 46, 28, 18, 34, 22, 14, 30, 42, 24, 16, 28,
  36, 22, 14, 26, 18, 12, 24, 32, 20, 14, 28, 22, 16, 26, 18, 14,
];

const BANNER_PATTERN = [
  92, 68, 84, 52, 60, 38, 48, 28, 56, 34, 26, 42, 30, 20, 34, 24, 18, 28, 16,
  22, 14, 18, 12, 14,
];

export function WaveformBar({ variant = 'hero', className = '', onClick }: WaveformBarProps) {
  if (variant === 'banner-left' || variant === 'banner-right') {
    const bars = variant === 'banner-left' ? BANNER_PATTERN : [...BANNER_PATTERN].reverse();
    return (
      <div
        aria-hidden="true"
        className={`pointer-events-none flex items-center gap-[4px] sm:gap-[6px] select-none ${className}`}
      >
        {bars.map((pct, index) => (
          <span
            key={index}
            style={{ height: `${pct}%` }}
            className="w-[3px] sm:w-[4px] rounded-full bg-[#061318]/[0.09]"
          />
        ))}
      </div>
    );
  }

  const content = (
    <div className="flex w-full items-center justify-between gap-[2px] sm:gap-[3px] h-10 sm:h-12 overflow-hidden">
      {HERO_PATTERN.map((pct, index) => {
        const isActive = index < 32;
        return (
          <span
            key={index}
            style={{
              height: `${pct}%`,
              animationDelay: isActive ? `${(index % 12) * 0.14}s` : undefined,
            }}
            className={`w-[2px] rounded-full shrink-0 transition-colors duration-200 ${
              isActive
                ? 'bg-[#16c2f3] waveform-bar-active'
                : 'bg-white/[0.26] group-hover:bg-white/[0.38]'
            }`}
          />
        );
      })}
    </div>
  );

  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        aria-label="Reproducir reel de Zeta Pulso"
        className={`group block w-full cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#16c2f3] rounded ${className}`}
      >
        {content}
      </button>
    );
  }

  return <div className={className}>{content}</div>;
}
