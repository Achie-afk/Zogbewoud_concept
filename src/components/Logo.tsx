import type React from 'react';
import type { ThemeId } from '../utils/zogebouwd';

interface LogoProps {
  variant?: 'full' | 'compact';
  surface?: 'light' | 'dark';
  theme?: ThemeId;
  className?: string;
}

/**
 * ZoGebouwd ZG-monogram + optioneel woordmerk als schaalbare inline SVG.
 * Kleurt automatisch mee met het actieve thema en de ondergrond (licht of donker).
 */
export const Logo: React.FC<LogoProps> = ({
  variant = 'full',
  surface = 'light',
  theme = 'modern-blue',
  className = '',
}) => {
  const isDarkSurface = surface === 'dark';
  const wordmarkStartColor = isDarkSurface
    ? 'var(--logo-on-dark-primary)'
    : 'var(--logo-wordmark-start)';
  const wordmarkEndColor = isDarkSurface
    ? theme === 'modern-blue'
      ? 'var(--logo-on-dark-accent)'
      : 'var(--logo-on-dark-primary)'
    : 'var(--logo-wordmark-end)';

  const iconImage = (
    <img
      src="/zogebouwd-mark.png"
      srcSet="/zogebouwd-mark-160.png 160w, /zogebouwd-mark.png 796w"
      sizes={variant === 'compact' ? '40px' : '32px'}
      alt={variant === 'compact' ? 'ZoGebouwd ZG beeldmerk' : ''}
      aria-hidden={variant === 'full' ? 'true' : undefined}
      className={variant === 'compact' ? 'h-10 w-10 shrink-0 rounded-sm object-contain' : 'h-8 w-8 shrink-0 rounded-sm object-contain'}
      draggable={false}
    />
  );

  if (variant === 'compact') {
    return (
      <span className={`inline-flex items-center shrink-0 select-none ${className}`}>
        {iconImage}
      </span>
    );
  }

  return (
    <span
      className={`inline-flex items-center gap-2.5 shrink-0 select-none ${className}`}
    >
      {iconImage}
      <span
        className="text-[1.28rem] font-bold tracking-[-0.03em] leading-none whitespace-nowrap"
        style={{
          fontFamily: 'var(--font-display)',
        }}
      >
        <span style={{ color: wordmarkStartColor }}>Zo</span>
        <span style={{ color: wordmarkEndColor }}>Gebouwd</span>
      </span>
    </span>
  );
};
