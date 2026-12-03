import type React from 'react';
import { getLabelPresentation, type LabelSize, type LabelVariant } from './variants';

export interface LabelProps {
  children: React.ReactNode;
  variant?: LabelVariant;
  size?: LabelSize;
  tabular?: boolean;
  as?: 'span' | 'p' | 'div';
  className?: string;
  style?: React.CSSProperties;
}

export const Label: React.FC<LabelProps> = ({
  children,
  variant = 'muted',
  size = 'md',
  tabular,
  as: Component = 'span',
  className = '',
  style,
}) => {
  const presentation = getLabelPresentation({
    variant,
    size,
    tabular,
    className,
  });

  return (
    <Component
      className={presentation.className}
      style={{ ...presentation.style, ...style }}
    >
      {children}
    </Component>
  );
};
