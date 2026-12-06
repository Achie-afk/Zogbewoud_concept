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

  const iconSvg = (
    <svg
      viewBox="0 0 1024 1024"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="xMidYMid meet"
      className={variant === 'compact' ? 'h-9 w-auto shrink-0' : 'h-8 w-auto shrink-0'}
      aria-hidden={variant === 'full' ? 'true' : undefined}
      role={variant === 'compact' ? 'img' : undefined}
      aria-label={variant === 'compact' ? 'ZoGebouwd ZG beeldmerk' : undefined}
    >
      <rect width="1024" height="1024" rx="64" fill="var(--logo-mark-bg)" />
      <path
        d="M203 50H790C884 50 953 112 958 205C961 249 948 324 935 391"
        stroke="var(--logo-mark-frame)"
        strokeWidth="68"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M935 391L856 817C847 869 814 904 766 904"
        stroke="var(--logo-mark-frame)"
        strokeWidth="68"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="672" cy="154" r="36" fill="var(--logo-mark-frame)" />
      <circle cx="792" cy="154" r="36" fill="var(--logo-mark-frame)" />
      <circle cx="912" cy="154" r="36" fill="var(--logo-mark-frame)" />
      <path
        d="M112 294H416L351 350H48L112 294Z M48 350H351L162 498H32L48 350Z"
        fill="var(--logo-mark-frame)"
      />
      <path
        d="M487 190H821L716 294H470L487 190Z M470 294H716L430 421H300L470 294Z M300 421H645L575 499H32L300 421Z"
        fill="var(--accent)"
      />
    </svg>
  );

  if (variant === 'compact') {
    return (
      <span className={`inline-flex items-center shrink-0 select-none ${className}`}>
        {iconSvg}
      </span>
    );
  }

  return (
    <span
      className={`inline-flex items-center gap-2.5 shrink-0 select-none ${className}`}
    >
      {iconSvg}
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
