import React from 'react';
import { MagneticButton } from '../InteractiveElements';
import { ButtonSize, ButtonVariant, getButtonPresentation } from './variants';

export interface ButtonProps {
  children: React.ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  magnetic?: boolean;
  href?: string;
  onClick?: (e: React.MouseEvent<HTMLElement>) => void;
  type?: 'button' | 'submit' | 'reset';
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
  magnetic = false,
  href,
  onClick,
  type = 'button',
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
    className: ['group', className].filter(Boolean).join(' '),
  });

  const mergedStyle: React.CSSProperties = {
    ...presentation.style,
    ...style,
  };

  if (magnetic) {
    return (
      <MagneticButton
        href={href}
        onClick={onClick}
        target={target}
        rel={rel}
        ariaLabel={ariaLabel}
        type={type}
        className={presentation.className}
        style={mergedStyle}
        wrapperClassName={fullWidth ? 'block w-full' : 'inline-block'}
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
      onClick={onClick}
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
