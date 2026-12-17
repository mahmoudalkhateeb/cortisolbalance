import { useRef, useState } from 'react';
import { Play } from 'lucide-react';
import type { Lang, SiteContent } from '../data/content';
import {
  AdrenalGlandDiagram,
  CircadianRhythmChart,
  HpaAxisDiagram,
} from './CortisolDiagrams';
import { PodcastPlayer, type PodcastPlayerHandle } from './PodcastPlayer';
import { Reveal } from './Reveal';

interface PodcastSectionProps {
  lang: Lang;
  data: SiteContent['podcast'];
}

export function PodcastSection({ lang, data }: PodcastSectionProps) {
  const playerRef = useRef<PodcastPlayerHandle>(null);
  const [activeChapterId, setActiveChapterId] = useState(data.chapters[0].id);
  const [isPlaying, setIsPlaying] = useState(false);

  const handleTimeChange = (seconds: number, playing: boolean) => {
    setIsPlaying(playing);
    let current = data.chapters[0].id;
    for (const ch of data.chapters) {
      if (seconds >= ch.time - 0.25) {
        current = ch.id;
      }
    }
    setActiveChapterId(current);
  };

  const jumpTo = (seconds: number) => {
    playerRef.current?.seekAndPlay(seconds);
  };

  const renderChapterHeader = (index: number) => {
    const ch = data.chapters[index];
    const active = activeChapterId === ch.id && isPlaying;
    return (
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h4 className="font-editorial text-xl sm:text-[1.4rem] font-bold text-ink leading-snug">
          {ch.title}
        </h4>
        <button
          type="button"
          onClick={() => jumpTo(ch.time)}
          aria-label={`${data.jumpToTopic}: ${ch.title} (${ch.timeLabel})`}
          className={`btn-lift inline-flex items-center gap-1.5 min-h-9 px-3.5 rounded-xl border text-xs tabular-nums font-semibold whitespace-nowrap shrink-0 cursor-pointer ${
            active
              ? 'bg-sage text-sheet border-sage shadow-xs'
              : 'bg-sage-band/70 text-sage border-sage-border hover:bg-sage-wash'
          }`}
        >
          <Play className="w-3 h-3 shrink-0" />
          <span dir="ltr">{ch.timeLabel}</span>
        </button>
      </div>
    );
  };

  return (
    <section
      id="podcast"
      className="bg-stone-band border-t border-rule py-20 sm:py-28"
    >
      <div className="max-w-[1180px] mx-auto px-5 sm:px-8">
        <Reveal>
          <div className="max-w-3xl">
            <p className="text-xs text-sage font-semibold tabular-nums">
              {data.kicker}
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-ink mt-2 leading-tight text-balance">
              {data.title}
            </h2>
          </div>

          <div className="mt-8">
            <PodcastPlayer
              ref={playerRef}
              labels={data}
              onTimeChange={handleTimeChange}
            />
          </div>
        </Reveal>

        <div className="mt-10 space-y-5">
          <Reveal>
            <div className="bg-sheet border border-rule rounded-2xl p-6 sm:p-8 card-soft grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8">
              <div className="lg:col-span-2">
                <span className="font-editorial text-xl font-bold text-sage tabular-nums">
                  01
                </span>
              </div>
              <div className="lg:col-span-10">
                {renderChapterHeader(0)}
                <p className="mt-3.5 text-base text-ink-soft max-w-[68ch]">
                  {data.definition.text}
                </p>
                <p className="mt-2 text-sm text-ink-muted max-w-[68ch]">
                  {data.definition.alsoKnown}
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal>
            <div className="bg-sheet border border-rule rounded-2xl p-6 sm:p-8 card-soft grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8">
              <div className="lg:col-span-2">
                <span className="font-editorial text-xl font-bold text-sky tabular-nums">
                  02
                </span>
              </div>
              <div className="lg:col-span-10">
                {renderChapterHeader(1)}
                <p className="mt-3.5 text-base text-ink-soft max-w-[68ch]">
                  {data.adrenal.intro}
                </p>
                <AdrenalGlandDiagram data={data.adrenal} />
              </div>
            </div>
          </Reveal>

          <Reveal>
            <div className="bg-sheet border border-rule rounded-2xl p-6 sm:p-8 card-soft grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8">
              <div className="lg:col-span-2">
                <span className="font-editorial text-xl font-bold text-sage tabular-nums">
                  03
                </span>
              </div>
              <div className="lg:col-span-10">
                {renderChapterHeader(2)}
                <p className="mt-3.5 text-base text-ink-soft max-w-[68ch]">
                  {data.hpa.intro}
                </p>
                <HpaAxisDiagram lang={lang} data={data.hpa} />
              </div>
            </div>
          </Reveal>

          <Reveal>
            <div className="bg-sheet border border-rule rounded-2xl p-6 sm:p-8 card-soft grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8">
              <div className="lg:col-span-2">
                <span className="font-editorial text-xl font-bold text-sky tabular-nums">
                  04
                </span>
              </div>
              <div className="lg:col-span-10">
                {renderChapterHeader(3)}
                <div className="mt-5 grid grid-cols-1 md:grid-cols-12 gap-5 items-start">
                  <div className="md:col-span-5 bg-sage-band/70 border border-sage-border rounded-2xl p-5">
                    <h5 className="text-sm font-semibold text-ink">
                      {data.synthesisCircadian.synthesisTitle}
                    </h5>
                    <p className="mt-2 text-sm text-ink-soft leading-relaxed">
                      {data.synthesisCircadian.synthesisBody}
                    </p>
                  </div>
                  <div className="md:col-span-7">
                    <h5 className="text-sm font-semibold text-ink">
                      {data.synthesisCircadian.circadianTitle}
                    </h5>
                    <p className="mt-2 text-sm text-ink-soft leading-relaxed">
                      {data.synthesisCircadian.circadianBody}
                    </p>
                    <CircadianRhythmChart data={data.synthesisCircadian} />
                    <p className="mt-2.5 text-ink-muted ltr:italic font-editorial text-sm">
                      {data.synthesisCircadian.closingReflection}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal>
            <div className="bg-sheet border border-rule rounded-2xl p-6 sm:p-8 card-soft grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8">
              <div className="lg:col-span-2">
                <span className="font-editorial text-xl font-bold text-coral tabular-nums">
                  05
                </span>
              </div>
              <div className="lg:col-span-10">
                {renderChapterHeader(4)}
                <p className="mt-3.5 text-base text-ink-soft max-w-[68ch]">
                  {data.triggers.intro}
                </p>
                <ol className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {data.triggers.items.map((item, idx) => (
                    <li
                      key={item}
                      className="bg-paper border border-rule rounded-xl px-4 py-3.5 flex items-baseline gap-3 text-sm text-ink"
                    >
                      <span className="text-xs tabular-nums text-sand-ink font-semibold shrink-0">
                        0{idx + 1}
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </Reveal>

          <Reveal>
            <div className="bg-sheet border border-rule rounded-2xl p-6 sm:p-8 card-soft grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8">
              <div className="lg:col-span-2">
                <span className="font-editorial text-xl font-bold text-sage tabular-nums">
                  06
                </span>
              </div>
              <div className="lg:col-span-10">
                {renderChapterHeader(5)}
                <p className="mt-3.5 text-sm font-semibold text-sage">
                  {data.predator.question}
                </p>
                <p className="mt-2 text-base text-ink-soft max-w-[68ch]">
                  {data.predator.intro}
                </p>
                <p className="mt-2.5 text-sm text-ink-muted max-w-[68ch]">
                  {data.predator.scenario}
                </p>

                <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {data.predator.actions.map((action) => (
                    <div
                      key={action.title}
                      className="bg-paper border border-rule rounded-xl p-4 sm:p-5"
                    >
                      <h5 className="text-sm font-semibold text-ink">
                        {action.title}
                      </h5>
                      <p className="mt-1.5 text-sm text-ink-soft leading-relaxed">
                        {action.body}
                      </p>
                    </div>
                  ))}
                </div>

                <p className="mt-5 text-sm text-ink-soft bg-sage-band/70 border border-sage-border rounded-xl px-5 py-3.5 max-w-[68ch]">
                  {data.predator.normalNote}
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal>
            <div className="bg-sheet border border-rule rounded-2xl p-6 sm:p-8 card-soft grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8">
              <div className="lg:col-span-2">
                <span className="font-editorial text-xl font-bold text-coral tabular-nums">
                  07
                </span>
              </div>
              <div className="lg:col-span-10">
                {renderChapterHeader(6)}
                <p className="mt-3.5 text-base text-ink-soft max-w-[68ch]">
                  {data.chronic.intro}
                </p>

                <ol className="mt-5 divide-y divide-rule border-t border-b border-rule">
                  {data.chronic.effects.map((effect, idx) => (
                    <li
                      key={effect.title}
                      className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-6 items-baseline"
                    >
                      <div className="sm:col-span-5 flex items-baseline gap-3">
                        <span className="text-xs tabular-nums text-sand-ink font-semibold shrink-0">
                          {idx + 1}.
                        </span>
                        <span className="text-sm font-semibold text-ink">
                          {effect.title}
                        </span>
                      </div>
                      <p className="sm:col-span-7 text-sm text-ink-soft leading-relaxed">
                        {effect.body}
                      </p>
                    </li>
                  ))}
                </ol>

                <div className="mt-6 bg-sand border border-sand-border rounded-2xl px-5 py-4 max-w-[68ch]">
                  <p className="text-sm text-ink leading-relaxed">
                    {data.chronic.closing}
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
