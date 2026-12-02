import React from 'react';
import { ThemeId } from '../utils/zogebouwd';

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

  const primaryColor = isDarkSurface
    ? 'var(--logo-on-dark-primary)'
    : 'var(--logo-primary)';
  const accentColor = isDarkSurface
    ? 'var(--logo-on-dark-accent)'
    : 'var(--logo-accent)';

  const frameColor = variant === 'compact' ? primaryColor : accentColor;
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
      viewBox="0 0 112 72"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="xMidYMid meet"
      className={variant === 'compact' ? 'h-9 w-auto shrink-0' : 'h-8 w-auto shrink-0'}
      aria-hidden={variant === 'full' ? 'true' : undefined}
      role={variant === 'compact' ? 'img' : undefined}
      aria-label={variant === 'compact' ? 'ZoGebouwd ZG beeldmerk' : undefined}
    >
      {/* Browservenster-omlijsting (schuine bovenrand, afgeronde rechterbovenhoek, schuine rechterzijde) */}
      <path
        d="M31 10H96C101.5 10 105 13.8 103.5 19.2L93.5 55.2C92.4 59.1 89.2 61.5 85.2 61.5H77L79.5 53.5H85.8C87 53.5 87.9 52.7 88.2 51.6L96.6 20.6C97.2 18.2 95.6 16.5 93.2 16.5H25.5L31 10Z"
        fill={frameColor}
      />

      {/* Drie kleine browser-puntjes rechtsboven */}
      <circle cx="72" cy="23.5" r="2.6" fill={accentColor} />
      <circle cx="80" cy="23.5" r="2.6" fill={accentColor} />
      <circle cx="88" cy="23.5" r="2.6" fill={accentColor} />

      {/* Linker schuine Z-vorm */}
      <path
        d="M17.5 21H59.5L26.5 61.5H9.5L36.8 29H11L17.5 21Z"
        fill={primaryColor}
      />

      {/* Rechter schuine G-vorm binnen het browservenster */}
      <path
        d="M64.5 29H82L79 35.5H68.8L49.5 53.5H74.5L70.5 61.5H33.5L64.5 29Z"
        fill={accentColor}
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
      aria-label="ZoGebouwd"
    >
      {iconSvg}
      <span
        className="text-[1.28rem] font-bold tracking-[-0.03em] leading-none whitespace-nowrap"
        style={{
          fontFamily:
            '"Plus Jakarta Sans", "Inter", -apple-system, BlinkMacSystemFont, sans-serif',
        }}
      >
        <span style={{ color: wordmarkStartColor }}>Zo</span>
        <span style={{ color: wordmarkEndColor }}>Gebouwd</span>
      </span>
    </span>
  );
};
