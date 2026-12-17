import { useState } from 'react';
import { ArrowDown, ArrowLeft, ArrowRight } from 'lucide-react';
import type { Lang, SiteContent } from '../data/content';

export function AdrenalGlandDiagram({
  data,
}: {
  data: SiteContent['podcast']['adrenal'];
}) {
  return (
    <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-4">
      <div className="bg-paper border border-sky-border rounded-2xl p-5 sm:p-6">
        <p className="text-xs font-semibold text-sky-ink" dir="ltr">
          {data.medullaSub}
        </p>
        <h5 className="font-editorial text-lg sm:text-xl font-bold text-ink mt-1">
          {data.medullaTitle}
        </h5>
        <p className="text-sm text-ink-soft mt-2.5 leading-relaxed">
          {data.medullaBody}
        </p>
      </div>

      <div className="bg-paper border border-sage-border rounded-2xl p-5 sm:p-6">
        <p className="text-xs font-semibold text-sage" dir="ltr">
          {data.cortexSub}
        </p>
        <h5 className="font-editorial text-lg sm:text-xl font-bold text-ink mt-1">
          {data.cortexTitle}
        </h5>
        <p className="text-sm text-ink-soft mt-2.5 leading-relaxed">
          {data.cortexBody}
        </p>

        <div className="mt-4 pt-4 border-t border-rule">
          <p className="text-xs text-ink-muted mb-2.5">{data.zonesLabel}</p>
          <ol className="divide-y divide-rule border border-rule rounded-xl overflow-hidden text-xs">
            {data.zones.map((zone, idx) => (
              <li
                key={zone}
                className={`px-3.5 py-2.5 flex items-center justify-between gap-3 ${
                  idx === 1
                    ? 'bg-sage-wash text-sage font-semibold'
                    : 'bg-sheet text-ink-soft'
                }`}
              >
                <span>{zone}</span>
                <span className="tabular-nums text-ink-muted">{idx + 1} / 3</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}

const STEP_STYLES = [
  {
    active: 'bg-sage-wash border-sage text-ink',
    role: 'text-sage',
    arrow: 'text-sage',
  },
  {
    active: 'bg-sky-wash border-sky text-ink',
    role: 'text-sky-ink',
    arrow: 'text-sky',
  },
  {
    active: 'bg-sand border-coral text-ink',
    role: 'text-sand-ink',
    arrow: 'text-coral',
  },
] as const;

export function HpaAxisDiagram({
  lang,
  data,
}: {
  lang: Lang;
  data: SiteContent['podcast']['hpa'];
}) {
  const [selectedId, setSelectedId] = useState(data.steps[0].id);
  const activeIndex = Math.max(
    0,
    data.steps.findIndex((s) => s.id === selectedId)
  );
  const activeStep = data.steps[activeIndex];
  const ArrowIcon = lang === 'ar' ? ArrowLeft : ArrowRight;

  return (
    <div className="mt-5 bg-paper border border-rule rounded-2xl p-5 sm:p-6">
      <div className="flex flex-col md:flex-row md:items-stretch gap-3">
        {data.steps.map((step, index) => {
          const isSelected = step.id === activeStep.id;
          const style = STEP_STYLES[index] ?? STEP_STYLES[0];
          return (
            <div key={step.id} className="contents">
              <button
                type="button"
                aria-pressed={isSelected}
                onClick={() => setSelectedId(step.id)}
                className={`btn-lift flex-1 text-start p-4 rounded-xl border cursor-pointer ${
                  isSelected
                    ? style.active
                    : 'bg-sheet border-rule text-ink-soft hover:border-rule-strong hover:text-ink'
                }`}
              >
                <div className="flex items-baseline justify-between gap-2">
                  <span className="text-xs tabular-nums text-ink-muted">
                    0{index + 1}
                  </span>
                  <span className={`text-xs font-semibold ${style.role}`}>
                    {step.roleShort}
                  </span>
                </div>
                <p className="font-editorial text-lg font-bold text-ink mt-1.5 leading-snug">
                  {step.organ}
                </p>
                {lang === 'ar' && (
                  <p className="text-xs text-ink-muted mt-0.5" dir="ltr">
                    {step.organEn}
                  </p>
                )}
              </button>

              {index < data.steps.length - 1 ? (
                <div className="flex md:flex-col items-center justify-center gap-1 py-1 md:py-0 md:px-1 shrink-0">
                  <span
                    dir="ltr"
                    className={`text-xs font-semibold tabular-nums ${style.role}`}
                  >
                    {step.hormone}
                  </span>
                  <ArrowIcon className={`hidden md:block w-4 h-4 ${style.arrow}`} />
                  <ArrowDown className={`md:hidden w-4 h-4 ${style.arrow}`} />
                </div>
              ) : (
                <div className="flex md:flex-col items-center justify-center gap-1 py-1 md:py-0 md:px-2 shrink-0">
                  <ArrowIcon className={`hidden md:block w-4 h-4 ${style.arrow}`} />
                  <ArrowDown className={`md:hidden w-4 h-4 ${style.arrow}`} />
                  <span
                    dir="ltr"
                    className="text-xs font-semibold text-sand-ink border-b-2 border-coral pb-0.5"
                  >
                    {step.hormone}
                  </span>
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="mt-4 pt-4 border-t border-rule flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2">
        <p className="text-sm text-ink-soft leading-relaxed">{activeStep.detail}</p>
        <span
          dir="ltr"
          className={`text-xs font-semibold shrink-0 ${
            (STEP_STYLES[activeIndex] ?? STEP_STYLES[0]).role
          }`}
        >
          {activeStep.hormone}
        </span>
      </div>

      <p className="mt-3 text-xs text-ink-muted">{data.summary}</p>
    </div>
  );
}

export function CircadianRhythmChart({
  data,
}: {
  data: SiteContent['podcast']['synthesisCircadian'];
}) {
  return (
    <div className="mt-4 bg-paper border border-rule rounded-2xl p-5">
      <div className="flex items-baseline justify-between gap-4 text-xs text-ink-muted mb-2.5">
        <span>
          <strong className="font-semibold text-sage">{data.morningLabel}</strong> ·{' '}
          {data.morningNote}
        </span>
        <span>
          <strong className="font-semibold text-sky-ink">{data.nightLabel}</strong> ·{' '}
          {data.nightNote}
        </span>
      </div>

      <svg
        viewBox="0 0 600 130"
        className="w-full h-auto block rtl:-scale-x-100"
        role="img"
        aria-label={`${data.circadianTitle}: ${data.morningLabel} ${data.morningNote}, ${data.nightLabel} ${data.nightNote}`}
      >
        <defs>
          <linearGradient id="cortisolStroke" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#3A7D6C" />
            <stop offset="55%" stopColor="#4E7E94" />
            <stop offset="100%" stopColor="#4E7E94" />
          </linearGradient>
          <linearGradient id="cortisolArea" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#3A7D6C" stopOpacity="0.22" />
            <stop offset="65%" stopColor="#4E7E94" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#4E7E94" stopOpacity="0.01" />
          </linearGradient>
        </defs>

        <line x1="20" y1="24" x2="580" y2="24" stroke="#E7E0D4" strokeWidth="1" strokeDasharray="3 4" />
        <line x1="20" y1="68" x2="580" y2="68" stroke="#E7E0D4" strokeWidth="1" strokeDasharray="3 4" />
        <line x1="20" y1="110" x2="580" y2="110" stroke="#D5CBBB" strokeWidth="1" />

        <path
          d="M 24 38 C 68 18, 128 20, 190 42 C 290 74, 395 92, 495 100 C 530 103, 558 102, 576 100 L 576 110 L 24 110 Z"
          fill="url(#cortisolArea)"
        />
        <path
          d="M 24 38 C 68 18, 128 20, 190 42 C 290 74, 395 92, 495 100 C 530 103, 558 102, 576 100"
          fill="none"
          stroke="url(#cortisolStroke)"
          strokeWidth="2.5"
          strokeLinecap="round"
        />

        <circle cx="102" cy="24" r="5" fill="#D47A5A" stroke="#FBF8F3" strokeWidth="2" />
        <circle cx="515" cy="101" r="5" fill="#4E7E94" stroke="#FBF8F3" strokeWidth="2" />
      </svg>

      <p className="text-center text-xs text-ink-muted mt-2">{data.dayLabel}</p>
    </div>
  );
}
