import type { CSSProperties } from 'react';
import { cn } from '../lib/utils';

export type QulLogoSize = 'master' | 'medium' | 'small' | 'micro';

const LOGO_SIZES: Record<
  QulLogoSize,
  {
    badge: number;
    radius: string;
    q: number;
    wordmark: number;
    gap: number;
    dots: Array<{ top: number; right: number; size: number }>;
  }
> = {
  master: {
    badge: 54,
    radius: '15px 15px 15px 4px',
    q: 37,
    wordmark: 36,
    gap: 17,
    dots: [
      { top: 10, right: 11, size: 4 },
      { top: 16, right: 18, size: 4 },
    ],
  },
  medium: {
    badge: 40,
    radius: '12px 12px 12px 3px',
    q: 28,
    wordmark: 28,
    gap: 13,
    dots: [
      { top: 7, right: 8, size: 3 },
      { top: 12, right: 13, size: 3 },
    ],
  },
  small: {
    badge: 32,
    radius: '9px 9px 9px 2px',
    q: 22,
    wordmark: 23,
    gap: 10,
    dots: [
      { top: 5, right: 6, size: 2.5 },
      { top: 9, right: 10, size: 2.5 },
    ],
  },
  micro: {
    badge: 24,
    radius: '7px 7px 7px 2px',
    q: 17,
    wordmark: 18,
    gap: 8,
    dots: [
      { top: 4, right: 4, size: 2 },
      { top: 7, right: 7, size: 2 },
    ],
  },
};

export function QulMark({
  size = 'master',
  className,
}: {
  size?: QulLogoSize;
  className?: string;
}) {
  const measurements = LOGO_SIZES[size];
  const badgeStyle: CSSProperties = {
    width: measurements.badge,
    height: measurements.badge,
    borderRadius: measurements.radius,
  };

  return (
    <span
      aria-hidden="true"
      className={cn(
        'relative grid shrink-0 place-items-center bg-primary text-primary-foreground',
        className,
      )}
      style={badgeStyle}
    >
      <b
        className="block font-bold leading-none"
        style={{
          fontFamily: '"Space Grotesk", sans-serif',
          fontSize: measurements.q,
          letterSpacing: 0,
        }}
      >
        Q
      </b>
      {measurements.dots.map((dot) => (
        <i
          key={`${dot.top}-${dot.right}`}
          className="absolute rounded-full"
          style={{
            top: dot.top,
            right: dot.right,
            width: dot.size,
            height: dot.size,
            backgroundColor: '#D39A4B',
          }}
        />
      ))}
    </span>
  );
}

export function QulLogo({
  size = 'master',
  className,
}: {
  size?: QulLogoSize;
  className?: string;
}) {
  const measurements = LOGO_SIZES[size];

  return (
    <span
      role="img"
      aria-label="QUL"
      dir="ltr"
      className={cn('inline-flex items-center', className)}
      style={{ gap: measurements.gap }}
    >
      <QulMark size={size} />
      <span
        className="text-foreground font-bold leading-none"
        style={{
          fontFamily: '"Space Grotesk", sans-serif',
          fontSize: measurements.wordmark,
          fontKerning: 'normal',
          letterSpacing: '-0.055em',
          paddingRight: '0.055em',
        }}
      >
        QUL
      </span>
    </span>
  );
}
