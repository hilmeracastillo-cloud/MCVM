import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, Check, Share2, X } from 'lucide-react';
import { ARTICLES, type Article, type Language } from '../data/mcvmData';
import { EditorialImage } from './EditorialImage';

interface ArticleReaderModalProps {
  article: Article | null;
  lang: Language;
  onClose: () => void;
  onSelectArticle: (article: Article) => void;
}

export function ArticleReaderModal({
  article,
  lang,
  onClose,
  onSelectArticle,
}: ArticleReaderModalProps) {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!article) return;
    setProgress(0);
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTop = 0;
    }
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [article, onClose]);

  if (!article) return null;

  const related = ARTICLES.filter((a) => a.id !== article.id).slice(0, 3);
  const paragraphs = lang === 'es' ? article.body : article.bodyEn;
  const keyPoints = lang === 'es' ? article.keyPoints : article.keyPointsEn;

  const handleScroll = () => {
    const el = scrollContainerRef.current;
    if (!el) return;
    const max = el.scrollHeight - el.clientHeight;
    if (max <= 0) {
      setProgress(100);
      return;
    }
    setProgress(Math.min(100, Math.round((el.scrollTop / max) * 100)));
  };

  const handleShare = async () => {
    const shareText = `${lang === 'es' ? article.title : article.titleEn} — MCVM`;
    try {
      await navigator.clipboard.writeText(`${shareText}\nhttps://mcvm.grok.me/blog/${article.slug}`);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="reader-title"
      className="fixed inset-0 z-50 bg-[#14181F]/60 dark:bg-black/75 backdrop-blur-xs flex justify-end"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={scrollContainerRef}
        onScroll={handleScroll}
        className="relative w-full max-w-4xl h-full overflow-y-auto bg-[#FAF9F6] dark:bg-[#0D1117] text-[#14181F] dark:text-[#F0F2F5] border-l border-[#E5E2DA] dark:border-[#232B36]"
      >
        {/* Sticky Reader Top Bar + Progress Rail */}
        <div className="sticky top-0 z-20 bg-[#FAF9F6]/95 dark:bg-[#0D1117]/95 backdrop-blur-sm border-b border-[#E5E2DA] dark:border-[#232B36]">
          <div className="px-6 sm:px-10 py-3.5 flex items-center justify-between gap-4">
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center gap-2 text-sm font-medium text-[#37404D] dark:text-[#BCC5D2] hover:text-[#14181F] dark:hover:text-white transition-colors whitespace-nowrap cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>{lang === 'es' ? 'Volver al portal' : 'Back to portal'}</span>
            </button>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleShare}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-white dark:bg-[#161C24] border border-[#E5E2DA] dark:border-[#26303F] rounded-md hover:border-[#C9C4B8] dark:hover:border-[#3A475C] transition-colors whitespace-nowrap cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#14532D] dark:text-[#6EE7B7]" aria-hidden="true" />
                    <span>{lang === 'es' ? 'Enlace copiado' : 'Link copied'}</span>
                  </>
                ) : (
                  <>
                    <Share2 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{lang === 'es' ? 'Compartir' : 'Share'}</span>
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={onClose}
                aria-label={lang === 'es' ? 'Cerrar lectura' : 'Close reader'}
                className="p-2 text-[#525A66] dark:text-[#9AA5B4] hover:text-[#14181F] dark:hover:text-white rounded-md cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>
          <div className="h-0.5 w-full bg-[#EAE6DC] dark:bg-[#1B222E]">
            <div
              className="h-full bg-[#163A70] dark:bg-[#6EA1F5] transition-transform duration-150 origin-left"
              style={{ transform: `scaleX(${progress / 100})` }}
            />
          </div>
        </div>

        {/* Reading Canvas (optimal 65-70ch column) */}
        <article className="max-w-2xl mx-auto px-6 sm:px-8 py-12 sm:py-16">
          <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-[#5A6370] dark:text-[#9AA5B4] mb-4">
            <span className="font-semibold text-[#163A70] dark:text-[#7AA7F5]">
              {lang === 'es' ? article.category : article.categoryEn}
            </span>
            <span aria-hidden="true">·</span>
            <span>{lang === 'es' ? article.date : article.dateEn}</span>
            <span aria-hidden="true">·</span>
            <span>{lang === 'es' ? article.readTime : article.readTimeEn}</span>
          </div>

          <h1
            id="reader-title"
            className="font-editorial text-3xl sm:text-4xl font-medium leading-tight text-[#14181F] dark:text-[#F3F5F8] text-balance"
          >
            {lang === 'es' ? article.title : article.titleEn}
          </h1>

          <p className="mt-4 text-sm text-[#5A6370] dark:text-[#9AA5B4]">
            {article.author
              ? `${lang === 'es' ? 'Por' : 'By'} ${article.author} · ${article.location}`
              : `${article.location} · Movimiento Ciudadano Venezolanos en el Mundo`}
          </p>

          {article.image && (
            <figure className="my-8">
              <div
                className={`aspect-[16/10] overflow-hidden rounded-lg ${
                  article.imageFit === 'contain'
                    ? 'bg-white border border-[#E5E2DA] dark:border-[#232B36] p-4'
                    : 'bg-[#EFECE5] dark:bg-[#1B232F]'
                }`}
              >
                <EditorialImage
                  src={article.image}
                  alt={lang === 'es' ? article.title : article.titleEn}
                  className={`w-full h-full ${
                    article.imageFit === 'contain' ? 'object-contain' : 'object-cover object-top'
                  }`}
                />
              </div>
              {article.imageCaption && (
                <figcaption className="mt-2.5 text-xs font-editorial italic text-[#646D7A] dark:text-[#8E99A8]">
                  {lang === 'es' ? article.imageCaption : article.imageCaptionEn}
                </figcaption>
              )}
            </figure>
          )}

          {/* Structured Key Takeaways Box (no thick left border; clean hairline box) */}
          <div className="my-8 p-6 bg-white dark:bg-[#131820] border border-[#E5E2DA] dark:border-[#232B36] rounded-lg">
            <h2 className="text-xs font-mono tracking-wider text-[#163A70] dark:text-[#7AA7F5] mb-3.5">
              {lang === 'es' ? 'Puntos clave del documento' : 'Key points at a glance'}
            </h2>
            <ol className="space-y-2.5">
              {keyPoints.map((pt, idx) => (
                <li key={idx} className="flex items-start gap-3 text-sm leading-relaxed text-[#2C333E] dark:text-[#D1D8E2]">
                  <span className="font-mono text-xs text-[#646D7A] dark:text-[#8E99A8] pt-0.5 tabular-nums">
                    0{idx + 1}.
                  </span>
                  <span>{pt}</span>
                </li>
              ))}
            </ol>
          </div>

          {/* Editorial Body Prose */}
          <div className="space-y-6 text-base sm:text-[17px] leading-[1.8] text-[#222831] dark:text-[#D7DCE5]">
            {paragraphs.map((paragraph, idx) => (
              <p key={idx} className={idx === 0 ? 'editorial-dropcap' : ''}>
                {paragraph}
              </p>
            ))}
          </div>

          {/* Pull Quote (top & bottom hairline dividers, never thick left border) */}
          <blockquote className="my-10 py-6 border-y border-[#DCD8CE] dark:border-[#273140] text-center">
            <p className="font-editorial italic text-xl sm:text-2xl leading-relaxed text-[#14181F] dark:text-[#F3F5F8] text-balance">
              “{lang === 'es' ? article.pullQuote : article.pullQuoteEn}”
            </p>
          </blockquote>

          {/* Related Dispatches */}
          <div className="mt-14 pt-8 border-t border-[#E5E2DA] dark:border-[#232B36]">
            <h3 className="text-xs font-mono tracking-wider text-[#5A6370] dark:text-[#9AA5B4] mb-5">
              {lang === 'es' ? 'También puede interesarte' : 'Related dispatches'}
            </h3>
            <div className="divide-y divide-[#E5E2DA] dark:divide-[#232B36]">
              {related.map((rel) => (
                <button
                  key={rel.id}
                  type="button"
                  onClick={() => onSelectArticle(rel)}
                  className="w-full py-4 text-left group flex items-baseline justify-between gap-4 cursor-pointer"
                >
                  <div>
                    <span className="block text-xs font-mono text-[#646D7A] dark:text-[#8E99A8] mb-1">
                      {lang === 'es' ? rel.category : rel.categoryEn} · {lang === 'es' ? rel.date : rel.dateEn}
                    </span>
                    <span className="font-editorial text-lg text-[#14181F] dark:text-[#F0F2F5] group-hover:text-[#163A70] dark:group-hover:text-[#7AA7F5] transition-colors">
                      {lang === 'es' ? rel.title : rel.titleEn}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </article>
      </div>
    </div>
  );
}
