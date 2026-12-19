import { useState } from 'react';
import type { ArtworkTheme } from '../data/media';

interface SlotArtworkProps {
  theme: ArtworkTheme;
  coverImage?: string;
  alt: string;
  className?: string;
  imgClassName?: string;
}

function ThemeBackdrop({ theme }: { theme: ArtworkTheme }) {
  switch (theme) {
    case 'hero':
      return (
        <div className="relative h-full w-full overflow-hidden bg-[#080b0e]">
          {/* Atmospheric concert stage lighting matching hero mood */}
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse 52% 68% at 78% 28%, rgba(235, 86, 40, 0.55) 0%, rgba(162, 42, 24, 0.28) 38%, rgba(8, 11, 14, 0) 72%), radial-gradient(ellipse 46% 62% at 62% 18%, rgba(22, 194, 243, 0.24) 0%, rgba(14, 52, 82, 0.2) 45%, rgba(8, 11, 14, 0) 75%), radial-gradient(ellipse 60% 45% at 18% 72%, rgba(22, 194, 243, 0.14) 0%, rgba(8, 11, 14, 0) 68%), linear-gradient(180deg, #0b0d12 0%, #090d14 60%, #080b0e 100%)',
            }}
          />
          {/* Subtle distant concert beams & horizon shimmer */}
          <svg
            viewBox="0 0 1200 680"
            preserveAspectRatio="xMidYMid slice"
            aria-hidden="true"
            className="absolute inset-0 h-full w-full opacity-35 mix-blend-screen"
          >
            <defs>
              <linearGradient id="beamWarm" x1="1" y1="0" x2="0.4" y2="1">
                <stop offset="0%" stopColor="#ff7b3b" stopOpacity="0.45" />
                <stop offset="100%" stopColor="#ff7b3b" stopOpacity="0" />
              </linearGradient>
              <linearGradient id="beamCyan" x1="0.45" y1="0" x2="0.7" y2="1">
                <stop offset="0%" stopColor="#16c2f3" stopOpacity="0.32" />
                <stop offset="100%" stopColor="#16c2f3" stopOpacity="0" />
              </linearGradient>
            </defs>
            <polygon points="1020,-40 1240,-40 940,680 620,680" fill="url(#beamWarm)" />
            <polygon points="620,-20 790,-20 1090,680 760,680" fill="url(#beamCyan)" />
            <g opacity="0.22" fill="#e5eef7">
              {Array.from({ length: 42 }).map((_, i) => (
                <circle
                  key={i}
                  cx={(i * 97 + 40) % 1200}
                  cy={470 + ((i * 31) % 150)}
                  r={1 + (i % 3) * 0.9}
                />
              ))}
            </g>
          </svg>
        </div>
      );

    case 'sets':
      return (
        <div
          className="relative h-full w-full overflow-hidden"
          style={{
            background:
              'radial-gradient(circle at 52% 34%, rgba(244, 63, 148, 0.58) 0%, rgba(145, 29, 98, 0.32) 42%, rgba(10, 12, 18, 1) 88%), linear-gradient(180deg, #1b1126 0%, #0d1017 65%, #07090d 100%)',
          }}
        >
          <svg viewBox="0 0 240 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true" className="h-full w-full opacity-55">
            <rect x="28" y="112" width="184" height="6" rx="3" fill="#ff5ca8" opacity="0.7" />
            <rect x="44" y="128" width="152" height="58" rx="4" fill="none" stroke="#ff8cc2" strokeWidth="1.5" opacity="0.45" />
            <line x1="94" y1="128" x2="94" y2="186" stroke="#ff8cc2" strokeWidth="1" opacity="0.35" />
            <line x1="146" y1="128" x2="146" y2="186" stroke="#ff8cc2" strokeWidth="1" opacity="0.35" />
            <rect x="16" y="218" width="208" height="2" fill="#16c2f3" opacity="0.32" />
            <circle cx="120" cy="96" r="46" fill="#ff5ca8" opacity="0.16" />
          </svg>
        </div>
      );

    case 'equipos':
      return (
        <div
          className="relative h-full w-full overflow-hidden"
          style={{
            background:
              'radial-gradient(circle at 62% 28%, rgba(232, 169, 86, 0.42) 0%, rgba(22, 194, 243, 0.16) 44%, rgba(9, 12, 17, 1) 88%), linear-gradient(180deg, #141921 0%, #090c11 100%)',
          }}
        >
          <svg viewBox="0 0 240 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true" className="h-full w-full opacity-50">
            <circle cx="118" cy="148" r="68" fill="none" stroke="#cbd5e1" strokeWidth="1.5" opacity="0.28" />
            <circle cx="118" cy="148" r="50" fill="none" stroke="#16c2f3" strokeWidth="1.2" opacity="0.42" />
            <circle cx="118" cy="148" r="32" fill="none" stroke="#f59e0b" strokeWidth="1.2" opacity="0.42" />
            <circle cx="118" cy="148" r="14" fill="#0b1017" stroke="#e2e8f0" strokeWidth="1" opacity="0.5" />
            <line x1="20" y1="148" x2="220" y2="148" stroke="#94a3b8" strokeWidth="0.7" opacity="0.22" />
            <line x1="118" y1="50" x2="118" y2="246" stroke="#94a3b8" strokeWidth="0.7" opacity="0.22" />
          </svg>
        </div>
      );

    case 'extras':
      return (
        <div
          className="relative h-full w-full overflow-hidden"
          style={{
            background:
              'radial-gradient(ellipse at 50% 24%, rgba(251, 146, 60, 0.62) 0%, rgba(194, 65, 12, 0.36) 44%, rgba(12, 10, 14, 1) 86%), linear-gradient(180deg, #271209 0%, #0a090d 100%)',
          }}
        >
          <svg viewBox="0 0 240 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true" className="h-full w-full opacity-50">
            {Array.from({ length: 14 }).map((_, i) => (
              <path
                key={i}
                d={`M${10 + i * 17} 280 C ${6 + i * 17} 230, ${22 + i * 17} 200, ${14 + i * 17} 165`}
                fill="none"
                stroke="#fed7aa"
                strokeWidth={2.5 + (i % 3)}
                strokeLinecap="round"
                opacity={0.14 + (i % 4) * 0.08}
              />
            ))}
            <circle cx="120" cy="70" r="64" fill="#fb923c" opacity="0.18" />
          </svg>
        </div>
      );

    case 'outfits':
      return (
        <div
          className="relative h-full w-full overflow-hidden"
          style={{
            background:
              'linear-gradient(115deg, rgba(220, 38, 92, 0.52) 0%, rgba(139, 92, 246, 0.34) 36%, rgba(16, 185, 129, 0.25) 62%, rgba(245, 158, 11, 0.38) 100%), linear-gradient(180deg, #16101d 0%, #090b10 100%)',
          }}
        >
          <svg viewBox="0 0 240 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true" className="h-full w-full opacity-45">
            {[28, 66, 104, 142, 180, 214].map((x, idx) => (
              <path
                key={x}
                d={`M${x} 40 Q${x + (idx % 2 === 0 ? 18 : -18)} 150 ${x} 265`}
                fill="none"
                stroke={['#fb7185', '#f472b6', '#38bdf8', '#34d399', '#fbbf24', '#c084fc'][idx]}
                strokeWidth="10"
                strokeLinecap="round"
                opacity="0.32"
              />
            ))}
          </svg>
        </div>
      );

    case 'escenario':
      return (
        <div
          className="relative h-full w-full overflow-hidden"
          style={{
            background:
              'radial-gradient(ellipse at 50% 30%, rgba(244, 162, 97, 0.44) 0%, rgba(163, 74, 62, 0.3) 40%, rgba(13, 18, 26, 1) 86%), linear-gradient(180deg, #2b1f22 0%, #0e1318 68%, #070a0d 100%)',
          }}
        >
          <svg viewBox="0 0 240 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true" className="h-full w-full opacity-50">
            <rect x="24" y="138" width="192" height="90" fill="none" stroke="#f6bd60" strokeWidth="1" opacity="0.28" />
            <polygon points="120,76 154,138 86,138" fill="none" stroke="#f6bd60" strokeWidth="1.2" opacity="0.3" />
            {[56, 88, 120, 152, 184].map((x) => (
              <line key={x} x1={x} y1="138" x2={x} y2="228" stroke="#f4a261" strokeWidth="1.2" opacity="0.25" />
            ))}
            <line x1="0" y1="228" x2="240" y2="228" stroke="#16c2f3" strokeWidth="1" opacity="0.32" />
          </svg>
        </div>
      );

    case 'planeta':
      return (
        <div
          className="relative h-full w-full overflow-hidden"
          style={{
            background:
              'radial-gradient(circle at 50% 38%, rgba(244, 188, 158, 0.72) 0%, rgba(196, 125, 118, 0.32) 32%, rgba(22, 65, 96, 0.6) 62%, rgba(9, 17, 28, 1) 100%)',
          }}
        >
          <svg viewBox="0 0 600 600" preserveAspectRatio="xMidYMid slice" aria-hidden="true" className="h-full w-full">
            <defs>
              <radialGradient id="giantMoon" cx="46%" cy="42%" r="54%">
                <stop offset="0%" stopColor="#fde3cf" stopOpacity="0.96" />
                <stop offset="58%" stopColor="#e8ab96" stopOpacity="0.88" />
                <stop offset="100%" stopColor="#a7727d" stopOpacity="0.72" />
              </radialGradient>
              <linearGradient id="waterRef" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#f5c6a5" stopOpacity="0.38" />
                <stop offset="50%" stopColor="#3b7a9e" stopOpacity="0.35" />
                <stop offset="100%" stopColor="#091522" stopOpacity="0.92" />
              </linearGradient>
            </defs>
            {/* Giant luminous moon */}
            <circle cx="300" cy="222" r="154" fill="url(#giantMoon)" />
            {/* Distant horizon ridge */}
            <path d="M0 374 Q120 356 240 368 T460 360 T600 372 L600 400 L0 400 Z" fill="#1b3146" opacity="0.65" />
            {/* Mirror water plane */}
            <rect x="0" y="376" width="600" height="224" fill="url(#waterRef)" />
            {/* Subtle moon reflection ripples */}
            {[392, 412, 434, 458, 484, 514, 548].map((y, idx) => (
              <rect
                key={y}
                x={190 + idx * 14}
                y={y}
                width={220 - idx * 28}
                height={3 + (idx % 2)}
                rx="2"
                fill="#fde2cf"
                opacity={0.44 - idx * 0.045}
              />
            ))}
          </svg>
        </div>
      );
  }
}

export function SlotArtwork({
  theme,
  coverImage,
  alt,
  className = '',
  imgClassName = '',
}: SlotArtworkProps) {
  const [imgFailed, setImgFailed] = useState(false);

  if (coverImage && !imgFailed) {
    return (
      <div className={`relative overflow-hidden bg-[#0a0d12] ${className}`}>
        <img
          src={coverImage}
          alt={alt}
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className={`h-full w-full object-cover ${imgClassName}`}
        />
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#0a0d12] ${className}`}>
      <ThemeBackdrop theme={theme} />
    </div>
  );
}
