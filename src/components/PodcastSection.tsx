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
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <h4 className="font-editorial text-xl sm:text-2xl font-bold text-ink leading-snug">
          {ch.title}
        </h4>
        <button
          type="button"
          onClick={() => jumpTo(ch.time)}
          aria-label={`${data.jumpToTopic}: ${ch.title} (${ch.timeLabel})`}
          className={`inline-flex items-center gap-1.5 min-h-9 px-3 rounded-md border text-xs tabular-nums transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
            active
              ? 'bg-sage text-sheet border-sage font-semibold'
              : 'bg-sheet text-sage border-rule hover:border-sage'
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
      className="bg-stone-band border-t border-rule py-20 sm:py-24"
    >
      <div className="max-w-[1160px] mx-auto px-5 sm:px-8">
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

        <div className="mt-12 divide-y divide-rule border-t border-b border-rule">
          <Reveal className="py-8 sm:py-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8">
              <div className="lg:col-span-3">
                <span className="text-xs text-ink-muted tabular-nums">01</span>
              </div>
              <div className="lg:col-span-9">
                {renderChapterHeader(0)}
                <p className="mt-4 text-base text-ink-soft max-w-[68ch]">
                  {data.definition.text}
                </p>
                <p className="mt-2 text-sm text-ink-muted max-w-[68ch]">
                  {data.definition.alsoKnown}
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal className="py-8 sm:py-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8">
              <div className="lg:col-span-3">
                <span className="text-xs text-ink-muted tabular-nums">02</span>
              </div>
              <div className="lg:col-span-9">
                {renderChapterHeader(1)}
                <p className="mt-4 text-base text-ink-soft max-w-[68ch]">
                  {data.adrenal.intro}
                </p>
                <AdrenalGlandDiagram data={data.adrenal} />
              </div>
            </div>
          </Reveal>

          <Reveal className="py-8 sm:py-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8">
              <div className="lg:col-span-3">
                <span className="text-xs text-ink-muted tabular-nums">03</span>
              </div>
              <div className="lg:col-span-9">
                {renderChapterHeader(2)}
                <p className="mt-4 text-base text-ink-soft max-w-[68ch]">
                  {data.hpa.intro}
                </p>
                <HpaAxisDiagram lang={lang} data={data.hpa} />
              </div>
            </div>
          </Reveal>

          <Reveal className="py-8 sm:py-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8">
              <div className="lg:col-span-3">
                <span className="text-xs text-ink-muted tabular-nums">04</span>
              </div>
              <div className="lg:col-span-9">
                {renderChapterHeader(3)}
                <div className="mt-5 grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
                  <div className="md:col-span-5 bg-sheet border border-rule rounded-lg p-5">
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
                    <p className="mt-2.5 text-ink-muted ltr:italic font-editorial text-base">
                      {data.synthesisCircadian.closingReflection}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal className="py-8 sm:py-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8">
              <div className="lg:col-span-3">
                <span className="text-xs text-ink-muted tabular-nums">05</span>
              </div>
              <div className="lg:col-span-9">
                {renderChapterHeader(4)}
                <p className="mt-4 text-base text-ink-soft max-w-[68ch]">
                  {data.triggers.intro}
                </p>
                <ol className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-px bg-rule border border-rule rounded-lg overflow-hidden">
                  {data.triggers.items.map((item, idx) => (
                    <li
                      key={item}
                      className="bg-sheet px-5 py-4 flex items-baseline gap-3 text-sm text-ink"
                    >
                      <span className="text-xs tabular-nums text-sage font-semibold shrink-0">
                        0{idx + 1}
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </Reveal>

          <Reveal className="py-8 sm:py-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8">
              <div className="lg:col-span-3">
                <span className="text-xs text-ink-muted tabular-nums">06</span>
              </div>
              <div className="lg:col-span-9">
                {renderChapterHeader(5)}
                <p className="mt-4 text-sm font-semibold text-sage">
                  {data.predator.question}
                </p>
                <p className="mt-2 text-base text-ink-soft max-w-[68ch]">
                  {data.predator.intro}
                </p>
                <p className="mt-3 text-sm text-ink-muted max-w-[68ch]">
                  {data.predator.scenario}
                </p>

                <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-x-8 divide-y divide-rule border-t border-b border-rule sm:divide-y-0">
                  {data.predator.actions.map((action, idx) => (
                    <div
                      key={action.title}
                      className={`py-4 sm:py-5 ${
                        idx >= 2 ? 'sm:border-t sm:border-rule' : ''
                      }`}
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

                <p className="mt-5 text-sm text-ink-soft bg-sheet border border-rule rounded-lg px-5 py-3.5 max-w-[68ch]">
                  {data.predator.normalNote}
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal className="py-8 sm:py-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8">
              <div className="lg:col-span-3">
                <span className="text-xs text-ink-muted tabular-nums">07</span>
              </div>
              <div className="lg:col-span-9">
                {renderChapterHeader(6)}
                <p className="mt-4 text-base text-ink-soft max-w-[68ch]">
                  {data.chronic.intro}
                </p>

                <ol className="mt-5 divide-y divide-rule border-t border-b border-rule">
                  {data.chronic.effects.map((effect, idx) => (
                    <li
                      key={effect.title}
                      className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-6 items-baseline"
                    >
                      <div className="sm:col-span-5 flex items-baseline gap-3">
                        <span className="text-xs tabular-nums text-sage font-semibold shrink-0">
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

                <div className="mt-6 bg-sand border border-sand-border rounded-lg px-5 py-4 max-w-[68ch]">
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
