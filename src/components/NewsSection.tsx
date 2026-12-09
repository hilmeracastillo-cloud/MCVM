import { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, Search, X } from 'lucide-react';
import { ARTICLES, type Article, type ArticleCategory, type Language } from '../data/mcvmData';
import { EditorialImage } from './EditorialImage';

interface NewsSectionProps {
  lang: Language;
  onBackToMenu: () => void;
  onOpenArticle: (article: Article) => void;
}

type CategoryFilter = 'all' | ArticleCategory;

export function NewsSection({ lang, onBackToMenu, onOpenArticle }: NewsSectionProps) {
  const [category, setCategory] = useState<CategoryFilter>('all');
  const [query, setQuery] = useState('');

  const filteredArticles = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ARTICLES.filter((a) => {
      const catMatch = category === 'all' || a.category === category;
      if (!catMatch) return false;
      if (!q) return true;
      const haystack =
        `${a.title} ${a.titleEn} ${a.excerpt} ${a.excerptEn} ${a.location} ${a.author || ''}`.toLowerCase();
      return haystack.includes(q);
    });
  }, [category, query]);

  const filterOptions: { id: CategoryFilter; es: string; en: string }[] = [
    { id: 'all', es: 'Todas', en: 'All' },
    { id: 'Portada', es: 'Portada', en: 'Cover' },
    { id: 'Comunicados', es: 'Comunicados', en: 'Statements' },
    { id: 'Opinión', es: 'Opinión', en: 'Opinion' },
  ];

  return (
    <section
      aria-labelledby="noticias-heading"
      className="max-w-7xl mx-auto px-6 lg:px-10 py-6 lg:py-8"
    >
      {/* Compact Header Bar + Filters */}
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
            id="noticias-heading"
            className="font-editorial text-2xl sm:text-3xl font-medium tracking-tight text-[#14181F] dark:text-[#F3F5F8]"
          >
            {lang === 'es' ? '03. Noticias y Comunicados' : '03. News & Statements'}
          </h1>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <div
            role="tablist"
            aria-label={lang === 'es' ? 'Filtrar publicaciones' : 'Filter publications'}
            className="inline-flex items-center gap-1 p-1 bg-[#EFECE5] dark:bg-[#161C24] rounded-lg"
          >
            {filterOptions.map((opt) => {
              const active = category === opt.id;
              return (
                <button
                  key={opt.id}
                  role="tab"
                  aria-selected={active}
                  onClick={() => setCategory(opt.id)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-white dark:bg-[#242E3D] text-[#14181F] dark:text-white shadow-xs'
                      : 'text-[#525A66] dark:text-[#98A4B5] hover:text-[#14181F] dark:hover:text-white'
                  }`}
                >
                  {lang === 'es' ? opt.es : opt.en}
                </button>
              );
            })}
          </div>

          <div className="relative">
            <Search
              className="w-4 h-4 text-[#6B7482] dark:text-[#8E99A8] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={lang === 'es' ? 'Buscar archivo...' : 'Search archive...'}
              aria-label={lang === 'es' ? 'Buscar publicaciones' : 'Search publications'}
              className="w-full sm:w-48 pl-9 pr-8 py-1.5 text-sm bg-white dark:bg-[#131820] border border-[#DDD9CF] dark:border-[#26303F] rounded-lg text-[#14181F] dark:text-[#F0F2F5] placeholder:text-[#7A828F]"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label={lang === 'es' ? 'Limpiar búsqueda' : 'Clear search'}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#6B7482] hover:text-[#14181F] dark:hover:text-white cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      </div>

      {filteredArticles.length === 0 ? (
        <div className="mt-8 bg-white dark:bg-[#131820] border border-[#E5E2DA] dark:border-[#232B36] rounded-xl p-10 text-center">
          <p className="font-editorial text-xl text-[#14181F] dark:text-[#F3F5F8]">
            {lang === 'es'
              ? 'No se encontraron publicaciones para ese criterio.'
              : 'No publications matched your filter.'}
          </p>
          <button
            type="button"
            onClick={() => {
              setCategory('all');
              setQuery('');
            }}
            className="mt-3 text-sm font-medium text-[#163A70] dark:text-[#7AA7F5] hover:underline cursor-pointer"
          >
            {lang === 'es' ? 'Mostrar todas las publicaciones' : 'Show all publications'}
          </button>
        </div>
      ) : (
        /* Compact 3-column photo-card grid fitting cleanly without deep scrolling */
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredArticles.map((article) => (
            <button
              key={article.id}
              type="button"
              onClick={() => onOpenArticle(article)}
              className="group text-left bg-white dark:bg-[#131820] border border-[#E5E2DA] dark:border-[#232B36] hover:border-[#163A70] dark:hover:border-[#6EA1F5] rounded-xl overflow-hidden flex flex-col justify-between transition-colors cursor-pointer"
            >
              <div>
                <div
                  className={`aspect-[16/9] overflow-hidden ${
                    article.imageFit === 'contain'
                      ? 'bg-white p-3'
                      : 'bg-[#EFECE5] dark:bg-[#1B232F]'
                  }`}
                >
                  <EditorialImage
                    src={article.image}
                    alt={lang === 'es' ? article.title : article.titleEn}
                    fallbackTitle={lang === 'es' ? article.title : article.titleEn}
                    className={`w-full h-full ${
                      article.imageFit === 'contain'
                        ? 'object-contain'
                        : 'object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]'
                    }`}
                  />
                </div>
                <div className="p-5">
                  <div className="flex flex-wrap items-center gap-1.5 text-xs font-mono text-[#5A6370] dark:text-[#9AA5B4] mb-2">
                    <span className="font-semibold text-[#163A70] dark:text-[#7AA7F5]">
                      {lang === 'es' ? article.category : article.categoryEn}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{lang === 'es' ? article.date : article.dateEn}</span>
                  </div>
                  <h2 className="font-editorial text-lg font-medium leading-snug text-[#14181F] dark:text-[#F3F5F8] group-hover:text-[#163A70] dark:group-hover:text-[#7AA7F5] transition-colors line-clamp-2">
                    {lang === 'es' ? article.title : article.titleEn}
                  </h2>
                  <p className="mt-2 text-xs leading-relaxed text-[#4B5360] dark:text-[#A4AEBC] line-clamp-2">
                    {lang === 'es' ? article.excerpt : article.excerptEn}
                  </p>
                </div>
              </div>

              <div className="px-5 py-3 border-t border-[#EFECE5] dark:border-[#1E2632] flex items-center justify-between text-xs text-[#646D7A] dark:text-[#8E99A8]">
                <span className="truncate">{article.author || article.location}</span>
                <span className="inline-flex items-center gap-1 font-medium text-[#163A70] dark:text-[#7AA7F5] whitespace-nowrap shrink-0">
                  <span>{lang === 'es' ? 'Leer' : 'Read'}</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
              </div>
            </button>
          ))}
        </div>
      )}
    </section>
  );
}
