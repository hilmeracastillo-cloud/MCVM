import { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Search, X } from 'lucide-react';
import {
  ARTICLES,
  X_OFFICIAL_POSTS,
  type Article,
  type ArticleCategory,
  type Language,
} from '../data/mcvmData';
import { EditorialImage } from './EditorialImage';

interface NewsSectionProps {
  lang: Language;
  onBackToMenu: () => void;
  onOpenArticle: (article: Article) => void;
}

type CategoryFilter = 'all' | ArticleCategory | 'Medios sociales';

function XMarkIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

export function NewsSection({ lang, onBackToMenu, onOpenArticle }: NewsSectionProps) {
  const [category, setCategory] = useState<CategoryFilter>('all');
  const [query, setQuery] = useState('');

  const isSocialMedia = category === 'Medios sociales';

  const filteredArticles = useMemo(() => {
    if (isSocialMedia) return [];
    const q = query.trim().toLowerCase();
    return ARTICLES.filter((a) => {
      const catMatch = category === 'all' || a.category === category;
      if (!catMatch) return false;
      if (!q) return true;
      const haystack =
        `${a.title} ${a.titleEn} ${a.excerpt} ${a.excerptEn} ${a.location} ${a.author || ''}`.toLowerCase();
      return haystack.includes(q);
    });
  }, [category, query, isSocialMedia]);

  const filteredXPosts = useMemo(() => {
    if (category !== 'all' && !isSocialMedia) return [];
    const q = query.trim().toLowerCase();
    return X_OFFICIAL_POSTS.filter((post) => {
      if (!q) return true;
      const haystack = `${post.text} ${post.textEn} ${post.topic} ${post.topicEn} ${post.handle} ${post.authorName}`.toLowerCase();
      return haystack.includes(q);
    });
  }, [category, query, isSocialMedia]);

  const filterOptions: { id: CategoryFilter; es: string; en: string }[] = [
    { id: 'all', es: 'Todas', en: 'All' },
    { id: 'Portada', es: 'Portada', en: 'Cover' },
    { id: 'Comunicados', es: 'Comunicados', en: 'Statements' },
    { id: 'Opinión', es: 'Opinión', en: 'Opinion' },
    { id: 'Medios sociales', es: 'Medios sociales', en: 'Social media' },
  ];

  const renderXPostCard = (post: (typeof X_OFFICIAL_POSTS)[number], index: number, unifiedGrid: boolean) => (
    <a
      key={post.id}
      href={post.url}
      target="_blank"
      rel="noreferrer"
      className="group bg-white dark:bg-[#131820] border border-[#E5E2DA] dark:border-[#232B36] hover:border-[#163A70] dark:hover:border-[#6EA1F5] rounded-xl overflow-hidden flex flex-col justify-between transition-colors"
    >
      <div>
        <div
          className={`${
            unifiedGrid ? 'aspect-[16/9]' : 'aspect-[16/10]'
          } overflow-hidden bg-[#14181F]`}
        >
          <EditorialImage
            src={post.image}
            alt={lang === 'es' ? post.text : post.textEn}
            fallbackTitle={post.handle}
            className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
          />
        </div>
        <div className="p-5">
          {unifiedGrid ? (
            <div className="flex flex-wrap items-center gap-1.5 text-xs font-mono text-[#5A6370] dark:text-[#9AA5B4] mb-2">
              <span className="inline-flex items-center gap-1 font-semibold text-[#163A70] dark:text-[#7AA7F5]">
                <XMarkIcon className="w-3 h-3" />
                <span>{lang === 'es' ? 'Medios sociales' : 'Social media'}</span>
              </span>
              <span aria-hidden="true">·</span>
              <span>{post.handle}</span>
            </div>
          ) : (
            <div className="flex items-center justify-between gap-2 text-xs font-mono text-[#5A6370] dark:text-[#9AA5B4] mb-2">
              <span className="inline-flex items-center gap-1.5 text-[#14181F] dark:text-[#E5E9F0] font-medium">
                <XMarkIcon className="w-3 h-3" />
                <span>{post.handle}</span>
              </span>
              <span className="tabular-nums">
                0{index + 1} · {lang === 'es' ? post.topic : post.topicEn}
              </span>
            </div>
          )}
          <p className="text-sm leading-relaxed text-[#1E242E] dark:text-[#DCE1EA] group-hover:text-[#163A70] dark:group-hover:text-[#7AA7F5] transition-colors">
            {lang === 'es' ? post.text : post.textEn}
          </p>
        </div>
      </div>

      <div className="px-5 py-3 border-t border-[#EFECE5] dark:border-[#1E2632] flex items-center justify-between gap-3 text-xs text-[#646D7A] dark:text-[#8E99A8]">
        <span className="truncate">{post.authorName}</span>
        <span className="inline-flex items-center gap-1 font-medium text-[#163A70] dark:text-[#7AA7F5] whitespace-nowrap shrink-0">
          <span>{lang === 'es' ? 'Abrir en X' : 'Open on X'}</span>
          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
        </span>
      </div>
    </a>
  );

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
            className="inline-flex items-center gap-1 p-1 bg-[#EFECE5] dark:bg-[#161C24] rounded-lg overflow-x-auto"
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
              className="w-full sm:w-44 pl-9 pr-8 py-1.5 text-sm bg-white dark:bg-[#131820] border border-[#DDD9CF] dark:border-[#26303F] rounded-lg text-[#14181F] dark:text-[#F0F2F5] placeholder:text-[#7A828F]"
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

      {/* Category: Medios sociales — 5 latest X posts from @mcvm_oficial */}
      {isSocialMedia ? (
        <div className="mt-6 space-y-5">
          {/* Official X Account Identity Header */}
          <div className="bg-white dark:bg-[#131820] border border-[#E5E2DA] dark:border-[#232B36] rounded-xl px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3.5 min-w-0">
              <span className="w-10 h-10 rounded-lg bg-[#14181F] dark:bg-white text-white dark:text-[#14181F] flex items-center justify-center shrink-0">
                <XMarkIcon className="w-4 h-4" />
              </span>
              <div className="min-w-0">
                <p className="text-sm font-semibold text-[#14181F] dark:text-white truncate">
                  Movimiento Ciudadano Venezolanos en el Mundo
                </p>
                <p className="text-xs font-mono text-[#5A6370] dark:text-[#98A4B5]">
                  @mcvm_oficial ·{' '}
                  {lang === 'es'
                    ? 'Últimas 5 publicaciones en X'
                    : 'Latest 5 posts on X'}
                </p>
              </div>
            </div>

            <a
              href="https://x.com/mcvm_oficial"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-medium text-white bg-[#14181F] hover:bg-[#27303F] dark:bg-white dark:text-[#14181F] dark:hover:bg-[#E5E9F0] rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              <span>{lang === 'es' ? 'Ver perfil @mcvm_oficial' : 'View @mcvm_oficial'}</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>

          {filteredXPosts.length === 0 ? (
            <div className="bg-white dark:bg-[#131820] border border-[#E5E2DA] dark:border-[#232B36] rounded-xl p-10 text-center">
              <p className="font-editorial text-xl text-[#14181F] dark:text-[#F3F5F8]">
                {lang === 'es'
                  ? 'No se encontraron publicaciones de @mcvm_oficial con esa búsqueda.'
                  : 'No @mcvm_oficial posts matched your search.'}
              </p>
              <button
                type="button"
                onClick={() => setQuery('')}
                className="mt-3 text-sm font-medium text-[#163A70] dark:text-[#7AA7F5] hover:underline cursor-pointer"
              >
                {lang === 'es' ? 'Ver los 5 posts' : 'Show all 5 posts'}
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredXPosts.map((post, index) => renderXPostCard(post, index, false))}
            </div>
          )}
        </div>
      ) : filteredArticles.length === 0 && filteredXPosts.length === 0 ? (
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
        /* Compact 3-column photo-card grid for editorial articles + X posts when 'Todas' is active */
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
          {filteredXPosts.map((post, index) => renderXPostCard(post, index, true))}
        </div>
      )}
    </section>
  );
}
