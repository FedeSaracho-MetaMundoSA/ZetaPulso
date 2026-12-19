import { useState } from 'react';
import { Globe, Mail, MapPin, Phone } from 'lucide-react';

interface FooterProps {
  onOpenContact: () => void;
}

const FOOTER_EMAIL = 'zetaestudio@zetaestudio.xyz';

const FOOTER_PHONES = [
  { display: '+54 9 11 5854-7294', href: 'tel:+5491158547294' },
  { display: '+54 9 11 3499-2612', href: 'tel:+5491134992612' },
  { display: '+54 9 11 3499-2500', href: 'tel:+5491134992500' },
];

export function Footer({ onOpenContact }: FooterProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(FOOTER_EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <footer className="relative bg-[#04070a] text-white border-t border-white/[0.06] overflow-hidden">
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8 pt-16 sm:pt-20 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-10 pb-14 border-b border-white/[0.08]">
          {/* Col 1: Zeta Estudio brand & bio */}
          <div className="md:col-span-5 relative">
            <div
              aria-hidden="true"
              className="pointer-events-none -top-10 -left-10 absolute h-36 w-56 rounded-full opacity-25 blur-3xl"
              style={{
                background: 'radial-gradient(circle, rgba(22,194,243,0.45) 0%, rgba(4,7,10,0) 70%)',
              }}
            />

            <div className="relative flex items-center gap-5">
              <div className="flex flex-col items-center shrink-0">
                <a
                  href="#inicio"
                  className="text-[24px] font-extrabold leading-none tracking-tight whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#16c2f3] rounded"
                >
                  <span className="text-[#16c2f3]">Zeta</span>
                  <span className="text-white">Estudio</span>
                </a>
                <span className="mt-1 text-[8px] tracking-[0.06em] text-[#9aa5b1]">
                  www.zetaestudio.xyz
                </span>
              </div>

              <span aria-hidden="true" className="h-9 w-px bg-white/15 shrink-0" />

              <div className="min-w-0">
                <p className="text-[13px] font-bold tracking-[0.2em] text-white uppercase leading-tight">
                  Zeta Estudio
                </p>
                <p className="mt-1 text-[10px] font-semibold tracking-[0.18em] text-[#16c2f3] uppercase leading-tight">
                  CGI &amp; Film Directing
                </p>
              </div>
            </div>

            <p className="relative mt-7 max-w-[420px] text-[13.5px] leading-[1.7] text-[#9aa5b1]">
              Estudio de visualización arquitectónica de alta gama, CGI y dirección de arte
              cinematográfica. Desarrollamos renders fotorrealistas de nivel editorial, animaciones
              cinematográficas y showrooms interactivos 3D que conectan el diseño con la emoción.
            </p>

            <div className="relative mt-7 flex items-center gap-2 text-[10.5px] font-medium tracking-[0.14em] text-[#7c8a96] uppercase">
              <Globe className="h-3.5 w-3.5 text-[#16c2f3] shrink-0" />
              <span>Puerto Madero, Buenos Aires, Argentina</span>
            </div>
          </div>

          {/* Col 2: Secciones */}
          <div className="md:col-span-3">
            <h3 className="text-[12px] font-bold tracking-[0.22em] text-white uppercase pb-3.5 border-b border-white/[0.12]">
              Secciones
            </h3>

            <ul className="mt-6 space-y-3.5 text-[13.5px] text-[#9aa5b1]">
              <li>
                <a
                  href="#inicio"
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-white"
                >
                  <span aria-hidden="true" className="h-1 w-1 rounded-full bg-[#16c2f3] shrink-0" />
                  <span>Inicio / Portfolio</span>
                </a>
              </li>
              <li>
                <a
                  href="#servicios"
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-white"
                >
                  <span aria-hidden="true" className="h-1 w-1 rounded-full bg-[#16c2f3] shrink-0" />
                  <span>Servicios Especializados</span>
                </a>
              </li>
              <li>
                <a
                  href="#produccion"
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-white"
                >
                  <span aria-hidden="true" className="h-1 w-1 rounded-full bg-[#16c2f3] shrink-0" />
                  <span>Quiénes Somos</span>
                </a>
              </li>
              <li>
                <a
                  href="#reels"
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-white"
                >
                  <span aria-hidden="true" className="h-1 w-1 rounded-full bg-[#16c2f3] shrink-0" />
                  <span>Servicio Real Estate</span>
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenContact}
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-white cursor-pointer text-left"
                >
                  <span aria-hidden="true" className="h-1 w-1 rounded-full bg-[#16c2f3] shrink-0" />
                  <span>Contacto Comercial</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Contacto Comercial */}
          <div className="md:col-span-4">
            <h3 className="text-[12px] font-bold tracking-[0.22em] text-white uppercase pb-3.5 border-b border-white/[0.12]">
              Contacto Comercial
            </h3>

            <div className="mt-6 space-y-5">
              {/* Oficina Central */}
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 text-[#16c2f3] shrink-0" />
                <div>
                  <p className="text-[10.5px] font-medium tracking-[0.14em] text-[#7c8a96] uppercase">
                    Oficina Central
                  </p>
                  <p className="mt-1 text-[13.5px] leading-[1.55] text-[#e2e8f0]">
                    Pierina Dealessi 1030, Puerto Madero
                    <br />
                    Buenos Aires, Argentina
                  </p>
                </div>
              </div>

              {/* Enlace Digital */}
              <div className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 text-[#16c2f3] shrink-0" />
                <div className="min-w-0">
                  <p className="text-[10.5px] font-medium tracking-[0.14em] text-[#7c8a96] uppercase">
                    Enlace Digital
                  </p>
                  <div className="mt-1 flex flex-wrap items-center gap-2.5">
                    <a
                      href={`mailto:${FOOTER_EMAIL}`}
                      className="text-[13.5px] text-[#e2e8f0] transition-colors hover:text-[#16c2f3] break-all"
                    >
                      {FOOTER_EMAIL}
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="rounded border border-white/15 bg-white/[0.04] px-2.5 py-0.5 text-[10px] font-semibold tracking-[0.1em] text-[#cbd5e1] uppercase transition-colors hover:border-[#16c2f3]/60 hover:text-white cursor-pointer whitespace-nowrap"
                    >
                      {copied ? 'Copiado' : 'Copiar'}
                    </button>
                  </div>
                </div>
              </div>

              {/* Teléfonos */}
              <div className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 text-[#16c2f3] shrink-0" />
                <div>
                  <p className="text-[10.5px] font-medium tracking-[0.14em] text-[#7c8a96] uppercase">
                    Teléfonos de Contacto
                  </p>
                  <ul className="mt-1 space-y-1 text-[13.5px] font-medium text-[#e2e8f0] tabular-nums">
                    {FOOTER_PHONES.map((phone) => (
                      <li key={phone.href}>
                        <a
                          href={phone.href}
                          className="transition-colors hover:text-[#16c2f3]"
                        >
                          {phone.display}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
