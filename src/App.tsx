import { useEffect, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  ExternalLink,
  Heart,
  ImageOff,
  Info,
  Maximize2,
  Play,
  Shield,
} from 'lucide-react';
import {
  CONTENT,
  MEDIA,
  REFERENCES,
  type CitedParagraph,
  type Lang,
} from './data/content';
import { BreathingGuide } from './components/BreathingGuide';
import {
  FigurePlate,
  ImageLightbox,
  type LightboxImage,
} from './components/FigurePlate';
import { Header } from './components/Header';
import { PodcastSection } from './components/PodcastSection';
import { Reveal } from './components/Reveal';
import { WellnessIllustration } from './components/WellnessIllustration';

const ILLUSTRATIONS = {
  hero: '/src/assets/images/wellness_hero_calm_1797512453732.jpg',
  sleepNature: '/src/assets/images/wellness_sleep_nature_1797512454854.jpg',
  heartBalance: '/src/assets/images/wellness_heart_balance_1797512455739.jpg',
} as const;

type ScienceFilter = 'all' | 'heart' | 'immune';
type RefFilter = 'all' | 'coping' | 'symptoms' | 'science';

const HABIT_NUM_ACCENTS = [
  'bg-sage-wash text-sage border-sage-border',
  'bg-sky-wash text-sky-ink border-sky-border',
  'bg-sand text-sand-ink border-sand-border',
] as const;

function renderCited(p: CitedParagraph, className: string) {
  return (
    <p className={className}>
      {p.text}
      {p.citation ? (
        <>
          {' '}
          <span
            dir="ltr"
            className="inline-block text-xs text-ink-muted font-normal"
          >
            {p.citation}
          </span>
          .
        </>
      ) : null}
    </p>
  );
}

export function App() {
  // Arabic (RTL) is ALWAYS the default language on initial load for every visitor.
  const [lang, setLang] = useState<Lang>('ar');
  const [scienceFilter, setScienceFilter] = useState<ScienceFilter>('all');
  const [refFilter, setRefFilter] = useState<RefFilter>('all');
  const [lightbox, setLightbox] = useState<LightboxImage | null>(null);
  const [qrFailed, setQrFailed] = useState(false);

  const content = CONTENT[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.title = content.metaTitle;
  }, [lang, content.metaTitle]);

  const filteredRefs =
    refFilter === 'all'
      ? REFERENCES
      : REFERENCES.filter((ref) => ref.groups.includes(refFilter));

  return (
    <div className="min-h-screen bg-paper text-ink flex flex-col">
      <a
        href="#introduction"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:start-2 focus:z-50 focus:px-4 focus:py-2 focus:bg-sage focus:text-sheet focus:rounded-xl text-sm"
      >
        {content.ui.skipToContent}
      </a>

      <Header lang={lang} onChangeLang={setLang} content={content} />

      <main className="flex-1">
        {/* 01. Introduction to Stress */}
        <section
          id="introduction"
          className="hero-surface pt-12 pb-16 sm:pt-16 sm:pb-24"
        >
          <div className="max-w-[1180px] mx-auto px-5 sm:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              <div className="lg:col-span-6">
                <p className="text-xs font-semibold text-sage tabular-nums">
                  {content.intro.kicker}
                </p>
                <h1 className="font-editorial text-[clamp(2.25rem,4.1vw,3.5rem)] font-bold text-ink mt-3 leading-[1.24] text-balance">
                  {content.intro.title}
                </h1>
                <p className="mt-2.5 text-base sm:text-lg text-sky-ink font-semibold max-w-[50ch]">
                  {content.intro.subtitle}
                </p>

                <div className="mt-7 pt-7 border-t border-rule space-y-4 max-w-[60ch]">
                  {content.intro.paragraphs.map((p, idx) => (
                    <div key={idx}>
                      {renderCited(
                        p,
                        idx === 0
                          ? 'text-base sm:text-[1.0625rem] text-ink leading-[1.9]'
                          : 'text-base sm:text-[1.0625rem] text-ink-soft leading-[1.9]'
                      )}
                    </div>
                  ))}
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <a
                    href="#simple-ways"
                    className="btn-lift inline-flex items-center justify-center gap-2 min-h-11 px-6 py-2.5 bg-sage hover:bg-sage-hover text-sheet text-sm font-semibold rounded-xl shadow-[0_8px_20px_-10px_rgba(58,125,108,0.65)] whitespace-nowrap shrink-0"
                  >
                    <span>{content.ui.readSimpleWays}</span>
                    <ArrowDown className="w-4 h-4 shrink-0" />
                  </a>

                  <a
                    href="#podcast"
                    className="btn-lift inline-flex items-center justify-center gap-2 min-h-11 px-5 py-2.5 bg-sheet border border-rule hover:border-sky-border hover:bg-sky-wash/60 text-sm font-semibold text-ink-soft hover:text-sky-ink rounded-xl whitespace-nowrap shrink-0"
                  >
                    <Play className="w-3.5 h-3.5 shrink-0 text-coral" />
                    <span>{content.ui.listenPodcast}</span>
                  </a>
                </div>
              </div>

              <div className="lg:col-span-6">
                <WellnessIllustration
                  src={ILLUSTRATIONS.hero}
                  eager
                  className="aspect-[4/3] rounded-3xl"
                />
              </div>
            </div>

            <aside
              aria-label={content.ui.contentsHeading}
              className="mt-12 sm:mt-16 bg-sheet/90 border border-rule rounded-3xl p-6 sm:p-8 card-soft"
            >
              <p className="text-xs font-semibold text-ink-muted pb-3 border-b border-rule">
                {content.ui.contentsHeading}
              </p>
              <ol className="mt-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-x-6 gap-y-1">
                {content.sections.map((section) => (
                  <li key={section.id}>
                    <a
                      href={`#${section.id}`}
                      className="group flex items-baseline gap-2.5 py-2.5 px-2.5 -mx-2.5 rounded-xl text-sm text-ink-soft hover:text-sage hover:bg-sage-band/70 transition-colors duration-150"
                    >
                      <span className="text-xs tabular-nums text-sage font-semibold shrink-0 w-5">
                        {section.num}
                      </span>
                      <span className="leading-snug">{section.label}</span>
                    </a>
                  </li>
                ))}
              </ol>
            </aside>
          </div>
        </section>

        {/* 02. Simple Ways to Deal with Stress */}
        <section
          id="simple-ways"
          className="bg-sage-band border-t border-sage-border/80 py-20 sm:py-28"
        >
          <div className="max-w-[1180px] mx-auto px-5 sm:px-8">
            <Reveal>
              <div className="max-w-3xl">
                <p className="text-xs font-semibold text-sage tabular-nums">
                  {content.simpleWays.kicker}
                </p>
                <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-ink mt-2 leading-tight text-balance">
                  {content.simpleWays.title}
                </h2>
              </div>
            </Reveal>

            <div className="mt-10 space-y-5">
              {content.simpleWays.items.map((item, itemIdx) => {
                const accent =
                  HABIT_NUM_ACCENTS[itemIdx % HABIT_NUM_ACCENTS.length];
                return (
                  <Reveal key={item.num}>
                    <article className="bg-sheet border border-sage-border/80 rounded-2xl p-6 sm:p-8 card-lift grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-10 items-start">
                      <div className="lg:col-span-4 flex items-start gap-4">
                        <span
                          className={`font-editorial text-base font-bold tabular-nums w-11 h-11 rounded-xl border flex items-center justify-center shrink-0 ${accent}`}
                        >
                          {item.num}
                        </span>
                        <div className="pt-0.5">
                          <h3 className="font-editorial text-xl sm:text-[1.4rem] font-bold text-ink leading-snug">
                            {item.title}
                          </h3>
                          {lang === 'ar' && item.subtitle && (
                            <p className="text-xs text-ink-muted mt-1" dir="ltr">
                              {item.subtitle}
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="lg:col-span-8">
                        <div className="space-y-4 max-w-[66ch]">
                          {item.paragraphs.map((p, idx) => (
                            <div key={idx}>
                              {renderCited(p, 'text-base text-ink-soft')}
                            </div>
                          ))}
                        </div>

                        {item.highlights && (
                          <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-[66ch]">
                            {item.highlights.map((h) => (
                              <li
                                key={h}
                                className="bg-paper border border-rule rounded-xl px-4 py-3 text-sm text-ink"
                              >
                                {h}
                              </li>
                            ))}
                          </ul>
                        )}

                        {item.hasBreathingGuide && (
                          <div className="max-w-[68ch]">
                            <BreathingGuide labels={content.simpleWays.breathing} />
                          </div>
                        )}
                      </div>
                    </article>
                  </Reveal>
                );
              })}
            </div>

            <Reveal>
              <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
                <div className="lg:col-span-7">
                  <WellnessIllustration
                    src={ILLUSTRATIONS.sleepNature}
                    className="aspect-[16/9] lg:aspect-auto lg:h-full rounded-3xl"
                  />
                </div>
                <div className="lg:col-span-5 bg-sheet border border-sage-border rounded-3xl p-7 sm:p-9 card-soft flex flex-col justify-center">
                  <p className="text-base text-ink-soft leading-relaxed">
                    {content.simpleWays.closingText}
                  </p>
                  <p className="font-editorial text-2xl sm:text-[1.65rem] font-bold text-sage mt-5 leading-snug text-balance">
                    {content.simpleWays.closingEmphasis}
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* 03. Physical Symptoms of Stress */}
        <section
          id="physical-symptoms"
          className="bg-paper border-t border-rule py-20 sm:py-28"
        >
          <div className="max-w-[1180px] mx-auto px-5 sm:px-8">
            <Reveal>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
                <div className="lg:col-span-4 lg:sticky lg:top-24">
                  <p className="text-xs font-semibold text-sand-ink tabular-nums">
                    {content.physicalSymptoms.kicker}
                  </p>
                  <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-ink mt-2 leading-tight text-balance">
                    {content.physicalSymptoms.title}
                  </h2>
                  <p className="mt-4 text-base text-ink-soft">
                    {content.physicalSymptoms.intro}
                  </p>

                  <div className="mt-6 bg-stone-band border border-rule rounded-2xl p-5">
                    <p className="text-xs font-semibold text-sage">
                      {content.physicalSymptoms.exampleLabel}
                    </p>
                    <p className="mt-2 text-sm text-ink-soft leading-relaxed">
                      {content.physicalSymptoms.example}
                    </p>
                  </div>
                </div>

                <div className="lg:col-span-8">
                  <p className="text-sm font-semibold text-ink mb-5">
                    {content.physicalSymptoms.listLead}
                  </p>

                  <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {content.physicalSymptoms.items.map((item, idx) => (
                      <div
                        key={item.title}
                        className="bg-sheet border border-rule rounded-2xl p-6 card-lift-coral"
                      >
                        <dt className="flex items-baseline justify-between gap-3">
                          <div>
                            <span className="font-editorial text-lg sm:text-xl font-bold text-ink block leading-snug">
                              {item.title}
                            </span>
                            {lang === 'ar' && item.subtitle && (
                              <span
                                dir="ltr"
                                className="text-xs text-ink-muted block mt-0.5"
                              >
                                {item.subtitle}
                              </span>
                            )}
                          </div>
                          <span className="text-xs font-semibold tabular-nums text-coral shrink-0">
                            0{idx + 1}
                          </span>
                        </dt>
                        <dd className="mt-3 text-sm sm:text-[0.95rem] text-ink-soft leading-relaxed">
                          {item.body}
                        </dd>
                      </div>
                    ))}
                  </dl>

                  <div className="mt-6 bg-sand border border-sand-border rounded-2xl p-5 sm:p-6 flex items-start gap-3.5">
                    <Info
                      aria-hidden="true"
                      className="w-5 h-5 text-coral shrink-0 mt-0.5"
                    />
                    <div>
                      <p className="text-xs font-semibold text-sand-ink">
                        {content.physicalSymptoms.noteLabel}
                      </p>
                      <p className="mt-1.5 text-sm text-ink leading-relaxed">
                        {content.physicalSymptoms.note}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* 04. Psychological Symptoms of Stress */}
        <section
          id="psychological-symptoms"
          className="bg-stone-band border-t border-rule py-20 sm:py-28"
        >
          <div className="max-w-[1180px] mx-auto px-5 sm:px-8">
            <Reveal>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
                <div className="lg:col-span-4 lg:sticky lg:top-24">
                  <p className="text-xs font-semibold text-sky-ink tabular-nums">
                    {content.psychologicalSymptoms.kicker}
                  </p>
                  <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-ink mt-2 leading-tight text-balance">
                    {content.psychologicalSymptoms.title}
                  </h2>
                  <p className="mt-4 text-base text-ink-soft">
                    {content.psychologicalSymptoms.intro}
                  </p>

                  <div className="mt-6 bg-sky-wash border border-sky-border rounded-2xl p-5">
                    <p className="text-xs font-semibold text-sky-ink">
                      {content.psychologicalSymptoms.exampleLabel}
                    </p>
                    <p className="mt-2 text-sm text-ink-soft leading-relaxed">
                      {content.psychologicalSymptoms.example}
                    </p>
                  </div>

                  <div className="mt-4 bg-sage-band border border-sage-border rounded-2xl p-5">
                    <p className="text-xs font-semibold text-sage">
                      {content.psychologicalSymptoms.noteLabel}
                    </p>
                    <p className="mt-2 text-sm text-ink-soft leading-relaxed">
                      {content.psychologicalSymptoms.note}
                    </p>
                  </div>
                </div>

                <div className="lg:col-span-8">
                  <div className="bg-sheet border border-rule rounded-3xl p-6 sm:p-8 card-soft">
                    <p className="text-sm font-semibold text-ink pb-4 border-b border-rule">
                      {content.psychologicalSymptoms.listLead}
                    </p>
                    <dl className="divide-y divide-rule">
                      {content.psychologicalSymptoms.items.map((item, idx) => (
                        <div
                          key={item.title}
                          className="py-5 sm:py-6 first:pt-5 last:pb-1 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-baseline"
                        >
                          <dt className="sm:col-span-5 flex items-baseline gap-3">
                            <span className="text-xs tabular-nums text-sky-ink font-semibold shrink-0">
                              0{idx + 1}
                            </span>
                            <div>
                              <span className="font-editorial text-lg sm:text-xl font-bold text-ink block leading-snug">
                                {item.title}
                              </span>
                              {lang === 'ar' && item.subtitle && (
                                <span
                                  dir="ltr"
                                  className="text-xs text-ink-muted block mt-0.5"
                                >
                                  {item.subtitle}
                                </span>
                              )}
                            </div>
                          </dt>
                          <dd className="sm:col-span-7 text-sm sm:text-[0.95rem] text-ink-soft leading-relaxed">
                            {item.body}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal>
              <FigurePlate
                src={MEDIA.symptomsInfographic}
                alt={content.psychologicalSymptoms.figureAlt}
                caption={content.psychologicalSymptoms.figureCaption}
                lang={lang}
                ui={content.ui}
                translation={content.psychologicalSymptoms.figureTranslation}
                onEnlarge={setLightbox}
              />
            </Reveal>
          </div>
        </section>

        {/* 05. Importance of Seeking Psychological Support */}
        <section
          id="psychological-support"
          className="bg-paper border-t border-rule py-20 sm:py-28"
        >
          <div className="max-w-[1180px] mx-auto px-5 sm:px-8">
            <Reveal>
              <div className="max-w-3xl">
                <p className="text-xs font-semibold text-sage tabular-nums">
                  {content.psychologicalSupport.kicker}
                </p>
                <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-ink mt-2 leading-tight text-balance">
                  {content.psychologicalSupport.title}
                </h2>
                <p className="mt-4 text-base sm:text-lg text-ink-soft max-w-[62ch]">
                  {content.psychologicalSupport.intro}
                </p>
              </div>

              <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
                <ol className="lg:col-span-7 bg-sheet border border-rule rounded-3xl p-6 sm:p-8 card-soft divide-y divide-rule">
                  {content.psychologicalSupport.benefits.map((benefit, idx) => (
                    <li
                      key={benefit.title}
                      className="py-5 first:pt-1 last:pb-1 flex items-baseline gap-4"
                    >
                      <span className="text-xs tabular-nums text-sage font-semibold shrink-0 w-5">
                        0{idx + 1}
                      </span>
                      <div>
                        <h3 className="text-base font-semibold text-ink">
                          {benefit.title}
                        </h3>
                        <p className="mt-1 text-sm sm:text-[0.95rem] text-ink-soft leading-relaxed">
                          {benefit.body}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>

                <div className="lg:col-span-5 space-y-5">
                  <div className="bg-sage-band border border-sage-border rounded-3xl p-6 sm:p-7">
                    <h3 className="text-xs font-semibold text-sage">
                      {content.psychologicalSupport.sourcesLabel}
                    </h3>
                    <p className="mt-2 text-sm text-ink-soft">
                      {content.psychologicalSupport.sourcesIntro}
                    </p>
                    <ul className="mt-4 divide-y divide-sage-border border-t border-b border-sage-border">
                      {content.psychologicalSupport.sources.map((src) => (
                        <li
                          key={src}
                          className="py-3 text-sm font-semibold text-ink"
                        >
                          {src}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="bg-stone-band border border-rule rounded-3xl p-6 sm:p-7">
                    <p className="text-xs font-semibold text-sky-ink">
                      {content.psychologicalSupport.exampleLabel}
                    </p>
                    <p className="mt-2 text-sm text-ink-soft leading-relaxed">
                      {content.psychologicalSupport.example}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-8 bg-sand border border-sand-border rounded-3xl p-7 sm:p-9 text-center">
                <p className="text-xs font-semibold text-sand-ink">
                  {content.psychologicalSupport.reminderLabel}
                </p>
                <p className="font-editorial text-2xl sm:text-[1.75rem] font-bold text-ink mt-2.5 max-w-2xl mx-auto leading-snug text-balance">
                  {content.psychologicalSupport.reminder}
                </p>
              </div>
            </Reveal>

            <Reveal>
              <FigurePlate
                src={MEDIA.professionalHelpInfographic}
                alt={content.psychologicalSupport.figureAlt}
                caption={content.psychologicalSupport.figureCaption}
                lang={lang}
                ui={content.ui}
                translation={content.psychologicalSupport.figureTranslation}
                onEnlarge={setLightbox}
              />
            </Reveal>
          </div>
        </section>

        {/* 06. Simple Ways to Deal with Stress at University */}
        <section
          id="university-stress"
          className="bg-sage-band border-t border-sage-border/80 py-20 sm:py-28"
        >
          <div className="max-w-[1180px] mx-auto px-5 sm:px-8">
            <Reveal>
              <div className="max-w-3xl">
                <p className="text-xs font-semibold text-sage tabular-nums">
                  {content.universityStress.kicker}
                </p>
                <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-ink mt-2 leading-tight text-balance">
                  {content.universityStress.title}
                </h2>
                <p className="mt-4 text-base text-ink-soft max-w-[66ch]">
                  {content.universityStress.intro}
                </p>
              </div>

              <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {content.universityStress.items.map((item, idx) => {
                  const accent =
                    HABIT_NUM_ACCENTS[idx % HABIT_NUM_ACCENTS.length];
                  return (
                    <article
                      key={item.title}
                      className="bg-sheet border border-sage-border/80 rounded-2xl p-6 sm:p-7 card-lift flex flex-col"
                    >
                      <span
                        className={`text-xs tabular-nums font-semibold w-9 h-9 rounded-xl border inline-flex items-center justify-center ${accent}`}
                      >
                        0{idx + 1}
                      </span>
                      <h3 className="font-editorial text-lg sm:text-xl font-bold text-ink mt-4 leading-snug">
                        {item.title}
                      </h3>
                      {lang === 'ar' && item.subtitle && (
                        <p dir="ltr" className="text-xs text-ink-muted mt-0.5">
                          {item.subtitle}
                        </p>
                      )}
                      <p className="mt-3 text-sm text-ink-soft leading-relaxed">
                        {item.body}
                      </p>
                    </article>
                  );
                })}

                <div className="bg-sand border border-sand-border rounded-2xl p-6 sm:p-7 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2 text-sand-ink">
                      <Info aria-hidden="true" className="w-4 h-4 text-coral shrink-0" />
                      <span className="text-xs font-semibold">
                        {content.universityStress.noteLabel}
                      </span>
                    </div>
                    <p className="mt-3.5 text-sm text-ink leading-relaxed font-semibold">
                      {content.universityStress.note}
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal>
              <FigurePlate
                src={MEDIA.universityInfographic}
                alt={content.universityStress.figureAlt}
                caption={content.universityStress.figureCaption}
                lang={lang}
                ui={content.ui}
                translation={content.universityStress.figureTranslation}
                onEnlarge={setLightbox}
              />
            </Reveal>
          </div>
        </section>

        {/* 07. The Scientific Part: Heart & Immune System (text_3) */}
        <section
          id="heart-immune"
          className="bg-paper border-t border-rule py-20 sm:py-28"
        >
          <div className="max-w-[1180px] mx-auto px-5 sm:px-8">
            <Reveal>
              <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
                <div className="max-w-2xl">
                  <p className="text-xs font-semibold text-sky-ink tabular-nums">
                    {content.heartImmune.kicker}
                  </p>
                  <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-ink mt-2 leading-tight text-balance">
                    {content.heartImmune.title}
                  </h2>
                </div>

                <div
                  role="tablist"
                  aria-label={content.heartImmune.title}
                  className="inline-flex items-center gap-1 p-1 bg-stone-band border border-rule rounded-xl self-start md:self-auto shrink-0"
                >
                  {(
                    [
                      ['all', content.heartImmune.filterAll],
                      ['heart', content.heartImmune.filterHeart],
                      ['immune', content.heartImmune.filterImmune],
                    ] as const
                  ).map(([key, label]) => (
                    <button
                      key={key}
                      type="button"
                      role="tab"
                      aria-selected={scienceFilter === key}
                      onClick={() => setScienceFilter(key)}
                      className={`min-h-9 px-3.5 text-xs font-semibold rounded-lg whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer ${
                        scienceFilter === key
                          ? 'bg-sheet text-ink shadow-xs'
                          : 'text-ink-muted hover:text-ink'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-8">
                <WellnessIllustration
                  src={ILLUSTRATIONS.heartBalance}
                  className="h-[175px] sm:h-[220px] lg:h-[245px] w-full rounded-3xl"
                />
              </div>
            </Reveal>

            {(scienceFilter === 'all' || scienceFilter === 'heart') && (
              <div className="mt-12">
                <h3 className="font-editorial text-2xl sm:text-[1.7rem] font-bold text-sand-ink flex items-center gap-2.5 pb-4 border-b border-sand-border">
                  <Heart aria-hidden="true" className="w-5 h-5 text-coral shrink-0" />
                  <span>{content.heartImmune.heartTitle}</span>
                </h3>
                <div className="mt-5 space-y-4">
                  {content.heartImmune.heartItems.map((sub) => (
                    <Reveal key={sub.num}>
                      <article className="bg-sheet border border-rule rounded-2xl p-6 sm:p-8 card-lift-coral grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-10 items-start">
                        <div className="lg:col-span-4 flex items-baseline gap-3">
                          <span className="text-xs tabular-nums text-coral font-semibold shrink-0">
                            {sub.num}
                          </span>
                          <h4 className="font-editorial text-lg sm:text-xl font-bold text-ink leading-snug">
                            {sub.title}
                          </h4>
                        </div>
                        <div className="lg:col-span-8 space-y-4 max-w-[66ch] text-base text-ink-soft">
                          {sub.paragraphs.map((para, idx) => (
                            <p key={idx}>{para}</p>
                          ))}
                        </div>
                      </article>
                    </Reveal>
                  ))}
                </div>
              </div>
            )}

            {(scienceFilter === 'all' || scienceFilter === 'immune') && (
              <div className={scienceFilter === 'all' ? 'mt-16' : 'mt-12'}>
                <h3 className="font-editorial text-2xl sm:text-[1.7rem] font-bold text-sky-ink flex items-center gap-2.5 pb-4 border-b border-sky-border">
                  <Shield aria-hidden="true" className="w-5 h-5 text-sky shrink-0" />
                  <span>{content.heartImmune.immuneTitle}</span>
                </h3>
                <div className="mt-5 space-y-4">
                  {content.heartImmune.immuneItems.map((sub) => (
                    <Reveal key={sub.num}>
                      <article className="bg-sheet border border-rule rounded-2xl p-6 sm:p-8 card-lift grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-10 items-start">
                        <div className="lg:col-span-4 flex items-baseline gap-3">
                          <span className="text-xs tabular-nums text-sky-ink font-semibold shrink-0">
                            {sub.num}
                          </span>
                          <h4 className="font-editorial text-lg sm:text-xl font-bold text-ink leading-snug">
                            {sub.title}
                          </h4>
                        </div>
                        <div className="lg:col-span-8 space-y-4 max-w-[66ch] text-base text-ink-soft">
                          {sub.paragraphs.map((para, idx) => (
                            <p key={idx}>{para}</p>
                          ))}
                        </div>
                      </article>
                    </Reveal>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>

        {/* 08. Podcast & Cortisol / Stress Response */}
        <PodcastSection lang={lang} data={content.podcast} />

        {/* 09. Survey QR Code */}
        <section
          id="survey"
          className="bg-paper border-t border-rule py-20 sm:py-28"
        >
          <div className="max-w-[940px] mx-auto px-5 sm:px-8">
            <Reveal>
              <div className="bg-sage-band border border-sage-border rounded-3xl p-8 sm:p-12 card-soft grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10 items-center">
                <div className="md:col-span-7">
                  <p className="text-xs font-semibold text-sage tabular-nums">
                    {content.survey.kicker}
                  </p>
                  <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-ink mt-2 leading-tight text-balance">
                    {content.survey.title}
                  </h2>
                  <p className="mt-4 text-base text-ink-soft max-w-[48ch]">
                    {content.survey.body}
                  </p>

                  <p className="mt-5 text-sm font-semibold text-ink max-w-[48ch]">
                    {content.survey.linkLabel}
                  </p>

                  <div className="mt-3 flex flex-wrap items-center gap-3">
                    <a
                      href={content.survey.linkUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-lift inline-flex items-center justify-center gap-2 min-h-10 px-5 py-2 bg-sage hover:bg-sage-hover text-sheet text-xs sm:text-sm font-semibold rounded-xl shadow-[0_8px_20px_-10px_rgba(58,125,108,0.65)] whitespace-nowrap shrink-0"
                    >
                      <span>{content.survey.linkText}</span>
                      <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                    </a>

                    {!qrFailed && (
                      <button
                        type="button"
                        onClick={() =>
                          setLightbox({
                            src: MEDIA.qr,
                            alt: content.survey.qrAlt,
                            caption: content.survey.scanLabel,
                            isQr: true,
                          })
                        }
                        className="btn-lift inline-flex items-center gap-2 min-h-10 px-4 py-2 bg-sheet border border-sage-border rounded-xl text-xs font-semibold text-sage hover:bg-sage-wash whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <Maximize2 className="w-3.5 h-3.5 shrink-0" />
                        <span>{content.survey.enlargeQr}</span>
                      </button>
                    )}
                  </div>
                </div>

                <div className="md:col-span-5 flex flex-col items-center">
                  <div className="bg-white border border-sage-border rounded-2xl p-5 w-56 h-56 sm:w-64 sm:h-64 flex items-center justify-center shadow-[0_10px_28px_-16px_rgba(35,70,61,0.25)]">
                    {qrFailed ? (
                      <div className="text-center text-ink-muted flex flex-col items-center gap-2">
                        <ImageOff className="w-6 h-6" />
                        <span className="text-xs">{content.ui.imageFallback}</span>
                      </div>
                    ) : (
                      <img
                        src={MEDIA.qr}
                        alt={content.survey.qrAlt}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        onError={() => setQrFailed(true)}
                        className="w-full h-full object-contain qr-crisp"
                      />
                    )}
                  </div>
                  <p className="mt-3 text-xs text-ink-muted text-center">
                    {content.survey.scanLabel}
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* 10. References (Very End) */}
        <section
          id="references"
          className="bg-stone-band border-t border-rule py-20 sm:py-28"
        >
          <div className="max-w-[1180px] mx-auto px-5 sm:px-8">
            <Reveal>
              <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-5 pb-6">
                <div>
                  <p className="text-xs font-semibold text-sage tabular-nums">
                    {content.references.kicker}
                  </p>
                  <div className="flex flex-wrap items-baseline gap-3 mt-2">
                    <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-ink leading-tight">
                      {content.references.title}
                    </h2>
                    <span className="text-xs text-ink-muted tabular-nums">
                      {content.references.countLabel(filteredRefs.length)}
                    </span>
                  </div>
                </div>

                <div
                  role="tablist"
                  aria-label={content.references.title}
                  className="inline-flex flex-wrap items-center gap-1 p-1 bg-sheet border border-rule rounded-xl self-start md:self-auto"
                >
                  {(
                    [
                      ['all', content.references.filterAll],
                      ['coping', content.references.filterCoping],
                      ['symptoms', content.references.filterSymptoms],
                      ['science', content.references.filterScience],
                    ] as const
                  ).map(([key, label]) => (
                    <button
                      key={key}
                      type="button"
                      role="tab"
                      aria-selected={refFilter === key}
                      onClick={() => setRefFilter(key)}
                      className={`min-h-9 px-3.5 text-xs font-semibold rounded-lg whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer ${
                        refFilter === key
                          ? 'bg-sage text-sheet shadow-xs'
                          : 'text-ink-muted hover:text-ink'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>

              <ol className="bg-sheet border border-rule rounded-3xl px-6 sm:px-8 divide-y divide-rule card-soft">
                {filteredRefs.map((ref, idx) => (
                  <li
                    key={ref.id}
                    className="py-5 grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-6 items-baseline"
                  >
                    <div className="md:col-span-2 flex items-baseline gap-2.5 text-xs text-ink-muted">
                      <span className="tabular-nums font-semibold text-sage">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>
                        {ref.groups
                          .map((g) => content.references.groupLabels[g])
                          .join(' / ')}
                      </span>
                    </div>

                    <div
                      dir="ltr"
                      className="md:col-span-10 text-left text-sm text-ink-soft leading-relaxed"
                    >
                      <p>
                        {ref.citation}
                        <em className="italic">{ref.italicPart}</em>
                        {ref.afterItalic ?? ''}
                      </p>
                      <a
                        href={ref.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-1 inline-flex items-center gap-1.5 text-xs text-sky-ink hover:text-sage underline underline-offset-4 decoration-sky-border hover:decoration-sage break-all transition-colors duration-150"
                      >
                        <span>{ref.url}</span>
                        <ExternalLink className="w-3 h-3 shrink-0" />
                      </a>
                    </div>
                  </li>
                ))}
              </ol>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="bg-stone-band border-t border-rule py-7">
        <div className="max-w-[1180px] mx-auto px-5 sm:px-8 flex items-center justify-between gap-4 text-xs text-ink-muted">
          <span className="font-editorial text-base text-ink font-bold">
            {content.brand}
          </span>
          <a
            href="#introduction"
            className="btn-lift inline-flex items-center gap-1.5 min-h-9 px-3.5 rounded-xl bg-sheet border border-rule text-ink-soft hover:text-sage hover:border-sage-border whitespace-nowrap shrink-0"
          >
            <span>{content.ui.backToTop}</span>
            <ArrowUp className="w-3.5 h-3.5 shrink-0" />
          </a>
        </div>
      </footer>

      <ImageLightbox
        image={lightbox}
        closeLabel={content.ui.closeLightbox}
        onClose={() => setLightbox(null)}
      />
    </div>
  );
}

export default App;
