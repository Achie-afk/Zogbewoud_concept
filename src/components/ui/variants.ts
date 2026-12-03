import type { CSSProperties } from 'react';

export type ButtonVariant = 'primary' | 'secondary' | 'featured' | 'ghost' | 'link' | 'segment';
export type ButtonSize = 'xs' | 'sm' | 'md' | 'lg';

export interface ButtonConfigOptions {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  active?: boolean;
  className?: string;
}

export const BUTTON_VARIANTS: readonly ButtonVariant[] = [
  'primary',
  'secondary',
  'featured',
  'ghost',
  'link',
  'segment',
] as const;

export const BUTTON_SIZES: readonly ButtonSize[] = ['xs', 'sm', 'md', 'lg'] as const;

export function getButtonPresentation(options: ButtonConfigOptions = {}): {
  className: string;
  style: CSSProperties;
} {
  const {
    variant = 'primary',
    size = 'md',
    fullWidth = false,
    active = false,
    className = '',
  } = options;

  const widthClass = fullWidth ? 'w-full' : '';

  if (variant === 'link') {
    const linkSize =
      size === 'xs'
        ? 'min-h-[44px] sm:min-h-[36px] text-xs'
        : size === 'sm'
          ? 'min-h-[44px] sm:min-h-[40px] text-xs'
          : size === 'lg'
            ? 'min-h-[48px] text-base'
            : 'min-h-[44px] text-sm';
    return {
      className: [
        'zg-control-link inline-flex items-center justify-center gap-1.5 font-semibold underline underline-offset-4 whitespace-nowrap transition-colors duration-150',
        linkSize,
        widthClass,
        className,
      ]
        .filter(Boolean)
        .join(' '),
      style: {
        color: 'var(--ink)',
        fontFamily: 'var(--font-sans)',
      },
    };
  }

  const sizeClassMap: Record<ButtonSize, string> = {
    xs: 'min-h-[44px] sm:min-h-[32px] px-2.5 py-1.5 text-xs',
    sm: 'min-h-[44px] sm:min-h-[40px] px-4 py-2 text-xs sm:text-sm',
    md: 'min-h-[44px] sm:min-h-[48px] px-5 py-2.5 sm:px-6 sm:py-3 text-sm sm:text-base',
    lg: 'min-h-[48px] sm:min-h-[52px] px-6 py-3 sm:px-7 sm:py-3.5 text-sm sm:text-base',
  };

  const hasStandaloneHidden = /(?:^|\s)hidden(?:\s|$)/.test(className);
  const displayClass = hasStandaloneHidden ? '' : 'inline-flex';

  const baseClasses = [
    displayClass,
    'zg-control items-center justify-center gap-2 font-semibold whitespace-nowrap shrink-0',
    sizeClassMap[size],
    widthClass,
  ].filter(Boolean);

  let style: CSSProperties = {
    borderRadius: variant === 'segment' ? 'var(--radius-sm)' : 'var(--radius-md)',
    fontFamily: 'var(--font-sans)',
  };

  switch (variant) {
    case 'primary':
      baseClasses.push('zg-control-accent');
      style = {
        ...style,
        backgroundColor: 'var(--accent)',
        color: 'var(--accent-contrast)',
      };
      break;
    case 'secondary':
      baseClasses.push('zg-control-outline border');
      style = {
        ...style,
        backgroundColor: 'transparent',
        borderColor: 'var(--ink)',
        color: 'var(--ink)',
      };
      break;
    case 'featured':
      baseClasses.push('zg-control-featured');
      style = {
        ...style,
        backgroundColor: 'var(--featured-cta-bg)',
        color: 'var(--featured-cta-ink)',
      };
      break;
    case 'ghost':
      baseClasses.push('zg-control-ghost border');
      style = {
        ...style,
        backgroundColor: 'var(--bg-card)',
        borderColor: 'var(--border-hairline)',
        color: 'var(--ink)',
      };
      break;
    case 'segment':
      baseClasses.push('zg-control-segment');
      style = {
        ...style,
        backgroundColor: active ? 'var(--accent)' : 'transparent',
        color: active ? 'var(--accent-contrast)' : 'var(--ink)',
      };
      break;
  }

  return {
    className: [...baseClasses, className].filter(Boolean).join(' '),
    style,
  };
}

export type CardVariant = 'default' | 'surface' | 'featured' | 'feature';
export type CardPadding = 'none' | 'sm' | 'md' | 'lg';

export interface CardConfigOptions {
  variant?: CardVariant;
  padding?: CardPadding;
  className?: string;
}

export const CARD_VARIANTS: readonly CardVariant[] = [
  'default',
  'surface',
  'featured',
  'feature',
] as const;

export const CARD_PADDINGS: readonly CardPadding[] = ['none', 'sm', 'md', 'lg'] as const;

export function getCardPresentation(options: CardConfigOptions = {}): {
  className: string;
  style: CSSProperties;
} {
  const {
    variant = 'default',
    padding = 'md',
    className = '',
  } = options;

  const paddingValueMap: Record<CardPadding, string | undefined> = {
    none: undefined,
    sm: 'var(--space-5)',
    md: 'var(--space-card)',
    lg: 'var(--space-card-lg)',
  };

  const radius = variant === 'feature' ? 'var(--radius-xl)' : 'var(--radius-lg)';

  const baseClasses = ['border'];
  let style: CSSProperties = {
    borderRadius: radius,
    padding: paddingValueMap[padding],
  };

  switch (variant) {
    case 'default':
    case 'feature':
      style = {
        ...style,
        backgroundColor: 'var(--bg-card)',
        borderColor: 'var(--border-hairline)',
        color: 'var(--ink)',
        boxShadow: 'var(--shadow-card)',
      };
      break;
    case 'surface':
      style = {
        ...style,
        backgroundColor: 'var(--bg-surface)',
        borderColor: 'var(--border-hairline)',
        color: 'var(--ink)',
      };
      break;
    case 'featured':
      baseClasses.push('zg-on-dark');
      style = {
        ...style,
        backgroundColor: 'var(--bg-dark)',
        borderColor: 'var(--bg-dark)',
        color: 'var(--ink-on-dark)',
        boxShadow: 'var(--shadow-elevated)',
      };
      break;
  }

  return {
    className: [...baseClasses, className].filter(Boolean).join(' '),
    style,
  };
}

export type LabelVariant = 'eyebrow' | 'badge' | 'muted' | 'accent' | 'on-dark' | 'step';
export type LabelSize = 'sm' | 'md';

export interface LabelConfigOptions {
  variant?: LabelVariant;
  size?: LabelSize;
  tabular?: boolean;
  className?: string;
}

export const LABEL_VARIANTS: readonly LabelVariant[] = [
  'eyebrow',
  'badge',
  'muted',
  'accent',
  'on-dark',
  'step',
] as const;

export const LABEL_SIZES: readonly LabelSize[] = ['sm', 'md'] as const;

export function getLabelPresentation(options: LabelConfigOptions = {}): {
  className: string;
  style: CSSProperties;
} {
  const {
    variant = 'muted',
    size = 'md',
    tabular = variant === 'step',
    className = '',
  } = options;

  const sizeClass = size === 'sm' ? 'text-xs leading-snug' : 'zg-label';
  const tabularClass = tabular ? 'tabular-nums' : '';

  switch (variant) {
    case 'eyebrow':
      return {
        className: ['zg-label tracking-wide', tabularClass, className].filter(Boolean).join(' '),
        style: { color: 'var(--accent)' },
      };
    case 'badge':
      return {
        className: [
          'inline-flex items-center gap-1.5 border px-2.5 py-1 text-xs font-medium tracking-wide whitespace-nowrap',
          tabularClass,
          className,
        ]
          .filter(Boolean)
          .join(' '),
        style: {
          borderRadius: 'var(--radius-xs)',
          borderColor: 'var(--border-strong)',
          backgroundColor: 'var(--bg-surface)',
          color: 'var(--ink)',
        },
      };
    case 'accent':
      return {
        className: [sizeClass, 'font-medium tracking-wide', tabularClass, className]
          .filter(Boolean)
          .join(' '),
        style: { color: 'var(--accent)' },
      };
    case 'on-dark':
      return {
        className: [sizeClass, 'font-medium', tabularClass, className]
          .filter(Boolean)
          .join(' '),
        style: { color: 'var(--ink-on-dark-muted)' },
      };
    case 'step':
      return {
        className: [
          'zg-label relative z-10 flex h-10 w-10 shrink-0 items-center justify-center border tabular-nums',
          className,
        ]
          .filter(Boolean)
          .join(' '),
        style: {
          borderRadius: 'var(--radius-md)',
          backgroundColor: 'var(--bg-card)',
          borderColor: 'var(--border-strong)',
          color: 'var(--accent)',
        },
      };
    case 'muted':
    default:
      return {
        className: [sizeClass, 'font-medium', tabularClass, className]
          .filter(Boolean)
          .join(' '),
        style: { color: 'var(--ink-muted)' },
      };
  }
}
