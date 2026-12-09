import { type FormEvent, useState } from 'react';
import { ArrowLeft, Check, CheckCircle2, Copy, Mail, Send } from 'lucide-react';
import { MCVM_LOGO, type Language } from '../data/mcvmData';

interface ContactSectionProps {
  lang: Language;
  onBackToMenu: () => void;
}

export function ContactSection({ lang, onBackToMenu }: ContactSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [consent, setConsent] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);
  const [copied, setCopied] = useState(false);

  const officialEmail = 'info@venezolanosenelmundo.org';

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(officialEmail);
    } finally {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    if (name.trim().length < 2) {
      setError(lang === 'es' ? 'Ingresa tu nombre.' : 'Please enter your name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError(
        lang === 'es'
          ? 'Ingresa un correo electrónico válido.'
          : 'Please enter a valid email address.'
      );
      return;
    }
    if (message.trim().length < 8) {
      setError(
        lang === 'es'
          ? 'Escribe un mensaje más detallado.'
          : 'Please write a brief message.'
      );
      return;
    }
    if (!consent) {
      setError(
        lang === 'es'
          ? 'Debes autorizar el uso privado de tus datos para recibir respuesta.'
          : 'Please confirm data privacy authorization.'
      );
      return;
    }
    setSent(true);
  };

  return (
    <section
      aria-labelledby="contacto-heading"
      className="max-w-7xl mx-auto px-6 lg:px-10 py-6 lg:py-8"
    >
      <div className="pb-5 border-b border-[#E5E2DA] dark:border-[#232B36]">
        <button
          type="button"
          onClick={onBackToMenu}
          className="inline-flex items-center gap-1.5 text-xs font-mono text-[#163A70] dark:text-[#7AA7F5] hover:underline mb-2 cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{lang === 'es' ? 'Menú principal' : 'Main menu'}</span>
        </button>
        <h1
          id="contacto-heading"
          className="font-editorial text-2xl sm:text-3xl font-medium tracking-tight text-[#14181F] dark:text-[#F3F5F8]"
        >
          {lang === 'es' ? '06. Contacto y Sede Legal' : '06. Contact & Legal HQ'}
        </h1>
      </div>

      <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Institutional Identity, Email & Legal Notice */}
        <div className="lg:col-span-5 bg-white dark:bg-[#131820] border border-[#E5E2DA] dark:border-[#232B36] rounded-xl p-6 flex flex-col justify-between gap-6">
          <div>
            <div className="inline-block bg-white rounded-lg border border-[#ECE9E2] p-2.5 mb-5">
              <img
                src={MCVM_LOGO}
                alt="Movimiento Ciudadano Venezolanos en el Mundo"
                referrerPolicy="no-referrer"
                className="h-10 w-auto object-contain"
              />
            </div>

            <h2 className="font-editorial text-xl font-medium text-[#14181F] dark:text-[#F3F5F8]">
              Movimiento Ciudadano Venezolanos en el Mundo, Inc.
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#4B5360] dark:text-[#A4AEBC]">
              {lang === 'es'
                ? 'Corporación sin fines de lucro constituida conforme a las leyes del Estado de Florida, con domicilio principal en el condado de Miami-Dade.'
                : 'Nonprofit corporation organized under the laws of the State of Florida, headquartered in Miami-Dade County.'}
            </p>

            <div className="mt-5 pt-4 border-t border-[#EFECE5] dark:border-[#1E2632]">
              <span className="block text-xs font-mono text-[#5A6370] dark:text-[#98A4B5] mb-1.5">
                {lang === 'es' ? 'Correo electrónico oficial' : 'Official email'}
              </span>
              <div className="flex items-center justify-between gap-2">
                <a
                  href={`mailto:${officialEmail}`}
                  className="inline-flex items-center gap-2 text-sm font-mono font-medium text-[#163A70] dark:text-[#7AA7F5] hover:underline truncate"
                >
                  <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span className="truncate">{officialEmail}</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-[#F3F1EB] dark:bg-[#1E2632] hover:bg-[#E7E3D9] dark:hover:bg-[#2A3546] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#14532D] dark:text-[#6EE7B7]" aria-hidden="true" />
                      <span>{lang === 'es' ? 'Copiado' : 'Copied'}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{lang === 'es' ? 'Copiar' : 'Copy'}</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-[#EFECE5] dark:border-[#1E2632] text-[11px] leading-relaxed text-[#646D7A] dark:text-[#8E99A8] space-y-2">
            <p>
              A copy of the official registration and financial information may be obtained from
              the Division of Consumer Services by calling toll-free 1-800-435-7352 within the
              state or at fdacs.gov. Registration does not imply endorsement, approval, or
              recommendation by the state.
            </p>
            <p>
              {lang === 'es'
                ? 'Privacidad: los datos de contacto no se publican ni se venden; sirven solo para responder.'
                : 'Privacy: contact details are never published or sold and are used solely to reply.'}
            </p>
          </div>
        </div>

        {/* Direct Contact Form */}
        <div className="lg:col-span-7 bg-white dark:bg-[#131820] border border-[#E5E2DA] dark:border-[#232B36] rounded-xl p-6 sm:p-8">
          <h2 className="font-editorial text-2xl font-medium text-[#14181F] dark:text-[#F3F5F8]">
            {lang === 'es' ? 'Escríbenos directamente' : 'Write to us directly'}
          </h2>
          <p className="mt-1.5 text-sm text-[#4B5360] dark:text-[#A4AEBC]">
            {lang === 'es'
              ? 'Consultas institucionales, prensa, alianzas o coordinación comunitaria.'
              : 'Institutional inquiries, press, partnerships, or community coordination.'}
          </p>

          {sent ? (
            <div className="py-12 text-center max-w-md mx-auto">
              <CheckCircle2
                className="w-10 h-10 text-[#14532D] dark:text-[#6EE7B7] mx-auto mb-3 stroke-[1.6]"
                aria-hidden="true"
              />
              <h3 className="font-editorial text-2xl font-medium text-[#14181F] dark:text-[#F3F5F8]">
                {lang === 'es' ? 'Mensaje enviado' : 'Message sent'}
              </h3>
              <p className="mt-2.5 text-sm text-[#4B5360] dark:text-[#A4AEBC]">
                {lang === 'es'
                  ? `Gracias, ${name}. Responderemos a ${email} a la brevedad.`
                  : `Thank you, ${name}. We will reply to ${email} shortly.`}
              </p>
              <button
                type="button"
                onClick={() => {
                  setName('');
                  setEmail('');
                  setMessage('');
                  setConsent(false);
                  setSent(false);
                }}
                className="mt-5 px-4 py-2 text-sm font-medium text-white bg-[#163A70] dark:bg-[#4B83E8] dark:text-[#0B1018] rounded-lg cursor-pointer"
              >
                {lang === 'es' ? 'Nuevo mensaje' : 'New message'}
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-medium text-[#37404D] dark:text-[#C5CDD9] mb-1"
                  >
                    {lang === 'es' ? 'Nombre' : 'Name'}
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={lang === 'es' ? 'Tu nombre' : 'Your name'}
                    className="w-full px-3.5 py-2 text-sm bg-[#FAF9F6] dark:bg-[#0E131A] border border-[#DDD9CF] dark:border-[#26303F] rounded-lg text-[#14181F] dark:text-[#F0F2F5]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-medium text-[#37404D] dark:text-[#C5CDD9] mb-1"
                  >
                    {lang === 'es' ? 'Correo electrónico' : 'Email'}
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="nombre@correo.com"
                    className="w-full px-3.5 py-2 text-sm bg-[#FAF9F6] dark:bg-[#0E131A] border border-[#DDD9CF] dark:border-[#26303F] rounded-lg text-[#14181F] dark:text-[#F0F2F5]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-msg"
                  className="block text-xs font-medium text-[#37404D] dark:text-[#C5CDD9] mb-1"
                >
                  {lang === 'es' ? 'Mensaje' : 'Message'}
                </label>
                <textarea
                  id="contact-msg"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={lang === 'es' ? 'Escribe tu mensaje...' : 'Write your message...'}
                  className="w-full px-3.5 py-2 text-sm bg-[#FAF9F6] dark:bg-[#0E131A] border border-[#DDD9CF] dark:border-[#26303F] rounded-lg text-[#14181F] dark:text-[#F0F2F5]"
                />
              </div>

              <label className="flex items-start gap-2.5 text-xs text-[#4B5360] dark:text-[#A4AEBC] cursor-pointer">
                <input
                  type="checkbox"
                  checked={consent}
                  onChange={(e) => setConsent(e.target.checked)}
                  className="mt-0.5 w-4 h-4 rounded border-[#C9C4B8] text-[#163A70] shrink-0"
                />
                <span>
                  {lang === 'es'
                    ? 'Autorizo que el equipo del MCVM use estos datos solo para responderme. No se publican.'
                    : 'I authorize MCVM to use these details solely to respond. Never published.'}
                </span>
              </label>

              {error && (
                <p
                  role="alert"
                  className="text-xs font-medium text-[#9B1C1C] dark:text-[#FCA5A5] bg-[#FEF2F2] dark:bg-[#2A1517] border border-[#FECACA] dark:border-[#5B2126] rounded-lg px-3 py-2"
                >
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-[#163A70] hover:bg-[#102C57] dark:bg-[#4B83E8] dark:text-[#0B1018] dark:hover:bg-[#6A9BF0] rounded-lg transition-colors whitespace-nowrap cursor-pointer"
              >
                <Send className="w-4 h-4" aria-hidden="true" />
                <span>{lang === 'es' ? 'Enviar mensaje' : 'Send message'}</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
