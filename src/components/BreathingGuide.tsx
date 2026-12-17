import { useEffect, useRef, useState } from 'react';
import { Pause, Play, RotateCcw } from 'lucide-react';
import type { SiteContent } from '../data/content';

interface BreathingGuideProps {
  labels: SiteContent['simpleWays']['breathing'];
}

const INHALE_SEC = 4;
const EXHALE_SEC = 6;
const CYCLE_SEC = INHALE_SEC + EXHALE_SEC;
const DURATION_OPTIONS = [3, 4, 5] as const;

type Phase = 'ready' | 'inhale' | 'exhale' | 'completed';

function formatClock(totalSeconds: number) {
  const clamped = Math.max(0, Math.ceil(totalSeconds));
  const m = Math.floor(clamped / 60);
  const s = clamped % 60;
  return `${m}:${String(s).padStart(2, '0')}`;
}

export function BreathingGuide({ labels }: BreathingGuideProps) {
  const [durationMin, setDurationMin] = useState<(typeof DURATION_OPTIONS)[number]>(3);
  const [running, setRunning] = useState(false);
  const [elapsedSec, setElapsedSec] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  const outerRingRef = useRef<SVGCircleElement>(null);
  const innerRingRef = useRef<SVGCircleElement>(null);
  const barFillRef = useRef<HTMLDivElement>(null);
  const elapsedRef = useRef(0);
  const lastFrameRef = useRef<number | null>(null);
  const lastUiTickRef = useRef(-1);

  const totalSec = durationMin * 60;

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const apply = () => setReducedMotion(mq.matches);
    apply();
    mq.addEventListener('change', apply);
    return () => mq.removeEventListener('change', apply);
  }, []);

  const applyVisuals = (sec: number, isDone: boolean) => {
    let level = 0;
    if (!isDone && sec > 0) {
      const inCycle = sec % CYCLE_SEC;
      if (inCycle < INHALE_SEC) {
        const t = inCycle / INHALE_SEC;
        level = 0.5 - 0.5 * Math.cos(Math.PI * t);
      } else {
        const t = (inCycle - INHALE_SEC) / EXHALE_SEC;
        level = 0.5 + 0.5 * Math.cos(Math.PI * t);
      }
    }

    if (outerRingRef.current) {
      const scaleOuter = reducedMotion ? 1 : 0.72 + level * 0.28;
      outerRingRef.current.style.transform = `scale(${scaleOuter})`;
      outerRingRef.current.style.opacity = `${0.22 + level * 0.26}`;
    }
    if (innerRingRef.current) {
      const scaleInner = reducedMotion ? 1 : 0.66 + level * 0.34;
      innerRingRef.current.style.transform = `scale(${scaleInner})`;
    }
    if (barFillRef.current) {
      barFillRef.current.style.transform = `scaleX(${Math.max(0.02, level)})`;
    }
  };

  useEffect(() => {
    applyVisuals(elapsedRef.current, elapsedRef.current >= totalSec);
  }, [reducedMotion, totalSec]);

  useEffect(() => {
    if (!running) {
      lastFrameRef.current = null;
      return;
    }

    let rafId = 0;
    const step = (now: number) => {
      if (lastFrameRef.current === null) {
        lastFrameRef.current = now;
      }
      const dt = (now - lastFrameRef.current) / 1000;
      lastFrameRef.current = now;

      const next = Math.min(totalSec, elapsedRef.current + dt);
      elapsedRef.current = next;
      const done = next >= totalSec;
      applyVisuals(next, done);

      const quarterTick = Math.floor(next * 4);
      if (quarterTick !== lastUiTickRef.current || done) {
        lastUiTickRef.current = quarterTick;
        setElapsedSec(next);
      }

      if (done) {
        setRunning(false);
        return;
      }
      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [running, totalSec, reducedMotion]);

  const isCompleted = elapsedSec >= totalSec && totalSec > 0;
  let phase: Phase = 'ready';
  let countDisplay = 0;

  if (isCompleted) {
    phase = 'completed';
  } else if (running || elapsedSec > 0) {
    const inCycle = elapsedSec % CYCLE_SEC;
    if (inCycle < INHALE_SEC) {
      phase = 'inhale';
      countDisplay = Math.min(INHALE_SEC, Math.floor(inCycle) + 1);
    } else {
      phase = 'exhale';
      countDisplay = Math.min(EXHALE_SEC, Math.floor(inCycle - INHALE_SEC) + 1);
    }
  }

  const cycleNumber = Math.min(
    Math.ceil(totalSec / CYCLE_SEC),
    Math.floor(elapsedSec / CYCLE_SEC) + 1
  );
  const totalCycles = Math.ceil(totalSec / CYCLE_SEC);

  const phaseText =
    phase === 'inhale'
      ? labels.inhale
      : phase === 'exhale'
        ? labels.exhale
        : phase === 'completed'
          ? labels.completed
          : labels.ready;

  const handleToggle = () => {
    if (isCompleted) {
      elapsedRef.current = 0;
      lastUiTickRef.current = -1;
      setElapsedSec(0);
      applyVisuals(0, false);
      setRunning(true);
      return;
    }
    setRunning((prev) => !prev);
  };

  const handleReset = () => {
    setRunning(false);
    elapsedRef.current = 0;
    lastUiTickRef.current = -1;
    setElapsedSec(0);
    applyVisuals(0, false);
  };

  const handleDurationChange = (min: (typeof DURATION_OPTIONS)[number]) => {
    setDurationMin(min);
    if (elapsedRef.current >= min * 60) {
      setRunning(false);
      elapsedRef.current = 0;
      lastUiTickRef.current = -1;
      setElapsedSec(0);
      applyVisuals(0, false);
    }
  };

  const primaryLabel = running
    ? labels.pause
    : elapsedSec > 0 && !isCompleted
      ? labels.resume
      : labels.start;

  return (
    <div className="mt-6 bg-sheet border border-rule rounded-lg p-5 sm:p-6">
      <div className="flex flex-col sm:flex-row sm:items-center gap-6">
        <div className="relative w-32 h-32 shrink-0 mx-auto sm:mx-0 flex items-center justify-center">
          <svg
            viewBox="0 0 140 140"
            className="w-full h-full"
            aria-hidden="true"
          >
            <circle
              cx="70"
              cy="70"
              r="64"
              fill="none"
              stroke="#DDD7CB"
              strokeWidth="1"
            />
            <circle
              ref={outerRingRef}
              cx="70"
              cy="70"
              r="60"
              fill="#2E5B57"
              className="breathing-ring opacity-20 will-change-transform"
            />
            <circle
              ref={innerRingRef}
              cx="70"
              cy="70"
              r="46"
              fill="#E3ECEA"
              stroke="#2E5B57"
              strokeWidth="1.5"
              className="breathing-ring will-change-transform"
            />
          </svg>
          <div
            aria-live="polite"
            className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none"
          >
            {phase === 'inhale' || phase === 'exhale' ? (
              <>
                <span className="font-editorial text-3xl font-bold text-ink tabular-nums leading-none">
                  {countDisplay}
                </span>
                <span className="text-[11px] text-ink-muted tabular-nums mt-1">
                  / {phase === 'inhale' ? INHALE_SEC : EXHALE_SEC} {labels.seconds}
                </span>
              </>
            ) : (
              <span className="font-editorial text-lg font-bold text-sage tabular-nums">
                4 : 6
              </span>
            )}
          </div>
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h4 className="text-sm font-semibold text-ink">{labels.title}</h4>
            <span className="text-xs text-ink-muted tabular-nums">
              {labels.paceSummary}
            </span>
          </div>

          <p className="font-editorial text-2xl text-sage font-bold mt-2 leading-snug">
            {phaseText}
          </p>

          <div
            dir="ltr"
            aria-hidden="true"
            className="mt-3 h-1 w-full bg-stone-band rounded-full overflow-hidden"
          >
            <div
              ref={barFillRef}
              className="h-full w-full bg-sage origin-left scale-x-[0.02] will-change-transform"
            />
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-ink-muted tabular-nums">
            <span>
              {labels.remainingLabel}:{' '}
              <strong className="font-semibold text-ink">
                {formatClock(totalSec - elapsedSec)}
              </strong>
            </span>
            <span aria-hidden="true">·</span>
            <span>
              {labels.cycleLabel}:{' '}
              <strong className="font-semibold text-ink">
                {cycleNumber} / {totalCycles}
              </strong>
            </span>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleToggle}
              className="inline-flex items-center justify-center gap-2 min-h-10 px-5 py-2 bg-sage hover:bg-sage-hover text-sheet text-sm font-semibold rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
            >
              {running ? (
                <Pause className="w-4 h-4 shrink-0" />
              ) : (
                <Play className="w-4 h-4 shrink-0" />
              )}
              <span>{primaryLabel}</span>
            </button>

            <button
              type="button"
              onClick={handleReset}
              disabled={elapsedSec === 0 && !running}
              className="inline-flex items-center justify-center gap-1.5 min-h-10 px-4 py-2 border border-rule text-ink-soft hover:text-ink hover:bg-stone-band disabled:opacity-45 disabled:pointer-events-none text-sm rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4 shrink-0" />
              <span>{labels.reset}</span>
            </button>

            <div
              role="group"
              aria-label={labels.durationLabel}
              className="inline-flex items-center gap-1 p-0.5 bg-stone-band border border-rule rounded-md"
            >
              {DURATION_OPTIONS.map((min) => (
                <button
                  key={min}
                  type="button"
                  aria-pressed={durationMin === min}
                  onClick={() => handleDurationChange(min)}
                  className={`min-h-8 px-2.5 text-xs tabular-nums rounded-[4px] whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer ${
                    durationMin === min
                      ? 'bg-sheet text-ink font-semibold border border-rule'
                      : 'text-ink-muted hover:text-ink'
                  }`}
                >
                  {min} {labels.minutesShort}
                </button>
              ))}
            </div>
          </div>

          <p className="mt-3 text-xs text-ink-muted">{labels.gentleNote}</p>
        </div>
      </div>
    </div>
  );
}
