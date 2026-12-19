import { useState, useRef } from 'react';
import { Menu, Pause, Play, X } from 'lucide-react';
import {
  DIGITAL_FEATURE_MEDIA,
  HERO_MEDIA,
  MAIN_REEL,
  PRODUCTION_CARDS,
  SERVICES,
} from './data/media';
import { LogoMark } from './components/LogoMark';
import { WaveformBar } from './components/WaveformBar';
import { SlotArtwork } from './components/SlotArtwork';
import { ContactModal } from './components/ContactModal';
import { Footer } from './components/Footer';

const NAV_LINKS = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Reels', href: '#reels' },
  { label: 'Producción', href: '#produccion' },
  { label: 'Servicios', href: '#servicios' },
];

export default function App() {
  const [playingId, setPlayingId] = useState<string | null>(null);
  const [contactOpen, setContactOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const videoRefs = useRef<Record<string, HTMLVideoElement | null>>({});

  const togglePlay = (id: string, hasVideo: boolean) => {
    if (!hasVideo) return;

    if (playingId === id) {
      const current = videoRefs.current[id];
      if (current) {
        current.pause();
      }
      setPlayingId(null);
      return;
    }

    if (playingId && videoRefs.current[playingId]) {
      videoRefs.current[playingId]?.pause();
    }

    setPlayingId(id);
    requestAnimationFrame(() => {
      const next = videoRefs.current[id];
      if (next) {
        next.play().catch(() => {});
      }
    });
  };

  return (
    <div className="min-h-screen bg-[#080b0e] text-white flex flex-col">
      {/* Top Bar Contract: [Wordmark] — [4 single-line links] — [1 primary action] */}
      <header className="sticky top-0 z-40 h-[72px] bg-[#080b0e]/92 backdrop-blur-md border-b border-white/[0.06]">
        <div className="mx-auto flex h-full max-w-[1200px] items-center justify-between gap-8 px-6 lg:px-8">
          <a
            href="#inicio"
            aria-label="ZetaPulso inicio"
            className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#16c2f3] rounded shrink-0"
          >
            <LogoMark />
          </a>

          <nav
            aria-label="Navegación principal"
            className="hidden md:flex items-center gap-8 text-[12px] font-semibold tracking-[0.08em] uppercase text-[#c6d0d8]"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative py-1 transition-colors duration-150 hover:text-white after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-0 after:bg-[#16c2f3] after:transition-all after:duration-200 hover:after:w-full whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#16c2f3] rounded"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setContactOpen(true)}
              className="hidden md:inline-flex items-center justify-center rounded-full bg-[#16c2f3] px-6 py-2.5 text-[13px] font-bold text-[#070a0d] transition-colors duration-150 hover:bg-[#38d0fa] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#16c2f3] whitespace-nowrap shrink-0 cursor-pointer"
            >
              Hablemos
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
              aria-expanded={mobileMenuOpen}
              className="inline-flex md:hidden h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-[#16c2f3] cursor-pointer"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile navigation drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden border-b border-white/10 bg-[#0a0e12]/98 backdrop-blur-lg px-6 py-5">
            <nav aria-label="Navegación móvil" className="flex flex-col gap-3">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-2 text-sm font-semibold tracking-[0.06em] uppercase text-[#cfd6dd] hover:text-[#16c2f3] transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  setContactOpen(true);
                }}
                className="mt-2 inline-flex h-11 items-center justify-center rounded-full bg-[#16c2f3] px-6 text-sm font-bold text-[#070a0d] hover:bg-[#38d0fa] transition-colors cursor-pointer"
              >
                Hablemos
              </button>
            </nav>
          </div>
        )}
      </header>

      <main className="flex-1">
        {/* Section 1: Hero */}
        <section
          id="inicio"
          className="relative overflow-hidden bg-[#080b0e] border-b border-white/[0.06]"
        >
          {/* Background cover image or atmospheric stage lighting */}
          <div className="absolute inset-0 z-0">
            <SlotArtwork
              theme="hero"
              coverImage={HERO_MEDIA.coverImage}
              alt="Escenario de videoclip de ZetaPulso"
              className="h-full w-full"
              imgClassName="object-cover object-[72%_20%] md:object-[68%_18%]"
            />
            {/* Scrims for strong text contrast over uploaded photography */}
            <div
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(90deg, rgba(8,11,14,0.88) 0%, rgba(8,11,14,0.52) 40%, rgba(8,11,14,0.06) 72%, rgba(8,11,14,0.12) 100%)',
              }}
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(180deg, rgba(8,11,14,0.28) 0%, rgba(8,11,14,0.04) 45%, rgba(8,11,14,0.92) 100%)',
              }}
            />
          </div>

          <div className="relative z-10 mx-auto max-w-[1200px] px-6 lg:px-8 pt-16 sm:pt-24 lg:pt-28 pb-10 sm:pb-12">
            {playingId === MAIN_REEL.id && MAIN_REEL.videoUrl ? (
              <div className="relative w-full aspect-video max-h-[68vh] rounded-2xl overflow-hidden border border-white/15 bg-black shadow-2xl">
                <video
                  ref={(el) => {
                    videoRefs.current[MAIN_REEL.id] = el;
                  }}
                  src={MAIN_REEL.videoUrl}
                  poster={MAIN_REEL.coverImage || HERO_MEDIA.coverImage || undefined}
                  controls
                  autoPlay
                  playsInline
                  onEnded={() => setPlayingId(null)}
                  className="h-full w-full object-contain bg-black"
                />
                <button
                  type="button"
                  onClick={() => togglePlay(MAIN_REEL.id, true)}
                  aria-label="Cerrar reel principal"
                  className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-black/70 text-white backdrop-blur-sm transition-colors hover:bg-[#16c2f3] hover:text-[#070a0d] cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            ) : (
              <div className="max-w-2xl">
                <div className="mb-5 flex items-center gap-3">
                  <span className="h-[1.5px] w-7 bg-[#16c2f3]" aria-hidden="true" />
                  <span className="text-[11px] sm:text-[12px] font-semibold tracking-[0.18em] text-[#16c2f3] uppercase">
                    Videoclips con inteligencia artificial
                  </span>
                </div>

                <h1 className="font-display text-[clamp(3.35rem,8vw,6.2rem)] font-extrabold uppercase leading-[0.89] tracking-[-0.015em] text-white [text-wrap:balance]">
                  <span className="block">¿Y si pudieras</span>
                  <span className="block text-[#16c2f3]">ver tu música?</span>
                </h1>

                <p className="mt-7 max-w-[430px] text-[15px] sm:text-[17px] leading-[1.6] text-[#d5dde4]">
                  Creamos videoclips, avances y reels para artistas y bandas. Vos ponés la canción.
                  Juntos imaginamos cómo se ve.
                </p>

                <div className="mt-9 flex items-center">
                  <button
                    type="button"
                    onClick={() => togglePlay(MAIN_REEL.id, Boolean(MAIN_REEL.videoUrl))}
                    className="group inline-flex items-center gap-4 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#16c2f3] rounded-full cursor-pointer"
                  >
                    <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#16c2f3] text-[#070a0d] transition-transform duration-200 group-hover:scale-105 group-hover:bg-[#38d0fa]">
                      <Play className="h-5 w-5 fill-[#070a0d] translate-x-[1px]" />
                    </span>
                    <span className="text-[14px] font-semibold text-white transition-colors duration-150 group-hover:text-[#16c2f3] whitespace-nowrap">
                      Ver reel de Zeta Pulso
                    </span>
                  </button>
                </div>
              </div>
            )}

            {/* Bottom full-width waveform bar */}
            <div className="mt-14 sm:mt-20">
              <WaveformBar
                variant="hero"
                onClick={() => togglePlay(MAIN_REEL.id, Boolean(MAIN_REEL.videoUrl))}
              />
            </div>
          </div>
        </section>

        {/* Section 2: Reels / Production showcase */}
        <section id="reels" className="bg-[#080b0e] py-20 sm:py-24">
          <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-end mb-12 sm:mb-14">
              <div className="lg:col-span-6">
                <div className="mb-4 flex items-center gap-3">
                  <span className="h-[1.5px] w-6 bg-[#16c2f3]" aria-hidden="true" />
                  <span className="text-[11px] font-semibold tracking-[0.18em] text-[#16c2f3] uppercase">
                    Producción de videoclips
                  </span>
                </div>
                <h2 className="font-display text-[clamp(2.65rem,5vw,4rem)] font-extrabold uppercase leading-[0.91] tracking-[-0.015em] text-white [text-wrap:balance]">
                  <span className="block">¿Qué encarece</span>
                  <span className="block text-[#16c2f3]">tu videoclip?</span>
                </h2>
              </div>

              <div className="lg:col-span-6 lg:pb-1">
                <p className="text-[15px] sm:text-[16px] font-bold text-white">
                  Hacemos videoclips de todos los estilos musicales.
                </p>
                <p className="mt-2 max-w-[460px] text-[14px] sm:text-[15px] leading-[1.6] text-[#9aa5b1]">
                  ¿Tu idea se sale del presupuesto? Mirá cómo recreamos en digital lo que más cuesta
                  llevar al set.
                </p>
              </div>
            </div>

            {/* 5-column vertical reel cards */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-5">
              {PRODUCTION_CARDS.map((card) => {
                const isCardPlaying = playingId === card.id && Boolean(card.videoUrl);
                return (
                  <article key={card.id} className="group flex flex-col">
                    <div className="relative w-full aspect-[9/15] rounded-xl overflow-hidden bg-[#10161d] border border-white/[0.08] transition-all duration-200 hover:border-[#16c2f3]/60">
                      {card.videoUrl && (
                        <video
                          ref={(el) => {
                            videoRefs.current[card.id] = el;
                          }}
                          src={card.videoUrl}
                          poster={card.coverImage || undefined}
                          controls={isCardPlaying}
                          playsInline
                          preload="metadata"
                          onEnded={() => setPlayingId(null)}
                          className={`absolute inset-0 h-full w-full object-cover ${
                            isCardPlaying ? 'z-20' : 'z-0 opacity-0 pointer-events-none'
                          }`}
                        />
                      )}

                      {!isCardPlaying && (
                        <button
                          type="button"
                          onClick={() => togglePlay(card.id, Boolean(card.videoUrl))}
                          aria-label={`Ver video: ${card.titleTop} ${card.titleBottom}`}
                          className="relative z-10 h-full w-full text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#16c2f3] cursor-pointer"
                        >
                          <SlotArtwork
                            theme={card.artworkTheme}
                            coverImage={card.coverImage}
                            alt={`${card.titleTop} ${card.titleBottom}`}
                            className="h-full w-full"
                            imgClassName="transition-transform duration-300 group-hover:scale-105"
                          />

                          {/* Contrast scrim for overlaid title */}
                          <div
                            className="absolute inset-0"
                            style={{
                              background:
                                'linear-gradient(180deg, rgba(6,8,11,0.12) 0%, rgba(6,8,11,0.22) 48%, rgba(6,8,11,0.88) 84%, rgba(6,8,11,0.96) 100%)',
                            }}
                          />

                          {/* Centered circular play control */}
                          <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex h-12 w-12 items-center justify-center rounded-full border border-white/75 bg-black/38 text-white backdrop-blur-[2px] transition-all duration-200 group-hover:scale-110 group-hover:border-[#16c2f3] group-hover:bg-[#16c2f3] group-hover:text-[#070a0d]">
                            <Play className="h-4 w-4 fill-current translate-x-[1px]" />
                          </span>

                          {/* Card title overlay */}
                          <div className="absolute inset-x-0 bottom-0 p-4">
                            <h3 className="font-display text-[23px] sm:text-[25px] font-extrabold uppercase leading-[0.93] tracking-[-0.01em] text-white">
                              <span className="block">{card.titleTop}</span>
                              <span className="block text-[#16c2f3]">{card.titleBottom}</span>
                            </h3>
                          </div>
                        </button>
                      )}

                      {isCardPlaying && (
                        <button
                          type="button"
                          onClick={() => togglePlay(card.id, true)}
                          aria-label={`Pausar video: ${card.titleTop} ${card.titleBottom}`}
                          className="absolute right-2.5 top-2.5 z-30 flex h-8 w-8 items-center justify-center rounded-full border border-white/25 bg-black/65 text-white backdrop-blur-sm transition-colors hover:bg-[#16c2f3] hover:text-[#070a0d] cursor-pointer"
                        >
                          <Pause className="h-3.5 w-3.5" />
                        </button>
                      )}
                    </div>

                    <p className="mt-3.5 text-[12.5px] sm:text-[13px] leading-[1.5] text-[#9aa5b1]">
                      {card.description}
                    </p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Section 3: Digital Production Split */}
        <section
          id="produccion"
          className="bg-[#0e1318] border-y border-white/[0.06] py-20 sm:py-24"
        >
          <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
              <div className="lg:col-span-6">
                <div className="relative aspect-square w-full overflow-hidden rounded-2xl border border-white/[0.08] bg-[#080b0e]">
                  {DIGITAL_FEATURE_MEDIA.videoUrl ? (
                    <video
                      src={DIGITAL_FEATURE_MEDIA.videoUrl}
                      poster={DIGITAL_FEATURE_MEDIA.coverImage || undefined}
                      autoPlay
                      loop
                      muted
                      playsInline
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <SlotArtwork
                      theme="planeta"
                      coverImage={DIGITAL_FEATURE_MEDIA.coverImage}
                      alt="Escenario digital bajo una luna gigante reflejada en el agua"
                      className="h-full w-full"
                    />
                  )}
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="mb-4 flex items-center gap-3">
                  <span className="h-[1.5px] w-6 bg-[#16c2f3]" aria-hidden="true" />
                  <span className="text-[11px] font-semibold tracking-[0.18em] text-[#16c2f3] uppercase">
                    Producción 100 % digital
                  </span>
                </div>

                <h2 className="font-display text-[clamp(2.7rem,5vw,4.15rem)] font-extrabold uppercase leading-[0.91] tracking-[-0.015em] text-white [text-wrap:balance]">
                  <span className="block">De tu habitación</span>
                  <span className="block text-[#16c2f3]">a otro planeta.</span>
                </h2>

                <div className="mt-7 space-y-5 max-w-[500px] text-[15px] leading-[1.68] text-[#aeb8c2]">
                  <p>
                    El tema empieza con vos tocando en tu cuarto. Entra el estribillo y el piso se
                    convierte en un espejo de agua bajo una luna gigante.
                  </p>
                  <p>
                    Con dirección artística e inteligencia artificial, creamos escenarios,
                    vestuario, multitudes y movimientos de cámara sin alquilar equipos, viajar ni
                    contratar extras.
                  </p>
                  <p>
                    Podés protagonizar el video a partir de tus fotos o elegir que tu canción cuente
                    la historia de un personaje.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 4: Services */}
        <section id="servicios" className="bg-[#080b0e] py-20 sm:py-24">
          <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
            <div className="mb-4 flex items-center gap-3">
              <span className="h-[1.5px] w-6 bg-[#16c2f3]" aria-hidden="true" />
              <span className="text-[11px] font-semibold tracking-[0.18em] text-[#16c2f3] uppercase">
                Qué hacemos
              </span>
            </div>

            <h2 className="font-display text-[clamp(2.45rem,4.6vw,3.6rem)] font-extrabold uppercase leading-[0.95] tracking-[-0.015em] text-white [text-wrap:balance]">
              ¿Qué necesitás para{' '}
              <span className="text-[#16c2f3]">tu lanzamiento?</span>
            </h2>

            <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-12">
              {SERVICES.map((service) => (
                <div
                  key={service.number}
                  className="border-t border-white/[0.12] pt-6"
                >
                  <span className="font-mono text-[12px] font-semibold tracking-[0.08em] text-[#16c2f3] tabular-nums">
                    {service.number}
                  </span>
                  <h3 className="mt-3 font-display text-[28px] font-extrabold uppercase leading-none tracking-[-0.01em] text-white">
                    {service.title}
                  </h3>
                  <p className="mt-4 text-[14.5px] leading-[1.65] text-[#9aa5b1]">
                    {service.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Section 5: Cyan CTA Banner */}
        <section
          id="contacto"
          className="relative overflow-hidden bg-[#16c2f3] py-20 sm:py-24 text-[#070a0d]"
        >
          <WaveformBar
            variant="banner-left"
            className="hidden sm:flex absolute left-0 top-1/2 -translate-y-1/2 h-[68%]"
          />
          <WaveformBar
            variant="banner-right"
            className="hidden sm:flex absolute right-0 top-1/2 -translate-y-1/2 h-[68%]"
          />

          <div className="relative z-10 mx-auto max-w-[760px] px-6 text-center">
            <h2 className="font-display text-[clamp(2.55rem,5.4vw,4.15rem)] font-extrabold uppercase leading-[0.94] tracking-[-0.015em] text-[#050709] [text-wrap:balance]">
              Queremos escuchar tu tema.
            </h2>

            <p className="mx-auto mt-5 max-w-[540px] text-[15px] sm:text-[16px] leading-[1.6] text-[#071f27]">
              Mandanos un demo o un link y contanos qué te imaginás. Si todavía no tenés una idea
              visual, te ayudamos a encontrarla y preparamos un presupuesto a medida.
            </p>

            <div className="mt-8">
              <button
                type="button"
                onClick={() => setContactOpen(true)}
                className="inline-flex items-center justify-center rounded-full bg-[#070a0d] px-9 py-3.5 text-[14px] font-bold text-white transition-colors duration-150 hover:bg-[#131a21] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#070a0d] whitespace-nowrap cursor-pointer"
              >
                Enviar mi canción por correo
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* Footer — Zeta Estudio */}
      <Footer onOpenContact={() => setContactOpen(true)} />

      {/* Interactive Contact / Demo Modal */}
      <ContactModal
        isOpen={contactOpen}
        onClose={() => setContactOpen(false)}
      />
    </div>
  );
}
