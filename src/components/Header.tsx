import { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import type { Lang, SiteContent } from '../data/content';

interface HeaderProps {
  lang: Lang;
  onChangeLang: (lang: Lang) => void;
  content: SiteContent;
}

export function Header({ lang, onChangeLang, content }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const updateProgress = () => {
      const y = window.scrollY;
      setScrolled(y > 8);
      const el = progressRef.current;
      if (!el) return;
      const doc = document.documentElement;
      const maxScroll = doc.scrollHeight - window.innerHeight;
      const ratio = maxScroll > 0 ? Math.min(1, Math.max(0, y / maxScroll)) : 0;
      el.style.transform = `scaleX(${ratio})`;
    };

    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
    };
  }, [lang]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  return (
    <header
      className={`sticky top-0 z-40 bg-paper/92 backdrop-blur-md border-b transition-shadow duration-200 ${
        scrolled
          ? 'border-rule shadow-[0_6px_22px_-16px_rgba(35,48,44,0.18)]'
          : 'border-rule/80'
      }`}
    >
      <div className="max-w-[1180px] mx-auto px-5 sm:px-8 h-[66px] flex items-center justify-between gap-4 lg:gap-8">
        <a
          href="#introduction"
          className="font-editorial text-xl sm:text-[1.35rem] font-bold text-ink whitespace-nowrap shrink-0 hover:text-sage transition-colors duration-200"
        >
          {content.brand}
        </a>

        <nav
          aria-label={content.ui.contentsHeading}
          className="hidden lg:flex items-center gap-7 text-sm font-normal text-ink-soft"
        >
          {content.nav.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="whitespace-nowrap shrink-0 py-1.5 border-b-2 border-transparent hover:border-sage hover:text-sage transition-colors duration-200"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <div
            role="group"
            aria-label={content.ui.languageLabel}
            className="inline-flex items-center p-1 bg-stone-band border border-rule rounded-xl shrink-0"
          >
            <button
              type="button"
              lang="ar"
              aria-pressed={lang === 'ar'}
              onClick={() => onChangeLang('ar')}
              className={`min-h-8 px-3 text-xs font-semibold rounded-lg whitespace-nowrap shrink-0 transition-colors duration-200 cursor-pointer ${
                lang === 'ar'
                  ? 'bg-sage text-sheet shadow-xs'
                  : 'text-ink-soft hover:text-ink'
              }`}
            >
              العربية
            </button>
            <button
              type="button"
              lang="en"
              aria-pressed={lang === 'en'}
              onClick={() => onChangeLang('en')}
              className={`min-h-8 px-3 text-xs font-semibold rounded-lg whitespace-nowrap shrink-0 transition-colors duration-200 cursor-pointer ${
                lang === 'en'
                  ? 'bg-sage text-sheet shadow-xs'
                  : 'text-ink-soft hover:text-ink'
              }`}
            >
              EN
            </button>
          </div>

          <button
            type="button"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? content.ui.close : content.ui.menu}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl border border-rule bg-sheet-warm text-ink hover:bg-sage-wash hover:border-sage-border hover:text-sage transition-colors duration-200 cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label={content.ui.contentsHeading}
          className="lg:hidden border-t border-rule bg-sheet max-h-[75vh] overflow-y-auto shadow-lg"
        >
          <ul className="max-w-[1180px] mx-auto px-5 py-3 divide-y divide-rule/80">
            {content.sections.map((section) => (
              <li key={section.id}>
                <a
                  href={`#${section.id}`}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-baseline gap-3.5 py-3 text-sm text-ink-soft hover:text-sage transition-colors duration-150"
                >
                  <span className="text-xs font-semibold tabular-nums text-sage shrink-0 w-5">
                    {section.num}
                  </span>
                  <span>{section.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}

      <div
        aria-hidden="true"
        className="h-[3px] w-full bg-stone-band/70 overflow-hidden"
      >
        <div
          ref={progressRef}
          className={`h-full w-full progress-bar-fill scale-x-0 will-change-transform ${
            lang === 'ar' ? 'origin-right' : 'origin-left'
          }`}
        />
      </div>
    </header>
  );
}
