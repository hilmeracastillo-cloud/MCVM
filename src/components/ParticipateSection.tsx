import { type FormEvent, useEffect, useState } from 'react';
import { ArrowLeft, ArrowUpRight, CheckCircle2, Send } from 'lucide-react';
import {
  CHAPTERS,
  PARTICIPATION_PATHS,
  type Language,
  type ParticipationPath,
} from '../data/mcvmData';

interface ParticipateSectionProps {
  lang: Language;
  onBackToMenu: () => void;
  preselectedCountry?: string;
  preselectedPath?: ParticipationPath['id'];
}

export function ParticipateSection({
  lang,
  onBackToMenu,
  preselectedCountry,
  preselectedPath,
}: ParticipateSectionProps) {
  const [selectedPathId, setSelectedPathId] = useState<ParticipationPath['id']>(
    preselectedPath || 'voluntariado'
  );
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [country, setCountry] = useState(preselectedCountry || 'Estados Unidos');
  const [organization, setOrganization] = useState('');
  const [message, setMessage] = useState('');
  const [consent, setConsent] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (preselectedCountry) {
      setCountry(preselectedCountry);
      setSubmitted(false);
    }
  }, [preselectedCountry]);

  useEffect(() => {
    if (preselectedPath) {
      setSelectedPathId(preselectedPath);
      setSubmitted(false);
    }
  }, [preselectedPath]);

  const activePath =
    PARTICIPATION_PATHS.find((p) => p.id === selectedPathId) || PARTICIPATION_PATHS[0];

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    if (name.trim().length < 2) {
      setError(
        lang === 'es'
          ? 'Por favor ingresa tu nombre completo.'
          : 'Please enter your full name.'
      );
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      setError(
        lang === 'es'
          ? 'Por favor ingresa un correo electrónico válido.'
          : 'Please enter a valid email address.'
      );
      return;
    }

    if (message.trim().length < 10) {
      setError(
        lang === 'es'
          ? 'Cuéntanos brevemente cómo deseas participar (mínimo 10 caracteres).'
          : 'Please share a brief note on how you would like to participate (at least 10 characters).'
      );
      return;
    }

    if (!consent) {
      setError(
        lang === 'es'
          ? 'Debes autorizar el uso privado de tus datos para recibir respuesta.'
          : 'Please confirm data privacy authorization so our team can respond.'
      );
      return;
    }

    setSubmitted(true);
  };

  const resetForm = () => {
    setName('');
    setEmail('');
    setOrganization('');
    setMessage('');
    setConsent(false);
    setError(null);
    setSubmitted(false);
  };

  return (
    <section
      aria-labelledby="participa-heading"
      className="max-w-7xl mx-auto px-6 lg:px-10 py-6 lg:py-8"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[#E5E2DA] dark:border-[#232B36]">
        <div>
          <button
            type="button"
            onClick={onBackToMenu}
            className="inline-flex items-center gap-1.5 text-xs font-mono text-[#163A70] dark:text-[#7AA7F5] hover:underline mb-2 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{lang === 'es' ? 'Menú principal' : 'Main menu'}</span>
          </button>
          <h1
            id="participa-heading"
            className="font-editorial text-2xl sm:text-3xl font-medium tracking-tight text-[#14181F] dark:text-[#F3F5F8]"
          >
            {lang === 'es' ? '04. Cómo Participar' : '04. Get Involved'}
          </h1>
        </div>
        <p className="text-sm text-[#4B5360] dark:text-[#A4AEBC] max-w-md">
          {lang === 'es'
            ? 'Elige una de las cuatro vías de participación para dirigir tu mensaje al equipo correspondiente.'
            : 'Choose one of the four participation pathways to route your message to the right team.'}
        </p>
      </div>

      <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: 4 Compact Pathway Selector Buttons */}
        <div className="lg:col-span-5 space-y-2.5">
          {PARTICIPATION_PATHS.map((path) => {
            const active = path.id === selectedPathId;
            return (
              <button
                key={path.id}
                type="button"
                onClick={() => {
                  setSelectedPathId(path.id);
                  setSubmitted(false);
                }}
                className={`w-full text-left p-4 rounded-xl border transition-colors cursor-pointer ${
                  active
                    ? 'bg-white dark:bg-[#131820] border-[#163A70] dark:border-[#6EA1F5]'
                    : 'bg-white/60 dark:bg-[#131820]/50 border-[#E5E2DA] dark:border-[#232B36] hover:bg-white dark:hover:bg-[#131820]'
                }`}
              >
                <div className="flex items-baseline justify-between gap-2">
                  <span
                    className={`font-mono text-xs tabular-nums ${
                      active
                        ? 'text-[#163A70] dark:text-[#7AA7F5] font-semibold'
                        : 'text-[#646D7A] dark:text-[#8E99A8]'
                    }`}
                  >
                    {path.number}. {lang === 'es' ? path.title : path.titleEn}
                  </span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-[#4B5360] dark:text-[#A4AEBC]">
                  {lang === 'es' ? path.description : path.descriptionEn}
                </p>
              </button>
            );
          })}
        </div>

        {/* Right: Streamlined Validated Form */}
        <div className="lg:col-span-7 bg-white dark:bg-[#131820] border border-[#E5E2DA] dark:border-[#232B36] rounded-xl p-6 sm:p-7">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#EFECE5] dark:border-[#1E2632]">
            <div>
              <span className="text-xs font-mono text-[#163A70] dark:text-[#7AA7F5]">
                {lang === 'es'
                  ? `Vía seleccionada · ${activePath.number}`
                  : `Selected pathway · ${activePath.number}`}
              </span>
              <h2 className="mt-0.5 font-editorial text-xl sm:text-2xl font-medium text-[#14181F] dark:text-[#F3F5F8]">
                {lang === 'es' ? activePath.title : activePath.titleEn}
              </h2>
            </div>

            {activePath.id === 'inspira' && (
              <a
                href={activePath.directContact}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-xs font-medium text-[#163A70] dark:text-[#7AA7F5] hover:underline whitespace-nowrap"
              >
                <span>{activePath.contactLabel}</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            )}
          </div>

          {submitted ? (
            <div className="py-10 text-center max-w-md mx-auto">
              <CheckCircle2
                className="w-10 h-10 text-[#14532D] dark:text-[#6EE7B7] mx-auto mb-3 stroke-[1.6]"
                aria-hidden="true"
              />
              <h3 className="font-editorial text-2xl font-medium text-[#14181F] dark:text-[#F3F5F8]">
                {lang === 'es' ? 'Solicitud recibida' : 'Submission received'}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#4B5360] dark:text-[#A4AEBC]">
                {lang === 'es'
                  ? `Gracias, ${name}. Registramos tu interés en “${activePath.title}” desde ${country}. El equipo del MCVM responderá a ${email}.`
                  : `Thank you, ${name}. We recorded your inquiry for “${activePath.titleEn}” from ${country}. Our team will follow up at ${email}.`}
              </p>
              <button
                type="button"
                onClick={resetForm}
                className="mt-5 px-4 py-2 text-sm font-medium text-white bg-[#163A70] hover:bg-[#102C57] dark:bg-[#4B83E8] dark:text-[#0B1018] rounded-lg transition-colors cursor-pointer"
              >
                {lang === 'es' ? 'Enviar otro mensaje' : 'Send another message'}
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="mcvm-name"
                    className="block text-xs font-medium text-[#37404D] dark:text-[#C5CDD9] mb-1"
                  >
                    {lang === 'es' ? 'Nombre completo' : 'Full name'}
                  </label>
                  <input
                    id="mcvm-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={lang === 'es' ? 'Ej. Gabriela Mendoza' : 'e.g. Gabriela Mendoza'}
                    className="w-full px-3.5 py-2 text-sm bg-[#FAF9F6] dark:bg-[#0E131A] border border-[#DDD9CF] dark:border-[#26303F] rounded-lg text-[#14181F] dark:text-[#F0F2F5]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="mcvm-email"
                    className="block text-xs font-medium text-[#37404D] dark:text-[#C5CDD9] mb-1"
                  >
                    {lang === 'es' ? 'Correo electrónico' : 'Email address'}
                  </label>
                  <input
                    id="mcvm-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="nombre@correo.com"
                    className="w-full px-3.5 py-2 text-sm bg-[#FAF9F6] dark:bg-[#0E131A] border border-[#DDD9CF] dark:border-[#26303F] rounded-lg text-[#14181F] dark:text-[#F0F2F5]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="mcvm-country"
                    className="block text-xs font-medium text-[#37404D] dark:text-[#C5CDD9] mb-1"
                  >
                    {lang === 'es' ? 'País / Capítulo' : 'Country / Chapter'}
                  </label>
                  <select
                    id="mcvm-country"
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    className="w-full px-3.5 py-2 text-sm bg-[#FAF9F6] dark:bg-[#0E131A] border border-[#DDD9CF] dark:border-[#26303F] rounded-lg text-[#14181F] dark:text-[#F0F2F5]"
                  >
                    {CHAPTERS.map((c) => (
                      <option key={c.id} value={c.country}>
                        {lang === 'es' ? c.country : c.countryEn}
                      </option>
                    ))}
                    <option value="Otro país">
                      {lang === 'es'
                        ? 'Otro país (proponer capítulo)'
                        : 'Other country (propose chapter)'}
                    </option>
                  </select>
                </div>
                <div>
                  <label
                    htmlFor="mcvm-org"
                    className="block text-xs font-medium text-[#37404D] dark:text-[#C5CDD9] mb-1"
                  >
                    {lang === 'es' ? 'Organización (opcional)' : 'Organization (optional)'}
                  </label>
                  <input
                    id="mcvm-org"
                    type="text"
                    value={organization}
                    onChange={(e) => setOrganization(e.target.value)}
                    placeholder={lang === 'es' ? 'Red, asociación u ONG' : 'Network or NGO'}
                    className="w-full px-3.5 py-2 text-sm bg-[#FAF9F6] dark:bg-[#0E131A] border border-[#DDD9CF] dark:border-[#26303F] rounded-lg text-[#14181F] dark:text-[#F0F2F5]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="mcvm-message"
                  className="block text-xs font-medium text-[#37404D] dark:text-[#C5CDD9] mb-1"
                >
                  {lang === 'es' ? '¿Cómo quieres participar?' : 'How would you like to participate?'}
                </label>
                <textarea
                  id="mcvm-message"
                  rows={3}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={lang === 'es' ? activePath.actionHint : activePath.actionHintEn}
                  className="w-full px-3.5 py-2 text-sm bg-[#FAF9F6] dark:bg-[#0E131A] border border-[#DDD9CF] dark:border-[#26303F] rounded-lg text-[#14181F] dark:text-[#F0F2F5]"
                />
              </div>

              <label className="flex items-start gap-2.5 text-xs leading-relaxed text-[#4B5360] dark:text-[#A4AEBC] cursor-pointer">
                <input
                  type="checkbox"
                  checked={consent}
                  onChange={(e) => setConsent(e.target.checked)}
                  className="mt-0.5 w-4 h-4 rounded border-[#C9C4B8] text-[#163A70] shrink-0"
                />
                <span>
                  {lang === 'es'
                    ? 'Autorizo que el equipo del MCVM use estos datos solo para responderme. No se publican ni se venden.'
                    : 'I authorize MCVM to use these details solely to respond to me. Never published or sold.'}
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
                <span>{lang === 'es' ? 'Enviar participación' : 'Submit inquiry'}</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
