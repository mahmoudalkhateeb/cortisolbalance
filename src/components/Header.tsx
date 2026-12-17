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
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const updateProgress = () => {
      const el = progressRef.current;
      if (!el) return;
      const doc = document.documentElement;
      const maxScroll = doc.scrollHeight - window.innerHeight;
      const ratio = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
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
    <header className="sticky top-0 z-40 bg-paper/95 backdrop-blur-sm border-b border-rule">
      <div className="max-w-[1160px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4 lg:gap-8">
        <a
          href="#introduction"
          className="font-editorial text-xl sm:text-2xl font-bold text-ink whitespace-nowrap shrink-0 hover:text-sage transition-colors duration-150"
        >
          {content.brand}
        </a>

        <nav
          aria-label={content.ui.contentsHeading}
          className="hidden lg:flex items-center gap-7 text-sm text-ink-soft"
        >
          {content.nav.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-sage hover:text-ink transition-colors duration-150"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <div
            role="group"
            aria-label={content.ui.languageLabel}
            className="inline-flex items-center p-0.5 bg-stone-band border border-rule rounded-md shrink-0"
          >
            <button
              type="button"
              lang="ar"
              aria-pressed={lang === 'ar'}
              onClick={() => onChangeLang('ar')}
              className={`min-h-9 px-3 text-xs font-semibold rounded-[4px] whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer ${
                lang === 'ar'
                  ? 'bg-sage text-sheet'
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
              className={`min-h-9 px-3 text-xs font-semibold rounded-[4px] whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer ${
                lang === 'en'
                  ? 'bg-sage text-sheet'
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
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-md border border-rule text-ink hover:bg-stone-band transition-colors duration-150 cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label={content.ui.contentsHeading}
          className="lg:hidden border-t border-rule bg-sheet max-h-[75vh] overflow-y-auto"
        >
          <ul className="max-w-[1160px] mx-auto px-5 py-3 divide-y divide-rule">
            {content.sections.map((section) => (
              <li key={section.id}>
                <a
                  href={`#${section.id}`}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-baseline gap-3 py-3 text-sm text-ink-soft hover:text-sage transition-colors duration-150"
                >
                  <span className="text-xs tabular-nums text-ink-muted shrink-0">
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
        className="h-[2px] w-full bg-transparent overflow-hidden"
      >
        <div
          ref={progressRef}
          className={`h-full w-full bg-sage scale-x-0 will-change-transform ${
            lang === 'ar' ? 'origin-right' : 'origin-left'
          }`}
        />
      </div>
    </header>
  );
}
