import { useState } from 'react';

interface WellnessIllustrationProps {
  src: string;
  className?: string;
  imgClassName?: string;
  eager?: boolean;
}

export function WellnessIllustration({
  src,
  className = '',
  imgClassName = '',
  eager = false,
}: WellnessIllustrationProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        aria-hidden="true"
        className={`bg-sage-band border border-sage-border ${className}`}
      />
    );
  }

  return (
    <div
      aria-hidden="true"
      className={`overflow-hidden bg-sheet-warm border border-rule card-soft ${className}`}
    >
      <img
        src={src}
        alt=""
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className={`w-full h-full object-cover block transition-transform duration-700 ease-out motion-reduce:transition-none hover:scale-[1.015] ${imgClassName}`}
      />
    </div>
  );
}
