/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import {
  MCVM_LOGO,
  type AppView,
  type Article,
  type Chapter,
  type Language,
  type ParticipationPath,
} from './data/mcvmData';
import { WelcomeMenu } from './components/WelcomeMenu';
import { MovementSection } from './components/MovementSection';
import { ChaptersAtlas } from './components/ChaptersAtlas';
import { NewsSection } from './components/NewsSection';
import { ParticipateSection } from './components/ParticipateSection';
import { AlliesAndPulseSection } from './components/AlliesAndPulseSection';
import { ContactSection } from './components/ContactSection';
import { ArticleReaderModal } from './components/ArticleReaderModal';

export default function App() {
  const [activeView, setActiveView] = useState<AppView>('inicio');
  const [lang, setLang] = useState<Language>('es');
  const [darkMode, setDarkMode] = useState<boolean>(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [activeArticle, setActiveArticle] = useState<Article | null>(null);
  const [formCountry, setFormCountry] = useState<string | undefined>(undefined);
  const [formPath, setFormPath] = useState<ParticipationPath['id'] | undefined>(undefined);

  useEffect(() => {
    const savedTheme = window.localStorage.getItem('mcvm-theme');
    if (savedTheme === 'dark') {
      setDarkMode(true);
      document.documentElement.classList.add('dark');
    }
  }, []);

  const toggleTheme = () => {
    setDarkMode((prev) => {
      const next = !prev;
      document.documentElement.classList.toggle('dark', next);
      window.localStorage.setItem('mcvm-theme', next ? 'dark' : 'light');
      return next;
    });
  };

  const navigateTo = (view: AppView) => {
    setActiveView(view);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleSelectChapterForForm = (chapter: Chapter) => {
    setFormCountry(chapter.country);
    setFormPath('capitulos');
    navigateTo('participa');
  };

  const navItems: { id: AppView; es: string; en: string }[] = [
    { id: 'inicio', es: 'Menú', en: 'Menu' },
    { id: 'movimiento', es: 'El Movimiento', en: 'Movement' },
    { id: 'capitulos', es: 'Capítulos', en: 'Chapters' },
    { id: 'noticias', es: 'Noticias', en: 'News' },
    { id: 'contacto', es: 'Contacto', en: 'Contact' },
  ];

  return (
    <div
      className={`min-h-dvh ${
        activeView === 'inicio' ? 'md:h-dvh md:overflow-hidden' : 'lg:h-dvh'
      } flex flex-col bg-[#FAF9F6] dark:bg-[#0D1117] text-[#14181F] dark:text-[#F0F2F5] transition-colors duration-200`}
    >
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:bg-[#163A70] focus:text-white focus:rounded-md"
      >
        {lang === 'es' ? 'Saltar al contenido' : 'Skip to content'}
      </a>

      {/* Strict 3-Zone Top Bar Contract */}
      <header className="shrink-0 z-40 bg-[#FAF9F6]/95 dark:bg-[#0D1117]/95 backdrop-blur-sm border-b border-[#E5E2DA] dark:border-[#232B36]">
        {/* Crisp Venezuelan tricolor line above the top menu */}
        <div className="h-1.5 w-full flex" aria-hidden="true">
          <div className="flex-1 bg-[#F5C419]" />
          <div className="flex-1 bg-[#003087]" />
          <div className="flex-1 bg-[#C8102E]" />
        </div>

        <div className="max-w-7xl mx-auto px-5 lg:px-10 h-13 flex items-center justify-between gap-8">
          {/* Zone 1: Official MCVM logo + acronym */}
          <button
            type="button"
            onClick={() => navigateTo('inicio')}
            className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span className="inline-flex items-center dark:bg-white dark:rounded dark:px-1.5 dark:py-0.5">
              <img
                src={MCVM_LOGO}
                alt="Logo Movimiento Ciudadano Venezolanos en el Mundo"
                referrerPolicy="no-referrer"
                className="h-8 w-auto object-contain mix-blend-multiply dark:mix-blend-normal"
              />
            </span>
            <span className="font-editorial text-lg font-semibold tracking-tight text-[#14181F] dark:text-white">
              MCVM
            </span>
          </button>

          {/* Zone 2: 5 concise single-line text nav links */}
          <nav
            aria-label={lang === 'es' ? 'Navegación principal' : 'Primary navigation'}
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[#4B5360] dark:text-[#A4AEBC]"
          >
            {navItems.map((item) => {
              const isCurrent = activeView === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigateTo(item.id)}
                  aria-current={isCurrent ? 'page' : undefined}
                  className={`transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isCurrent
                      ? 'text-[#163A70] dark:text-[#7AA7F5] underline underline-offset-8 decoration-2'
                      : 'hover:text-[#14181F] dark:hover:text-white hover:underline underline-offset-8 decoration-[#C9C4B8] dark:decoration-[#3A4658]'
                  }`}
                >
                  {lang === 'es' ? item.es : item.en}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: 1 primary CTA + mobile menu toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => navigateTo('participa')}
              className="px-4 py-1.5 text-sm font-medium text-white bg-[#163A70] hover:bg-[#102C57] dark:bg-[#4B83E8] dark:text-[#0B1018] dark:hover:bg-[#6A9BF0] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {lang === 'es' ? 'Participa' : 'Join Us'}
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-expanded={mobileMenuOpen}
              aria-label={lang === 'es' ? 'Abrir menú' : 'Toggle menu'}
              className="md:hidden p-2 text-[#14181F] dark:text-[#F0F2F5] rounded-md cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Clean Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-[#E5E2DA] dark:border-[#232B36] bg-[#FAF9F6] dark:bg-[#0D1117] px-6 py-3 space-y-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => navigateTo(item.id)}
                className={`block w-full text-left py-2.5 text-base font-medium cursor-pointer ${
                  activeView === item.id
                    ? 'text-[#163A70] dark:text-[#7AA7F5]'
                    : 'text-[#14181F] dark:text-[#F0F2F5]'
                }`}
              >
                {lang === 'es' ? item.es : item.en}
              </button>
            ))}
            <button
              type="button"
              onClick={() => navigateTo('aliados')}
              className={`block w-full text-left py-2.5 text-base font-medium cursor-pointer ${
                activeView === 'aliados'
                  ? 'text-[#163A70] dark:text-[#7AA7F5]'
                  : 'text-[#14181F] dark:text-[#F0F2F5]'
              }`}
            >
              {lang === 'es' ? 'Redes y Aliados' : 'Networks & Allies'}
            </button>
          </div>
        )}
      </header>

      {/* Main Active View Canvas */}
      <main
        id="contenido"
        className={`flex-1 min-h-0 ${
          activeView === 'inicio' ? 'md:overflow-hidden' : 'lg:overflow-y-auto'
        }`}
      >
        {activeView === 'inicio' && (
          <WelcomeMenu
            lang={lang}
            darkMode={darkMode}
            onNavigate={navigateTo}
          />
        )}
        {activeView === 'movimiento' && (
          <MovementSection lang={lang} onBackToMenu={() => navigateTo('inicio')} />
        )}
        {activeView === 'capitulos' && (
          <ChaptersAtlas
            lang={lang}
            onBackToMenu={() => navigateTo('inicio')}
            onSelectChapterForForm={handleSelectChapterForForm}
          />
        )}
        {activeView === 'noticias' && (
          <NewsSection
            lang={lang}
            onBackToMenu={() => navigateTo('inicio')}
            onOpenArticle={setActiveArticle}
          />
        )}
        {activeView === 'participa' && (
          <ParticipateSection
            lang={lang}
            onBackToMenu={() => navigateTo('inicio')}
            preselectedCountry={formCountry}
            preselectedPath={formPath}
          />
        )}
        {activeView === 'aliados' && (
          <AlliesAndPulseSection lang={lang} onBackToMenu={() => navigateTo('inicio')} />
        )}
        {activeView === 'contacto' && (
          <ContactSection lang={lang} onBackToMenu={() => navigateTo('inicio')} />
        )}
      </main>

      {/* Quiet Single-Line Institutional Footer */}
      <footer className="shrink-0 border-t border-[#E5E2DA] dark:border-[#232B36] bg-[#FAF9F6] dark:bg-[#0D1117]">
        <div className="max-w-7xl mx-auto px-5 lg:px-10 py-2 flex flex-wrap items-center justify-between gap-3 text-[11px] text-[#5A6370] dark:text-[#8E99A8]">
          <span>
            © Venezolanos en el Mundo 2026 ·{' '}
            {lang === 'es'
              ? 'Corporación sin fines de lucro (Florida)'
              : 'Florida Nonprofit Corporation'}
          </span>
          <div className="flex flex-wrap items-center gap-4">
            <div
              role="group"
              aria-label={lang === 'es' ? 'Idioma' : 'Language'}
              className="inline-flex items-center gap-1 font-mono"
            >
              <button
                type="button"
                onClick={() => setLang('es')}
                className={`px-1.5 py-0.5 rounded transition-colors cursor-pointer whitespace-nowrap ${
                  lang === 'es'
                    ? 'bg-[#EAE7DF] dark:bg-[#1E2634] text-[#14181F] dark:text-white font-semibold'
                    : 'hover:text-[#14181F] dark:hover:text-white'
                }`}
              >
                ES
              </button>
              <button
                type="button"
                onClick={() => setLang('en')}
                className={`px-1.5 py-0.5 rounded transition-colors cursor-pointer whitespace-nowrap ${
                  lang === 'en'
                    ? 'bg-[#EAE7DF] dark:bg-[#1E2634] text-[#14181F] dark:text-white font-semibold'
                    : 'hover:text-[#14181F] dark:hover:text-white'
                }`}
              >
                EN
              </button>
            </div>
            <button
              type="button"
              onClick={toggleTheme}
              className="inline-flex items-center gap-1 hover:text-[#14181F] dark:hover:text-white transition-colors whitespace-nowrap cursor-pointer"
            >
              {darkMode ? (
                <>
                  <Sun className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{lang === 'es' ? 'Claro' : 'Light'}</span>
                </>
              ) : (
                <>
                  <Moon className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{lang === 'es' ? 'Oscuro' : 'Dark'}</span>
                </>
              )}
            </button>
            <a
              href="mailto:info@venezolanosenelmundo.org"
              className="font-mono hover:text-[#163A70] dark:hover:text-[#7AA7F5] transition-colors"
            >
              info@venezolanosenelmundo.org
            </a>
            <button
              type="button"
              onClick={() => navigateTo('contacto')}
              className="hover:text-[#14181F] dark:hover:text-white underline underline-offset-4 cursor-pointer whitespace-nowrap"
            >
              {lang === 'es' ? 'Aviso legal y privacidad' : 'Legal & privacy'}
            </button>
          </div>
        </div>
      </footer>

      {/* Distraction-Free Editorial Article Reader */}
      <ArticleReaderModal
        article={activeArticle}
        lang={lang}
        onClose={() => setActiveArticle(null)}
        onSelectArticle={setActiveArticle}
      />
    </div>
  );
}
