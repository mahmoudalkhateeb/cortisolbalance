import { useEffect, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  ExternalLink,
  ImageOff,
  Info,
  Maximize2,
  Play,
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

type ScienceFilter = 'all' | 'heart' | 'immune';
type RefFilter = 'all' | 'coping' | 'symptoms' | 'science';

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
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:start-2 focus:z-50 focus:px-4 focus:py-2 focus:bg-sage focus:text-sheet focus:rounded-md text-sm"
      >
        {content.ui.skipToContent}
      </a>

      <Header lang={lang} onChangeLang={setLang} content={content} />

      <main className="flex-1">
        {/* 01. Introduction to Stress */}
        <section
          id="introduction"
          className="bg-paper pt-12 pb-16 sm:pt-16 sm:pb-24"
        >
          <div className="max-w-[1160px] mx-auto px-5 sm:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              <div className="lg:col-span-7">
                <p className="text-xs font-semibold text-sage tabular-nums">
                  {content.intro.kicker}
                </p>
                <h1 className="font-editorial text-[clamp(2.35rem,4.6vw,3.9rem)] font-bold text-ink mt-3 leading-[1.2] text-balance">
                  {content.intro.title}
                </h1>
                <p className="mt-3 text-base sm:text-lg text-ink-muted max-w-[54ch]">
                  {content.intro.subtitle}
                </p>

                <div className="mt-8 pt-8 border-t border-rule-strong space-y-5 max-w-[64ch]">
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

                <div className="mt-9 flex flex-wrap items-center gap-5">
                  <a
                    href="#simple-ways"
                    className="inline-flex items-center justify-center gap-2 min-h-11 px-6 py-2.5 bg-sage hover:bg-sage-hover text-sheet text-sm font-semibold rounded-md transition-colors duration-150 whitespace-nowrap shrink-0"
                  >
                    <span>{content.ui.readSimpleWays}</span>
                    <ArrowDown className="w-4 h-4 shrink-0" />
                  </a>

                  <a
                    href="#podcast"
                    className="inline-flex items-center gap-2 min-h-11 text-sm font-semibold text-ink-soft hover:text-sage border-b border-rule-strong hover:border-sage transition-colors duration-150 whitespace-nowrap shrink-0"
                  >
                    <Play className="w-3.5 h-3.5 shrink-0" />
                    <span>{content.ui.listenPodcast}</span>
                  </a>
                </div>
              </div>

              <aside
                aria-label={content.ui.contentsHeading}
                className="lg:col-span-5 lg:border-s lg:border-rule lg:ps-10"
              >
                <p className="text-xs font-semibold text-ink-muted pb-3 border-b border-rule-strong">
                  {content.ui.contentsHeading}
                </p>
                <ol className="divide-y divide-rule border-b border-rule">
                  {content.sections.map((section) => (
                    <li key={section.id}>
                      <a
                        href={`#${section.id}`}
                        className="group flex items-baseline gap-3.5 py-2.5 text-sm text-ink-soft hover:text-ink transition-colors duration-150"
                      >
                        <span className="text-xs tabular-nums text-sage font-semibold shrink-0 w-5">
                          {section.num}
                        </span>
                        <span className="group-hover:underline underline-offset-4 decoration-rule-strong">
                          {section.label}
                        </span>
                      </a>
                    </li>
                  ))}
                </ol>
              </aside>
            </div>
          </div>
        </section>

        {/* 02. Simple Ways to Deal with Stress */}
        <section
          id="simple-ways"
          className="bg-stone-band border-t border-rule py-20 sm:py-24"
        >
          <div className="max-w-[1160px] mx-auto px-5 sm:px-8">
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

            <div className="mt-10 divide-y divide-rule border-t border-b border-rule">
              {content.simpleWays.items.map((item) => (
                <Reveal key={item.num} className="py-8 sm:py-10">
                  <article className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-10 items-start">
                    <div className="lg:col-span-4 flex items-baseline gap-4">
                      <span className="font-editorial text-2xl sm:text-3xl font-bold text-sage tabular-nums shrink-0 leading-none">
                        {item.num}
                      </span>
                      <div>
                        <h3 className="font-editorial text-2xl font-bold text-ink leading-snug">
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
                        <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-px bg-rule border border-rule rounded-lg overflow-hidden max-w-[66ch]">
                          {item.highlights.map((h) => (
                            <li
                              key={h}
                              className="bg-sheet px-4 py-3 text-sm text-ink"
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
              ))}
            </div>

            <Reveal>
              <div className="mt-12 py-8 border-t border-b border-rule-strong max-w-3xl mx-auto text-center">
                <p className="text-base text-ink-soft leading-relaxed">
                  {content.simpleWays.closingText}
                </p>
                <p className="font-editorial text-2xl sm:text-3xl font-bold text-ink mt-4 text-balance">
                  {content.simpleWays.closingEmphasis}
                </p>
              </div>
            </Reveal>
          </div>
        </section>

        {/* 03. Physical Symptoms of Stress */}
        <section
          id="physical-symptoms"
          className="bg-paper border-t border-rule py-20 sm:py-24"
        >
          <div className="max-w-[1160px] mx-auto px-5 sm:px-8">
            <Reveal>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
                <div className="lg:col-span-4 lg:sticky lg:top-24">
                  <p className="text-xs font-semibold text-sage tabular-nums">
                    {content.physicalSymptoms.kicker}
                  </p>
                  <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-ink mt-2 leading-tight text-balance">
                    {content.physicalSymptoms.title}
                  </h2>
                  <p className="mt-4 text-base text-ink-soft">
                    {content.physicalSymptoms.intro}
                  </p>

                  <div className="mt-6 bg-sheet border border-rule rounded-lg p-5">
                    <p className="text-xs font-semibold text-sage">
                      {content.physicalSymptoms.exampleLabel}
                    </p>
                    <p className="mt-2 text-sm text-ink-soft leading-relaxed">
                      {content.physicalSymptoms.example}
                    </p>
                  </div>
                </div>

                <div className="lg:col-span-8">
                  <p className="text-sm font-semibold text-ink pb-3 border-b border-rule-strong">
                    {content.physicalSymptoms.listLead}
                  </p>

                  <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 border-b border-rule">
                    {content.physicalSymptoms.items.map((item, idx) => (
                      <div
                        key={item.title}
                        className={`py-6 ${
                          idx > 0 ? 'border-t border-rule' : ''
                        } ${idx === 1 ? 'sm:border-t-0' : ''}`}
                      >
                        <dt>
                          <span className="font-editorial text-xl font-bold text-ink block leading-snug">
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
                        </dt>
                        <dd className="mt-2.5 text-sm sm:text-[0.95rem] text-ink-soft leading-relaxed">
                          {item.body}
                        </dd>
                      </div>
                    ))}
                  </dl>

                  <div className="mt-8 bg-sand border border-sand-border rounded-lg p-5 sm:p-6 flex items-start gap-3">
                    <Info
                      aria-hidden="true"
                      className="w-5 h-5 text-sand-ink shrink-0 mt-0.5"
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
          className="bg-stone-band border-t border-rule py-20 sm:py-24"
        >
          <div className="max-w-[1160px] mx-auto px-5 sm:px-8">
            <Reveal>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
                <div className="lg:col-span-4 lg:sticky lg:top-24">
                  <p className="text-xs font-semibold text-sage tabular-nums">
                    {content.psychologicalSymptoms.kicker}
                  </p>
                  <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-ink mt-2 leading-tight text-balance">
                    {content.psychologicalSymptoms.title}
                  </h2>
                  <p className="mt-4 text-base text-ink-soft">
                    {content.psychologicalSymptoms.intro}
                  </p>

                  <div className="mt-6 bg-sheet border border-rule rounded-lg p-5">
                    <p className="text-xs font-semibold text-sage">
                      {content.psychologicalSymptoms.exampleLabel}
                    </p>
                    <p className="mt-2 text-sm text-ink-soft leading-relaxed">
                      {content.psychologicalSymptoms.example}
                    </p>
                  </div>

                  <div className="mt-4 bg-paper border border-rule rounded-lg p-5">
                    <p className="text-xs font-semibold text-sand-ink">
                      {content.psychologicalSymptoms.noteLabel}
                    </p>
                    <p className="mt-2 text-sm text-ink-soft leading-relaxed">
                      {content.psychologicalSymptoms.note}
                    </p>
                  </div>
                </div>

                <div className="lg:col-span-8">
                  <p className="text-sm font-semibold text-ink pb-3 border-b border-rule-strong">
                    {content.psychologicalSymptoms.listLead}
                  </p>
                  <dl className="divide-y divide-rule border-b border-rule">
                    {content.psychologicalSymptoms.items.map((item, idx) => (
                      <div
                        key={item.title}
                        className="py-5 sm:py-6 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-baseline"
                      >
                        <dt className="sm:col-span-5 flex items-baseline gap-3">
                          <span className="text-xs tabular-nums text-sage font-semibold shrink-0">
                            0{idx + 1}
                          </span>
                          <div>
                            <span className="font-editorial text-xl font-bold text-ink block leading-snug">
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
          className="bg-paper border-t border-rule py-20 sm:py-24"
        >
          <div className="max-w-[1160px] mx-auto px-5 sm:px-8">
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

              <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
                <ol className="lg:col-span-7 divide-y divide-rule border-t border-b border-rule">
                  {content.psychologicalSupport.benefits.map((benefit, idx) => (
                    <li
                      key={benefit.title}
                      className="py-5 flex items-baseline gap-4"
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
                  <div className="bg-sheet border border-rule rounded-lg p-6">
                    <h3 className="text-xs font-semibold text-sage">
                      {content.psychologicalSupport.sourcesLabel}
                    </h3>
                    <p className="mt-2 text-sm text-ink-soft">
                      {content.psychologicalSupport.sourcesIntro}
                    </p>
                    <ul className="mt-4 divide-y divide-rule border-t border-b border-rule">
                      {content.psychologicalSupport.sources.map((src) => (
                        <li
                          key={src}
                          className="py-2.5 text-sm font-semibold text-ink"
                        >
                          {src}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="bg-stone-band border border-rule rounded-lg p-6">
                    <p className="text-xs font-semibold text-sage">
                      {content.psychologicalSupport.exampleLabel}
                    </p>
                    <p className="mt-2 text-sm text-ink-soft leading-relaxed">
                      {content.psychologicalSupport.example}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-10 bg-sand border border-sand-border rounded-lg p-6 sm:p-8 text-center">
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
          className="bg-stone-band border-t border-rule py-20 sm:py-24"
        >
          <div className="max-w-[1160px] mx-auto px-5 sm:px-8">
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

              <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-rule border border-rule rounded-xl overflow-hidden">
                {content.universityStress.items.map((item, idx) => (
                  <article
                    key={item.title}
                    className="bg-sheet p-6 sm:p-7 flex flex-col"
                  >
                    <span className="text-xs tabular-nums text-sage font-semibold">
                      0{idx + 1}
                    </span>
                    <h3 className="font-editorial text-xl font-bold text-ink mt-2 leading-snug">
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
                ))}

                <div className="bg-sand p-6 sm:p-7 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2 text-sand-ink">
                      <Info aria-hidden="true" className="w-4 h-4 shrink-0" />
                      <span className="text-xs font-semibold">
                        {content.universityStress.noteLabel}
                      </span>
                    </div>
                    <p className="mt-3 text-sm text-ink leading-relaxed font-semibold">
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
          className="bg-paper border-t border-rule py-20 sm:py-24"
        >
          <div className="max-w-[1160px] mx-auto px-5 sm:px-8">
            <Reveal>
              <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 pb-8 border-b border-rule-strong">
                <div className="max-w-2xl">
                  <p className="text-xs font-semibold text-sage tabular-nums">
                    {content.heartImmune.kicker}
                  </p>
                  <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-ink mt-2 leading-tight text-balance">
                    {content.heartImmune.title}
                  </h2>
                </div>

                <div
                  role="tablist"
                  aria-label={content.heartImmune.title}
                  className="inline-flex items-center p-0.5 bg-stone-band border border-rule rounded-md self-start md:self-auto shrink-0"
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
                      className={`min-h-9 px-3.5 text-xs font-semibold rounded-[4px] whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer ${
                        scienceFilter === key
                          ? 'bg-sheet text-ink border border-rule'
                          : 'text-ink-muted hover:text-ink'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>
            </Reveal>

            {(scienceFilter === 'all' || scienceFilter === 'heart') && (
              <div className="mt-12">
                <h3 className="font-editorial text-2xl sm:text-[1.75rem] font-bold text-sage pb-4 border-b border-rule">
                  {content.heartImmune.heartTitle}
                </h3>
                <div className="divide-y divide-rule border-b border-rule">
                  {content.heartImmune.heartItems.map((sub) => (
                    <Reveal key={sub.num} className="py-8">
                      <article className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-10 items-start">
                        <div className="lg:col-span-4 flex items-baseline gap-3">
                          <span className="text-xs tabular-nums text-sage font-semibold shrink-0">
                            {sub.num}
                          </span>
                          <h4 className="font-editorial text-xl font-bold text-ink leading-snug">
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
                <h3 className="font-editorial text-2xl sm:text-[1.75rem] font-bold text-sage pb-4 border-b border-rule">
                  {content.heartImmune.immuneTitle}
                </h3>
                <div className="divide-y divide-rule border-b border-rule">
                  {content.heartImmune.immuneItems.map((sub) => (
                    <Reveal key={sub.num} className="py-8">
                      <article className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-10 items-start">
                        <div className="lg:col-span-4 flex items-baseline gap-3">
                          <span className="text-xs tabular-nums text-sage font-semibold shrink-0">
                            {sub.num}
                          </span>
                          <h4 className="font-editorial text-xl font-bold text-ink leading-snug">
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
          className="bg-paper border-t border-rule py-20 sm:py-24"
        >
          <div className="max-w-[920px] mx-auto px-5 sm:px-8">
            <Reveal>
              <div className="bg-sheet border border-rule rounded-xl p-8 sm:p-12 grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10 items-center">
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
                      className="mt-6 inline-flex items-center gap-2 min-h-10 px-4 py-2 border border-rule rounded-md text-xs font-semibold text-ink-soft hover:text-ink hover:bg-stone-band transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <Maximize2 className="w-3.5 h-3.5 shrink-0" />
                      <span>{content.survey.enlargeQr}</span>
                    </button>
                  )}
                </div>

                <div className="md:col-span-5 flex flex-col items-center">
                  <div className="bg-white border border-rule rounded-lg p-5 w-56 h-56 sm:w-64 sm:h-64 flex items-center justify-center">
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
          className="bg-stone-band border-t border-rule py-20 sm:py-24"
        >
          <div className="max-w-[1160px] mx-auto px-5 sm:px-8">
            <Reveal>
              <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-5 pb-6 border-b border-rule-strong">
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
                  className="inline-flex flex-wrap items-center gap-1 p-0.5 bg-paper border border-rule rounded-md self-start md:self-auto"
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
                      className={`min-h-9 px-3 text-xs font-semibold rounded-[4px] whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer ${
                        refFilter === key
                          ? 'bg-sage text-sheet'
                          : 'text-ink-muted hover:text-ink'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>

              <ol className="divide-y divide-rule border-b border-rule">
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

                    <div dir="ltr" className="md:col-span-10 text-left text-sm text-ink-soft leading-relaxed">
                      <p>
                        {ref.citation}
                        <em className="italic">{ref.italicPart}</em>
                        {ref.afterItalic ?? ''}
                      </p>
                      <a
                        href={ref.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-1 inline-flex items-center gap-1.5 text-xs text-sage hover:text-sage-hover underline underline-offset-4 decoration-rule-strong hover:decoration-sage break-all"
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

      <footer className="bg-stone-band border-t border-rule py-6">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8 flex items-center justify-between gap-4 text-xs text-ink-muted">
          <span className="font-editorial text-base text-ink font-bold">
            {content.brand}
          </span>
          <a
            href="#introduction"
            className="inline-flex items-center gap-1.5 min-h-9 text-ink-soft hover:text-sage transition-colors duration-150 whitespace-nowrap shrink-0"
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
