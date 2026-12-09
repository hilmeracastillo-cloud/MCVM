import { useState } from 'react';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { ALLIES, SOCIAL_DISPATCHES, type Language } from '../data/mcvmData';

interface AlliesAndPulseSectionProps {
  lang: Language;
  onBackToMenu: () => void;
}

export function AlliesAndPulseSection({ lang, onBackToMenu }: AlliesAndPulseSectionProps) {
  const [failedLogos, setFailedLogos] = useState<Record<string, boolean>>({});

  return (
    <section
      aria-labelledby="aliados-heading"
      className="max-w-7xl mx-auto px-6 lg:px-10 py-6 lg:py-8"
    >
      {/* Compact Header */}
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
            id="aliados-heading"
            className="font-editorial text-2xl sm:text-3xl font-medium tracking-tight text-[#14181F] dark:text-[#F3F5F8]"
          >
            {lang === 'es' ? '05. Redes y Aliados' : '05. Networks & Allies'}
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-5 text-xs font-mono">
          <a
            href="https://www.instagram.com/mc.venezolanosenelmundo/"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 text-[#163A70] dark:text-[#7AA7F5] hover:underline whitespace-nowrap"
          >
            <span>Instagram · @mc.venezolanosenelmundo</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
          <a
            href="https://x.com/mcvm_oficial"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 text-[#163A70] dark:text-[#7AA7F5] hover:underline whitespace-nowrap"
          >
            <span>X · @mcvm_oficial</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Balanced Side-by-Side Single-Screen Layout */}
      <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
        {/* Left: 6 Official Allied Organizations with Official Logos */}
        <div className="lg:col-span-7">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-editorial text-xl font-medium text-[#14181F] dark:text-[#F3F5F8]">
              {lang === 'es' ? 'Organizaciones aliadas (6)' : 'Allied organizations (6)'}
            </h2>
            <span className="text-xs font-mono text-[#5A6370] dark:text-[#98A4B5]">
              {lang === 'es' ? 'Coalición cívica' : 'Civic coalition'}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {ALLIES.map((ally) => (
              <a
                key={ally.name}
                href={ally.url}
                target="_blank"
                rel="noreferrer"
                className="group bg-white dark:bg-[#131820] border border-[#E5E2DA] dark:border-[#232B36] hover:border-[#163A70] dark:hover:border-[#6EA1F5] rounded-xl p-4 flex items-center justify-between gap-3.5 transition-colors"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="w-12 h-12 rounded-lg bg-white border border-[#ECE9E2] p-1.5 flex items-center justify-center shrink-0">
                    {failedLogos[ally.name] ? (
                      <span className="font-mono text-xs font-semibold text-[#163A70]">
                        {ally.shortMark}
                      </span>
                    ) : (
                      <img
                        src={ally.logo}
                        alt={ally.name}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedLogos((prev) => ({ ...prev, [ally.name]: true }))
                        }
                        className="max-w-full max-h-full object-contain"
                      />
                    )}
                  </div>
                  <div className="min-w-0">
                    <span className="block text-sm font-semibold text-[#14181F] dark:text-[#F0F2F5] group-hover:text-[#163A70] dark:group-hover:text-[#7AA7F5] transition-colors truncate">
                      {ally.name}
                    </span>
                    <span className="block text-xs text-[#5A6370] dark:text-[#98A4B5] line-clamp-1 mt-0.5">
                      {lang === 'es' ? ally.focus : ally.focusEn}
                    </span>
                  </div>
                </div>
                <ArrowUpRight
                  className="w-4 h-4 text-[#7A828F] group-hover:text-[#163A70] dark:group-hover:text-[#7AA7F5] shrink-0"
                  aria-hidden="true"
                />
              </a>
            ))}
          </div>
        </div>

        {/* Right: Curated Official Social Dispatches */}
        <div className="lg:col-span-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-editorial text-xl font-medium text-[#14181F] dark:text-[#F3F5F8]">
              {lang === 'es' ? 'Pulso en redes oficiales' : 'Official social pulse'}
            </h2>
            <span className="text-xs font-mono text-[#5A6370] dark:text-[#98A4B5]">
              Instagram · X
            </span>
          </div>

          <div className="divide-y divide-[#E5E2DA] dark:divide-[#232B36] bg-white dark:bg-[#131820] border border-[#E5E2DA] dark:border-[#232B36] rounded-xl overflow-hidden">
            {SOCIAL_DISPATCHES.map((item) => (
              <a
                key={item.id}
                href={item.url}
                target="_blank"
                rel="noreferrer"
                className="group block p-4 hover:bg-[#FAF9F6] dark:hover:bg-[#171E29] transition-colors"
              >
                <div className="flex items-center justify-between gap-2 text-xs font-mono text-[#5A6370] dark:text-[#9AA5B4] mb-1.5">
                  <span>
                    {lang === 'es' ? item.topic : item.topicEn} · {item.network}
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                </div>
                <p className="text-sm leading-snug text-[#1E242E] dark:text-[#DCE1EA] group-hover:text-[#163A70] dark:group-hover:text-[#7AA7F5] transition-colors">
                  {lang === 'es' ? item.headline : item.headlineEn}
                </p>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
