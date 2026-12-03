import type React from 'react';
import { SpotlightCard } from '../InteractiveElements';
import { type CardPadding, type CardVariant, getCardPresentation } from './variants';

export interface CardProps {
  children: React.ReactNode;
  variant?: CardVariant;
  padding?: CardPadding;
  interactive?: boolean;
  tilt?: boolean;
  className?: string;
  style?: React.CSSProperties;
}

export const Card: React.FC<CardProps> = ({
  children,
  variant = 'default',
  padding = 'md',
  interactive = false,
  tilt = true,
  className = '',
  style,
}) => {
  const presentation = getCardPresentation({
    variant,
    padding,
    className,
  });

  const mergedStyle: React.CSSProperties = {
    ...presentation.style,
    ...style,
  };

  if (interactive) {
    return (
      <SpotlightCard
        tilt={tilt}
        className={presentation.className}
        style={mergedStyle}
      >
        {children}
      </SpotlightCard>
    );
  }

  return (
    <div className={presentation.className} style={mergedStyle}>
      {children}
    </div>
  );
};
