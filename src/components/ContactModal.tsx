import { useEffect, useState } from 'react';
import { Check, Copy, Mail, Send, X } from 'lucide-react';
import { SITE_INFO } from '../data/media';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const SERVICE_OPTIONS = [
  'Videoclip completo',
  'Escenas a medida',
  'Avances y Reels',
  'Todavía estoy definiendo',
];

export function ContactModal({ isOpen, onClose }: ContactModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [demoLink, setDemoLink] = useState('');
  const [service, setService] = useState(SERVICE_OPTIONS[0]);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const mailtoSubject = encodeURIComponent(
    `Consulta ${service} — ${name.trim() || 'Artista / Banda'}`
  );
  const mailtoBody = encodeURIComponent(
    [
      `Hola ZetaPulso,`,
      ``,
      `Nombre / Banda: ${name.trim()}`,
      `Correo: ${email.trim()}`,
      `Servicio de interés: ${service}`,
      demoLink.trim() ? `Link del tema / demo: ${demoLink.trim()}` : '',
      ``,
      `Idea visual:`,
      message.trim(),
    ]
      .filter(Boolean)
      .join('\n')
  );
  const mailtoHref = `mailto:${SITE_INFO.email}?subject=${mailtoSubject}&body=${mailtoBody}`;

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!name.trim()) {
      setError('Contanos tu nombre o el de tu banda.');
      return;
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.trim())) {
      setError('Ingresá un correo electrónico válido.');
      return;
    }
    if (!message.trim()) {
      setError('Escribinos brevemente qué te imaginás para el video.');
      return;
    }

    setError('');
    setSubmitted(true);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_INFO.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const handleResetAndClose = () => {
    setSubmitted(false);
    setError('');
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/82 p-4 sm:p-6 backdrop-blur-sm"
      onClick={handleResetAndClose}
    >
      <div
        className="relative w-full max-w-lg rounded-2xl bg-[#0d1218] border border-white/10 shadow-2xl overflow-hidden max-h-[92vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-white/10 px-6 py-5">
          <div>
            <div className="mb-1.5 flex items-center gap-2">
              <span className="h-[1.5px] w-5 bg-[#16c2f3]" aria-hidden="true" />
              <span className="text-[11px] font-semibold tracking-[0.16em] text-[#16c2f3] uppercase">
                Contacto directo
              </span>
            </div>
            <h2
              id="contact-modal-title"
              className="font-display text-3xl sm:text-4xl font-extrabold uppercase leading-none text-white"
            >
              CONTANOS <span className="text-[#16c2f3]">TU TEMA.</span>
            </h2>
          </div>

          <button
            type="button"
            onClick={handleResetAndClose}
            aria-label="Cerrar formulario"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition-colors hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-[#16c2f3] cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-6">
          {submitted ? (
            <div className="py-4 text-center">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#16c2f3] text-[#070a0d]">
                <Check className="h-7 w-7 stroke-[2.5]" />
              </div>
              <h3 className="font-display text-3xl font-extrabold uppercase text-white">
                ¡Mensaje listo para enviar!
              </h3>
              <p className="mx-auto mt-2.5 max-w-sm text-sm leading-relaxed text-[#b5bfc8]">
                Preparamos tu correo con todos los detalles de{' '}
                <span className="text-white font-medium">{name}</span>. Podés abrirlo en tu cliente
                de mail o escribirnos directo a{' '}
                <span className="text-[#16c2f3]">{SITE_INFO.email}</span>.
              </p>

              <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
                <a
                  href={mailtoHref}
                  className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-[#16c2f3] px-6 py-3 text-sm font-bold text-[#070a0d] transition-colors hover:bg-[#38d0fa] whitespace-nowrap"
                >
                  <Mail className="h-4 w-4" />
                  Abrir mi correo
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10 whitespace-nowrap cursor-pointer"
                >
                  {copied ? <Check className="h-4 w-4 text-[#16c2f3]" /> : <Copy className="h-4 w-4" />}
                  {copied ? 'Correo copiado' : 'Copiar dirección'}
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="zp-name" className="block text-xs font-medium text-[#c6d0d8] mb-1.5">
                    Nombre o banda *
                  </label>
                  <input
                    id="zp-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Ej: Los del Sur"
                    className="w-full rounded-lg border border-white/15 bg-[#080b0e] px-3.5 py-2.5 text-sm text-white placeholder:text-white/35 focus:border-[#16c2f3] focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="zp-email" className="block text-xs font-medium text-[#c6d0d8] mb-1.5">
                    Correo electrónico *
                  </label>
                  <input
                    id="zp-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="vos@correo.com"
                    className="w-full rounded-lg border border-white/15 bg-[#080b0e] px-3.5 py-2.5 text-sm text-white placeholder:text-white/35 focus:border-[#16c2f3] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="zp-service" className="block text-xs font-medium text-[#c6d0d8] mb-1.5">
                    ¿Qué necesitás?
                  </label>
                  <select
                    id="zp-service"
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className="w-full rounded-lg border border-white/15 bg-[#080b0e] px-3.5 py-2.5 text-sm text-white focus:border-[#16c2f3] focus:outline-none"
                  >
                    {SERVICE_OPTIONS.map((option) => (
                      <option key={option} value={option} className="bg-[#080b0e] text-white">
                        {option}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="zp-link" className="block text-xs font-medium text-[#c6d0d8] mb-1.5">
                    Link del demo (opcional)
                  </label>
                  <input
                    id="zp-link"
                    type="url"
                    value={demoLink}
                    onChange={(e) => setDemoLink(e.target.value)}
                    placeholder="Drive, Spotify, YouTube..."
                    className="w-full rounded-lg border border-white/15 bg-[#080b0e] px-3.5 py-2.5 text-sm text-white placeholder:text-white/35 focus:border-[#16c2f3] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="zp-message" className="block text-xs font-medium text-[#c6d0d8] mb-1.5">
                  Contanos tu idea *
                </label>
                <textarea
                  id="zp-message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="De qué trata la canción, referencias visuales o fecha estimada de estreno."
                  className="w-full rounded-lg border border-white/15 bg-[#080b0e] px-3.5 py-2.5 text-sm text-white placeholder:text-white/35 focus:border-[#16c2f3] focus:outline-none resize-none"
                />
              </div>

              {error && (
                <p role="alert" className="text-xs font-medium text-rose-400">
                  {error}
                </p>
              )}

              <div className="flex flex-col-reverse sm:flex-row items-center justify-between gap-3 pt-2">
                <a
                  href={`mailto:${SITE_INFO.email}`}
                  className="text-xs font-medium text-[#16c2f3] hover:underline whitespace-nowrap"
                >
                  {SITE_INFO.email}
                </a>
                <button
                  type="submit"
                  className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-[#16c2f3] px-7 py-3 text-sm font-bold text-[#070a0d] transition-colors hover:bg-[#38d0fa] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#16c2f3] whitespace-nowrap cursor-pointer"
                >
                  <Send className="h-4 w-4" />
                  Preparar correo
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
