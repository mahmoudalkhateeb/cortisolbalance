import {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
} from 'react';
import {
  Pause,
  Play,
  RotateCcw,
  RotateCw,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { MEDIA, type SiteContent } from '../data/content';

export interface PodcastPlayerHandle {
  seekAndPlay: (seconds: number) => void;
}

interface PodcastPlayerProps {
  labels: SiteContent['podcast'];
  onTimeChange?: (seconds: number, playing: boolean) => void;
}

const RATES = [0.75, 1, 1.25, 1.5, 2] as const;
const FALLBACK_DURATION = 382; // 06:22

function formatTime(sec: number) {
  if (!Number.isFinite(sec) || sec < 0) return '00:00';
  const total = Math.floor(sec);
  const m = Math.floor(total / 60);
  const s = total % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export const PodcastPlayer = forwardRef<PodcastPlayerHandle, PodcastPlayerProps>(
  function PodcastPlayer({ labels, onTimeChange }, ref) {
    const audioRef = useRef<HTMLAudioElement>(null);
    const scrubberFillRef = useRef<HTMLDivElement>(null);
    const volumeFillRef = useRef<HTMLDivElement>(null);
    const [playing, setPlaying] = useState(false);
    const [currentTime, setCurrentTime] = useState(0);
    const [duration, setDuration] = useState(FALLBACK_DURATION);
    const [rate, setRate] = useState<(typeof RATES)[number]>(1);
    const [volume, setVolume] = useState(1);
    const [muted, setMuted] = useState(false);
    const [hasError, setHasError] = useState(false);

    useImperativeHandle(ref, () => ({
      seekAndPlay: (seconds: number) => {
        const audio = audioRef.current;
        if (!audio) return;
        setHasError(false);
        const target = Math.max(0, Math.min(audio.duration || duration, seconds));
        audio.currentTime = target;
        setCurrentTime(target);
        onTimeChange?.(target, true);
        audio.play().catch(() => {
          setPlaying(false);
        });
      },
    }));

    useEffect(() => {
      const ratio = duration > 0 ? Math.min(1, Math.max(0, currentTime / duration)) : 0;
      if (scrubberFillRef.current) {
        scrubberFillRef.current.style.transform = `scaleX(${ratio})`;
      }
    }, [currentTime, duration]);

    useEffect(() => {
      const level = muted ? 0 : volume;
      if (volumeFillRef.current) {
        volumeFillRef.current.style.transform = `scaleX(${level})`;
      }
    }, [muted, volume]);

    const togglePlay = () => {
      const audio = audioRef.current;
      if (!audio) return;
      setHasError(false);
      if (audio.paused) {
        audio.play().catch(() => {
          setPlaying(false);
          setHasError(true);
        });
      } else {
        audio.pause();
      }
    };

    const skipBy = (delta: number) => {
      const audio = audioRef.current;
      if (!audio) return;
      const max = Number.isFinite(audio.duration) ? audio.duration : duration;
      const next = Math.max(0, Math.min(max, audio.currentTime + delta));
      audio.currentTime = next;
      setCurrentTime(next);
      onTimeChange?.(next, !audio.paused);
    };

    const handleSeek = (value: number) => {
      const audio = audioRef.current;
      if (!audio) return;
      audio.currentTime = value;
      setCurrentTime(value);
      onTimeChange?.(value, !audio.paused);
    };

    const handleRateCycle = () => {
      const idx = RATES.indexOf(rate);
      const nextRate = RATES[(idx + 1) % RATES.length];
      setRate(nextRate);
      if (audioRef.current) {
        audioRef.current.playbackRate = nextRate;
      }
    };

    const handleVolume = (value: number) => {
      setVolume(value);
      setMuted(value === 0);
      if (audioRef.current) {
        audioRef.current.volume = value;
        audioRef.current.muted = value === 0;
      }
    };

    const toggleMute = () => {
      const audio = audioRef.current;
      if (!audio) return;
      const nextMuted = !muted;
      setMuted(nextMuted);
      audio.muted = nextMuted;
      if (!nextMuted && volume === 0) {
        setVolume(0.75);
        audio.volume = 0.75;
      }
    };

    let activeChapter = labels.chapters[0];
    for (const ch of labels.chapters) {
      if (currentTime >= ch.time - 0.25) {
        activeChapter = ch;
      }
    }

    return (
      <div className="player-surface text-paper border border-sage-deep-rule rounded-3xl p-6 sm:p-9 shadow-[0_18px_40px_-24px_rgba(35,70,61,0.45)]">
        <audio
          ref={audioRef}
          src={MEDIA.podcast}
          preload="metadata"
          onLoadedMetadata={(e) => {
            const d = e.currentTarget.duration;
            if (Number.isFinite(d) && d > 0) setDuration(d);
          }}
          onTimeUpdate={(e) => {
            const t = e.currentTarget.currentTime;
            setCurrentTime(t);
            onTimeChange?.(t, !e.currentTarget.paused);
          }}
          onPlay={() => {
            setPlaying(true);
            onTimeChange?.(audioRef.current?.currentTime ?? 0, true);
          }}
          onPause={() => {
            setPlaying(false);
            onTimeChange?.(audioRef.current?.currentTime ?? 0, false);
          }}
          onEnded={() => {
            setPlaying(false);
            onTimeChange?.(duration, false);
          }}
          onError={() => {
            setPlaying(false);
            setHasError(true);
          }}
        />

        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 pb-6 border-b border-sage-deep-rule/90">
          <div className="min-w-0">
            <p className="text-xs text-coral-soft font-semibold">{labels.playerMeta}</p>
            <h3 className="font-editorial text-2xl sm:text-[1.8rem] font-bold text-paper mt-1.5 leading-snug text-balance">
              {labels.playerTitle}
            </h3>
          </div>

          <div className="text-xs text-sage-deep-muted md:text-end shrink-0">
            <span>{labels.nowPlaying}: </span>
            <span className="text-paper font-semibold">{activeChapter.title}</span>
          </div>
        </div>

        <div className="mt-6" dir="ltr">
          <div className="relative h-7 flex items-center">
            <div className="absolute inset-x-0 h-1.5 bg-sage-deep-rule rounded-full overflow-hidden pointer-events-none">
              <div
                ref={scrubberFillRef}
                className="h-full w-full bg-coral-soft origin-left scale-x-0 will-change-transform rounded-full"
              />
            </div>

            <svg
              viewBox="0 0 1000 12"
              preserveAspectRatio="none"
              aria-hidden="true"
              className="absolute inset-x-0 w-full h-3 pointer-events-none"
            >
              {labels.chapters.slice(1).map((ch) => {
                const x = duration > 0 ? (ch.time / duration) * 1000 : 0;
                return (
                  <line
                    key={ch.id}
                    x1={x}
                    x2={x}
                    y1={1}
                    y2={11}
                    stroke="#FBF8F3"
                    strokeOpacity="0.48"
                    strokeWidth="1.5"
                    vectorEffect="non-scaling-stroke"
                  />
                );
              })}
            </svg>

            <input
              type="range"
              min={0}
              max={duration || FALLBACK_DURATION}
              step={0.5}
              value={Math.min(currentTime, duration || FALLBACK_DURATION)}
              aria-label={labels.seek}
              aria-valuetext={`${formatTime(currentTime)} / ${formatTime(duration)}`}
              onChange={(e) => handleSeek(Number(e.target.value))}
              className="audio-range relative z-10 w-full h-7"
            />
          </div>

          <div className="flex items-center justify-between text-xs text-sage-deep-muted tabular-nums mt-1.5">
            <span>{formatTime(currentTime)}</span>
            <span>{formatTime(duration)}</span>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2.5 sm:gap-3" dir="ltr">
            <button
              type="button"
              onClick={() => skipBy(-10)}
              aria-label={labels.skipBack}
              className="btn-lift inline-flex items-center justify-center w-10 h-10 rounded-xl border border-sage-deep-rule text-sage-deep-muted hover:text-paper hover:bg-sage-deep-rule/50 hover:border-sage-deep-muted/60 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={togglePlay}
              aria-label={playing ? labels.pause : labels.play}
              className="btn-lift inline-flex items-center justify-center gap-2 min-h-12 px-6 bg-paper text-sage-deep hover:bg-stone-band font-semibold text-sm rounded-xl shadow-[0_8px_20px_-10px_rgba(0,0,0,0.45)] whitespace-nowrap shrink-0 cursor-pointer"
            >
              {playing ? (
                <Pause className="w-5 h-5 shrink-0" />
              ) : (
                <Play className="w-5 h-5 shrink-0" />
              )}
              <span>{playing ? labels.pause : labels.play}</span>
            </button>

            <button
              type="button"
              onClick={() => skipBy(10)}
              aria-label={labels.skipForward}
              className="btn-lift inline-flex items-center justify-center w-10 h-10 rounded-xl border border-sage-deep-rule text-sage-deep-muted hover:text-paper hover:bg-sage-deep-rule/50 hover:border-sage-deep-muted/60 cursor-pointer"
            >
              <RotateCw className="w-4 h-4" />
            </button>
          </div>

          <div className="flex items-center gap-3 sm:gap-4" dir="ltr">
            <button
              type="button"
              onClick={handleRateCycle}
              aria-label={`${labels.speed}: ${rate}x`}
              className="btn-lift min-h-10 min-w-14 px-3 rounded-xl border border-sage-deep-rule text-xs font-semibold tabular-nums text-paper hover:bg-sage-deep-rule/60 whitespace-nowrap shrink-0 cursor-pointer"
            >
              {rate}×
            </button>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={toggleMute}
                aria-label={muted || volume === 0 ? labels.unmute : labels.mute}
                className="inline-flex items-center justify-center w-10 h-10 rounded-xl text-sage-deep-muted hover:text-paper hover:bg-sage-deep-rule/40 transition-colors duration-150 cursor-pointer"
              >
                {muted || volume === 0 ? (
                  <VolumeX className="w-4 h-4" />
                ) : (
                  <Volume2 className="w-4 h-4" />
                )}
              </button>
              <div className="relative w-24 h-6 flex items-center">
                <div className="absolute inset-x-0 h-1.5 bg-sage-deep-rule rounded-full overflow-hidden pointer-events-none">
                  <div
                    ref={volumeFillRef}
                    className="h-full w-full bg-sage-deep-muted origin-left will-change-transform rounded-full"
                  />
                </div>
                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.05}
                  value={muted ? 0 : volume}
                  aria-label={labels.volume}
                  onChange={(e) => handleVolume(Number(e.target.value))}
                  className="audio-range relative z-10 w-full h-6"
                />
              </div>
            </div>
          </div>
        </div>

        {hasError && (
          <p role="alert" className="mt-4 text-xs text-coral-soft border-t border-sage-deep-rule pt-3">
            {labels.audioError}
          </p>
        )}
      </div>
    );
  }
);
