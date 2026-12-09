import { useState } from 'react';
import { ArrowLeft, ChevronRight } from 'lucide-react';
import { LEADERSHIP, PILLARS, type Language } from '../data/mcvmData';

interface MovementSectionProps {
  lang: Language;
  onBackToMenu: () => void;
}

type MovementTab = 'identidad' | 'ejes' | 'directiva';
type BoardFilter = 'ejecutivo' | 'directiva' | 'all';

export function MovementSection({ lang, onBackToMenu }: MovementSectionProps) {
  const [activeTab, setActiveTab] = useState<MovementTab>('identidad');
  const [activePillarIndex, setActivePillarIndex] = useState(0);
  const [boardFilter, setBoardFilter] = useState<BoardFilter>('ejecutivo');
  const [failedPhotos, setFailedPhotos] = useState<Record<string, boolean>>({});

  const activePillar = PILLARS[activePillarIndex];
  const filteredLeadership =
    boardFilter === 'all'
      ? LEADERSHIP
      : LEADERSHIP.filter((m) => m.group === boardFilter);

  const mainTabs: { id: MovementTab; es: string; en: string }[] = [
    { id: 'identidad', es: 'Identidad y Misión', en: 'Identity & Mission' },
    { id: 'ejes', es: '4 Ejes de Acción', en: '4 Civic Pillars' },
    { id: 'directiva', es: 'Junta Directiva (16)', en: 'Board (16)' },
  ];

  const boardTabs: { id: BoardFilter; es: string; en: string }[] = [
    { id: 'ejecutivo', es: 'Comité Ejecutivo (5)', en: 'Executive (5)' },
    { id: 'directiva', es: 'Directiva (11)', en: 'Board (11)' },
    { id: 'all', es: 'Todos (16)', en: 'All (16)' },
  ];

  return (
    <section
      aria-labelledby="movimiento-heading"
      className="max-w-7xl mx-auto px-6 lg:px-10 py-6 lg:py-8"
    >
      {/* Compact View Bar: Back to Menu + Title + Sub-View Tabs */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-[#E5E2DA] dark:border-[#232B36]">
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
            id="movimiento-heading"
            className="font-editorial text-2xl sm:text-3xl font-medium tracking-tight text-[#14181F] dark:text-[#F3F5F8]"
          >
            {lang === 'es' ? '01. El Movimiento' : '01. The Movement'}
          </h1>
        </div>

        <div
          role="tablist"
          aria-label={lang === 'es' ? 'Secciones de El Movimiento' : 'Movement subsections'}
          className="inline-flex items-center gap-1 p-1 bg-[#EFECE5] dark:bg-[#161C24] rounded-lg self-start lg:self-auto"
        >
          {mainTabs.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(tab.id)}
                className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-white dark:bg-[#242E3D] text-[#14181F] dark:text-white shadow-xs'
                    : 'text-[#525A66] dark:text-[#98A4B5] hover:text-[#14181F] dark:hover:text-white'
                }`}
              >
                {lang === 'es' ? tab.es : tab.en}
              </button>
            );
          })}
        </div>
      </div>

      {/* Tab 1: Identidad y Misión */}
      {activeTab === 'identidad' && (
        <div className="mt-7 grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch">
          <div className="lg:col-span-5 bg-white dark:bg-[#131820] border border-[#E5E2DA] dark:border-[#232B36] rounded-xl overflow-hidden flex flex-col justify-between">
            <div className="aspect-[16/9] overflow-hidden bg-[#161D27]">
              <img
                src="/src/assets/mcvm/slides/banner01.jpg"
                alt={
                  lang === 'es'
                    ? 'Bandera venezolana sostenida por ciudadanos'
                    : 'Venezuelan flag raised by citizens'
                }
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-6">
              <p className="font-editorial text-xl font-medium text-[#14181F] dark:text-[#F3F5F8] text-balance">
                {lang === 'es'
                  ? 'Ciudadanía activa que no termina en la frontera'
                  : 'Active citizenship that does not end at the border'}
              </p>
              <p className="mt-3 text-sm text-[#4B5360] dark:text-[#A4AEBC] leading-relaxed">
                {lang === 'es'
                  ? 'Movimiento Ciudadano Venezolanos en el Mundo, Inc. (MCVM) es una corporación sin fines de lucro constituida bajo las leyes del Estado de Florida, con sede en Miami-Dade.'
                  : 'Movimiento Ciudadano Venezolanos en el Mundo, Inc. (MCVM) is a nonprofit corporation organized under the laws of the State of Florida, headquartered in Miami-Dade.'}
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="sm:col-span-2 bg-white dark:bg-[#131820] border border-[#E5E2DA] dark:border-[#232B36] rounded-xl p-6 sm:p-7 flex flex-col justify-center">
              <span className="text-xs font-mono text-[#163A70] dark:text-[#7AA7F5]">
                {lang === 'es' ? 'Misión' : 'Mission'}
              </span>
              <p className="mt-2.5 font-editorial text-2xl sm:text-[26px] leading-snug text-[#14181F] dark:text-[#F3F5F8] text-balance">
                {lang === 'es'
                  ? 'Contribuir a que la voz de los venezolanos en el mundo cuente.'
                  : 'Ensure that the voice of Venezuelans across the world truly counts.'}
              </p>
            </div>

            <div className="bg-white dark:bg-[#131820] border border-[#E5E2DA] dark:border-[#232B36] rounded-xl p-6">
              <span className="text-xs font-mono text-[#5A6370] dark:text-[#9AA5B4]">
                {lang === 'es' ? 'Visión' : 'Vision'}
              </span>
              <p className="mt-2.5 font-editorial text-lg leading-relaxed text-[#14181F] dark:text-[#F3F5F8]">
                {lang === 'es'
                  ? 'Un venezolano consciente de que su ciudadanía no termina en la frontera y dispuesto a ejercerla.'
                  : 'Every Venezuelan aware that citizenship does not end at the border—and ready to exercise it.'}
              </p>
            </div>

            <div className="bg-white dark:bg-[#131820] border border-[#E5E2DA] dark:border-[#232B36] rounded-xl p-6">
              <span className="text-xs font-mono text-[#5A6370] dark:text-[#9AA5B4]">
                {lang === 'es' ? 'Propósito' : 'Purpose'}
              </span>
              <p className="mt-2.5 font-editorial text-lg leading-relaxed text-[#14181F] dark:text-[#F3F5F8]">
                {lang === 'es'
                  ? 'Crear condiciones para que cada ciudadano ejerza sus derechos y reconozca su capacidad de impulsar cambios.'
                  : 'Create the conditions for every citizen to exercise their rights and recognize their capacity to drive change.'}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: 4 Ejes de Acción */}
      {activeTab === 'ejes' && (
        <div className="mt-7 grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch">
          <div className="lg:col-span-6 divide-y divide-[#E5E2DA] dark:divide-[#232B36] border-y border-[#E5E2DA] dark:border-[#232B36]">
            {PILLARS.map((pillar, idx) => {
              const isSelected = idx === activePillarIndex;
              return (
                <button
                  key={pillar.number}
                  type="button"
                  onClick={() => setActivePillarIndex(idx)}
                  className={`w-full py-4.5 px-4 text-left flex items-center justify-between gap-4 transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-white dark:bg-[#131820] text-[#14181F] dark:text-white'
                      : 'hover:bg-white/60 dark:hover:bg-[#131820]/60 text-[#4B5360] dark:text-[#9CA7B6]'
                  }`}
                >
                  <div className="flex items-baseline gap-4 min-w-0">
                    <span
                      className={`font-mono text-xs tabular-nums shrink-0 ${
                        isSelected
                          ? 'text-[#163A70] dark:text-[#7AA7F5] font-semibold'
                          : 'text-[#7A828F] dark:text-[#6C7787]'
                      }`}
                    >
                      {pillar.number}.
                    </span>
                    <div className="min-w-0">
                      <span className="block font-editorial text-lg font-medium text-[#14181F] dark:text-[#F0F2F5]">
                        {lang === 'es' ? pillar.title : pillar.titleEn}
                      </span>
                      <span className="block mt-0.5 text-sm text-[#5A6370] dark:text-[#98A4B5] line-clamp-1">
                        {lang === 'es' ? pillar.summary : pillar.summaryEn}
                      </span>
                    </div>
                  </div>
                  <ChevronRight
                    className={`w-4 h-4 shrink-0 ${
                      isSelected
                        ? 'text-[#163A70] dark:text-[#7AA7F5]'
                        : 'text-[#8B93A0] dark:text-[#5B6575]'
                    }`}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-6 bg-white dark:bg-[#131820] border border-[#E5E2DA] dark:border-[#232B36] rounded-xl p-7 flex flex-col justify-between">
            <div>
              <div className="grid grid-cols-4 gap-2 mb-7" aria-hidden="true">
                {PILLARS.map((p, idx) => (
                  <div
                    key={p.number}
                    className={`h-1 rounded-full transition-colors ${
                      idx === activePillarIndex
                        ? 'bg-[#163A70] dark:bg-[#6EA1F5]'
                        : 'bg-[#E9E6DE] dark:bg-[#222B37]'
                    }`}
                  />
                ))}
              </div>
              <span className="text-xs font-mono text-[#163A70] dark:text-[#7AA7F5]">
                {lang === 'es'
                  ? `Eje ${activePillar.number} de 04`
                  : `Pillar ${activePillar.number} of 04`}
              </span>
              <h2 className="mt-2 font-editorial text-2xl sm:text-3xl font-medium text-[#14181F] dark:text-[#F3F5F8]">
                {lang === 'es' ? activePillar.title : activePillar.titleEn}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#37404D] dark:text-[#C5CDD9]">
                {lang === 'es' ? activePillar.detail : activePillar.detailEn}
              </p>
            </div>
            <div className="mt-7 pt-4 border-t border-[#EFECE5] dark:border-[#1E2632]">
              <span className="text-xs font-mono text-[#5A6370] dark:text-[#9AA5B4]">
                {lang === 'es' ? activePillar.scope : activePillar.scopeEn}
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Tab 3: Junta Directiva with Official Portraits */}
      {activeTab === 'directiva' && (
        <div className="mt-6">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
            <p className="text-sm text-[#4B5360] dark:text-[#A4AEBC]">
              {lang === 'es'
                ? 'Integrantes del Comité Ejecutivo y la Junta Directiva de MCVM.'
                : 'Members of the MCVM Executive Committee and Board of Directors.'}
            </p>
            <div
              role="tablist"
              aria-label={lang === 'es' ? 'Filtrar directiva' : 'Filter board'}
              className="inline-flex items-center gap-1 p-1 bg-[#EFECE5] dark:bg-[#161C24] rounded-lg"
            >
              {boardTabs.map((tab) => {
                const active = boardFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    role="tab"
                    aria-selected={active}
                    onClick={() => setBoardFilter(tab.id)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-white dark:bg-[#242E3D] text-[#14181F] dark:text-white shadow-xs'
                        : 'text-[#525A66] dark:text-[#98A4B5] hover:text-[#14181F] dark:hover:text-white'
                    }`}
                  >
                    {lang === 'es' ? tab.es : tab.en}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {filteredLeadership.map((member) => (
              <div
                key={member.name}
                className="bg-white dark:bg-[#131820] border border-[#E5E2DA] dark:border-[#232B36] rounded-xl p-4 flex items-center gap-3.5"
              >
                {failedPhotos[member.name] ? (
                  <div
                    aria-hidden="true"
                    className="w-12 h-12 rounded-lg bg-[#F2EFE8] dark:bg-[#1B2330] text-[#163A70] dark:text-[#7AA7F5] font-editorial font-semibold text-sm flex items-center justify-center shrink-0"
                  >
                    {member.initials}
                  </div>
                ) : (
                  <img
                    src={member.photo}
                    alt={member.name}
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setFailedPhotos((prev) => ({ ...prev, [member.name]: true }))
                    }
                    className="w-12 h-12 rounded-lg object-cover object-top bg-[#EFECE5] dark:bg-[#1B2330] shrink-0"
                  />
                )}
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-[#14181F] dark:text-[#F0F2F5] truncate">
                    {member.name}
                  </p>
                  <p className="text-xs text-[#5A6370] dark:text-[#9AA5B4] mt-0.5">
                    {lang === 'es' ? member.role : member.roleEn}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
