import { useState } from 'react';
import { ArrowLeft, ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import { CHAPTERS, type Chapter, type Language } from '../data/mcvmData';

interface ChaptersAtlasProps {
  lang: Language;
  onBackToMenu: () => void;
  onSelectChapterForForm: (chapter: Chapter) => void;
}

type RegionFilter = 'all' | 'Norteamérica' | 'Sudamérica' | 'Europa';

const VENEZUELA_ORIGIN = { x: 318, y: 306 };

export function ChaptersAtlas({
  lang,
  onBackToMenu,
  onSelectChapterForForm,
}: ChaptersAtlasProps) {
  const [regionFilter, setRegionFilter] = useState<RegionFilter>('all');
  const [activeId, setActiveId] = useState<string>('usa');
  const [copiedEmail, setCopiedEmail] = useState<string | null>(null);

  const visibleChapters =
    regionFilter === 'all'
      ? CHAPTERS
      : CHAPTERS.filter((c) => c.region === regionFilter);

  const activeChapter =
    CHAPTERS.find((c) => c.id === activeId) || visibleChapters[0] || CHAPTERS[0];

  const handleRegionChange = (next: RegionFilter) => {
    setRegionFilter(next);
    const matching = next === 'all' ? CHAPTERS : CHAPTERS.filter((c) => c.region === next);
    if (matching.length > 0 && !matching.some((c) => c.id === activeId)) {
      setActiveId(matching[0].id);
    }
  };

  const handleCopyEmail = async (email: string) => {
    try {
      await navigator.clipboard.writeText(email);
    } finally {
      setCopiedEmail(email);
      window.setTimeout(() => setCopiedEmail(null), 2000);
    }
  };

  const regionTabs: { id: RegionFilter; label: string; labelEn: string }[] = [
    { id: 'all', label: 'Todos (7)', labelEn: 'All (7)' },
    { id: 'Norteamérica', label: 'Norteamérica', labelEn: 'North America' },
    { id: 'Sudamérica', label: 'Sudamérica', labelEn: 'South America' },
    { id: 'Europa', label: 'Europa', labelEn: 'Europe' },
  ];

  return (
    <section
      aria-labelledby="capitulos-heading"
      className="max-w-7xl mx-auto px-6 lg:px-10 py-6 lg:py-8"
    >
      {/* Compact Header Bar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-[#E5E2DA] dark:border-[#232B36]">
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
            id="capitulos-heading"
            className="font-editorial text-2xl sm:text-3xl font-medium tracking-tight text-[#14181F] dark:text-[#F3F5F8]"
          >
            {lang === 'es' ? '02. Capítulos en el Mundo' : '02. Global Chapters'}
          </h1>
        </div>

        <div
          role="tablist"
          aria-label={lang === 'es' ? 'Filtrar capítulos por región' : 'Filter chapters by region'}
          className="inline-flex items-center gap-1 p-1 bg-[#EFECE5] dark:bg-[#161C24] rounded-lg self-start lg:self-auto"
        >
          {regionTabs.map((tab) => {
            const active = regionFilter === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                aria-selected={active}
                onClick={() => handleRegionChange(tab.id)}
                className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-white dark:bg-[#242E3D] text-[#14181F] dark:text-white shadow-xs'
                    : 'text-[#525A66] dark:text-[#98A4B5] hover:text-[#14181F] dark:hover:text-white'
                }`}
              >
                {lang === 'es' ? tab.label : tab.labelEn}
              </button>
            );
          })}
        </div>
      </div>

      {/* Single-Viewport Side-by-Side Map & Country Selector */}
      <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Interactive SVG Atlas */}
        <div className="lg:col-span-7 bg-white dark:bg-[#131820] border border-[#E5E2DA] dark:border-[#232B36] rounded-xl p-5 flex flex-col justify-between">
          <div className="flex items-center justify-between gap-4 pb-3 border-b border-[#EFECE5] dark:border-[#1E2632]">
            <span className="text-xs font-mono text-[#5A6370] dark:text-[#9AA5B4]">
              {lang === 'es'
                ? 'Atlas de la Diáspora · Haz clic en un país'
                : 'Diaspora Atlas · Click any country'}
            </span>
            <span className="text-xs text-[#5A6370] dark:text-[#9AA5B4] tabular-nums">
              {visibleChapters.length} / 7
            </span>
          </div>

          <div className="my-2 w-full overflow-hidden">
            <svg
              viewBox="0 0 700 505"
              className="w-full max-h-[430px] h-auto select-none"
              role="img"
              aria-label={
                lang === 'es'
                  ? 'Mapa gráfico interactivo de los capítulos de MCVM en América y Europa'
                  : 'Interactive graphic map of MCVM chapters across the Americas and Europe'
              }
            >
              <g className="stroke-[#E9E6DE] dark:stroke-[#1E2632]" strokeWidth="1">
                {[100, 200, 300, 400].map((y) => (
                  <line key={`h-${y}`} x1="20" y1={y} x2="680" y2={y} strokeDasharray="3 5" />
                ))}
                {[140, 280, 420, 560].map((x) => (
                  <line key={`v-${x}`} x1={x} y1="20" x2={x} y2="495" strokeDasharray="3 5" />
                ))}
              </g>

              <path
                d="M78,92 L152,68 L234,74 L305,94 L328,128 L302,166 L284,188 L272,216 L246,222 L232,248 L216,266 L192,262 L166,238 L138,214 L106,174 L84,132 Z"
                className="fill-[#F2EFE8] dark:fill-[#1B232F] stroke-[#D7D2C7] dark:stroke-[#2D3849]"
                strokeWidth="1.25"
                strokeLinejoin="round"
              />
              <path
                d="M216,266 L242,272 L264,292 L276,304 L262,308 L236,288 L208,274 Z"
                className="fill-[#F2EFE8] dark:fill-[#1B232F] stroke-[#D7D2C7] dark:stroke-[#2D3849]"
                strokeWidth="1.25"
                strokeLinejoin="round"
              />
              <path
                d="M276,304 L318,296 L362,312 L404,344 L412,384 L384,424 L352,458 L322,492 L296,488 L288,452 L272,404 L258,360 L264,322 Z"
                className="fill-[#F2EFE8] dark:fill-[#1B232F] stroke-[#D7D2C7] dark:stroke-[#2D3849]"
                strokeWidth="1.25"
                strokeLinejoin="round"
              />
              <path
                d="M524,118 L576,96 L632,108 L652,146 L628,176 L594,186 L574,202 L538,200 L528,176 L544,158 L534,136 Z"
                className="fill-[#F2EFE8] dark:fill-[#1B232F] stroke-[#D7D2C7] dark:stroke-[#2D3849]"
                strokeWidth="1.25"
                strokeLinejoin="round"
              />

              {visibleChapters.map((chapter) => {
                const isActive = chapter.id === activeChapter.id;
                const midX = (VENEZUELA_ORIGIN.x + chapter.x) / 2;
                const lift =
                  chapter.id === 'espana' ? -85 : chapter.y < VENEZUELA_ORIGIN.y ? -32 : 24;
                const midY = (VENEZUELA_ORIGIN.y + chapter.y) / 2 + lift;
                return (
                  <path
                    key={`arc-${chapter.id}`}
                    d={`M ${VENEZUELA_ORIGIN.x} ${VENEZUELA_ORIGIN.y} Q ${midX} ${midY} ${chapter.x} ${chapter.y}`}
                    fill="none"
                    stroke={isActive ? '#163A70' : '#B8B2A6'}
                    className={
                      isActive
                        ? 'dark:stroke-[#6EA1F5] transition-all duration-200'
                        : 'dark:stroke-[#3A4658] transition-all duration-200'
                    }
                    strokeWidth={isActive ? 2.2 : 1.2}
                    strokeDasharray={isActive ? undefined : '4 4'}
                  />
                );
              })}

              <g>
                <circle
                  cx={VENEZUELA_ORIGIN.x}
                  cy={VENEZUELA_ORIGIN.y}
                  r="5.5"
                  className="fill-[#C89216] stroke-white dark:stroke-[#131820]"
                  strokeWidth="2"
                />
                <text
                  x={VENEZUELA_ORIGIN.x + 11}
                  y={VENEZUELA_ORIGIN.y + 4}
                  className="fill-[#7A5908] dark:fill-[#E6B84C] text-[10px] font-mono font-medium"
                >
                  Venezuela
                </text>
              </g>

              {CHAPTERS.map((chapter) => {
                const isVisible = visibleChapters.some((c) => c.id === chapter.id);
                const isActive = chapter.id === activeChapter.id;
                const labelOffset =
                  chapter.id === 'mexico' ||
                  chapter.id === 'peru' ||
                  chapter.id === 'chile' ||
                  chapter.id === 'colombia'
                    ? { dx: -12, dy: 4, anchor: 'end' as const }
                    : { dx: 12, dy: 4, anchor: 'start' as const };

                return (
                  <g
                    key={chapter.id}
                    role="button"
                    tabIndex={isVisible ? 0 : -1}
                    aria-label={`${lang === 'es' ? chapter.country : chapter.countryEn} — ${chapter.email}`}
                    onClick={() => isVisible && setActiveId(chapter.id)}
                    onKeyDown={(e) => {
                      if (isVisible && (e.key === 'Enter' || e.key === ' ')) {
                        e.preventDefault();
                        setActiveId(chapter.id);
                      }
                    }}
                    className={
                      isVisible ? 'cursor-pointer focus:outline-none' : 'opacity-25 pointer-events-none'
                    }
                  >
                    {isActive && (
                      <circle
                        cx={chapter.x}
                        cy={chapter.y}
                        r="15"
                        className="fill-[#163A70]/14 dark:fill-[#6EA1F5]/20"
                      />
                    )}
                    <circle
                      cx={chapter.x}
                      cy={chapter.y}
                      r={isActive ? 7.5 : 5.5}
                      className={
                        isActive
                          ? 'fill-[#163A70] dark:fill-[#6EA1F5] stroke-white dark:stroke-[#131820]'
                          : 'fill-white dark:fill-[#131820] stroke-[#163A70] dark:stroke-[#7FA8EC]'
                      }
                      strokeWidth="2.2"
                    />
                    <text
                      x={chapter.x + labelOffset.dx}
                      y={chapter.y + labelOffset.dy}
                      textAnchor={labelOffset.anchor}
                      className={`text-[11px] font-sans ${
                        isActive
                          ? 'fill-[#14181F] dark:fill-white font-semibold'
                          : 'fill-[#4B5360] dark:fill-[#9BA6B5] font-medium'
                      }`}
                    >
                      {lang === 'es' ? chapter.country : chapter.countryEn}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
        </div>

        {/* Right: Quick Country Buttons + Active Detail */}
        <div className="lg:col-span-5 flex flex-col justify-between gap-5">
          {/* Interactive Country Selector Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-2 gap-2.5">
            {visibleChapters.map((chapter) => {
              const selected = chapter.id === activeChapter.id;
              return (
                <button
                  key={chapter.id}
                  type="button"
                  onClick={() => setActiveId(chapter.id)}
                  className={`px-4 py-3 rounded-lg border text-left transition-colors cursor-pointer ${
                    selected
                      ? 'bg-[#163A70] dark:bg-[#4B83E8] border-[#163A70] dark:border-[#4B83E8] text-white dark:text-[#0B1018]'
                      : 'bg-white dark:bg-[#131820] border-[#E5E2DA] dark:border-[#232B36] text-[#14181F] dark:text-[#E5E9F0] hover:border-[#163A70] dark:hover:border-[#6EA1F5]'
                  }`}
                >
                  <span className="block text-sm font-semibold truncate">
                    {lang === 'es' ? chapter.country : chapter.countryEn}
                  </span>
                  <span
                    className={`block text-xs truncate mt-0.5 ${
                      selected
                        ? 'text-white/80 dark:text-[#0B1018]/80'
                        : 'text-[#5A6370] dark:text-[#98A4B5]'
                    }`}
                  >
                    {chapter.hubCity.split('·')[0].trim()}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active Chapter Detail Card */}
          <div className="bg-white dark:bg-[#131820] border border-[#E5E2DA] dark:border-[#232B36] rounded-xl p-6 flex-1 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-3 text-xs font-mono text-[#5A6370] dark:text-[#9AA5B4] mb-2">
                <span>{lang === 'es' ? activeChapter.region : activeChapter.regionEn}</span>
                <span>{activeChapter.hubCity}</span>
              </div>
              <h2 className="font-editorial text-2xl font-medium text-[#14181F] dark:text-[#F3F5F8]">
                {lang === 'es'
                  ? `Capítulo ${activeChapter.country}`
                  : `${activeChapter.countryEn} Chapter`}
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#4B5360] dark:text-[#A4AEBC]">
                {lang === 'es' ? activeChapter.focus : activeChapter.focusEn}
              </p>
            </div>

            <div className="mt-5 pt-4 border-t border-[#EFECE5] dark:border-[#1E2632] space-y-4">
              <div className="flex items-center justify-between gap-2">
                <a
                  href={`mailto:${activeChapter.email}`}
                  className="inline-flex items-center gap-2 text-sm font-mono font-medium text-[#163A70] dark:text-[#7AA7F5] hover:underline truncate"
                >
                  <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span className="truncate">{activeChapter.email}</span>
                </a>
                <button
                  type="button"
                  onClick={() => handleCopyEmail(activeChapter.email)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-[#F3F1EB] dark:bg-[#1E2632] hover:bg-[#E7E3D9] dark:hover:bg-[#2A3546] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {copiedEmail === activeChapter.email ? (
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

              <button
                type="button"
                onClick={() => onSelectChapterForForm(activeChapter)}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium text-white bg-[#163A70] hover:bg-[#102C57] dark:bg-[#4B83E8] dark:text-[#0B1018] dark:hover:bg-[#6A9BF0] rounded-lg transition-colors whitespace-nowrap cursor-pointer"
              >
                <span>{lang === 'es' ? 'Unirme a este capítulo' : 'Join this chapter'}</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
