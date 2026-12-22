import React, { useRef, useState } from 'react';

interface HoldButtonProps {
  onComplete: () => void;
  onShortTap?: () => void;
  holdMs?: number;
  className?: string;
  children: React.ReactNode;
  ariaLabel: string;
}

export const HoldButton: React.FC<HoldButtonProps> = ({
  onComplete,
  onShortTap,
  holdMs = 2000,
  className = '',
  children,
  ariaLabel,
}) => {
  const [progress, setProgress] = useState(0);
  const timerRef = useRef<number | null>(null);
  const startRef = useRef<number>(0);
  const completedRef = useRef(false);

  const clearHold = (triggerShortTap: boolean) => {
    if (timerRef.current !== null) {
      cancelAnimationFrame(timerRef.current);
      timerRef.current = null;
    }
    if (triggerShortTap && !completedRef.current) {
      onShortTap?.();
    }
    setProgress(0);
  };

  const startHold = () => {
    completedRef.current = false;
    startRef.current = performance.now();
    const tick = (now: number) => {
      const elapsed = now - startRef.current;
      const pct = Math.min(1, elapsed / holdMs);
      setProgress(pct);
      if (pct >= 1) {
        completedRef.current = true;
        timerRef.current = null;
        setProgress(0);
        onComplete();
      } else {
        timerRef.current = requestAnimationFrame(tick);
      }
    };
    timerRef.current = requestAnimationFrame(tick);
  };

  return (
    <button
      type="button"
      aria-label={ariaLabel}
      className={className}
      style={{ position: 'relative', overflow: 'hidden' }}
      onPointerDown={startHold}
      onPointerUp={() => clearHold(true)}
      onPointerLeave={() => clearHold(false)}
      onPointerCancel={() => clearHold(false)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onComplete();
        }
      }}
    >
      {progress > 0 && (
        <span
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: 0,
            backgroundColor: 'oklch(0.45 0.12 250 / 0.16)',
            transformOrigin: 'left center',
            transform: `scaleX(${progress})`,
            pointerEvents: 'none',
          }}
        />
      )}
      {children}
    </button>
  );
};
