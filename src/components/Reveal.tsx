import { useEffect, useRef, useState, type ReactNode } from 'react';

type RevealDelay = 0 | 80 | 160;

const DELAY_CLASS: Record<RevealDelay, string> = {
  0: '',
  80: 'delay-[80ms]',
  160: 'delay-[160ms]',
};

export function Reveal({
  children,
  className = '',
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: RevealDelay;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }

    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq.matches) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: '0px 0px -36px 0px', threshold: 0.01 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`reveal-block ${DELAY_CLASS[delay]} ${visible ? 'is-visible' : ''} ${className}`}
    >
      {children}
    </div>
  );
}
