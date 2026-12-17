import { useEffect, useState } from 'react';
import { ChevronDown, ChevronUp, ImageOff, Maximize2, X } from 'lucide-react';
import type { InfographicTranslation, Lang, SiteContent } from '../data/content';

export interface LightboxImage {
  src: string;
  alt: string;
  caption: string;
  isQr?: boolean;
}

interface FigurePlateProps {
  src: string;
  alt: string;
  caption: string;
  lang: Lang;
  ui: SiteContent['ui'];
  translation?: InfographicTranslation;
  onEnlarge: (img: LightboxImage) => void;
}

export function FigurePlate({
  src,
  alt,
  caption,
  lang,
  ui,
  translation,
  onEnlarge,
}: FigurePlateProps) {
  const [failed, setFailed] = useState(false);
  const [showTranslation, setShowTranslation] = useState(false);

  return (
    <figure className="mt-10 bg-sheet border border-rule rounded-3xl p-4 sm:p-6 card-soft">
      <div className="relative bg-paper border border-rule/80 rounded-2xl overflow-hidden">
        {failed ? (
          <div className="py-20 px-6 flex flex-col items-center justify-center text-center text-ink-muted gap-2">
            <ImageOff className="w-7 h-7" />
            <p className="text-sm">{ui.imageFallback}</p>
            <p className="text-xs">{caption}</p>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => onEnlarge({ src, alt, caption })}
            aria-label={`${ui.enlargeImage}: ${caption}`}
            className="block w-full text-start group cursor-zoom-in"
          >
            <img
              src={src}
              alt={alt}
              loading="lazy"
              referrerPolicy="no-referrer"
              onError={() => setFailed(true)}
              className="w-full h-auto object-contain block"
            />
          </button>
        )}
      </div>

      <figcaption className="mt-4 flex flex-wrap items-center justify-between gap-3 px-1">
        <span className="text-xs sm:text-sm text-ink-muted">{caption}</span>

        <div className="flex flex-wrap items-center gap-2.5">
          {lang === 'en' && translation && (
            <button
              type="button"
              aria-expanded={showTranslation}
              onClick={() => setShowTranslation((prev) => !prev)}
              className="btn-lift inline-flex items-center gap-1.5 min-h-9 px-3.5 text-xs font-semibold text-sage border border-sage-border rounded-xl bg-sage-band/70 hover:bg-sage-wash whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>
                {showTranslation
                  ? ui.hideImageTranslation
                  : ui.showImageTranslation}
              </span>
              {showTranslation ? (
                <ChevronUp className="w-3.5 h-3.5 shrink-0" />
              ) : (
                <ChevronDown className="w-3.5 h-3.5 shrink-0" />
              )}
            </button>
          )}

          {!failed && (
            <button
              type="button"
              onClick={() => onEnlarge({ src, alt, caption })}
              className="btn-lift inline-flex items-center gap-1.5 min-h-9 px-3.5 text-xs font-semibold text-ink-soft hover:text-sage border border-rule hover:border-sage-border rounded-xl bg-paper hover:bg-sage-band/50 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Maximize2 className="w-3.5 h-3.5 shrink-0" />
              <span>{ui.enlargeImage}</span>
            </button>
          )}
        </div>
      </figcaption>

      {lang === 'en' && translation && showTranslation && (
        <div className="mt-4 pt-4 border-t border-rule px-1 text-sm text-ink-soft">
          <p className="font-semibold text-ink">{translation.title}</p>
          {translation.subtitle && (
            <p className="text-xs text-ink-muted mt-1">{translation.subtitle}</p>
          )}
          <div
            className={`mt-3 grid grid-cols-1 gap-4 ${
              translation.groups.length > 1 ? 'sm:grid-cols-2' : ''
            }`}
          >
            {translation.groups.map((group, idx) => (
              <div key={idx}>
                {group.heading && (
                  <p className="text-xs font-semibold text-sage mb-1.5">
                    {group.heading}
                  </p>
                )}
                <ul className="space-y-1 text-xs sm:text-sm list-disc ps-5">
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          {translation.remember && (
            <p className="mt-3 text-xs text-sand-ink font-semibold">
              {translation.remember}
            </p>
          )}
        </div>
      )}
    </figure>
  );
}

export function ImageLightbox({
  image,
  closeLabel,
  onClose,
}: {
  image: LightboxImage | null;
  closeLabel: string;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!image) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [image, onClose]);

  if (!image) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={image.caption}
      onClick={onClose}
      className="fixed inset-0 z-50 bg-ink/85 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative max-w-5xl w-full max-h-[92vh] flex flex-col items-center"
      >
        <div className="w-full flex items-center justify-between gap-4 mb-3 text-paper">
          <p className="text-xs sm:text-sm truncate">{image.caption}</p>
          <button
            type="button"
            onClick={onClose}
            aria-label={closeLabel}
            className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-paper/15 hover:bg-paper/25 text-paper transition-colors duration-150 shrink-0 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div
          className={`rounded-2xl overflow-hidden max-h-[82vh] flex items-center justify-center shadow-2xl ${
            image.isQr ? 'bg-white p-6' : 'bg-sheet p-2.5'
          }`}
        >
          <img
            src={image.src}
            alt={image.alt}
            referrerPolicy="no-referrer"
            className={`max-h-[78vh] w-auto object-contain rounded-xl ${
              image.isQr ? 'qr-crisp max-w-[360px]' : 'max-w-full'
            }`}
          />
        </div>
      </div>
    </div>
  );
}
