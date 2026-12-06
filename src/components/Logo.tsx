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
        d="M28 10H96C102.5 10 106.5 14.5 105.5 21L101 41H91L95 22C95.5 19.5 93.5 17.5 91 17.5H22L28 10Z"
        fill={frameColor}
      />

      {/* Drie kleine browser-puntjes rechtsboven */}
      <circle cx="72" cy="23.5" r="2.6" fill={accentColor} />
      <circle cx="80" cy="23.5" r="2.6" fill={accentColor} />
      <circle cx="88" cy="23.5" r="2.6" fill={accentColor} />

      {/* Linker schuine Z-vorm */}
      <path
        d="M15 31H63L31 61H3L42 39H8L15 31Z"
        fill={primaryColor}
      />

      {/* Rechter schuine G-vorm binnen het browservenster */}
      <path
        d="M72 31H108L96 48H57L78 31Z M57 48H96L88 61H40L57 48Z"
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
