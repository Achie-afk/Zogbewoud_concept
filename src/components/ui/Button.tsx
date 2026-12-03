import type React from 'react';
import { MagneticButton } from '../InteractiveElements';
import { type ButtonSize, type ButtonVariant, getButtonPresentation } from './variants';

export interface ButtonProps {
  children: React.ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  active?: boolean;
  magnetic?: boolean;
  href?: string;
  onClick?: (e: React.MouseEvent<HTMLElement>) => void;
  onKeyDown?: (e: React.KeyboardEvent<HTMLElement>) => void;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
  target?: string;
  rel?: string;
  ariaLabel?: string;
  ariaExpanded?: boolean;
  ariaControls?: string;
  ariaPressed?: boolean;
  ariaCurrent?: 'page' | 'step' | 'location' | 'date' | 'time' | boolean;
  id?: string;
  className?: string;
  style?: React.CSSProperties;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  active = false,
  magnetic = false,
  href,
  onClick,
  onKeyDown,
  type = 'button',
  disabled,
  target,
  rel,
  ariaLabel,
  ariaExpanded,
  ariaControls,
  ariaPressed,
  ariaCurrent,
  id,
  className = '',
  style,
}) => {
  const presentation = getButtonPresentation({
    variant,
    size,
    fullWidth,
    active,
    className: ['group', className].filter(Boolean).join(' '),
  });

  const mergedStyle: React.CSSProperties = {
    ...presentation.style,
    ...style,
  };
  const dataActive = variant === 'segment' ? (active ? 'true' : 'false') : undefined;

  if (magnetic) {
    const responsiveWrapper = fullWidth
      ? 'block w-full'
      : className.includes('w-full sm:w-auto')
        ? 'block w-full sm:inline-block sm:w-auto'
        : 'inline-block';

    return (
      <MagneticButton
        id={id}
        href={href}
        onClick={onClick}
        onKeyDown={onKeyDown}
        target={target}
        rel={rel}
        ariaLabel={ariaLabel}
        ariaExpanded={ariaExpanded}
        ariaControls={ariaControls}
        ariaPressed={ariaPressed}
        ariaCurrent={ariaCurrent}
        disabled={disabled}
        type={type}
        className={presentation.className}
        style={mergedStyle}
        wrapperClassName={responsiveWrapper}
      >
        {children}
      </MagneticButton>
    );
  }

  if (href) {
    return (
      <a
        id={id}
        href={href}
        onClick={onClick}
        onKeyDown={onKeyDown}
        target={target}
        rel={rel}
        aria-label={ariaLabel}
        aria-current={ariaCurrent}
        className={presentation.className}
        style={mergedStyle}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      id={id}
      type={type}
      disabled={disabled}
      onClick={onClick}
      onKeyDown={onKeyDown}
      data-active={dataActive}
      aria-label={ariaLabel}
      aria-expanded={ariaExpanded}
      aria-controls={ariaControls}
      aria-pressed={ariaPressed}
      aria-current={ariaCurrent}
      className={presentation.className}
      style={mergedStyle}
    >
      {children}
    </button>
  );
};
